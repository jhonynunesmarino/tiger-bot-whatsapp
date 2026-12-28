// Música: busca e download direto com cache local. Sem shell interpolation.
const fs = require('fs')
const os = require('os')
const path = require('path')
const { spawn } = require('child_process')

const MAX_MINUTOS = 20
const TEMPO_BUSCA = 20 * 1000
const TEMPO_DOWNLOAD = 45 * 1000
const TEMPO_CONVERSAO = 10 * 1000
const LIMITE_ARQUIVO = 18 * 1024 * 1024
const CACHE_TTL_MS = 10 * 60 * 1000
const CACHE_MAX_ITENS = 15
const cache = new Map()

class ErroMusica extends Error {}
const ID_VALIDO = /^[A-Za-z0-9_-]{11}$/
const linkDe = (id) => `https://www.youtube.com/watch?v=${id}`
const capaDe = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

function rodar(programa, args, tempo) {
    return new Promise((resolve, reject) => {
        const p = spawn(programa, args, { stdio: ['ignore', 'pipe', 'pipe'] })
        let out = '', err = '', estourou = false, finalizado = false
        const limite = setTimeout(() => {
            estourou = true
            p.kill('SIGKILL')
        }, tempo)
        const encerrar = (fn, valor) => {
            if (finalizado) return
            finalizado = true
            clearTimeout(limite)
            fn(valor)
        }
        p.stdout.on('data', d => { if (out.length < 300000) out += d })
        p.stderr.on('data', d => { err = (err + d).slice(-3000) })
        p.on('error', e => encerrar(reject, e.code === 'ENOENT'
            ? new ErroMusica(`O *${programa}* não está instalado. No Termux: ` + '`pkg install python ffmpeg -y`' + ` e ` + '`pip install -U yt-dlp yt-dlp-ejs`' + '.')
            : e))
        p.on('close', codigo => {
            if (estourou) return encerrar(reject, new ErroMusica('O download excedeu o limite de tempo (45 s). Tente novamente mais tarde.'))
            encerrar(resolve, { codigo, out, err })
        })
    })
}

function formatarDuracao(seg) {
    seg = Math.round(Number(seg) || 0)
    if (seg <= 0) return '--:--'
    const h = Math.floor(seg / 3600), m = Math.floor((seg % 3600) / 60), s = seg % 60
    const dois = n => String(n).padStart(2, '0')
    return h ? `${h}:${dois(m)}:${dois(s)}` : `${m}:${dois(s)}`
}
function formatarNumero(n) {
    n = Number(n) || 0
    const f = (v, sufixo) => `${v.toFixed(1).replace('.', ',').replace(',0', '')} ${sufixo}`
    if (n >= 1e9) return f(n / 1e9, 'bi')
    if (n >= 1e6) return f(n / 1e6, 'mi')
    if (n >= 1e3) return f(n / 1e3, 'mil')
    return String(n)
}

function limparCache() {
    const agora = Date.now()
    for (const [id, item] of cache) {
        if (item.expira <= agora || !fs.existsSync(item.arquivo)) {
            fs.rmSync(item.dir, { recursive: true, force: true })
            cache.delete(id)
        }
    }
}
function guardarCache(id, item) {
    limparCache()
    while (cache.size >= CACHE_MAX_ITENS) {
        const [maisAntigo, velho] = cache.entries().next().value
        fs.rmSync(velho.dir, { recursive: true, force: true })
        cache.delete(maisAntigo)
    }
    item.expira = Date.now() + CACHE_TTL_MS
    cache.set(id, item)
}
function doCache(id) {
    limparCache()
    const item = cache.get(id)
    if (!item) return null
    cache.delete(id)
    item.expira = Date.now() + CACHE_TTL_MS
    cache.set(id, item)
    return { arquivo: item.arquivo, titulo: item.titulo, limpar() {} }
}

async function pesquisar(consulta, quantos = 5) {
    const termo = String(consulta || '').replace(/[\r\n]+/g, ' ').trim().slice(0, 150)
    if (!termo) throw new ErroMusica('Digite o nome da música.')
    const r = await rodar('yt-dlp', [
        '--ignore-config', '--no-warnings', '--flat-playlist', '--skip-download',
        '-j', '--socket-timeout', '8', '--retries', '1', '--extractor-retries', '1',
        `ytsearch${Math.max(1, Math.min(5, quantos))}:${termo}`
    ], TEMPO_BUSCA)
    const itens = []
    for (const linha of r.out.split('\n')) {
        try {
            const j = JSON.parse(linha)
            if (!ID_VALIDO.test(j.id || '')) continue
            itens.push({ id: j.id, titulo: String(j.title || 'Sem título'), canal: String(j.channel || j.uploader || '—'), duracao: Number(j.duration) || 0, views: Number(j.view_count) || 0 })
        } catch {}
    }
    if (!itens.length) throw new ErroMusica(r.codigo === 0 ? 'Não encontrei nada com esse nome.' : 'Não consegui pesquisar agora. Tente novamente.')
    return itens
}

// M4A/AAC direto quando disponível. Só usa ffmpeg se a origem não for M4A.
async function baixarAudio(id) {
    id = String(id || '')
    if (!ID_VALIDO.test(id)) throw new ErroMusica('Música inválida.')
    const hit = doCache(id)
    if (hit) return hit

    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bot-play-'))
    const limpar = () => fs.rmSync(dir, { recursive: true, force: true })
    try {
        const r = await rodar('yt-dlp', [
            '--ignore-config', '--js-runtimes', 'node', '--no-playlist', '--no-progress', '--no-warnings',
            '--match-filter', `!is_live & duration<=${MAX_MINUTOS * 60}`,
            '--max-filesize', String(LIMITE_ARQUIVO),
            '--socket-timeout', '8', '--retries', '1', '--fragment-retries', '1', '--extractor-retries', '1',
            '--concurrent-fragments', '4',
            '-f', 'bestaudio[ext=m4a]/bestaudio',
            '--print-to-file', '%(title)s', path.join(dir, 'titulo.txt'),
            '-o', path.join(dir, 'original.%(ext)s'), '--', linkDe(id)
        ], TEMPO_DOWNLOAD)
        const original = fs.readdirSync(dir).find(f => f.startsWith('original.') && !/\.(part|ytdl)$/.test(f))
        if (!original) {
            if (/does not pass filter|duration/i.test(r.out + r.err)) throw new ErroMusica(`A faixa excede ${MAX_MINUTOS} minutos ou é uma transmissão ao vivo.`)
            if (/private|sign in|login|age/i.test(r.err)) throw new ErroMusica('Esse vídeo é privado ou exige login.')
            throw new ErroMusica('Não consegui baixar. Atualize o yt-dlp com `pip install -U yt-dlp yt-dlp-ejs`.')
        }

        let arquivo = path.join(dir, original)
        if (path.extname(original).toLowerCase() !== '.m4a') {
            const convertido = path.join(dir, 'musica.m4a')
            const c = await rodar('ffmpeg', ['-v', 'error', '-y', '-i', arquivo, '-vn', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', convertido], TEMPO_CONVERSAO)
            if (c.codigo !== 0 || !fs.existsSync(convertido)) throw new ErroMusica('Falha ao preparar o áudio para WhatsApp.')
            fs.rmSync(arquivo, { force: true })
            arquivo = convertido
        }
        const tamanho = fs.statSync(arquivo).size
        if (tamanho > LIMITE_ARQUIVO) throw new ErroMusica('O áudio ultrapassou o limite de 18 MB.')
        let titulo = 'Música'
        try { titulo = fs.readFileSync(path.join(dir, 'titulo.txt'), 'utf8').trim() || titulo } catch {}
        guardarCache(id, { dir, arquivo, titulo, expira: 0 })
        return { arquivo, titulo, limpar() {} }
    } catch (e) {
        limpar()
        throw e
    }
}

module.exports = {
    pesquisar, baixarAudio, formatarDuracao, formatarNumero, linkDe, capaDe,
    ID_VALIDO, ErroMusica, MAX_MINUTOS, CACHE_TTL_MS,
    _cacheInfo: () => { limparCache(); return { itens: cache.size, ids: [...cache.keys()] } },
    _limparCache: () => { for (const item of cache.values()) fs.rmSync(item.dir, { recursive: true, force: true }); cache.clear() }
}
