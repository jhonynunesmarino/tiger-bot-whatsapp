// Lote 22 — fluxos persistentes de comunidade, jogo, suporte e comércio.
const { criarStore } = require('./store')
const catalogo = require('./lote22-catalogo')
const J = require('./jogador')
const E = require('./rpg/economia')
const ITENS = require('./rpg/conteudo-rpg').ITENS
const db = criarStore('lote22', { registros:{}, sequencias:{}, historico:[] })
const privados = new Set(['perfil','utilidades'])
const globais = new Set(['geral'])
const prefixos = { avisos:'AV',janelas_manutencao:'MN',bloqueios_bot:'BL',cotas_uso:'CT',verificacoes_membros:'VF',notas_administracao:'NA',politicas_advertencia:'PA',escalas_admin:'EA',amizades:'AM',metas_pessoais:'MP',selos_pessoais:'SL',diario_pessoal:'DP',receitas_craft:'RC',ordens_craft:'OC',missoes_guilda:'MG',treinos_pet:'TP',leiloes_itens:'LI',listas_desejos:'LD',propostas_troca:'PT',colecoes_itens:'CI',desafios_semanais:'DS',chefes_mundiais:'CM',temporadas_jogos:'TJ',copas_minijogos:'CJ',equipes_diversao:'ED',cacacas_tesouro:'CTE',salas_trivia:'ST',concursos_midia:'CO',atalhos_pessoais:'AP',prompts_favoritos:'PF',notas_rapidas:'NR',metadados_arquivos:'MA',chamados_suporte:'CH',respostas_padrao:'RP',politicas_sla:'PS',escalacoes_suporte:'ES',catalogo_produtos:'PR',carrinhos_compra:'CA',pedidos_comerciais:'PD',cupons_comerciais:'CC' }
const responder=(ctx,t)=>ctx.reply(String(t))
const hoje=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'})
const texto=ctx=>String((ctx.args||[]).join(' ')||'').trim()
const idUsuario=ctx=>String(ctx.senderId||'')
const escopo=(area,ctx,recurso)=>recurso==='amizades'?'amizades_global':globais.has(area)?'global':privados.has(area)?idUsuario(ctx):String(ctx.from||idUsuario(ctx))
const lista=(area,scope,recurso)=>{db.data.registros[scope]=db.data.registros[scope]||{};db.data.registros[scope][recurso]=db.data.registros[scope][recurso]||[];return db.data.registros[scope][recurso]}
const registrar=(nome,scope,recurso,autor,titulo,detalhe,extra={})=>{
 const chave=scope+':'+recurso,seq=(db.data.sequencias[chave]||0)+1;db.data.sequencias[chave]=seq
 const id=(prefixos[recurso]||'R')+'-'+String(seq).padStart(4,'0'),agora=Date.now()
 const item={id,recurso,titulo:String(titulo).slice(0,120),detalhe:String(detalhe||'').slice(0,1200),status:'aberto',autor:String(autor),criado:agora,atualizado:agora,participantes:[],historico:[{acao:'criado',por:String(autor),em:agora}],...extra}
 lista('',scope,recurso).unshift(item);db.data.historico.unshift({comando:nome,escopo:scope,registro:id,por:String(autor),em:agora});db.data.historico=db.data.historico.slice(0,1000);db.salvar();return item
}
const achar=(scope,recurso,id)=>lista('',scope,recurso).find(x=>x.id===String(id||'').toUpperCase())
const atualizar=(item,acao,por,detalhe)=>{item.atualizado=Date.now();item.historico=item.historico||[];item.historico.unshift({acao,por:String(por),detalhe:String(detalhe||'').slice(0,240),em:item.atualizado});item.historico=item.historico.slice(0,80);db.salvar()}
const autorizado=(item,ctx)=>item.autor===idUsuario(ctx)||ctx.isAdmin||ctx.isDono
const formatar=x=>'#'+x.id+' · '+x.titulo+' ['+x.status+']'
const metadados=(nome)=>{for(const [area,defs] of Object.entries(catalogo)){const d=defs.find(x=>x[0]===nome);if(d)return {area,nome:d[0],recurso:d[1],acao:d[2],descricao:d[3]}}return null}
function validarCriacao(nome,recurso,partes){
 const titulo=String(partes[0]||'').trim(),detalhe=String(partes.slice(1).join(' | ')||'').trim()
 if(!titulo||titulo.length>120||detalhe.length>1200)return {erro:'Informe título (1-120 caracteres) e detalhe opcional (até 1.200).'}
 if(recurso==='bloqueios_bot'&&!/^\d{5,20}$/.test(titulo))return {erro:'Para bloqueio do bot, informe somente o número do usuário.'}
 if(recurso==='amizades'&&!/^\d{5,20}$/.test(titulo))return {erro:'Informe o número de WhatsApp do usuário para solicitar amizade.'}
 if(recurso==='cotas_uso'){const n=Number(partes[1]);if(!Number.isInteger(n)||n<1||n>1000000)return {erro:'Cota exige formato recurso | limite inteiro entre 1 e 1.000.000.'}}
 if(recurso==='catalogo_produtos'){const preco=Number(partes[1]),estoque=Number(partes[2]);if(!Number.isFinite(preco)||preco<0||preco>100000000||!Number.isInteger(estoque)||estoque<0||estoque>100000)return {erro:'Produto: nome | preço não negativo | estoque inteiro | descrição opcional.'}}
 if(recurso==='cupons_comerciais'){const pct=Number(partes[1]),dias=Number(partes[2]);if(!/^[A-Z0-9_-]{4,20}$/i.test(titulo)||!Number.isInteger(pct)||pct<1||pct>70||!Number.isInteger(dias)||dias<1||dias>365)return {erro:'Cupom: CODIGO | desconto 1-70 | validade em dias 1-365.'}}
 if(recurso==='politicas_sla'){const n=Number(partes[1]);if(!Number.isInteger(n)||n<1||n>720)return {erro:'Política SLA: nome | prazo em horas (1-720) | prioridade opcional.'}}
 if(recurso==='metadados_arquivos'&&!/https:\/\/\//i.test(detalhe)&&!/^arquivo:/i.test(detalhe))return {erro:'Informe referência HTTPS autorizada ou identificador local arquivo:...; não baixa conteúdo.'}
 return {titulo,detalhe}
}
async function executar(nome,sock,msg,ctx){
 const spec=metadados(nome);if(!spec)return responder(ctx,'Comando do Lote 22 não reconhecido.')
 const {area,recurso,acao}=spec,autor=idUsuario(ctx),scope=escopo(area,ctx,recurso),args=(ctx.args||[]).map(x=>String(x)),grupo=String(ctx.from||'')
 if(['grupo','trocas','minijogos','brincadeiras','atendimento','comercio'].includes(area)&&!ctx.isGroup)return responder(ctx,'Este fluxo pertence ao grupo; use dentro de um grupo WhatsApp.')
 if(['verificacoes_membros','notas_administracao','politicas_advertencia','escalas_admin','catalogo_produtos','cupons_comerciais','respostas_padrao','politicas_sla'].includes(recurso)&&!(ctx.isAdmin||ctx.isDono))return responder(ctx,'Somente administradores podem alterar este registro.')
 if(area==='geral'&&!ctx.isDono)return responder(ctx,'Ação exclusiva do dono do bot.')
 const registros=lista(area,scope,recurso)
 const id=args[0],item=achar(scope,recurso,id)

 // Leilão de itens: o item fica reservado e cada lance reserva moedas do participante.
 if(nome==='leilaocriar'){
  const [itemTxt,valorTxt,horasTxt]=texto(ctx).split('|').map(x=>x.trim()),j=J.pegar(autor),itemId=E.resolverItem(itemTxt,Object.keys(ITENS)),valor=Number(valorTxt),horas=Number(horasTxt)
  if(!j||!itemId||!Number.isSafeInteger(valor)||valor<1||valor>1000000||!Number.isInteger(horas)||horas<1||horas>168||E.qtdDe(j,itemId)<1)return responder(ctx,'Uso: #leilaocriar item | lance inicial | duração em horas (1-168); tenha o item no inventário.')
  if(!E.removerItem(j,itemId,1))return responder(ctx,'Não foi possível reservar o item.');J.salvar()
  const x=registrar(nome,scope,recurso,autor,ITENS[itemId].nome,'Leilão de item reservado.',{itemId,vendedor:autor,lanceAtual:valor,comprador:null,encerraEm:Date.now()+horas*3600000})
  return responder(ctx,'🔨 Leilão '+x.id+' aberto. Lance inicial '+valor+' moedas virtuais; encerra '+new Date(x.encerraEm).toLocaleString('pt-BR')+'.')
 }
 if(acao==='bid'){
  const x=item,j=J.pegar(autor),valor=Number(args[1]);if(!x||x.status!=='aberto')return responder(ctx,'Leilão não encontrado ou encerrado.')
  if(x.vendedor===autor)return responder(ctx,'O vendedor não pode dar lance no próprio leilão.')
  if(Date.now()>x.encerraEm)return responder(ctx,'Prazo do leilão expirou; o vendedor pode finalizá-lo.')
  if(!j||!Number.isSafeInteger(valor)||valor<x.lanceAtual+1)return responder(ctx,'Informe lance inteiro pelo menos 1 moeda acima do lance atual.')
  if(!E.gastarMoedas(j,valor))return responder(ctx,'Saldo insuficiente para reservar este lance.')
  if(x.comprador){const anterior=J.pegar(x.comprador);if(anterior)E.ganharMoedas(anterior,x.lanceAtual)}
  J.salvar();x.lanceAtual=valor;x.comprador=autor;atualizar(x,'lance registrado',autor,String(valor));return responder(ctx,'Lance de '+valor+' moedas reservado. Lance anterior foi liberado.')
 }
 if(nome==='leilaofinalizar'){
  if(!item||item.status!=='aberto'||(item.vendedor!==autor&&!ctx.isAdmin&&!ctx.isDono))return responder(ctx,'Somente vendedor/admin pode finalizar leilão aberto.')
  if(Date.now()<item.encerraEm&&!ctx.isAdmin&&!ctx.isDono)return responder(ctx,'O prazo ainda não terminou; somente admin pode encerrar antecipadamente.')
  const vendedor=J.pegar(item.vendedor);if(!vendedor)return responder(ctx,'Ficha do vendedor indisponível; item continua reservado.')
  if(item.comprador){const comprador=J.pegar(item.comprador);if(!comprador||E.qtdDe(comprador,item.itemId)>=E.MAX_STACK)return responder(ctx,'Comprador indisponível ou inventário cheio; leilão permanece aberto.')
   E.addItem(comprador,item.itemId,1);E.ganharMoedas(vendedor,item.lanceAtual);J.salvar();item.status='concluido';atualizar(item,'vendido',autor,'vencedor '+item.comprador+' por '+item.lanceAtual)
   return responder(ctx,'🏆 Leilão concluído: item entregue ao vencedor e '+item.lanceAtual+' moedas creditadas ao vendedor.')
  }
  E.addItem(vendedor,item.itemId,1);J.salvar();item.status='encerrado';atualizar(item,'sem lances',autor);return responder(ctx,'Leilão encerrado sem lances; item devolvido ao vendedor.')
 }
 // Troca direta: os dois lados confirmam inventário antes da transferência atômica.
 if(nome==='propostatrocacriar'){
  const [ofTxt,qOfTxt,reqTxt,qReqTxt,dest]=texto(ctx).split('|').map(x=>x.trim()),j=J.pegar(autor),alvo=J.pegar(dest),of=E.resolverItem(ofTxt,Object.keys(ITENS)),req=E.resolverItem(reqTxt,Object.keys(ITENS)),qOf=Number(qOfTxt),qReq=Number(qReqTxt)
  if(!j||!alvo||dest===autor||!of||!req||!Number.isInteger(qOf)||qOf<1||!Number.isInteger(qReq)||qReq<1||E.qtdDe(j,of)<qOf||E.qtdDe(alvo,req)<qReq)return responder(ctx,'Uso: #propostatrocacriar item_oferecido | qtd | item_desejado | qtd | número_destinatário; ambos precisam ter os itens.')
  const x=registrar(nome,scope,recurso,autor,'Troca '+ITENS[of].nome+' por '+ITENS[req].nome,'Proposta aguardando confirmação do destinatário.',{destinatario:dest,itemOferecido:of,qtdOferecida:qOf,itemSolicitado:req,qtdSolicitada:qReq,status:'pendente'})
  return responder(ctx,'🤝 Proposta '+x.id+' enviada para '+dest+'. Nenhum item será movido antes do aceite.')
 }
 if(nome==='propostatrocaaceitar'){
  const x=item;if(!x||x.status!=='pendente'||x.destinatario!==autor)return responder(ctx,'Somente destinatário de proposta pendente pode aceitar.')
  const de=J.pegar(x.autor),para=J.pegar(x.destinatario);if(!de||!para||E.qtdDe(de,x.itemOferecido)<x.qtdOferecida||E.qtdDe(para,x.itemSolicitado)<x.qtdSolicitada||E.qtdDe(de,x.itemSolicitado)+x.qtdSolicitada>E.MAX_STACK||E.qtdDe(para,x.itemOferecido)+x.qtdOferecida>E.MAX_STACK)return responder(ctx,'Inventário mudou ou não há espaço; proposta permanece pendente.')
  E.removerItem(de,x.itemOferecido,x.qtdOferecida);E.removerItem(para,x.itemSolicitado,x.qtdSolicitada);E.addItem(de,x.itemSolicitado,x.qtdSolicitada);E.addItem(para,x.itemOferecido,x.qtdOferecida);J.salvar();x.status='concluido';atualizar(x,'troca executada',autor);return responder(ctx,'🤝 Troca executada: itens transferidos entre os dois inventários.')
 }
 // Carrinho e pedido: estoque é reservado ao abrir pedido; não há cobrança automática.
 if(nome==='carrinhoadd'){
  const [produtoId,qTxt]=texto(ctx).split('|').map(x=>x.trim()),q=Number(qTxt||1),produto=achar(scope,'catalogo_produtos',produtoId),j=autor
  if(!produto||produto.status!=='aberto'||!Number.isInteger(q)||q<1||q>99||produto.estoque<q)return responder(ctx,'Uso: #carrinhoadd ID_PRODUTO | quantidade; produto ativo e estoque disponível.')
  let cart=registrosFor(scope,'carrinhos_compra').find(x=>x.autor===j&&x.status==='aberto')
  if(!cart)cart=registrar(nome,scope,'carrinhos_compra',j,'Carrinho de '+j,'Carrinho de compra.',{itens:[],subtotal:0})
  const linha=cart.itens.find(x=>x.produto===produto.id);if(linha)linha.quantidade+=q;else cart.itens.push({produto:produto.id,quantidade:q,preco:produto.preco})
  cart.subtotal=cart.itens.reduce((n,x)=>n+x.quantidade*x.preco,0);atualizar(cart,'item adicionado',j,produto.id+' x'+q);return responder(ctx,'🛒 '+produto.titulo+' adicionado. Quantidade '+q+' · subtotal '+cart.subtotal+'. Carrinho '+cart.id+'.')
 }
 if(nome==='pedidoabrir'){
  const cart=achar(scope,'carrinhos_compra',args[0]);if(!cart||cart.autor!==autor||cart.status!=='aberto'||!cart.itens?.length)return responder(ctx,'Informe seu carrinho aberto: #pedidoabrir ID_CARRINHO [ID_CUPOM].')
  let subtotal=0;for(const li of cart.itens){const p=achar(scope,'catalogo_produtos',li.produto);if(!p||p.status!=='aberto'||p.estoque<li.quantidade)return responder(ctx,'Estoque insuficiente para '+li.produto+'; carrinho preservado.');subtotal+=p.preco*li.quantidade}
  let desconto=0;const cup=args[1]?achar(scope,'cupons_comerciais',args[1]):null;if(args[1]&&(!cup||cup.status!=='aberto'||cup.ate<Date.now()))return responder(ctx,'Cupom inválido ou expirado.')
  if(cup){desconto=Math.floor(subtotal*cup.percentual/100);cup.usos=(cup.usos||0)+1}
  for(const li of cart.itens){const p=achar(scope,'catalogo_produtos',li.produto);p.estoque-=li.quantidade}
  const pedido=registrar(nome,scope,'pedidos_comerciais',autor,'Pedido de '+autor,'Pedido criado sem cobrança automática.',{itens:JSON.parse(JSON.stringify(cart.itens)),subtotal,desconto,total:subtotal-desconto,status:'pendente_pagamento',carrinho:cart.id})
  cart.status='convertido';atualizar(cart,'convertido em pedido',autor,pedido.id);db.salvar();return responder(ctx,'📦 Pedido '+pedido.id+' criado. Total '+pedido.total+' (desconto '+desconto+'). Pagamento deve ser confirmado fora do bot.')
 }
 if(acao==='create'){
  const partes=texto(ctx).split('|').map(x=>x.trim()),v=validarCriacao(nome,recurso,partes);if(v.erro)return responder(ctx,v.erro)
  if(registros.filter(x=>x.status==='aberto').length>=200)return responder(ctx,'Limite de 200 registros abertos para este tipo atingido.')
  const extra={}
  if(recurso==='catalogo_produtos'){extra.preco=Number(partes[1]);extra.estoque=Number(partes[2]);extra.detalhe=String(partes[3]||'').slice(0,1200)}
  if(recurso==='cupons_comerciais'){extra.percentual=Number(partes[1]);extra.ate=Date.now()+Number(partes[2])*86400000;extra.usos=0}
  if(recurso==='cotas_uso')extra.limite=Number(partes[1])
  if(recurso==='politicas_sla')extra.horas=Number(partes[1])
  if(recurso==='amizades'){extra.destinatario=v.titulo;extra.status='pendente'}
  if(recurso==='bloqueios_bot')extra.usuario=v.titulo
  if(recurso==='metadados_arquivos')extra.autorizacaoDeclarada=/licenca|autorizad/i.test(v.detalhe)
  const x=registrar(nome,scope,recurso,autor,v.titulo,v.detalhe,extra)
  return responder(ctx,'✅ Registro criado: #'+x.id+' · '+x.titulo+'. Consulte com #'+nome.replace(/criar|add|abrir|invocar|solicitar|registrar$/,'ver')+' '+x.id+'.')
 }
 if(acao==='list'){
  const xs=registros.filter(x=>x.status!=='arquivado'&&(recurso!=='amizades'||x.autor===autor||x.destinatario===autor)&& (recurso!=='carrinhos_compra'||x.autor===autor) && (recurso!=='pedidos_comerciais'||x.autor===autor||ctx.isAdmin||ctx.isDono)).slice(0,25)
  return responder(ctx,xs.length?'📋 '+xs.length+' registro(s) de '+recurso+':\n'+xs.map(formatar).join('\n'):'Nenhum registro encontrado para '+recurso+'.')
 }
 if(!item)return responder(ctx,'Registro não encontrado. Informe o identificador exibido na listagem.')
 if(acao==='view'){
  if(recurso==='amizades'&&item.autor!==autor&&item.destinatario!==autor)return responder(ctx,'Solicitação de amizade não pertence a este usuário.')
  const linhas=['📄 '+formatar(item),'Detalhe: '+(item.detalhe||'—'),'Autor: '+item.autor,'Criado: '+new Date(item.criado).toLocaleString('pt-BR')]
  if(item.preco!==undefined)linhas.push('Preço: '+item.preco+' · estoque: '+item.estoque)
  if(item.percentual!==undefined)linhas.push('Desconto: '+item.percentual+'% · validade: '+new Date(item.ate).toLocaleDateString('pt-BR')+' · usos: '+item.usos)
  if(item.limite!==undefined)linhas.push('Limite: '+item.limite)
  if(item.horas!==undefined)linhas.push('SLA: '+item.horas+'h')
  if(item.participantes?.length)linhas.push('Participantes: '+item.participantes.join(', '))
  if(item.historico?.length)linhas.push('Última ação: '+item.historico[0].acao+' · '+new Date(item.historico[0].em).toLocaleString('pt-BR'))
  return responder(ctx,linhas.join('\n'))
 }
 if(!autorizado(item,ctx)&&!['approve','reject','join'].includes(acao))return responder(ctx,'Você não é o autor nem administrador deste registro.')
 if(nome==='pedidoatualizar'&&item&&recurso==='pedidos_comerciais'){const status=String(args[1]||'').toLowerCase();if(!['pagamento_confirmado','separando','cancelado'].includes(status))return responder(ctx,'Estado permitido: pagamento_confirmado, separando ou cancelado.');if(status==='cancelado'&&item.status!=='cancelado'){for(const li of item.itens||[]){const p=achar(scope,'catalogo_produtos',li.produto);if(p)p.estoque+=li.quantidade}}item.status=status;atualizar(item,'pedido '+status,autor);return responder(ctx,'Pedido '+item.id+' atualizado: '+status+'.')}
 if(nome==='carrinhoalterar'&&item&&recurso==='carrinhos_compra'){const p=achar(scope,'catalogo_produtos',args[1]),q=Number(args[2]);if(item.autor!==autor||!p||!Number.isInteger(q)||q<0||q>99)return responder(ctx,'Uso: #carrinhoalterar ID_CARRINHO ID_PRODUTO quantidade (0 remove).');const li=item.itens.find(x=>x.produto===p.id);if(q>p.estoque)return responder(ctx,'Quantidade excede estoque.');if(q===0)item.itens=item.itens.filter(x=>x.produto!==p.id);else if(li)li.quantidade=q;else item.itens.push({produto:p.id,quantidade:q,preco:p.preco});item.subtotal=item.itens.reduce((n,x)=>n+x.quantidade*x.preco,0);atualizar(item,'carrinho atualizado',autor);return responder(ctx,'Carrinho atualizado. Subtotal: '+item.subtotal+'.')}
 if(acao==='edit'){
  const novo=args.slice(1).join(' ').trim();if(!novo||novo.length>1200)return responder(ctx,'Uso: #'+nome+' ID novo conteúdo (até 1.200 caracteres).')
  if(recurso==='catalogo_produtos'){const [preco,estoque,...desc]=novo.split('|').map(x=>x.trim());if(!Number.isFinite(Number(preco))||Number(preco)<0||!Number.isInteger(Number(estoque))||Number(estoque)<0)return responder(ctx,'Produto: preço | estoque | descrição.');item.preco=Number(preco);item.estoque=Number(estoque);item.detalhe=desc.join(' | ')}
  else if(recurso==='cupons_comerciais'){const [pct,dias]=novo.split('|').map(Number);if(!Number.isInteger(pct)||pct<1||pct>70||!Number.isInteger(dias)||dias<1||dias>365)return responder(ctx,'Cupom: desconto 1-70 | validade 1-365 dias.');item.percentual=pct;item.ate=Date.now()+dias*86400000}
  else if(recurso==='cotas_uso'){const n=Number(novo);if(!Number.isInteger(n)||n<1||n>1000000)return responder(ctx,'Limite da cota inválido.');item.limite=n}
  else if(recurso==='politicas_sla'){const n=Number(novo);if(!Number.isInteger(n)||n<1||n>720)return responder(ctx,'Prazo SLA deve ser 1-720 horas.');item.horas=n}
  else item.detalhe=novo
  atualizar(item,'editado',autor,novo);return responder(ctx,'✏️ '+item.id+' atualizado com sucesso.')
 }
 if(acao==='close'){
  if(recurso==='carrinhos_compra'&&item.autor!==autor)return responder(ctx,'Somente o dono do carrinho pode esvaziá-lo.')
  if(item.status==='encerrado'||item.status==='arquivado')return responder(ctx,'Este registro já está encerrado.')
  item.status='arquivado';atualizar(item,'arquivado',autor,args.slice(1).join(' '));return responder(ctx,'Registro '+item.id+' arquivado; histórico preservado.')
 }
 if(acao==='approve'||acao==='reject'){
  if(acao==='approve'&&recurso==='amizades'&&item.destinatario!==autor)return responder(ctx,'Somente o destinatário da solicitação pode aceitar a amizade.')
  if(acao==='reject'&&recurso==='amizades'&&item.destinatario!==autor&&item.autor!==autor)return responder(ctx,'Somente remetente ou destinatário pode recusar a amizade.')
 if(recurso==='amizades'&&!/^\d{5,20}$/.test(titulo))return {erro:'Informe o número de WhatsApp do usuário para solicitar amizade.'}
  item.status=acao==='approve'?'aprovado':'reprovado';atualizar(item,item.status,autor,args.slice(1).join(' '));return responder(ctx,acao==='approve'?'✅ Registro aprovado.':'Registro reprovado com histórico.')
 }
 if(acao==='join'){
  if(item.status!=='aberto')return responder(ctx,'Inscrições encerradas.')
  if(item.participantes.includes(autor))return responder(ctx,'Você já está inscrito.')
  if(item.participantes.length>=50)return responder(ctx,'Limite de 50 participantes atingido.')
  item.participantes.push(autor);atualizar(item,'participante inscrito',autor);return responder(ctx,'Inscrição registrada em '+item.id+'.')
 }
 if(acao==='step'){
  if(!autorizado(item,ctx))return responder(ctx,'Somente autor ou admin pode avançar a etapa.')
  item.etapa=(item.etapa||0)+1;atualizar(item,'etapa '+item.etapa,autor,args.slice(1).join(' '));return responder(ctx,'Etapa '+item.etapa+' registrada em '+item.id+'.')
 }
 if(acao==='assign'){
  const alvo=args[1];if(!/^\d{5,20}$/.test(alvo||''))return responder(ctx,'Informe ID do registro e número do atendente.')
  item.responsavel=alvo;item.status='em_atendimento';atualizar(item,'atribuído',autor,alvo);return responder(ctx,'Registro atribuído ao atendente '+alvo+'.')
 }
 if(acao==='finish'){
  if(recurso==='pedidos_comerciais'&&item.autor!==autor&&!ctx.isAdmin&&!ctx.isDono)return responder(ctx,'Somente cliente ou admin pode concluir a entrega.')
  if(!autorizado(item,ctx))return responder(ctx,'Somente autor ou admin pode concluir este registro.')
  if(item.status==='encerrado'||item.status==='concluido')return responder(ctx,'Este registro já foi finalizado.')
  if(recurso==='pedidos_comerciais'&&item.status==='cancelado')return responder(ctx,'Pedido cancelado não pode ser entregue.')
  item.status=recurso==='pedidos_comerciais'?'entregue':'concluido';item.resultado=args.slice(1).join(' ').slice(0,300);atualizar(item,'concluído',autor,item.resultado);return responder(ctx,'🏁 '+item.id+' concluído. Resultado registrado.')
 }
 return responder(ctx,'Operação não disponível para este registro.')
}
const registrosFor=(scope,recurso)=>lista('',scope,recurso)
function bloqueado(id){return lista('','global','bloqueios_bot').some(x=>x.status==='aberto'&&x.usuario===String(id))}
module.exports={db,executar,metadados,escopo,lista,bloqueado}
