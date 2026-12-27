const path = require('path')
const { teste, secao } = require('./_helpers')

module.exports = async (_handler, R) => {
    secao('Lote 4 — tesouraria e gestão de guildas')
    const jogador = require(path.join(R, 'src/lib/jogador'))
    const S = require(path.join(R, 'src/lib/rpg/social'))
    const comandos = require(path.join(R, 'src/commands'))
    const nomes = ['guildabanco', 'guildadoar', 'guildasacar', 'guildaexpulsar', 'guildaliderar']
    teste('cinco comandos canônicos novos e distintos', nomes.every(n => comandos[n]?.name === n) && new Set(nomes.map(n => comandos[n].name)).size === 5)
    teste('todos têm categoria clans e implementação executável', nomes.every(n => comandos[n].categoria === 'clans' && typeof comandos[n].run === 'function'))

    const A = '5577666600001', B = '5577666600002', C = '5577666600003'
    for (const [id, nome] of [[A, 'Líder lote4'], [B, 'Membro lote4'], [C, 'Sucessor lote4']]) {
        jogador.criar(id, nome)
        const j = jogador.pegar(id); j.nivel = 10; j.moedas = 10000
    }
    jogador.salvar()
    const criada = S.criarGuilda(A, 'Tigres do Norte')
    teste('cria guilda com tesouraria inicial zerada', criada.ok && criada.guilda.banco === 0)
    teste('dois membros entram na guilda', S.entrarGuilda(B, 'Tigres do Norte').ok && S.entrarGuilda(C, 'Tigres do Norte').ok)
    teste('banco visível a membro da guilda', S.bancoGuilda(B).ok && S.bancoGuilda(B).banco === 0)
    const saldoB = jogador.pegar(B).moedas
    const deposito = S.doarGuilda(B, 500)
    teste('membro deposita moedas e registra contribuição', deposito.ok && deposito.saldo === 500 && jogador.pegar(B).moedas === saldoB - 500)
    teste('extrato identifica o maior contribuinte', S.bancoGuilda(A).contribuicoes[0]?.nome === 'Membro lote4' && S.bancoGuilda(A).contribuicoes[0]?.valor === 500)
    teste('depósito inválido e depósito sem saldo são recusados', !S.doarGuilda(B, 0).ok && !S.doarGuilda(B, 1000001).ok)
    const saldoA = jogador.pegar(A).moedas
    teste('somente líder pode sacar', !S.sacarGuilda(B, 100).ok && jogador.pegar(A).moedas === saldoA)
    const saque = S.sacarGuilda(A, 200)
    teste('líder saca e banco é debitado uma única vez', saque.ok && saque.saldo === 300 && jogador.pegar(A).moedas === saldoA + 200)
    teste('saque maior que saldo é recusado', !S.sacarGuilda(A, 301).ok && S.bancoGuilda(A).banco === 300)
    teste('somente líder pode expulsar membro', !S.expulsarGuilda(B, C).ok)
    const expulso = S.expulsarGuilda(A, B)
    teste('líder expulsa membro e remove vínculo da ficha', expulso.ok && jogador.pegar(B).guilda === null && !S.guildaDe(jogador.pegar(B)))
    teste('líder não pode expulsar a si mesmo', !S.expulsarGuilda(A, A).ok)
    teste('líder transfere liderança para membro existente', S.transferirLideranca(A, C).ok && S.guildaDe(jogador.pegar(C)).lider === C)
    teste('antigo líder perde poder de saque e novo líder pode sacar', !S.sacarGuilda(A, 50).ok && S.sacarGuilda(C, 50).ok)
    teste('não transfere liderança para pessoa fora da guilda', !S.transferirLideranca(C, B).ok)
    teste('banco e contribuições sobrevivem às operações de gestão', S.bancoGuilda(C).ok && S.bancoGuilda(C).banco === 250 && S.bancoGuilda(C).contribuicoes[0]?.valor === 500)
}
