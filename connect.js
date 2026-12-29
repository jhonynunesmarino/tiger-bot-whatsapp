// =====================================================================
// connect.js — conexão com o WhatsApp (código de pareamento) + reconexão
// =====================================================================
// 1ª vez: pede seu número e mostra um CÓDIGO de 8 letras. No WhatsApp:
//   Aparelhos conectados > Conectar com número de telefone > digite o código.
// (QR Code não serve quando o bot roda no mesmo celular que o WhatsApp.)
// Depois a sessão fica salva em database/nero-qr e não pede mais nada.
// =====================================================================
const {
    makeWASocket,
    useMultiFileAuthState,
    DisconnectReason,
    fetchLatestBaileysVersion,
    makeCacheableSignalKeyStore
} = require('@itsliaaa/baileys')
const NodeCache = require('node-cache')
const readline = require('readline')
const pino = require('pino')

const handler = require('./handler')
const ui = require('./src/ui/terminal')
const boot = require('./src/services/boot') // agenda/lembretes + boas-vindas
const { criarPoliticaReconexao } = require('./src/lib/reconnect')
const politicaReconexao = criarPoliticaReconexao({ baseMs: 2000, maxMs: 60000, jitter: 0.2 })

const PASTA_SESSAO = './database/nero-qr'
const msgRetryCounterCache = new NodeCache({ stdTTL: 3600, checkperiod: 120 })

const perguntar = (t) => new Promise((ok) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
    rl.question(t, (r) => { rl.close(); ok(r) })
})

let tentativas = 0
let timerReconexao = null
let jaConectou = false
const INICIO = Date.now()

function agendarReconexao(motivo) {
    // Evita que eventos close repetidos criem várias conexões em paralelo.
    if (timerReconexao) return
    tentativas++
    const atraso = politicaReconexao.atraso(tentativas)
    ui.parar()
    console.log(`🟡 Conexão caiu (${motivo}). Nova tentativa ${tentativas} em ${Math.ceil(atraso / 1000)}s...`)
    timerReconexao = setTimeout(() => {
        timerReconexao = null
        conectar().catch((e) => {
            console.error('[reconexão]', e.message)
            agendarReconexao('falha ao iniciar socket')
        })
    }, atraso)
}

async function conectar() {
    const { state, saveCreds } = await useMultiFileAuthState(PASTA_SESSAO)
    const { version } = await fetchLatestBaileysVersion()
    const logger = pino({ level: 'silent' })

    const sock = makeWASocket({
        version,
        logger,
        auth: {
            creds: state.creds,
            keys: makeCacheableSignalKeyStore(state.keys, logger)
        },
        browser: ['Ubuntu', 'Chrome', '20.0.04'],
        msgRetryCounterCache,
        markOnlineOnConnect: false,
        syncFullHistory: false
    })

    sock.ev.on('creds.update', saveCreds)
    // Mudanças de participantes invalidam o cache para não manter permissões antigas.
    sock.ev.on('group-participants.update', (ev) => handler._invalidarGrupo?.(ev?.id))

    // Primeira vez (sem sessão): pede o número e gera o código
    if (!sock.authState.creds.registered) {
        let numero = String(await perguntar('📞 Seu número com DDI (código do país), sem +: ')).replace(/\D/g, '')
        if (!numero) throw new Error('Número não informado.')
        if (numero.length < 10) throw new Error('Número inválido: use DDI + DDD + número (ex: 5544999999999).')

        // pequeno atraso: o socket precisa terminar de abrir antes de pedir o código
        await new Promise((r) => setTimeout(r, 3000))
        const codigo = await sock.requestPairingCode(numero)
        ui.codigoPareamento(codigo?.match(/.{1,4}/g)?.join('-') || codigo)
    }
    ui.aguardar('Conectando ao WhatsApp...')

    sock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
        if (connection === 'open') {
            tentativas = 0
            if (timerReconexao) { clearTimeout(timerReconexao); timerReconexao = null }
            // a tela completa aparece na 1ª conexão; reconexões mostram só uma linha
            if (!jaConectou) ui.conectado({ numero: sock.user?.id?.split(/[:@]/)[0], inicio: INICIO })
            else ui.ok('Reconectado ao WhatsApp.')
            jaConectou = true
            boot.aoConectar(sock)
        }

        if (connection === 'close') {
            boot.aoDesconectar()
            const codigo = lastDisconnect?.error?.output?.statusCode

            if (codigo === DisconnectReason.loggedOut) {
                ui.parar()
                console.log('🔴 Sessão encerrada. Apague a pasta database/nero-qr e rode de novo.')
                return process.exit(1)
            }
            agendarReconexao(codigo || 'desconhecido')
        }
    })

    sock.ev.on('messages.upsert', async ({ messages = [], type }) => {
        if (type !== 'notify' && type !== 'append') return
        for (const msg of messages) {
            if (type === 'append') {
                // append pode conter sync/histórico: só processa mensagens recentes,
                // recebidas ou enviadas no chat próprio. Histórico antigo é ignorado.
                const bruto = Number(msg.messageTimestamp?.low ?? msg.messageTimestamp ?? 0)
                const timestamp = bruto && bruto < 1e12 ? bruto * 1000 : bruto
                const idade = Date.now() - timestamp
                if (!timestamp || idade > 120000 || idade < -30000) continue
            }
            // try/catch por mensagem: uma com erro não trava as outras do lote
            try { await handler(sock, msg) } catch (e) { console.error('[handler] falha ao processar mensagem:', e) }
        }
    })
}

// Falha transitória antes de registrar os eventos também entra no ciclo
// de reconexão; o bootstrap não encerra o processo por uma oscilação de rede.
async function iniciarConexao() {
    try {
        await conectar()
    } catch (e) {
        console.error('[conexão inicial]', e.message)
        agendarReconexao('falha ao iniciar conexão')
    }
}

module.exports = iniciarConexao
