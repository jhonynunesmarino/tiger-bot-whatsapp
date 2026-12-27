// Extensão operacional do menu financas: registros tipados, isolados por grupo e persistidos.
const O=require('../../lib/operacoes')
const nomes=[["centro_custo","Centros de custo"],["adiantamento","Adiantamentos a colaboradores"],["reembolso","Solicitações de reembolso"],["nota_fiscal","Referências de notas fiscais"],["comprovante","Comprovantes financeiros"],["auditoria","Registros de auditoria financeira"],["divida","Obrigações e parcelamentos"],["ativo","Ativos e bens patrimoniais"],["previsao","Previsões de fluxo de caixa"],["fechamento","Fechamentos mensais"]]
const prefixo='extfinancas'
const comandos=[]
for(const [tipo,rotulo] of nomes){
 const base=prefixo+tipo.replace(/_/g,'')
 comandos.push({name:base+'add',categoria:'financas',groupOnly:true,description:'Registra '+rotulo.toLowerCase()+'.',run:async(_sock,_msg,ctx)=>{if(!ctx.isGroup)return ctx.reply('Use este recurso em um grupo.');const a=ctx.args||[];if(!a[0])return ctx.reply('Informe um título. Ex.: '+ctx.prefix+base+'add <título> [detalhes]');const r=O.create('financas',ctx.from,String(ctx.senderId||''),tipo,a[0],a.slice(1).join(' '));return ctx.reply(r.ok?'✅ '+r.mensagem:'❌ '+r.erro)}})
 comandos.push({name:base+'s',categoria:'financas',groupOnly:true,description:'Lista '+rotulo.toLowerCase()+' cadastrados no grupo.',run:async(_sock,_msg,ctx)=>{if(!ctx.isGroup)return ctx.reply('Use este recurso em um grupo.');const r=O.list('financas',ctx.from,tipo);if(!r.ok)return ctx.reply('❌ '+r.erro);return ctx.reply(r.itens.length?r.itens.map(x=>x.id+' · '+x.title+' ['+x.status+']').join('\\n'):'Nenhum registro cadastrado.')}})
}
module.exports=comandos
