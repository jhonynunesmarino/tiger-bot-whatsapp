const { teste, secao } = require('./_helpers')
module.exports = async (handler, RAIZ) => {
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

    secao('Handler — caches limitados sob carga')
    handler._resetar()
    const cacheTest = handler._cacheTest
    const agora = Date.now()
    for (let i = 0; i < 10500; i++) cacheTest.jaProcessado('stress-' + i, agora)
    teste('cache de mensagens vistas tem limite rígido sob alto volume', handler._cacheInfo().vistos <= 10000, JSON.stringify(handler._cacheInfo()))

    for (let i = 0; i < 4200; i++) cacheTest.cliqueDuplicado('click-' + i, agora)
    teste('cache de cliques tem limite rígido sob alto volume', handler._cacheInfo().cliques <= 4000, JSON.stringify(handler._cacheInfo()))

    const sockCache = { groupMetadata: async () => ({ participants: [] }) }
    for (let i = 0; i < 520; i++) await cacheTest.obterGroupMetadata(sockCache, 'group-' + i)
    teste('cache de metadados de grupo permanece limitado a 500 grupos', handler._cacheInfo().grupos <= 500, JSON.stringify(handler._cacheInfo()))
    handler._resetar()    const sock = { user: { id: '5500000000000@s.whatsapp.net' }, sendMessage: async () => ({}) }
    for (let i = 0; i < 10500; i++) {
        await handler(sock, { key: { remoteJid: '5511999999999@s.whatsapp.net', id: 'stress-' + i, fromMe: false }, message: { conversation: '#ping' } })
    }
    teste('cache de mensagens vistas tem limite rígido sob alto volume', handler._cacheInfo().vistos <= 10000, JSON.stringify(handler._cacheInfo()))

    for (let i = 0; i < 4200; i++) {
        await handler(sock, { key: { remoteJid: '55' + String(6600000000 + i) + '@s.whatsapp.net', id: 'click-' + i, fromMe: false }, message: { buttonsResponseMessage: { selectedButtonId: 'ping' } } })
    }
    teste('cache de cliques tem limite rígido sob alto volume', handler._cacheInfo().cliques <= 4000, JSON.stringify(handler._cacheInfo()))

    for (let i = 0; i < 520; i++) {
        await handler({ ...sock, groupMetadata: async () => ({ participants: [] }) }, {
            key: { remoteJid: '120363000000' + String(i).padStart(6, '0') + '@g.us', participant: '5511999999999@s.whatsapp.net', id: 'group-' + i, fromMe: false },
            message: { conversation: '#ping' }
        })
    }
    teste('cache de metadados de grupo permanece limitado a 500 grupos', handler._cacheInfo().grupos <= 500, JSON.stringify(handler._cacheInfo()))
    handler._resetar()
}
