// Lote 40 — 500 minijogos temáticos originais, sem aliases.
// Cada par tema × mecânica registra um comando canônico próprio.
const TEMAS = [
 ['animais','Animais','🐾',['onca','tamandua','capivara','lobo','raposa','pinguim','golfinho','tartaruga','camaleao','coruja']],
 ['aves','Aves','🦜',['arara','tucano','aguia','falcao','corvo','andorinha','flamingo','pavao','cisne','canario']],
 ['oceano','Vida marinha','🌊',['coral','polvo','arraia','lagosta','medusa','marlin','atum','concha','recife','anemona']],
 ['insetos','Insetos','🦋',['abelha','formiga','borboleta','libelula','besouro','grilo','cigarra','joaninha','vespa','mariposa']],
 ['dinossauros','Dinossauros','🦖',['tiranossauro','triceratops','estegossauro','velociraptor','braquiossauro','anquilossauro','espinossauro','parasaurolofo','alossauro','oviraptor']],
 ['astronomia','Astronomia','🌌',['nebulosa','galaxia','cometa','asteroide','meteoro','supernova','quasar','pulsar','exoplaneta','cosmos']],
 ['planetas','Planetas','🪐',['mercurio','venus','terra','marte','jupiter','saturno','urano','netuno','ceres','plutao']],
 ['natureza','Natureza','🌿',['cachoeira','floresta','deserto','geleira','vulcao','savana','manguezal','canion','pradaria','pantano']],
 ['flores','Flores','🌺',['girassol','orquidea','hibisco','lavanda','tulipa','camelia','petunia','margarida','azaleia','hortensia']],
 ['frutas','Frutas','🍉',['acerola','amora','banana','caju','figo','goiaba','jabuticaba','kiwi','manga','pitaya']],
 ['vegetais','Vegetais','🥕',['abobora','berinjela','beterraba','brocolis','cenoura','chuchu','inhame','mandioca','pepino','rabanete']],
 ['sobremesas','Sobremesas','🍰',['pudim','brigadeiro','quindim','pavlova','cheesecake','brownie','manjar','gelatina','tiramisu','panqueca']],
 ['comidas','Comidas brasileiras','🍲',['feijoada','moqueca','acaraje','lasanha','risoto','escondidinho','farofa','canjica','tapioca','cuscuz']],
 ['especiarias','Especiarias','🌶️',['canela','cravo','nozmoscada','curcuma','gengibre','cardamomo','paprica','cominho','baunilha','alecrim']],
 ['mitologia','Mitologia','⚡',['zeus','hera','poseidon','atena','apolo','artemis','ares','hermes','afrodite','hades']],
 ['fantasia','Fantasia','🧙',['dragao','elfo','orc','gnomo','fada','centauro','grifo','unicornio','feiticeiro','duende']],
 ['criaturas','Criaturas lendarias','👻',['vampiro','lobisomem','zumbi','fantasma','sereia','kraken','golem','banshee','quimera','espectro']],
 ['magia','Objetos magicos','🔮',['grimorio','varinha','caldeirao','encantamento','portal','runas','pocao','amuleto','cristal','feitico']],
 ['cinema','Cinema','🎬',['diretor','roteiro','claquete','estreia','figurino','cenografia','trailer','elenco','camera','edicao']],
 ['animacao','Animacao','🎨',['desenho','stopmotion','anime','cartoon','storyboard','render','personagem','dublagem','quadro','animador']],
 ['series','Series','📺',['episodio','temporada','piloto','finale','spinof','maratona','streaming','cliffhanger','abertura','recapitulacao']],
 ['superpoderes','Superpoderes','🦸',['invisibilidade','telepatia','telecinese','voo','superforca','metamorfose','regeneracao','velocidade','precognicao','camuflagem']],
 ['quadrinhos','Quadrinhos','💥',['gibi','balao','vinheta','onomatopeia','heroi','vilao','editor','ilustrador','roteirista','graphicnovel']],
 ['videogames','Videogames','🎮',['joystick','console','avatar','checkpoint','levelup','savegame','respawn','hitbox','skin','speedrun']],
 ['tabuleiro','Jogos de tabuleiro','🎲',['xadrez','damas','go','domino','detetive','ludo','war','carcassonne','monopoly','scrabble']],
 ['cartas','Jogos de cartas','🃏',['baralho','curinga','as','rei','dama','valete','truco','poker','canastra','blackjack']],
 ['esportes','Esportes','🏅',['futebol','basquete','volei','handebol','tenis','beisebol','criquete','rugby','esgrima','judo']],
 ['olimpicos','Esportes olimpicos','🥇',['atletismo','natacao','ginastica','remo','ciclismo','saltos','hipismo','canoagem','taekwondo','levantamento']],
 ['musica','Musica','🎵',['melodia','ritmo','acorde','refrao','estrofe','improviso','compasso','tonalidade','solo','dueto']],
 ['instrumentos','Instrumentos musicais','🎻',['violao','piano','violino','flauta','bateria','trompete','saxofone','harpa','clarinete','acordeao']],
 ['danca','Dancas','💃',['samba','forro','tango','salsa','ballet','frevo','maracatu','flamenco','breakdance','valsa']],
 ['arte','Artes','🖼️',['pintura','escultura','colagem','aquarela','gravura','mosaico','ceramica','origami','grafite','ilustracao']],
 ['cores','Cores','🌈',['vermelho','azul','amarelo','verde','roxo','laranja','cinza','magenta','ciano','turquesa']],
 ['geografia','Geografia','🗺️',['peninsula','arquipelago','istmo','delta','planalto','vale','cordilheira','fiorde','desfiladeiro','planicie']],
 ['paises','Paises','🌍',['brasil','canada','japao','egito','india','italia','quenia','peru','grecia','nepal']],
 ['capitais','Capitais','🏙️',['brasilia','ottawa','toquio','cairo','nova_delhi','lisboa','roma','nairobi','lima','atenas']],
 ['idiomas','Idiomas','🗣️',['portugues','espanhol','ingles','frances','italiano','alemao','japones','arabe','russo','coreano']],
 ['literatura','Literatura','📚',['romance','conto','cronica','novela','ensaio','biografia','epopeia','ficcao','fabula','satira']],
 ['poesia','Poesia','✒️',['soneto','haicai','verso','estrofe','rima','metafora','aliteracao','ode','acrostico','cordel']],
 ['ciencias','Ciencias','🔬',['hipotese','experimento','observacao','teoria','amostra','variavel','metodo','dado','analise','descoberta']],
 ['fisica','Fisica','⚛️',['gravidade','inercia','friccao','energia','momento','pressao','magnetismo','eletricidade','onda','atomo']],
 ['quimica','Quimica','🧪',['molecula','elemento','ligacao','solucao','solvente','catalisador','polimero','oxidacao','acido','base']],
 ['biologia','Biologia','🧬',['celula','mitose','dna','genoma','enzima','bacteria','fungo','ecossistema','clorofila','mutacao']],
 ['tecnologia','Tecnologia pop','🤖',['algoritmo','hardware','software','servidor','interface','robotica','criptografia','sensor','pixel','holograma']],
 ['inventos','Grandes inventos','💡',['bussola','imprensa','telefone','radio','televisao','pararraios','locomotiva','helicoptero','termometro','binoculo']],
 ['exploracao','Exploracao','🧭',['expedicao','submarino','astronauta','cartografia','acampamento','escalada','mergulho','observatorio','trilha','bússola']],
 ['transporte','Transportes','🚲',['bicicleta','patinete','skate','bonde','metro','navio','veleiro','dirigivel','teleferico','monociclo']],
 ['arquitetura','Arquitetura','🏛️',['arco','domo','coluna','abobada','fachada','vitral','obelisco','torre','ponte','pavilhao']],
 ['folclore','Folclore brasileiro','🪇',['saci','curupira','boitata','caipora','iara','negrinho','mulasemcabeca','corpseco','mapinguari','boto']],
 ['enigmas','Enigmas e padroes','🧩',['paradoxo','labirinto','criptograma','enigma','ilusao','simetria','fractal','caleidoscopio','palindromo','ambigrama']]
]
const MODOS = [
 ['quiz','Quiz relampago'], ['anagrama','Anagrama'], ['emoji','Codigo de emojis'],
 ['charada','Charada'], ['intruso','Encontre o intruso'], ['mimica','Mimica'],
 ['tabu','Palavra proibida'], ['completar','Complete a pista'],
 ['missao','Missao de aventura'], ['desafio','Desafio em grupo']
]
const partidas = new Map()
const pontos = new Map()
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')
const EMOJIS = ['🍎','🐝','🐱','🐬','🐘','🦊','🍇','🏠','🧊','🃏','🔑','🦁','🌙','🌊','🦉','🐼','👑','⭐','🌴','☂️','🚀','🌋','🌈','🐺','❌','🧩']
function codificar(palavra) {
 return [...norm(palavra)].map(c => EMOJIS[c.charCodeAt(0)-97] || '🔹').join(' ')
}
function embaralhar(palavra) {
 const a=[...palavra]
 if(a.length<3)return a.reverse().join('')
 const k=Math.max(1,Math.floor(a.length/3))
 return a.slice(k).concat(a.slice(0,k)).join('')
}
function prompt(modo, tema, palavra, intruso) {
 const letras=[...palavra]
 if(modo==='quiz')return tema[2]+' *Quiz '+tema[1]+'*\\nQual palavra desta categoria tem '+letras.length+' letras, comeca por *'+letras[0]+'* e termina por *'+letras[letras.length-1]+'*?'
 if(modo==='anagrama')return '🔀 *Anagrama '+tema[1]+'*\\nOrganize as letras: *'+embaralhar(palavra)+'*'
 if(modo==='emoji')return '🔐 *Codigo de emojis '+tema[1]+'*\\nDecifre: '+codificar(palavra)+'\\n_(a=🍎, b=🐝, c=🐱 ... z=🧩)_'
 if(modo==='charada')return '🧩 *Charada '+tema[1]+'*\\nSou uma palavra desta categoria. Tenho '+letras.length+' letras; comeco com *'+letras[0]+'* e termino com *'+letras[letras.length-1]+'*. Quem sou?'
 if(modo==='intruso')return '🕵️ *Intruso '+tema[1]+'*\\nQual item nao pertence a categoria?\\n'+intruso.map((x,i)=>(i+1)+'. '+x).join('\\n')+'\\nResponda com o numero.'
 if(modo==='mimica')return '🎭 *Mimica '+tema[1]+'*\\nRepresente sem falar: *'+palavra+'*. O grupo tenta descobrir com #lote40responder.'
 if(modo==='tabu')return '🤐 *Palavra proibida '+tema[1]+'*\\nExplique *'+palavra+'* sem falar a palavra, sem soletrar e sem traduzir. O grupo tenta adivinhar.'
 if(modo==='completar')return '✍️ *Complete a pista '+tema[1]+'*\\nNa categoria '+tema[1]+', qual palavra tem '+letras.length+' letras e comeca com *'+letras[0]+'*? Complete: ______.'
 if(modo==='missao')return '⚔️ *Missao '+tema[1]+'*\\nSeu personagem encontrou um selo antigo. Para abrir o portal, descubra a palavra de '+letras.length+' letras que comeca com *'+letras[0]+'* e termina com *'+letras[letras.length-1]+'*.'
 return '🏆 *Desafio em grupo '+tema[1]+'*\\nPrimeira pessoa a descobrir a palavra de '+letras.length+' letras, inicial *'+letras[0]+'*, final *'+letras[letras.length-1]+'*, vence a rodada.'
}
const comandos = []
for (let ti=0;ti<TEMAS.length;ti++) {
 const tema=TEMAS[ti]
 for (let mi=0;mi<MODOS.length;mi++) {
  const [modo,titulo]=MODOS[mi]
  const palavra=tema[3][mi]
  const nome=modo+tema[0]
  comandos.push({
   name:nome, categoria:'brincadeiras', lote40:true,
   description:titulo+' tematico: '+tema[1]+'.',
   run:async(_sock,_msg,ctx)=>{
    let resposta=palavra, extras=[]
    if(modo==='intruso'){
     const outra=TEMAS[(ti+7)%TEMAS.length]
     resposta=outra[3][(mi+3)%10]
     extras=[...tema[3].filter(x=>x!==palavra).slice(0,3),resposta]
     for(let i=extras.length-1;i>0;i--){const j=(ti+mi+i)% (i+1);[extras[i],extras[j]]=[extras[j],extras[i]]}
     resposta=String(extras.indexOf(resposta)+1)
    }
    partidas.set(ctx.from,{resposta:norm(resposta),modo,tema:tema[1],autor:ctx.senderId,tentativas:0})
    if(partidas.size>500)partidas.delete(partidas.keys().next().value)
    return ctx.reply(prompt(modo,tema,palavra,extras)+'\\n\\n💬 Responda com *'+ctx.prefix+'lote40responder <resposta>*.')
   }
  })
 }
}
comandos.push({
 name:'lote40',categoria:'brincadeiras',description:'Catalogo paginado dos 500 novos desafios tematicos.',
 run:async(_s,_m,ctx)=>{
  const pagina=Math.max(1,Math.min(20,Number(ctx.args?.[0])||1))
  const inicio=(pagina-1)*25
  const lista=comandos.filter(c=>c.lote40).slice(inicio,inicio+25)
  return ctx.reply('🎮 *CATALOGO LOTE 40 — '+pagina+'/20*\\n\\n'+lista.map(c=>'• #'+c.name+' — '+c.description).join('\\n')+'\\n\\nProxima pagina: *'+ctx.prefix+'lote40 '+Math.min(20,pagina+1)+'*')
 }
})
comandos.push({
 name:'lote40responder',categoria:'brincadeiras',description:'Responde ao desafio tematico aberto no chat.',
 run:async(_s,_m,ctx)=>{
  const p=partidas.get(ctx.from)
  if(!p)return ctx.reply('Nao ha desafio aberto. Escolha um comando do catalogo #lote40.')
  const resposta=norm(ctx.text)
  if(resposta!==p.resposta){p.tentativas++;return ctx.reply('❌ Ainda nao. Tente novamente; tentativa '+p.tentativas+'.')}
  partidas.delete(ctx.from)
  pontos.set(ctx.senderId,(pontos.get(ctx.senderId)||0)+1)
  return ctx.reply('🏆 Correto! +1 ponto para '+(ctx.pushname||'jogador')+'. Tema: '+p.tema+'.')
 }
})
comandos.push({
 name:'lote40placar',categoria:'brincadeiras',description:'Mostra o placar local dos desafios tematicos.',
 run:async(_s,_m,ctx)=>{
  const top=[...pontos.entries()].sort((a,b)=>b[1]-a[1]).slice(0,10)
  return ctx.reply('🏅 *PLACAR LOTE 40*\\n'+(top.length?top.map((x,i)=>(i+1)+'. '+x[0]+' — '+x[1]+' ponto(s)').join('\\n'):'Ainda sem pontos. Comece com #lote40.'))
 }
})
module.exports = comandos
module.exports._estado = { partidas, pontos, temas:TEMAS, modos:MODOS }
