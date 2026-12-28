const {teste,secao}=require('./_helpers');
const A=require('../src/lib/cassino43'),P=require('../src/lib/rpg/personagem'),J=require('../src/lib/jogador'),comandos=require('../src/commands/rpg/lote43_cassino');
module.exports=async(_handler,RAIZ)=>{
 secao('Lote 43 — cassino fictício e economia recreativa');
 const nomes=['slots','raspadinha','altobaixo','imparpar','milhar','minas','aviao','plinko','corrida','jackpot','loteria','bilhete','cartas','resultado','quizpremio','emprestimo','quitar','seguro','seguroresgatar','leilao','lance','leiloes','cobranca','pagarcobranca','cobrancas'];
 teste('25 mecânicas distintas exportadas',nomes.length===25&&nomes.every(n=>typeof A[n]==='function')&&Object.keys(A).filter(n=>!n.startsWith('_')).length===25);
 const registrados=comandos.map(c=>c.name);
 teste('25 comandos canônicos sem aliases',registrados.length===25&&new Set(registrados).size===25&&comandos.every(c=>!c.aliases||!c.aliases.length));
 const id='5511999912345',outro='5511999912346',j=J.criar(id,'Teste','guerreiro');j.moedas=1000000;
 const j2=J.criar(outro,'Segundo','mago');j2.moedas=1000000;J.salvar();
 const executar=(n,args=[])=>A[n](n==='lance'?j2:j,n==='lance'?outro:id,args);
 const casos=[
 ['slots',['100']],['raspadinha',['50']],['altobaixo',['alto','100']],['imparpar',['par','100']],['milhar',['3','100']],['minas',['100','1']],['aviao',['100','1.1']],['plinko',['100']],['corrida',['1','100']],['jackpot',['100']],['loteria',['100']],['bilhete',[]],['cartas',['100']],['resultado',[]],['quizpremio',[]],['emprestimo',['100']],['quitar',[]],['seguro',[]],['seguroresgatar',[]],['leilao',['criar','teste43','50','Espada lendária']],['lance',['teste43','100']],['leiloes',[]],['cobranca',[outro,'250','Venda teste']],['pagarcobranca',[]],['cobrancas',[]]
 ];
 const respostas={};for(const [n,args] of casos){let r;try{r=executar(n,args)}catch(e){r={ok:false,msg:e.message}}respostas[n]=r;teste(n+' retorna mensagem amigável',typeof r?.msg==='string'&&r.msg.length>8&&!r.msg.includes('{')&&!/JSON|"ok"|"falta"/i.test(r.msg),r?.msg||'sem resposta')}teste('cobrança é criada com estado pendente',respostas.cobranca?.ok===true,respostas.cobranca?.msg||'sem resultado');
 const quiz=A._db.data.usuarios[id].quiz;
 if(quiz){const r=A.quizpremio(j,id,[quiz.resposta]);teste('quiz premia resposta correta',r.ok&&/ganhou 250 moedas/.test(r.msg),r.msg)}
 const antes=j.moedas,r1=A.slots(j,'5511999912999',['100']),r2=A.slots(j,'5511999912999',['100']);
 teste('aposta movimenta saldo e aplica cooldown',r1.ok&&!r2.ok&&/Aguarde/.test(r2.msg)&&j.moedas!==antes,r2.msg);
 teste('leilão registra maior lance e prazo',A._db.data.leiloes.teste43?.maior===outro&&A._db.data.leiloes.teste43?.lance===100);
 A._db.data.leiloes.teste43.vence=Date.now()-1;const fechamento=A.leilao(j,id,['encerrar','teste43']);teste('leilão entrega item colecionável e credita criador',fechamento.ok&&A._db.data.usuarios[outro].colecaoLeiloes.includes('Espada lendária'));
 const fatura=Object.keys(A._db.data.cobrancas||{})[0],saldoCredor=j.moedas;
 const pagamento=A.pagarcobranca(j2,outro,[fatura]);
 teste('destinatário de cobrança tem personagem',!!J.pegar(outro));
 teste('fatura virtual paga transfere saldo ao criador',pagamento.ok&&j.moedas===saldoCredor+250,pagamento.msg+' · fatura '+String(fatura)+' · saldo '+j.moedas+'/'+saldoCredor);
 const seguroId='5511999912998',saldoSeguro=j.moedas,seguro=A.seguro(j,seguroId,[]);
 const aleatorio=Math.random;Math.random=()=>0;
 const apostaSegurada=A.minas(j,seguroId,['100','1']);Math.random=aleatorio;
 const reembolso=A.seguroresgatar(j,seguroId,[]);
 teste('seguro reembolsa metade de aposta perdida',seguro.ok&&apostaSegurada.ok&&reembolso.ok&&j.moedas===saldoSeguro-150);
 teste('saldo nunca fica negativo',j.moedas>=0&&j2.moedas>=0);
};
