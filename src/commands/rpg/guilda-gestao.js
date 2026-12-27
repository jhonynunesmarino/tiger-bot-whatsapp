// 🏰 Gestão cooperativa de guildas: tesouraria, contribuições e liderança.
const jogador = require('../../lib/jogador')
const social = require('../../lib/rpg/social')
const { obter, alvoJogador, num } = require('./_comum')

module.exports = [
    {
        name: 'guildabanco',
        categoria: 'clans',
        description: 'Consulta o saldo e as maiores contribuições do banco da guilda.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const r = social.bancoGuilda(ctx.senderId)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            const contrib = r.contribuicoes.length
                ? r.contribuicoes.map((x, i) => `${i + 1}. ${x.nome} — ${num(x.valor)} moedas`).join('\n')
                : 'Ainda não há contribuições.'
            return ctx.reply(`🏦 *BANCO — ${r.guilda.nome}*\nSaldo: *${num(r.banco)} moedas*\n\n*Maiores contribuições*\n${contrib}\n\nDepositar: ${ctx.prefix}guildadoar <valor> · Saque: ${ctx.prefix}guildasacar <valor> (líder)`)
        }
    },
    {
        name: 'guildadoar',
        categoria: 'clans',
        description: 'Deposita moedas pessoais no banco coletivo: #guildadoar <valor>.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const valor = Number(ctx.args?.[0])
            const r = social.doarGuilda(ctx.senderId, valor)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            jogador.salvar()
            return ctx.reply(`🤝 Você contribuiu com *${num(r.valor)} moedas* para *${r.guilda.nome}*. Banco: *${num(r.saldo)} moedas*.`)
        }
    },
    {
        name: 'guildasacar',
        categoria: 'clans',
        description: 'Saca moedas do banco coletivo (somente líder): #guildasacar <valor>.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const valor = Number(ctx.args?.[0])
            const r = social.sacarGuilda(ctx.senderId, valor)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            jogador.salvar()
            return ctx.reply(`🏦 Saque de *${num(r.valor)} moedas* concluído. Banco: *${num(r.saldo)} moedas*. Seu saldo: *${num(j.moedas)}*.`)
        }
    },
    {
        name: 'guildaexpulsar',
        categoria: 'clans',
        description: 'Remove um membro da guilda (somente líder): #guildaexpulsar @pessoa.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const alvo = alvoJogador(ctx)
            if (!alvo) return ctx.reply(`Marque um membro. Uso: *${ctx.prefix}guildaexpulsar @pessoa*.`)
            const r = social.expulsarGuilda(ctx.senderId, alvo.id)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            return ctx.reply(`🚪 *${alvo.j.nome}* foi removido de *${r.guilda.nome}* e pode entrar em outra guilda.`)
        }
    },
    {
        name: 'guildaliderar',
        categoria: 'clans',
        description: 'Transfere a liderança para um membro da guilda: #guildaliderar @pessoa.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const alvo = alvoJogador(ctx)
            if (!alvo) return ctx.reply(`Marque um membro. Uso: *${ctx.prefix}guildaliderar @pessoa*.`)
            const r = social.transferirLideranca(ctx.senderId, alvo.id)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            return ctx.reply(`👑 A liderança de *${r.guilda.nome}* agora pertence a *${r.novoLider.nome}*.`)
        }
    }
]
