const P=require('../../lib/pagamentos')
const identidade=require('../../lib/identidade')
const configPath=require('path').join(process.cwd(),'configurações','configurações.json')
const config=()=>require(configPath)
async function imagemDoComprovante(sock,msg){
 const m=msg?.message?.imageMessage
 if(!m)return null
 const {downloadContentFromMessage}=require('@itsliaaa/baileys')
 const stream=await downloadContentFromMessage(m,'image'),chunks=[]
 for await(const chunk of stream)chunks.push(Buffer.from(chunk))
 return Buffer.concat(chunks)
}
module.exports={
 name:'planos',aliases:['aluguel','alugar','alg'],categoria:'geral',description:'Contratação e administração de aluguel e Premium por Pix',
 run:async(sock,msg,ctx)=>{
  const [acao,arg1,arg2]=ctx.args
  const sub=String(acao||'').toLowerCase()
  if(sub==='contratar'){
   const tipo=String(arg1||'premium').toLowerCase(),dias=Number(arg2||30)
   if(!P.pix())return ctx.reply('⚠️ O Pix ainda não foi configurado pelo dono. Tente novamente mais tarde.')
   try{
    const pedido=P.criarPedido({usuario:ctx.senderId,chat:ctx.from,tipo,dias,nome:ctx.pushname})
    const valor=P.db.data.precos?.[tipo]||'consulte o dono'
    await ctx.reply('🧾 *PEDIDO DE '+tipo.toUpperCase()+'*\nCódigo: *'+pedido.id+'*\nPrazo: '+dias+' dias\nValor: '+valor+'\nPix: '+P.pix()+'\n\nApós pagar, envie o comprovante como imagem com a legenda:\n*'+ctx.prefix+'planos comprovante '+pedido.id+'*\nA liberação ocorre após conferência manual do dono. Não há cobrança automática.')
    const donos=[].concat(config().numerodono||[]).filter(Boolean)
    for(const d of donos)try{await sock.sendMessage(String(d).replace(/\D/g,'')+'@s.whatsapp.net',{text:'🛒 Novo pedido '+pedido.id+' · '+tipo+' · '+dias+' dias · '+ctx.pushname+' ('+ctx.senderId+').'})}catch{}
   }catch(e){return ctx.reply('❌ '+e.message)}
   return
  }
  if(sub==='comprovante'){
   const id=String(arg1||'').toUpperCase(),p=P.db.data.pedidos[id]
   if(!p||p.usuario!==ctx.senderId)return ctx.reply('❌ Pedido não encontrado para sua conta.')
   let buffer
   try{buffer=await imagemDoComprovante(sock,msg)}catch(e){return ctx.reply('❌ Não consegui ler a imagem. Envie novamente como foto.')}
   if(!buffer)return ctx.reply('Envie o comando na legenda de uma foto do comprovante.')
   const atualizado=P.anexarComprovante(id,ctx.senderId,{tipo:'imagem'})
   if(!atualizado)return ctx.reply('❌ Este pedido não está aguardando comprovante.')
   const donos=[].concat(config().numerodono||[]).filter(Boolean)
   for(const d of donos){
    const jid=String(d).replace(/\D/g,'')+'@s.whatsapp.net'
    await sock.sendMessage(jid,{image:buffer,caption:'🧾 Comprovante do pedido '+id+'\nPlano: '+p.tipo+' · '+p.dias+' dias\nCliente: '+p.nome+' ('+p.usuario+')\nConfira no banco antes de aprovar.\n#planos aprovar '+id})
   }
   return ctx.reply('✅ Comprovante encaminhado ao dono para conferência. O plano ainda não foi liberado.')
  }
  if(sub==='status'){
   const p=P.statusPremium(ctx.senderId)
   return ctx.reply(p?'👑 Premium ativo até '+new Date(p.ate).toLocaleString('pt-BR')+'.':'Você não tem Premium ativo.')
  }
  if(!ctx.isDono)return ctx.reply('👑 *PLANOS*\n#planos contratar aluguel 30 (no grupo)\n#planos contratar premium 30 (no privado)\n#planos comprovante ID (na legenda da foto)\n#planos status')
  if(sub==='pix'){
   try{P.configurarPix(ctx.args.slice(1).join(' '));return ctx.reply('✅ Chave Pix atualizada na configuração local.')}
   catch(e){return ctx.reply('❌ Não foi possível atualizar a configuração: '+e.message)}
  }
  if(sub==='preco'){
   const tipo=String(arg1||'').toLowerCase(),valor=ctx.args.slice(2).join(' ').slice(0,80)
   if(!['aluguel','premium'].includes(tipo)||!valor)return ctx.reply('Use #planos preco aluguel R$ 20/mês ou #planos preco premium R$ 10/mês.')
   P.db.data.precos=P.db.data.precos||{};P.db.data.precos[tipo]=valor;P.db.salvar();return ctx.reply('✅ Preço de '+tipo+' atualizado: '+valor)
  }
  if(sub==='pendentes'){
   const lista=P.pendentes()
   return ctx.reply('📋 *PEDIDOS PENDENTES*\n'+(lista.length?lista.map(p=>p.id+' · '+p.tipo+' · '+p.dias+' dias · '+p.estado+' · '+p.usuario).join('\n'):'Nenhum pedido pendente.'))
  }
  if(sub==='aprovar'){
   try{const p=P.aprovar(String(arg1||'').toUpperCase());if(!p)return ctx.reply('❌ Pedido não está aguardando aprovação.');await sock.sendMessage(identidade.jidDe(p.usuario)||p.usuario+'@s.whatsapp.net',{text:'✅ Pagamento conferido pelo dono. '+(p.tipo==='premium'?'Seu Premium':'O aluguel do grupo')+' foi liberado por '+p.dias+' dias.'});return ctx.reply('✅ Pedido '+p.id+' aprovado e licença ativada por '+p.dias+' dias.')}
   catch(e){return ctx.reply('❌ Aprovação falhou: '+e.message)}
  }
  if(sub==='recusar'){
   const p=P.recusar(String(arg1||'').toUpperCase(),ctx.args.slice(2).join(' ')||'Comprovante não confirmado')
   if(!p)return ctx.reply('❌ Pedido não encontrado ou já finalizado.')
   await sock.sendMessage(identidade.jidDe(p.usuario)||p.usuario+'@s.whatsapp.net',{text:'❌ O comprovante do pedido '+p.id+' não foi aprovado. Motivo: '+p.motivo})
   return ctx.reply('Pedido recusado.')
  }
  return ctx.reply('👑 *ADMINISTRAÇÃO DE PLANOS*\n#planos pix CHAVE\n#planos preco aluguel VALOR\n#planos preco premium VALOR\n#planos pendentes\n#planos aprovar ID\n#planos recusar ID motivo')
 }
}
