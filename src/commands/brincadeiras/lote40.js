// Lote 40 — tranche revisada: mecânicas autorais e independentes, sem matriz gerada.
const crypto=require('crypto')
const {criarStore}=require('../../lib/store')
const midia=require('../../lib/midia')
const codigos=new Map(), trilhas=new Map(), filas=new Map(), tribunais=new Map()
const cassino=criarStore('lote40-cassino',{jogadores:{}})
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const rnd=n=>crypto.randomInt(0,n)
const key=c=>String(c.from)+':'+String(c.senderId)
const wallet=id=>cassino.data.jogadores[id]||(cassino.data.jogadores[id]={fichas:100,partidas:0,ganhos:0,perdas:0,historico:[]})

const codigoquatro={name:'codigoquatro',categoria:'minijogos',description:'Quebra-código com quatro dígitos únicos e pistas de posição.',run:async(s,m,c)=>{
 const id=String(c.from),guess=String(c.args[0]||'')
 if(norm(guess)==='parar'){codigos.delete(id);return c.reply('Rodada encerrada.')}
 if(!/^\d{4}$/.test(guess)||new Set(guess).size!==4){
  const digits=[...'0123456789'];for(let i=digits.length-1;i>0;i--){const j=rnd(i+1);[digits[i],digits[j]]=[digits[j],digits[i]]}
  codigos.set(id,{secret:digits.slice(0,4).join(''),tries:0})
  return c.reply('🔐 QUEBRA-CÓDIGO\nDescubra quatro dígitos diferentes. Cada palpite informa quantos estão na posição certa e quantos aparecem em outra posição. Você tem 8 tentativas. Use #codigoquatro parar para encerrar.')
 }
 const game=codigos.get(id);if(!game)return c.reply('Não há rodada aberta. Comece com #codigoquatro.')
 const exact=[...guess].filter((d,i)=>game.secret[i]===d).length
 const present=[...guess].filter(d=>game.secret.includes(d)).length-exact
 game.tries++
 if(exact===4){codigos.delete(id);return c.reply('🏆 Código quebrado em '+game.tries+'/8 tentativas!')}
 if(game.tries>=8){codigos.delete(id);return c.reply('🔒 Tentativas esgotadas. O código era '+game.secret+'.')}
 return c.reply('🔎 '+exact+' na posição certa · '+present+' em outra posição. Tentativa '+game.tries+'/8.')
}}

const trilhaheroi={name:'trilhaheroi',categoria:'rpg',description:'Aventura narrativa ramificada com vida, itens e escolhas.',run:async(s,m,c)=>{
 const id=key(c),a=norm(c.args[0])
 if(a==='status'){const p=trilhas.get(id);return c.reply(p?'🧭 '+p.local+' · ❤️ '+p.hp+'/3 · 🪙 '+p.gold+' · 🎒 '+(p.item||'sem item'):'Sem expedição ativa. Use #trilhaheroi iniciar.')}
 if(a==='reiniciar'){trilhas.delete(id);return c.reply('Expedição encerrada. Use #trilhaheroi iniciar.')}
 if(a==='iniciar'||!trilhas.has(id)){trilhas.set(id,{hp:3,gold:0,item:'',local:'Encruzilhada',step:0});return c.reply('⚔️ TRILHA DA LUA PARTIDA\nDuas rotas: 1) ponte suspensa; 2) bosque de lanternas. Escolha #trilhaheroi 1 ou 2. Consulte #trilhaheroi status.')}
 const p=trilhas.get(id)
 if(p.step===0&&a==='1'){p.step=1;p.local='Ponte suspensa';p.hp--;return c.reply('🌉 Uma tábua cede: -1 ❤️. Você vê uma bolsa presa no corrimão. 1) pegar a bolsa; 2) atravessar com cuidado.')}
 if(p.step===0&&a==='2'){p.step=2;p.local='Bosque das lanternas';p.item='bússola de cobre';return c.reply('🌲 Uma coruja deixa uma bússola de cobre. 1) seguir as luzes; 2) procurar pegadas.')}
 if(p.step===1&&a==='1'){p.gold+=12;p.step=3;p.local='Margem leste';return c.reply('🪙 Você recolhe 12 moedas e alcança a margem leste. Trilha concluída!')}
 if(p.step===1&&a==='2'){p.step=3;p.local='Margem oeste';return c.reply('🪵 Você atravessa devagar e chega à margem oeste sem perder mais vida. Trilha concluída!')}
 if(p.step===2&&a==='1'){p.gold+=8;p.step=3;p.local='Clareira';return c.reply('✨ A bússola revela um esconderijo com 8 moedas. Trilha concluída!')}
 if(p.step===2&&a==='2'){p.hp=Math.min(3,p.hp+1);p.step=3;p.local='Ninho da coruja';return c.reply('🦉 A coruja guia você e recupera 1 ❤️. Trilha concluída!')}
 if(p.step===3)return c.reply('🏁 Trilha concluída. Veja #trilhaheroi status ou use reiniciar.')
 return c.reply('Escolha inválida nesta etapa. Consulte #trilhaheroi status.')
}}

const cofreduelo={name:'cofreduelo',categoria:'rpg',description:'Cassino recreativo de fichas separadas do RPG, com aposta e histórico.',run:async(s,m,c)=>{
 const p=wallet(String(c.senderId)),a=norm(c.args[0]),bet=Number(c.args[1]),side=norm(c.args[2])
 if(!a||a==='regras')return c.reply('🎰 COFRE-DUELO\nFichas recreativas, sem valor real e separadas das moedas do RPG. Use #cofreduelo apostar 10 par|impar ou #cofreduelo saldo. Acerto paga 2x a aposta.')
 if(a==='saldo')return c.reply('🪙 Fichas: '+p.fichas+' · partidas: '+p.partidas+' · vitórias: '+p.ganhos+' · derrotas: '+p.perdas+'\n'+(p.historico.slice(-4).reverse().join('\n')||'Sem partidas.'))
 if(a!=='apostar')return c.reply('Use apostar <5-50> par|impar ou saldo.')
 if(!Number.isInteger(bet)||bet<5||bet>50)return c.reply('Aposta deve ser de 5 a 50 fichas.')
 if(!['par','impar'].includes(side))return c.reply('Escolha par ou impar.')
 if(p.fichas<bet)return c.reply('Fichas insuficientes. Saldo: '+p.fichas)
 const n=rnd(10),win=(n%2===0)===(side==='par');p.partidas++
 if(win){p.fichas+=bet;p.ganhos++}else{p.fichas-=bet;p.perdas++}
 p.historico.push((win?'Ganhou ':'Perdeu ')+bet+' · saiu '+n);p.historico=p.historico.slice(-20);cassino.salvar()
 return c.reply((win?'🎉 Acertou! ':'🎲 Não foi desta vez. ')+'Número '+n+'. Saldo: '+p.fichas+' fichas.')
}}

const figurinhainfo={name:'figurinhainfo',categoria:'utilidades',description:'Identifica mídia respondida e indica conversor adequado sem baixar o arquivo.',run:async(s,m,c)=>{
 const a=midia.encontrar(m);if(!a)return c.reply('🖼️ Responda a uma foto, GIF ou vídeo com #figurinhainfo. Este comando não baixa nem altera o arquivo.')
 const tipo=a.tipo||'mídia',mime=(a.midia&&a.midia.mimetype)||a.mimetype||'não informado'
 const next=tipo==='video'?'#sanimado ou #figsom':tipo==='image'?'#sticker':'#midiaanalise'
 return c.reply('🖼️ ANÁLISE RÁPIDA\nTipo: '+tipo+'\nFormato: '+mime+'\nPróximo passo: '+next+'. Nenhum arquivo foi baixado ou enviado.')
}}

const animepersona={name:'animepersona',categoria:'perfil',description:'Gera avatar de anime original com elemento, talento e atributos sorteados.',run:async(s,m,c)=>{
 const pool=[['Guardião das Marés','água','proteger aliados','Tridente de coral'],['Mensageira do Eclipse','sombra','movimento veloz','Leque lunar'],['Ferreiro Celeste','metal','forjar barreiras','Martelo estelar'],['Cartógrafa dos Ventos','ar','ler correntes','Bússola viva'],['Jardineiro de Cristal','natureza','curar feridas','Sementes prismáticas'],['Cronista do Trovão','raio','interromper ataques','Pena elétrica']]
 const x=pool[rnd(pool.length)]
 return c.reply('🎴 AVATAR ORIGINAL — '+c.pushname+'\nArquétipo: '+x[0]+'\nElemento: '+x[1]+'\nTalento: '+x[2]+'\nRelíquia: '+x[3]+'\n⚔️ Poder '+(5+rnd(6))+'/10 · 🛡️ Técnica '+(5+rnd(6))+'/10 · 🔮 Foco '+(5+rnd(6))+'/10\nPersonagem autoral, sem representar personagem de anime existente.')
}}

const licencalink={name:'licencalink',categoria:'utilidades',description:'Valida estrutura HTTPS e lembra que autorização não é verificada automaticamente.',run:async(s,m,c)=>{
 const parts=String(c.text||'').trim().split(/\s+/);let u
 try{u=new URL(parts[0])}catch{return c.reply('Envie URL completa: #licencalink https://site.exemplo/arquivo tenho-direito')}
 if(u.protocol!=='https:')return c.reply('⛔ Só aceito HTTPS.')
 if(u.username||u.password||!u.hostname||u.hostname==='localhost'||/^\d{1,3}(\.\d{1,3}){3}$/.test(u.hostname)||/\.(local|internal)$/i.test(u.hostname))return c.reply('⛔ Host local, IP direto ou credenciais na URL são rejeitados.')
 if(parts[1]!=='tenho-direito')return c.reply('⚖️ Formato HTTPS válido. Para prosseguir, declare tenho-direito. Isso não comprova licença nem autorização.')
 return c.reply('✅ HTTPS aceito para análise: '+u.hostname+'. A autorização foi declarada por você, não verificada pelo bot. Respeite os termos do site e os direitos do titular.')
}}

const iajogocriativo={name:'iajogocriativo',categoria:'utilidades',description:'Cria uma proposta de minijogo original para o grupo e usa IA configurada quando disponível.',run:async(s,m,c)=>{
 const p=String(c.text||'').split('|').map(x=>x.trim()),theme=p[0]
 if(!theme)return c.reply('Use #iajogocriativo tema | participantes | tom. Ex.: #iajogocriativo mistério na ilha | 6 jogadores | engraçado')
 const prompt='Crie um minijogo original e seguro para um grupo de WhatsApp. Tema: '+theme+'. Participantes: '+(p[1]||'4 a 8 pessoas')+'. Tom: '+(p[2]||'leve e divertido')+'. Explique objetivo, regras, turnos, como vencer e uma rodada de exemplo. Não use perguntas de conhecimento com resposta única repetida; inclua escolhas e interação entre participantes.'
 const ia=require('../../lib/ia-chat')
 if(ia.status().configurado){const resposta=await ia.responder(prompt,String(c.from)+':'+String(c.senderId));if(resposta.modo==='ia')return c.reply(resposta.texto)}
 return c.reply('🎲 *JOGO CRIATIVO PARA O GRUPO*\n'+prompt+'\nCopie o roteiro para a IA que preferir. Se OPENAI_API_KEY estiver configurada, o bot também pode criar o jogo diretamente.')
}}

const turnosgrupo={name:'turnosgrupo',categoria:'grupo',groupOnly:true,description:'Fila de fala isolada por grupo, com entrada, saída, chamada e limpeza.',run:async(s,m,c)=>{
 const id=String(c.from),a=norm(c.args[0]);let q=filas.get(id);if(!q){q=[];filas.set(id,q)}
 if(a==='entrar'){if(q.some(x=>x.id===c.senderId))return c.reply('Você já está na fila.');q.push({id:c.senderId,nome:c.pushname});return c.reply(c.pushname+' entrou em '+q.length+'º lugar.')}
 if(a==='sair'){const i=q.findIndex(x=>x.id===c.senderId);if(i<0)return c.reply('Você não está na fila.');q.splice(i,1);return c.reply('Você saiu da fila.')}
 if(a==='proximo'){if(!c.isAdmin&&!c.isDono)return c.reply('Apenas admins podem chamar a próxima pessoa.');const n=q.shift();return c.reply(n?'🎙️ Próxima pessoa: '+n.nome:'Fila vazia.')}
 if(a==='limpar'){if(!c.isAdmin&&!c.isDono)return c.reply('Apenas admins podem limpar a fila.');q.length=0;return c.reply('Fila zerada.')}
 return c.reply('📋 FILA DE FALA\n'+(q.map((x,i)=>(i+1)+'. '+x.nome).join('\n')||'Ninguém na fila.')+'\nUse entrar, sair, ver. Admin: próximo, limpar.')
}}

const tribunalgrupo={name:'tribunalgrupo',categoria:'brincadeiras',groupOnly:true,description:'Julgamento fictício com votação individual e veredito por maioria.',run:async(s,m,c)=>{
 const id=String(c.from),a=norm(c.args[0]);let t=tribunais.get(id)
 if(a==='abrir'){if(!c.isAdmin&&!c.isDono)return c.reply('Apenas admins podem abrir julgamento.');const caso=c.args.slice(1).join(' ').trim();if(caso.length<8)return c.reply('Descreva o caso: #tribunalgrupo abrir quem pegou o último pedaço de pizza?');tribunais.set(id,{caso,votos:new Map()});return c.reply('⚖️ TRIBUNAL ABERTO\n'+caso+'\nVote: #tribunalgrupo votar culpado ou inocente. Um voto por pessoa.')}
 if(!t)return c.reply('Não há julgamento aberto. Admin: #tribunalgrupo abrir <caso>.')
 if(a==='votar'){const v=norm(c.args[1]);if(!['culpado','inocente'].includes(v))return c.reply('Vote culpado ou inocente.');if(t.votos.has(c.senderId))return c.reply('Seu voto já foi registrado.');t.votos.set(c.senderId,v);return c.reply('🗳️ Voto registrado.')}
 const count=()=>{const vs=[...t.votos.values()],g=vs.filter(x=>x==='culpado').length;return [g,vs.length-g]}
 if(a==='resultado'){const [g,i]=count();return c.reply('⚖️ '+t.caso+'\nCulpado: '+g+' · inocente: '+i+' · votos: '+t.votos.size)}
 if(a==='encerrar'){if(!c.isAdmin&&!c.isDono)return c.reply('Apenas admins podem encerrar.');const [g,i]=count();tribunais.delete(id);return c.reply('🔨 '+(g===i?'Empate, sem veredito.':g>i?'Maioria votou culpado.':'Maioria votou inocente.')+' ('+g+' × '+i+').')}
 return c.reply('Ações: abrir <caso>, votar culpado|inocente, resultado, encerrar.')
}}

const donodiagnostico={name:'donodiagnostico',categoria:'geral',ownerOnly:true,description:'Diagnóstico operacional sem exibir tokens, chaves ou segredos.',run:async(sock,m,c)=>{
 let ia='não configurada';try{ia=require('../../lib/ia-chat').status().configurado?'configurada':'não configurada'}catch{}
 const mem=process.memoryUsage()
 return c.reply('🛠️ DIAGNÓSTICO\nWhatsApp: '+(sock&&sock.user?'conectado':'sem sessão no contexto')+'\nIA: '+ia+'\nUptime: '+Math.floor(process.uptime()/60)+' min\nRSS: '+Math.round(mem.rss/1048576)+' MB\nNode: '+process.version+'\nNenhuma chave ou segredo é exibido.')
}}

const emojiunicode={name:'emojiunicode',categoria:'utilidades',description:'Inspeciona grafemas e pontos de código Unicode de um emoji ou sequência.',run:async(s,m,c)=>{
 const input=String(c.text||'').trim();if(!input)return c.reply('Envie um emoji: #emojiunicode 🐯')
 const chars=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('pt',{granularity:'grapheme'}).segment(input)].map(x=>x.segment):[...input]
 const rows=chars.slice(0,8).map((g,i)=>(i+1)+'. '+g+' → '+[...g].map(ch=>'U+'+ch.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')).join(' + '))
 return c.reply('🔤 INSPEÇÃO UNICODE\n'+rows.join('\n')+'\nGrafemas: '+chars.length)
}}

module.exports=[codigoquatro,trilhaheroi,cofreduelo,figurinhainfo,animepersona,licencalink,iajogocriativo,turnosgrupo,tribunalgrupo,donodiagnostico,emojiunicode]
module.exports._estado={codigos,trilhas,filas,tribunais,cassino}
