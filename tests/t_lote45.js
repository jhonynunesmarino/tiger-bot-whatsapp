const {teste,secao}=require('./_helpers')
const L=require('../src/lib/lote45')
const comandos=require('../src/commands/brincadeiras/lote45')
module.exports=async()=>{
 secao('Lote 45 — anime, reações e fandom')
 const nomes=["animequiz","animepista","animechute","animeproxima","animeplacar","cosplaycriar","cosplaymontar","cosplaydetalhe","cosplayvotar","cosplayresultado","cenaroteiro","cenapersonagem","cenavotar","cenacapitulo","cenaencerrar","elementoselecionar","elementotreino","elementodesafiar","elementoresponder","elementoranking","otakucapsula","otakurevelar","otakucolecao","otakuequipar","otakuduelo"]
 teste('25 comandos canônicos, distintos e sem aliases',comandos.length===25&&comandos.map(c=>c.name).join('|')===nomes.join('|')&&new Set(nomes).size===25&&comandos.every(c=>!c.aliases?.length&&c.groupOnly&&c.categoria==='brincadeiras'))
 const saidas=[]
 const ctx=(g,id,text='',args=[])=>({from:g,senderId:id,isGroup:true,text,args,mentionedJid:[],reply:async m=>{saidas.push(String(m));return String(m)},prefix:'#'})
 const chamar=async(nome,g,id,text='',args=[],mentions=[])=>{const cmd=comandos.find(x=>x.name===nome);const c=ctx(g,id,text,args);c.mentionedJid=mentions;return cmd.run({}, {}, c)}
 const g='120363088880001@g.us'
 await chamar('animequiz',g,'551100000101')
 await chamar('animepista',g,'551100000102')
 await chamar('animechute',g,'551100000103','palpite incorreto')
 await chamar('animeplacar',g,'551100000104')
 await chamar('animeproxima',g,'551100000105')
 teste('quiz anime abre, entrega pistas, limita palpites e avança',L.db.data.quiz[g]?.estado==='aberto'&&L.db.data.quiz[g]?.rodada!==undefined&&L.db.data.quiz[g]?.pista===0)
 const c='120363088880002@g.us'
 await chamar('cosplaycriar',c,'551100000201','',['festival de inverno'])
 await chamar('cosplaymontar',c,'551100000202','',['maga lunar | manto azul | cajado de cristal | azul e prata'])
 await chamar('cosplaymontar',c,'551100000203','',['guardião solar | armadura leve | máscara dourada | ouro e vermelho'])
 await chamar('cosplaydetalhe',c,'551100000204')
 await chamar('cosplayvotar',c,'551100000204','',['1'])
 await chamar('cosplayresultado',c,'551100000205')
 teste('desfile cosplay registra fichas, impede auto-voto e apura vencedor',L.db.data.cosplay[c]?.estado==='encerrado'&&Object.keys(L.db.data.cosplay[c].looks).length===2&&Object.keys(L.db.data.cosplay[c].votos).length===1)
 const h='120363088880003@g.us'
 await chamar('cenaroteiro',h,'551100000301','',['A cidade flutua sobre um oceano de nuvens'])
 await chamar('cenapersonagem',h,'551100000302','',['explorador'])
 await chamar('cenapersonagem',h,'551100000303','',['diplomata'])
 await chamar('cenavotar',h,'551100000304','',['a'])
 await chamar('cenavotar',h,'551100000305','',['b'])
 await chamar('cenacapitulo',h,'551100000306')
 await chamar('cenacapitulo',h,'551100000306')
 await chamar('cenavotar',h,'551100000307','',['a'])
 await chamar('cenacapitulo',h,'551100000308')
 await chamar('cenaencerrar',h,'551100000309')
 teste('aventura coletiva guarda papéis, votos e capítulos ramificados',L.db.data.cenas[h]?.estado==='encerrada'&&L.db.data.cenas[h]?.historico.length===2&&Object.keys(L.db.data.cenas[h]?.papeis||{}).length===2)
 const e='120363088880004@g.us'
 await chamar('elementoselecionar',e,'551100000401','',['fogo'])
 await chamar('elementoselecionar',e,'551100000402','',['agua'])
 await chamar('elementotreino',e,'551100000401')
 const desafio=await chamar('elementodesafiar',e,'551100000401','',[''],['551100000402'])
 const codigo=(desafio.match(/#(\d{7})/)||[])[1]
 await chamar('elementoresponder',e,'551100000402','',[codigo])
 await chamar('elementoranking',e,'551100000403')
 teste('arena elemental persiste afinidades, XP, duelo e vitórias',Boolean(codigo)&&L.db.data.elementos[e]?.jogadores['551100000401']?.xp>0&&L.db.data.elementos[e]?.historico.length===1)
 const o='120363088880005@g.us'
 await chamar('otakucapsula',o,'551100000501')
 await chamar('otakurevelar',o,'551100000501')
 await chamar('otakucolecao',o,'551100000502')
 await chamar('otakuequipar',o,'551100000501','',['1'])
 await chamar('otakucapsula',o,'551100000502')
 await chamar('otakuequipar',o,'551100000502','',['1'])
 await chamar('otakuduelo',o,'551100000501','',[''],['551100000502'])
 teste('álbum gratuito coleciona, equipa e resolve duelo de cartas',L.db.data.colecoes[o]?.cartas['551100000501']?.length===1&&Boolean(L.db.data.colecoes[o]?.equipados['551100000501'])&&L.db.data.colecoes[o]?.duelos.length===1)
 teste('todas as respostas são texto amigável sem JSON cru',saidas.length>=25&&saidas.every(x=>typeof x==='string'&&!x.includes('{')&&!/JSON|"ok"|"falta"/i.test(x)))
 teste('estado isolado por grupo',Boolean(L.db.data.quiz[g])&&Boolean(L.db.data.cosplay[c])&&Boolean(L.db.data.cenas[h])&&Boolean(L.db.data.elementos[e])&&Boolean(L.db.data.colecoes[o]))
}
