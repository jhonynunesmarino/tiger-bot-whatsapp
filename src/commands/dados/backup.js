const B=require('../../lib/backup')
module.exports={
 name:'backup',categoria:'dados',ownerOnly:true,description:'Backup ZIP e restauração dos dados',
 run:async(sock,msg,ctx)=>{
  const sub=(ctx.args[0]||'status').toLowerCase()
  if(sub==='agora'||sub==='criar'){
   try{const b=B.criar();const removidos=B.reter(B.retencao());return ctx.reply('✅ Backup criado: '+b.nome+'\n📦 '+b.arquivos+' arquivos · '+b.tamanho+' bytes\n🧹 '+removidos+' backup(s) antigo(s) removido(s).')}
   catch(e){return ctx.reply('❌ Falha no backup: '+e.message)}
  }
  if(sub==='listar'||sub==='status'){
   const lista=B.listar()
   return ctx.reply('💾 *BACKUPS*\nAutomático: diário · retenção: '+B.retencao()+' cópia(s).\nSessão WhatsApp (database/nero-qr) é excluída por segurança.\n'+(lista.length?lista.map((x,i)=>(i+1)+'. '+x.nome+' · '+x.tamanho+' bytes').join('\n'):'Nenhum backup criado ainda.')+'\n\nCriar: #backup agora\nRetenção: #backup retencao 1..50\nRestaurar: #backup restaurar NOME.zip')
  }
  if(sub==='restaurar'){
   const nome=ctx.args[1]
   if(!nome)return ctx.reply('Informe o nome completo listado em #backup listar.')
   try{return ctx.reply('⚠️ Restauração concluída: '+B.restaurar(nome)+' arquivo(s). Reinicie o bot para recarregar os dados em memória. A sessão WhatsApp não foi alterada.')}
   catch(e){return ctx.reply('❌ Restauração não realizada: '+e.message)}
  }
  if(sub==='retencao'){
   try{return ctx.reply('✅ Retenção configurada para '+B.definirRetencao(ctx.args[1])+' cópia(s).')}catch(e){return ctx.reply('❌ '+e.message)}
  }
  return ctx.reply('💾 *BACKUP DO BOT*\n#backup status\n#backup agora\n#backup listar\n#backup retencao 1..50\n#backup restaurar NOME.zip')
 }
}
