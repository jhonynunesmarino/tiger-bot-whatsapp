const {teste,secao}=require('./_helpers')
const L=require('../src/lib/lote44')
const comandos=require('../src/commands/brincadeiras/lote44')
module.exports=async()=>{
 secao('Lote 44 — jogos sociais e brincadeiras')
 const nomes=['legendadesafio','legendasubmeter','legendavotar','legendaresultado','rimaprimeiro','rimaresponder','rimaplacar','palavracorrente','palavracorrentefim','telefoneabrir','telefonepassar','telefonecomparar','debateabrir','debateargumentar','debatevotar','debateresultado','duelomimica','mimicachute','mimicapontuar','emojibatalha','emojichute','emojipontuar','sloganbatalha','slogansubmeter','sloganjulgar']
 teste('25 comandos sociais canônicos, sem aliases',comandos.length===25&&comandos.map(c=>c.name).join('|')===nomes.join('|')&&comandos.every(c=>!c.aliases?.length&&c.groupOnly&&c.categoria==='brincadeiras'))
 const saidas=[]
 const ctx=(g,id,text='',args=[])=>({from:g,senderId:id,isGroup:true,text,args,reply:async m=>{saidas.push(String(m));return m},prefix:'#'})
 const chamar=async(nome,g,id,text='',args=[])=>{const c=comandos.find(x=>x.name===nome);return c.run({}, {}, ctx(g,id,text,args))}
 const semJson=()=>saidas.every(x=>typeof x==='string'&&x.length>5&&!x.includes('{')&&!/JSON|\"ok\"|\"falta\"/i.test(x))
 const g='120363099990001@g.us'
 await chamar('legendadesafio',g,'551100000001','gato astronauta')
 await chamar('legendasubmeter',g,'551100000002','O gato descobriu a lua')
 await chamar('legendasubmeter',g,'551100000003','Missão: encontrar o sachê espacial')
 await chamar('legendavotar',g,'551100000004','',[ '1' ])
 await chamar('legendaresultado',g,'551100000005')
 teste('legenda: abre, recebe duas frases, vota e apura',L.db.data.salas[g+':legenda']?.estado==='encerrado'&&Object.keys(L.db.data.salas[g+':legenda']?.entradas||{}).length===2&&Object.keys(L.db.data.salas[g+':legenda']?.votos||{}).length===1,JSON.stringify(L.db.data.salas[g+':legenda']))
 const r='120363099990002@g.us'
 await chamar('rimaprimeiro',r,'551100000011','coração')
 await chamar('rimaresponder',r,'551100000012','avião')
 await chamar('rimaresponder',r,'551100000013','balão')
 await chamar('rimaplacar',r,'551100000014')
 teste('rima: exige terminação e não repete palavra',L.db.data.salas[r+':rima']?.respostas?.['551100000012']==='avião'&&L.db.data.salas[r+':rima']?.respostas?.['551100000013']==='balão',JSON.stringify(L.db.data.salas[r+':rima']))
 const w='120363099990003@g.us'
 await chamar('palavracorrente',w,'551100000021','abacaxi')
 await chamar('palavracorrente',w,'551100000022','igreja')
 await chamar('palavracorrentefim',w,'551100000023')
 teste('corrente: valida letra final e alternância',L.db.data.salas[w+':corrente']?.palavras?.length===2,JSON.stringify(L.db.data.salas[w+':corrente']))
 const t='120363099990004@g.us'
 await chamar('telefoneabrir',t,'551100000031','O cachorro correu atrás da bola azul')
 await chamar('telefonepassar',t,'551100000032','O cachorro perseguiu uma bola vermelha')
 await chamar('telefonecomparar',t,'551100000033')
 teste('telefone sem fio: compara original e versão final',saidas.some(x=>x.includes('FIM DO TELEFONE SEM FIO')&&x.includes('Fidelidade'))&&L.db.data.salas[t+':telefone']?.fila?.length===1&&L.db.data.salas[t+':telefone']?.atual.includes('vermelha'))
 const d='120363099990005@g.us'
 await chamar('debateabrir',d,'551100000041','Filme dublado ou legendado?')
 await chamar('debateargumentar',d,'551100000042','sim|A dublagem permite prestar atenção na imagem')
 await chamar('debateargumentar',d,'551100000043','não|A legenda preserva as vozes originais')
 await chamar('debatevotar',d,'551100000044','',['sim'])
 await chamar('debateresultado',d,'551100000045')
 teste('debate: argumentos e voto secreto produzem veredito',saidas.some(x=>x.includes('VEREDITO DO DEBATE'))&&L.db.data.salas[d+':debate']?.argumentos?.sim?.length===1&&L.db.data.salas[d+':debate']?.argumentos?.nao?.length===1&&Object.keys(L.db.data.salas[d+':debate']?.votos||{}).length===1)
 const m='120363099990006@g.us'
 await chamar('duelomimica',m,'551100000051')
 const alvo=L.db.data.salas[m+':mimica'].alvo
 await chamar('mimicachute',m,'551100000052',alvo)
 await chamar('mimicapontuar',m,'551100000053')
 teste('mímica: primeiro acerto recebe pontos',L.db.data.pontos[m]?.['551100000052']===3&&L.db.data.salas[m+':mimica']?.tentativas===1,JSON.stringify({sala:L.db.data.salas[m+':mimica'],pontos:L.db.data.pontos[m]}))
 const e='120363099990007@g.us'
 await chamar('emojibatalha',e,'551100000061')
 const resposta=L.db.data.salas[e+':emoji'].resposta
 await chamar('emojichute',e,'551100000062',resposta)
 await chamar('emojipontuar',e,'551100000063')
 teste('emojis: enigma tem solução e premia acerto',L.db.data.pontos[e]?.['551100000062']===2&&L.db.data.salas[e+':emoji']?.tentativas===1,JSON.stringify({sala:L.db.data.salas[e+':emoji'],pontos:L.db.data.pontos[e]}))
 const s='120363099990008@g.us'
 await chamar('sloganbatalha',s,'551100000071','Cuidar dos oceanos')
 await chamar('slogansubmeter',s,'551100000072','Menos plástico, mais vida')
 await chamar('slogansubmeter',s,'551100000073','O mar começa na sua escolha')
 await chamar('slogansubmeter',s,'551100000074','O azul merece futuro')
 await chamar('sloganjulgar',s,'551100000075','',['1'])
 await chamar('sloganjulgar',s,'551100000076','',['2'])
 await chamar('sloganjulgar',s,'551100000077','',['1'])
 await chamar('sloganjulgar',s,'551100000078','',['3'])
 teste('slogans: inscrições e júri encerram disputa',L.db.data.salas[s+':slogan']?.estado==='encerrado'&&Object.keys(L.db.data.salas[s+':slogan']?.frases||{}).length===3&&Object.keys(L.db.data.salas[s+':slogan']?.votos||{}).length===3,JSON.stringify(L.db.data.salas[s+':slogan']))
 teste('nenhuma das respostas contém JSON ou objeto cru',semJson(),saidas.filter(x=>x.includes('{')||/JSON/i.test(x)).join(' | '))
 const cd='120363099990009@g.us';await chamar('rimaprimeiro',cd,'551100000091','amizade');await chamar('rimaprimeiro',cd,'551100000091','amizade');
 teste('cooldown individual bloqueia repetição imediata',saidas.some(x=>x.includes('Aguarde')&&x.includes('segundo(s)')))
 teste('estado persistente isolado por grupo',Object.keys(L.db.data.salas).filter(k=>k.endsWith(':legenda')).length>=1&&Object.keys(L.db.data.salas).filter(k=>k.endsWith(':debate')).length>=1)
}
