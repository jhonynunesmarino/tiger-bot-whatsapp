// 👥 Rede de amizades do perfil: pedidos com consentimento e remoção mútua.
const jogador = require('../../lib/jogador')
const A = require('../../lib/perfil/amizades')
const { obter, alvoJogador } = require('../rpg/_comum')

module.exports = [
    {
        name: 'solicitaramizade',
        categoria: 'perfil',
        description: 'Envia pedido de amizade a um jogador marcado: #solicitaramizade @pessoa.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const alvo = alvoJogador(ctx)
            if (!alvo) return ctx.reply(`Marque alguém que tenha personagem. Uso: *${ctx.prefix}solicitaramizade @pessoa*.`)
            const r = A.solicitar(ctx.senderId, alvo.id)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            return ctx.reply(`🤝 Pedido de amizade *#${r.pedido.id}* enviado para *${alvo.j.nome}*. A pessoa precisa aceitar para entrar na sua lista.`)
        }
    },
    {
        name: 'amizades',
        categoria: 'perfil',
        description: 'Mostra sua lista de amigos e pedidos recebidos/enviados.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const dados = A.listar(ctx.senderId)
            const linhas = []
            linhas.push('*👥 AMIGOS*')
            linhas.push(dados.amigos.length ? dados.amigos.map(x => `• ${x.jogador.nome}`).join('\n') : 'Você ainda não tem amigos.')
            if (dados.recebidos.length) linhas.push('*📥 Pedidos recebidos*\n' + dados.recebidos.map(x => `#${x.id} · ${jogador.pegar(x.de)?.nome || 'jogador'}`).join('\n') + `\nAceitar: ${ctx.prefix}aceitaramizade <id> · Recusar: ${ctx.prefix}recusaramizade <id>`)
            if (dados.enviados.length) linhas.push('*📤 Pedidos enviados*\n' + dados.enviados.map(x => `#${x.id} · ${jogador.pegar(x.para)?.nome || 'jogador'}`).join('\n'))
            return ctx.reply(linhas.join('\n\n'))
        }
    },
    {
        name: 'aceitaramizade',
        categoria: 'perfil',
        description: 'Aceita um pedido de amizade recebido: #aceitaramizade <id>.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const id = String(ctx.args?.[0] || '')
            if (!/^\\d{1,8}$/.test(id)) return ctx.reply(`Use: *${ctx.prefix}aceitaramizade <id>*.`)
            const r = A.aceitar(id, ctx.senderId)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            const outro = jogador.pegar(r.pedido.de)
            return ctx.reply(`✅ Você e *${outro?.nome || 'outro jogador'}* agora são amigos. A amizade aparece nos dois perfis.`)
        }
    },
    {
        name: 'recusaramizade',
        categoria: 'perfil',
        description: 'Recusa um pedido de amizade recebido: #recusaramizade <id>.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const id = String(ctx.args?.[0] || '')
            if (!/^\\d{1,8}$/.test(id)) return ctx.reply(`Use: *${ctx.prefix}recusaramizade <id>*.`)
            const r = A.recusar(id, ctx.senderId)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            return ctx.reply(`Pedido *#${id}* recusado. Nenhuma amizade foi criada.`)
        }
    },
    {
        name: 'removeramigo',
        categoria: 'perfil',
        description: 'Remove uma amizade dos dois perfis: #removeramigo @pessoa.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const alvo = alvoJogador(ctx)
            if (!alvo) return ctx.reply(`Marque um amigo. Uso: *${ctx.prefix}removeramigo @pessoa*.`)
            const r = A.remover(ctx.senderId, alvo.id)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            return ctx.reply(`👋 Você e *${alvo.j.nome}* não estão mais na lista de amigos um do outro.`)
        }
    }
]
