const path=require('path')
const {teste,secao}=require('./_helpers')
module.exports=async(_handler,R)=>{
 const extras=require(path.join(R,'src/commands/extras/etapa3-diversao.js'))
 const commands=require(path.join(R,'src/commands'))
 const menus=require(path.join(R,'src/lib/menus'))
 const nomes=extras.map(c=>c.name)
 secao('RPG original — etapa 3 de diversão')
 teste('99 comandos originais relevantes integrados',extras.length===99,String(extras.length))
 teste('nomes canônicos únicos, sem aliases contabilizados',new Set(nomes).size===extras.length)
 teste('todos os extras estão no registro executável',nomes.every(n=>commands[n]&&commands[n].name===n&&typeof commands[n].run==='function'))
 teste('nenhum gerador de nome comercial foi importado',!nomes.includes('nomeempresa'))
 teste('extras estão classificados em diversão ou minijogos',extras.every(c=>['brincadeiras','minijogos'].includes(c.categoria)))
 teste('menu lista todos os extras integrados',nomes.every(n=>menus.comandosCitados().includes(n)))
 const saida=[]
 const ctx={from:'120363000000000000@g.us',senderId:'5511999990000',pushname:'Jogador',prefix:'#',text:'',body:'#gostosura',participants:[],reply:async t=>{saida.push(String(t));return true}}
 await commands.gostosura.run(null,null,ctx)
 teste('medidor recreativo produz percentual',/\b\d{1,3}%/.test(saida.pop()||''))
 ctx.body='#charada';ctx.text=''
 await commands.charada.run(null,null,ctx)
 teste('charada abre desafio e orienta resposta',saida.pop()?.includes('#rsp'))
 ctx.body='#entregarresposta';ctx.text=''
 await commands.entregarresposta.run(null,null,ctx)
 teste('resposta pode ser revelada e encerra rodada',/A resposta era/.test(saida.pop()||''))
 ctx.body='#numero 1 10';ctx.text='1 10'
 await commands.numero.run(null,null,ctx)
 const numero=saida.pop()||''
 teste('sorteio numérico respeita limites informados',/(?:🎲\s*)?(?:[1-9]|10)$/.test(numero))
 ctx.body='#cacaniquel';ctx.text=''
 await commands.cacaniquel.run(null,null,ctx)
 teste('caça-níquel é recreativo e não envolve apostas',/🎰/.test(saida.pop()||''))
}
