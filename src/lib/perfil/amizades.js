// Amizades com consentimento mútuo e estado persistido no banco de personagens.
const jogador = require('../jogador')
const db = jogador.db
const MAX_AMIGOS = 50
const MAX_PEDIDOS_PENDENTES = 20

function dados() {
    db.data.amizades ||= { solicitacoes: {}, amigos: {}, sequencia: 0 }
    const d = db.data.amizades
    d.solicitacoes ||= {}
    d.amigos ||= {}
    d.sequencia ||= 0
    return d
}
function listaAmigos(id) {
    const d = dados()
    d.amigos[id] ||= []
    return d.amigos[id]
}
function saoAmigos(a, b) { return listaAmigos(a).includes(b) }

function solicitar(de, para, agora = Date.now()) {
    const d = dados()
    if (!jogador.pegar(de) || !jogador.pegar(para)) return { ok: false, erro: 'Os dois jogadores precisam ter personagem.' }
    if (de === para) return { ok: false, erro: 'Você não pode enviar amizade para si mesmo.' }
    if (saoAmigos(de, para)) return { ok: false, erro: 'Vocês já são amigos.' }
    if (saoAmigos(de, para) || saoAmigos(para, de)) return { ok: false, erro: 'Vocês já são amigos.' }
    const pendentes = Object.values(d.solicitacoes).filter(x => x.estado === 'pendente')
    if (pendentes.some(x => x.de === de && x.para === para)) return { ok: false, erro: 'Você já enviou um pedido para essa pessoa.' }
    if (pendentes.some(x => x.de === para && x.para === de)) return { ok: false, erro: 'Essa pessoa já enviou um pedido. Aceite ou recuse o pedido recebido.' }
    if (listaAmigos(de).length >= MAX_AMIGOS || listaAmigos(para).length >= MAX_AMIGOS) return { ok: false, erro: 'Um dos jogadores atingiu o limite de 50 amigos.' }
    if (pendentes.filter(x => x.de === de).length >= MAX_PEDIDOS_PENDENTES) return { ok: false, erro: 'Você já tem 20 pedidos de amizade aguardando resposta.' }
    const id = String(++d.sequencia).padStart(5, '0')
    const pedido = { id, de, para, estado: 'pendente', criadoEm: agora }
    d.solicitacoes[id] = pedido
    jogador.salvar()
    return { ok: true, pedido }
}

function listar(id) {
    const d = dados()
    return {
        amigos: listaAmigos(id).map(amigoId => ({ id: amigoId, jogador: jogador.pegar(amigoId) })).filter(x => x.jogador),
        recebidos: Object.values(d.solicitacoes).filter(x => x.estado === 'pendente' && x.para === id),
        enviados: Object.values(d.solicitacoes).filter(x => x.estado === 'pendente' && x.de === id)
    }
}

function aceitar(pedidoId, usuarioId) {
    const d = dados(), pedido = d.solicitacoes[String(pedidoId)]
    if (!pedido || pedido.estado !== 'pendente') return { ok: false, erro: 'Pedido não encontrado ou já resolvido.' }
    if (pedido.para !== usuarioId) return { ok: false, erro: 'Somente o destinatário pode aceitar este pedido.' }
    if (!jogador.pegar(pedido.de) || !jogador.pegar(pedido.para)) return { ok: false, erro: 'Um dos personagens não existe mais.' }
    const a = listaAmigos(pedido.de), b = listaAmigos(pedido.para)
    if (a.length >= MAX_AMIGOS || b.length >= MAX_AMIGOS) return { ok: false, erro: 'Um dos jogadores atingiu o limite de 50 amigos.' }
    if (!a.includes(pedido.para)) a.push(pedido.para)
    if (!b.includes(pedido.de)) b.push(pedido.de)
    pedido.estado = 'aceito'
    pedido.resolvidoEm = Date.now()
    jogador.salvar()
    return { ok: true, pedido }
}

function recusar(pedidoId, usuarioId) {
    const pedido = dados().solicitacoes[String(pedidoId)]
    if (!pedido || pedido.estado !== 'pendente') return { ok: false, erro: 'Pedido não encontrado ou já resolvido.' }
    if (pedido.para !== usuarioId) return { ok: false, erro: 'Somente o destinatário pode recusar este pedido.' }
    pedido.estado = 'recusado'
    pedido.resolvidoEm = Date.now()
    jogador.salvar()
    return { ok: true, pedido }
}

function remover(usuarioId, amigoId) {
    if (usuarioId === amigoId || !saoAmigos(usuarioId, amigoId)) return { ok: false, erro: 'Essa amizade não existe.' }
    const a = listaAmigos(usuarioId), b = listaAmigos(amigoId)
    dados().amigos[usuarioId] = a.filter(x => x !== amigoId)
    dados().amigos[amigoId] = b.filter(x => x !== usuarioId)
    jogador.salvar()
    return { ok: true }
}

module.exports = { solicitar, listar, aceitar, recusar, remover, MAX_AMIGOS, MAX_PEDIDOS_PENDENTES }
