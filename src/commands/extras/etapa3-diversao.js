// Etapa 3 do bot-rpg-diversao v3.0.0 — port adaptado ao runtime Tiger.
// 99 comandos de diversão/interação; nomeempresa foi excluído por ser comercial.
const crypto=require('crypto')
const {criarStore}=require('../../lib/store')
const db=criarStore('extras-jogos',{segredos:{},pontos:{}})
const rand=n=>crypto.randomInt(0,n),pick=a=>a[rand(a.length)]
const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=rand(i+1);[x[i],x[j]]=[x[j],x[i]]}return x}
const clean=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/^(o|a|um|uma) /,'').trim()
const split=s=>String(s||'').split(/[|,;\n]/).map(x=>x.trim()).filter(Boolean)
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'})
const hash=s=>crypto.createHash('sha256').update(String(s)).digest().readUInt32BE(0)
const meter=(name,emoji,label)=>({name,description:'Medidor recreativo de '+label,categoria:'brincadeiras',run:(_s,_m,c)=>{const target=(c.text||c.pushname||c.senderId).slice(0,40),n=hash(name+'|'+target.toLowerCase()+'|'+today())%101;return c.reply(emoji+' *'+label+' de '+target+'*\n'+'█'.repeat(Math.round(n/10))+'░'.repeat(10-Math.round(n/10))+' '+n+'%\n_Só uma brincadeira, não é avaliação real._')}})
const fortune=(name,desc,emoji,items)=>({name,description:desc,categoria:'brincadeiras',run:(_s,_m,c)=>c.reply(emoji+' *'+desc+'*\n\n'+pick(items))})
const riddles={
charada:[['O que quanto mais se tira, maior fica?','buraco'],['O que tem dentes e não morde?','pente'],['O que sobe e nunca desce?','idade'],['O que tem pescoço e não tem cabeça?','garrafa'],['O que cai em pé e corre deitado?','chuva']],
charadacasa:[['Tem ponteiros mas não aponta o dedo.','relogio'],['Guarda o frio e acende quando abre.','geladeira'],['Quanto mais enxuga, mais molhada fica.','toalha'],['Tem quatro pés e não anda.','mesa']],
animal:[['Sou grande, cinza e tenho tromba.','elefante'],['Tenho pescoço enorme e manchas.','girafa'],['Carrego minha casa nas costas e sou lento.','tartaruga'],['Durmo de cabeça para baixo e voo à noite.','morcego'],['Sou o maior animal do planeta.','baleia azul']],
capital:[['Capital do Japão?','toquio'],['Capital da Austrália?','camberra'],['Capital do Canadá?','ottawa'],['Capital do Peru?','lima'],['Capital do Paraná?','curitiba']],
bandeira:[['🇯🇵','japao'],['🇧🇷','brasil'],['🇨🇦','canada'],['🇫🇷','franca'],['🇦🇷','argentina'],['🇵🇹','portugal']],
emojifilme:[['🦁👑','rei leao'],['🚢🧊💔','titanic'],['🐟🔍🌊','procurando nemo'],['🕷️🧑','homem aranha'],['❄️👸⛄','frozen']],
emojiditado:[['☀️🌻','girassol'],['🌧️🏹🌈','arco iris'],['🐝➕🌸','mel'],['🥶📦','geladeira']],
sequencialogica:[['2, 4, 8, 16, ?','32'],['1, 4, 9, 16, ?','25'],['1, 1, 2, 3, 5, ?','8'],['3, 6, 9, 12, ?','15'],['100, 90, 81, 73, ?','66']],
antonimo:[['Antônimo de claro?','escuro'],['Antônimo de alto?','baixo'],['Antônimo de quente?','frio'],['Antônimo de cheio?','vazio'],['Antônimo de rápido?','lento']],
coletivo:[['Coletivo de peixes?','cardume'],['Coletivo de lobos?','alcateia'],['Coletivo de abelhas?','enxame'],['Coletivo de estrelas?','constelacao'],['Coletivo de navios?','frota']]
}
const makeRiddle=name=>({name,description:'Abre um desafio de perguntas; responda com #rsp',categoria:'brincadeiras',run:(_s,_m,c)=>{let q;if(name==='contarapida'){const a=rand(56)+5,b=rand(56)+5;q=['Quanto é '+a+' + '+b+'?',String(a+b)]}else if(name==='contamult'){const a=rand(17)+3,b=rand(17)+3;q=['Quanto é '+a+' × '+b+'?',String(a*b)]}else if(name==='embaralhada'){const w=pick(['banana','computador','cachorro','janela','futebol','chocolate','bicicleta','escola']);q=['Qual palavra está ao contrário: *'+[...w].reverse().join('').toUpperCase()+'*?',w]}else if(name==='semvogal'){const w=pick(['abacaxi','sorvete','girassol','telefone','professor','montanha']);q=['Complete: *'+w.replace(/[aeiou]/g,'_').toUpperCase()+'*',w]}else q=pick(riddles[name]);db.data.segredos[c.from]=q[1];db.salvar();return c.reply('❓ '+q[0]+'\n\nResponda com *'+c.prefix+'rsp sua resposta* ou use #entregarresposta.')}})
const defs=[]
const meters=[['gostosura','😋','fofura'],['inteligencia','🧠','esperteza'],['preguica','🦥','preguiça'],['sono','😴','sono'],['fome','🍔','fome'],['carisma','✨','carisma'],['sortudo','🍀','sorte'],['drama','🎭','drama'],['fofoca','👀','curiosidade sobre fofoca'],['coragem','🦁','coragem'],['paciencia','🧘','paciência'],['romantismo','🌹','romantismo'],['humor','😂','bom humor'],['criatividade','🎨','criatividade'],['foco','🎯','foco'],['animacao','🎉','animação'],['teimosia','🐂','teimosia'],['pontualidade','⏰','pontualidade'],['vicio','📱','vício em celular'],['gamer','🎮','nível gamer'],['chef','👨‍🍳','talento na cozinha'],['cantor','🎤','talento pra cantar'],['dancarino','💃','talento na dança'],['atleta','🏅','espírito atleta'],['detetive2','🕵️','faro de detetive']]
for(const x of meters)defs.push(meter(...x))
const fortunes=[
['biscoito','Biscoito da sorte','🥠',['Uma boa notícia está a caminho.','Sua paciência vai valer a pena.','Um velho amigo vai lembrar de você.','Ria mais: faz bem e é de graça.']],
['conselho','Um conselho rápido','💡',['Beba água.','Durma antes de decidir algo grande.','Anote a ideia agora.','Agradeça alguém hoje.']],
['desculpa','Gerador de desculpas engraçadas','🙈',['O despertador pediu folga.','Meu gato sentou no celular.','A internet ficou tímida.','Achei que hoje era ontem.']],
['apelido','Sorteia um apelido divertido','🏷️',['Capitão Soneca','Mestre do Pastel','Faísca','Doutor Meme','Jacaré Zen','Pipoca Turbo']],
['superpoder','Qual seu superpoder hoje?','🦸',['Achar vaga na primeira tentativa','Nunca perder o carregador','Dobrar lençol de elástico','Entender letra de médico']],
['animalsecreto','Seu animal do dia','🐾',['Capivara tranquila 🦫','Gato mandão 🐈','Golden animado 🐕','Coruja noturna 🦉','Polvo multitarefa 🐙']],
['comida','O que comer agora?','🍽️',['Arroz, feijão, ovo e salada','Macarrão ao alho e óleo','Tapioca recheada','Omelete de legumes','Cuscuz com queijo']],
['filme','Sugere um gênero de filme','🎬',['Comédia dos anos 90','Suspense com reviravolta','Animação','Documentário de natureza','Ficção científica']],
['atividade2','Ideia contra o tédio','🕹️',['Desenhar de olhos fechados','Caminhar 15 minutos','Ligar para alguém querido','Ler 10 páginas','Cozinhar algo novo']],
['cantada','Cantada leve e boba','😏',['Você é Wi-Fi? Senti uma conexão.','Você é café? Porque tirou meu sono.','Você não é Google, mas tem tudo que procuro.']],
['trocadilho','Um trocadilho','🥁',['O que o zero disse ao oito? Belo cinto!','Qual o rei dos queijos? O reiqueijão.','Essa folha é sua ou é impressão minha?']],
['motivo','Um motivo pra sorrir','😊',['Você já venceu dias difíceis antes.','Aprender devagar ainda é aprender.','Um cachorro acabou de ver o dono e está feliz.']],
['tema','Tema para conversar no grupo','🗣️',['Praia ou campo?','Qual desenho marcou sua infância?','Que música não sai da sua cabeça?','Qual comida você comeria todo dia?']],
['mimica','Sorteia algo para mímica','🤐',['Astronauta','Galinha','Escovar os dentes','Tocar violino','Andar na lua','Mágico']],
['desenhar','Sorteia algo para desenhar','✏️',['Elefante de patins','Casa na árvore','Robô chef','Peixe de chapéu','Dragão tomando café']],
['personagemrpg','Cria ideia de personagem','🧝',['Anã ferreira que tem medo de fogo','Elfo arqueiro que usa óculos','Orc poeta','Mago que esquece os feitiços','Bardo desafinado e confiante']]
]
for(const x of fortunes)defs.push(fortune(...x))
for(const n of Object.keys(riddles))defs.push(makeRiddle(n))
for(const n of ['contarapida','contamult','embaralhada','semvogal'])defs.push(makeRiddle(n))
defs.push({name:'rsp',description:'Responde à charada aberta no chat',categoria:'brincadeiras',run:(_s,_m,c)=>{const answer=db.data.segredos[c.from];if(!answer)return c.reply('Não há pergunta aberta. Use #charada.');if(clean(c.text)!==clean(answer))return c.reply('❌ Ainda não. Tente de novo!');delete db.data.segredos[c.from];const k=c.from+'|'+c.senderId;db.data.pontos[k]={nome:c.pushname,n:(db.data.pontos[k]?.n||0)+1};db.salvar();return c.reply('✅ Acertou, '+c.pushname+'! Total: '+db.data.pontos[k].n+' ponto(s).')}})
defs.push({name:'entregarresposta',description:'Revela a resposta da charada atual',categoria:'brincadeiras',run:(_s,_m,c)=>{const a=db.data.segredos[c.from];if(!a)return c.reply('Não há pergunta aberta.');delete db.data.segredos[c.from];db.salvar();return c.reply('A resposta era: *'+a+'*')}})
defs.push({name:'placarcharada',description:'Placar das charadas neste chat',categoria:'brincadeiras',run:(_s,_m,c)=>{const l=Object.entries(db.data.pontos).filter(([k])=>k.startsWith(c.from+'|')).sort((a,b)=>b[1].n-a[1].n).slice(0,10);return c.reply(l.map(([,v],i)=>(i+1)+'. '+v.nome+' — '+v.n).join('\n')||'Ninguém pontuou ainda.')}})
const game=(name,description,fn,usage='')=>({name,description,categoria:'minijogos',run:(_s,_m,c)=>{if(usage&&!c.text)return c.reply('Use: '+c.prefix+name+' '+usage);try{return c.reply(fn(c.text||'',c))}catch(e){return c.reply('❌ '+e.message)}}})
const list=(s,min=1)=>{const a=split(s);if(a.length<min)throw Error('Informe pelo menos '+min+' opções separadas por vírgula.');return a}
const int=(s,min,max)=>{const n=Number(s);if(!Number.isInteger(n)||n<min||n>max)throw Error('Informe um inteiro de '+min+' a '+max+'.');return n}
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
const deck=()=>['A','2','3','4','5','6','7','8','9','10','J','Q','K'].flatMap(v=>['♠️','♥️','♦️','♣️'].map(n=>v+n))
const games=[
game('escolher','Escolhe uma das opções informadas',s=>'👉 Escolho: *'+pick(list(s,2))+'*','pizza, lanche, sushi'),
game('ordemsorteio','Sorteia a ordem dos nomes',s=>shuffle(list(s,2)).map((x,i)=>(i+1)+'º '+x).join('\n'),'Ana, Bia, Caio'),
game('times','Divide nomes em dois times',s=>{const a=shuffle(list(s,2));return '🔵 '+a.filter((_,i)=>i%2===0).join(', ')+'\n🔴 '+a.filter((_,i)=>i%2).join(', ')},'Ana, Bia, Caio, Duda'),
game('grupos3','Divide nomes em três equipes',s=>{const a=shuffle(list(s,3));return [0,1,2].map(g=>'Equipe '+(g+1)+': '+a.filter((_,i)=>i%3===g).join(', ')).join('\n')},'Ana, Bia, Caio, Duda, Edu, Fê'),
game('duplas','Forma duplas aleatórias',s=>{const a=shuffle(list(s,2)),o=[];while(a.length)o.push(a.splice(0,2).join(' + '));return o.join('\n')},'Ana, Bia, Caio, Duda'),
game('amigosecreto','Sorteia uma corrente de amigo secreto',s=>{const a=shuffle(list(s,3));return a.map((x,i)=>x+' → '+a[(i+1)%a.length]).join('\n')+'\n_Resultado visível no chat._'},'Ana, Bia, Caio'),
game('ganhadores','Sorteia N vencedores de uma lista',s=>{const m=s.match(/^(\d+)\s+(.+)$/);if(!m)throw Error('Use N nomes.');const a=list(m[2]);return shuffle(a).slice(0,int(m[1],1,a.length)).map(x=>'🏆 '+x).join('\n')},'2 Ana, Bia, Caio'),
game('palito','Sorteia quem perde no palitinho',s=>'🥢 Palito menor: *'+pick(list(s,2))+'*','Ana, Bia, Caio'),
game('numero','Sorteia um número entre mínimo e máximo',s=>{const [a,b]=s.split(/\s+/).map(Number);if(!Number.isInteger(a)||!Number.isInteger(b)||b<a||b-a>1e9)throw Error('Informe mínimo e máximo válidos.');return '🎲 '+(a+rand(b-a+1))},'1 100'),
game('megasena','Gera seis números aleatórios (sem aposta)',()=> '🍀 '+shuffle(range(1,60)).slice(0,6).sort((a,b)=>a-b).join(' - ')),
game('quina','Gera cinco números aleatórios (sem aposta)',()=> '🍀 '+shuffle(range(1,80)).slice(0,5).sort((a,b)=>a-b).join(' - ')),
game('lotofacil','Gera quinze números aleatórios (sem aposta)',()=> '🍀 '+shuffle(range(1,25)).slice(0,15).sort((a,b)=>a-b).join(' - ')),
game('cacaniquel','Caça-níquel recreativo sem aposta',()=>{const a=Array.from({length:3},()=>pick(['🍒','🍋','🍇','🍉','⭐','💎']));return '🎰 '+a.join(' | ')+'\n'+(new Set(a).size===1?'JACKPOT! 🎉':new Set(a).size===2?'Quase!':'Tente outra rodada.')}),
game('carta','Tira uma carta do baralho',()=> '🃏 '+pick(deck())),
game('mao','Recebe cinco cartas aleatórias',()=> '🃏 '+shuffle(deck()).slice(0,5).join('  ')),
game('guerracartas','Compara uma carta sua com a do bot',()=>{const v=['2','3','4','5','6','7','8','9','10','J','Q','K','A'],a=rand(13),b=rand(13);return 'Você: '+v[a]+' × Bot: '+v[b]+'\n'+(a>b?'🏆 Você venceu!':a<b?'🤖 O bot venceu!':'🤝 Empate!')}),
game('parouimpar','Joga par ou ímpar contra o bot',s=>{const [e,n]=s.toLowerCase().split(/\s+/);if(!['par','impar','ímpar'].includes(e))throw Error('Escolha par ou impar e um número de 0 a 10.');const a=int(n,0,10),b=rand(11),p=(a+b)%2===0;return 'Você '+a+' + bot '+b+' = '+(a+b)+' ('+(p?'par':'ímpar')+')\n'+((e==='par')===p?'🏆 Você ganhou!':'🤖 Eu ganhei!')},'par 3'),
game('maiormenor','Adivinha se o número será maior ou menor que 50',s=>{if(!['maior','menor'].includes(s.toLowerCase()))throw Error('Digite maior ou menor.');const n=rand(100)+1;return 'Saiu '+n+'. '+(n===50?'Empate.':((s==='maior')===(n>50)?'✅ Acertou!':'❌ Errou!'))},'maior'),
game('chuteaogol','Cobre um pênalti',s=>{const d=['esquerda','meio','direita'];if(!d.includes(s.toLowerCase()))throw Error('Escolha esquerda, meio ou direita.');const g=pick(d);return '🧤 O goleiro foi para: '+g+'\n'+(g===s.toLowerCase()?'❌ DEFENDEU!':'⚽ GOOOL!')},'meio'),
game('pescar','Pesca um resultado aleatório',()=> '🎣 Você pescou: '+pick(['um lambari 🐟','um tucunaré gigante 🐠','uma bota velha 👢','um polvo 🐙','nada 🌊','um tesouro 💰','um peixe-palhaço 🐠','um caranguejo 🦀'])),
game('mina','Escolhe uma casa de campo minado 3×3',s=>{const e=int(s,1,9),b=shuffle(range(1,9)).slice(0,2),g=range(1,9).map(n=>b.includes(n)?'💣':'🟩');return g.slice(0,3).join('')+'\n'+g.slice(3,6).join('')+'\n'+g.slice(6).join('')+'\n'+(b.includes(e)?'💥 BUM!':'✅ Escapou!')},'5'),
game('porta','Escolhe uma de três portas',s=>{const e=int(s,1,3),p=rand(3)+1;return e===p?'🚪 Porta '+e+': 🎁 Prêmio!':'🚪 Porta '+e+': 🐐 Um bode. O prêmio estava na '+p+'.'},'2'),
game('corridacavalo','Aposta em um cavalo numa corrida simulada',s=>{const e=int(s,1,4),p=range(1,4).map(()=>rand(10)+3),v=p.indexOf(Math.max(...p))+1;return p.map((n,i)=>(i+1)+' '+'·'.repeat(n)+'🐎').join('\n')+'\n'+(v===e?'🏆 Seu cavalo venceu!':'Venceu o '+v+'.')},'2'),
game('simnao','Responde sim ou não aleatoriamente',()=>pick(['✅ Sim','❌ Não'])),
game('quando','Sorteia quando algo pode acontecer',()=> '⏳ '+pick(['Hoje mesmo','Semana que vem','Em 3 meses','Ano que vem','Quando menos esperar','Daqui a uns 2 anos'])),
{name:'quem',description:'Sorteia um participante do grupo',categoria:'brincadeiras',groupOnly:true,run:(_s,_m,c)=>{const p=(c.participants||[]).filter(x=>x.id);if(!p.length)return c.reply('Não consegui consultar os participantes.');const x=pick(p);return c.reply('👉 @'+String(x.id).split('@')[0]+' '+(c.text||'foi sorteado!'))}},
game('elogioaleatorio','Gera um elogio para nome ou texto',s=>'💐 '+s.slice(0,40)+', '+pick(['você ilumina o grupo!','seu astral é ótimo!','que pessoa incrível!','você manda muito bem!']),'Ana'),
game('historinha','Cria uma mini-história com o nome informado',s=>'📖 '+s.slice(0,30)+' '+pick(['achou um mapa','ganhou um dragão','abriu uma padaria','entrou num portal'])+' '+pick(['numa terça chuvosa','no quintal da avó','no meio do mercado','à meia-noite'])+' e '+pick(['virou lenda','riu por uma hora','fez novos amigos','voltou para o jantar'])+'.','Lia'),
game('nomebanda','Cria um nome divertido de banda',()=> '🎸 '+pick(['Os','As'])+' '+pick(['Capivaras','Pastéis','Meteoros','Cactos','Sombras','Jujubas'])+' '+pick(['Elétricas','do Sul','Lunares','Sem Freio','Tropicais'])),
game('senhapalavras','Gera senha mnemônica recreativa (não use como senha real)',()=> '🔐 '+Array.from({length:3},()=>pick(['lua','pato','cafe','rio','pedra','vento','mel','trem','folha','sol','gelo','mapa','sino','uva'])).join('-')+'-'+(1000+rand(9000))+'\n_Não use como senha de contas reais._'),
game('pin','Gera PIN numérico aleatório de 4 a 12 dígitos',s=>Array.from({length:int(s,4,12)},()=>rand(10)).join(''),'6'),
game('corhex','Gera uma cor hexadecimal e RGB',()=>{const h=rand(0x1000000).toString(16).padStart(6,'0').toUpperCase();return '🎨 #'+h+'\nRGB('+parseInt(h.slice(0,2),16)+', '+parseInt(h.slice(2,4),16)+', '+parseInt(h.slice(4),16)+')'}),
game('moedas3','Lança de 1 a 20 moedas',s=>{const a=Array.from({length:int(s,1,20)},()=>pick(['Cara','Coroa']));return a.join(', ')+'\nCaras: '+a.filter(x=>x==='Cara').length},'5'),
game('roletarussa2','Roleta do mico para escolher uma prenda leve',s=>'🎯 A roleta parou em *'+pick(list(s,2))+'*.\nPrenda: '+pick(['mande um áudio cantando','conte uma piada','elogie alguém do grupo','fale 3 frutas em 5 segundos'])+'.','Ana, Bia, Caio'),
game('compatibilidade','Calcula compatibilidade recreativa de dois nomes',s=>{const [a,b]=list(s.replace(/ e /i,','),2),p=hash([a,b].map(x=>x.toLowerCase()).sort().join('+'))%101;return '🤝 '+a+' + '+b+'\n'+'█'.repeat(Math.round(p/10))+'░'.repeat(10-Math.round(p/10))+' '+p+'%'},'Ana, Leo'),
game('numerosorte','Mostra seu número da sorte do dia',(_s,c)=>'🍀 Número da sorte de hoje: *'+(hash('n'+c.senderId+today())%100+1)+'*'),
game('cordodia','Mostra sua cor recreativa do dia',(_s,c)=>'🎨 Cor do seu dia: '+['🔴 vermelho','🟠 laranja','🟡 amarelo','🟢 verde','🔵 azul','🟣 roxo','⚫ preto','⚪ branco'][hash('c'+c.senderId+today())%8]),
game('horoscopo','Horóscopo recreativo por signo',s=>{const signs='aries touro gemeos cancer leao virgem libra escorpiao sagitario capricornio aquario peixes'.split(' '),k=clean(s);if(!signs.includes(k))throw Error('Informe um signo válido.');return '🔮 *'+s+'*: '+['Dia bom para conversar.','Evite pressa nas decisões.','Surpresa positiva à vista.','Cuide do descanso.','Ótimo dia para começar algo.','Alguém precisa de você.'][hash(k+today())%6]+'\n_Só diversão._'},'leão'),
game('memoriaemoji','Desafio de memória com sequência de emojis',()=> '🧠 Decore em 10 segundos:\n'+Array.from({length:6},()=>pick(['🐶','🐱','🦊','🐸','🐵','🐼','🦁','🐷'])).join(' ')),
game('digitacao','Desafio de digitação rápida',()=> '⌨️ Quem digitar primeiro:\n*'+pick(['o sapo saltou a sacada','três pratos de trigo','a aranha arranha a rã','bagre branco, branco bagre'])+'*'),
game('categorias','Adedonha: letra e temas',()=> '📝 Letra: *'+pick([...'ABCDEFGIJLMNOPRSTV'])+'*\nNome, animal, cidade, comida, objeto e cor. Valendo!')
]
for(const c of games)defs.push(c)
module.exports=defs
