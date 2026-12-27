const path=require('path'),{teste,secao}=require('./_helpers')
module.exports=async(_h,R)=>{
 const c=require(path.join(R,'src/commands')),l=c[Symbol.for('garcom.lista')]||[],n=l.map(x=>x.name)
 secao('Qualidade do catálogo e moderação')
 const duplicados=n.filter((x,i)=>n.indexOf(x)!==i);teste('registro sem nomes canônicos repetidos',duplicados.length===0,[...new Set(duplicados)].join(','))
 const aliasInvalidos=[];for(const x of l)for(const a of x.aliases||[])if(c[a]!==c[x.name])aliasInvalidos.push(x.name+':'+a)
 teste('aliases apontam apenas para o comando original',aliasInvalidos.length===0,aliasInvalidos.join(','))
 const m=require(path.join(R,'src/lib/menus')),fantasmas=m.comandosCitados().filter(x=>!c[x]);teste('menus não anunciam comandos inexistentes',fantasmas.length===0,fantasmas.join(','))
 const repetidos=[];for(const [pagina,menu] of Object.entries(m.MENUS)){const itens=[...(menu.itens||[]),...(menu.grupos||[]).flatMap(([,xs])=>xs)],nomes=itens.map(([cmd])=>cmd.trim().toLowerCase()).filter(x=>!x.startsWith('menu ')),dup=nomes.filter((x,i)=>nomes.indexOf(x)!==i);if(dup.length)repetidos.push(pagina+':'+[...new Set(dup)].join(','))}
 teste('nenhuma entrada repetida dentro da mesma página do menu',repetidos.length===0,repetidos.join('; '))
 const M=require(path.join(R,'src/lib/moderacao-grupo')),id='5511999990000-1@g.us',alvo='5511999990001'
 teste('advertências limitadas a três',M.adicionarAdvertencia(id,alvo)===1&&M.adicionarAdvertencia(id,alvo)===2&&M.adicionarAdvertencia(id,alvo)===3&&M.adicionarAdvertencia(id,alvo)===3);M.zerarAdvertencias(id,alvo)
 teste('anti-flood valida limites',!M.configurarFlood(id,true,2,10)&&M.configurarFlood(id,true,5,10))
 teste('filtro normaliza acentos',M.editarPalavra(id,'adicionar','palavrão')&&M.grupo(id).palavras.lista.includes('palavrao'))
 M.configurarPalavras(id,true);let apagou=false;await M.aoMensagem({sendMessage:async(_jid,x)=>{if(x.delete)apagou=true}},{key:{remoteJid:id,id:'msg-1'}},{from:id,senderId:alvo,isAdmin:false,isDono:false,body:'isso é palavrão'})
 teste('filtro remove mensagem de participante',apagou);M.zerarAdvertencias(id);M.configurarPalavras(id,false);M.configurarFlood(id,false,5,10)
 const ns=['remover','promover','rebaixar','advertir','advertencias','zeraradvertencias','fechargrupo','abrirgrupo','marcar','antiflood','antipalavrao','palavrao','despedida']
 teste('comandos administrativos têm implementação executável',ns.every(x=>c[x]&&typeof c[x].run==='function'))
 let payload=null
 const participantes=Array.from({length:30},(_,i)=>({id:'551100000'+String(i).padStart(4,'0')+'@s.whatsapp.net',admin:i===0?'admin':null}))
 await c.marcar.run({sendMessage:async(_jid,p)=>{payload=p}},{},{from:id,participants:participantes,text:'Aviso geral',isGroup:true,isAdmin:true,isDono:false,isBotAdmin:true,reply:async()=>{}})
 teste('marcar inclui admins e limita a 25 participantes',payload?.mentions?.length===25&&payload.mentions[0]===participantes[0].id)
}
