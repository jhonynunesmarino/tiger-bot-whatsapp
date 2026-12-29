// =====================================================================
// handler.js — recebe CADA mensagem, monta o "contexto" e chama o comando
// =====================================================================
// O contexto (ctx) que todo comando recebe é o mesmo do GARÇOM antigo:
//   { from, sender, senderId, args, text, pushname, reply,
//     isGroup, isAdmin, isDono, isDonoOuAdmin, isBotAdmin,
//     participants, groupMetadata, msg, body, command, prefix, sock }
// Por isso os comandos copiados do bot antigo funcionam sem mudar nada.
// =====================================================================
const fs = require('fs')
const path = require('path')
const commands = require('./src/commands')
const indiceComandos = commands[Symbol.for('garcom.indice')] || new Map(Object.entries(commands))
const config = require('./configurações/configurações.json')
require('./src/lib/env').carregarEnv()
const prefix = String(process.env.BOT_PREFIX || config.prefix || '#')
const numerodono = process.env.BOT_OWNERS ? process.env.BOT_OWNERS.split(',') : (config.numerodono || [])
const { lazyRequire } = require('./src/lib/lazy')
const auditoria = lazyRequire(require.resolve('./src/lib/auditoria'))
const interceptadores = lazyRequire(require.resolve('./src/lib/interceptadores'))
const grupos = lazyRequire(require.resolve('./src/lib/grupos'))
const lote22 = lazyRequire(require.resolve('./src/lib/lote22'))
const motor = lazyRequire(require.resolve('./src/lib/minijogos/motor'))
const aluguel = lazyRequire(require.resolve('./src/lib/aluguel'))
const pagamentos = lazyRequire(require.resolve('./src/lib/pagamentos'))
const moderacaoGrupo = lazyRequire(require.resolve('./src/lib/moderacao-grupo'))
const { canonico, aprender } = require('./src/lib/identidade')
const { limitar } = require('./src/lib/limite')
const opcoes = require('./src/lib/opcoes')
const { enviarBotoes, citavel } = require('./src/utils/interactive')
const respostas = require('./src/ui/respostas')

// Só dígitos de um JID: "5544999@s.whatsapp.net:12" -> "5544999"
const normalizarId = (jid) => String(jid || '').trim().split(':')[0].split('@')[0].replace(/\D/g, '')

// Conjunto de donos (aceita um número ou uma lista no JSON)
const DONOS = new Set([].concat(numerodono || []).map(normalizarId).filter(Boolean))

// ---------------------------------------------------------------------
// Cache de 5s dos dados do grupo (evita perguntar ao WhatsApp a cada msg)
// ---------------------------------------------------------------------
const cacheGrupo = new Map()
const cacheGrupoPendentes = new Map()
const TTL_CACHE_GRUPO = 15000
const MAX_CACHE_GRUPOS = 500
async function obterGroupMetadata(sock, jid) {
    const agora = Date.now()
    const salvo = cacheGrupo.get(jid)
    if (salvo && agora - salvo.at < TTL_CACHE_GRUPO) {
        cacheGrupo.delete(jid)
        cacheGrupo.set(jid, salvo)
        return salvo.metadata
    }
    if (salvo) cacheGrupo.delete(jid)
    // Single-flight: mensagens simultâneas do mesmo grupo compartilham a consulta
    // ao WhatsApp, sem alterar os dados entregues ao restante do handler.
    const pendente = cacheGrupoPendentes.get(jid)
    if (pendente) return pendente
    const consulta = (async () => {
        const metadata = await sock.groupMetadata(jid)
        const porId = new Map()
        for (const p of metadata?.participants || []) for (const id of [p?.id, p?.lid, p?.phoneNumber]) {
            const n = normalizarId(id)
            if (n) porId.set(n, p)
        }
        while (cacheGrupo.size >= MAX_CACHE_GRUPOS) cacheGrupo.delete(cacheGrupo.keys().next().value)
        cacheGrupo.set(jid, { at: Date.now(), metadata, porId })
        return metadata
    })()
    cacheGrupoPendentes.set(jid, consulta)
    try { return await consulta }
    finally { if (cacheGrupoPendentes.get(jid) === consulta) cacheGrupoPendentes.delete(jid) }
}
function invalidarGroupMetadata(jid) {
    if (jid) cacheGrupo.delete(String(jid))
}

// ---------------------------------------------------------------------
// Texto da mensagem (inclui legenda e resposta de botões)
// ---------------------------------------------------------------------
// Devolve { texto, botao }: `botao` é true quando o texto veio do clique em um botão/lista.
function pegarEntrada(m) {
    let botao = ''
    try {
        const json = m.interactiveResponseMessage?.nativeFlowResponseMessage?.paramsJson
        if (json) botao = JSON.parse(json).id || ''
    } catch { /* JSON inválido: ignora */ }
    const doBotao =
        m.buttonsResponseMessage?.selectedButtonId ||
        m.templateButtonReplyMessage?.selectedId ||
        m.listResponseMessage?.singleSelectReply?.selectedRowId ||
        botao || ''
    if (doBotao) return { texto: String(doBotao), botao: true }
    return {
        texto: m.conversation || m.extendedTextMessage?.text || m.imageMessage?.caption || m.videoMessage?.caption || '',
        botao: false
    }
}
const pegarTexto = (m) => pegarEntrada(m).texto

// ---------------------------------------------------------------------
// Proteções contra cliques repetidos e comandos simultâneos
// ---------------------------------------------------------------------
// 1) o mesmo id de mensagem nunca é processado duas vezes (reentrega do WhatsApp)
const vistos = new Map()
const TTL_VISTOS = 120000
const MAX_VISTOS = 10000
let insercoesVistos = 0
function jaProcessado(id, agora = Date.now()) {
    if (!id) return false
    if (vistos.has(id)) return true
    vistos.set(id, agora)
    // Map preserva a ordem de inserção: limpeza amortizada O(expirados), sem
    // percorrer milhares de mensagens em toda chamada de handler.
    if ((++insercoesVistos & 255) === 0 || vistos.size > MAX_VISTOS) {
        for (const [k, t] of vistos) {
            if (agora - t <= TTL_VISTOS && vistos.size <= MAX_VISTOS) break
            vistos.delete(k)
        }
    }
    return false
}
// 2) duplo toque no mesmo botão (mesmo jogador, mesma ação, <700 ms) conta uma vez só
const cliques = new Map()
const TTL_CLIQUES = 5000
const MAX_CLIQUES = 4000
let insercoesCliques = 0
function cliqueDuplicado(chave, agora = Date.now()) {
    const t = cliques.get(chave) || 0
    cliques.delete(chave)
    cliques.set(chave, agora)
    if ((++insercoesCliques & 127) === 0 || cliques.size > MAX_CLIQUES) {
        for (const [k, v] of cliques) {
            if (agora - v <= TTL_CLIQUES && cliques.size <= MAX_CLIQUES) break
            cliques.delete(k)
        }
    }
    return agora - t < 700
}
// 3) fila por jogador: comandos do mesmo jogador rodam em ordem (ninguém "intercala" ações);
//    jogadores diferentes não esperam um pelo outro. Um comando travado libera a fila em 30 s.
const filas = new Map()
function emFila(chave, fn) {
    const anterior = filas.get(chave) || Promise.resolve()
    const atual = anterior.then(() => {
        let timer
        return Promise.race([
            Promise.resolve().then(fn),
            new Promise((resolve) => { timer = setTimeout(resolve, 30000); timer.unref?.() })
        ]).finally(() => clearTimeout(timer))
    })
    filas.set(chave, atual)
    atual.finally(() => { if (filas.get(chave) === atual) filas.delete(chave) }).catch(() => {})
    return atual
}

// ---------------------------------------------------------------------
// AntiLink: o comando #antilink só liga/desliga (dados/antilink.json);
// quem apaga o link é este trecho. Relê o arquivo só se ele mudou.
// ---------------------------------------------------------------------
const ARQ_ANTILINK = path.join(process.cwd(), 'dados', 'antilink.json')
const antiLink = { data: {}, mtimeMs: 0, checkedAt: 0 }
function antiLinkLigado(grupo) {
    const agora = Date.now()
    if (agora - antiLink.checkedAt >= 2000) {
        antiLink.checkedAt = agora
        try {
            const mtimeMs = fs.statSync(ARQ_ANTILINK).mtimeMs
            if (mtimeMs !== antiLink.mtimeMs) {
                antiLink.data = JSON.parse(fs.readFileSync(ARQ_ANTILINK, 'utf8')) || {}
                antiLink.mtimeMs = mtimeMs
            }
        } catch { antiLink.data = {}; antiLink.mtimeMs = 0 }
    }
    return antiLink.data[grupo] === true
}
const TEM_LINK = /(https?:\/\/|www\.|chat\.whatsapp\.com\/|t\.me\/|discord\.gg\/|discord\.com\/invite\/)/i
const CONVITE = /(chat\.whatsapp\.com\/|t\.me\/|discord\.gg\/|discord\.com\/invite\/)/i

// Mensagens de pagamento guardam a nota em campos internos, não em `body`.
// Percorre apenas o payload da mensagem e ignora contexto/citações para não
// atribuir ao autor um link que apareceu somente na mensagem respondida.
function inspecionarPayload(valor, profundidade = 0, chave = '') {
    if (!valor || profundidade > 9) return { textos: [], pagamento: false }
    if (typeof valor === 'string') return { textos: [valor], pagamento: /payment|pagamento/i.test(chave) }
    if (typeof valor !== 'object' || Buffer.isBuffer(valor)) return { textos: [], pagamento: false }
    const textos = []
    let pagamento = /payment|pagamento/i.test(chave)
    for (const [k, v] of Object.entries(valor)) {
        if (/contextInfo|quotedMessage|senderKeyDistributionMessage|messageContextInfo/i.test(k)) continue
        const parte = inspecionarPayload(v, profundidade + 1, k)
        textos.push(...parte.textos)
        pagamento ||= parte.pagamento
    }
    return { textos, pagamento }
}
function detectarTransferencia(msg) {
    const payload = inspecionarPayload(msg?.message || {})
    const texto = payload.textos.join(' \\n ')
    const links = texto.match(/chat\.whatsapp\.com\//gi) || []
    const normalizado = texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    const fraseTransferencia = /transferencia\s+de\s+grupo|esse\s+grupo\s+sera\s+apagado[\s\S]{0,180}entre\s+no\s+novo\s+grupo/i.test(normalizado)
    return links.length > 0 && (payload.pagamento || (fraseTransferencia && links.length >= 2))
}
const COMANDOS_COM_LINK = new Set(['video', 'verificar', 'pesquisar'])

// =====================================================================
function ehChatProprio(sock, key) {
    const jid = String(key?.remoteJid || '')
    if (!jid || jid.endsWith('@g.us') || jid === 'status@broadcast') return false
    const meusJids = [sock?.user?.id, sock?.user?.lid, sock?.user?.jid, sock?.user?.phoneNumber].filter(Boolean).map((v) => String(v).trim())
    const alvo = normalizarId(jid)
    return meusJids.some((v) => normalizarId(v) === alvo && alvo.length >= 7)
}

module.exports = async function handler(sock, msg) {
    if (!msg?.message || !msg.key) return

    // Mensagens temporárias / de visualização única vêm "embrulhadas"
    msg.message =
        msg.message.ephemeralMessage?.message ||
        msg.message.viewOnceMessage?.message ||
        msg.message.viewOnceMessageV2?.message ||
        msg.message

    const from = msg.key.remoteJid
    if (!from || from === 'status@broadcast') return

    const isGroup = from.endsWith('@g.us')
    const chatProprio = !isGroup && ehChatProprio(sock, msg.key)
    // Mensagens enviadas pelo bot em grupos/outros chats nunca são comandos.
    // No chat consigo mesmo, comandos do dono são permitidos.
    if (msg.key.fromMe && !chatProprio) return
    const sender = isGroup ? (msg.key.participant || msg.participant || msg.key.participantAlt) : from
    if (!sender) return

    if (jaProcessado(msg.key.id && `${from}:${msg.key.id}`)) return

    const entrada = pegarEntrada(msg.message)
    let body = String(entrada.texto || '').trimStart()
    if (msg.key.fromMe && !body.startsWith(prefix) && !/^\d{1,2}$/.test(body.trim())) return
    let viaBotao = entrada.botao
    aprender(sender, msg.key.participantAlt, isGroup ? '' : msg.key.remoteJidAlt)
    const senderId0 = canonico(normalizarId(sender))

    // Resposta numérica ("1") a um menu que foi enviado como texto numerado (botões falharam)
    if (!viaBotao && /^\d{1,2}$/.test(body.trim()) && !interceptadores.emJogo(from, senderId0)) {
        const alvoNum = opcoes.resolver(from, senderId0, body.trim())
        if (alvoNum) { body = alvoNum; viaBotao = true }
    }
    if (msg.key.fromMe && !viaBotao && !body.startsWith(prefix)) return
    if (viaBotao && !body.startsWith(prefix)) body = prefix + body.trim()
    if (viaBotao && cliqueDuplicado(`${senderId0}|${from}|${body}`)) return

    const isCmd = body.startsWith(prefix)
    const partesComando = isCmd ? body.slice(prefix.length).trim().split(/\s+/) : []
    const primeira = partesComando.shift() || ''
    const args = partesComando
    let command = primeira.toLowerCase()
    // "#Caçar" e "#Missões" valem como "#cacar" e "#missoes"
    if (!indiceComandos.has(command)) {
        const semAcento = command.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        if (indiceComandos.has(semAcento)) command = semAcento
    }
    const text = args.join(' ')

    const senderId = senderId0
    const rawId = normalizarId(sender)
    // no privado o WhatsApp novo pode entregar o remetente como @lid; o número vem em remoteJidAlt
    const isDono = chatProprio || [rawId, normalizarId(msg.key.participantAlt), isGroup ? '' : normalizarId(msg.key.remoteJidAlt)].some((id) => DONOS.has(id))
    if (isCmd && !isDono && lote22.bloqueado(senderId)) { if (limitar(`${senderId}:bloqueio-lote22`, 60000)) await sock.sendMessage(from, { text: '⛔ Seu acesso ao bot foi bloqueado pelo administrador.' }); return }
    // hasOwn: "#constructor" ou "#__proto__" não são comandos
    const comando = isCmd ? indiceComandos.get(command) || null : null

    // 💳 Aluguel: grupo sem aluguel em dia só recebe o aviso (o dono passa sempre)
    if (isGroup && !isDono && !aluguel.liberado(from) && !['aluguel', 'planos'].includes(comando?.name)) {
        if (comando && limitar(`${from}:aluguel`, 10 * 60 * 1000)) {
            await sock.sendMessage(from, { text: `⛔ *O bot não está ativo neste grupo.*\n${aluguel.comoPagar(prefix)}` })
        }
        return
    }

    // Só pergunta os dados do grupo quando realmente precisa
    const precisaGrupo = isGroup && (comando || antiLinkLigado(from) || moderacaoGrupo.temProtecao(from) || moderacaoGrupo.transferenciaAtiva(from))
    let groupMetadata = null
    let participants = []
    if (precisaGrupo) {
        try {
            groupMetadata = await obterGroupMetadata(sock, from)
            participants = groupMetadata?.participants || []
            for (const p of participants) aprender(p?.id, p?.lid, p?.phoneNumber)
        } catch (e) {
            console.log('⚠️ Não foi possível obter os participantes:', e.message)
        }
    }

    // Admin: o WhatsApp novo identifica por id OU por lid, então testa os dois
    const indiceGrupo = isGroup ? cacheGrupo.get(from)?.porId : null
    const acha = (alvos) => {
        for (const alvo of alvos) { const p = alvo && indiceGrupo?.get(alvo); if (p) return p }
        return null
    }
    const isAdmin = Boolean(isGroup && acha([rawId, normalizarId(msg.key.participantAlt)])?.admin)
    const isBotAdmin = Boolean(isGroup && acha([normalizarId(sock.user?.id), normalizarId(sock.user?.lid)])?.admin)
    const isDonoOuAdmin = isDono || isAdmin

    // Proteção específica contra golpe de transferência de grupo, inclusive
    // requestPaymentMessage, cuja nota não aparece em pegarEntrada()/body.
    if (isGroup && moderacaoGrupo.transferenciaAtiva(from) && !isDono && !isAdmin && detectarTransferencia(msg)) {
        const regra = moderacaoGrupo.obterTransferencia(from)
        let apagada = false
        try {
            await sock.sendMessage(from, { delete: msg.key })
            apagada = true
        } catch (e) {
            console.log('⚠️ Não consegui apagar convite suspeito:', e.message)
        }
        if (regra.punicao === 'remover') {
            try {
                await sock.groupParticipantsUpdate(from, [sender], 'remove')
                await sock.sendMessage(from, { text: `🚨 @${rawId}, convite de transferência de grupo detectado. Mensagem ${apagada ? 'apagada' : 'não pôde ser apagada'} e autor removido.`, mentions: [sender] })
                return
            } catch (e) {
                console.log('⚠️ Remoção do autor recusada:', e.message)
            }
        }
        const n = moderacaoGrupo.adicionarAdvertencia(from, rawId)
        await sock.sendMessage(from, {
            text: `🚨 *PROTEÇÃO CONTRA TRANSFERÊNCIA*\\n@${rawId}, convite suspeito ${apagada ? 'apagado' : 'detectado, mas o WhatsApp não permitiu apagar'}. Advertência ${n}/3.\\nAdministradores podem configurar: #antilink punir advertir|remover.`,
            mentions: [sender]
        })
        return
    }
    // todos os ids conhecidos de quem falou (número e @lid)
    const ids = [rawId, normalizarId(msg.key.participantAlt), isGroup ? '' : normalizarId(msg.key.remoteJidAlt)].filter(Boolean)
    // restrições do grupo (o dono do bot passa sempre)
    const liberado = (nome) => !isGroup || isDono || grupos.permitido(from, nome)

    // Responder a um clique de botão: nunca cita a própria resposta do botão (o envio falharia)
    const reply = (t) => sock.sendMessage(from, { text: t }, citavel(msg) ? { quoted: msg } : {})
    const sockCmd = citavel(msg) ? sock : new Proxy(sock, {
        get(alvo, prop) {
            if (prop === 'sendMessage') return (jid, conteudo, opts = {}) => alvo.sendMessage(jid, conteudo, opts && opts.quoted === msg ? { ...opts, quoted: undefined } : opts)
            const v = alvo[prop]
            return typeof v === 'function' ? v.bind(alvo) : v
        }
    })

    // Proteções de flood e palavras configuradas por grupo.
    if (isGroup && moderacaoGrupo.temProtecao(from)) {
        const bloqueada = await moderacaoGrupo.aoMensagem(sock, msg, { from, sender, senderId, body, isAdmin, isDono })
        if (bloqueada) return
    }

    // 🔗 AntiLink (donos e admins podem mandar link)
    // Prefixo "#" não libera link: só os comandos que precisam de um link, e nunca para convite de grupo
    const linkPermitido = comando && liberado(comando.name) && COMANDOS_COM_LINK.has(comando.name) && !CONVITE.test(body)
    if (isGroup && antiLinkLigado(from) && TEM_LINK.test(body) && !isDono && !isAdmin && !linkPermitido) {
        try {
            await sock.sendMessage(from, { delete: msg.key })
            await sock.sendMessage(from, {
                text: `🚫 *ANTILINK*\n\n@${rawId}\n\n❌ Links não são permitidos neste grupo.`,
                mentions: [sender]
            })
        } catch (e) {
            console.log('⚠️ Erro ao remover link:', e.message)
        }
        return
    }

    // Mensagem SEM prefixo: pode ser uma jogada de minijogo ("a", "3", "B5", "pedir")
    // ou a jogada escondida do duelo de pedra-papel-tesoura no privado.
    // (hook novo; só consulta salas em memória, então é barato)
    if (!isCmd) {
        // jogo bloqueado no grupo também para as jogadas sem prefixo da partida aberta
        const sala = isGroup && motor.obter(from)
        if (sala && !liberado(sala.jogo === 'vinteum' ? '21' : sala.jogo)) return
        try { await interceptadores.aoMensagem(sock, msg, { from, sender, senderId, body, isGroup }) }
        catch (e) { console.error('[handler] erro em jogada de minijogo:', e) }
        return
    }

    if (!comando) {
        // Clique em botão antigo/inexistente: responde em vez de ficar mudo
        if (viaBotao) {
            const aviso = `⚠️ Essa opção não existe mais (*${body.split(/\s+/)[0]}*). Abra o menu para continuar.`
            try { await enviarBotoes(sockCmd, from, { text: aviso, buttons: [{ text: '🏰 Menu', id: 'menu' }], dono: senderId }) } catch { /* sem resposta possível */ }
        }
        return
    }

    if (!liberado(comando.name)) {
        // um aviso a cada 30 s por pessoa: comando bloqueado não pode virar flood
        if (grupos.obter(from).avisar && limitar(`${senderId}|${from}:bloqueado`, 30000)) await reply(`⛔ *${prefix}${command}* não está liberado neste grupo.`)
        return
    }

    auditoria.registrar({ comando: comando.name, categoria: comando.categoria || 'geral', grupo: isGroup })
    await emFila(senderId, () => executar())

    async function executar() {
    try {
        await comando.run(sockCmd, msg, {
            from, sender, senderId, args, text, pushname: msg.pushName || 'Usuário', reply,
            isGroup, isAdmin, isDono, isDonoOuAdmin, isBotAdmin,
            participants, groupMetadata, msg, body, command, prefix, sock: sockCmd, viaBotao, ids,
            isPremium: Boolean(pagamentos.statusPremium(senderId))
        })
    } catch (e) {
        console.error(`[handler] erro em ${prefix}${command}:`, e)
        try {
            await enviarBotoes(sockCmd, from, { text: respostas.erro('AÇÃO NÃO CONCLUÍDA', ['Ocorreu um erro ao executar essa ação.', 'Seu personagem não foi prejudicado; tente de novo.']), buttons: [{ text: '🔄 Tentar de novo', id: body.slice(prefix.length) }, { text: '🏰 Menu', id: 'menu' }], dono: senderId })
        } catch { reply('❌ Ocorreu um erro ao executar o comando.').catch(() => {}) }
    }
    }
}

// Só para testes: zera as proteções em memória (ids vistos e duplo clique)
module.exports._resetar = () => { vistos.clear(); cliques.clear(); filas.clear(); cacheGrupo.clear(); cacheGrupoPendentes.clear(); insercoesVistos = 0; insercoesCliques = 0 }
module.exports._invalidarGrupo = invalidarGroupMetadata
module.exports._cacheInfo = () => ({ vistos: vistos.size, cliques: cliques.size, grupos: cacheGrupo.size })
module.exports._cacheTest = { jaProcessado, cliqueDuplicado, obterGroupMetadata }
