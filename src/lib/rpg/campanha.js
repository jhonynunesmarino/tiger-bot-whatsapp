// Campanha persistente: objetivos encadeados com resgate único por etapa.
// Regras puras; o jogador.save() continua sob responsabilidade do comando.
const { ganharXp } = require('./personagem')
const { ganharMoedas } = require('./economia')
const { MASMORRAS } = require('./conteudo-rpg')
const { eventoSemanal } = require('./eventos')

const ETAPAS = [
  { id: 'rastros', titulo: 'Rastros na Fronteira', tipo: 'explorar', meta: 2, xp: 120, moedas: 100, texto: 'Explore duas vezes para localizar o acampamento perdido.' },
  { id: 'ameaca', titulo: 'Ameaça nas Trilhas', tipo: 'matar', meta: 5, xp: 240, moedas: 220, texto: 'Derrote cinco monstros nas áreas liberadas.' },
  { id: 'guardiao', titulo: 'O Guardião Desperto', tipo: 'chefe', meta: 1, xp: 420, moedas: 450, texto: 'Derrote um chefe de área.' },
  { id: 'cripta', titulo: 'A Cripta dos Ecos', tipo: 'masmorra', meta: 1, xp: 850, moedas: 900, texto: 'Conclua uma masmorra, incluindo seu chefe final.' }
]

function estado(j) {
  if (!j.campanha) j.campanha = { versao: 1, etapa: 0, progresso: 0, iniciada: false, concluida: false, resgates: [] }
  j.campanha.resgates ||= []
  j.campanha.progresso = Math.max(0, Number(j.campanha.progresso) || 0)
  return j.campanha
}
function iniciar(j) {
  const c = estado(j)
  if (c.iniciada) return { ok: false, erro: 'A campanha já foi iniciada nesta ficha.' }
  c.iniciada = true
  return { ok: true, etapa: ETAPAS[c.etapa] }
}
function registrar(j, tipo, qtd = 1) {
  const c = estado(j)
  if (!c.iniciada || c.concluida || !Number.isSafeInteger(qtd) || qtd <= 0) return false
  const etapa = ETAPAS[c.etapa]
  if (!etapa || etapa.tipo !== tipo) return false
  const antes = c.progresso
  c.progresso = Math.min(etapa.meta, c.progresso + qtd)
  return c.progresso !== antes
}
function resgatar(j) {
  const c = estado(j)
  if (!c.iniciada) return { ok: false, erro: 'Comece com #campanha iniciar.' }
  if (c.concluida) return { ok: false, erro: 'A campanha já foi concluída.' }
  const etapa = ETAPAS[c.etapa]
  if (!etapa || c.progresso < etapa.meta) return { ok: false, erro: 'A etapa atual ainda não foi concluída.' }
  if (c.resgates.includes(etapa.id)) return { ok: false, erro: 'Esta recompensa já foi resgatada.' }
  c.resgates.push(etapa.id)
  const recompensa = { xp: etapa.xp, moedas: etapa.moedas, etapa: etapa.titulo }
  const subiu = ganharXp(j, recompensa.xp)
  ganharMoedas(j, recompensa.moedas)
  c.etapa++
  c.progresso = 0
  if (c.etapa >= ETAPAS.length) c.concluida = true
  return { ok: true, ...recompensa, subiu, concluida: c.concluida, proxima: ETAPAS[c.etapa] || null }
}
function resumo(j) {
  const c = estado(j)
  return { iniciada: c.iniciada, concluida: c.concluida, etapa: ETAPAS[c.etapa] || null, progresso: c.progresso, etapas: ETAPAS.length, resgates: [...c.resgates] }
}

// Instrumenta o motor real sem duplicar chamadas: só conta vitórias e explorações concluídas.
function instalarIntegracoes() {
  const combate = require('./combate')
  if (!combate.turno.__campanhaFase3) {
    const original = combate.turno
    const instrumentado = (j, acao, opts = {}) => {
      const antes = { monstros: j.stats.monstros || 0, chefes: j.stats.chefes || 0, masmorras: j.stats.masmorras || 0 }
      const monstro = j.combate && j.combate.monstro ? { ...j.combate.monstro } : null
      const resultado = original(j, acao, opts)
      const mortos = Math.max(0, (j.stats.monstros || 0) - antes.monstros)
      const chefes = Math.max(0, (j.stats.chefes || 0) - antes.chefes)
      const dungeons = Math.max(0, (j.stats.masmorras || 0) - antes.masmorras)
      if (mortos) registrar(j, 'matar', mortos)
      if (chefes) registrar(j, 'chefe', chefes)
      if (dungeons) registrar(j, 'masmorra', dungeons)
      if (mortos && monstro) {
        const ev = eventoSemanal(opts.agora)
        const diario = require('./missoes').eventoDoDia(opts.agora)
        const xpExtra = Math.round((monstro.xp || 0) * diario.xp * (ev.xp - 1))
        const moedasExtra = Math.round((monstro.moedas || 0) * diario.moedas * (ev.moedas - 1))
        if (xpExtra > 0) ganharXp(j, xpExtra)
        if (moedasExtra > 0) ganharMoedas(j, moedasExtra)
      }
      if (dungeons) {
        const masmorra = Object.values(MASMORRAS).find(m => m.andares[m.andares.length - 1] === monstro?.id)
        if (masmorra) {
          const ev = eventoSemanal(opts.agora)
          const diario = require('./missoes').eventoDoDia(opts.agora)
          const xpExtra = Math.round(masmorra.bonus.xp * diario.xp * (ev.xp - 1))
          const moedasExtra = Math.round(masmorra.bonus.moedas * diario.moedas * (ev.moedas - 1))
          if (xpExtra > 0) ganharXp(j, xpExtra)
          if (moedasExtra > 0) ganharMoedas(j, moedasExtra)
        }
      }
      return resultado
    }
    instrumentado.__campanhaFase3 = true
    combate.turno = instrumentado
  }
  const mundo = require('./mundo')
  if (!mundo.explorar.__campanhaFase3) {
    const original = mundo.explorar
    const instrumentado = (j, area, opts = {}) => {
      const resultado = original(j, area, opts)
      if (resultado && resultado.ok) {
        registrar(j, 'explorar', 1)
        const ev = eventoSemanal(opts.agora)
        const xpExtra = Math.round((resultado.xp || 0) * (ev.xp * ev.exploracao - 1))
        const moedasExtra = Math.round((resultado.moedas || 0) * (ev.moedas * ev.exploracao - 1))
        if (xpExtra > 0) ganharXp(j, xpExtra)
        if (moedasExtra > 0) ganharMoedas(j, moedasExtra)
      }
      return resultado
    }
    instrumentado.__campanhaFase3 = true
    mundo.explorar = instrumentado
  }
}
instalarIntegracoes()
module.exports = { ETAPAS, estado, iniciar, registrar, resgatar, resumo, instalarIntegracoes }
