const J=require('../../lib/jogador'),A=require('../../lib/cassino43'),{obter}=require('../rpg/_comum');
async function executar(nome,ctx){const j=await obter(ctx);if(!j)return;const r=A[nome](j,String(ctx.senderId),ctx.args||[]);return ctx.reply(r.msg)}
module.exports=[
{name:'cassinoslots',categoria:'rpg',description:'Máquina de três símbolos com tabela de pagamentos e aposta limitada.',run:async(s,m,c)=>executar('slots',c)},
{name:'cassinoraspadinha',categoria:'rpg',description:'Raspadinha de símbolos com prêmio por pares ou trinca e recarga horária.',run:async(s,m,c)=>executar('raspadinha',c)},
{name:'cassinoaltobaixo',categoria:'rpg',description:'Aposta se o número sorteado ficará acima ou abaixo de 50.',run:async(s,m,c)=>executar('altobaixo',c)},
{name:'cassinoimparpar',categoria:'rpg',description:'Aposta de par ou ímpar em dois dados com retorno dobrado.',run:async(s,m,c)=>executar('imparpar',c)},
{name:'cassinoalvodado',categoria:'rpg',description:'Desafio de dado: escolha um alvo e vença superando sua face.',run:async(s,m,c)=>executar('milhar',c)},
{name:'cassinominas',categoria:'rpg',description:'Escolha uma casa segura em tabuleiro 3×3 com mina escondida.',run:async(s,m,c)=>executar('minas',c)},
{name:'cassinoaviao',categoria:'rpg',description:'Jogo de voo: defina multiplicador de saque antes da queda aleatória.',run:async(s,m,c)=>executar('aviao',c)},
{name:'cassinoplinko',categoria:'rpg',description:'Solte uma bolinha em sete casas com multiplicadores diferentes.',run:async(s,m,c)=>executar('plinko',c)},
{name:'cassinocavalos',categoria:'rpg',description:'Escolha um dos quatro cavalos e dispute uma corrida com aposta.',run:async(s,m,c)=>executar('corrida',c)},
{name:'cassinojackpot',categoria:'rpg',description:'Contribua para jackpot progressivo de moedas fictícias com chance de levar o pote.',run:async(s,m,c)=>executar('jackpot',c)},
{name:'cassinoloteria',categoria:'rpg',description:'Compra bilhete para sorteio diário com número aleatório e prêmio acumulado.',run:async(s,m,c)=>executar('loteria',c)},
{name:'cassinobilhete',categoria:'rpg',description:'Consulta os números de bilhetes comprados no sorteio atual.',run:async(s,m,c)=>executar('bilhete',c)},
{name:'cassinocartas',categoria:'rpg',description:'Duelo de carta alta contra a banca: vitória dobra, empate devolve.',run:async(s,m,c)=>executar('cartas',c)},
{name:'cassinoresultado',categoria:'rpg',description:'Apura o sorteio da loteria após o encerramento e distribui o prêmio.',run:async(s,m,c)=>executar('resultado',c)},
{name:'cassinoquizpremio',categoria:'rpg',description:'Quiz relâmpago de conhecimentos gerais com recompensa em moedas fictícias.',run:async(s,m,c)=>executar('quizpremio',c)},
{name:'economiaemprestimo',categoria:'rpg',description:'Solicita crédito fictício com juros fixos de 20% e um contrato pendente por jogador.',run:async(s,m,c)=>executar('emprestimo',c)},
{name:'economiaquitar',categoria:'rpg',description:'Quita integralmente o empréstimo virtual e libera novo crédito.',run:async(s,m,c)=>executar('quitar',c)},
{name:'economiaseguro',categoria:'rpg',description:'Compra proteção para a próxima aposta, com reembolso parcial se perder.',run:async(s,m,c)=>executar('seguro',c)},
{name:'economiaseguroresgatar',categoria:'rpg',description:'Resgata reembolso de seguro após perder uma aposta protegida.',run:async(s,m,c)=>executar('seguroresgatar',c)},
{name:'economiacontrato',categoria:'rpg',description:'Cria, consulta, lista ou cancela ofertas de crédito entre jogadores.',run:async(s,m,c)=>executar('contrato',c)},
{name:'economiacobranca',categoria:'rpg',description:'Emite cobrança virtual para outro jogador com valor, descrição e prazo.',run:async(s,m,c)=>executar('cobranca',c)},
{name:'economiapagarcobranca',categoria:'rpg',description:'Paga uma cobrança recebida e transfere o valor ao criador.',run:async(s,m,c)=>executar('pagarcobranca',c)},
{name:'economiacobrancas',categoria:'rpg',description:'Consulta cobranças virtuais emitidas e recebidas, com seus estados.',run:async(s,m,c)=>executar('cobrancas',c)},
{name:'economiaaceitarcontrato',categoria:'rpg',description:'Aceita oferta de crédito reservada e recebe prazo de sete dias.',run:async(s,m,c)=>executar('aceitarcontrato',c)},
{name:'economiapagarcontrato',categoria:'rpg',description:'Quita contrato de crédito entre jogadores com juros e multa por atraso.',run:async(s,m,c)=>executar('pagarcontrato',c)}
]
