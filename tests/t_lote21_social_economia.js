const path=require('path')
const {teste,secao}=require('./_helpers')
module.exports=async(_handler,R)=>{
 secao('Lote 21 — social, premium, progressão, economia, torneios, mídia e IA')
 const c=require(path.join(R,'src/commands')),M=require(path.join(R,'src/lib/menus')),G=require(path.join(R,'src/lib/grupos')),L=require(path.join(R,'src/lib/lote21')),J=require(path.join(R,'src/lib/jogador')),E=require(path.join(R,'src/lib/rpg/economia'))
 const specs=[
 ['geral','geral','dono',['planosbot','aluguelativos','aluguelvencidos','aluguelproximos','aluguelresumo','alugueltrial','aluguelrenovar','aluguelrevogar','aluguelpreco','aluguelpix','aluguelcontato','premiumativar','premiumrevogar','premiumstatus','premiumlista','premiumvalidade','premiumbeneficios','premiumlimites','premiumhistorico','premiumcupomcriar']],
 ['grupo','grupo','admin',['grupostatus','grupoadmins','grupolimparavisos','grupofloodstatus','grupofloodlimite','grupopalavraadd','grupopalavradel','grupodescricao','gruponome','grupolink','gruporevogarlink','grupotemporarias','grupopromover','gruporebaixar','gruporemover','grupomencionaradmins','grupomodelosalvar','grupomodelos','grupomodeloaplicar','gruporegrasstatus']],
 ['perfil','perfil','perfil',['xpstatus','xpdiario','nivelstatus','rankxp','rankstreak','streakstatus','streakresgatar','perfilbio','perfilvisibilidade','perfilbadge','perfilbadges','perfilprogresso','perfilmissao','perfilmissaoresgatar','perfilbonus','perfillimite','perfilmedalhas','perfilhistorico','perfilmeta','perfilmetaresgatar']],
 ['rpg','economia','rpg',['vipstatus','vipassinar','viprenovar','vipcancelar','vipbeneficios','vipbonus','vipexpira','viptransferir','vipcupons','vipresgatar','economiacarteira','economiabanco','economiadepositar','economiasacar','economiaextrato','economiapoupanca','economiaresgatar','economiainvestir','economiainvestimentos','economiaregras']],
 ['trocas','trocas','loja',['mercadocatalogo','mercadopublicar','mercadoanuncios','mercadoofertar','mercadoofertas','mercadoaceitar','mercadorecusar','mercadoretirar','mercadocomprar','mercadovender','mercadomeus','mercadobuscar','mercadohistorico','mercadoreputacao','mercadodenunciar','mercadobloquear','mercadodesbloquear','mercadotaxa','mercadolimite','mercadoregras']],
 ['clans','duelos','rpg',['torneiocriar','torneios','torneioentrar','torneiostatus','torneiocancelar','torneioiniciar','torneioproxima','torneioresultado','torneioranking','temporadastatus','temporadainiciar','temporadaencerrar','temporadapremios','desafioxp','desafiomoedas','desafiospendentes','desafioaceitar','desafiorecusar','desafiocancelar','duelorevanche']],
 ['minijogos','minijogos','minijogos',['caixamisterio','roletarecompensa','quizpremiado','memoriaflash','memoriaresponder','numerosecreto','numeropalpite','matematicarelampago','matematicaresponder','palavraoculta','palavraresponder','desafiodiario','desafioresgatar','dueloquiz','dueloquizresponder','ranksemanal','recordespessoais','jogosrecompensas','jogosstatus','jogosresgatar']],
 ['brincadeiras','brincadeiras','brincadeiras',['rodadeperguntas','rodaparticipar','rodainiciar','rodavotar','rodaresultado','bingogrupo','bingoparticipar','bingosortear','bingoresultado','amigosecretocriar','amigosecretoparticipar','amigosecretosortear','amigosecretolista','duplacriar','duplaparticipar','duplasorteio','desafiogrupo','desafioparticipar','desafiosorteio','desafioranking']],
 ['utilidades','midia','midia',['figquadrada','figinteira','figvideoanimado','midiaanalise','midiaformato','midiasize','midiaduracao','midiaresolucao','midiaimagem','midiaaudio','midiavideo','midiaautor','midiaorigem','midialinkvalidar','midiaformatos','midialimite','midiafigstatus','midiafigajuda','midiafiginfo','midiafigconverter']],
 ['utilidades','ferramentas','ferramentas',['iaresumir','iarevisar','iaexplicar','iaideias','iaplanejar','iatraduzir','iaformal','iasimples','iaobjetivo','iaemail','iamensagem','iacodigo','iaquiz','iaflashcards','iaestudar','iaargumentos','iaorganizar','iafeedback','iaalternativas','iafontes']]
 ]
 const nomes=specs.flatMap(x=>x[3]),canon=c[Symbol.for('garcom.lista')]
 teste('200 comandos novos, nomes únicos e handlers funcionais',nomes.length===200&&new Set(nomes).size===200&&nomes.every(n=>c[n]&&c[n].name===n&&typeof c[n].run==='function'&&canon.some(x=>x.name===n)))
 teste('200 descrições específicas e sem repetição',new Set(nomes.map(n=>c[n]?.description)).size===200&&nomes.every(n=>String(c[n]?.description||'').length>24))
 teste('10 áreas existentes recebem exatamente 20 comandos cada',specs.every(([cat,perm,menu,ns])=>ns.length===20&&ns.every(n=>c[n].categoria===cat&&G.CATEGORIAS[perm]?.[1].includes(n)&&M.MENUS[menu]&&M.comandosCitados().includes(n))))
 teste('nenhuma categoria principal ou menu novo',M.CATEGORIAS.length===11&&['dono','admin','perfil','economia','loja','rpg','minijogos','brincadeiras','midia','ferramentas'].every(k=>M.MENUS[k]))
 const uid='5511999000210',buyer='5511999000211',third='5511999000212',gid='120363000000021@g.us'
 J.criar(uid,'Teste21','guerreiro');J.criar(buyer,'Comprador21','mago');J.criar(third,'Terceiro21','arqueiro')
 const mk=(user,args=[],extra={})=>{const replies=[];return {replies,ctx:{senderId:user,sender:user+'@s.whatsapp.net',from:gid,isGroup:true,isDono:false,isAdmin:false,isDonoOuAdmin:false,isBotAdmin:true,prefix:'#',args,body:'#'+(args[0]||''),text:args.join(' '),participants:[],groupMetadata:{subject:'Grupo teste L21'},msg:{message:{}},reply:async t=>{replies.push(String(t));return true},...extra}}}
 let q=mk(uid);await c.xpdiario.run(null,null,q.ctx);teste('XP diário credita recompensa uma única vez',J.pegar(uid).nivel>=2&&q.replies[0].includes('XP'))
 q=mk(uid);await c.xpdiario.run(null,null,q.ctx);teste('XP diário impede resgate duplicado',q.replies[0].includes('já recebeu'))
 q=mk(uid,['TESTE21','7'],{isDono:true});await c.premiumcupomcriar.run(null,null,q.ctx);q=mk(uid,['TESTE21']);await c.vipresgatar.run(null,null,q.ctx);teste('cupom VIP criado pelo dono pode ser resgatado',L.premiumAtivo(uid))
 const item='pocao-vida-p';E.addItem(J.pegar(uid),item,1);J.salvar()
 q=mk(uid,[item,'100']);await c.mercadopublicar.run(null,null,q.ctx)
 const ad=L.db.data.mercado.find(x=>x.vendedor===uid&&x.status==='aberto')
 q=mk(buyer,[ad?.id||'']);await c.mercadocomprar.run(null,null,q.ctx)
 teste('mercado reserva e transfere item com pagamento',ad?.status==='vendido'&&E.qtdDe(J.pegar(buyer),item)>2)
 q=mk(uid,['Torneio de teste']);await c.torneiocriar.run(null,null,q.ctx)
 const torneio=Object.values(L.db.data.torneios).find(x=>x.criador===uid)
 q=mk(third,[torneio.id]);await c.torneioentrar.run(null,null,q.ctx)
 q=mk(uid,[torneio.id]);await c.torneioiniciar.run(null,null,q.ctx);q=mk(uid,[torneio.id,uid]);await c.torneioresultado.run(null,null,q.ctx);q=mk(uid,[torneio.id]);await c.torneioproxima.run(null,null,q.ctx)
 teste('torneio exige resultado de partida e encerra com vencedor registrado',torneio.status==='encerrado'&&torneio.resultados.some(x=>x.vencedor===uid))
 q=mk(uid);await c.grupostatus.run(null,null,q.ctx);teste('comando de status do grupo responde sem acesso externo',q.replies.length===1)
 q=mk(uid);await c.midiaanalise.run(null,null,q.ctx);teste('análise de mídia orienta quando não há arquivo',q.replies[0]?.includes('Responda'))
 q=mk(uid);await c.rodadeperguntas.run(null,null,q.ctx);teste('dinâmica social cria roda persistida',!!L.db.data.grupos[gid]?.roda)
}
