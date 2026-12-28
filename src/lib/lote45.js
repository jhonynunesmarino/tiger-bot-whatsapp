// Lote 45 — experiências originais de fandom, com estado separado por grupo.
const { criarStore } = require('./store')
const db = criarStore('lote45-anime', { quiz:{}, cosplay:{}, cenas:{}, elementos:{}, colecoes:{}, cooldowns:{} })
const bancos = [
 {nome:'A cidade que desaparece ao amanhecer',resposta:'your name',pistas:['Duas pessoas trocam de corpo em dias alternados.','Uma cidade montanhosa guarda um segredo ligado a um cometa.','O longa acompanha Taki e Mitsuha.']},
 {nome:'A jornada do alquimista de aço',resposta:'fullmetal alchemist',pistas:['Dois irmãos pagam um preço terrível por uma tentativa proibida.','A busca envolve a Pedra Filosofal.','Edward e Alphonse Elric são os irmãos.']},
 {nome:'O caderno que transforma nomes em destino',resposta:'death note',pistas:['Um estudante encontra um objeto sobrenatural.','Um detetive conhecido como L tenta descobrir sua identidade.','O caderno pertence a um shinigami chamado Ryuk.']},
 {nome:'A muralha contra gigantes',resposta:'attack on titan',pistas:['A humanidade vive protegida por muralhas.','Eren, Mikasa e Armin cresceram no distrito de Shiganshina.','Os inimigos são titãs.']},
 {nome:'A tripulação em busca do maior tesouro',resposta:'one piece',pistas:['Um jovem de corpo elástico reúne companheiros.','A jornada cruza a Grand Line.','Monkey D. Luffy procura o tesouro deixado por Gol D. Roger.']},
 {nome:'O caçador que quer encontrar o pai',resposta:'hunter x hunter',pistas:['Um garoto parte para se tornar Hunter.','Ele faz amizade com Killua, Kurapika e Leorio.','O protagonista se chama Gon Freecss.']},
 {nome:'A escola de heróis em treinamento',resposta:'my hero academia',pistas:['Quase todos nascem com habilidades especiais.','A U.A. treina jovens para proteger a sociedade.','Izuku Midoriya herda o One For All.']},
 {nome:'A família de espiões improvável',resposta:'spy x family',pistas:['Uma missão exige montar uma família falsa.','A criança consegue ler pensamentos.','Loid, Yor e Anya formam a família Forger.']},
 {nome:'O esporte das cortadas impossíveis',resposta:'haikyuu',pistas:['Um estudante baixo sonha em jogar vôlei.','Ele forma dupla improvável com um levantador genial.','Shoyo Hinata joga no Karasuno.']},
 {nome:'A guilda de magos barulhenta',resposta:'fairy tail',pistas:['Magos trabalham em uma guilda.','Natsu viaja com Lucy e Happy.','A guilda dá nome à obra.']},
 {nome:'O garoto criado por demônios',resposta:'demon slayer',pistas:['Uma tragédia familiar muda a vida do protagonista.','Ele entra para uma organização de espadachins.','Tanjiro Kamado procura uma cura para Nezuko.']},
 {nome:'A batalha de cozinheiros da academia',resposta:'food wars',pistas:['Estudantes disputam duelos culinários.','O protagonista trabalha no restaurante da família.','Souma Yukihira estuda na Totsuki.']}
]
const elementos=['fogo','agua','vento','terra','raio','gelo']
const cartas=[
 {nome:'Guardião da Aurora',tipo:'luz',poder:8},{nome:'Raposa Nebulosa',tipo:'vento',poder:7},
 {nome:'Ferreiro Vulcânico',tipo:'fogo',poder:9},{nome:'Oráculo das Marés',tipo:'agua',poder:8},
 {nome:'Sentinela de Cristal',tipo:'gelo',poder:7},{nome:'Monge do Trovão',tipo:'raio',poder:9},
 {nome:'Druida das Raízes',tipo:'terra',poder:8},{nome:'Mensageira Lunar',tipo:'luz',poder:7},
 {nome:'Corvo das Cinzas',tipo:'fogo',poder:6},{nome:'Ninfa do Vendaval',tipo:'vento',poder:8},
 {nome:'Cavaleiro Abissal',tipo:'agua',poder:9},{nome:'Golem Musgoso',tipo:'terra',poder:7}
]
const agora=()=>Date.now(), grupo=c=>c.from, autor=c=>String(c.senderId||'').split('@')[0]
const texto=c=>String(c.text||'').trim(), arg=c=>Array.isArray(c.args)?c.args.join(' ').trim():String(c.args||'').trim()
const chave=(c)=>grupo(c), normal=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()
const resposta=(c,s)=>c.reply(s), erro=s=>'⚠️ '+s
function limite(c,n){const k=chave(c)+':'+autor(c)+':'+n,ate=db.data.cooldowns[k]||0;if(ate>agora())return Math.ceil((ate-agora())/1000);db.data.cooldowns[k]=agora()+4500;db.salvar();return 0}
function ranking(obj){return Object.entries(obj||{}).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))}
function animeQuiz(s,m,c){
 const g=chave(c);if(db.data.quiz[g]?.estado==='aberto')return resposta(c,erro('Já existe um quiz anime em andamento. Use #animepista ou #animechute.'))
 const rodada=Math.floor(Math.random()*bancos.length);db.data.quiz[g]={rodada,pista:0,estado:'aberto',pontos:{},tentativas:[],dono:autor(c),inicio:agora()};db.salvar()
 return resposta(c,'🌸 *QUIZ DE ANIME ABERTO!*\n'+bancos[rodada].pistas[0]+'\nUse #animechute <obra>. Cada pessoa tem até duas tentativas; #animepista libera uma nova pista.')
}
function animePista(s,m,c){
 const x=db.data.quiz[chave(c)];if(!x||x.estado!=='aberto')return resposta(c,erro('Não há quiz anime aberto.'))
 if(x.pista>=bancos[x.rodada].pistas.length-1)return resposta(c,'🔎 Você já recebeu todas as pistas. Tente #animechute <obra>.')
 x.pista++;db.salvar();return resposta(c,'🔎 *PISTA '+(x.pista+1)+'* '+bancos[x.rodada].pistas[x.pista])
}
function animeChute(s,m,c){
 const x=db.data.quiz[chave(c)];if(!x||x.estado!=='aberto')return resposta(c,erro('Abra uma rodada com #animequiz primeiro.'))
 const palpite=normal(arg(c)||texto(c));if(palpite.length<3)return resposta(c,'✍️ Envie o nome da obra depois do comando.')
 const id=autor(c);if(x.tentativas.filter(t=>t.id===id).length>=2)return resposta(c,erro('Suas duas tentativas já foram usadas nesta rodada.'))
 x.tentativas.push({id,palpite});if(palpite===normal(bancos[x.rodada].resposta)||palpite===normal(bancos[x.rodada].nome)){x.estado='encerrado';x.vencedor=id;x.pontos[id]=(x.pontos[id]||0)+5;db.salvar();return resposta(c,'🏆 Acertou! A obra era *'+bancos[x.rodada].resposta+'*. Você ganhou 5 pontos de fã!')}
 db.salvar();return resposta(c,'🙈 Ainda não! Você tem '+(2-x.tentativas.filter(t=>t.id===id).length)+' tentativa(s).')
}
function animeProxima(s,m,c){
 const x=db.data.quiz[chave(c)];if(!x||x.estado!=='encerrado')return resposta(c,erro('Encerre a rodada atual acertando ou use #animeplacar para revelar.'))
 x.rodada=(x.rodada+1)%bancos.length;x.pista=0;x.estado='aberto';x.tentativas=[];x.vencedor=null;db.salvar();return resposta(c,'🎬 Próxima obra! '+bancos[x.rodada].pistas[0]+'\nUse #animechute <obra>.')
}
function animePlacar(s,m,c){
 const x=db.data.quiz[chave(c)];if(!x)return resposta(c,'📊 Nenhuma rodada foi registrada neste grupo.')
 const top=ranking(x.pontos).map(([id,p],i)=>(i+1)+'. @'+id+' — '+p+' pontos').join('\n')||'Ainda sem pontuação.'
 const revelacao=x.estado==='aberto'?'A resposta era *'+bancos[x.rodada].resposta+'*.':'Rodada encerrada.'
 x.estado='encerrado';db.salvar();return resposta(c,'📊 *PLACAR DO QUIZ ANIME*\n'+top+'\n'+revelacao)
}
function cosplayCriar(s,m,c){
 const g=chave(c),tema=arg(c)||'personagem de aventura';if(tema.length>70)return resposta(c,erro('O tema deve ter até 70 caracteres.'))
 if(db.data.cosplay[g]?.estado==='aberto')return resposta(c,erro('Já existe desfile aberto. Termine com #cosplayresultado.'))
 db.data.cosplay[g]={tema,estado:'aberto',looks:{},votos:{},dono:autor(c),inicio:agora()};db.salvar();return resposta(c,'👘 *DESFILE COSPLAY ABERTO!*\nTema: '+tema+'\nUse #cosplaymontar <personagem | roupa | acessório | paleta> para inscrever seu visual.')
}
function cosplayMontar(s,m,c){
 const x=db.data.cosplay[chave(c)];if(!x||x.estado!=='aberto')return resposta(c,erro('Não há desfile aberto.'))
 const p=arg(c).split('|').map(v=>v.trim());if(p.length!==4||p.some(v=>v.length<2||v.length>55))return resposta(c,'✍️ Formato: #cosplaymontar personagem | roupa | acessório | paleta')
 const id=autor(c);if(x.looks[id])return resposta(c,erro('Você já inscreveu um visual. Edite sua ideia antes de votar; cada fã tem uma inscrição.'))
 x.looks[id]={personagem:p[0],roupa:p[1],acessorio:p[2],paleta:p[3]};db.salvar();return resposta(c,'✨ Visual inscrito! '+p[0]+' — '+p[1]+'; acessório: '+p[2]+'; cores: '+p[3]+'.')
}
function cosplayDetalhe(s,m,c){
 const x=db.data.cosplay[chave(c)];if(!x)return resposta(c,'👘 Nenhum desfile foi criado neste grupo.')
 const lista=Object.entries(x.looks).map(([id,l],i)=>(i+1)+'. @'+id+' — '+l.personagem+' / '+l.roupa+' / '+l.acessorio+' / '+l.paleta).join('\n')||'Ainda não há inscrições.'
 return resposta(c,'👘 *DESFILE: '+x.tema+'*\n'+lista+'\nInscrições: '+Object.keys(x.looks).length)
}
function cosplayVotar(s,m,c){
 const x=db.data.cosplay[chave(c)];if(!x||x.estado!=='aberto')return resposta(c,erro('Não há votação de cosplay aberta.'))
 const id=autor(c),alvo=Object.keys(x.looks)[Number(arg(c))-1];if(!alvo)return resposta(c,'🗳️ Informe o número de um visual listado em #cosplaydetalhe.')
 if(id===alvo)return resposta(c,erro('Seu voto precisa valorizar outro cosplay.'))
 if(x.votos[id])return resposta(c,erro('Você já votou neste desfile.'))
 x.votos[id]=alvo;db.salvar();return resposta(c,'🗳️ Voto secreto registrado! O resultado aparece no encerramento.')
}
function cosplayResultado(s,m,c){
 const x=db.data.cosplay[chave(c)];if(!x)return resposta(c,erro('Não há desfile para apurar.'))
 const placar={};for(const id of Object.values(x.votos))placar[id]=(placar[id]||0)+1
 const ordem=Object.keys(x.looks).sort((a,b)=>(placar[b]||0)-(placar[a]||0));x.estado='encerrado';db.salvar()
 return resposta(c,'🏆 *RESULTADO DO COSPLAY — '+x.tema+'*\n'+(ordem.map((id,i)=>(i+1)+'. @'+id+' — '+(placar[id]||0)+' voto(s): '+x.looks[id].personagem).join('\n')||'Ninguém se inscreveu.')+'\nVotos computados: '+Object.keys(x.votos).length)
}
function cenaRoteiro(s,m,c){
 const g=chave(c),premissa=arg(c)||'A equipe encontra uma cidade suspensa entre nuvens';if(premissa.length>110)return resposta(c,erro('A premissa deve ter até 110 caracteres.'))
 db.data.cenas[g]={premissa,estado:'decisao',capitulo:1,decisoes:[],votos:{},papeis:{},dono:autor(c),historico:[]};db.salvar()
 return resposta(c,'📖 *ROTEIRO COLETIVO ANIME — CAPÍTULO 1*\n'+premissa+'\nA equipe encontra duas rotas: A) investigar a torre silenciosa; B) seguir as lanternas azuis.\nUse #cenadecisao A ou B para registrar sua escolha.')
}
function cenaPersonagem(s,m,c){
 const x=db.data.cenas[chave(c)];if(!x||x.estado==='encerrada')return resposta(c,erro('Abra uma aventura com #cenaroteiro primeiro.'))
 x.papeis ||= {}
 const papel=normal(arg(c));const validos=['explorador','diplomata','guardiao','inventor'];if(!validos.includes(papel))return resposta(c,'🎭 Escolha seu papel: explorador, diplomata, guardiao ou inventor.')
 const id=autor(c);if(x.papeis[id])return resposta(c,erro('Você já escolheu seu papel nesta aventura.'))
 if(Object.values(x.papeis).includes(papel))return resposta(c,erro('Esse papel já foi escolhido por outra pessoa.'))
 x.papeis[id]=papel;db.salvar();return resposta(c,'🎭 Você será '+papel+' nesta história. Cada papel é único e ajuda a compor o desfecho coletivo.')
}
function cenaDecisao(s,m,c){
 const x=db.data.cenas[chave(c)];if(!x||x.estado!=='decisao')return resposta(c,erro('Não há escolha aberta.'))
 const v=normal(arg(c));if(!['a','b'].includes(v))return resposta(c,'Escolha A ou B.')
 const id=autor(c);if(x.votos[id])return resposta(c,erro('Você já escolheu neste capítulo.'))
 x.votos[id]=v;db.salvar();return resposta(c,'🗳️ Escolha '+v.toUpperCase()+' anotada. '+Object.keys(x.votos).length+' participante(s) decidiram.')
}
function cenaVotar(s,m,c){
 const x=db.data.cenas[chave(c)];if(!x||x.estado!=='decisao')return resposta(c,erro('Não há votação de capítulo aberta.'))
 const v=normal(arg(c));if(!['a','b'].includes(v))return resposta(c,'Vote em A ou B.')
 const id=autor(c);if(x.votos[id])return resposta(c,erro('Seu voto já foi registrado.'))
 x.votos[id]=v;db.salvar();return resposta(c,'🌟 Voto registrado sem revelar a parcial.')
}
function cenaCapitulo(s,m,c){
 const x=db.data.cenas[chave(c)];if(!x)return resposta(c,erro('Nenhum capítulo aguarda apuração.'))
 if(x.estado==='pausa'){x.estado='decisao';db.salvar();return resposta(c,'📖 *CAPÍTULO '+x.capitulo+'*\\nA equipe precisa decidir como reagir ao encontro.\\nA) negociar e descobrir a intenção; B) preparar uma estratégia de fuga.\\nUse #cenavotar A ou B.')}
 if(x.estado!=='decisao')return resposta(c,erro('Nenhum capítulo aguarda apuração.'))
 const a=Object.values(x.votos).filter(v=>v==='a').length,b=Object.values(x.votos).filter(v=>v==='b').length,escolha=a===b?'a':a>b?'a':'b'
 const textoCap=escolha==='a'?'A torre revela um mapa vivo e uma guardiã desafia o grupo a provar sua coragem.':'As lanternas conduzem a um jardim noturno; uma criatura ferida oferece uma aliança.'
 x.historico.push({capitulo:x.capitulo,escolha,a,b,texto:textoCap});x.capitulo++;x.estado='pausa';x.votos={};db.salvar()
 return resposta(c,'🎞️ *CAPÍTULO '+(x.capitulo-1)+' CONCLUÍDO*\nEscolha coletiva: '+escolha.toUpperCase()+' ('+a+' × '+b+').\n'+textoCap+'\nUse #cenacapitulo para abrir a próxima escolha ou #cenaencerrar para fechar a história.')
}
function cenaCapituloAbrir(s,m,c){
 const x=db.data.cenas[chave(c)];if(!x||x.estado!=='pausa')return resposta(c,erro('Apure o capítulo anterior antes de avançar.'))
 x.estado='decisao';db.salvar();return resposta(c,'📖 *CAPÍTULO '+x.capitulo+'*\nA equipe precisa decidir como reagir ao encontro.\nA) negociar e descobrir a intenção; B) preparar uma estratégia de fuga.\nUse #cenadecisao A ou B.')
}
function cenaEncerrar(s,m,c){
 const x=db.data.cenas[chave(c)];if(!x)return resposta(c,erro('Não há história para encerrar.'))
 x.estado='encerrada';db.salvar();return resposta(c,'📚 *FIM DA AVENTURA COLETIVA*\n'+x.premissa+'\n'+x.historico.map(h=>'Capítulo '+h.capitulo+': '+h.texto).join('\n')+'\nA história do grupo foi arquivada.')
}
function elementoSelecionar(s,m,c){
 const v=normal(arg(c));if(!elementos.includes(v))return resposta(c,'⚡ Escolha um elemento: '+elementos.join(', ')+'.')
 const g=chave(c),id=autor(c);db.data.elementos[g]=db.data.elementos[g]||{jogadores:{},duelos:{},historico:[]}
 if(db.data.elementos[g].jogadores[id])return resposta(c,erro('Sua afinidade já foi escolhida. Ela evolui com treino; não pode ser trocada no meio da temporada.'))
 db.data.elementos[g].jogadores[id]={tipo:v,nivel:1,xp:0,vitorias:0};db.salvar();return resposta(c,'🔮 Sua afinidade é *'+v+'*. Use #elementotreino para ganhar experiência ou #elementodesafiar @pessoa.')
}
function elementoTreino(s,m,c){
 const g=chave(c),id=autor(c),x=db.data.elementos[g];if(!x?.jogadores[id])return resposta(c,erro('Escolha sua afinidade com #elementoselecionar primeiro.'))
 const espera=limite(c,'elementotreino',20000);if(espera)return resposta(c,'⏳ Aguarde '+espera+' segundo(s) para treinar novamente.')
 const p=x.jogadores[id];p.xp+=12;if(p.xp>=p.nivel*20){p.xp-=p.nivel*20;p.nivel++}
 db.salvar();return resposta(c,'🧘 Treino concluído! '+p.tipo+' nível '+p.nivel+' — '+p.xp+'/'+(p.nivel*20)+' XP.')
}
function elementoDesafiar(s,m,c){
 const g=chave(c),x=db.data.elementos[g],id=autor(c),alvo=String(c.mentionedJid?.[0]||arg(c).replace('@','').split(/\s/)[0]||'').replace(/\D/g,'')
 if(!x?.jogadores[id]||!x.jogadores[alvo])return resposta(c,erro('Os dois participantes precisam escolher afinidade primeiro. Marque o adversário com @.'))
 if(id===alvo)return resposta(c,erro('Escolha outro adversário.'))
 if(Object.values(x.duelos).some(d=>d.estado==='aberto'&&(d.a===id||d.b===id||d.a===alvo||d.b===alvo)))return resposta(c,erro('Um dos duelistas já está em combate.'))
 const codigo=String(agora()).slice(-7);x.duelos[codigo]={a:id,b:alvo,estado:'aberto',criado:agora()};db.salvar();return resposta(c,'⚔️ Desafio elemental #'+codigo+' criado! @'+alvo+', responda com #elementoresponder '+codigo+'.')
}
function elementoResponder(s,m,c){
 const g=chave(c),x=db.data.elementos[g],id=autor(c),codigo=arg(c).split(/\s/)[0],d=x?.duelos[codigo];if(!d||d.estado!=='aberto')return resposta(c,erro('Duelo não encontrado ou já encerrado.'))
 if(id!==d.b)return resposta(c,erro('Somente a pessoa desafiada pode responder.'))
 const a=x.jogadores[d.a],b=x.jogadores[d.b],vence={fogo:'vento',vento:'terra',terra:'raio',raio:'agua',agua:'fogo',gelo:'vento'}
 let vencedor;if(a.tipo===b.tipo)vencedor='empate';else if(vence[a.tipo]===b.tipo)vencedor=d.a;else if(vence[b.tipo]===a.tipo)vencedor=d.b;else vencedor=a.nivel===b.nivel?'empate':a.nivel>b.nivel?d.a:d.b
 d.estado='encerrado';d.vencedor=vencedor;if(vencedor!=='empate'){x.jogadores[vencedor].vitorias++;x.jogadores[vencedor].xp+=10}x.historico.push({a:d.a,b:d.b,vencedor});db.salvar()
 return resposta(c,vencedor==='empate'?'🤝 Afinidades equilibradas! O duelo terminou empatado.':'🏆 @'+vencedor+' venceu! '+a.tipo+' contra '+b.tipo+'.')
}
function elementoRanking(s,m,c){
 const x=db.data.elementos[chave(c)];if(!x)return resposta(c,'⚡ Ainda não há mestres elementais neste grupo.')
 const lista=Object.entries(x.jogadores).sort((a,b)=>b[1].vitorias-a[1].vitorias||b[1].nivel-a[1].nivel)
 return resposta(c,'⚡ *ARENA ELEMENTAL*\n'+(lista.map(([id,p],i)=>(i+1)+'. @'+id+' — '+p.tipo+' Nv.'+p.nivel+' / '+p.vitorias+' vitória(s)').join('\n')||'Sem duelistas cadastrados.'))
}
function otakuCapsula(s,m,c){
 const espera=limite(c,'otakucapsula',8000);if(espera)return resposta(c,'⏳ Aguarde '+espera+' segundo(s) para abrir outra cápsula.')
 const g=chave(c),id=autor(c);db.data.colecoes[g]=db.data.colecoes[g]||{cartas:{},equipados:{},duelos:[]}
 const pool=cartas.filter(card=>!db.data.colecoes[g].cartas[id]?.some(ca=>ca.nome===card.nome))
 if(!pool.length)return resposta(c,'🎴 Seu álbum já está completo! Consulte #otakucolecao.')
 const card=pool[Math.floor(Math.random()*pool.length)];db.data.colecoes[g].cartas[id]=db.data.colecoes[g].cartas[id]||[];db.data.colecoes[g].cartas[id].push(card);db.salvar()
 return resposta(c,'🎁 *CÁPSULA GRATUITA ABERTA!*\nVocê encontrou *'+card.nome+'* ('+card.tipo+', poder '+card.poder+').\nNão há compras nem moedas envolvidas. Consulte #otakuc olecao.')
}
function otakuRevelar(s,m,c){
 const x=db.data.colecoes[chave(c)],id=autor(c),lista=x?.cartas[id]||[];if(!lista.length)return resposta(c,'🎴 Seu álbum está vazio. Abra uma cápsula gratuita com #otakucapsula.')
 return resposta(c,'🎴 *SEU ÁLBUM DE FÃ*\n'+lista.map((ca,i)=>(i+1)+'. '+ca.nome+' — '+ca.tipo+' / poder '+ca.poder).join('\n')+'\nColeção: '+lista.length+'/'+cartas.length)
}
function otakuColecao(s,m,c){
 const x=db.data.colecoes[chave(c)];if(!x)return resposta(c,'🎴 Nenhum álbum começou neste grupo.')
 const lista=Object.entries(x.cartas).map(([id,cs])=>'@'+id+': '+cs.length+' carta(s)').join('\n')||'Nenhuma carta coletada.'
 return resposta(c,'📚 *ÁLBUNS DO FANDOM*\n'+lista+'\nCartas possíveis: '+cartas.length)
}
function otakuEquipar(s,m,c){
 const x=db.data.colecoes[chave(c)],id=autor(c),lista=x?.cartas[id]||[],n=Number(arg(c));if(!Number.isInteger(n)||n<1||n>lista.length)return resposta(c,'🛡️ Informe o número da carta em #otakurevelar.')
 x.equipados[id]=lista[n-1];db.salvar();return resposta(c,'🛡️ '+lista[n-1].nome+' equipada! Poder '+lista[n-1].poder+'.')
}
function otakuDuelo(s,m,c){
 const x=db.data.colecoes[chave(c)],id=autor(c),alvo=String(c.mentionedJid?.[0]||arg(c).replace('@','').split(/\s/)[0]||'').replace(/\D/g,'')
 if(!x?.equipados[id]||!x?.equipados[alvo])return resposta(c,erro('Você e o adversário precisam equipar uma carta.'))
 const a=x.equipados[id],b=x.equipados[alvo],bonus={fogo:'terra',agua:'fogo',vento:'agua',terra:'vento',raio:'agua',gelo:'vento',luz:'trevas',trevas:'luz'}
 const pa=a.poder+(bonus[a.tipo]===b.tipo?2:0),pb=b.poder+(bonus[b.tipo]===a.tipo?2:0),v=pa===pb?'empate':pa>pb?id:alvo
 x.duelos.push({a:id,b:alvo,pa,pb,v,em:agora()});db.salvar()
 return resposta(c,v==='empate'?'⚔️ Duelo equilibrado! As cartas empataram.':'⚔️ '+a.nome+' ('+pa+') contra '+b.nome+' ('+pb+'). Vencedor: @'+v+'!')
}
module.exports={db,animeQuiz,animePista,animeChute,animeProxima,animePlacar,cosplayCriar,cosplayMontar,cosplayDetalhe,cosplayVotar,cosplayResultado,cenaRoteiro,cenaPersonagem,cenaDecisao,cenaVotar,cenaCapitulo,cenaCapituloAbrir,cenaEncerrar,elementoSelecionar,elementoTreino,elementoDesafiar,elementoResponder,elementoRanking,otakuCapsula,otakuRevelar,otakuColecao,otakuEquipar,otakuDuelo}
