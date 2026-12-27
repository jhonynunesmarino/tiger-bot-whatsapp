// Ferramentas administrativas de configuração do grupo via Baileys.
const base = { categoria: 'grupo', groupOnly: true, adminOnly: true }

const comandos = [
    {
        ...base,
        name: 'nomegrupo',
        description: 'Altera o nome/assunto do grupo: #nomegrupo <novo nome>.',
        run: async (sock, msg, ctx) => {
            const nome = String(ctx.args?.join(' ') || '').trim().slice(0, 100)
            if (!nome) return ctx.reply(`Use: ${ctx.prefix}nomegrupo <novo nome>`)
            try {
                await sock.groupUpdateSubject(ctx.from, nome)
                return ctx.reply('✅ Nome do grupo atualizado.')
            } catch {
                return ctx.reply('❌ O WhatsApp não permitiu alterar o nome do grupo.')
            }
        }
    },
    {
        ...base,
        name: 'descricaogrupo',
        description: 'Consulta ou altera a descrição do grupo: #descricaogrupo <texto>.',
        run: async (sock, msg, ctx) => {
            const texto = String(ctx.args?.join(' ') || '').trim().slice(0, 2048)
            if (!texto) {
                try {
                    const meta = await sock.groupMetadata(ctx.from)
                    return ctx.reply(meta.desc ? `📝 *DESCRIÇÃO DO GRUPO*\\n\\n${meta.desc}` : 'Este grupo ainda não tem descrição.')
                } catch {
                    return ctx.reply('❌ Não consegui consultar a descrição do grupo.')
                }
            }
            try {
                await sock.groupUpdateDescription(ctx.from, texto)
                return ctx.reply('✅ Descrição do grupo atualizada.')
            } catch {
                return ctx.reply('❌ O WhatsApp não permitiu alterar a descrição.')
            }
        }
    },
    {
        ...base,
        name: 'linkgrupo',
        description: 'Gera e mostra o link de convite atual do grupo.',
        run: async (sock, msg, ctx) => {
            try {
                const codigo = await sock.groupInviteCode(ctx.from)
                if (!codigo) return ctx.reply('❌ O WhatsApp não retornou um código de convite.')
                return ctx.reply('🔗 Link de convite do grupo:\\nhttps://chat.whatsapp.com/' + codigo)
            } catch {
                return ctx.reply('❌ Não consegui obter o link. Verifique minhas permissões de administrador.')
            }
        }
    },
    {
        ...base,
        name: 'revogarlink',
        description: 'Revoga o link de convite atual e gera um novo código.',
        run: async (sock, msg, ctx) => {
            try {
                const codigo = await sock.groupRevokeInvite(ctx.from)
                if (!codigo) return ctx.reply('❌ O WhatsApp não retornou o novo código.')
                return ctx.reply('🔒 Link anterior revogado. Novo link:\\nhttps://chat.whatsapp.com/' + codigo)
            } catch {
                return ctx.reply('❌ Não consegui revogar o convite. Verifique minhas permissões de administrador.')
            }
        }
    },
    {
        ...base,
        name: 'mensagenstemporarias',
        description: 'Configura mensagens temporárias: off, 24h, 7d ou 90d.',
        run: async (sock, msg, ctx) => {
            const opcoes = { off: 0, '24h': 86400, '7d': 604800, '90d': 7776000 }
            const escolha = String(ctx.args?.[0] || '').toLowerCase()
            if (!Object.hasOwn(opcoes, escolha)) {
                return ctx.reply(`Use: ${ctx.prefix}mensagenstemporarias off|24h|7d|90d`)
            }
            try {
                await sock.groupToggleEphemeral(ctx.from, opcoes[escolha])
                return ctx.reply(escolha === 'off'
                    ? '✅ Mensagens temporárias desativadas.'
                    : `✅ Mensagens temporárias configuradas para ${escolha}.`)
            } catch {
                return ctx.reply('❌ Não consegui alterar a duração das mensagens temporárias.')
            }
        }
    }
]

module.exports = comandos
