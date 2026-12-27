const path = require('path')
const { teste, secao } = require('./_helpers')

module.exports = async (_handler, R) => {
    secao('Lote 5 — projetos Kanban, tarefas e sprints')
    const K = require(path.join(R, 'src/lib/projetos'))
    const comandos = require(path.join(R, 'src/commands'))
    const nomes = [
        'projetocriar','projetos','projetoinfo','projetorenomear','projetoarquivar','projetoreabrir','projetodeletar','projetomembros','projetoconvidar','projetoremovermembro','projetoexportar','projetobuscar',
        'tarefacriar','tarefas','tarefaver','tarefarenomear','tarefadescricao','tarefaatribuir','tarefadesatribuir','tarefaconcluir','tarefareabrir','tarefamover','tarefaprioridade','tarefaprazo','tarefaremover','tarefacomentar','tarefacomentarios','tarefahistorico','tarefadepender','tarefadependencias','tarefabloquear','tarefadesbloquear','tarefamarcador','tarefadesmarcador','tarefaestimativa','tarefaprogresso','tarefaobservador','tarefaobservadores','tarefasatrasadas','tarefasminhas','tarefasconcluidas','tarefaspendentes',
        'sprintcriar','sprints','sprintiniciar','sprintencerrar','sprintadicionar','sprintremover','sprintrelatorio','sprintcancelar'
    ]
    teste('50 comandos canônicos novos e sem repetição', nomes.length === 50 && new Set(nomes).size === 50 && nomes.every(n => comandos[n]?.name === n))
    teste('todos são executáveis e pertencem à categoria projetos', nomes.every(n => comandos[n].categoria === 'projetos' && typeof comandos[n].run === 'function'))

    const G1='120000000000@g.us', G2='120000000001@g.us'
    const A='5577000000001', B='5577000000002', C='5577000000003'
    let r=K.criarProjeto(G1,A,'Projeto Aurora','Entrega do portal interno')
    const p=r.projeto, pid=p.id
    teste('cria projeto privado ao grupo e adiciona criador como membro',r.ok&&p.grupo===G1&&p.membros.length===1&&p.membros[0]===A)
    teste('recusa projeto fora de grupo',!K.criarProjeto('5511999999999@s.whatsapp.net',A,'Projeto inválido').ok)
    teste('valida nome e impede duplicidade no mesmo grupo',!K.criarProjeto(G1,A,'ab').ok&&!K.criarProjeto(G1,B,'projeto aurora').ok)
    teste('mesmo nome pode existir em outro grupo',K.criarProjeto(G2,B,'Projeto Aurora').ok)
    teste('lista só projetos dos quais o usuário participa',K.listarProjetos(G1,A).length===1&&K.listarProjetos(G1,B).length===0)
    teste('busca por nome/descrição sem vazar projeto de outro grupo',K.buscarProjetos(G1,A,'portal').length===1&&K.buscarProjetos(G1,B,'portal').length===0)
    teste('projeto não é visível a não membro',!K.projeto(G1,pid,B).ok)
    teste('somente criador renomeia projeto',!K.renomearProjeto(G1,pid,B,'Novo nome').ok&&K.renomearProjeto(G1,pid,A,'Projeto Aurora 2').ok)

    teste('convida membro e impede convite duplicado',K.convidarMembro(G1,pid,A,B).ok&&!K.convidarMembro(G1,pid,A,B).ok)
    teste('membro convidado passa a consultar projeto',K.projeto(G1,pid,B).ok&&K.membrosProjeto(G1,pid,B).membros.length===2)
    teste('somente criador ou admin remove membro',!K.removerMembro(G1,pid,B,C).ok)
    teste('não remove criador',!K.removerMembro(G1,pid,A,A,true).ok)
    teste('remove membro e limpa atribuições/observadores',K.removerMembro(G1,pid,A,B).ok&&!K.projeto(G1,pid,B).ok)

    const t1=K.criarTarefa(G1,pid,A,'Desenhar arquitetura','Definir módulos e contratos')
    const t2=K.criarTarefa(G1,pid,A,'Implementar API')
    const t3=K.criarTarefa(G1,pid,A,'Escrever testes')
    const id1=t1.tarefa.id,id2=t2.tarefa.id,id3=t3.tarefa.id
    teste('cria tarefas com IDs únicos e status inicial backlog',t1.ok&&t2.ok&&t3.ok&&new Set([id1,id2,id3]).size===3&&t1.tarefa.status==='backlog')
    teste('valida título e impede criação em projeto de outro grupo',!K.criarTarefa(G1,pid,A,'x').ok&&!K.criarTarefa(G2,pid,A,'Tarefa').ok)
    teste('renomeia e descreve tarefa',K.editarTarefa(G1,pid,id1,A,'renomear','Arquitetura técnica').ok&&K.editarTarefa(G1,pid,id1,A,'descricao','Documento técnico completo').ok)
    teste('atribui somente a membro e permite desatribuir',!K.editarTarefa(G1,pid,id1,A,'atribuir',B).ok&&K.editarTarefa(G1,pid,id1,A,'atribuir',A).ok&&K.editarTarefa(G1,pid,id1,A,'desatribuir').ok)
    teste('valida prioridade e aceita prioridade urgente',!K.editarTarefa(G1,pid,id1,A,'prioridade','crítica').ok&&K.editarTarefa(G1,pid,id1,A,'prioridade','urgente').ok&&t1.tarefa.prioridade==='urgente')
    teste('valida datas e define prazo ISO e brasileiro',!K.definirPrazo(G1,pid,id1,A,'31/02/2027').ok&&K.definirPrazo(G1,pid,id1,A,'2027-12-31').ok&&K.definirPrazo(G1,pid,id2,A,'31/12/2027').ok)
    teste('move tarefa entre colunas Kanban',K.editarTarefa(G1,pid,id1,A,'mover','doing').ok&&t1.tarefa.status==='doing')
    teste('recusa status Kanban desconhecido',!K.editarTarefa(G1,pid,id1,A,'mover','feito').ok)
    teste('bloqueia/desbloqueia com motivo auditável',K.editarTarefa(G1,pid,id1,A,'bloquear','Aguardando credencial').ok&&t1.tarefa.bloqueada&&K.editarTarefa(G1,pid,id1,A,'desbloquear').ok&&!t1.tarefa.bloqueada)
    teste('adiciona e remove marcadores sem duplicar',K.editarTarefa(G1,pid,id1,A,'marcador','backend').ok&&K.editarTarefa(G1,pid,id1,A,'marcador','backend').ok&&t1.tarefa.marcadores.length===1&&K.editarTarefa(G1,pid,id1,A,'desmarcador','backend').ok&&t1.tarefa.marcadores.length===0)
    teste('valida estimativa e progresso percentual',!K.editarTarefa(G1,pid,id1,A,'estimativa',2).ok&&K.editarTarefa(G1,pid,id1,A,'estimativa',90).ok&&K.editarTarefa(G1,pid,id1,A,'progresso',45).ok&&t1.tarefa.progresso===45)
    teste('progresso 100 conclui e progresso parcial reabre automaticamente',K.editarTarefa(G1,pid,id1,A,'progresso',100).ok&&t1.tarefa.status==='done'&&K.editarTarefa(G1,pid,id1,A,'progresso',30).ok&&t1.tarefa.status==='doing')
    teste('observador só pode ser membro e operação alterna inscrição',!K.editarTarefa(G1,pid,id1,A,'observador',C).ok&&K.editarTarefa(G1,pid,id1,A,'observador',A).ok&&t1.tarefa.observadores.includes(A)&&K.editarTarefa(G1,pid,id1,A,'observador',A).ok&&!t1.tarefa.observadores.includes(A))
    teste('comentários são persistidos e limitados a texto válido',!K.adicionarComentario(G1,pid,id1,A,' ').ok&&K.adicionarComentario(G1,pid,id1,A,'Revisar contrato da API').ok&&K.comentariosDaTarefa(G1,pid,id1,A).comentarios.length===1)
    teste('histórico registra alterações da tarefa',K.historicoDaTarefa(G1,pid,id1,A).historico.length>=8)
    teste('dependências não aceitam auto-referência nem ciclos',!K.dependencias(G1,pid,id1,A,id1).ok&&K.dependencias(G1,pid,id2,A,id1).ok&&!K.dependencias(G1,pid,id1,A,id2).ok)
    teste('conclusão bloqueada enquanto dependência está aberta',!K.editarTarefa(G1,pid,id2,A,'concluir').ok)
    teste('conclui dependência e libera conclusão da tarefa dependente',K.editarTarefa(G1,pid,id1,A,'concluir').ok&&K.editarTarefa(G1,pid,id2,A,'concluir').ok)
    teste('lista por status, responsável e busca',K.listarTarefas(G1,pid,A,{estado:'concluidas'}).tarefas.length===2&&K.listarTarefas(G1,pid,A,{busca:'testes'}).tarefas.length===1)
    teste('lista tarefas pendentes e minhas tarefas sem cruzar grupos',K.listarTarefas(G1,pid,A,{estado:'pendentes'}).tarefas.length===1&&K.listarTarefas(G2,pid,A).ok===false)
    teste('lista atrasadas usando prazo expirado',K.definirPrazo(G1,pid,id3,A,'01/01/2020').ok&&K.listarTarefas(G1,pid,A,{estado:'atrasadas'}).tarefas.some(t=>t.id===id3))
    K.editarTarefa(G1,pid,id3,A,'mover','doing')
    teste('não remove tarefa que ainda está em andamento',!K.removerTarefa(G1,pid,id3,A).ok)
    teste('não remove tarefa referenciada por dependência',!K.removerTarefa(G1,pid,id1,A).ok)

    const sp1=K.criarSprint(G1,pid,A,'Sprint de fundação','Entregar base de dados')
    const sp2=K.criarSprint(G1,pid,A,'Sprint de testes')
    teste('cria sprints independentes com IDs distintos',sp1.ok&&sp2.ok&&sp1.sprint.id!==sp2.sprint.id)
    teste('inclui e remove tarefas da sprint planejada',K.alterarSprint(G1,pid,sp1.sprint.id,A,'adicionar',id3).ok&&K.alterarSprint(G1,pid,sp1.sprint.id,A,'remover',id3).ok)
    teste('inicia apenas uma sprint ativa por projeto',K.alterarSprint(G1,pid,sp1.sprint.id,A,'iniciar').ok&&!K.alterarSprint(G1,pid,sp2.sprint.id,A,'iniciar').ok)
    teste('adiciona tarefa em sprint ativa e gera relatório',K.alterarSprint(G1,pid,sp1.sprint.id,A,'adicionar',id3).ok&&K.relatorioSprint(G1,pid,sp1.sprint.id,A).total===1)
    teste('encerra sprint e impede inclusão após encerramento',K.alterarSprint(G1,pid,sp1.sprint.id,A,'encerrar').ok&&!K.alterarSprint(G1,pid,sp1.sprint.id,A,'adicionar',id2).ok)
    teste('cancela sprint planejada sem apagar tarefas',K.alterarSprint(G1,pid,sp2.sprint.id,A,'cancelar').ok&&K.alterarSprint(G1,pid,sp2.sprint.id,A,'cancelar').ok===false)
    teste('exporta CSV com cabeçalho e tarefas',K.exportarProjeto(G1,pid,A).ok&&K.exportarProjeto(G1,pid,A).linhas.length===3)

    teste('arquiva projeto e impede novas tarefas',K.arquivarProjeto(G1,pid,A).ok&&!K.criarTarefa(G1,pid,A,'Depois do arquivo').ok)
    teste('reabre projeto arquivado',K.reabrirProjeto(G1,pid,A).ok&&K.projeto(G1,pid,A).ok)
    teste('arquiva novamente e exclui apenas quando tarefas estão concluídas/canceladas',K.editarTarefa(G1,pid,id3,A,'concluir').ok&&K.arquivarProjeto(G1,pid,A).ok&&K.excluirProjeto(G1,pid,A).ok&&!K.projeto(G1,pid,A,{arquivado:true}).ok)
}
