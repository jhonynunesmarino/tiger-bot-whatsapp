module.exports = {
    name: 'todos',
    categoria: 'grupo',
    description: 'Menciona os participantes do grupo (somente administradores).',
    groupOnly: true,
    adminOnly: true,
    run: async (sock, _msg, ctx) => {
        const participantes = (ctx.participants || []).filter(p => p && (p.id || p.lid))
        if (!participantes.length) return ctx.reply('Não consegui consultar os participantes deste grupo.')
        const selecionados = participantes.slice(0, 100)
        const mentions = selecionados.map(p => p.id || p.lid)
        const texto = '📣 *Atenção, pessoal!*\n\n' + mentions.map(jid => '@' + String(jid).split('@')[0]).join(' ')
            + (participantes.length > selecionados.length ? '\n\n_Lista limitada aos primeiros 100 participantes._' : '')
        return sock.sendMessage(ctx.from, { text: texto, mentions })
    }
}
