// ============================================================
// 🤗 GRUPO — regras, boas-vindas, aniversários e lembretes
// Arquivo: dados/social.json
// ============================================================
const { criarStore } = require('./store')
const { jidDe } = require('./identidade')
const { partesLocais } = require('./tempo')
const aluguel = require('./aluguel')
const grupos = require('./grupos')

const db = criarStore('social', { grupos: {}, lembretes: [] })
const FUSO = 'America/Sao_Paulo'
const MAX_POR_PESSOA = 5
const BOAS_VINDAS = '👋 Bem-vindo(a) {nome} ao *{grupo}*!\nDigite *#menu* para ver o que eu faço.'

const grupo = (id) => (db.data.grupos[id] ||= { regras: '', boasVindas: false, mensagem: '', imagemBoasVindas: '', aniversarios: {}, avisado: '' })

function normalizarIdsLembretes() {
    let seq = Number(db.data.sequenciaLembrete) || 0
    let mudou = false
    for (const l of db.data.lembretes) {
        const n = Number(String(l.id || '').replace(/^L/, ''))
        if (Number.isSafeInteger(n)) seq = Math.max(seq, n)
        if (!l.id) {
            l.id = 'L' + String(++seq).padStart(5, '0')
            mudou = true
        }
    }
    db.data.sequenciaLembrete = seq
    if (mudou) db.salvar()
}

function criarLembrete(chat, dono, texto, ms, agora = Date.now()) {
    normalizarIdsLembretes()
    if (!Number.isSafeInteger(ms) || ms < 60000 || ms > 7 * 86400000) return null
    if (db.data.lembretes.filter((l) => l.dono === dono).length >= MAX_POR_PESSOA || db.data.lembretes.length >= 500) return null
    const id = 'L' + String(++db.data.sequenciaLembrete).padStart(5, '0')
    const lembrete = { id, chat, dono, texto: String(texto || '').slice(0, 300), em: agora + ms }
    db.data.lembretes.push(lembrete)
    db.salvar()
    return lembrete
}

// Compatibilidade com a API anterior: retorna booleano.
function lembrar(chat, dono, texto, ms, agora = Date.now()) {
    return Boolean(criarLembrete(chat, dono, texto, ms, agora))
}

function listarLembretes(dono) {
    normalizarIdsLembretes()
    return db.data.lembretes.filter(l => l.dono === dono).sort((a, b) => a.em - b.em)
}

function cancelarLembrete(dono, id) {
    normalizarIdsLembretes()
    const i = db.data.lembretes.findIndex(l => l.dono === dono && l.id === String(id))
    if (i < 0) return { ok: false, erro: 'Lembrete não encontrado ou não pertence a você.' }
    const [lembrete] = db.data.lembretes.splice(i, 1)
    db.salvar()
    return { ok: true, lembrete }
}

function adiarLembrete(dono, id, ms, agora = Date.now()) {
    normalizarIdsLembretes()
    if (!Number.isSafeInteger(ms) || ms < 60000 || ms > 7 * 86400000) return { ok: false, erro: 'Novo prazo deve ficar entre 1 minuto e 7 dias.' }
    const lembrete = db.data.lembretes.find(l => l.dono === dono && l.id === String(id))
    if (!lembrete) return { ok: false, erro: 'Lembrete não encontrado ou não pertence a você.' }
    lembrete.em = agora + ms
    db.salvar()
    return { ok: true, lembrete }
}

// Denúncias privadas para triagem dos administradores do grupo.
function dadosDenuncias() {
    db.data.denuncias ||= []
    db.data.sequenciaDenuncia ||= 0
    return db.data.denuncias
}

function criarDenuncia(chat, reportador, alvo, motivo, agora = Date.now()) {
    const lista = dadosDenuncias()
    const texto = String(motivo || '').trim().slice(0, 500)
    if (!chat || !/^\d{5,20}$/.test(String(reportador)) || !/^\d{5,20}$/.test(String(alvo))) return { ok: false, erro: 'Identidade inválida.' }
    if (reportador === alvo) return { ok: false, erro: 'Você não pode denunciar a si mesmo.' }
    if (texto.length < 8) return { ok: false, erro: 'Explique o motivo com pelo menos 8 caracteres.' }
    const abertas = lista.filter(d => d.chat === chat && d.estado === 'aberta')
    if (abertas.filter(d => d.reportador === reportador).length >= 5) return { ok: false, erro: 'Você já tem cinco denúncias aguardando análise neste grupo.' }
    if (abertas.some(d => d.reportador === reportador && d.alvo === alvo)) return { ok: false, erro: 'Você já denunciou essa pessoa e o caso ainda está aberto.' }
    if (abertas.length >= 100) return { ok: false, erro: 'O grupo atingiu o limite de 100 denúncias abertas.' }
    const id = 'D' + String(++db.data.sequenciaDenuncia).padStart(5, '0')
    const denuncia = { id, chat, reportador, alvo, motivo: texto, estado: 'aberta', criadaEm: agora }
    lista.push(denuncia)
    db.salvar()
    return { ok: true, denuncia }
}

function listarDenuncias(chat) {
    return dadosDenuncias().filter(d => d.chat === chat && d.estado === 'aberta').sort((a, b) => a.criadaEm - b.criadaEm)
}

function resolverDenuncia(chat, id, adminId, nota = '') {
    const denuncia = dadosDenuncias().find(d => d.chat === chat && d.id === String(id) && d.estado === 'aberta')
    if (!denuncia) return { ok: false, erro: 'Denúncia não encontrada ou já resolvida.' }
    denuncia.estado = 'resolvida'
    denuncia.resolvidaPor = adminId
    denuncia.nota = String(nota || '').trim().slice(0, 300)
    denuncia.resolvidaEm = Date.now()
    db.salvar()
    return { ok: true, denuncia }
}

function retirarDenuncia(chat, id, reportador) {
    const denuncia = dadosDenuncias().find(d => d.chat === chat && d.id === String(id) && d.estado === 'aberta')
    if (!denuncia) return { ok: false, erro: 'Denúncia não encontrada ou já encerrada.' }
    if (denuncia.reportador !== reportador) return { ok: false, erro: 'Somente quem denunciou pode retirar este registro.' }
    denuncia.estado = 'retirada'
    denuncia.retiradaEm = Date.now()
    db.salvar()
    return { ok: true, denuncia }
}

// "25/12" → { d: 25, m: 12 } (29/02 vale)
function lerDia(texto) {
    const m = /^(\d{1,2})\/(\d{1,2})$/.exec(String(texto || '').trim())
    if (!m) return null
    const d = Number(m[1]), mes = Number(m[2])
    const conferida = new Date(Date.UTC(2024, mes - 1, d))
    return conferida.getUTCDate() === d && conferida.getUTCMonth() === mes - 1 ? { d, m: mes } : null
}

function urlImagemValida(valor) {
    const texto = String(valor || '').trim()
    if (!texto || texto.length > 2048) return false
    try {
        const u = new URL(texto)
        if (u.protocol !== 'https:' || !u.hostname || u.username || u.password) return false
        const host = u.hostname.toLowerCase()
        if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.startsWith('[')) return false
        if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
            const p = host.split('.').map(Number)
            if (p.some(n => n > 255) || p[0] === 10 || p[0] === 127 || p[0] === 0 ||
                (p[0] === 169 && p[1] === 254) || (p[0] === 172 && p[1] >= 16 && p[1] <= 31) ||
                (p[0] === 192 && p[1] === 168) || p[0] >= 224) return false
        }
        return true
    } catch { return false }
}

const pode = (id, comando) => aluguel.liberado(id) && grupos.permitido(id, comando)

// chamado a cada minuto pelo boot: devolve [chat, texto, mentions]
function varrer(agora = Date.now()) {
    const avisos = []
    const prontos = db.data.lembretes.filter((l) => l.em <= agora)
    if (prontos.length) {
        db.data.lembretes = db.data.lembretes.filter((l) => l.em > agora)
        for (const l of prontos) {
            if (l.chat.endsWith('@g.us') && !pode(l.chat, 'lembrete')) continue
            avisos.push([l.chat, `⏰ *LEMBRETE* @${l.dono}\n\n${l.texto}`, [jidDe(l.dono)]])
        }
    }
    // parabéns: uma vez por dia, depois das 9h
    const hoje = partesLocais(new Date(agora), FUSO)
    const chave = `${hoje.year}-${hoje.month}-${hoje.day}`
    let mudou = prontos.length > 0
    if (hoje.hour >= 9) {
        for (const [id, g] of Object.entries(db.data.grupos)) {
            if (g.avisado === chave || !pode(id, 'aniversario')) continue
            const festa = Object.entries(g.aniversarios || {}).filter(([, a]) => a.d === hoje.day && a.m === hoje.month)
            if (!festa.length) continue
            g.avisado = chave
            mudou = true
            avisos.push([id, `🎂 *HOJE TEM ANIVERSÁRIO!*\n\n${festa.map(([u]) => `🎉 Parabéns, @${u}!`).join('\n')}`, festa.map(([u]) => jidDe(u))])
        }
    }
    if (mudou) db.salvar()
    return avisos
}

// evento de entrada no grupo (ligado no boot.js)
async function aoEntrar(sock, ev) {
    if (ev?.action !== 'add' || !ev.id) return
    const g = db.data.grupos[ev.id]
    if (!g?.boasVindas || !pode(ev.id, 'boasvindas')) return
    const jids = (ev.participants || []).map((p) => (typeof p === 'string' ? p : p.id)).filter(Boolean).slice(0, 10)
    if (!jids.length) return
    let nomeGrupo = 'grupo'
    try { nomeGrupo = (await sock.groupMetadata(ev.id)).subject || nomeGrupo } catch { /* sem dados do grupo */ }
    const nomes = jids.map((j) => `@${j.split('@')[0].split(':')[0]}`).join(' ')
    let texto = (g.mensagem || BOAS_VINDAS).split('{nome}').join(nomes).split('{grupo}').join(nomeGrupo)
    if (g.regras) texto += `\n\n📜 *Regras*\n${g.regras}`
    const mentions = jids
    if (urlImagemValida(g.imagemBoasVindas)) {
        try {
            await sock.sendMessage(ev.id, { image: { url: g.imagemBoasVindas }, caption: texto, mentions })
            return
        } catch (e) {
            console.log(`⚠️ Imagem de boas-vindas indisponível; enviando texto: ${e.message}`)
        }
    }
    await sock.sendMessage(ev.id, { text: texto, mentions })
}

module.exports = { db, grupo, lembrar, criarLembrete, listarLembretes, cancelarLembrete, adiarLembrete, criarDenuncia, listarDenuncias, resolverDenuncia, retirarDenuncia, lerDia, varrer, aoEntrar, urlImagemValida, MAX_POR_PESSOA }
