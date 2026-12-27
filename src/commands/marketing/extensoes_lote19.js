// Extensão operacional do menu marketing: registros tipados, isolados por grupo e persistidos.
const O=require('../../lib/operacoes')
const nomes=[["calendario","Publicações do calendário editorial"],["criativo","Peças criativas e versões"],["briefing","Briefings de campanha"],["parceria","Parcerias e permutas"],["influenciador","Criadores parceiros"],["evento","Ações promocionais presenciais"],["experimento","Experimentos A/B planejados"],["metricas","Medições de campanha"],["reclamacao","Feedback e reclamações recebidas"],["recompensa","Resgates de fidelidade"]]
const prefixo='extmarketing'
const comandos=[]
for(const [tipo,rotulo] of nomes){
 const base=prefixo+tipo.replace(/_/g,'')
 comandos.push({name:base+'add',categoria:'marketing',groupOnly:true,description:'Registra '+rotulo.toLowerCase()+'.',run:async(_sock,_msg,ctx)=>{if(!ctx.isGroup)return ctx.reply('Use este recurso em um grupo.');const a=ctx.args||[];if(!a[0])return ctx.reply('Informe um título. Ex.: '+ctx.prefix+base+'add <título> [detalhes]');const r=O.create('marketing',ctx.from,String(ctx.senderId||''),tipo,a[0],a.slice(1).join(' '));return ctx.reply(r.ok?'✅ '+r.mensagem:'❌ '+r.erro)}})
 comandos.push({name:base+'s',categoria:'marketing',groupOnly:true,description:'Lista '+rotulo.toLowerCase()+' cadastrados no grupo.',run:async(_sock,_msg,ctx)=>{if(!ctx.isGroup)return ctx.reply('Use este recurso em um grupo.');const r=O.list('marketing',ctx.from,tipo);if(!r.ok)return ctx.reply('❌ '+r.erro);return ctx.reply(r.itens.length?r.itens.map(x=>x.id+' · '+x.title+' ['+x.status+']').join('\\n'):'Nenhum registro cadastrado.')}})
}
module.exports=comandos
