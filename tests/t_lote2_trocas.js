const path = require('path')
const { teste, secao } = require('./_helpers')

module.exports = async (_handler, R) => {
    secao('Lote 2 — transferência segura de itens entre jogadores')
    const jogador = require(path.join(R, 'src/lib/jogador'))
    const E = require(path.join(R, 'src/lib/rpg/economia'))
    const T = require(path.join(R, 'src/lib/rpg/transferencia-itens'))
    const comandos = require(path.join(R, 'src/commands'))
    const nomes = ['enviaritem', 'itenspendentes', 'aceitaritem', 'recusaritem', 'cancelaritem']
    teste('cinco comandos canônicos novos e distintos', nomes.every(n => comandos[n]?.name === n) && new Set(nomes.map(n => comandos[n].name)).size === 5)
    teste('todos têm categoria de trocas e implementação executável', nomes.every(n => comandos[n].categoria === 'trocas' && typeof comandos[n].run === 'function'))
    const A = '5577999999001', B = '5577999999002', C = '5577999999003'
    jogador.criar(A, 'Remetente lote2')
    jogador.criar(B, 'Destinatário lote2')
    jogador.criar(C, 'Terceiro lote2')
    const a = jogador.pegar(A), b = jogador.pegar(B)
    E.addItem(a, 'pocao-vida-p', 12)
    jogador.salvar()
    const saldoInicialA = E.qtdDe(a, 'pocao-vida-p')

    let r = T.oferecer(A, B, 'pocao-vida-p', 3)
    const id1 = r.oferta?.id
    teste('oferta reserva a quantidade no inventário do remetente', r.ok && E.qtdDe(a, 'pocao-vida-p') === saldoInicialA - 3)
    teste('oferta aparece nas listas de remetente e destinatário', T.listar(A).some(x => x.id === id1) && T.listar(B).some(x => x.id === id1))
    teste('terceiro não pode aceitar oferta alheia', !T.aceitar(id1, C).ok && r.oferta.estado === 'pendente')
    b.inventario['pocao-vida-p'] = 997
    teste('não aceita se o inventário excederia 999', !T.aceitar(id1, B).ok && r.oferta.estado === 'pendente')
    b.inventario['pocao-vida-p'] = 0
    r = T.aceitar(id1, B)
    teste('destinatário aceita e recebe exatamente os itens reservados', r.ok && E.qtdDe(b, 'pocao-vida-p') === 3 && r.oferta.estado === 'aceita')
    teste('oferta aceita não pode ser processada novamente', !T.aceitar(id1, B).ok && !T.recusar(id1, B).ok)

    E.addItem(a, 'pocao-vida-p', 4)
    const recusa = T.oferecer(A, B, 'pocao-vida-p', 2)
    teste('recusa de quantidade inválida e de saldo insuficiente', !T.oferecer(A, B, 'pocao-vida-p', 0).ok && !T.oferecer(A, B, 'pocao-vida-p', 99).ok)
    teste('somente destinatário pode recusar', !T.recusar(recusa.oferta.id, A).ok)
    const rr = T.recusar(recusa.oferta.id, B)
    teste('recusa devolve a reserva integral ao remetente', rr.ok && E.qtdDe(a, 'pocao-vida-p') === saldoInicialA + 1 && rr.oferta.estado === 'recusada')

    const cancel = T.oferecer(A, B, 'pocao-vida-p', 1)
    teste('somente remetente pode cancelar', !T.cancelar(cancel.oferta.id, B).ok)
    const cr = T.cancelar(cancel.oferta.id, A)
    teste('cancelamento devolve item ao remetente', cr.ok && E.qtdDe(a, 'pocao-vida-p') === saldoInicialA + 1 && cr.oferta.estado === 'cancelada')

    const cheio = T.oferecer(A, B, 'pocao-vida-p', 1)
    a.inventario['pocao-vida-p'] = 999
    teste('não conclui recusa se devolução excederia limite de pilha', !T.recusar(cheio.oferta.id, B).ok && cheio.oferta.estado === 'pendente')
    a.inventario['pocao-vida-p'] = 998
    teste('devolução pode ser repetida após liberar espaço', T.recusar(cheio.oferta.id, B).ok && E.qtdDe(a, 'pocao-vida-p') === 999)

    teste('não envia para si mesmo nem cria oferta para jogador inexistente', !T.oferecer(A, A, 'pocao-vida-p', 1).ok && !T.oferecer(A, '5577999999004', 'pocao-vida-p', 1).ok)
    teste('oferta recusa item inexistente e quantidade acima do limite', !T.oferecer(A, B, 'item-fantasma', 1).ok && !T.oferecer(A, B, 'pocao-vida-p', 100).ok)
    teste('ofertas resolvidas desaparecem da lista de pendentes', T.listar(A).length === 0 && T.listar(B).length === 0)
}
