const path = require('path')
const { teste, secao } = require('./_helpers')

module.exports = async (_handler, R) => {
    secao('Lote 3 — rede de amizades do perfil')
    const jogador = require(path.join(R, 'src/lib/jogador'))
    const A = require(path.join(R, 'src/lib/perfil/amizades'))
    const comandos = require(path.join(R, 'src/commands'))
    const nomes = ['solicitaramizade', 'amizades', 'aceitaramizade', 'recusaramizade', 'removeramigo']
    teste('cinco comandos canônicos novos e distintos', nomes.every(n => comandos[n]?.name === n) && new Set(nomes.map(n => comandos[n].name)).size === 5)
    teste('todos são comandos executáveis da categoria perfil', nomes.every(n => comandos[n].categoria === 'perfil' && typeof comandos[n].run === 'function'))

    const U1 = '5577888800001', U2 = '5577888800002', U3 = '5577888800003'
    jogador.criar(U1, 'Ana amizade')
    jogador.criar(U2, 'Bia amizade')
    jogador.criar(U3, 'Caio amizade')

    let r = A.solicitar(U1, U2)
    const id = r.pedido?.id
    teste('pedido cria identificador pendente', r.ok && r.pedido.estado === 'pendente' && Boolean(id))
    teste('pedido aparece como enviado e recebido', A.listar(U1).enviados.some(x => x.id === id) && A.listar(U2).recebidos.some(x => x.id === id))
    teste('não duplica pedido no mesmo sentido nem no sentido inverso', !A.solicitar(U1, U2).ok && !A.solicitar(U2, U1).ok)
    teste('terceiro não pode aceitar pedido alheio', !A.aceitar(id, U3).ok && r.pedido.estado === 'pendente')
    r = A.aceitar(id, U2)
    teste('destinatário aceita e cria amizade nos dois perfis', r.ok && A.listar(U1).amigos.some(x => x.id === U2) && A.listar(U2).amigos.some(x => x.id === U1))
    teste('não cria pedido duplicado para amigos existentes', !A.solicitar(U1, U2).ok)
    teste('amizade removida dos dois lados', A.remover(U1, U2).ok && !A.listar(U1).amigos.some(x => x.id === U2) && !A.listar(U2).amigos.some(x => x.id === U1))
    teste('não remove amizade inexistente', !A.remover(U1, U2).ok)

    const pedidoRecusa = A.solicitar(U1, U3)
    teste('somente destinatário pode recusar', !A.recusar(pedidoRecusa.pedido.id, U1).ok)
    const recusado = A.recusar(pedidoRecusa.pedido.id, U3)
    teste('recusa encerra pedido sem criar amizade', recusado.ok && recusado.pedido.estado === 'recusado' && !A.listar(U1).amigos.some(x => x.id === U3))
    teste('pedido recusado não pode ser aceito depois', !A.aceitar(pedidoRecusa.pedido.id, U3).ok)

    teste('não permite amizade consigo mesmo ou com jogador inexistente', !A.solicitar(U1, U1).ok && !A.solicitar(U1, '5577888800004').ok)
    const dbAmizades = jogador.db.data.amizades
    dbAmizades.amigos[U1] = Array.from({ length: A.MAX_AMIGOS }, (_, i) => '900000000' + String(i).padStart(2, '0'))
    teste('limite de 50 amigos impede novo pedido', !A.solicitar(U1, U2).ok)
    dbAmizades.amigos[U1] = []
    jogador.salvar()
    teste('listas mostram somente relações confirmadas e pedidos pendentes', A.listar(U1).amigos.length === 0 && A.listar(U1).enviados.length === 0 && A.listar(U3).recebidos.length === 0)
}
