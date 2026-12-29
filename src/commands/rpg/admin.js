// ============================================================
// 👑 ADMIN DO RPG (só o dono): #darmoedas · #daritem · #resetarrpg · #backup
// Todos validam os valores (nada de moedas negativas ou itens inexistentes).
// ============================================================
const fs = require('fs')
const path = require('path')
const jogador = require('../../lib/jogador')
const E = require('../../lib/rpg/economia')
const { ITENS } = require('../../lib/rpg/conteudo-rpg')
const { alvoJogador, num } = require('./_comum')
const store = require('../../lib/store')

const ultimoNumero = (args) => [...args].reverse().find((a) => /^-?\d+$/.test(a))

module.exports = [
    {
        name: 'darmoedas',
        ownerOnly: true,
        categoria: 'dono',
        description: 'Dá moedas: #darmoedas @pessoa <valor>',
        run: async (sock, msg, ctx) => {
            const alvo = alvoJogador(ctx)
            if (!alvo) return ctx.reply('❌ Marque um jogador com personagem.')
            const v = Number(ultimoNumero(ctx.args))
            if (!Number.isInteger(v) || v < 1 || v > 1_000_000) return ctx.reply('❌ Valor inválido (1 a 1.000.000).')
            const ganho = E.ganharMoedas(alvo.j, v)
            jogador.salvar()
            await ctx.reply(`✅ ${alvo.j.nome} recebeu 💰${num(ganho)}.`)
        }
    },
    {
        name: 'daritem',
        ownerOnly: true,
        categoria: 'dono',
        description: 'Dá um item: #daritem @pessoa <item> [qtd]',
        run: async (sock, msg, ctx) => {
            const alvo = alvoJogador(ctx)
            if (!alvo) return ctx.reply('❌ Marque um jogador com personagem.')
            const args = ctx.args.filter((a) => !a.startsWith('@'))
            let qtd = 1
            if (args.length > 1 && /^\d+$/.test(args[args.length - 1])) qtd = Number(args.pop())
            const id = E.resolverItem(args.join(' '), Object.keys(ITENS))
            if (!id) return ctx.reply('❌ Item não encontrado.')
            if (!Number.isInteger(qtd) || qtd < 1 || qtd > 99) return ctx.reply('❌ Quantidade inválida (1 a 99).')
            const add = E.addItem(alvo.j, id, qtd)
            jogador.salvar()
            await ctx.reply(`✅ ${alvo.j.nome} recebeu ${ITENS[id].emoji} ${ITENS[id].nome} x${add}.`)
        }
    },
    {
        name: 'resetarrpg',
        ownerOnly: true,
        categoria: 'dono',
        description: 'Apaga o personagem de alguém: #resetarrpg @pessoa',
        run: async (sock, msg, ctx) => {
            const alvo = alvoJogador(ctx)
            if (!alvo) return ctx.reply('❌ Marque um jogador com personagem.')
            const g = alvo.j.guilda && require('../../lib/rpg/social').guildaDe(alvo.j)
            if (g) require('../../lib/rpg/social').sairGuilda(alvo.id)
            require('../../lib/rpg/social').cancelarDuelosDe(alvo.id)
            delete jogador.db.data.jogadores[alvo.id]
            jogador.salvar()
            await ctx.reply(`🗑️ Personagem de @${alvo.id} apagado.`)
        }
    },
    {
        name: 'backup',
        ownerOnly: true,
        categoria: 'dono',
        description: 'Copia os dados (dados/*.json) para dados/backups/<data>',
        run: async (sock, msg, ctx) => {
            const B = require('../../lib/backup')
            const sub = (ctx.args[0] || 'agora').toLowerCase()
            if (sub === 'agora' || sub === 'criar') {
                try { store.salvarTudo(); const b = B.criar(); const removidos = B.reter(B.retencao()); return ctx.reply(`💾 Backup ZIP ${b.nome}\n${b.arquivos} arquivo(s) · ${b.tamanho} bytes · ${removidos} cópia(s) antiga(s) removida(s).`) }
                catch (e) { return ctx.reply('❌ Falha no backup: ' + e.message) }
            }
            if (sub === 'listar' || sub === 'status') return ctx.reply('💾 Backups ZIP: retenção ' + B.retencao() + ' cópia(s).\n' + (B.listar().map(x => x.nome + ' · ' + x.tamanho + ' bytes').join('\n') || 'Nenhum backup.'))
            if (sub === 'retencao') { try { return ctx.reply('Retenção configurada: ' + B.definirRetencao(ctx.args[1]) + ' cópia(s).') } catch (e) { return ctx.reply('❌ ' + e.message) } }
            if (sub === 'restaurar') { try { const n = B.restaurar(ctx.args[1]); return ctx.reply('⚠️ Snapshot restaurado (' + n + ' arquivos). Reinicie o bot. A sessão WhatsApp foi preservada.') } catch (e) { return ctx.reply('❌ Restauração falhou: ' + e.message) } }
            return ctx.reply('Use #backup agora|listar|status|retencao N|restaurar NOME.zip.')
        }
    }
]
