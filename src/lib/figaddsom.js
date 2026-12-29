// ============================================================
// 🎙️ #addsom — anexa áudio a uma figurinha existente sem reprocessar o WebP.
// Responda à figurinha com #addsom e envie um áudio em até 2 minutos.
// ============================================================
const { prepareWAMessageMedia, generateMessageIDV2 } = require('@itsliaaa/baileys')
const { execFile } = require('child_process')
const { promisify } = require('util')
const crypto = require('crypto')
const fs = require('fs')
const os = require('os')
const path = require('path')
const midia = require('./midia')
const exec = promisify(execFile)

const DURACAO = 8
const ESPERA_MS = 120000
const MAX_PENDENTES = 500
const pendentes = new Map()
let ocupado = false

const chave = (chat, jogador) => chat + '|' + jogador
const citada = (msg) => msg?.message?.extendedTextMessage?.contextInfo?.quotedMessage
const figurinha = (m) => m?.stickerMessage || m?.audioStickerMessage?.message?.stickerMessage || null
const audioOuVideo = (m) => m?.audioMessage ? { midia: m.audioMessage, tipo: 'audio' }
    : m?.videoMessage ? { midia: m.videoMessage, tipo: 'video' } : null

function ehAudio(buffer) {
    if (!Buffer.isBuffer(buffer) || buffer.length < 12) return false
    const inicio = buffer.subarray(0, 12).toString('latin1')
    return /^(OggS|ID3|#!AMR)/.test(inicio) || inicio.slice(4, 8) === 'ftyp' ||
        (inicio.startsWith('RIFF') && inicio.slice(8, 12) === 'WAVE') ||
        (buffer[0] === 0xff && (buffer[1] & 0xe0) === 0xe0) ||
        buffer.readUInt32BE(0) === 0x1a45dfa3
}

function obter(chaveJogador, agora = Date.now()) {
    const item = pendentes.get(chaveJogador)
    if (item && item.expira <= agora) { pendentes.delete(chaveJogador); return null }
    return item || null
}

async function montar(sock, msg, chat, id, origem) {
    const responder = (texto) => sock.sendMessage(chat, { text: texto }, { quoted: msg }).catch(() => {})
    const item = obter(id)
    if (!item) return false
    if (ocupado) {
        await responder('⏳ Já estou montando outra figurinha com som. Envie o áudio novamente em instantes.')
        return true
    }
    ocupado = true
    let pasta
    try {
        const dados = await midia.baixar(origem)
        if (!ehAudio(dados)) throw new midia.ErroMidia('formato de áudio não compatível')
        pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'figsom-'))
        const entrada = path.join(pasta, 'entrada')
        const webp = path.join(pasta, 'figurinha.webp')
        const ogg = path.join(pasta, 'audio.ogg')
        fs.writeFileSync(entrada, dados)
        fs.writeFileSync(webp, item.webp)
        try {
            await exec('ffmpeg', ['-y', '-v', 'error', '-protocol_whitelist', 'file', '-i', entrada,
                '-t', String(DURACAO), '-vn', '-ac', '1', '-ar', '48000', '-c:a', 'libopus', '-b:a', '48k', ogg],
            { timeout: 60000, killSignal: 'SIGKILL', maxBuffer: 1024 * 1024 })
        } catch (e) {
            throw new midia.ErroMidia(e.code === 'ENOENT' ? 'o ffmpeg não está instalado' : 'não consegui ler o áudio desse arquivo')
        }

        try {
            const upload = { upload: sock.waUploadToServer }
            const { stickerMessage } = await prepareWAMessageMedia({ sticker: { url: webp } }, upload)
            const { audioMessage } = await prepareWAMessageMedia(
                { audio: { url: ogg }, mimetype: 'audio/ogg; codecs=opus', ptt: false }, upload)
            Object.assign(stickerMessage, {
                isAnimated: item.webp.includes('ANIM'),
                width: item.largura, height: item.altura, audioMessage
            })
            await sock.relayMessage(chat, {
                messageContextInfo: { messageSecret: crypto.randomBytes(32) },
                audioStickerMessage: { message: { stickerMessage } }
            }, { messageId: generateMessageIDV2(sock.user.id) })
        } catch (e) {
            console.error('[addsom] envio nativo falhou:', e.message)
            await sock.sendMessage(chat, { sticker: item.webp })
            await sock.sendMessage(chat, { audio: fs.readFileSync(ogg), mimetype: 'audio/ogg; codecs=opus' })
            await responder('ℹ️ O WhatsApp não aceitou juntar os dois. Enviei a figurinha e o áudio separadamente.')
        }
        pendentes.delete(id)
    } catch (e) {
        console.error('[addsom]', e.message)
        const detalhe = e instanceof midia.ErroMidia ? ': ' + e.message : ''
        await responder('❌ Não consegui montar a figurinha com som' + detalhe + '. Envie outro áudio.')
    } finally {
        ocupado = false
        if (pasta) fs.rmSync(pasta, { recursive: true, force: true })
    }
    return true
}

async function comando(sock, msg, ctx) {
    const id = chave(ctx.from, ctx.senderId)
    if (/^cancel/i.test(ctx.args?.[0] || '')) {
        pendentes.delete(id)
        return ctx.reply('🗑️ Pedido de figurinha com som cancelado.')
    }
    const fig = figurinha(citada(msg))
    if (fig) {
        if (fig.isLottie) return ctx.reply('❌ Figurinha Lottie não é compatível. Use uma figurinha WebP.')
        try {
            const webp = await midia.baixar({ midia: fig, tipo: 'sticker' })
            if (webp.subarray(8, 12).toString() !== 'WEBP') throw new midia.ErroMidia('o arquivo respondido não é uma figurinha WebP válida')
            for (const [k, v] of pendentes) if (v.expira <= Date.now()) pendentes.delete(k)
            if (!pendentes.has(id) && pendentes.size >= MAX_PENDENTES) throw new midia.ErroMidia('muitos pedidos ativos; tente novamente em instantes')
            pendentes.set(id, { webp, largura: fig.width || 512, altura: fig.height || 512, expira: Date.now() + ESPERA_MS })
        } catch (e) {
            const detalhe = e instanceof midia.ErroMidia ? ': ' + e.message : ''
            return ctx.reply('❌ Não consegui ler a figurinha' + detalhe + '.')
        }
        return ctx.reply('🎙️ Agora envie um áudio (ou vídeo; uso só o som). Você tem 2 minutos e serão usados os primeiros 8 segundos.')
    }
    const som = audioOuVideo(citada(msg))
    if (som && obter(id)) return montar(sock, msg, ctx.from, id, som)
    return ctx.reply('⚠️ Responda a uma figurinha WebP com #addsom. Depois envie o áudio sem comando.')
}

// Captura o áudio seguinte sem prefixo. Chamado antes do filtro de mensagens curtas.
async function aoMensagem(sock, msg, { from, senderId }) {
    const som = audioOuVideo(msg?.message)
    if (!som) return false
    const id = chave(from, senderId)
    if (!obter(id)) return false
    return montar(sock, msg, from, id, som)
}

module.exports = { comando, aoMensagem, _estado: () => ({ pendentes: pendentes.size, ocupado }) }
