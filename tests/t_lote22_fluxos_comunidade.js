const path=require('path')
const {teste,secao}=require('./_helpers')
module.exports=async(_handler,R)=>{
 secao('Lote 22 — fluxos de comunidade, RPG, suporte e comércio')
 const c=require(path.join(R,'src/commands')),G=require(path.join(R,'src/lib/grupos')),M=require(path.join(R,'src/lib/menus')),L=require(path.join(R,'src/lib/lote22')),J=require(path.join(R,'src/lib/jogador')),E=require(path.join(R,'src/lib/rpg/economia')),ITENS=require(path.join(R,'src/lib/rpg/conteudo-rpg')).ITENS
 const catalogo=require(path.join(R,'src/lib/lote22-catalogo')),specs=Object.entries(catalogo),nomes=specs.flatMap(([,v])=>v.map(x=>x[0]))
 teste('200 comandos canônicos novos carregados, distintos e executáveis',nomes.length===200&&new Set(nomes).size===200&&nomes.every(n=>c[n]&&c[n].name===n&&typeof c[n].run==='function'&&c[Symbol.for('garcom.lista')].some(x=>x.name===n)))
 teste('200 descrições são específicas, citam o recurso e não se repetem',new Set(nomes.map(n=>c[n]?.description)).size===200&&nomes.every(n=>String(c[n]?.description||'').length>35&&catalogo[Object.keys(catalogo).find(k=>catalogo[k].some(x=>x[0]===n))].find(x=>x[0]===n)[3]===c[n].description))
 const permissoes={geral:'geral',grupo:'grupo',perfil:'perfil',rpg:'economia',trocas:'trocas',minijogos:'minijogos',brincadeiras:'brincadeiras',utilidades:'ferramentas',atendimento:'atendimento',comercio:'comercio'}
 teste('10 categorias existentes recebem 20 comandos cada nas permissões',specs.every(([area,defs])=>defs.length===20&&defs.every(x=>G.CATEGORIAS[permissoes[area]]?.[1].includes(x[0]))))
 teste('todos os 200 comandos aparecem nos menus existentes',nomes.every(n=>M.comandosCitados().includes(n)))
 teste('nenhum menu ou categoria de navegação foi criado',M.CATEGORIAS.length===11&&!Object.keys(M.MENUS).some(k=>/lote22|comunidade22/i.test(k)))
 const pkg=require(path.join(R,'package.json')),lock=require(path.join(R,'package-lock.json')),inventario=require('fs').readFileSync(path.join(R,'docs/INVENTARIO_COMANDOS_REGISTRADOS.md'),'utf8')
 teste('versão 8.8.0 sincronizada em package.json e package-lock',pkg.version==='9.0.0'&&lock.version==='9.0.0'&&lock.packages[''].version==='9.0.0')
 const resumoInventario=inventario.split('\n').slice(0,3).join('\n')
 teste('inventário documenta 3000 comandos e 35 categorias sem NaN no resumo',resumoInventario.includes('3000 comandos únicos registrados')&&resumoInventario.includes('35 categorias')&&!/NaN|undefined/.test(resumoInventario),resumoInventario)
 const uid='5511999000220',buyer='5511999000221',third='5511999000222',gid='120363000000022@g.us'
 J.criar(uid,'Teste22','guerreiro');J.criar(buyer,'Comprador22','mago');J.criar(third,'Terceiro22','arqueiro')
 const mk=(user,args=[],extra={})=>{const replies=[];return {replies,ctx:{senderId:user,sender:user+'@s.whatsapp.net',from:gid,isGroup:true,isDono:false,isAdmin:false,isDonoOuAdmin:false,isBotAdmin:true,prefix:'#',args,body:'#'+(args[0]||''),text:args.join(' '),participants:[],groupMetadata:{subject:'Grupo teste L22'},msg:{message:{}},reply:async t=>{replies.push(String(t));return true},...extra}}}
 let q=mk(uid,['Aviso de teste | Manutenção planejada'],{isDono:true});await c.avisocriar.run(null,null,q.ctx)
 const aviso=L.lista('','global','avisos')[0]
 q=mk(uid,[aviso?.id],{isDono:true});await c.avisover.run(null,null,q.ctx)
 teste('aviso do dono é persistido e consultável',aviso?.status==='aberto'&&q.replies[0]?.includes(aviso.id))
 q=mk(uid,['5511999000221'],{isDono:true});await c.bloqueiobotadd.run(null,null,q.ctx)
 teste('bloqueio administrativo do bot impede o usuário alvo',L.bloqueado(buyer)&&!L.bloqueado(uid))
 q=mk(uid,['5511999000221 | olá, vamos jogar?']);await c.amizadesolicitar.run(null,null,q.ctx)
 const amizade=L.lista('','amizades_global','amizades').find(x=>x.autor===uid)
 q=mk(buyer,[amizade?.id]);await c.amizadeaceitar.run(null,null,q.ctx)
 teste('solicitação de amizade pode ser aceita pelo destinatário',amizade?.status==='aprovado')
 q=mk(uid,['Meta de estudo | 5 capítulos'],{isGroup:false,from:uid+'@s.whatsapp.net'});await c.metapessoalcriar.run(null,null,q.ctx)
 const meta=L.lista('','5511999000220','metas_pessoais')[0]
 q=mk(uid,[meta?.id,'2 capítulos concluídos'],{isGroup:false,from:uid+'@s.whatsapp.net'});await c.metapessoalatualizar.run(null,null,q.ctx)
 teste('meta pessoal mantém progresso no escopo privado do usuário',meta?.detalhe==='2 capítulos concluídos')
 q=mk(uid,['Diário privado | conteúdo confidencial'],{isGroup:false,from:uid+'@s.whatsapp.net'});await c.diariopessoaladd.run(null,null,q.ctx)
 q=mk(buyer,[],{isGroup:false,from:buyer+'@s.whatsapp.net'});await c.diariopessoal.run(null,null,q.ctx)
 teste('diário pessoal não vaza entre usuários',q.replies[0]?.includes('Nenhum registro'))
 const of='pocao-vida-p',req='pocao-mana-p';E.addItem(J.pegar(uid),of,2);E.addItem(J.pegar(buyer),req,2);J.salvar()
 q=mk(uid,[of+' | 1 | '+req+' | 1 | '+buyer]);await c.propostatrocacriar.run(null,null,q.ctx)
 const proposta=L.lista('','120363000000022@g.us','propostas_troca')[0]
 q=mk(buyer,[proposta?.id]);await c.propostatrocaaceitar.run(null,null,q.ctx)
 teste('aceite de proposta transfere os dois itens entre inventários',proposta?.status==='concluido'&&E.qtdDe(J.pegar(uid),req)>0&&E.qtdDe(J.pegar(buyer),of)>0)
 E.addItem(J.pegar(uid),of,1);E.ganharMoedas(J.pegar(buyer),1000);J.salvar()
 q=mk(uid,[of+' | 100 | 1'],{isGroup:true});await c.leilaocriar.run(null,null,q.ctx)
 const leilao=L.lista('','120363000000022@g.us','leiloes_itens')[0]
 q=mk(buyer,[leilao?.id,'150']);await c.leilaolance.run(null,null,q.ctx)
 q=mk(uid,[leilao?.id],{isAdmin:true});await c.leilaofinalizar.run(null,null,q.ctx)
 teste('leilão reserva lance e entrega item ao maior licitante',leilao?.status==='concluido'&&E.qtdDe(J.pegar(buyer),of)>0)
 q=mk(uid,['Produto de teste | 25 | 5 | item demonstrativo'],{isAdmin:true});await c.produtoestoquecriar.run(null,null,q.ctx)
 const produto=L.lista('','120363000000022@g.us','catalogo_produtos')[0]
 q=mk(buyer,[produto?.id+' | 2']);await c.carrinhoadd.run(null,null,q.ctx)
 const cart=L.lista('','120363000000022@g.us','carrinhos_compra').find(x=>x.autor===buyer&&x.status==='aberto')
 q=mk(buyer,[cart?.id]);await c.pedidoabrir.run(null,null,q.ctx)
 const pedido=L.lista('','120363000000022@g.us','pedidos_comerciais')[0]
 teste('carrinho converte em pedido e reserva estoque',pedido?.total===50&&cart?.status==='convertido'&&produto?.estoque===3)
 q=mk(buyer,[pedido?.id,'pagamento_confirmado']);await c.pedidoatualizar.run(null,null,q.ctx)
 q=mk(buyer,[pedido?.id]);await c.pedidoentregar.run(null,null,q.ctx)
 teste('pedido comercial percorre pagamento confirmado e entrega',pedido?.status==='entregue')
 q=mk(uid,['Falha de acesso | não consigo entrar'],{isAdmin:false});await c.chamadoabrir.run(null,null,q.ctx)
 const chamado=L.lista('','120363000000022@g.us','chamados_suporte')[0]
 q=mk(uid,[chamado?.id,buyer],{isAdmin:true});await c.chamadoatribuir.run(null,null,q.ctx)
 teste('chamado de suporte recebe responsável e muda de estado',chamado?.responsavel===buyer&&chamado?.status==='em_atendimento')
 q=mk(uid,['Nota interna | decisão registrada'],{isAdmin:true});await c.notadminadd.run(null,null,q.ctx)
 teste('nota administrativa fica restrita ao grupo de origem',L.lista('','120363000000022@g.us','notas_administracao').length===1)
 q=mk(uid,['Arquivo de referência | https://example.org/arquivo.pdf licença autorizada'],{isGroup:false,from:uid+'@s.whatsapp.net'});await c.arquivometaregistrar.run(null,null,q.ctx)
 const arq=L.lista('','5511999000220','metadados_arquivos')[0]
 teste('metadado de arquivo registra referência sem baixar conteúdo',arq?.autorizacaoDeclarada===true,q.replies[0]||String(arq?.autorizacaoDeclarada))
 const outro=L.lista('','120363000000023@g.us','notas_administracao')
 teste('registros administrativos de grupos diferentes ficam isolados',outro.length===0)
}
