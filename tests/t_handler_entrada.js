const { teste, secao, criarSock } = require('./_helpers')

module.exports = async function (handler) {
    secao('Entrada WhatsApp — self-chat, LID e diagnóstico')
    handler._resetar()
    const logs = []
    const originalLog = console.log
    console.log = (...args) => logs.push(args.join(' '))
    try {
        const dono = '5500000000000@s.whatsapp.net'
        const proprio = criarSock()
        await handler(proprio, {
            key: { remoteJid: dono, id: 'self-menu-1', fromMe: true },
            message: { conversation: '#menu' }
        })
        teste('comando #menu enviado pelo próprio aparelho no chat consigo mesmo responde', proprio.enviados.some(x => /MENU PRINCIPAL/.test(x.text || '')), proprio.enviados.map(x => x.text).join(' '))
        teste('log registra remetente próprio e comando reconhecido', logs.some(x => x.includes('[mensagem]') && x.includes('fromMe') && x.includes('comando=#menu')), logs.join('\n'))

        const numerico = criarSock()
        await handler(numerico, {
            key: { remoteJid: dono, id: 'self-menu-num-1', fromMe: true },
            message: { conversation: '1' }
        })
        teste('resposta numérica no self-chat abre a categoria registrada', numerico.enviados.some(x => /MINIJOGOS|JOGOS/.test(x.text || '')), numerico.enviados.map(x => x.text).join(' '))

        const lid = criarSock()
        await handler(lid, {
            key: { remoteJid: '123456789012345@lid', remoteJidAlt: '5511999999999@s.whatsapp.net', id: 'lid-menu-1', fromMe: false },
            message: { conversation: '#menu' }
        })
        teste('comando privado com remetente @lid e remoteJidAlt é processado', lid.enviados.some(x => /MENU PRINCIPAL/.test(x.text || '')), lid.enviados.map(x => x.text).join(' '))

        const outroChat = criarSock()
        await handler(outroChat, {
            key: { remoteJid: '5511888888888@s.whatsapp.net', id: 'from-me-other-1', fromMe: true },
            message: { conversation: '#menu' }
        })
        teste('mensagem própria enviada a outra pessoa não dispara resposta em loop', outroChat.enviados.length === 0)
    } finally { console.log = originalLog }
}
