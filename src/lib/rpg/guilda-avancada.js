// 🏰 Gestão avançada de guildas — persistência no mesmo dados/rpg.json.
// Todas as mutações são síncronas, validadas e registradas para auditoria.
const jogador = require('../jogador')
const social = require('./social')
const { ITENS } = require('./conteudo-rpg')

const PERMISSOES = ['convidar', 'candidaturas', 'membros', 'tesouraria', 'armazem', 'eventos', 'tarefas', 'avisos']
const CARGOS = ['membro', 'oficial', 'recrutador', 'tesoureiro', 'moderador']
const PADRAO_CARGOS = {
    oficial: ['convidar', 'candidaturas', 'membros', 'eventos', 'tarefas', 'avisos'],
    recrutador: ['convidar', 'candidaturas'],
    tesoureiro: ['tesouraria', 'armazem'],
    moderador: ['membros', 'eventos', 'tarefas', 'avisos'],
    membro: []
}
const MAX_LOG = 100
const MAX_MEMBROS = 20
const MAX_ARMAZEM = 5000
const MAX_QTD_ITEM = 999

const guildas = () => social.guildas()
const chave = nome => social.chaveGuilda(nome)
const contexto = id => {
    const j = jogador.pegar(id)
    const g = j && social.guildaDe(j)
    if (!j) return { ok: false, erro: 'Você precisa de um personagem.' }
    if (!g) return { ok: false, erro: 'Você não está em uma guilda.' }
    garantir(g)
    if (g.suspensos?.[id]) return { ok: false, erro: 'Sua participação na guilda está suspensa.' }
    return { ok: true, jogador: j, guilda: g }
}
function garantir(g) {
    g.convites ||= []
    g.candidaturas ||= []
    g.cargos ||= {}
    g.permissoes ||= {}
    g.suspensos ||= {}
    g.expulsos ||= []
    g.historico ||= []
    g.extrato ||= []
    g.metas ||= []
    g.armazem ||= {}
    g.logItens ||= []
    g.eventos ||= []
    g.tarefas ||= []
    g.avisos ||= []
    g.aliancas ||= []
    g.pedidosAlianca ||= []
    g.pontos ||= {}
    g.sequencias ||= {}
    g.descricao ||= ''
    g.regras ||= ''
    g.banco = Number.isSafeInteger(g.banco) && g.banco >= 0 ? g.banco : 0
    g.contribuicoes ||= {}
    return g
}
function novoId(g, tipo, prefixo) {
    g.sequencias[tipo] = (Number(g.sequencias[tipo]) || 0) + 1
    return prefixo + String(g.sequencias[tipo]).padStart(5, '0')
}
function log(g, tipo, autor, detalhes = {}) {
    const item = { id: novoId(g, 'log', 'H'), tipo, autor: String(autor), detalhes, em: Date.now() }
    g.historico.unshift(item)
    if (g.historico.length > MAX_LOG) g.historico.length = MAX_LOG
    jogador.salvar()
    return item
}
function ledger(g, tipo, autor, valor, detalhe = '') {
    g.extrato.unshift({ id: novoId(g, 'extrato', 'X'), tipo, autor: String(autor), valor, detalhe: String(detalhe).slice(0, 100), em: Date.now() })
    if (g.extrato.length > MAX_LOG) g.extrato.length = MAX_LOG
}
function cargo(g, id) { return g.lider === id ? 'lider' : (g.cargos[id] || 'membro') }
function pode(g, id, permissao) {
    if (g.lider === id) return true
    const c = cargo(g, id)
    const custom = g.permissoes[c]?.[permissao]
    if (typeof custom === 'boolean') return custom
    return (PADRAO_CARGOS[c] || []).includes(permissao)
}
function exigir(g, id, permissao) {
    return pode(g, id, permissao) ? null : { ok: false, erro: 'Seu cargo não tem permissão para esta ação.' }
}
function membro(g, id) { return g.membros.includes(String(id)) }
function alvoValido(id) { return /^\d{5,20}$/.test(String(id || '')) }
function qtdValida(qtd) { return Number.isSafeInteger(qtd) && qtd > 0 && qtd <= MAX_QTD_ITEM }
function limparPendentes(lista, agora = Date.now()) {
    for (const x of lista) if (x.estado === 'pendente' && x.expiraEm && x.expiraEm <= agora) x.estado = 'expirado'
}
function adicionarMembro(g, id) {
    if (!alvoValido(id) || !jogador.pegar(id)) return { ok: false, erro: 'Jogador sem personagem ou identidade inválida.' }
    if (jogador.pegar(id).guilda) return { ok: false, erro: 'Esse jogador já pertence a uma guilda.' }
    if (g.membros.length >= MAX_MEMBROS) return { ok: false, erro: 'A guilda atingiu o limite de 20 membros.' }
    g.membros.push(String(id))
    jogador.pegar(id).guilda = g.chave
    jogador.salvar()
    return { ok: true }
}

// Recrutamento: convite enviado pela guilda, candidatura iniciada pelo jogador.
function convidar(id, alvoId) {
    const c = contexto(id); if (!c.ok) return c
    const { guilda: g } = c
    const p = exigir(g, id, 'convidar'); if (p) return p
    if (!alvoValido(alvoId) || !jogador.pegar(alvoId)) return { ok: false, erro: 'O alvo precisa ter personagem.' }
    if (String(id) === String(alvoId)) return { ok: false, erro: 'Você já faz parte da guilda.' }
    if (jogador.pegar(alvoId).guilda) return { ok: false, erro: 'O alvo já está em uma guilda.' }
    limparPendentes(g.convites)
    if (g.convites.filter(x => x.estado === 'pendente').length >= 50) return { ok: false, erro: 'A guilda atingiu o limite de 50 convites pendentes.' }
    if (g.convites.some(x => x.alvo === String(alvoId) && x.estado === 'pendente')) return { ok: false, erro: 'Já existe convite pendente para esse jogador.' }
    const convite = { id: novoId(g, 'convite', 'CV'), de: String(id), alvo: String(alvoId), estado: 'pendente', criadoEm: Date.now(), expiraEm: Date.now() + 7 * 86400000 }
    g.convites.push(convite); log(g, 'convite_enviado', id, { alvo: String(alvoId), convite: convite.id })
    return { ok: true, convite, guilda: g }
}
function listarConvites(id) {
    if (!jogador.pegar(id)) return { ok: false, erro: 'Você precisa de personagem.' }
    const recebidos = [], enviados = []
    for (const g of Object.values(guildas())) {
        garantir(g); limparPendentes(g.convites)
        for (const x of g.convites) if (x.estado === 'pendente') {
            const item = { ...x, guilda: g.nome }
            if (x.alvo === String(id)) recebidos.push(item)
            if (x.de === String(id)) enviados.push(item)
        }
    }
    return { ok: true, recebidos, enviados }
}
function aceitarConvite(id, conviteId) {
    if (!alvoValido(id)) return { ok: false, erro: 'Identidade inválida.' }
    const j = jogador.pegar(id); if (!j) return { ok: false, erro: 'Você precisa de personagem.' }
    if (j.guilda) return { ok: false, erro: 'Saia da guilda atual antes de aceitar outro convite.' }
    for (const g of Object.values(guildas())) {
        garantir(g); limparPendentes(g.convites)
        const x = g.convites.find(v => v.id === conviteId && v.alvo === String(id) && v.estado === 'pendente')
        if (!x) continue
        const r = adicionarMembro(g, id); if (!r.ok) return r
        x.estado = 'aceito'; x.respondidoEm = Date.now()
        log(g, 'convite_aceito', id, { convite: conviteId })
        return { ok: true, guilda: g }
    }
    return { ok: false, erro: 'Convite não encontrado, expirado ou não pertence a você.' }
}
function responderConvite(id, conviteId, aceitar) {
    for (const g of Object.values(guildas())) {
        garantir(g); limparPendentes(g.convites)
        const x = g.convites.find(v => v.id === conviteId && v.alvo === String(id) && v.estado === 'pendente')
        if (!x) continue
        x.estado = aceitar ? 'aceito' : 'recusado'; x.respondidoEm = Date.now()
        if (aceitar) {
            const j = jogador.pegar(id)
            if (!j || j.guilda) { x.estado = 'pendente'; return { ok: false, erro: 'Você já está em uma guilda ou não tem personagem.' } }
            const r = adicionarMembro(g, id); if (!r.ok) { x.estado = 'pendente'; return r }
        }
        log(g, aceitar ? 'convite_aceito' : 'convite_recusado', id, { convite: conviteId })
        return { ok: true, guilda: g }
    }
    return { ok: false, erro: 'Convite não encontrado ou não pertence a você.' }
}
function cancelarConvite(id, conviteId) {
    const c = contexto(id); if (!c.ok) return c
    const x = c.guilda.convites.find(v => v.id === conviteId && v.de === String(id) && v.estado === 'pendente')
    if (!x) return { ok: false, erro: 'Convite pendente não encontrado.' }
    x.estado = 'cancelado'; x.respondidoEm = Date.now()
    log(c.guilda, 'convite_cancelado', id, { convite: conviteId })
    return { ok: true, convite: x }
}
function candidatar(id, nomeGuilda, mensagem = '') {
    const j = jogador.pegar(id); if (!j) return { ok: false, erro: 'Você precisa de personagem.' }
    if (j.guilda) return { ok: false, erro: 'Saia da guilda atual antes de se candidatar.' }
    const g = guildas()[chave(nomeGuilda)]
    if (!g) return { ok: false, erro: 'Guilda não encontrada.' }
    garantir(g); limparPendentes(g.candidaturas)
    if (g.recrutamentoAberto === false) return { ok: false, erro: 'Esta guilda não está recebendo candidaturas.' }
    if (g.candidaturas.some(x => x.jogador === String(id) && x.estado === 'pendente')) return { ok: false, erro: 'Você já tem candidatura pendente.' }
    if (g.candidaturas.filter(x => x.estado === 'pendente').length >= 30) return { ok: false, erro: 'A guilda atingiu o limite de candidaturas pendentes.' }
    const candidatura = { id: novoId(g, 'candidatura', 'AP'), jogador: String(id), mensagem: String(mensagem).trim().slice(0, 250), estado: 'pendente', criadaEm: Date.now(), expiraEm: Date.now() + 7 * 86400000 }
    g.candidaturas.push(candidatura); log(g, 'candidatura_criada', id, { candidatura: candidatura.id })
    return { ok: true, candidatura, guilda: g }
}
function listarCandidaturas(id) {
    const c = contexto(id); if (!c.ok) return c
    const p = exigir(c.guilda, id, 'candidaturas'); if (p) return p
    limparPendentes(c.guilda.candidaturas)
    return { ok: true, candidaturas: c.guilda.candidaturas.filter(x => x.estado === 'pendente') }
}
function decidirCandidatura(id, candidaturaId, aprovar) {
    const c = contexto(id); if (!c.ok) return c
    const p = exigir(c.guilda, id, 'candidaturas'); if (p) return p
    const x = c.guilda.candidaturas.find(v => v.id === candidaturaId && v.estado === 'pendente')
    if (!x) return { ok: false, erro: 'Candidatura não encontrada ou já encerrada.' }
    if (aprovar) {
        const r = adicionarMembro(c.guilda, x.jogador); if (!r.ok) return r
    }
    x.estado = aprovar ? 'aprovada' : 'reprovada'; x.respondidaEm = Date.now(); x.avaliadaPor = String(id)
    log(c.guilda, aprovar ? 'candidatura_aprovada' : 'candidatura_reprovada', id, { candidatura: candidaturaId, jogador: x.jogador })
    return { ok: true, candidatura: x }
}

// Governança, cargos e permissões.
function suspender(id, alvoId, motivo = '') {
    const c = contexto(id); if (!c.ok) return c
    if (c.guilda.lider !== String(id)) return { ok: false, erro: 'Somente o líder pode suspender membros.' }
    if (String(alvoId) === String(id) || !membro(c.guilda, alvoId)) return { ok: false, erro: 'Alvo inválido ou não é membro da guilda.' }
    c.guilda.suspensos[alvoId] = { por: String(id), motivo: String(motivo).trim().slice(0, 180), em: Date.now() }
    log(c.guilda, 'membro_suspenso', id, { alvo: String(alvoId), motivo: String(motivo).slice(0, 80) })
    return { ok: true }
}
function reativar(id, alvoId) {
    const c = contexto(id); if (!c.ok) return c
    if (c.guilda.lider !== String(id)) return { ok: false, erro: 'Somente o líder pode reativar membros.' }
    if (!c.guilda.suspensos[alvoId]) return { ok: false, erro: 'Membro não está suspenso.' }
    delete c.guilda.suspensos[alvoId]; log(c.guilda, 'membro_reativado', id, { alvo: String(alvoId) })
    return { ok: true }
}
function expulsos(id) {
    const c = contexto(id); if (!c.ok) return c
    return { ok: true, expulsos: c.guilda.expulsos.slice(0, 30) }
}
function definirRegras(id, texto) {
    const c = contexto(id); if (!c.ok) return c
    if (c.guilda.lider !== String(id)) return { ok: false, erro: 'Somente o líder pode alterar as regras.' }
    const valor = String(texto || '').trim().slice(0, 1500)
    if (valor.length < 10) return { ok: false, erro: 'As regras precisam ter pelo menos 10 caracteres.' }
    c.guilda.regras = valor; log(c.guilda, 'regras_atualizadas', id, {})
    return { ok: true, regras: valor }
}
function listarCargos(id) {
    const c = contexto(id); if (!c.ok) return c
    return { ok: true, cargos: CARGOS, membros: c.guilda.membros.map(m => ({ id: m, nome: jogador.pegar(m)?.nome || m, cargo: cargo(c.guilda, m) })) }
}
function atribuirCargo(id, alvoId, nomeCargo) {
    const c = contexto(id); if (!c.ok) return c
    if (c.guilda.lider !== String(id)) return { ok: false, erro: 'Somente o líder pode atribuir cargos.' }
    if (!membro(c.guilda, alvoId) || String(alvoId) === c.guilda.lider) return { ok: false, erro: 'O alvo precisa ser membro e não pode ser o líder.' }
    if (!CARGOS.includes(nomeCargo) || nomeCargo === 'lider') return { ok: false, erro: 'Cargo inválido.' }
    if (nomeCargo === 'membro') delete c.guilda.cargos[alvoId]
    else c.guilda.cargos[alvoId] = nomeCargo
    log(c.guilda, 'cargo_atribuido', id, { alvo: String(alvoId), cargo: nomeCargo })
    return { ok: true, cargo: nomeCargo }
}
function revogarCargo(id, alvoId) { return atribuirCargo(id, alvoId, 'membro') }
function listarPermissoes(id) {
    const c = contexto(id); if (!c.ok) return c
    const mapa = {}
    for (const cargoNome of CARGOS) mapa[cargoNome] = { ...(PADRAO_CARGOS[cargoNome] || []).reduce((o, p) => (o[p] = true, o), {}), ...(c.guilda.permissoes[cargoNome] || {}) }
    return { ok: true, permissoes: mapa }
}
function definirPermissao(id, cargoNome, permissao, valor) {
    const c = contexto(id); if (!c.ok) return c
    if (c.guilda.lider !== String(id)) return { ok: false, erro: 'Somente o líder pode alterar permissões.' }
    if (!CARGOS.includes(cargoNome) || cargoNome === 'lider' || !PERMISSOES.includes(permissao) || typeof valor !== 'boolean') return { ok: false, erro: 'Cargo, permissão ou valor inválido.' }
    c.guilda.permissoes[cargoNome] ||= {}
    c.guilda.permissoes[cargoNome][permissao] = valor
    log(c.guilda, 'permissao_alterada', id, { cargo: cargoNome, permissao, valor })
    return { ok: true }
}

// Auditoria e finanças.
function historico(id, limite = 20) {
    const c = contexto(id); if (!c.ok) return c
    const n = Math.max(1, Math.min(50, Number(limite) || 20))
    return { ok: true, itens: c.guilda.historico.slice(0, n) }
}
function extrato(id, limite = 20) {
    const c = contexto(id); if (!c.ok) return c
    const n = Math.max(1, Math.min(50, Number(limite) || 20))
    return { ok: true, itens: c.guilda.extrato.slice(0, n), saldo: c.guilda.banco }
}
function contribuicoes(id) {
    const c = contexto(id); if (!c.ok) return c
    const itens = Object.entries(c.guilda.contribuicoes).map(([m, v]) => ({ id: m, nome: jogador.pegar(m)?.nome || 'Ex-membro', valor: v })).sort((a, b) => b.valor - a.valor)
    return { ok: true, itens }
}

// Metas financeiras com contribuições rastreáveis.
function criarMeta(id, titulo, alvo) {
    const c = contexto(id); if (!c.ok) return c
    const p = exigir(c.guilda, id, 'tesouraria'); if (p) return p
    const nome = String(titulo || '').trim().slice(0, 50)
    if (nome.length < 3 || !Number.isSafeInteger(alvo) || alvo < 1 || alvo > 100_000_000) return { ok: false, erro: 'Use título com 3+ caracteres e meta entre 1 e 100.000.000 moedas.' }
    if (c.guilda.metas.filter(x => x.estado === 'aberta').length >= 10) return { ok: false, erro: 'A guilda já tem dez metas abertas.' }
    const meta = { id: novoId(c.guilda, 'meta', 'M'), titulo: nome, alvo, arrecadado: 0, estado: 'aberta', criadaPor: String(id), criadaEm: Date.now() }
    c.guilda.metas.push(meta); log(c.guilda, 'meta_criada', id, { meta: meta.id, alvo })
    return { ok: true, meta }
}
function listarMetas(id) {
    const c = contexto(id); if (!c.ok) return c
    return { ok: true, metas: c.guilda.metas.slice(-20).reverse() }
}
function doarMeta(id, metaId, valor) {
    const c = contexto(id); if (!c.ok) return c
    if (!Number.isSafeInteger(valor) || valor < 1 || valor > 1_000_000) return { ok: false, erro: 'Valor deve ser de 1 a 1.000.000 moedas.' }
    const meta = c.guilda.metas.find(x => x.id === metaId && x.estado === 'aberta')
    if (!meta) return { ok: false, erro: 'Meta aberta não encontrada.' }
    if (c.jogador.moedas < valor) return { ok: false, erro: 'Moedas pessoais insuficientes.' }
    if (c.guilda.banco + valor > 1_000_000_000) return { ok: false, erro: 'Banco da guilda atingiu o limite.' }
    c.jogador.moedas -= valor; c.guilda.banco += valor; meta.arrecadado += valor
    c.guilda.contribuicoes[id] = (c.guilda.contribuicoes[id] || 0) + valor
    ledger(c.guilda, 'meta', id, valor, meta.titulo); log(c.guilda, 'meta_contribuida', id, { meta: metaId, valor })
    return { ok: true, meta, saldo: c.guilda.banco }
}
function encerrarMeta(id, metaId) {
    const c = contexto(id); if (!c.ok) return c
    if (c.guilda.lider !== String(id)) return { ok: false, erro: 'Somente o líder pode encerrar metas.' }
    const meta = c.guilda.metas.find(x => x.id === metaId && x.estado === 'aberta')
    if (!meta) return { ok: false, erro: 'Meta aberta não encontrada.' }
    meta.estado = meta.arrecadado >= meta.alvo ? 'concluida' : 'encerrada'; meta.encerradaEm = Date.now()
    log(c.guilda, 'meta_encerrada', id, { meta: metaId, estado: meta.estado })
    return { ok: true, meta }
}

// Armazém compartilhado: itens não equipados e validados pelo catálogo oficial.
function armazem(id) {
    const c = contexto(id); if (!c.ok) return c
    return { ok: true, itens: Object.entries(c.guilda.armazem).filter(([, qtd]) => qtd > 0).map(([item, qtd]) => ({ id: item, nome: ITENS[item]?.nome || item, qtd })) }
}
function depositarItem(id, itemId, qtd) {
    const c = contexto(id); if (!c.ok) return c
    const item = ITENS[itemId]
    if (!item || item.slot) return { ok: false, erro: 'Somente itens do catálogo que não sejam equipamentos podem entrar no armazém.' }
    if (!qtdValida(qtd)) return { ok: false, erro: 'Quantidade deve ser de 1 a 999.' }
    if ((c.jogador.inventario[itemId] || 0) < qtd) return { ok: false, erro: 'Você não tem essa quantidade na mochila.' }
    const total = Object.values(c.guilda.armazem).reduce((a, n) => a + n, 0)
    if (total + qtd > MAX_ARMAZEM) return { ok: false, erro: 'Armazém atingiu o limite de 5.000 itens.' }
    c.jogador.inventario[itemId] -= qtd
    if (c.jogador.inventario[itemId] <= 0) delete c.jogador.inventario[itemId]
    c.guilda.armazem[itemId] = (c.guilda.armazem[itemId] || 0) + qtd
    c.guilda.logItens.unshift({ tipo: 'deposito', autor: String(id), item: itemId, qtd, em: Date.now() })
    ledger(c.guilda, 'item_deposito', id, qtd, itemId); log(c.guilda, 'item_depositado', id, { item: itemId, qtd })
    return { ok: true, item: itemId, qtd, saldo: c.guilda.armazem[itemId] }
}
function retirarItem(id, itemId, qtd) {
    const c = contexto(id); if (!c.ok) return c
    const p = exigir(c.guilda, id, 'armazem'); if (p) return p
    if (!ITENS[itemId] || ITENS[itemId].slot) return { ok: false, erro: 'Item inválido para o armazém.' }
    if (!qtdValida(qtd) || (c.guilda.armazem[itemId] || 0) < qtd) return { ok: false, erro: 'Quantidade indisponível no armazém.' }
    c.guilda.armazem[itemId] -= qtd
    if (!c.guilda.armazem[itemId]) delete c.guilda.armazem[itemId]
    c.jogador.inventario[itemId] = (c.jogador.inventario[itemId] || 0) + qtd
    c.guilda.logItens.unshift({ tipo: 'retirada', autor: String(id), item: itemId, qtd, em: Date.now() })
    ledger(c.guilda, 'item_retirada', id, qtd, itemId); log(c.guilda, 'item_retirado', id, { item: itemId, qtd })
    return { ok: true, item: itemId, qtd, saldo: c.guilda.armazem[itemId] || 0 }
}
function logItens(id, limite = 20) {
    const c = contexto(id); if (!c.ok) return c
    const n = Math.max(1, Math.min(50, Number(limite) || 20))
    return { ok: true, itens: c.guilda.logItens.slice(0, n) }
}

// Eventos agendados e confirmação de presença.
function criarEvento(id, titulo, ms) {
    const c = contexto(id); if (!c.ok) return c
    const p = exigir(c.guilda, id, 'eventos'); if (p) return p
    const nome = String(titulo || '').trim().slice(0, 60)
    if (nome.length < 3 || !Number.isSafeInteger(ms) || ms < 60000 || ms > 30 * 86400000) return { ok: false, erro: 'Informe título com 3+ caracteres e prazo entre 1 minuto e 30 dias.' }
    if (c.guilda.eventos.filter(x => x.estado === 'aberto').length >= 20) return { ok: false, erro: 'A guilda já tem 20 eventos abertos.' }
    const evento = { id: novoId(c.guilda, 'evento', 'EV'), titulo: nome, criadoPor: String(id), criadoEm: Date.now(), inicioEm: Date.now() + ms, participantes: [String(id)], estado: 'aberto' }
    c.guilda.eventos.push(evento); log(c.guilda, 'evento_criado', id, { evento: evento.id })
    return { ok: true, evento }
}
function listarEventos(id) {
    const c = contexto(id); if (!c.ok) return c
    return { ok: true, eventos: c.guilda.eventos.filter(x => x.estado === 'aberto').sort((a, b) => a.inicioEm - b.inicioEm) }
}
function confirmarEvento(id, eventoId) {
    const c = contexto(id); if (!c.ok) return c
    const e = c.guilda.eventos.find(x => x.id === eventoId && x.estado === 'aberto')
    if (!e) return { ok: false, erro: 'Evento aberto não encontrado.' }
    if (!e.participantes.includes(String(id))) e.participantes.push(String(id))
    log(c.guilda, 'evento_confirmado', id, { evento: eventoId })
    return { ok: true, evento: e }
}
function encerrarEvento(id, eventoId) {
    const c = contexto(id); if (!c.ok) return c
    const p = exigir(c.guilda, id, 'eventos'); if (p) return p
    const e = c.guilda.eventos.find(x => x.id === eventoId && x.estado === 'aberto')
    if (!e) return { ok: false, erro: 'Evento aberto não encontrado.' }
    e.estado = 'encerrado'; e.encerradoEm = Date.now()
    log(c.guilda, 'evento_encerrado', id, { evento: eventoId, participantes: e.participantes.length })
    return { ok: true, evento: e }
}

// Tarefas cooperativas com aprovação antes de contar pontos.
function criarTarefa(id, titulo) {
    const c = contexto(id); if (!c.ok) return c
    const p = exigir(c.guilda, id, 'tarefas'); if (p) return p
    const nome = String(titulo || '').trim().slice(0, 100)
    if (nome.length < 3) return { ok: false, erro: 'A tarefa precisa ter pelo menos 3 caracteres.' }
    if (c.guilda.tarefas.filter(x => x.estado === 'aberta' || x.estado === 'pendente').length >= 30) return { ok: false, erro: 'A guilda já tem 30 tarefas em andamento.' }
    const tarefa = { id: novoId(c.guilda, 'tarefa', 'T'), titulo: nome, criadaPor: String(id), criadaEm: Date.now(), estado: 'aberta' }
    c.guilda.tarefas.push(tarefa); log(c.guilda, 'tarefa_criada', id, { tarefa: tarefa.id })
    return { ok: true, tarefa }
}
function listarTarefas(id) {
    const c = contexto(id); if (!c.ok) return c
    return { ok: true, tarefas: c.guilda.tarefas.filter(x => ['aberta', 'pendente'].includes(x.estado)) }
}
function concluirTarefa(id, tarefaId) {
    const c = contexto(id); if (!c.ok) return c
    const t = c.guilda.tarefas.find(x => x.id === tarefaId && x.estado === 'aberta')
    if (!t) return { ok: false, erro: 'Tarefa aberta não encontrada.' }
    t.estado = 'pendente'; t.concluidaPor = String(id); t.concluidaEm = Date.now()
    log(c.guilda, 'tarefa_enviada', id, { tarefa: tarefaId })
    return { ok: true, tarefa: t }
}
function verificarTarefa(id, tarefaId) {
    const c = contexto(id); if (!c.ok) return c
    const p = exigir(c.guilda, id, 'tarefas'); if (p) return p
    const t = c.guilda.tarefas.find(x => x.id === tarefaId && x.estado === 'pendente')
    if (!t) return { ok: false, erro: 'Tarefa aguardando aprovação não encontrada.' }
    t.estado = 'concluida'; t.aprovadaPor = String(id); t.aprovadaEm = Date.now()
    c.guilda.pontos[t.concluidaPor] = (c.guilda.pontos[t.concluidaPor] || 0) + 1
    log(c.guilda, 'tarefa_aprovada', id, { tarefa: tarefaId, membro: t.concluidaPor })
    return { ok: true, tarefa: t }
}
function cancelarTarefa(id, tarefaId) {
    const c = contexto(id); if (!c.ok) return c
    const p = exigir(c.guilda, id, 'tarefas'); if (p) return p
    const t = c.guilda.tarefas.find(x => x.id === tarefaId && ['aberta', 'pendente'].includes(x.estado))
    if (!t) return { ok: false, erro: 'Tarefa em andamento não encontrada.' }
    t.estado = 'cancelada'; t.canceladaPor = String(id); log(c.guilda, 'tarefa_cancelada', id, { tarefa: tarefaId })
    return { ok: true, tarefa: t }
}

// Comunicados, atividade e classificação interna.
function anunciar(id, texto) {
    const c = contexto(id); if (!c.ok) return c
    const p = exigir(c.guilda, id, 'avisos'); if (p) return p
    const msg = String(texto || '').trim().slice(0, 500)
    if (msg.length < 5) return { ok: false, erro: 'Comunicado precisa ter pelo menos 5 caracteres.' }
    const aviso = { id: novoId(c.guilda, 'aviso', 'AV'), autor: String(id), texto: msg, criadoEm: Date.now() }
    c.guilda.avisos.unshift(aviso); if (c.guilda.avisos.length > 30) c.guilda.avisos.length = 30
    log(c.guilda, 'aviso_publicado', id, { aviso: aviso.id })
    return { ok: true, aviso }
}
function listarAvisos(id) {
    const c = contexto(id); if (!c.ok) return c
    return { ok: true, avisos: c.guilda.avisos.slice(0, 20) }
}
function atividade(id, alvoId = id) {
    const c = contexto(id); if (!c.ok) return c
    if (!membro(c.guilda, alvoId)) return { ok: false, erro: 'O alvo não é membro da guilda.' }
    const eventos = c.guilda.historico.filter(x => x.autor === String(alvoId))
    return { ok: true, membro: jogador.pegar(alvoId)?.nome || alvoId, total: eventos.length, recentes: eventos.slice(0, 10) }
}
function ranking(id) {
    const c = contexto(id); if (!c.ok) return c
    const itens = c.guilda.membros.map(m => ({
        id: m, nome: jogador.pegar(m)?.nome || m,
        pontos: c.guilda.pontos[m] || 0,
        contribuicoes: c.guilda.contribuicoes[m] || 0,
        tarefas: c.guilda.tarefas.filter(t => t.estado === 'concluida' && t.concluidaPor === m).length
    })).sort((a, b) => b.pontos - a.pontos || b.contribuicoes - a.contribuicoes || b.tarefas - a.tarefas)
    return { ok: true, itens }
}

// Perfil público e descrição.
function perfil(id, nomeGuilda = '') {
    const c = nomeGuilda ? { ok: true, guilda: guildas()[chave(nomeGuilda)] } : contexto(id)
    if (!c.guilda) return { ok: false, erro: 'Guilda não encontrada.' }
    garantir(c.guilda)
    const info = social.infoGuilda(c.guilda)
    return { ok: true, ...info, descricao: c.guilda.descricao || '', criadaEm: c.guilda.criadaEm, banco: c.guilda.banco, aliancas: c.guilda.aliancas.length }
}
function editarPerfil(id, descricao) {
    const c = contexto(id); if (!c.ok) return c
    if (c.guilda.lider !== String(id)) return { ok: false, erro: 'Somente o líder pode editar o perfil da guilda.' }
    const texto = String(descricao || '').trim().slice(0, 300)
    if (texto.length < 10) return { ok: false, erro: 'Descrição precisa ter pelo menos 10 caracteres.' }
    c.guilda.descricao = texto; log(c.guilda, 'perfil_editado', id, {})
    return { ok: true, descricao: texto }
}

// Alianças exigem aceite explícito dos dois líderes.
function proporAlianca(id, nomeAlvo) {
    const c = contexto(id); if (!c.ok) return c
    if (c.guilda.lider !== String(id)) return { ok: false, erro: 'Somente o líder pode propor alianças.' }
    const alvo = guildas()[chave(nomeAlvo)]
    if (!alvo) return { ok: false, erro: 'Guilda alvo não encontrada.' }
    garantir(alvo)
    if (alvo.chave === c.guilda.chave) return { ok: false, erro: 'Não é possível fazer aliança consigo mesma.' }
    if (c.guilda.aliancas.includes(alvo.chave)) return { ok: false, erro: 'As guildas já são aliadas.' }
    if (c.guilda.aliancas.length >= 5 || alvo.aliancas.length >= 5) return { ok: false, erro: 'Uma das guildas já atingiu cinco alianças.' }
    if (alvo.pedidosAlianca.some(x => x.de === c.guilda.chave && x.estado === 'pendente') || c.guilda.pedidosAlianca.some(x => x.de === alvo.chave && x.estado === 'pendente')) return { ok: false, erro: 'Já existe proposta pendente entre essas guildas.' }
    const n = Number(jogador.db.data.sequenciaAlianca || 0) + 1
    jogador.db.data.sequenciaAlianca = n
    const pedido = { id: 'AL' + String(n).padStart(5, '0'), de: c.guilda.chave, para: alvo.chave, criadoEm: Date.now(), estado: 'pendente' }
    alvo.pedidosAlianca.push(pedido); log(c.guilda, 'alianca_proposta', id, { alvo: alvo.nome, pedido: pedido.id })
    return { ok: true, pedido, guilda: alvo.nome }
}
function listarAliancas(id) {
    const c = contexto(id); if (!c.ok) return c
    const recebidas = c.guilda.pedidosAlianca.filter(x => x.estado === 'pendente').map(x => ({ ...x, guilda: guildas()[x.de]?.nome || x.de }))
    const ativas = c.guilda.aliancas.map(k => ({ chave: k, nome: guildas()[k]?.nome || k }))
    const enviadas = Object.values(guildas()).flatMap(g => {
        garantir(g)
        return g.pedidosAlianca.filter(x => x.de === c.guilda.chave && x.estado === 'pendente').map(x => ({ ...x, guilda: g.nome }))
    })
    return { ok: true, ativas, recebidas, enviadas }
}
function decidirAlianca(id, pedidoId, aceitar) {
    const c = contexto(id); if (!c.ok) return c
    if (c.guilda.lider !== String(id)) return { ok: false, erro: 'Somente o líder pode responder alianças.' }
    const pedido = c.guilda.pedidosAlianca.find(x => x.id === pedidoId && x.estado === 'pendente')
    if (!pedido) return { ok: false, erro: 'Proposta de aliança não encontrada.' }
    const origem = guildas()[pedido.de]
    if (!origem) { pedido.estado = 'expirado'; return { ok: false, erro: 'A guilda proponente não existe mais.' } }
    pedido.estado = aceitar ? 'aceito' : 'recusado'; pedido.respondidoEm = Date.now()
    if (aceitar) {
        if (origem.aliancas.length >= 5 || c.guilda.aliancas.length >= 5) { pedido.estado = 'pendente'; return { ok: false, erro: 'Limite de alianças atingido.' } }
        if (!origem.aliancas.includes(c.guilda.chave)) origem.aliancas.push(c.guilda.chave)
        if (!c.guilda.aliancas.includes(origem.chave)) c.guilda.aliancas.push(origem.chave)
        log(origem, 'alianca_aceita', id, { guilda: c.guilda.nome })
    }
    log(c.guilda, aceitar ? 'alianca_aceita' : 'alianca_recusada', id, { guilda: origem.nome })
    return { ok: true, pedido }
}
function desfazerAlianca(id, nomeAlvo) {
    const c = contexto(id); if (!c.ok) return c
    if (c.guilda.lider !== String(id)) return { ok: false, erro: 'Somente o líder pode desfazer alianças.' }
    const alvo = guildas()[chave(nomeAlvo)]
    if (!alvo || !c.guilda.aliancas.includes(alvo.chave)) return { ok: false, erro: 'Aliança ativa não encontrada.' }
    c.guilda.aliancas = c.guilda.aliancas.filter(x => x !== alvo.chave)
    alvo.aliancas = (alvo.aliancas || []).filter(x => x !== c.guilda.chave)
    log(c.guilda, 'alianca_desfeita', id, { guilda: alvo.nome })
    return { ok: true, guilda: alvo.nome }
}

module.exports = {
    PERMISSOES, CARGOS, MAX_MEMBROS, contexto,
    convidar, listarConvites, aceitarConvite, responderConvite, cancelarConvite,
    candidatar, listarCandidaturas, decidirCandidatura,
    suspender, reativar, expulsos, definirRegras, listarCargos, atribuirCargo, revogarCargo, listarPermissoes, definirPermissao,
    historico, extrato, contribuicoes,
    criarMeta, listarMetas, doarMeta, encerrarMeta,
    armazem, depositarItem, retirarItem, logItens,
    criarEvento, listarEventos, confirmarEvento, encerrarEvento,
    criarTarefa, listarTarefas, concluirTarefa, verificarTarefa, cancelarTarefa,
    anunciar, listarAvisos, atividade, ranking, perfil, editarPerfil,
    proporAlianca, listarAliancas, decidirAlianca, desfazerAlianca
}
