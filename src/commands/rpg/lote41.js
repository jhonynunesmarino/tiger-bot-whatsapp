// Lote 41 — cinco experiências autorais, sem geração em matriz.
const crypto=require('crypto')
const {criarStore}=require('../../lib/store')
const memoria=new Map(),historias=new Map(),torneios=new Map()
const banco=criarStore('lote40-cassino',{jogadores:{}})
const normal=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const rnd=n=>crypto.randomInt(0,n)
const idctx=c=>String(c.from)+':'+String(c.senderId)
const carteira=id=>banco.data.jogadores[id]||(banco.data.jogadores[id]={fichas:100,partidas:0,ganhos:0,perdas:0,historico:[]})
const cores=['🐯','🌙','🍀','⚡','🪐','🎈','🦊','🔔','🌊','🍉']

const memoriapalavras={name:'memoriapalavras',categoria:'minijogos',description:'Memorize uma sequência aleatória de símbolos e reproduza na ordem exata.',run:async(s,m,c)=>{
 const key=idctx(c),action=normal(c.args[0])
 if(action==='responder'){
  const game=memoria.get(key);if(!game)return c.reply('Não há sequência ativa. Comece com #memoriapalavras.')
  const answer=c.args.slice(1).join(' ').trim().replace(/\s+/g,' ')
  game.tries++
  if(answer===game.sequence.join(' ')){memoria.delete(key);return c.reply('🧠 Perfeito! Você reproduziu os '+game.sequence.length+' símbolos na ordem certa.')}
  if(game.tries>=3){memoria.delete(key);return c.reply('Fim das tentativas. A sequência era: '+game.sequence.join(' '))}
  return c.reply('Ainda não. Confira a ordem e tente novamente ('+game.tries+'/3).')
 }
 const sequence=Array.from({length:6},()=>cores[rnd(cores.length)])
 memoria.set(key,{sequence,tries:0})
 return c.reply('🧠 *MEMÓRIA DE SÍMBOLOS*\nMemorize a sequência e depois envie #memoriapalavras responder '+sequence.join(' ')+'\nVocê tem 3 tentativas. A sequência é sorteada novamente a cada rodada.')
}}

const cofrinhometa={name:'cofrinhometa',categoria:'rpg',description:'Crie uma meta de fichas e mova saldo entre carteira e poupança recreativa.',run:async(s,m,c)=>{
 const p=carteira(String(c.senderId));p.guardado=Number(p.guardado)||0;p.meta=Number(p.meta)||0
 const action=normal(c.args[0]),amount=Number(c.args[1])
 if(action==='meta'){
  const target=Number(c.args[1]);if(!Number.isSafeInteger(target)||target<10||target>1000000)return c.reply('Defina uma meta entre 10 e 1.000.000: #cofrinhometa meta 500')
  if(target<p.guardado)return c.reply('A meta não pode ficar abaixo do valor já guardado.')
  p.meta=target;banco.salvar();return c.reply('🐷 Meta definida: '+target+' fichas. Guardado: '+p.guardado+'.')
 }
 if(action==='guardar'){
  if(!Number.isSafeInteger(amount)||amount<1)return c.reply('Use #cofrinhometa guardar <quantidade>.')
  if(amount>p.fichas)return c.reply('Saldo insuficiente. Carteira: '+p.fichas+'.')
  p.fichas-=amount;p.guardado+=amount;banco.salvar();return c.reply('🔒 Guardou '+amount+' fichas. Cofrinho: '+p.guardado+' · carteira: '+p.fichas+'.')
 }
 if(action==='retirar'){
  if(!Number.isSafeInteger(amount)||amount<1||amount>p.guardado)return c.reply('Quantidade inválida. Guardado: '+p.guardado+'.')
  p.guardado-=amount;p.fichas+=amount;banco.salvar();return c.reply('🔓 Retirou '+amount+' fichas. Cofrinho: '+p.guardado+' · carteira: '+p.fichas+'.')
 }
 const progresso=p.meta?Math.min(100,Math.floor(p.guardado/p.meta*100)):0
 return c.reply('🐷 *SEU COFRINHO*\nMeta: '+(p.meta||'não definida')+'\nGuardado: '+p.guardado+' fichas\nCarteira: '+p.fichas+' fichas\nProgresso: '+progresso+'%\nUse meta <valor>, guardar <valor> ou retirar <valor>. Fichas sem valor real, separadas do RPG.')
}}

const historiaemgrupo={name:'historiaemgrupo',categoria:'brincadeiras',groupOnly:true,description:'Escreva uma história em grupo, com contribuições curtas e ordem preservada.',run:async(s,m,c)=>{
 const key=String(c.from),action=normal(c.args[0]);let h=historias.get(key)
 if(action==='iniciar'){
  const theme=c.args.slice(1).join(' ').trim();if(theme.length<3)return c.reply('Dê um tema: #historiaemgrupo iniciar viagem ao centro da Terra')
  if(h)return c.reply('Já existe uma história em andamento. Use ler ou continuar.')
  historias.set(key,{tema:theme,linhas:[{autor:c.pushname,texto:'Era uma vez: '+theme}]})
  return c.reply('📖 História aberta! Cada pessoa pode acrescentar uma frase com #historiaemgrupo continuar <frase>.')
 }
 if(!h)return c.reply('Não há história ativa. Comece com #historiaemgrupo iniciar <tema>.')
 if(action==='continuar'){
  const line=c.args.slice(1).join(' ').trim()
  if(line.length<4||line.length>180)return c.reply('A contribuição deve ter de 4 a 180 caracteres.')
  if(h.linhas.length>=25)return c.reply('A história chegou ao limite de 25 contribuições. Peça a um admin para encerrar.')
  h.linhas.push({autor:c.pushname,texto:line})
  return c.reply('✍️ Contribuição adicionada ('+h.linhas.length+'/25).')
 }
 if(action==='apagar'){
  if(!c.isAdmin&&!c.isDono)return c.reply('Apenas admins podem apagar a história.')
  historias.delete(key);return c.reply('🧹 História encerrada e removida.')
 }
 return c.reply('📖 *'+h.tema+'*\n'+h.linhas.map((x,i)=>(i+1)+'. '+x.autor+': '+x.texto).join('\n')+'\n\nContribuições: '+h.linhas.length+'/25.')
}}

function embaralhar(xs){const a=[...xs];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function proximaRodada(t,ids){
 const a=embaralhar(ids);t.rodada++;t.bye=a.length%2?a.pop():null;t.pares=[]
 for(let i=0;i<a.length;i+=2)t.pares.push({a:a[i],b:a[i+1],vencedor:null})
 if(!t.pares.length&&t.bye){t.campeao=t.bye;t.fase='finalizado'}
}
const torneioflash={name:'torneioflash',categoria:'grupo',groupOnly:true,description:'Organize torneio relâmpago com inscrições, confrontos e avanço de vencedores.',run:async(s,m,c)=>{
 const key=String(c.from),action=normal(c.args[0]);let t=torneios.get(key)
 if(action==='criar'){
  if(!c.isAdmin&&!c.isDono)return c.reply('Apenas admins podem criar torneio.')
  const title=c.args.slice(1).join(' ').trim();if(title.length<3)return c.reply('Dê um nome: #torneioflash criar Copa do Grupo')
  if(t&&t.fase!=='finalizado')return c.reply('Já existe torneio ativo neste grupo.')
  torneios.set(key,{nome:title,fase:'inscricao',rodada:0,jogadores:[{id:c.senderId,nome:c.pushname}],pares:[],bye:null,campeao:null})
  return c.reply('🏆 Inscrições abertas para '+title+'. Você entrou como anfitrião; os demais podem usar #torneioflash entrar.')
 }
 if(!t)return c.reply('Não há torneio ativo. Um admin pode criar com #torneioflash criar <nome>.')
 if(action==='entrar'){
  if(t.fase!=='inscricao')return c.reply('As inscrições já terminaram.')
  if(t.jogadores.some(x=>x.id===c.senderId))return c.reply('Você já está inscrito.')
  if(t.jogadores.length>=16)return c.reply('Limite de 16 participantes atingido.')
  t.jogadores.push({id:c.senderId,nome:c.pushname});return c.reply(c.pushname+' entrou no torneio ('+t.jogadores.length+'/16).')
 }
 if(action==='sortear'){
  if(!c.isAdmin&&!c.isDono)return c.reply('Apenas admins podem sortear confrontos.')
  if(t.fase!=='inscricao'||t.jogadores.length<2)return c.reply('Inscreva pelo menos duas pessoas antes do sorteio.')
  t.fase='partidas';proximaRodada(t,t.jogadores.map(x=>x.id))
  return c.reply('🎲 Rodada '+t.rodada+' sorteada:\n'+t.pares.map((p,i)=>(i+1)+'. '+p.a+' × '+p.b).join('\n')+(t.bye?'\nFolga: '+t.bye:''))
 }
 if(action==='resultado'){
  if(!c.isAdmin&&!c.isDono)return c.reply('Apenas admins podem registrar vencedores.')
  if(t.fase!=='partidas')return c.reply('Não há confrontos aguardando resultado.')
  const winner=String(c.args[1]||''),pair=t.pares.find(p=>!p.vencedor&&(p.a===winner||p.b===winner))
  if(!pair)return c.reply('Informe o ID exato de um participante de confronto pendente.')
  pair.vencedor=winner
  if(t.pares.every(p=>p.vencedor)){
   const winners=t.pares.map(p=>p.vencedor).concat(t.bye?[t.bye]:[])
   if(winners.length===1){t.campeao=winners[0];t.fase='finalizado';return c.reply('🏆 Torneio encerrado! Campeão: '+(t.jogadores.find(x=>x.id===t.campeao)?.nome||t.campeao))}
   proximaRodada(t,winners)
   return c.reply('Nova rodada: '+t.rodada+'.\n'+t.pares.map((p,i)=>(i+1)+'. '+p.a+' × '+p.b).join('\n')+(t.bye?'\nFolga: '+t.bye:''))
  }
  return c.reply('Resultado registrado. Ainda faltam confrontos nesta rodada.')
 }
 if(action==='encerrar'){
  if(!c.isAdmin&&!c.isDono)return c.reply('Apenas admins podem encerrar o torneio.')
  torneios.delete(key);return c.reply('Torneio encerrado.')
 }
 return c.reply('🏆 *'+t.nome+'* · fase: '+t.fase+' · inscritos: '+t.jogadores.length+'\n'+(t.fase==='inscricao'?'Use entrar para participar.':t.fase==='finalizado'?'Campeão: '+t.campeao:t.pares.map((p,i)=>(i+1)+'. '+p.a+' × '+p.b+(p.vencedor?' → '+p.vencedor:'')).join('\n'))+'\nAções: entrar, sortear, resultado <ID>, status, encerrar.')
}}

const iaentrevista={name:'iaentrevista',categoria:'utilidades',description:'Monta roteiro de entrevista e usa IA configurada quando disponível.',run:async(s,m,c)=>{
 const p=String(c.text||'').split('|').map(x=>x.trim()),role=p[0]
 if(!role)return c.reply('Use #iaentrevista cargo | nível | área. Ex.: #iaentrevista suporte técnico | júnior | atendimento.')
 const level=p[1]||'nível não informado',area=p[2]||'competências gerais'
 const prompt='Simule uma entrevista para a vaga de '+role+'. Nível: '+level+'. Área prioritária: '+area+'. Faça uma pergunta por vez e aguarde minha resposta. Avalie clareza, raciocínio, domínio técnico, exemplos concretos e comunicação. Ao final, dê feedback objetivo, pontos fortes, lacunas e um plano de melhoria. Não invente experiência em meu nome.'
 const ia=require('../../lib/ia-chat')
 if(ia.status().configurado){const resposta=await ia.responder(prompt,String(c.from)+':'+String(c.senderId));if(resposta.modo==='ia')return c.reply(resposta.texto)}
 return c.reply('🎙️ *ROTEIRO DE ENTREVISTA*\n'+prompt+'\n\n_Copie o roteiro para o assistente de IA que preferir. Se OPENAI_API_KEY estiver configurada, o bot também pode iniciar a simulação._')
}}

module.exports=[memoriapalavras,cofrinhometa,historiaemgrupo,torneioflash,iaentrevista]
module.exports._estado={memoria,historias,torneios}
