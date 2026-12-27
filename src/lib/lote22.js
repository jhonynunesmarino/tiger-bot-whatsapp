// Lote 22 — fluxos persistentes de comunidade, jogo, suporte e comércio.
const { criarStore } = require('./store')
const catalogo = require('./lote22-catalogo')
const db = criarStore('lote22', { registros:{}, sequencias:{}, historico:[] })
const privados = new Set(['perfil','utilidades'])
const globais = new Set(['geral'])
const prefixos = { avisos:'AV',janelas_manutencao:'MN',bloqueios_bot:'BL',cotas_uso:'CT',verificacoes_membros:'VF',notas_administracao:'NA',politicas_advertencia:'PA',escalas_admin:'EA',amizades:'AM',metas_pessoais:'MP',selos_pessoais:'SL',diario_pessoal:'DP',receitas_craft:'RC',ordens_craft:'OC',missoes_guilda:'MG',treinos_pet:'TP',leiloes_itens:'LI',listas_desejos:'LD',propostas_troca:'PT',colecoes_itens:'CI',desafios_semanais:'DS',chefes_mundiais:'CM',temporadas_jogos:'TJ',copas_minijogos:'CJ',equipes_diversao:'ED',cacacas_tesouro:'CTE',salas_trivia:'ST',concursos_midia:'CO',atalhos_pessoais:'AP',prompts_favoritos:'PF',notas_rapidas:'NR',metadados_arquivos:'MA',chamados_suporte:'CH',respostas_padrao:'RP',politicas_sla:'PS',escalacoes_suporte:'ES',catalogo_produtos:'PR',carrinhos_compra:'CA',pedidos_comerciais:'PD',cupons_comerciais:'CC' }
const responder=(ctx,t)=>ctx.reply(String(t))
const hoje=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'})
const texto=ctx=>String((ctx.args||[]).join(' ')||'').trim()
const idUsuario=ctx=>String(ctx.senderId||'')
const escopo=(area,ctx)=>globais.has(area)?'global':privados.has(area)?idUsuario(ctx):String(ctx.from||idUsuario(ctx))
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
 if(recurso==='bloqueios_bot'&&!/^\\d{5,20}$/.test(titulo))return {erro:'Para bloqueio do bot, informe somente o número do usuário.'}
 if(recurso==='amizades'&&!/^\\d{5,20}$/.test(titulo))return {erro:'Informe o número de WhatsApp do usuário para solicitar amizade.'}
 if(recurso==='cotas_uso'){const n=Number(partes[1]);if(!Number.isInteger(n)||n<1||n>1000000)return {erro:'Cota exige formato recurso | limite inteiro entre 1 e 1.000.000.'}}
 if(recurso==='catalogo_produtos'){const preco=Number(partes[1]),estoque=Number(partes[2]);if(!Number.isFinite(preco)||preco<0||preco>100000000||!Number.isInteger(estoque)||estoque<0||estoque>100000)return {erro:'Produto: nome | preço não negativo | estoque inteiro | descrição opcional.'}}
 if(recurso==='cupons_comerciais'){const pct=Number(partes[1]),dias=Number(partes[2]);if(!/^[A-Z0-9_-]{4,20}$/i.test(titulo)||!Number.isInteger(pct)||pct<1||pct>70||!Number.isInteger(dias)||dias<1||dias>365)return {erro:'Cupom: CODIGO | desconto 1-70 | validade em dias 1-365.'}}
 if(recurso==='politicas_sla'){const n=Number(partes[1]);if(!Number.isInteger(n)||n<1||n>720)return {erro:'Política SLA: nome | prazo em horas (1-720) | prioridade opcional.'}}
 if(recurso==='metadados_arquivos'&&!/https:\\/\\//i.test(detalhe)&&!/^arquivo:/i.test(detalhe))return {erro:'Informe referência HTTPS autorizada ou identificador local arquivo:...; não baixa conteúdo.'}
 return {titulo,detalhe}
}
async function executar(nome,sock,msg,ctx){
 const spec=metadados(nome);if(!spec)return responder(ctx,'Comando do Lote 22 não reconhecido.')
 const {area,recurso,acao}=spec,autor=idUsuario(ctx),scope=escopo(area,ctx),args=(ctx.args||[]).map(x=>String(x)),grupo=String(ctx.from||'')
 if(['grupo','trocas','minijogos','brincadeiras','atendimento','comercio'].includes(area)&&!ctx.isGroup)return responder(ctx,'Este fluxo pertence ao grupo; use dentro de um grupo WhatsApp.')
 if(['verificacoes_membros','notas_administracao','politicas_advertencia','escalas_admin','catalogo_produtos','politicas_sla'].includes(recurso)&&!(ctx.isAdmin||ctx.isDono))return responder(ctx,'Somente administradores podem alterar este registro.')
 if(area==='geral'&&!ctx.isDono)return responder(ctx,'Ação exclusiva do dono do bot.')
 const registros=lista(area,scope,recurso)
 const id=args[0],item=achar(scope,recurso,id)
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
  const xs=registros.filter(x=>acao!=='list'||x.status!=='arquivado').slice(0,25)
  return responder(ctx,xs.length?'📋 '+xs.length+' registro(s) de '+recurso+':\\n'+xs.map(formatar).join('\\n'):'Nenhum registro encontrado para '+recurso+'.')
 }
 if(!item)return responder(ctx,'Registro não encontrado. Informe o identificador exibido na listagem.')
 if(acao==='view'){
  const linhas=['📄 '+formatar(item),'Detalhe: '+(item.detalhe||'—'),'Autor: '+item.autor,'Criado: '+new Date(item.criado).toLocaleString('pt-BR')]
  if(item.preco!==undefined)linhas.push('Preço: '+item.preco+' · estoque: '+item.estoque)
  if(item.percentual!==undefined)linhas.push('Desconto: '+item.percentual+'% · validade: '+new Date(item.ate).toLocaleDateString('pt-BR')+' · usos: '+item.usos)
  if(item.limite!==undefined)linhas.push('Limite: '+item.limite)
  if(item.horas!==undefined)linhas.push('SLA: '+item.horas+'h')
  if(item.participantes?.length)linhas.push('Participantes: '+item.participantes.join(', '))
  if(item.historico?.length)linhas.push('Última ação: '+item.historico[0].acao+' · '+new Date(item.historico[0].em).toLocaleString('pt-BR'))
  return responder(ctx,linhas.join('\\n'))
 }
 if(!autorizado(item,ctx)&&!['approve','reject','join'].includes(acao))return responder(ctx,'Você não é o autor nem administrador deste registro.')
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
  if(item.status==='encerrado'||item.status==='arquivado')return responder(ctx,'Este registro já está encerrado.')
  item.status='arquivado';atualizar(item,'arquivado',autor,args.slice(1).join(' '));return responder(ctx,'Registro '+item.id+' arquivado; histórico preservado.')
 }
 if(acao==='approve'||acao==='reject'){
  if(acao==='approve'&&recurso==='amizades'&&item.destinatario!==autor)return responder(ctx,'Somente o destinatário da solicitação pode aceitar a amizade.')
  if(acao==='reject'&&recurso==='amizades'&&item.destinatario!==autor&&item.autor!==autor)return responder(ctx,'Somente remetente ou destinatário pode recusar a amizade.')
  if(item.status!=='pendente'&&item.status!=='aberto')return responder(ctx,'Este registro não está pendente.')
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
  const alvo=args[1];if(!/^\\d{5,20}$/.test(alvo||''))return responder(ctx,'Informe ID do registro e número do atendente.')
  item.responsavel=alvo;item.status='em_atendimento';atualizar(item,'atribuído',autor,alvo);return responder(ctx,'Registro atribuído ao atendente '+alvo+'.')
 }
 if(acao==='finish'){
  if(!autorizado(item,ctx))return responder(ctx,'Somente autor ou admin pode concluir este registro.')
  if(item.status==='encerrado'||item.status==='concluido')return responder(ctx,'Este registro já foi finalizado.')
  item.status='concluido';item.resultado=args.slice(1).join(' ').slice(0,300);atualizar(item,'concluído',autor,item.resultado);return responder(ctx,'🏁 '+item.id+' concluído. Resultado registrado.')
 }
 return responder(ctx,'Operação não disponível para este registro.')
}
module.exports={db,executar,metadados,escopo,lista}
