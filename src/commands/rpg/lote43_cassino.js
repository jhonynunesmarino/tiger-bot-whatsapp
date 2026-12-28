const J=require('../../lib/jogador'),A=require('../../lib/cassino43'),{obter}=require('../rpg/_comum');
async function executar(nome,ctx){const j=await obter(ctx);if(!j)return;const r=A[nome](j,String(ctx.senderId),ctx.args||[]);return ctx.reply(r.msg)}
module.exports=[
{name:'cassinoslots',categoria:'rpg',description:'Máquina de três símbolos com tabela de pagamentos e aposta limitada.',run:async(s,m,c)=>executar('slots',c)},
{name:'cassinoraspadinha',categoria:'rpg',description:'Raspadinha de símbolos com prêmio por pares ou trinca e recarga horária.',run:async(s,m,c)=>executar('raspadinha',c)},
{name:'cassinoaltobaixo',categoria:'rpg',description:'Aposta se o número sorteado ficará acima ou abaixo de 50.',run:async(s,m,c)=>executar('altobaixo',c)},
{name:'cassinoimparpar',categoria:'rpg',description:'Aposta de par ou ímpar em dois dados com retorno dobrado.',run:async(s,m,c)=>executar('imparpar',c)},
{name:'cassinomilhar',categoria:'rpg',description:'Desafio de dado: escolha um alvo e vença superando sua face.',run:async(s,m,c)=>executar('milhar',c)},
{name:'cassinominas',categoria:'rpg',description:'Escolha uma casa segura em tabuleiro 3×3 com mina escondida.',run:async(s,m,c)=>executar('minas',c)},
{name:'cassinoaviao',categoria:'rpg',description:'Jogo de voo: defina multiplicador de saque antes da queda aleatória.',run:async(s,m,c)=>executar('aviao',c)},
{name:'cassinopl inko'.replace(' ',''),categoria:'rpg',description:'Solte uma bolinha em sete casas com multiplicadores diferentes.',run:async(s,m,c)=>executar('plinko',c)},
{name:'cassinocorrida',categoria:'rpg',description:'Escolha um dos quatro cavalos e dispute uma corrida simulada.',run:async(s,m,c)=>executar('corrida',c)},
{name:'cassinojackpot',categoria:'rpg',description:'Contribua para jackpot progressivo de moedas fictícias com chance de levar o pote.',run:async(s,m,c)=>executar('jackpot',c)},
{name:'cassinoloteria',categoria:'rpg',description:'Compra bilhete para sorteio diário com número aleatório e prêmio acumulado.',run:async(s,m,c)=>executar('loteria',c)},
{name:'cassinobilhete',categoria:'rpg',description:'Consulta os números de bilhetes comprados no sorteio atual.',run:async(s,m,c)=>executar('bilhete',c)},
{name:'cassinosorteio',categoria:'rpg',description:'Roleta numérica independente: tente acertar faixa premiada de 1 a 20.',run:async(s,m,c)=>executar('sorteio',c)},
{name:'cassinoresultado',categoria:'rpg',description:'Apura o sorteio da loteria após o encerramento e distribui o prêmio.',run:async(s,m,c)=>executar('resultado',c)},
{name:'cassinoquizpremio',categoria:'rpg',description:'Quiz relâmpago de conhecimentos gerais com recompensa em moedas fictícias.',run:async(s,m,c)=>executar('quizpremio',c)},
{name:'economiaemprestimo',categoria:'rpg',description:'Solicita crédito fictício com juros fixos de 20% e um contrato pendente por jogador.',run:async(s,m,c)=>executar('emprestimo',c)},
{name:'economiaquitar',categoria:'rpg',description:'Quita integralmente o empréstimo virtual e libera novo crédito.',run:async(s,m,c)=>executar('quitar',c)},
{name:'economiacofre',categoria:'rpg',description:'Guarda moedas em cofre pessoal bloqueado por uma hora; também consulta saldo.',run:async(s,m,c)=>executar('cofre',c)},
{name:'economiadesbloquear',categoria:'rpg',description:'Resgata moedas do cofre pessoal quando o período de bloqueio termina.',run:async(s,m,c)=>executar('desbloquear',c)},
{name:'economiaindice',categoria:'rpg',description:'Atualiza índice fictício de mercado com oscilação controlada e cooldown.',run:async(s,m,c)=>executar('indice',c)},
{name:'economiaativo',categoria:'rpg',description:'Compra cotas do Índice Tiger com preço variável e saldo de ativos persistente.',run:async(s,m,c)=>executar('ativo',c)},
{name:'economiavenderativo',categoria:'rpg',description:'Vende cotas do Índice Tiger pelo preço atual e credita moedas fictícias.',run:async(s,m,c)=>executar('venderativo',c)},
{name:'economiacarteiraativos',categoria:'rpg',description:'Consulta quantidade de cotas e valor estimado da carteira de ativos.',run:async(s,m,c)=>executar('carteira',c)},
{name:'economialeilao',categoria:'rpg',description:'Cria, consulta ou encerra leilão de item fictício com prazo e maior lance.',run:async(s,m,c)=>executar('leilao',c)},
{name:'economialance',categoria:'rpg',description:'Registra lance crescente em leilão aberto, devolvendo o lance anterior.',run:async(s,m,c)=>executar('lance',c)}
]
