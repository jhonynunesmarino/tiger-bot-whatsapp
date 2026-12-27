// ⏰ Gestão real de lembretes: listar, cancelar e reagendar os próprios avisos.
const S = require('../../lib/social-grupo')
const { parseDuracao, formatarDuracao } = require('../../lib/util')

module.exports = [
    {
        name: 'meuslembretes',
        categoria: 'utilidades',
        description: 'Lista seus lembretes pendentes com ID, destino e prazo restante.',
        run: async (sock, msg, ctx) => {
            const lista = S.listarLembretes(ctx.senderId)
            if (!lista.length) return ctx.reply('📭 Você não tem lembretes pendentes.')
            const linhas = lista.map(l => {
                const destino = l.chat.endsWith('@g.us') ? 'grupo' : 'privado'
                return `• *${l.id}* — ${l.texto}\n  Em ${formatarDuracao(Math.max(0, l.em - Date.now()))} · ${destino}`
            })
            return ctx.reply('⏰ *SEUS LEMBRETES*\n\n' + linhas.join('\n\n') + `\n\nCancelar: ${ctx.prefix}cancelarlembrete <id> · Adiar: ${ctx.prefix}adiarlembrete <id> 30m`)
        }
    },
    {
        name: 'cancelarlembrete',
        categoria: 'utilidades',
        description: 'Cancela um lembrete seu ainda pendente: #cancelarlembrete <id>.',
        run: async (sock, msg, ctx) => {
            const id = String(ctx.args?.[0] || '').toUpperCase()
            if (!/^L\\d{5}$/.test(id)) return ctx.reply(`Use: *${ctx.prefix}cancelarlembrete L00001*.`)
            const r = S.cancelarLembrete(ctx.senderId, id)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            return ctx.reply(`🗑️ Lembrete *${id}* cancelado: ${r.lembrete.texto}`)
        }
    },
    {
        name: 'adiarlembrete',
        categoria: 'utilidades',
        description: 'Reagenda um lembrete seu a partir de agora: #adiarlembrete <id> <tempo>.',
        run: async (sock, msg, ctx) => {
            const id = String(ctx.args?.[0] || '').toUpperCase()
            const ms = parseDuracao(ctx.args?.[1])
            if (!/^L\\d{5}$/.test(id) || !ms || ms < 60000 || ms > 7 * 86400000) {
                return ctx.reply(`Use: *${ctx.prefix}adiarlembrete L00001 30m* (de 1m até 7d).`)
            }
            const r = S.adiarLembrete(ctx.senderId, id, ms)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            return ctx.reply(`⏰ Lembrete *${id}* reagendado para daqui a *${formatarDuracao(ms)}*.`)
        }
    }
]
