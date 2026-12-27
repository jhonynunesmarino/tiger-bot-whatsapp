// Extensão operacional do menu crm: registros tipados, isolados por grupo e persistidos.
const O=require('../../lib/operacoes')
const nomes=[["interacao","Interações e contatos realizados"],["proposta","Propostas comerciais"],["visita","Visitas comerciais"],["indicacao","Indicações recebidas"],["consentimento","Comprovantes de consentimento"],["preferencia","Preferências de contato"],["concorrente","Informações de concorrentes"],["motivo_perda","Motivos de perda de oportunidades"],["posvenda","Acompanhamentos de pós-venda"],["renovacao","Renovações de relacionamento"]]
const prefixo='extcrm'
const comandos=[]
for(const [tipo,rotulo] of nomes){
 const base=prefixo+tipo.replace(/_/g,'')
 comandos.push({name:base+'add',categoria:'crm',groupOnly:true,description:'Registra '+rotulo.toLowerCase()+'.',run:async(_sock,_msg,ctx)=>{if(!ctx.isGroup)return ctx.reply('Use este recurso em um grupo.');const a=ctx.args||[];if(!a[0])return ctx.reply('Informe um título. Ex.: '+ctx.prefix+base+'add <título> [detalhes]');const r=O.create('crm',ctx.from,String(ctx.senderId||''),tipo,a[0],a.slice(1).join(' '));return ctx.reply(r.ok?'✅ '+r.mensagem:'❌ '+r.erro)}})
 comandos.push({name:base+'s',categoria:'crm',groupOnly:true,description:'Lista '+rotulo.toLowerCase()+' cadastrados no grupo.',run:async(_sock,_msg,ctx)=>{if(!ctx.isGroup)return ctx.reply('Use este recurso em um grupo.');const r=O.list('crm',ctx.from,tipo);if(!r.ok)return ctx.reply('❌ '+r.erro);return ctx.reply(r.itens.length?r.itens.map(x=>x.id+' · '+x.title+' ['+x.status+']').join('\\n'):'Nenhum registro cadastrado.')}})
}
module.exports=comandos
