// Lote 20: consulta detalhada e edição controlada dos registros do lote 19.
// Cada comando opera no grupo atual; a camada de operações valida autoria e permissões.
const O=require('../../lib/operacoes')
const tipos=[["coleta","Coletas programadas"],["ocorrencia","Ocorrências de transporte"],["devolucao","Logística reversa"],["janela","Janelas de recebimento"],["documento","Documentos de transporte"],["combustivel","Abastecimentos da frota"],["pedagio","Despesas de pedágio"],["temperatura","Registros de temperatura da carga"],["embalagem","Embalagens retornáveis"],["avaria","Avarias em trânsito"]]
const comandos=[]
for(const [tipo,rotulo] of tipos){
 const base='extlogistica'+tipo.replace(/_/g,'')
 comandos.push({name:base+'ver',categoria:'logistica',groupOnly:true,description:'Consulta '+rotulo.toLowerCase()+' pelo ID: #'+base+'ver <id>.',run:async(_sock,_msg,ctx)=>{if(!ctx.isGroup)return ctx.reply('Use este recurso em um grupo.');const a=ctx.args||[];if(!a[0])return ctx.reply('Informe o ID. Ex.: '+ctx.prefix+base+'ver ABC-00001');const r=O.execute('logistica','get',tipo,ctx.from,String(ctx.senderId||''),a,Boolean(ctx.isAdmin||ctx.isDono));if(!r.ok)return ctx.reply('❌ '+r.erro);const x=r.item;return ctx.reply('📄 *'+rotulo+'*\\nID: '+x.id+'\\nTítulo: '+x.title+'\\nEstado: '+x.status+'\\nResponsável: '+(x.assignee||'—')+'\\nPrioridade: '+x.priority+'\\nPrazo: '+(x.due||'—')+'\\nDetalhes: '+(x.details||'—'))}})
 comandos.push({name:base+'editar',categoria:'logistica',groupOnly:true,description:'Edita campos permitidos do registro de '+rotulo.toLowerCase()+': #'+base+'editar <id> <campo> <valor>.',run:async(_sock,_msg,ctx)=>{if(!ctx.isGroup)return ctx.reply('Use este recurso em um grupo.');const a=ctx.args||[];if(a.length<3)return ctx.reply('Uso: '+ctx.prefix+base+'editar <id> <campo> <valor>. Campos: title, details, priority, due, department, location, score, category, reference.');const r=O.execute('logistica','edit',tipo,ctx.from,String(ctx.senderId||''),a,Boolean(ctx.isAdmin||ctx.isDono));return ctx.reply(r.ok?'✅ '+rotulo+' atualizado ('+r.item.id+').':'❌ '+r.erro)}})
}
module.exports=comandos
