const path = require('path')
const fs = require('fs')
const os = require('os')
const { execFileSync } = require('child_process')

module.exports = async (_handler, RAIZ, { tmp }) => {
    const { teste, secao, criarSock } = require('./_helpers')
    const req = (p) => require(path.join(RAIZ, p))
    const M = req('src/lib/midia')
    const A = req('src/lib/figaddsom')
    const interceptadores = req('src/lib/interceptadores')
    const originalFluxo = M.fluxo
    const dir = fs.mkdtempSync(path.join(tmp, 'addsom-'))
    const webp = Buffer.alloc(96)
    webp.write('RIFF', 0); webp.write('WEBP', 8); webp.write('VP8 ', 12)
    const oggPath = path.join(dir, 'audio.ogg')
    execFileSync('ffmpeg', ['-v','error','-y','-f','lavfi','-i','sine=frequency=440:duration=2','-c:a','libopus',oggPath])
    const ogg = fs.readFileSync(oggPath)
    M.fluxo = async (midia) => (async function* () { yield midia.fake })()
    const grupo = '120363000000000000@g.us', jogador = '5511999999999'
    const ctx = { from: grupo, senderId: jogador, args: [], prefix: '#', reply: async (text) => { respostas.push(text) } }
    let respostas = []
    const stickerMsg = {
        key: { remoteJid: grupo, participant: jogador+'@s.whatsapp.net', id: 'addsom-sticker' },
        message: { extendedTextMessage: { text: '#addsom', contextInfo: { quotedMessage: { stickerMessage: { fileLength: webp.length, width: 512, height: 512, fake: webp } } } } }
    }
    const audioMsg = {
        key: { remoteJid: grupo, participant: jogador+'@s.whatsapp.net', id: 'addsom-audio' },
        message: { audioMessage: { fileLength: ogg.length, mimetype: 'audio/ogg', fake: ogg } }
    }
    const sock = criarSock()
    sock.user = { id: '5500000000000@s.whatsapp.net' }
    sock.waUploadToServer = async () => ({ mediaUrl: 'https://example.invalid/media', directPath: '/media' })
    sock.relayMessage = async (jid, message, options) => { sock.enviados.push({ jid, relay: message, options }) }

    try {
        secao('#addsom — integração de figurinha com áudio')
        await A.comando(sock, stickerMsg, ctx)
        teste('responder à figurinha cria pedido pendente e instrui o próximo passo', A._estado().pendentes === 1 && /Agora envie um áudio/.test(respostas.at(-1) || ''))
        teste('o pedido aceita áudio no interceptador sem prefixo', await interceptadores.aoMensagem(sock, audioMsg, { from: grupo, senderId: jogador, body: '', isGroup: true }))
        const nativo = sock.enviados.find((x) => x.relay?.audioStickerMessage)
        teste('envia audioStickerMessage nativa com áudio Opus e WebP preservado', !!nativo?.relay?.audioStickerMessage?.message?.stickerMessage?.audioMessage)
        teste('conclui o pedido e limpa o estado pendente', A._estado().pendentes === 0)

        respostas = []
        await A.comando(sock, stickerMsg, ctx)
        const cancelar = { ...stickerMsg, message: { conversation: '#addsom cancelar' } }
        ctx.args = ['cancelar']
        await A.comando(sock, cancelar, ctx)
        ctx.args = []
        teste('cancelamento remove o pedido pendente', A._estado().pendentes === 0 && /cancelado/.test(respostas.at(-1) || ''))

        respostas = []
        const semFig = { ...stickerMsg, message: { conversation: '#addsom' } }
        await A.comando(sock, semFig, ctx)
        teste('sem responder a uma figurinha explica o uso', /Responda a uma figurinha/.test(respostas.at(-1) || ''))

        await A.comando(sock, stickerMsg, ctx)
        const sockFallback = criarSock()
        sockFallback.user = sock.user
        sockFallback.waUploadToServer = sock.waUploadToServer
        sockFallback.relayMessage = async () => { throw new Error('relay indisponível') }
        await interceptadores.aoMensagem(sockFallback, audioMsg, { from: grupo, senderId: jogador, body: '', isGroup: true })
        teste('falha do envio nativo usa fallback de figurinha e áudio separados', sockFallback.enviados.some(x => x.sticker) && sockFallback.enviados.some(x => x.audio))
        teste('fallback também encerra o pedido', A._estado().pendentes === 0)
    } finally {
        M.fluxo = originalFluxo
        fs.rmSync(dir, { recursive: true, force: true })
    }
}
