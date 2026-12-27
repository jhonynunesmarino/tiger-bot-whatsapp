// Extensão operacional do menu estoque: registros tipados, isolados por grupo e persistidos.
const O=require('../../lib/operacoes')
const nomes=[["lote","Lotes e rastreabilidade"],["validade","Validade e vencimento"],["garantia","Garantias de produtos"],["devolucao","Devoluções ao fornecedor"],["inventario_ciclico","Contagens cíclicas"],["localizacao","Endereços de armazenagem"],["kits","Kits e composição"],["avaria","Avarias e perdas"],["transferencia","Transferências entre locais"],["reabastecimento","Ordens de reposição"]]
const prefixo='extestoque'
const comandos=[]
for(const [tipo,rotulo] of nomes){
 const base=prefixo+tipo.replace(/_/g,'')
 comandos.push({name:base+'add',categoria:'estoque',groupOnly:true,description:'Registra '+rotulo.toLowerCase()+'.',run:async(_sock,_msg,ctx)=>{if(!ctx.isGroup)return ctx.reply('Use este recurso em um grupo.');const a=ctx.args||[];if(!a[0])return ctx.reply('Informe um título. Ex.: '+ctx.prefix+base+'add <título> [detalhes]');const r=O.create('estoque',ctx.from,String(ctx.senderId||''),tipo,a[0],a.slice(1).join(' '));return ctx.reply(r.ok?'✅ '+r.mensagem:'❌ '+r.erro)}})
 comandos.push({name:base+'s',categoria:'estoque',groupOnly:true,description:'Lista '+rotulo.toLowerCase()+' cadastrados no grupo.',run:async(_sock,_msg,ctx)=>{if(!ctx.isGroup)return ctx.reply('Use este recurso em um grupo.');const r=O.list('estoque',ctx.from,tipo);if(!r.ok)return ctx.reply('❌ '+r.erro);return ctx.reply(r.itens.length?r.itens.map(x=>x.id+' · '+x.title+' ['+x.status+']').join('\\n'):'Nenhum registro cadastrado.')}})
}
module.exports=comandos
