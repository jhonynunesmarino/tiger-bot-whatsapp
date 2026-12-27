// 🎒 Transferência segura de itens entre personagens.
const jogador = require('../../lib/jogador')
const E = require('../../lib/rpg/economia')
const T = require('../../lib/rpg/transferencia-itens')
const { ITENS } = require('../../lib/rpg/conteudo-rpg')
const { obter, ocupado, alvoJogador, nomeItem } = require('./_comum')

function argumentosItem(args) {
    const limpos = args.filter(a => !/^@?\\d{5,20}$/.test(String(a)) && String(a) !== '@')
    let qtd = 1
    if (limpos.length > 1 && /^\\d+$/.test(limpos[limpos.length - 1])) qtd = Number(limpos.pop())
    return { nome: limpos.join(' ').trim(), qtd }
}
function resumo(oferta, atual) {
    const de = jogador.pegar(oferta.de), para = jogador.pegar(oferta.para)
    const outro = atual === oferta.de ? para : de
    const direcao = atual === oferta.de ? 'Para' : 'De'
    return `#${oferta.id} · ${nomeItem(oferta.item)} x${oferta.qtd} · ${direcao}: *${outro?.nome || 'personagem indisponível'}*`
}

module.exports = [
    {
        name: 'enviaritem',
        categoria: 'trocas',
        description: 'Reserva e oferece itens do inventário a outro personagem: #enviaritem @pessoa <item> [quantidade].',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const bloqueio = ocupado(j, ctx.senderId)
            if (bloqueio) return ctx.reply(bloqueio)
            const alvo = alvoJogador(ctx)
            if (!alvo) return ctx.reply(`Marque alguém que tenha personagem. Uso: *${ctx.prefix}enviaritem @pessoa pocao-vida-p 2*.`)
            const { nome, qtd } = argumentosItem(ctx.args || [])
            if (!nome) return ctx.reply(`Informe o item. Ex.: *${ctx.prefix}enviaritem @pessoa pocao-vida-p 2*.`)
            const item = E.resolverItem(nome, Object.keys(j.inventario))
            if (!item) return ctx.reply('Item não encontrado no seu inventário. Itens equipados não podem ser enviados.')
            const r = T.oferecer(ctx.senderId, alvo.id, item, qtd)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            jogador.salvar()
            return ctx.reply(`📦 Envio *#${r.oferta.id}* criado: ${nomeItem(item)} x${qtd}. O item ficou reservado e só será entregue se o destinatário aceitar. Use *${ctx.prefix}itenspendentes* para acompanhar.`)
        }
    },
    {
        name: 'itenspendentes',
        categoria: 'trocas',
        description: 'Lista envios de itens aguardando sua decisão ou resposta.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const ofertas = T.listar(ctx.senderId)
            if (!ofertas.length) return ctx.reply('📭 Você não tem envios de itens pendentes.')
            const recebidos = ofertas.filter(x => x.para === ctx.senderId)
            const enviados = ofertas.filter(x => x.de === ctx.senderId)
            const partes = []
            if (recebidos.length) partes.push('*📥 Aguardando sua decisão*\n' + recebidos.map(x => resumo(x, ctx.senderId)).join('\n') + `\nAceitar: ${ctx.prefix}aceitaritem <id> · Recusar: ${ctx.prefix}recusaritem <id>`)
            if (enviados.length) partes.push('*📤 Aguardando resposta*\n' + enviados.map(x => resumo(x, ctx.senderId)).join('\n') + `\nCancelar: ${ctx.prefix}cancelaritem <id>`)
            return ctx.reply('🎒 *ENVIOS PENDENTES*\n\n' + partes.join('\n\n'))
        }
    },
    {
        name: 'aceitaritem',
        categoria: 'trocas',
        description: 'Aceita um envio pendente e recebe os itens reservados: #aceitaritem <id>.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const id = String(ctx.args?.[0] || '')
            if (!/^\\d{1,8}$/.test(id)) return ctx.reply(`Use: *${ctx.prefix}aceitaritem <id>*.`)
            const r = T.aceitar(id, ctx.senderId)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            jogador.salvar()
            return ctx.reply(`✅ Você recebeu ${nomeItem(r.oferta.item)} x${r.oferta.qtd} de *${jogador.pegar(r.oferta.de)?.nome || 'outro jogador'}*.`)
        }
    },
    {
        name: 'recusaritem',
        categoria: 'trocas',
        description: 'Recusa um envio pendente e devolve os itens reservados ao remetente: #recusaritem <id>.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const id = String(ctx.args?.[0] || '')
            if (!/^\\d{1,8}$/.test(id)) return ctx.reply(`Use: *${ctx.prefix}recusaritem <id>*.`)
            const r = T.recusar(id, ctx.senderId)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            jogador.salvar()
            return ctx.reply(`↩️ Envio *#${id}* recusado. ${nomeItem(r.oferta.item)} x${r.oferta.qtd} voltou ao inventário de *${jogador.pegar(r.oferta.de)?.nome || 'quem enviou'}*.`)
        }
    },
    {
        name: 'cancelaritem',
        categoria: 'trocas',
        description: 'Cancela um envio ainda pendente e recupera os itens reservados: #cancelaritem <id>.',
        run: async (sock, msg, ctx) => {
            const j = await obter(ctx)
            if (!j) return
            const id = String(ctx.args?.[0] || '')
            if (!/^\\d{1,8}$/.test(id)) return ctx.reply(`Use: *${ctx.prefix}cancelaritem <id>*.`)
            const r = T.cancelar(id, ctx.senderId)
            if (!r.ok) return ctx.reply('❌ ' + r.erro)
            jogador.salvar()
            return ctx.reply(`↩️ Envio *#${id}* cancelado. ${nomeItem(r.oferta.item)} x${r.oferta.qtd} voltou ao seu inventário.`)
        }
    }
]
