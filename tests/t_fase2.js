// Fase 2: cada comando adicional precisa ter nome único, descrição, permissão e responder.
const path = require('path')
const { teste, secao } = require('./_helpers')
module.exports = async (_handler, RAIZ) => {
  const novos = require(path.join(RAIZ, 'src/commands/expansao-fase2'))
  const todos = require(path.join(RAIZ, 'src/commands'))
  const grupos = require(path.join(RAIZ, 'src/lib/grupos'))
  secao('Fase 2 — registro e execução dos novos comandos')
  teste('539 comandos novos, únicos e sem aliases', novos.length === 539 && new Set(novos.map(c => c.name)).size === 539 && novos.every(c => !c.aliases || c.aliases.length === 0), String(novos.length))
  teste('cada comando tem descrição, categoria e permissão explícita', novos.every(c => c.description && c.categoria && c.permission === 'membro'), 'metadados incompletos')
  teste('cada comando está ligado ao controle de categorias', novos.every(c => grupos.CATEGORIA_DE.has(c.name)), 'categoria ausente')
  teste('total real do registro é pelo menos 1.200', todos[Symbol.for('garcom.lista')].length >= 1200, String(todos[Symbol.for('garcom.lista')].length))
  for (const c of novos) {
    let resposta = ''
    try {
      await c.run({}, {}, { text: '12 4 3', args: ['12', '4', '3'], prefix: '#', reply: async t => { resposta = String(t) } })
      teste(`${c.name} executa e responde`, resposta.length > 0 && !/\bundefined\b|\bNaN\b|\[object Object\]/.test(resposta), resposta.slice(0, 90))
    } catch (e) { teste(`${c.name} executa e responde`, false, e.stack) }
  }
}
