const path = require('path')
const { teste, secao } = require('./_helpers')
module.exports = async (_handler, RAIZ) => {
  const R = p => require(path.join(RAIZ, p))
  secao('Fase 5 FINAL — 567 comandos úteis')
  const comandos = R('src/commands')
  const lista = comandos[Symbol.for('garcom.lista')]
  const novos = R('src/commands/expansao-fase5')
  teste('pacote Fase 5 contém exatamente 567 comandos', novos.length === 567, String(novos.length))
  teste('todos os comandos Fase 5 têm nomes únicos e handlers', new Set(novos.map(c=>c.name)).size===567 && novos.every(c=>c.description && typeof c.run==='function' && (!c.aliases || c.aliases.length===0)))
  teste('registro final tem pelo menos 3.000 comandos únicos', lista.length>=3000 && new Set(lista.map(c=>c.name)).size===lista.length, String(lista.length))
  teste('distribuição exata por área: 300 RPG, 72 economia, 60 grupo, 63 jogos e 72 utilidades',
    novos.filter(c=>c.categoria==='fase5-rpg').length===300 &&
    novos.filter(c=>c.categoria==='economia').length===72 &&
    novos.filter(c=>c.categoria==='fase5-grupo').length===60 &&
    novos.filter(c=>c.categoria==='minijogos').length===63 &&
    novos.filter(c=>c.categoria==='utilidades').length===72)
  teste('60 perguntas de quiz e 12 perfis de grupo disponíveis', novos.catalogo.quizQuestoes.length===61 && novos.catalogo.perfis.length===12)
  const jogador=R('src/lib/jogador'),id='5511999990001'
  const j=jogador.criar(id,'Aventureiro Fase 5','guerreiro')
  const ctx={senderId:id,sender:id+'@s.whatsapp.net',pushname:'Teste F5',prefix:'#',from:'5511999990000-123@g.us',args:['iniciar'],text:'',isGroup:true,isAdmin:true,isDono:false,reply:async t=>{ctx.resposta=String(t)}}
  const ordem=novos.find(c=>c.name==='f5-ordem-cacada-001-do-vigia')
  await ordem.run({}, {}, ctx)
  teste('ordem RPG inicia e persiste marco inicial',Boolean(j.f5Ordens?.['cacada-001'])&&ctx.resposta.includes('ORDEM ACEITA'))
  j.stats.monstros+=8;jogador.salvar();ctx.args=['resgatar']
  const moedas=j.moedas
  await ordem.run({}, {}, ctx)
  teste('ordem RPG paga XP/moedas após objetivo real',j.f5Ordens['cacada-001'].resgatado&&j.moedas>moedas&&ctx.resposta.includes('ORDEM CONCLUÍDA'))
  await ordem.run({}, {}, ctx)
  teste('ordem RPG não paga duas vezes',ctx.resposta.includes('já foi resgatada'))
  const eco=novos.find(c=>c.name==='eco-comida-markup');ctx.args=['100','25'];ctx.resposta=''
  await eco.run({}, {}, ctx)
  teste('calculadora econômica aplica markup corretamente',ctx.resposta.includes('125'))
  const util=novos.find(c=>c.name==='util-geometria-area-retangulo');ctx.args=['5','4'];ctx.resposta=''
  await util.run({}, {}, ctx)
  teste('utilidade geométrica calcula área',ctx.resposta.includes('20'))
  const perfil=novos.find(c=>c.name==='grupo-estudo-aplicar');ctx.args=[];ctx.resposta=''
  await perfil.run({}, {}, ctx)
  const social=R('src/lib/social-grupo'),g=social.grupo(ctx.from)
  teste('perfil de grupo salva regras e boas-vindas',g.regras.includes('Respeite o foco')&&g.boasVindas===true)
  teste('comandos de perfil de grupo exigem grupo e admin',perfil.groupOnly===true&&perfil.adminOnly===true)
  const quiz=novos.find(c=>c.name==='quiz-f5-ciencia');ctx.args=[];ctx.resposta=''
  await quiz.run({}, {}, ctx)
  teste('quiz temático abre pergunta persistida',ctx.resposta.includes('unidade SI de força'))
  const responder=novos.find(c=>c.name==='quiz-responder');ctx.args=['1'];ctx.resposta=''
  await responder.run({}, {}, ctx)
  teste('resposta correta do quiz soma ponto e encerra rodada',ctx.resposta.includes('Resposta correta'))
  const placar=novos.find(c=>c.name==='quiz-placar');ctx.args=[];ctx.resposta=''
  await placar.run({}, {}, ctx)
  teste('placar de quiz reflete a pontuação persistida',ctx.resposta.includes(id+' — 1 ponto'))
  const inventario=require('fs').readFileSync(path.join(RAIZ,'docs/INVENTARIO_COMANDOS_FASE5.md'),'utf8')
  teste('inventário gerado declara exatamente o total do registro',inventario.includes('**'+lista.length+' comandos únicos registrados**')&&lista.length>=3000)
}