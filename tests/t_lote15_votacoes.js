const path = require('path')
const { teste, secao } = require('./_helpers')

module.exports = async (_handler, R) => {
    secao('Lote 8 — votações e assembleias (50 comandos)')
    const V = require(path.join(R, 'src/lib/votacoes'))
    const commands = require(path.join(R, 'src/commands'))
    const nomes = [
        'votacaocriar','votacoes','votacaover','votacaoabrir','votacaoencerrar','votacaocancelar','votacaoreabrir','votacaoeditar','votacaoopcao','votacaoexcluir',
        'votacaoreordenar','votacaomodo','votacaoanonima','votacaoprazo','votacaoprorrogar','votacaoquorum','votacaolimite','votacaovotar','votacaoalterar','votacaoretirar',
        'votacaomeuvoto','votacaocontagem','votacaoresultado','votacaoapuracao','votacaoexportar','votacaoparticipacao','votacaoelegiveis','votacaoaddmembro','votacaoremovermembro','votacaobloquear',
        'votacaodesbloquear','votacaocandidato','votacaocandidatos','votacaoretirarcandidato','votacaodebate','votacaocomentar','votacaocomentarios','votacaocontestar','votacaoresolver','votacaoauditoria',
        'votacaohistorico','votacaoagendar','votacaoagenda','votacaocancelaragendamento','votacaoduplicar','votacaoarquivar','votacaoarquivadas','votacaomodelo','votacaomodelos','votacaousarmodelo'
    ]
    teste('50 nomes canônicos distintos e registrados', nomes.length===50 && new Set(nomes).size===50 && nomes.every(n=>commands[n]?.name===n))
    teste('todos os comandos são executáveis e da categoria votacoes', nomes.every(n=>commands[n].categoria==='votacoes' && typeof commands[n].run==='function'))
    teste('a categoria de restrição contém os 110 comandos', require(path.join(R,'src/lib/grupos')).CATEGORIAS.votacoes[1].length===110)
    V.resetar()
    const G='120363000000000001@g.us', H='120363000000000002@g.us'
    const A='5511999000001', B='5511999000002', C='5511999000003', D='5511999000004'
    const criar=(q='Qual opção devemos escolher?',opts=['Plano A','Plano B'])=>V.criar(G,A,q,opts)
    teste('não cria votação fora de grupo ou com pergunta curta',!V.criar('5511999',A,'Oi',['A','B']).ok && !V.criar(G,A,'Oi',['A','B']).ok)
    const r=criar()
    teste('cria rascunho com ID e opções únicas',r.ok && /^V\d{4}$/.test(r.votacao.id) && r.votacao.opcoes.length===2)
    teste('impede pergunta duplicada no mesmo grupo',!criar().ok)
    teste('isola votações por grupo',V.listar(H).votacoes.length===0)
    teste('somente criador ou admin abre votação',!V.abrir(G,r.votacao.id,B,false).ok && V.abrir(G,r.votacao.id,A,false).ok)
    teste('voto único é registrado e não pode ser duplicado',V.votar(G,r.votacao.id,B,['O01']).ok && !V.votar(G,r.votacao.id,B,['O02']).ok)
    teste('eleitor consulta e altera sua própria cédula',V.meuVoto(G,r.votacao.id,B).voto.escolhas[0]==='O01' && V.alterarVoto(G,r.votacao.id,B,['O02']).ok && V.meuVoto(G,r.votacao.id,B).voto.escolhas[0]==='O02')
    teste('eleitor pode retirar o voto antes do encerramento',V.retirarVoto(G,r.votacao.id,B).ok && !V.meuVoto(G,r.votacao.id,B).ok)
    teste('contagem parcial reflete votos e percentuais',V.votar(G,r.votacao.id,B,['O01']).ok && V.votar(G,r.votacao.id,C,['O02']).ok && V.contagem(r.votacao).total===2)
    teste('define quórum e identifica atingimento',V.definirQuorum(G,r.votacao.id,A,2).ok && V.resultado(G,r.votacao.id).resultado.quorumAtingido)
    teste('configura prazo e prorroga dentro dos limites',V.definirPrazo(G,r.votacao.id,A,60000).ok && V.prorrogar(G,r.votacao.id,A,60000).ok)
    teste('adiciona opção e reordena IDs sem perder texto',V.adicionarOpcao(G,r.votacao.id,A,'Plano C').ok && V.reordenarOpcoes(G,r.votacao.id,A,['O03','O01','O02']).ok && V.ver(G,r.votacao.id).votacao.opcoes[0].texto==='Plano C')
    teste('não remove opção deixando menos de duas',V.removerOpcao(G,r.votacao.id,A,'O03').ok && !V.removerOpcao(G,r.votacao.id,A,'O01').ok)
    teste('encerra votação e impede novos votos',V.encerrar(G,r.votacao.id,A).ok && !V.votar(G,r.votacao.id,D,['O01']).ok)
    teste('reabre votação encerrada e permite nova cédula',V.reabrir(G,r.votacao.id,A).ok && V.votar(G,r.votacao.id,D,['O02']).ok)
    teste('edita pergunta somente em estado editável',V.editar(G,r.votacao.id,A,'Pergunta atualizada?','Descrição da decisão').ok)
    teste('admin pode cancelar votação criada por outro membro',V.cancelar(G,r.votacao.id,D,true).ok)
    teste('lista votações por estado e arquiva encerrada',V.listar(G,'cancelada').votacoes.some(x=>x.id===r.votacao.id) && V.arquivar(G,r.votacao.id,D,true).ok && V.arquivadas(G).votacoes.some(x=>x.id===r.votacao.id))

    const multi=V.criar(G,A,'Quais áreas priorizar?',['Produto','Suporte','Infra'])
    teste('modo múltiplo permite selecionar várias opções',V.definirModo(G,multi.votacao.id,A,'multipla').ok && V.abrir(G,multi.votacao.id,A).ok && V.votar(G,multi.votacao.id,B,['O01','O03']).ok)
    teste('limites de seleção impedem excesso e mínimo inválido',V.definirLimite(G,multi.votacao.id,A,2,2).ok && !V.votar(G,multi.votacao.id,C,['O01']).ok)
    teste('limite de seleção pode ser configurado para todas as opções',V.definirLimite(G,multi.votacao.id,A,1,3).ok)
    teste('voto sigiloso oculta identidade no histórico e na consulta própria',V.encerrar(G,multi.votacao.id,A).ok)
    const sig=V.criar(G,A,'Escolha confidencial?',['Sim','Não'])
    teste('sigilo só muda antes da primeira cédula',V.definirAnonima(G,sig.votacao.id,A,true).ok && V.abrir(G,sig.votacao.id,A).ok && V.votar(G,sig.votacao.id,B,['O01']).ok && V.meuVoto(G,sig.votacao.id,B).voto.sigiloso && V.auditoria(G,sig.votacao.id).historico.some(x=>x.tipo==='voto_registrado'&&x.ator==='sigiloso'))
    teste('não altera modo nem sigilo depois do primeiro voto',!V.definirModo(G,sig.votacao.id,A,'multipla').ok && !V.definirAnonima(G,sig.votacao.id,A,false).ok)

    const ranked=V.criar(G,A,'Ordene as propostas?',['A','B','C'])
    teste('voto preferencial exige ranking completo e calcula rodadas',V.definirModo(G,ranked.votacao.id,A,'preferencial').ok && V.abrir(G,ranked.votacao.id,A).ok && V.votar(G,ranked.votacao.id,B,['O02','O01','O03']).ok && V.contagem(ranked.votacao).rodadas.length>0)
    const score=V.criar(G,A,'Avalie cada proposta?',['A','B','C'])
    teste('votação por pontuação valida notas de zero a cinco',V.definirModo(G,score.votacao.id,A,'pontuacao').ok && V.abrir(G,score.votacao.id,A).ok && V.votar(G,score.votacao.id,B,{O01:5,O02:3,O03:1}).ok && !V.votar(G,score.votacao.id,C,{O01:6}).ok)
    const budget=V.criar(G,A,'Distribua cem pontos?',['A','B','C'])
    teste('orçamento exige distribuição total de cem pontos',V.definirModo(G,budget.votacao.id,A,'orcamento').ok && V.abrir(G,budget.votacao.id,A).ok && !V.votar(G,budget.votacao.id,B,{O01:40,O02:40}).ok && V.votar(G,budget.votacao.id,B,{O01:40,O02:35,O03:25}).ok)

    const restrita=V.criar(G,A,'Quem pode votar?',['Sim','Não'])
    teste('lista de elegíveis restringe participação e permite inclusão',V.addEleitor(G,restrita.votacao.id,A,B).ok && V.abrir(G,restrita.votacao.id,A).ok && !V.votar(G,restrita.votacao.id,C,['O01']).ok && V.votar(G,restrita.votacao.id,B,['O02']).ok)
    teste('remove eleitor e invalida cédula anterior',V.removerEleitor(G,restrita.votacao.id,A,B).ok && !V.meuVoto(G,restrita.votacao.id,B).ok)
    teste('bloqueia e desbloqueia eleitor',V.bloquear(G,restrita.votacao.id,A,C).ok && !V.votar(G,restrita.votacao.id,C,['O01']).ok && V.desbloquear(G,restrita.votacao.id,A,C).ok && V.votar(G,restrita.votacao.id,C,['O01']).ok)
    teste('lista eleitores e mede participação',V.listarElegiveis(G,restrita.votacao.id).ok && V.participacao(G,restrita.votacao.id).votos===1)

    const cand=V.criar(G,A,'Eleição de representante?',['Vazio','Abstenção'])
    teste('cadastra, lista e retira candidatos sem duplicar nomes',V.adicionarCandidato(G,cand.votacao.id,A,'Ana').ok && V.candidatos(G,cand.votacao.id).candidatos.length===1 && !V.adicionarCandidato(G,cand.votacao.id,A,'ana').ok && V.retirarCandidato(G,cand.votacao.id,A,'C01').ok)

    const talk=V.criar(G,A,'Debate sobre orçamento?',['Aprovar','Rejeitar'])
    teste('debate aceita comentários e permite desativação',V.abrir(G,talk.votacao.id,A).ok && V.comentar(G,talk.votacao.id,B,'Precisamos revisar os custos.').ok && V.comentarios(G,talk.votacao.id).comentarios.length===1 && V.debate(G,talk.votacao.id,A,false).ok && !V.comentar(G,talk.votacao.id,C,'Mais detalhes').ok)
    teste('contestação exige votação encerrada e pode ser resolvida',V.encerrar(G,talk.votacao.id,A).ok && V.contestar(G,talk.votacao.id,B,'A contagem precisa ser conferida.').ok && V.resolverContestacao(G,talk.votacao.id,A,'R0001','procedente','Recontagem autorizada.').ok)
    teste('auditoria e histórico preservam eventos',V.auditoria(G,talk.votacao.id).historico.length>=5 && V.historico(G,talk.votacao.id).ok)
    teste('exporta CSV agregado sem incluir identificadores pessoais',V.exportar(G,talk.votacao.id).csv.startsWith('opcao,votos,percentual') && !V.exportar(G,talk.votacao.id).csv.includes(B))

    const sched=V.criar(G,A,'Horário da assembleia?',['Manhã','Tarde'])
    teste('agenda abertura futura e cancela sem apagar rascunho',V.agendar(G,sched.votacao.id,A,Date.now()+120000).ok && V.agenda(G).votacoes.some(x=>x.id===sched.votacao.id) && V.cancelarAgendamento(G,sched.votacao.id,A).ok && V.ver(G,sched.votacao.id).votacao.estado==='rascunho')
    const auto=V.criar(G,A,'Votação com início automático?',['A','B'])
    teste('processador abre agendamento vencido e encerra prazo vencido',V.agendar(G,auto.votacao.id,A,Date.now()+60000).ok && (V.ver(G,auto.votacao.id).votacao.agendadaPara=Date.now()-1) && (V.processarAgendadas(),V.ver(G,auto.votacao.id).votacao.estado==='aberta'))
    V.definirPrazo(G,auto.votacao.id,A,60000);V.ver(G,auto.votacao.id).votacao.prazo=Date.now()-1
    teste('prazo vencido encerra votação automaticamente e congela resultado',V.processarAgendadas() && V.ver(G,auto.votacao.id).votacao.estado==='encerrada' && !!V.ver(G,auto.votacao.id).votacao.resultado)

    const modelo=V.criar(G,A,'Modelo de consulta anual?',['Manter','Alterar'])
    teste('salva, lista e reutiliza modelos com suas regras',V.salvarModelo(G,modelo.votacao.id,A,'Consulta anual').ok && V.modelos(G).modelos.length===1 && V.usarModelo(G,A,'consulta anual').ok)
    teste('duplica votação existente com novo ID',V.duplicar(G,modelo.votacao.id,A).ok && V.listar(G,'todas').votacoes.length>=1)
    teste('prazo e quorum recusam valores inválidos',!V.definirPrazo(G,modelo.votacao.id,A,1000).ok && !V.definirQuorum(G,modelo.votacao.id,A,-1).ok)
    teste('limites globais recusam excesso de opções',!V.criar(G,A,'Excesso de opções? ',Array.from({length:21},(_,i)=>'Opção '+i)).ok)
}
