const L=require('../../lib/lote44')
const defs=[
['legendadesafio','Abre disputa de legendas textuais com tema e votação anônima.',L.legendaAbrir],
['legendasubmeter','Envia uma legenda única para a disputa coletiva em andamento.',L.legendaSubmeter],
['legendavotar','Vota uma vez em legenda alheia sem revelar o placar parcial.',L.legendaVotar],
['legendaresultado','Encerra a disputa e revela classificação por votos.',L.legendaResultado],
['rimaprimeiro','Abre duelo de rimas com palavra-alvo e terminação obrigatória.',L.rimaPrimeiro],
['rimaresponder','Registra uma rima inédita por pessoa e pontua variedade.',L.rimaResponder],
['rimaplacar','Encerra o duelo e revela a roda de rimas e pontos.',L.rimaPlacar],
['palavracorrente','Joga corrente de palavras validando letra final e evitando repetição.',L.palavraCorrente],
['palavracorrentefim','Encerra corrente e mostra sequência e maior participação.',L.palavraCorrenteFim],
['telefoneabrir','Inicia telefone sem fio e guarda a frase original para comparação.',L.telefoneAbrir],
['telefonepassar','Repassa a mensagem alterada; cada membro participa uma vez.',L.telefonePassar],
['telefonecomparar','Revela original e versão final e mede fidelidade das palavras.',L.telefoneComparar],
['debateabrir','Abre debate binário com tema e lados SIM/NÃO.',L.debateAbrir],
['debateargumentar','Registra um argumento por pessoa em um dos lados do debate.',L.debateArgumentar],
['debatevotar','Computa voto secreto sem permitir autoavaliação de debatedor.',L.debateVotar],
['debateresultado','Encerra debate e compara votos e argumentos de cada lado.',L.debateResultado],
['duelomimica','Sorteia missão de mímica para um membro e abre palpites do grupo.',L.dueloMimica],
['mimicachute','Envia palpite para a missão de mímica e premia o primeiro acerto.',L.mimicaChute],
['mimicapontuar','Revela a missão de mímica e encerra a rodada.',L.mimicaPontuar],
['emojibatalha','Abre enigma visual com sequência de emojis para decifrar.',L.emojiBatalha],
['emojichute','Tenta decifrar sequência de emojis e premia o primeiro acerto.',L.emojiChute],
['emojipontuar','Revela a solução do enigma de emojis e encerra a rodada.',L.emojiPontuar],
['sloganbatalha','Abre batalha de slogans com tema, frases originais e júri.',L.sloganBatalha],
['slogansubmeter','Inscreve uma frase original por pessoa na batalha de slogans.',L.sloganSubmeter],
['sloganjulgar','Vota uma vez em slogan alheio e apura quando o júri fecha.',L.sloganJulgar]
]
module.exports=defs.map(([name,description,run])=>({name,categoria:'brincadeiras',groupOnly:true,description,run:async(sock,msg,ctx)=>{const key=ctx.from+':'+ctx.senderId+':cd:'+name,wait=L.db.data.cooldowns[key]||0;if(wait>Date.now())return ctx.reply('⏳ Aguarde '+Math.ceil((wait-Date.now())/1000)+' segundo(s) antes de usar novamente.');L.db.data.cooldowns[key]=Date.now()+5000;L.db.salvar();return run(sock,msg,ctx)}}))
