// 🛡️ Denúncias de grupo com triagem privada e resolução administrativa.
const S = require('../../lib/social-grupo')

function alvo(ctx) {
    const info = ctx.msg?.message?.extendedTextMessage?.contextInfo || {}
    const bruto = info.mentionedJid?.[0] || info.participant || ctx.args?.[0]
    if (!bruto) return null
    const jid = String(bruto).replace(/^@/, '')
    if (/^\\d{5,20}$/.test(jid)) return jid + '@s.whatsapp.net'
    if (/^\\d{5,20}@(s\\.whatsapp\\.net|lid)$/.test(jid)) return jid
    return null
}
const numero = jid => String(jid).split('@')[0].split(':')[0]
const base = { groupOnly: true, categoria: 'grupo' }

module.exports = [
    {
        name: 'denunciar',
        description: 'Registra denúncia privada contra participante: #denunciar @pessoa <motivo>.',
        ...base,
        run: async (sock, msg, ctx) => {
            const jid = alvo(ctx)
            if (!jid) return ctx.reply(`Marque o participante. Uso: *${ctx.prefix}denunciar @pessoa motivo detalhado*.`)
            const motivo = (ctx.args || []).filter(a => !/^@?\\d{5,20}(?:@(s\\.whatsapp\\.net|lid))?$/.test(String(a))).join(' ')
            const r = S.criarDenuncia(ctx.from, ctx.senderId, numero(jid), motivo)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            return ctx.reply(`🛡️ Denúncia *${r.denuncia.id}* registrada. O motivo fica visível somente aos administradores por *${ctx.prefix}denuncias*.`)
        }
    },
    {
        name: 'denuncias',
        description: 'Envia no privado do administrador a lista de denúncias abertas do grupo.',
        ...base,
        adminOnly: true,
        run: async (sock, msg, ctx) => {
            const lista = S.listarDenuncias(ctx.from)
            if (!lista.length) return ctx.reply('✅ Não há denúncias abertas neste grupo.')
            if (!ctx.sender) return ctx.reply('Não consegui identificar seu contato para enviar a lista no privado.')
            const linhas = lista.map(d => {
                const data = new Date(d.criadaEm).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })
                return `*#${d.id}* · ${data}\nDe: @${d.reportador} · Contra: @${d.alvo}\nMotivo: ${d.motivo}`
            })
            try {
                await sock.sendMessage(ctx.sender, { text: '🛡️ *DENÚNCIAS ABERTAS — ' + ctx.from + '*\n\n' + linhas.join('\n\n') })
                return ctx.reply('📩 Enviei os detalhes das denúncias no seu privado.')
            } catch {
                return ctx.reply('❌ Não consegui enviar no privado. Abra uma conversa com o bot e tente novamente.')
            }
        }
    },
    {
        name: 'resolverdenuncia',
        description: 'Resolve denúncia aberta: #resolverdenuncia <id> [nota interna].',
        ...base,
        adminOnly: true,
        run: async (sock, msg, ctx) => {
            const id = String(ctx.args?.[0] || '').toUpperCase()
            if (!/^D\\d{5}$/.test(id)) return ctx.reply(`Use: *${ctx.prefix}resolverdenuncia D00001 [nota]*.`)
            const nota = (ctx.args || []).slice(1).join(' ')
            const r = S.resolverDenuncia(ctx.from, id, ctx.senderId, nota)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            return ctx.reply(`✅ Denúncia *${id}* marcada como resolvida.`)
        }
    },
    {
        name: 'retirardenuncia',
        description: 'Retira uma denúncia aberta criada por você: #retirardenuncia <id>.',
        ...base,
        run: async (sock, msg, ctx) => {
            const id = String(ctx.args?.[0] || '').toUpperCase()
            if (!/^D\\d{5}$/.test(id)) return ctx.reply(`Use: *${ctx.prefix}retirardenuncia D00001*.`)
            const r = S.retirarDenuncia(ctx.from, id, ctx.senderId)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            return ctx.reply(`↩️ Denúncia *${id}* retirada por quem a registrou.`)
        }
    }
]
