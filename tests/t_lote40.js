const { teste, secao } = require('./_helpers')
const path = require('path')

module.exports = async (_handler, RAIZ) => {
    const commands = require(path.join(RAIZ, 'src/commands'))
    const lote = require(path.join(RAIZ, 'src/commands/brincadeiras/lote40'))
    const jogos = lote.filter(c => c.lote40)
    secao('Lote 40 — 500 desafios temáticos')
    teste('500 comandos novos no lote', jogos.length === 500, String(jogos.length))
    const nomes = jogos.map(c => c.name)
    teste('nomes canônicos únicos sem aliases', new Set(nomes).size === 500)
    teste('todos os 500 comandos foram registrados', jogos.every(c => commands[c.name]?.name === c.name))
    teste('todos pertencem à categoria de brincadeiras', jogos.every(c => c.categoria === 'brincadeiras'))
    const saidas = []
    for (let i = 0; i < jogos.length; i++) {
        await jogos[i].run(null, null, {
            from: 'lote40-teste-' + i, senderId: 'jogador-' + i, pushname: 'Teste',
            prefix: '#', command: jogos[i].name, args: [],
            reply: async texto => { saidas.push(String(texto)) }
        })
    }
    teste('cada comando inicia um desafio com instruções', saidas.length === 500 && saidas.every(x => x.length > 30))
    const primeiro = jogos[0]
    const contexto = {
        from: 'lote40-resposta-teste', senderId: 'jogador-correto', pushname: 'Teste',
        prefix: '#', command: primeiro.name, args: [], text: '',
        reply: async texto => { saidas.push(String(texto)) }
    }
    await primeiro.run(null, null, contexto)
    const responder = lote.find(c => c.name === 'lote40responder')
    await responder.run(null, null, { ...contexto, command: 'lote40responder', text: 'onca', args: ['onca'] })
    teste('resposta correta valida a rodada e concede ponto', saidas.at(-1).includes('Correto!'))
    const catalogo = lote.find(c => c.name === 'lote40')
    await catalogo.run(null, null, { ...contexto, command: 'lote40', args: ['20'], text: '20' })
    teste('catálogo pagina os 500 desafios até a página 20', saidas.at(-1).includes('20/20') && saidas.at(-1).includes('#desafioenigmas'))
    const placar = lote.find(c => c.name === 'lote40placar')
    await placar.run(null, null, { ...contexto, command: 'lote40placar', args: [], text: '' })
    teste('placar apresenta os pontos conquistados', saidas.at(-1).includes('jogador-correto'))
}
