const jogador = require('../../lib/jogador')
const campanha = require('../../lib/rpg/campanha')
const { obter, num } = require('./_comum')
const grupos = require('../../lib/grupos')
for (const nome of ['campanha', 'evento-semanal']) grupos.CATEGORIA_DE.set(nome, 'exploracao')

module.exports = [
  {
    name: 'campanha', aliases: ['historia-rpg', 'questprincipal'],
    description: 'Campanha encadeada persistente com quatro etapas e recompensas únicas', oculto: true,
    run: async (_sock, _msg, ctx) => {
      const j = await obter(ctx)
      if (!j) return
      const acao = String(ctx.args[0] || '').toLowerCase()
      if (['iniciar', 'comecar', 'começar'].includes(acao)) {
        const r = campanha.iniciar(j)
        if (!r.ok) return ctx.reply(`❌ ${r.erro}`)
        jogador.salvar()
        return ctx.reply(`📜 *CAMPANHA INICIADA*\n\n${r.etapa.titulo}\n${r.etapa.texto}\n\nUse #campanha para acompanhar e #campanha resgatar quando concluir cada etapa.`)
      }
      if (['resgatar', 'coletar'].includes(acao)) {
        const r = campanha.resgatar(j)
        if (!r.ok) return ctx.reply(`❌ ${r.erro}`)
        jogador.salvar()
        return ctx.reply(`🎁 *Etapa concluída: ${r.etapa}*\n✨ +${num(r.xp)} XP · 💰 +${num(r.moedas)} moedas${r.subiu ? '\n🎉 Você subiu de nível!' : ''}${r.concluida ? '\n\n🏆 *Campanha finalizada!*' : `\n\n➡️ Próxima etapa: ${r.proxima.titulo}\n${r.proxima.texto}`}`)
      }
      const s = campanha.resumo(j)
      if (!s.iniciada) return ctx.reply('📜 *CAMPANHA: A FRONTEIRA ESQUECIDA*\nQuatro etapas ligadas, progresso salvo na sua ficha e recompensas resgatáveis uma única vez.\n\nComece com #campanha iniciar.')
      if (s.concluida) return ctx.reply(`🏆 *Campanha concluída!*\nEtapas resgatadas: ${s.resgates.length}/${s.etapas}.`)
      return ctx.reply(`📜 *${s.etapa.titulo}*\n${s.etapa.texto}\n\nProgresso: *${s.progresso}/${s.etapa.meta}*\nRecompensa ao resgatar: ${num(s.etapa.xp)} XP + ${num(s.etapa.moedas)} moedas\n\n${s.progresso >= s.etapa.meta ? '🎉 Etapa pronta! Use #campanha resgatar.' : 'Continue jogando para avançar.'}`)
    }
  },
  {
    name: 'evento-semanal', aliases: ['eventosemanal'],
    description: 'Evento semanal determinístico com bônus de exploração e combate', oculto: true,
    run: async (_sock, _msg, ctx) => {
      const e = require('../../lib/rpg/eventos').eventoSemanal()
      return ctx.reply(`${e.emoji} *EVENTO SEMANAL: ${e.nome}*\n${e.desc}\n\n📈 Multiplicadores: XP ×${e.xp.toFixed(2)} · moedas ×${e.moedas.toFixed(2)} · exploração ×${e.exploracao.toFixed(2)}\n\n_O evento é calculado pela semana e não depende de temporizadores em memória._`)
    }
  }
]
