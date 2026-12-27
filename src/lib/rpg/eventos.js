// Evento semanal determinístico: o mesmo evento vale para todos durante a semana.
const EVENTOS_SEMANAIS = [
  { id: 'cacada', nome: 'Caçada de Fronteira', emoji: '🏹', desc: 'A experiência de combate aumenta em 10%.', xp: 1.10, moedas: 1, exploracao: 1 },
  { id: 'feira', nome: 'Feira dos Aventureiros', emoji: '🛒', desc: 'Recompensas em moedas aumentam em 12%.', xp: 1, moedas: 1.12, exploracao: 1 },
  { id: 'cripta', nome: 'Ecos da Cripta', emoji: '🗝️', desc: 'Chefes e masmorras concedem 12% mais experiência e 8% mais moedas.', xp: 1.12, moedas: 1.08, exploracao: 1 },
  { id: 'trilhas', nome: 'Trilha dos Exploradores', emoji: '🧭', desc: 'Recompensas de exploração aumentam em 15%.', xp: 1, moedas: 1, exploracao: 1.15 }
]
const indiceSemana = (agora = Date.now()) => Math.floor(agora / 604800000) % EVENTOS_SEMANAIS.length
const eventoSemanal = (agora = Date.now()) => EVENTOS_SEMANAIS[indiceSemana(agora)]
module.exports = { EVENTOS_SEMANAIS, indiceSemana, eventoSemanal }
