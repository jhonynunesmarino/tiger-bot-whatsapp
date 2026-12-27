const path = require('path')
const { teste, secao } = require('./_helpers')
module.exports = async (_handler, RAIZ) => {
  const R = (p) => require(path.join(RAIZ, p))
  secao('Fase 3 — expansão de comandos e campanha persistente')
  const comandos = R('src/commands')
  const lista = comandos[Symbol.for('garcom.lista')]
  const novos = R('src/commands/expansao-fase3')
  teste('581 comandos novos, com nomes únicos e sem aliases', novos.length === 581 && new Set(novos.map(c => c.name)).size === 581 && novos.every(c => !c.aliases || c.aliases.length === 0), String(novos.length))
  teste('registro total alcança 1.800 comandos únicos', lista.length >= 2400 && new Set(lista.map(c => c.name)).size === lista.length, `${lista.length} registrados`)
  teste('todos os 581 comandos possuem descrição e função', novos.every(c => c.description && typeof c.run === 'function'))
  for (const c of novos) {
    let resposta = ''
    try {
      await c.run({}, {}, { text: 'contexto de teste', reply: async t => { resposta = String(t) } })
      teste(`${c.name} executa e entrega orientação útil`, resposta.length > 120 && !/\\bundefined\\b|\\bNaN\\b|\\[object Object\\]/.test(resposta), resposta.slice(0, 90))
    } catch (e) { teste(`${c.name} executa e entrega orientação útil`, false, e.stack) }
  }

  const campanha = R('src/lib/rpg/campanha')
  const P = R('src/lib/rpg/personagem')
  const j = P.novoPersonagem('Teste Fase 3', 'guerreiro', 1700000000000)
  teste('campanha começa uma única vez', campanha.iniciar(j).ok && !campanha.iniciar(j).ok)
  const mundo = R('src/lib/rpg/mundo'), { rngDeterministico } = R('src/lib/aleatorio')
  mundo.explorar(j, 'floresta', { rng: rngDeterministico(5), agora: 1700000000000 })
  mundo.explorar(j, 'floresta', { rng: rngDeterministico(6), agora: 1700000300001 })
  teste('explorações reais alimentam automaticamente a etapa encadeada', campanha.resumo(j).progresso === 2)
  const jCombate = P.novoPersonagem('Teste Vitória', 'guerreiro', 1700000000000)
  campanha.iniciar(jCombate)
  campanha.estado(jCombate).etapa = 1
  jCombate.atributos.forca = 10000
  jCombate.vida = 100000
  const motorCombate = R('src/lib/rpg/combate')
  motorCombate.iniciar(jCombate, 'goblin')
  motorCombate.turno(jCombate, { tipo: 'atacar' }, { rng: rngDeterministico(77), agora: 1700000000000 })
  teste('vitória real no motor de combate avança a etapa de caça', jCombate.stats.monstros === 1 && campanha.resumo(jCombate).progresso === 1)
  teste('progresso da primeira etapa é persistente na ficha', campanha.resumo(j).progresso === 2)
  const antes = j.moedas
  const pago = campanha.resgatar(j)
  teste('resgate paga XP/moedas e avança para etapa de caça', pago.ok && j.moedas > antes && campanha.resumo(j).etapa.id === 'ameaca')
  teste('recompensa da etapa anterior não pode ser resgatada duas vezes', !campanha.resgatar(j).ok)
  campanha.registrar(j, 'matar', 5)
  teste('etapa de caça só avança após cinco vitórias', campanha.resumo(j).progresso === 5)
  campanha.resgatar(j)
  campanha.registrar(j, 'chefe', 1)
  campanha.resgatar(j)
  campanha.registrar(j, 'masmorra', 1)
  const final = campanha.resgatar(j)
  teste('campanha encadeada conclui após chefe e masmorra', final.ok && final.concluida && campanha.resumo(j).resgates.length === 4)
  teste('campanha concluída bloqueia pagamento adicional', !campanha.resgatar(j).ok)

  const eventos = R('src/lib/rpg/eventos')
  const evA = eventos.eventoSemanal(1700000000000), evB = eventos.eventoSemanal(1700000000000)
  teste('evento semanal é determinístico e tem multiplicadores válidos', evA.id === evB.id && [evA.xp, evA.moedas, evA.exploracao].every(n => Number.isFinite(n) && n > 0))
  const masmorras = R('src/data/masmorras.json'), monstros = R('src/data/monstros.json')
  teste('todas as masmorras terminam em um chefe real', Object.values(masmorras).every(m => m.andares.length > 1 && monstros[m.andares[m.andares.length - 1]]?.chefe === true))
  const inventario = require('fs').readFileSync(path.join(RAIZ, 'docs/INVENTARIO_COMANDOS_FASE5.md'), 'utf8')
  teste('inventário gerado declara total registrado e meta de 2.400+', inventario.includes(`**${lista.length} comandos únicos registrados**`) && lista.length >= 3000)
}
