// Fase 4: 600 contratos RPG persistentes e 34 comandos funcionais.
const jogador = require('../lib/jogador')
const economia = require('../lib/rpg/economia')
const personagem = require('../lib/rpg/personagem')
const { obter, num } = require('./rpg/_comum')
const { enviarMsgs } = require('../utils/enviar')
const jogosSala = require('../lib/minijogos/jogos-sala')
const { normalizar } = require('../lib/util')
const identidade = require('../lib/identidade')
const familias = [
 {id:'cacada',prefixo:'contrato-cacada',titulo:'Caçada',stat:'monstros',base:2,fator:1,xp:35,moedas:55,emoji:'🐺',desc:'Rastreie uma criatura e proteja as rotas da região'},
 {id:'chefes',prefixo:'contrato-chefe',titulo:'Prova de chefe',stat:'chefes',base:1,fator:1,xp:110,moedas:180,emoji:'👑',desc:'Derrote um guardião e conquiste seu selo regional'},
 {id:'masmorras',prefixo:'contrato-masmorra',titulo:'Expedição',stat:'masmorras',base:1,fator:1,xp:150,moedas:240,emoji:'🏰',desc:'Conclua uma masmorra e retorne com o relatório'},
 {id:'trabalho',prefixo:'contrato-oficio',titulo:'Ofício',stat:'trabalhos',base:2,fator:1,xp:45,moedas:80,emoji:'🛠️',desc:'Complete serviços honestos para financiar a jornada'},
 {id:'riqueza',prefixo:'contrato-riqueza',titulo:'Comércio',stat:'moedasGanhas',base:250,fator:100,xp:60,moedas:95,emoji:'💰',desc:'Gere receita e reúna capital para sua próxima jornada'},
 {id:'nivel',prefixo:'contrato-jornada',titulo:'Jornada',stat:'nivel',base:2,fator:1,xp:90,moedas:130,emoji:'🧭',desc:'Alcance um novo marco de experiência e treinamento'}
]
const sufixos=['da-fronteira','do-vale','da-cripta','do-norte','das-ruinas','do-porto','da-serra','do-deserto','da-floresta','da-cidadela']
const catalogo=[]
for(const f of familias) for(let i=1;i<=100;i++){
 const nivel=1+Math.floor((i-1)/10), meta=f.base+(f.fator===100?(i-1)*25:(i-1)%10), id=f.id+'-'+String(i).padStart(3,'0')
 catalogo.push({id,name:f.prefixo+'-'+String(i).padStart(3,'0')+'-'+sufixos[(i-1)%10],familia:f,meta,nivel,xp:f.xp+nivel*12+(i%7)*5,moedas:f.moedas+nivel*18+(i%9)*7,titulo:f.titulo+' '+i,texto:f.desc})
}
function progresso(j,c,inicio){const atual=c.familia.stat==='nivel'?Number(j.nivel||1):Number(j.stats?.[c.familia.stat]||0);return c.familia.stat==='nivel'?atual:Math.max(0,atual-Number(inicio||0))}
function executarContrato(c){return async(_s,_m,ctx)=>{
 const j=await obter(ctx);if(!j)return;j.f4Contratos||={};const e=j.f4Contratos[c.id],acao=normalizar(ctx.args?.[0]||'')
 if(!e||acao==='iniciar'||acao==='comecar'){
  if(e&&!e.resgatado)return ctx.reply(c.familia.emoji+' *'+c.titulo+'*\n'+c.texto+'\nProgresso: '+Math.min(progresso(j,c,e.inicio),c.meta)+'/'+c.meta+'\nRecompensa: '+num(c.xp)+' XP e '+num(c.moedas)+' moedas. Use status ou resgatar.')
  if(e?.resgatado)return ctx.reply('Você já concluiu '+c.titulo+'. Este contrato não paga duas vezes.')
  if(j.nivel<c.nivel)return ctx.reply('Requer nível '+c.nivel+'; seu nível atual é '+j.nivel+'.')
  const inicio=c.familia.stat==='nivel'?0:Number(j.stats?.[c.familia.stat]||0);j.f4Contratos[c.id]={inicio,iniciadoEm:Date.now(),resgatado:false};jogador.salvar()
  return ctx.reply(c.familia.emoji+' *CONTRATO ACEITO — '+c.titulo+'*\n'+c.texto+'.\nObjetivo: '+c.meta+' '+c.familia.stat+'.\nRecompensa: '+num(c.xp)+' XP + '+num(c.moedas)+' moedas.\nAcompanhe com '+(ctx.prefix||'#')+c.name+' status.')
 }
 if(acao==='status'||acao==='progresso'){const p=progresso(j,c,e.inicio);return ctx.reply(c.titulo+' — '+(e.resgatado?'CONCLUÍDO':Math.min(p,c.meta)+'/'+c.meta)+'\n'+c.texto+'\n'+(e.resgatado?'Recompensa já resgatada.':p>=c.meta?'Objetivo concluído. Use resgatar.':'Faltam '+(c.meta-p)+'.'))}
 if(acao==='resgatar'||acao==='coletar'){
  if(e.resgatado)return ctx.reply('⛔ Recompensa deste contrato já foi resgatada.')
  const p=progresso(j,c,e.inicio);if(p<c.meta)return ctx.reply('Ainda não concluiu: '+Math.min(p,c.meta)+'/'+c.meta+'.')
  e.resgatado=true;e.resgatadoEm=Date.now();economia.ganharMoedas(j,c.moedas);const subiu=personagem.ganharXp(j,c.xp);jogador.salvar()
  return ctx.reply('🏆 *CONTRATO CONCLUÍDO*\n'+c.titulo+'\n+'+num(c.xp)+' XP · +'+num(c.moedas)+' moedas'+(subiu?'\n🎉 Você subiu de nível!':''))
 }
 return ctx.reply('Use: '+(ctx.prefix||'#')+c.name+' [iniciar|status|resgatar]')
}}
const comandos=catalogo.map(c=>({name:c.name,description:c.titulo+': contrato persistente com objetivo e recompensa única',categoria:'fase4-rpg',oculto:true,run:executarContrato(c)}))
const grupos=require('../lib/grupos')
grupos.CATEGORIAS['fase4-rpg']=['⚔️ Contratos RPG — Fase 4',catalogo.map(c=>c.name)]
for(const c of catalogo)grupos.CATEGORIA_DE.set(c.name,'fase4-rpg')
const mod=[['remover-membro','remove','Remover membro'],['promover-membro','promote','Promover membro'],['rebaixar-membro','demote','Rebaixar administrador'],['marcar-membros','tagall','Mencionar participantes'],['marcar-admins','tagadmins','Mencionar admins'],['link-convite','link','Consultar link de convite'],['revogar-link','revoke','Revogar link de convite'],['info-grupo','info','Consultar informações do grupo']]
for(const [name,op,desc] of mod)comandos.push({name,description:desc,categoria:'grupo',oculto:true,groupOnly:true,adminOnly:true,botAdmin:['remove','promote','demote','revoke'].includes(op),run:async(sock,_m,ctx)=>{
 const alvo=identidade.alvosDaMensagem(ctx.msg)?.[0]||ctx.args?.[0]
 if(['remove','promote','demote'].includes(op)){if(!alvo||!/^\d{5,20}(?:@s\.whatsapp\.net|@lid)?$/.test(String(alvo)))return ctx.reply('Mencione ou informe o participante.');const jid=String(alvo).includes('@')?String(alvo):alvo+'@s.whatsapp.net';try{await sock.groupParticipantsUpdate(ctx.from,[jid],op);return ctx.reply('✅ '+desc+' concluído.')}catch{return ctx.reply('❌ Operação recusada pelo WhatsApp; confira as permissões.')}}
 if(op==='tagall'||op==='tagadmins'){const meta=await sock.groupMetadata(ctx.from),membros=(meta.participants||[]).filter(p=>op==='tagall'||p.admin).map(p=>p.id);if(!membros.length)return ctx.reply('Não há participantes para mencionar.');return sock.sendMessage(ctx.from,{text:desc+' ('+membros.length+')\n'+membros.map(x=>'@'+x.split('@')[0]).join(' '),mentions:membros})}
 if(op==='link'||op==='revoke'){try{const link=await sock.groupInviteCode(ctx.from);if(op==='link')return ctx.reply('🔗 https://chat.whatsapp.com/'+link);await sock.groupRevokeInvite(ctx.from);return ctx.reply('♻️ Link de convite revogado.')}catch{return ctx.reply('❌ Não foi possível consultar ou revogar o link.')}}
 const meta=await sock.groupMetadata(ctx.from);return ctx.reply('👥 '+meta.subject+'\nParticipantes: '+(meta.participants||[]).length+'\nID: '+ctx.from)
}})
const modos=[['sala-forca','forca'],['sala-adivinha','adivinha'],['sala-ligue4','ligue4'],['sala-21','21'],['sala-batalha','batalha'],['sala-velha','velha'],['sala-memoria','memoria'],['sala-impostor','impostor']]
for(const [name,jogo] of modos)comandos.push({name,description:'Abre sala multiplayer de '+jogo+' no motor existente',categoria:'minijogos',oculto:true,run:async(sock,msg,ctx)=>{const c={...ctx,command:jogo,args:[],grupo:ctx.from,sender:ctx.senderId};await enviarMsgs(sock,ctx.from,msg,jogosSala.comando(jogo,c))}})
const midia=[['figura-rapida','sticker'],['figura-animada','sanimado'],['video-publico','video'],['buscar-musica','play'],['enviar-audio','playaudio'],['enviar-video','playvideo'],['ajuda-midia','ajudamidia'],['som-figura','figsom']]
for(const [name,destino] of midia)comandos.push({name,description:'Atalho para a função de mídia '+destino+' já implementada',categoria:'midia',oculto:true,run:async(sock,msg,ctx)=>{const original=require('./index')[destino];if(!original?.run)return ctx.reply('Função de mídia indisponível nesta instalação.');return original.run(sock,msg,{...ctx,command:destino})}})
const util=[['porcentagem','Calcula porcentagem'],['regra-de-tres','Calcula regra de três'],['celsius-fahrenheit','Celsius para Fahrenheit'],['fahrenheit-celsius','Fahrenheit para Celsius'],['km-milhas','Quilômetros para milhas'],['milhas-km','Milhas para quilômetros'],['kg-libras','Quilogramas para libras'],['libras-kg','Libras para quilogramas'],['metros-pes','Metros para pés'],['pes-metros','Pés para metros'],['texto-contar','Conta caracteres, palavras e linhas'],['texto-inverter','Inverte texto'],['texto-maiusculo','Texto em maiúsculas'],['texto-minusculo','Texto em minúsculas'],['texto-sem-acentos','Remove acentos'],['texto-limpar','Limpa espaços repetidos'],['texto-palavras','Conta frequência de palavras'],['texto-resumo','Estatísticas do texto']]
for(const [name,desc] of util)comandos.push({name,description:desc,categoria:name.startsWith('texto-')?'utilidades':'matematica',oculto:true,run:async(_s,_m,ctx)=>{
 const a=ctx.args||[],t=a.join(' '),n=a.map(Number)
 if(name==='porcentagem'){if(a.length<2||!n.every(Number.isFinite))return ctx.reply('Use: #porcentagem percentual valor');return ctx.reply(n[0]+'% de '+n[1]+' = '+(n[0]*n[1]/100).toLocaleString('pt-BR'))}
 if(name==='regra-de-tres'){if(a.length<3||!n.slice(0,3).every(Number.isFinite)||n[0]===0)return ctx.reply('Use: #regra-de-tres A B C.');return ctx.reply('X = '+(n[1]*n[2]/n[0]).toLocaleString('pt-BR'))}
 const v=Number(a[0]),f={'celsius-fahrenheit':x=>x*9/5+32,'fahrenheit-celsius':x=>(x-32)*5/9,'km-milhas':x=>x*.621371,'milhas-km':x=>x/.621371,'kg-libras':x=>x*2.2046226218,'libras-kg':x=>x/2.2046226218,'metros-pes':x=>x*3.280839895,'pes-metros':x=>x/3.280839895}
 if(f[name]){if(!Number.isFinite(v))return ctx.reply('Informe um número.');return ctx.reply(v+' → '+f[name](v).toLocaleString('pt-BR',{maximumFractionDigits:4}))}
 if(!t)return ctx.reply('Envie o texto após o comando.')
 const palavras=t.toLocaleLowerCase('pt-BR').match(/[\p{L}\p{N}]+/gu)||[]
 const resultados={'texto-contar':'Caracteres: '+t.length+'\nPalavras: '+palavras.length+'\nLinhas: '+t.split(/\r?\n/).length,'texto-inverter':[...t].reverse().join(''),'texto-maiusculo':t.toLocaleUpperCase('pt-BR'),'texto-minusculo':t.toLocaleLowerCase('pt-BR'),'texto-sem-acentos':t.normalize('NFD').replace(/[\u0300-\u036f]/g,''),'texto-limpar':t.split(/\r?\n/).map(x=>x.trim().replace(/\s+/g,' ')).filter(Boolean).join('\n'),'texto-palavras':Object.entries(palavras.reduce((o,w)=>(o[w]=(o[w]||0)+1,o),{})).sort((a,b)=>b[1]-a[1]).slice(0,20).map(x=>x[0]+': '+x[1]).join('\n'),'texto-resumo':'Caracteres: '+t.length+' · Palavras: '+palavras.length+' · Únicas: '+new Set(palavras).size}
 return ctx.reply(resultados[name].slice(0,3500))
}})
for(const c of comandos){const cat=c.categoria||'geral';if(!grupos.CATEGORIAS[cat])grupos.CATEGORIAS[cat]=['🧩 '+cat,[]];if(!grupos.CATEGORIAS[cat][1].includes(c.name))grupos.CATEGORIAS[cat][1].push(c.name);grupos.CATEGORIA_DE.set(c.name,cat)}
module.exports=comandos
module.exports.catalogo=catalogo