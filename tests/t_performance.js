const { teste, secao } = require('./_helpers')
module.exports = async (_handler, RAIZ) => {
    const path = require('path')
    const commands = require(path.join(RAIZ, 'src/commands'))
    const indice = commands[Symbol.for('garcom.indice')]
    secao('Índice rápido de comandos')
    teste('registro exporta índice Map', indice instanceof Map)
    teste('índice Map contém comandos canônicos', indice?.get('ping') === commands.ping)
    teste('índice Map contém aliases sem varredura', Object.entries(commands).filter(([k,v]) => k !== v.name).every(([k,v]) => indice.get(k) === v))
    teste('índice Map e objeto preservam mesma quantidade de chaves', indice?.size === Object.keys(commands).length)
    const menus = require(path.join(RAIZ, 'src/lib/menus'))
    const a = menus.montarTexto('brincadeiras', '#')
    const b = menus.montarTexto('brincadeiras', '#')
    teste('renderização em cache mantém conteúdo idêntico', a === b)
    teste('menus personalizados continuam filtrados dinamicamente', !menus.montarTexto('brincadeiras', '#', () => false)?.includes('#verdadeoudesafio'))
    const store = require(path.join(RAIZ, 'src/lib/store'))
    teste('store expõe cache de instâncias e escrita agrupada', typeof store.criarStore === 'function' && typeof store.salvarTudo === 'function')
}
