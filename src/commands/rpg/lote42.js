const jogador=require('../../lib/jogador'),A=require('../../lib/rpg/lote42'),{obter}=require('./_comum')
const numero=n=>Number(n||0).toLocaleString('pt-BR')
const premio=r=>{const partes=[];if(r.xp)partes.push('⭐ +'+numero(r.xp)+' XP');if(r.moedas)partes.push('💰 +'+numero(r.moedas)+' moedas');return partes.length?'\n'+partes.join(' · '):''}
const mensagens={
minerar:r=>'⛏️ Você extraiu '+numero(r.qtd)+' minério(s) em *'+r.area+'*. Coleção: '+numero(r.total)+'.'+premio(r),
buscartesouro:r=>r.achou?'🗝️ Você encontrou um baú em *'+r.area+'* e ganhou '+numero(r.moedas)+' moedas! Chance de busca: '+r.chance+'%.'+premio(r):'🧭 Você vasculhou *'+r.area+'*, mas não encontrou baú desta vez. Chance: '+r.chance+'%.'+premio(r),
coletarervas:r=>'🌿 Você coletou *'+r.erva+'*. Na coleção: '+numero(r.total)+'.'+premio(r),
mapearregiao:r=>'🗺️ Região *'+r.area+'* mapeada! Progresso: '+numero(r.progresso)+' registro(s).'+premio(r),
estudarbestiario:r=>'📚 Você estudou *'+r.monstro+'*. Estudos registrados: '+numero(r.estudos)+'.'+premio(r),
rastrear:r=>'🐾 Você identificou rastros de *'+r.monstro+'* na região *'+r.area+'*. A criatura foi localizada sem iniciar combate.'+premio(r),
decifrarruna:r=>r.certo?'🔮 Você decifrou a runa *'+r.simbolo+'*!'+premio(r):'🔮 A runa revelada foi *'+r.simbolo+'*. A resposta não correspondeu; tente novamente depois.'+premio(r),
arqueologia:r=>'🏺 Escavação concluída: você encontrou *'+r.achado+'*. Na coleção: '+numero(r.total)+'.'+premio(r),
pescarraro:r=>'🎣 Boa pescaria! Você capturou *'+r.peixe+'*. Na coleção: '+numero(r.total)+'.'+premio(r),
pescarlegendario:r=>r.sucesso?'🐉 Incrível! Você fisgou uma criatura lendária e encontrou uma escama de dragão! Chance: '+r.chance+'%.'+premio(r):'🌊 A criatura lendária escapou! Sua chance era '+r.chance+'%. Continue tentando.'+premio(r),
desmontaritem:r=>'🔩 Você desmontou *'+r.item+'* e recuperou '+numero(r.fragmentos)+' fragmento(s), convertidos em minério.'+premio(r),
cozinharaventura:r=>'🍲 Refeição preparada! Você recuperou '+numero(r.cura)+' ponto(s) de vida.'+premio(r),
treinararma:r=>'⚔️ Treino concluído com *'+r.arma+'*! Domínio registrado: '+numero(r.treinos)+' treino(s).'+premio(r),
domarcriatura:r=>!r.domou?'🐾 *'+r.criatura+'* resistiu à tentativa de domesticação. Chance: '+r.chance+'%.'+premio(r):r.repetido?'🐾 Você reencontrou *'+r.criatura+'*! A criatura duplicada virou 2 rações para seu pet.'+premio(r):'🐾 Você domou *'+r.criatura+'*! A criatura agora faz parte dos seus companheiros.'+premio(r),
petapelido:r=>'🏷️ Seu companheiro agora atende por *'+r.apelido+'*!',
petexpedicao:r=>r.achou?'🧭 *'+r.pet+'* voltou de uma expedição de '+r.horas+' hora(s) trazendo '+numero(r.racoes)+' ração(ões)!'+premio(r):'🧭 *'+r.pet+'* voltou após '+r.horas+' hora(s), mas não encontrou suprimentos desta vez.'+premio(r),
petduelo:r=>(r.venceu?'🏆 Seu pet venceu o duelo!':'🐾 Seu pet perdeu o duelo, mas ganhou experiência.')+' Poder: '+r.poder+' · Adversário: '+r.rival+'.'+premio(r),
forjarmarca:r=>'🔥 Marca *'+r.marca+'* gravada na arma *'+r.arma+'*! A gravação custou 40 moedas.'+premio(r),
portalinstavel:r=>'🌀 Portal instável aberto! Seu destino é *'+r.destino+'*. A região foi registrada no mapa.'+premio(r),
desafioarena:r=>(r.venceu?'🏟️ Você venceu o desafio da arena!':'🏟️ O desafio da arena foi difícil desta vez.')+' Ondas: '+r.ondas+' · Força inimiga: '+r.forca+' · Seu poder: '+r.poder+'.'+premio(r),
esquivartreino:r=>(r.sucesso?'💨 Reflexos afiados! Você superou a sequência.':'💨 Você não superou toda a sequência, mas treinou seus reflexos.')+' Resultado: '+r.reflexo+'/'+r.sequencia+'.'+premio(r),
alquimiapratica:r=>'⚗️ Prática alquímica concluída! Alquimia nível '+r.nivel+' · Progresso profissional: '+numero(r.xp)+' XP.'+premio(r),
cacarecompensa:r=>'📜 Contrato de caça registrado contra *'+r.monstro+'*! Contrato pessoal nº '+r.contrato+' · Recompensa prevista: '+numero(r.valor)+' moedas.'+premio(r),
guildaexpedicao:r=>(r.sucesso?'🏰 A expedição da guilda foi um sucesso!':'🏰 A expedição da guilda terminou com uma retirada estratégica.')+' Expedição nº '+r.expedicao+'.'+premio(r),
purificarreliquia:r=>'✨ Purificação concluída! Essências acumuladas: '+numero(r.essencias)+'. Você consumiu 3 unidades do material e 10 de mana.'+premio(r)
}
function formatarResposta(nome,r){if(!r?.ok){if(r?.falta)return '⏳ Essa atividade ainda está em recarga. Tente novamente em '+Math.max(1,Math.ceil(r.falta/60000))+' minuto(s).';return '❌ '+(r?.erro||'Não foi possível concluir essa atividade.')};const formatar=mensagens[nome];return formatar?formatar(r):'✅ Atividade concluída.'}
async function run(ctx,key){const j=await obter(ctx);if(!j)return;const r=A[key](j,ctx.text);if(!r.ok)return ctx.reply(formatarResposta(key,r));jogador.salvar();return ctx.reply(formatarResposta(key,r))}
module.exports=[

{name:'minerar',categoria:'rpg',description:'Extrai minérios em veios progressivos por região.',run:async(s,m,c)=>run(c,'minerar')},
{name:'buscartesouro',categoria:'rpg',description:'Procura baús escondidos; cartografia aumenta a chance.',run:async(s,m,c)=>run(c,'buscartesouro')},
{name:'coletarervas',categoria:'rpg',description:'Colhe ervas raras e registra coleção botânica.',run:async(s,m,c)=>run(c,'coletarervas')},
{name:'mapearregiao',categoria:'rpg',description:'Cartografa uma região liberada e registra progresso.',run:async(s,m,c)=>run(c,'mapearregiao')},
{name:'estudarbestiario',categoria:'rpg',description:'Estuda monstros derrotados e acumula conhecimento individual.',run:async(s,m,c)=>run(c,'estudarbestiario')},
{name:'rastrear',categoria:'rpg',description:'Segue rastros e identifica um monstro sem iniciar combate.',run:async(s,m,c)=>run(c,'rastrear')},
{name:'decifrarruna',categoria:'rpg',description:'Resolve um enigma rúnico com resposta textual e recompensa por acerto.',run:async(s,m,c)=>run(c,'decifrarruna')},
{name:'arqueologia',categoria:'rpg',description:'Escava artefatos e mantém coleção arqueológica pessoal.',run:async(s,m,c)=>run(c,'arqueologia')},
{name:'pescarraro',categoria:'rpg',description:'Captura espécies raras e registra coleção de peixes.',run:async(s,m,c)=>run(c,'pescarraro')},
{name:'pescarlegendario',categoria:'rpg',description:'Tenta capturar criatura aquática lendária a partir do nível 15.',run:async(s,m,c)=>run(c,'pescarlegendario')},
{name:'desmontaritem',categoria:'rpg',description:'Desmonta equipamento guardado e recupera fragmentos.',run:async(s,m,c)=>run(c,'desmontaritem')},
{name:'cozinharaventura',categoria:'rpg',description:'Prepara refeição consumindo ingredientes e recupera vida.',run:async(s,m,c)=>run(c,'cozinharaventura')},
{name:'treinararma',categoria:'rpg',description:'Treina a arma equipada e registra domínio por equipamento.',run:async(s,m,c)=>run(c,'treinararma')},
{name:'domarcriatura',categoria:'rpg',description:'Tenta domar criatura; duplicatas convertem-se em rações.',run:async(s,m,c)=>run(c,'domarcriatura')},
{name:'petapelido',categoria:'rpg',description:'Define apelido persistente para o pet ativo.',run:async(s,m,c)=>run(c,'petapelido')},
{name:'petexpedicao',categoria:'rpg',description:'Envia pet ativo em expedição com chance de trazer rações.',run:async(s,m,c)=>run(c,'petexpedicao')},
{name:'petduelo',categoria:'rpg',description:'Disputa duelo de companheiros com poder baseado no nível do pet.',run:async(s,m,c)=>run(c,'petduelo')},
{name:'forjarmarca',categoria:'rpg',description:'Grava marca personalizada na arma equipada, consumindo moedas.',run:async(s,m,c)=>run(c,'forjarmarca')},
{name:'portalinstavel',categoria:'rpg',description:'Abre portal aleatório entre regiões liberadas e registra descoberta.',run:async(s,m,c)=>run(c,'portalinstavel')},
{name:'desafioarena',categoria:'rpg',description:'Enfrenta ondas simuladas e registra recorde pessoal na arena.',run:async(s,m,c)=>run(c,'desafioarena')},
{name:'esquivartreino',categoria:'rpg',description:'Treina reflexos em sequência de obstáculos com pontuação de destreza.',run:async(s,m,c)=>run(c,'esquivartreino')},
{name:'alquimiapratica',categoria:'rpg',description:'Pratica teoria alquímica e acumula XP profissional sem fabricar itens.',run:async(s,m,c)=>run(c,'alquimiapratica')},
{name:'cacarecompensa',categoria:'rpg',description:'Aceita contrato de recompensa individual por monstro específico.',run:async(s,m,c)=>run(c,'cacarecompensa')},
{name:'guildaexpedicao',categoria:'rpg',description:'Participa de expedição de guilda com resultado pessoal registrado.',run:async(s,m,c)=>run(c,'guildaexpedicao')},
{name:'purificarreliquia',categoria:'rpg',description:'Consome material e mana para produzir essência purificada.',run:async(s,m,c)=>run(c,'purificarreliquia')}
]
module.exports.formatarResposta=formatarResposta
