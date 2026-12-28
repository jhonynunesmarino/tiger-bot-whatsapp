const jogador=require('../../lib/jogador'),A=require('../../lib/rpg/lote42'),{obter}=require('./_comum')
async function run(ctx,key){const j=await obter(ctx);if(!j)return;const r=A[key](j,ctx.text);if(!r.ok)return ctx.reply(r.falta?'⏳ Aguarde '+Math.ceil(r.falta/60000)+' min.':'❌ '+r.erro);jogador.salvar();return ctx.reply('✅ '+key+': '+JSON.stringify(r))}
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