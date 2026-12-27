// Transferência de itens entre personagens com reserva em escrow.
const jogador = require('../jogador')
const E = require('./economia')
const { ITENS } = require('./conteudo-rpg')

const LIMITE_PENDENTES = 20
const MAX_STACK = 999
const db = jogador.db
const dados = () => {
    db.data.transferenciasItens ||= {}
    db.data.sequenciaTransferenciasItens ||= 0
    return db.data.transferenciasItens
}

function oferecer(deId, paraId, item, qtd = 1, agora = Date.now()) {
    const ofertas = dados()
    const de = jogador.pegar(deId), para = jogador.pegar(paraId)
    if (!de || !para) return { ok: false, erro: 'Os dois participantes precisam ter personagem.' }
    if (deId === paraId) return { ok: false, erro: 'Você não pode enviar um item para si mesmo.' }
    if (!ITENS[item]) return { ok: false, erro: 'Item inexistente.' }
    if (!Number.isSafeInteger(qtd) || qtd < 1 || qtd > 99) return { ok: false, erro: 'Quantidade inválida (1 a 99).' }
    const pendentes = Object.values(ofertas).filter(x => x.estado === 'pendente' && x.de === deId).length
    if (pendentes >= LIMITE_PENDENTES) return { ok: false, erro: 'Você já tem 20 envios aguardando resposta.' }
    if (E.qtdDe(de, item) < qtd) return { ok: false, erro: 'Você não tem essa quantidade no inventário.' }
    if (!E.removerItem(de, item, qtd)) return { ok: false, erro: 'Não foi possível reservar o item.' }
    const id = String(++db.data.sequenciaTransferenciasItens).padStart(5, '0')
    ofertas[id] = { id, de: deId, para: paraId, item, qtd, estado: 'pendente', criadoEm: agora }
    jogador.salvar()
    return { ok: true, oferta: ofertas[id] }
}

function listar(usuarioId) {
    return Object.values(dados())
        .filter(x => x.estado === 'pendente' && (x.de === usuarioId || x.para === usuarioId))
        .sort((a, b) => b.criadoEm - a.criadoEm || b.id.localeCompare(a.id))
}

function aceitar(id, usuarioId) {
    const oferta = dados()[String(id)]
    if (!oferta || oferta.estado !== 'pendente') return { ok: false, erro: 'Envio não encontrado ou já resolvido.' }
    if (oferta.para !== usuarioId) return { ok: false, erro: 'Somente o destinatário pode aceitar este envio.' }
    const destino = jogador.pegar(oferta.para)
    if (!destino) return { ok: false, erro: 'Seu personagem não foi encontrado.' }
    if (E.qtdDe(destino, oferta.item) + oferta.qtd > MAX_STACK) return { ok: false, erro: 'Seu inventário atingiria o limite de 999 unidades. Libere espaço e tente novamente.' }
    const recebidos = E.addItem(destino, oferta.item, oferta.qtd)
    if (recebidos !== oferta.qtd) return { ok: false, erro: 'Não foi possível entregar todos os itens; nada foi concluído.' }
    oferta.estado = 'aceita'
    oferta.resolvidoEm = Date.now()
    jogador.salvar()
    return { ok: true, oferta }
}

function devolver(oferta, estado) {
    const origem = jogador.pegar(oferta.de)
    if (!origem) return { ok: false, erro: 'O personagem de origem não existe mais; a reserva foi mantida para recuperação.' }
    if (E.qtdDe(origem, oferta.item) + oferta.qtd > MAX_STACK) return { ok: false, erro: 'O inventário de origem está cheio para este item. Libere espaço e tente novamente.' }
    const devolvidos = E.addItem(origem, oferta.item, oferta.qtd)
    if (devolvidos !== oferta.qtd) return { ok: false, erro: 'Não foi possível devolver todos os itens; a reserva foi mantida.' }
    oferta.estado = estado
    oferta.resolvidoEm = Date.now()
    jogador.salvar()
    return { ok: true, oferta }
}

function recusar(id, usuarioId) {
    const oferta = dados()[String(id)]
    if (!oferta || oferta.estado !== 'pendente') return { ok: false, erro: 'Envio não encontrado ou já resolvido.' }
    if (oferta.para !== usuarioId) return { ok: false, erro: 'Somente o destinatário pode recusar este envio.' }
    return devolver(oferta, 'recusada')
}

function cancelar(id, usuarioId) {
    const oferta = dados()[String(id)]
    if (!oferta || oferta.estado !== 'pendente') return { ok: false, erro: 'Envio não encontrado ou já resolvido.' }
    if (oferta.de !== usuarioId) return { ok: false, erro: 'Somente quem enviou pode cancelar este envio.' }
    return devolver(oferta, 'cancelada')
}

module.exports = { oferecer, listar, aceitar, recusar, cancelar, LIMITE_PENDENTES, MAX_STACK }
