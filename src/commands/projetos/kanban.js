// 50 operações reais de projetos Kanban, tarefas e sprints para grupos.
const K = require('../../lib/projetos')
const { alvosDaMensagem, idsPossiveis } = require('../../lib/identidade')

const C = (name, description, run) => ({ name, categoria: 'projetos', groupOnly: true, description, run })
const args = ctx => Array.isArray(ctx.args) ? ctx.args.map(String) : []
const grupo = ctx => ctx.from
const autor = ctx => ctx.senderId
const texto = (ctx, de = 0) => args(ctx).slice(de).join(' ').trim()
const alvo = ctx => {
    for (const jid of alvosDaMensagem(ctx.msg)) {
        const ids = idsPossiveis(jid, ctx.participants)
        if (ids.length) return ids[0]
    }
    return null
}
const erro = (ctx, r) => !r.ok ? ctx.reply('❌ ' + r.erro) : null
const tarefaLinha = t => `#${t.id} [${t.status}] [${t.prioridade}] ${t.titulo}${t.responsavel ? ` · @${t.responsavel}` : ''}${t.prazo ? ` · prazo ${new Date(t.prazo).toLocaleDateString('pt-BR')}` : ''}`
const projetoArg = (ctx, pos = 0) => args(ctx)[pos] || ''
const tarefaArgs = ctx => ({ projeto: args(ctx)[0] || '', tarefa: args(ctx)[1] || '' })
const sprintArgs = ctx => ({ projeto: args(ctx)[0] || '', sprint: args(ctx)[1] || '', tarefa: args(ctx)[2] || '' })

module.exports = [
    C('projetocriar', 'Cria um quadro Kanban privado ao grupo: #projetocriar <nome>.', async (sock,msg,ctx) => {
        const n = texto(ctx)
        const r = K.criarProjeto(grupo(ctx),autor(ctx),n)
        if (erro(ctx,r)) return
        return ctx.reply(`🗂️ Projeto *${r.projeto.nome}* criado. ID: *${r.projeto.id}*. Convide a equipe com #projetoconvidar ${r.projeto.id} @pessoa.`)
    }),
    C('projetos', 'Lista projetos ativos dos quais você participa neste grupo.', async (sock,msg,ctx) => {
        const ps = K.listarProjetos(grupo(ctx),autor(ctx))
        return ctx.reply(ps.length ? '*🗂️ SEUS PROJETOS*\n' + ps.map(p=>`#${p.id} · ${p.nome} · ${Object.keys(p.tarefas).length} tarefas`).join('\n') : 'Você não participa de projetos ativos neste grupo. Use #projetocriar <nome>.')
    }),
    C('projetoinfo', 'Mostra membros, estado e resumo de um projeto: #projetoinfo <id>.', async (sock,msg,ctx) => {
        const r=K.projeto(grupo(ctx),projetoArg(ctx),autor(ctx),{arquivado:true});if(erro(ctx,r))return
        const p=r.projeto,ts=Object.values(p.tarefas),done=ts.filter(t=>t.status==='done').length
        return ctx.reply(`🗂️ *${p.nome}* (#${p.id})\nEstado: ${p.estado}\nCriador: @${p.criador}\nMembros: ${p.membros.length}\nTarefas: ${ts.length} · concluídas: ${done}\nSprints: ${Object.keys(p.sprints).length}\n${p.descricao || 'Sem descrição.'}`)
    }),
    C('projetorenomear', 'Renomeia um projeto (somente criador): #projetorenomear <id> <novo nome>.', async (sock,msg,ctx) => {
        const r=K.renomearProjeto(grupo(ctx),args(ctx)[0],autor(ctx),texto(ctx,1));if(erro(ctx,r))return
        return ctx.reply(`✏️ Projeto renomeado para *${r.projeto.nome}*.`)
    }),
    C('projetoarquivar', 'Arquiva um projeto sem apagar seu histórico: #projetoarquivar <id>.', async (sock,msg,ctx) => {
        const r=K.arquivarProjeto(grupo(ctx),projetoArg(ctx),autor(ctx));if(erro(ctx,r))return
        return ctx.reply(`📦 Projeto *${r.projeto.nome}* arquivado. Reabra com #projetoreabrir ${r.projeto.id}.`)
    }),
    C('projetoreabrir', 'Reabre projeto arquivado: #projetoreabrir <id>.', async (sock,msg,ctx) => {
        const r=K.reabrirProjeto(grupo(ctx),projetoArg(ctx),autor(ctx));if(erro(ctx,r))return
        return ctx.reply(`♻️ Projeto *${r.projeto.nome}* voltou a ficar ativo.`)
    }),
    C('projetodeletar', 'Exclui projeto arquivado somente quando todas as tarefas estão concluídas/canceladas.', async (sock,msg,ctx) => {
        const id=projetoArg(ctx),r=K.excluirProjeto(grupo(ctx),id,autor(ctx));if(erro(ctx,r))return
        return ctx.reply(`🗑️ Projeto #${id} excluído.`)
    }),
    C('projetomembros', 'Lista participantes de um projeto: #projetomembros <id>.', async (sock,msg,ctx) => {
        const r=K.membrosProjeto(grupo(ctx),projetoArg(ctx),autor(ctx));if(erro(ctx,r))return
        return ctx.reply(`👥 *MEMBROS — ${r.projeto.nome}*\n`+r.membros.map((u,i)=>`${i+1}. @${u}${u===r.projeto.criador?' (criador)':''}`).join('\n'))
    }),
    C('projetoconvidar', 'Convida participante marcado: #projetoconvidar <projeto> @pessoa.', async (sock,msg,ctx) => {
        const u=alvo(ctx);if(!u)return ctx.reply('Marque a pessoa que deseja convidar.')
        const r=K.convidarMembro(grupo(ctx),args(ctx)[0],autor(ctx),u,ctx.isDonoOuAdmin);if(erro(ctx,r))return
        return ctx.reply(`✅ @${u} agora participa do projeto #${r.projeto.id} — *${r.projeto.nome}*.`)
    }),
    C('projetoremovermembro', 'Remove participante marcado (criador ou admin): #projetoremovermembro <projeto> @pessoa.', async (sock,msg,ctx) => {
        const u=alvo(ctx);if(!u)return ctx.reply('Marque a pessoa que deseja remover.')
        const r=K.removerMembro(grupo(ctx),args(ctx)[0],autor(ctx),u,ctx.isDonoOuAdmin);if(erro(ctx,r))return
        return ctx.reply(`👋 @${u} removido do projeto. Atribuições abertas foram liberadas.`)
    }),
    C('projetoexportar', 'Exporta tarefas do projeto em texto CSV: #projetoexportar <id>.', async (sock,msg,ctx) => {
        const r=K.exportarProjeto(grupo(ctx),projetoArg(ctx),autor(ctx));if(erro(ctx,r))return
        const csv=['id;status;prioridade;titulo;responsavel;prazo',...r.linhas].join('\n')
        return ctx.reply(`📤 *EXPORTAÇÃO — ${r.projeto.nome}*\n${csv.slice(0,3500)}`)
    }),
    C('projetobuscar', 'Busca projetos pelo nome ou descrição neste grupo: #projetobuscar <termo>.', async (sock,msg,ctx) => {
        const q=texto(ctx),ps=K.buscarProjetos(grupo(ctx),autor(ctx),q)
        return ctx.reply(ps.length?ps.map(p=>`#${p.id} · ${p.nome} (${p.estado})`).join('\n'):'Nenhum projeto correspondente.')
    }),

    C('tarefacriar', 'Cria tarefa no backlog: #tarefacriar <projeto> <título>.', async (sock,msg,ctx) => {
        const r=K.criarTarefa(grupo(ctx),args(ctx)[0],autor(ctx),texto(ctx,1));if(erro(ctx,r))return
        return ctx.reply(`📝 Tarefa *#${r.tarefa.id}* criada em *${r.projeto.nome}*: ${r.tarefa.titulo}`)
    }),
    C('tarefas', 'Lista tarefas do projeto: #tarefas <projeto> [backlog|todo|doing|review|done|blocked].', async (sock,msg,ctx) => {
        const status=args(ctx)[1],r=K.listarTarefas(grupo(ctx),args(ctx)[0],autor(ctx),{status});if(erro(ctx,r))return
        return ctx.reply(r.tarefas.length?`📋 *TAREFAS — ${r.projeto.nome}*\n`+r.tarefas.slice(0,35).map(tarefaLinha).join('\n'):'Nenhuma tarefa neste filtro.')
    }),
    C('tarefaver', 'Mostra todos os detalhes de uma tarefa: #tarefaver <projeto> <tarefa>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.listarTarefas(grupo(ctx),a.projeto,autor(ctx));if(erro(ctx,r))return
        const t=r.tarefas.find(x=>x.id===a.tarefa);if(!t)return ctx.reply('❌ Tarefa não encontrada.')
        return ctx.reply(`📝 *${t.titulo}* (#${t.id})\nProjeto: ${r.projeto.nome}\nStatus: ${t.status} · Prioridade: ${t.prioridade}\nResponsável: ${t.responsavel?'@'+t.responsavel:'não atribuído'}\nPrazo: ${t.prazo?new Date(t.prazo).toLocaleString('pt-BR'):'sem prazo'}\nProgresso: ${t.progresso}%\nEstimativa: ${t.estimativaMin??'—'} min\nDependências: ${t.dependencias.join(', ')||'nenhuma'}\nMarcadores: ${t.marcadores.join(', ')||'nenhum'}\n\n${t.descricao||'Sem descrição.'}`)
    }),
    C('tarefarenomear', 'Altera o título de uma tarefa: #tarefarenomear <projeto> <tarefa> <título>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'renomear',texto(ctx,2));if(erro(ctx,r))return
        return ctx.reply('✏️ Título atualizado: '+r.tarefa.titulo)
    }),
    C('tarefadescricao', 'Atualiza a descrição detalhada: #tarefadescricao <projeto> <tarefa> <texto>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'descricao',texto(ctx,2));if(erro(ctx,r))return
        return ctx.reply('📄 Descrição da tarefa atualizada.')
    }),
    C('tarefaatribuir', 'Atribui tarefa a participante marcado: #tarefaatribuir <projeto> <tarefa> @pessoa.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),u=alvo(ctx);if(!u)return ctx.reply('Marque um membro do projeto.')
        const r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'atribuir',u);if(erro(ctx,r))return
        return ctx.reply(`👤 Tarefa #${a.tarefa} atribuída a @${u}.`)
    }),
    C('tarefadesatribuir', 'Remove o responsável atual: #tarefadesatribuir <projeto> <tarefa>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'desatribuir');if(erro(ctx,r))return
        return ctx.reply(`↩️ Responsável removido da tarefa #${a.tarefa}.`)
    }),
    C('tarefaconcluir', 'Conclui tarefa se todas as dependências estiverem concluídas: #tarefaconcluir <projeto> <tarefa>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'concluir');if(erro(ctx,r))return
        return ctx.reply(`✅ Tarefa #${a.tarefa} concluída.`)
    }),
    C('tarefareabrir', 'Reabre tarefa concluída: #tarefareabrir <projeto> <tarefa>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'reabrir');if(erro(ctx,r))return
        return ctx.reply(`♻️ Tarefa #${a.tarefa} reaberta.`)
    }),
    C('tarefamover', 'Move tarefa no Kanban: #tarefamover <projeto> <tarefa> <status>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'mover',args(ctx)[2]);if(erro(ctx,r))return
        return ctx.reply(`🔀 Tarefa #${a.tarefa} movida para *${r.tarefa.status}*.`)
    }),
    C('tarefaprioridade', 'Define prioridade baixa, normal, alta ou urgente: #tarefaprioridade <projeto> <tarefa> <prioridade>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'prioridade',args(ctx)[2]);if(erro(ctx,r))return
        return ctx.reply(`🚦 Prioridade de #${a.tarefa}: *${r.tarefa.prioridade}*.`)
    }),
    C('tarefaprazo', 'Define prazo AAAA-MM-DD ou DD/MM/AAAA: #tarefaprazo <projeto> <tarefa> <data>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.definirPrazo(grupo(ctx),a.projeto,a.tarefa,autor(ctx),args(ctx)[2]);if(erro(ctx,r))return
        return ctx.reply(`📅 Prazo da tarefa #${a.tarefa} definido para ${new Date(r.tarefa.prazo).toLocaleDateString('pt-BR')}.`)
    }),
    C('tarefaremover', 'Remove tarefa concluída ou ainda no backlog: #tarefaremover <projeto> <tarefa>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.removerTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx));if(erro(ctx,r))return
        return ctx.reply(`🗑️ Tarefa #${a.tarefa} removida.`)
    }),
    C('tarefacomentar', 'Registra comentário em tarefa: #tarefacomentar <projeto> <tarefa> <texto>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.adicionarComentario(grupo(ctx),a.projeto,a.tarefa,autor(ctx),texto(ctx,2));if(erro(ctx,r))return
        return ctx.reply('💬 Comentário registrado.')
    }),
    C('tarefacomentarios', 'Consulta os últimos comentários: #tarefacomentarios <projeto> <tarefa>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.comentariosDaTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx));if(erro(ctx,r))return
        return ctx.reply(r.comentarios.length?r.comentarios.map(c=>`@${c.autor}: ${c.texto}`).join('\n'):'Sem comentários.')
    }),
    C('tarefahistorico', 'Consulta trilha de auditoria da tarefa: #tarefahistorico <projeto> <tarefa>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.historicoDaTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx));if(erro(ctx,r))return
        return ctx.reply(r.historico.length?r.historico.map(h=>`${new Date(h.em).toLocaleString('pt-BR')} · @${h.ator} · ${h.acao} ${h.detalhe}`).join('\n'):'Sem histórico.')
    }),
    C('tarefadepender', 'Adiciona dependência: #tarefadepender <projeto> <tarefa> <tarefa prévia>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.dependencias(grupo(ctx),a.projeto,a.tarefa,autor(ctx),args(ctx)[2]);if(erro(ctx,r))return
        return ctx.reply(`🔗 Tarefa #${a.tarefa} agora depende de #${args(ctx)[2]}.`)
    }),
    C('tarefadependencias', 'Lista dependências de uma tarefa: #tarefadependencias <projeto> <tarefa>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.dependenciasDaTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx));if(erro(ctx,r))return
        return ctx.reply(r.dependencias.length?r.dependencias.map(tarefaLinha).join('\n'):'Esta tarefa não depende de outras.')
    }),
    C('tarefabloquear', 'Marca tarefa bloqueada e registra motivo: #tarefabloquear <projeto> <tarefa> <motivo>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'bloquear',texto(ctx,2));if(erro(ctx,r))return
        return ctx.reply(`⛔ Tarefa #${a.tarefa} bloqueada.`)
    }),
    C('tarefadesbloquear', 'Remove bloqueio de tarefa: #tarefadesbloquear <projeto> <tarefa>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'desbloquear');if(erro(ctx,r))return
        return ctx.reply(`🔓 Tarefa #${a.tarefa} desbloqueada.`)
    }),
    C('tarefamarcador', 'Adiciona marcador para classificar tarefa: #tarefamarcador <projeto> <tarefa> <tag>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'marcador',args(ctx)[2]);if(erro(ctx,r))return
        return ctx.reply(`🏷️ Marcador adicionado à tarefa #${a.tarefa}.`)
    }),
    C('tarefadesmarcador', 'Remove marcador de tarefa: #tarefadesmarcador <projeto> <tarefa> <tag>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'desmarcador',args(ctx)[2]);if(erro(ctx,r))return
        return ctx.reply(`🏷️ Marcador removido da tarefa #${a.tarefa}.`)
    }),
    C('tarefaestimativa', 'Registra esforço estimado em minutos: #tarefaestimativa <projeto> <tarefa> <minutos>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'estimativa',Number(args(ctx)[2]));if(erro(ctx,r))return
        return ctx.reply(`⏱️ Estimativa salva: ${r.tarefa.estimativaMin} minutos.`)
    }),
    C('tarefaprogresso', 'Atualiza progresso percentual: #tarefaprogresso <projeto> <tarefa> <0-100>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'progresso',Number(args(ctx)[2]));if(erro(ctx,r))return
        return ctx.reply(`📈 Progresso da tarefa #${a.tarefa}: ${r.tarefa.progresso}%.`)
    }),
    C('tarefaobservador', 'Adiciona/remove observador marcado em uma tarefa: #tarefaobservador <projeto> <tarefa> @pessoa.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),u=alvo(ctx);if(!u)return ctx.reply('Marque um membro do projeto.')
        const r=K.editarTarefa(grupo(ctx),a.projeto,a.tarefa,autor(ctx),'observador',u);if(erro(ctx,r))return
        return ctx.reply(`👀 Lista de observadores atualizada para a tarefa #${a.tarefa}.`)
    }),
    C('tarefaobservadores', 'Lista observadores de tarefa: #tarefaobservadores <projeto> <tarefa>.', async (sock,msg,ctx) => {
        const a=tarefaArgs(ctx),r=K.listarTarefas(grupo(ctx),a.projeto,autor(ctx));if(erro(ctx,r))return
        const t=r.tarefas.find(x=>x.id===a.tarefa);if(!t)return ctx.reply('❌ Tarefa não encontrada.')
        return ctx.reply(t.observadores.length?t.observadores.map(u=>'👀 @'+u).join('\n'):'Sem observadores.')
    }),
    C('tarefasatrasadas', 'Lista tarefas vencidas e ainda não concluídas: #tarefasatrasadas <projeto>.', async (sock,msg,ctx) => {
        const r=K.listarTarefas(grupo(ctx),projetoArg(ctx),autor(ctx),{estado:'atrasadas'});if(erro(ctx,r))return
        return ctx.reply(r.tarefas.length?r.tarefas.map(tarefaLinha).join('\n'):'Nenhuma tarefa atrasada.')
    }),
    C('tarefasminhas', 'Lista tarefas atribuídas a você: #tarefasminhas <projeto>.', async (sock,msg,ctx) => {
        const r=K.listarTarefas(grupo(ctx),projetoArg(ctx),autor(ctx),{responsavel:autor(ctx)});if(erro(ctx,r))return
        return ctx.reply(r.tarefas.length?r.tarefas.map(tarefaLinha).join('\n'):'Você não tem tarefas atribuídas neste projeto.')
    }),
    C('tarefasconcluidas', 'Lista tarefas concluídas: #tarefasconcluidas <projeto>.', async (sock,msg,ctx) => {
        const r=K.listarTarefas(grupo(ctx),projetoArg(ctx),autor(ctx),{estado:'concluidas'});if(erro(ctx,r))return
        return ctx.reply(r.tarefas.length?r.tarefas.map(tarefaLinha).join('\n'):'Nenhuma tarefa concluída.')
    }),
    C('tarefaspendentes', 'Lista tarefas ainda não concluídas: #tarefaspendentes <projeto>.', async (sock,msg,ctx) => {
        const r=K.listarTarefas(grupo(ctx),projetoArg(ctx),autor(ctx),{estado:'pendentes'});if(erro(ctx,r))return
        return ctx.reply(r.tarefas.length?r.tarefas.map(tarefaLinha).join('\n'):'Nenhuma tarefa pendente.')
    }),

    C('sprintcriar', 'Cria sprint com meta: #sprintcriar <projeto> <nome da sprint>.', async (sock,msg,ctx) => {
        const r=K.criarSprint(grupo(ctx),args(ctx)[0],autor(ctx),texto(ctx,1));if(erro(ctx,r))return
        return ctx.reply(`🏃 Sprint *${r.sprint.nome}* criada. ID: ${r.sprint.id}.`)
    }),
    C('sprints', 'Lista sprints do projeto e seus estados: #sprints <projeto>.', async (sock,msg,ctx) => {
        const r=K.listarSprints(grupo(ctx),projetoArg(ctx),autor(ctx));if(erro(ctx,r))return
        return ctx.reply(r.sprints.length?r.sprints.map(s=>`#${s.id} · ${s.nome} · ${s.estado} · ${s.tarefas.length} tarefas`).join('\n'):'Nenhuma sprint criada.')
    }),
    C('sprintiniciar', 'Inicia sprint planejada: #sprintiniciar <projeto> <sprint>.', async (sock,msg,ctx) => {
        const a=sprintArgs(ctx),r=K.alterarSprint(grupo(ctx),a.projeto,a.sprint,autor(ctx),'iniciar');if(erro(ctx,r))return
        return ctx.reply(`🚀 Sprint *${r.sprint.nome}* iniciada.`)
    }),
    C('sprintencerrar', 'Encerra sprint ativa: #sprintencerrar <projeto> <sprint>.', async (sock,msg,ctx) => {
        const a=sprintArgs(ctx),r=K.alterarSprint(grupo(ctx),a.projeto,a.sprint,autor(ctx),'encerrar');if(erro(ctx,r))return
        return ctx.reply(`🏁 Sprint *${r.sprint.nome}* encerrada.`)
    }),
    C('sprintadicionar', 'Inclui tarefa em sprint: #sprintadicionar <projeto> <sprint> <tarefa>.', async (sock,msg,ctx) => {
        const a=sprintArgs(ctx),r=K.alterarSprint(grupo(ctx),a.projeto,a.sprint,autor(ctx),'adicionar',a.tarefa);if(erro(ctx,r))return
        return ctx.reply(`➕ Tarefa #${a.tarefa} incluída na sprint #${a.sprint}.`)
    }),
    C('sprintremover', 'Retira tarefa de sprint: #sprintremover <projeto> <sprint> <tarefa>.', async (sock,msg,ctx) => {
        const a=sprintArgs(ctx),r=K.alterarSprint(grupo(ctx),a.projeto,a.sprint,autor(ctx),'remover',a.tarefa);if(erro(ctx,r))return
        return ctx.reply(`➖ Tarefa #${a.tarefa} retirada da sprint #${a.sprint}.`)
    }),
    C('sprintrelatorio', 'Relatório de execução da sprint: #sprintrelatorio <projeto> <sprint>.', async (sock,msg,ctx) => {
        const a=sprintArgs(ctx),r=K.relatorioSprint(grupo(ctx),a.projeto,a.sprint,autor(ctx));if(erro(ctx,r))return
        return ctx.reply(`📊 *${r.sprint.nome}*\nConcluídas: ${r.concluidas}/${r.total} (${r.percentual}%)\nPendentes: ${r.pendentes}\n${r.tarefas.map(tarefaLinha).join('\n')||'Sem tarefas.'}`)
    }),
    C('sprintcancelar', 'Cancela sprint planejada ou ativa sem apagar tarefas: #sprintcancelar <projeto> <sprint>.', async (sock,msg,ctx) => {
        const a=sprintArgs(ctx),r=K.alterarSprint(grupo(ctx),a.projeto,a.sprint,autor(ctx),'cancelar');if(erro(ctx,r))return
        return ctx.reply(`🛑 Sprint *${r.sprint.nome}* cancelada. As tarefas continuam no projeto.`)
    })
]
