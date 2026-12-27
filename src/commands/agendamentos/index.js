// 51 comandos canônicos de agenda: reservas, disponibilidade, serviços e operação.
const A = require('../../lib/agendamentos')
const cmd = (name, description, run) => ({
    name, categoria: 'agendamentos', description, groupOnly: true,
    run: async (_sock, _msg, ctx) => {
        if (!ctx.isGroup) return ctx.reply('Use a agenda dentro de um grupo.')
        return run(ctx)
    }
})
const gid = c => c.from
const uid = c => String(c.senderId || '')
const admin = c => Boolean(c.isAdmin || c.isDono)
const args = c => (c.args || []).map(x => String(x))
const hoje = () => new Date().toISOString().slice(0,10)
const inicioDia = d => new Date(d + 'T00:00:00').getTime()
const fimDia = d => inicioDia(d) + 86400000
const mostrar = (a) => '#' + a.id + ' · ' + new Date(a.inicio).toLocaleString('pt-BR') + ' · ' + a.servico + ' · ' + a.estado
const lista = (c, r, titulo, map = mostrar) => c.reply(r.ok ? titulo + '\n' + (r.itens.length ? r.itens.map(map).join('\n') : 'Nenhum registro.') : '❌ ' + r.erro)
const resposta = (c, r, sucesso) => c.reply(r.ok ? sucesso(r) : '❌ ' + r.erro)
module.exports = [
    cmd('agendar','Cria reserva: #agendar AAAA-MM-DD HH:MM serviço [profissional].',async c=>{const a=args(c);const r=A.criar(gid(c),uid(c),a[0],a[1],a[2]||'consulta',a[3]||'',a.slice(4).join(' '));return resposta(c,r,x=>'✅ Reserva '+x.agendamento.id+' criada para '+new Date(x.agendamento.inicio).toLocaleString('pt-BR')+'. Estado: pendente de confirmação.')}),
    cmd('agenda','Mostra sua agenda de hoje ou a agenda operacional da equipe.',async c=>lista(c,A.listar(gid(c),uid(c),admin(c),{de:inicioDia(hoje()),ate:fimDia(hoje())}),'📅 *AGENDA DE HOJE*')),
    cmd('agendamentos','Lista reservas visíveis por data e estado: #agendamentos [estado].',async c=>lista(c,A.listar(gid(c),uid(c),admin(c),{estado:args(c)[0]}),'📋 *AGENDAMENTOS*')),
    cmd('agendamentover','Mostra detalhes de uma reserva: #agendamentover <id>.',async c=>resposta(c,A.ver(gid(c),uid(c),admin(c),args(c)[0]),x=>{const a=x.agendamento;return '📅 '+mostrar(a)+'\nCliente: '+a.cliente+'\nProfissional: '+(a.profissional||'não definido')+'\nLocal: '+(a.local||'não definido')+'\nObservação: '+(a.observacao||'—')})),
    cmd('agendamentomeus','Lista suas próprias reservas, incluindo encerradas.',async c=>lista(c,A.listar(gid(c),uid(c),false),'👤 *MINHAS RESERVAS*')),
    cmd('agendamentobuscar','Busca reservas visíveis por ID, serviço ou cliente.',async c=>lista(c,A.listar(gid(c),uid(c),admin(c),{texto:args(c).join(' ')}),'🔎 *BUSCA DE RESERVAS*')),
    cmd('agendamentododia','Lista agenda de uma data: #agendamentododia AAAA-MM-DD.',async c=>{const d=args(c)[0]||hoje();return lista(c,A.listar(gid(c),uid(c),admin(c),{de:inicioDia(d),ate:fimDia(d)}),'📅 *AGENDA '+d+'*')}),
    cmd('agendamentosemana','Lista reservas dos próximos sete dias.',async c=>{const d=args(c)[0]||hoje();return lista(c,A.listar(gid(c),uid(c),admin(c),{de:inicioDia(d),ate:inicioDia(d)+7*86400000}),'🗓️ *PRÓXIMOS SETE DIAS*')}),
    cmd('agendamentomes','Lista reservas do mês: #agendamentomes AAAA-MM.',async c=>{const m=args(c)[0]||hoje().slice(0,7);const d=new Date(m+'-01T00:00:00');return lista(c,A.listar(gid(c),uid(c),admin(c),{de:d.getTime(),ate:new Date(d.getFullYear(),d.getMonth()+1,1).getTime()}),'🗓️ *AGENDA DO MÊS '+m+'*')}),
    cmd('agendamentoconfirmar','Confirma uma reserva pendente (equipe): #agendamentoconfirmar <id>.',async c=>resposta(c,A.alterarEstado(gid(c),uid(c),admin(c),args(c)[0],'confirmado'),x=>'✅ Reserva '+x.agendamento.id+' confirmada.')),
    cmd('agendamentorecusar','Recusa uma reserva pendente (equipe).',async c=>resposta(c,A.alterarEstado(gid(c),uid(c),admin(c),args(c)[0],'recusado'),x=>'Reserva '+x.agendamento.id+' recusada.')),
    cmd('agendamentocancelar','Cancela sua reserva pendente/confirmada ou a reserva selecionada (equipe).',async c=>resposta(c,A.alterarEstado(gid(c),uid(c),admin(c),args(c)[0],'cancelado'),x=>'Reserva '+x.agendamento.id+' cancelada.')),
    cmd('agendamentoreagendar','Reagenda: #agendamentoreagendar <id> AAAA-MM-DD HH:MM.',async c=>{const a=args(c);return resposta(c,A.reagendar(gid(c),uid(c),admin(c),a[0],a[1],a[2]),x=>'Reserva reagendada para '+new Date(x.agendamento.inicio).toLocaleString('pt-BR')+'.')}),
    cmd('agendamentofinalizar','Marca uma reserva confirmada como concluída.',async c=>resposta(c,A.alterarEstado(gid(c),uid(c),admin(c),args(c)[0],'finalizado'),x=>'Reserva '+x.agendamento.id+' finalizada.')),
    cmd('agendamentofaltou','Registra ausência do cliente em uma reserva confirmada.',async c=>resposta(c,A.alterarEstado(gid(c),uid(c),admin(c),args(c)[0],'faltou'),x=>'Ausência registrada para '+x.agendamento.id+'.')),
    cmd('agendamentopresenca','Registra comparecimento ou falta: #agendamentopresenca <id> compareceu|faltou.',async c=>resposta(c,A.presenca(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Presença atualizada: '+x.agendamento.estado+'.')),
    cmd('agendamentohistorico','Consulta a trilha de auditoria da reserva.',async c=>lista(c,A.historico(gid(c),uid(c),admin(c),args(c)[0]),'📚 *HISTÓRICO*',x=>x.tipo+' · '+x.autor+' · '+new Date(x.em).toLocaleString('pt-BR'))),
    cmd('agendamentotags','Define marcadores de uma reserva: #agendamentotags <id> tag1,tag2.',async c=>resposta(c,A.tags(gid(c),uid(c),admin(c),args(c)[0],args(c).slice(1).join(' ')),x=>'Marcadores: '+x.agendamento.tags.join(', '))),
    cmd('agendamentolocal','Altera o local de uma reserva: #agendamentolocal <id> <local>.',async c=>resposta(c,A.campo(gid(c),uid(c),admin(c),args(c)[0],'local',args(c).slice(1).join(' ')),x=>'Local atualizado.')),
    cmd('agendamentoobservacao','Atualiza observação da reserva: #agendamentoobservacao <id> <texto>.',async c=>resposta(c,A.campo(gid(c),uid(c),admin(c),args(c)[0],'observacao',args(c).slice(1).join(' ')),x=>'Observação atualizada.')),
    cmd('agendamentoprofissionais','Lista profissionais cadastrados.',async c=>lista(c,A.profissionais(gid(c)),'👥 *PROFISSIONAIS*',x=>x)),
    cmd('agendamentoprofissionaladd','Cadastra profissional (admin): #agendamentoprofissionaladd <nome>.',async c=>resposta(c,A.profissionalAdicionar(gid(c),uid(c),admin(c),args(c).join(' ')),x=>'Profissionais: '+x.itens.join(', '))),
    cmd('agendamentoprofissionalremover','Remove profissional sem apagar reservas históricas.',async c=>resposta(c,A.profissionalRemover(gid(c),uid(c),admin(c),args(c).join(' ')),x=>'Profissional removido.')),
    cmd('agendamentoservicos','Lista serviços e durações cadastrados.',async c=>lista(c,A.servicos(gid(c)),'🧾 *SERVIÇOS*',x=>x.nome+' · '+x.duracao+' min · R$ '+x.preco.toFixed(2))),
    cmd('agendamentoservicoadd','Cadastra serviço: #agendamentoservicoadd <nome> <minutos> [preço].',async c=>{const a=args(c);return resposta(c,A.servicoAdicionar(gid(c),uid(c),admin(c),a[0],a[1],a[2]||0),x=>'Serviço cadastrado: '+a[0]+'.')}),
    cmd('agendamentoservicoremover','Remove serviço sem reservas ativas.',async c=>resposta(c,A.servicoRemover(gid(c),uid(c),admin(c),args(c)[0]),x=>'Serviço removido.')),
    cmd('agendamentodisponibilidade','Consulta horários livres: #agendamentodisponibilidade AAAA-MM-DD [profissional].',async c=>resposta(c,A.disponibilidade(gid(c),args(c)[0],args(c)[1]||''),x=>'Horários livres: '+(x.slots.join(', ')||'nenhum')+'.')),
    cmd('agendamentoslots','Lista quantidade e horários livres para uma data.',async c=>resposta(c,A.disponibilidade(gid(c),args(c)[0],args(c)[1]||''),x=>'Slots livres ('+x.slots.length+'): '+(x.slots.join(', ')||'nenhum')+'.')),
    cmd('agendamentobloquear','Bloqueia horário: #agendamentobloquear AAAA-MM-DD HH:MM <minutos> [motivo].',async c=>{const a=args(c);return resposta(c,A.bloquear(gid(c),uid(c),admin(c),a[0],a[1],a[2],a.slice(3).join(' ')),x=>'Horário bloqueado: '+x.bloqueio.id+'.')}),
    cmd('agendamentodesbloquear','Remove bloqueio: #agendamentodesbloquear <id>.',async c=>resposta(c,A.desbloquear(gid(c),uid(c),admin(c),args(c)[0]),x=>'Bloqueio removido.')),
    cmd('agendamentorecursos','Lista recursos compartilhados da agenda.',async c=>lista(c,A.recursos(gid(c)),'🧰 *RECURSOS*',x=>x)),
    cmd('agendamentorecursoatribuir','Atribui recurso a uma reserva: #agendamentorecursoatribuir <id> <recurso>.',async c=>resposta(c,A.recursoAtribuir(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Recurso '+x.agendamento.recurso+' atribuído à reserva '+x.agendamento.id+'.')),
    cmd('agendamentorecursoadd','Cadastra recurso: #agendamentorecursoadd <nome>.',async c=>resposta(c,A.recursoAdicionar(gid(c),uid(c),admin(c),args(c).join(' ')),x=>'Recursos: '+x.itens.join(', '))),
    cmd('agendamentorecursoremover','Remove recurso cadastrado.',async c=>resposta(c,A.recursoRemover(gid(c),uid(c),admin(c),args(c).join(' ')),x=>'Recurso removido.')),
    cmd('agendamentolistaespera','Lista pessoas aguardando vaga.',async c=>lista(c,A.listaEspera(gid(c),uid(c),admin(c)),'⏳ *LISTA DE ESPERA*',x=>x.id+' · '+x.data+' · '+x.servico+' · '+x.cliente)),
    cmd('agendamentoesperaadd','Entra na lista de espera: #agendamentoesperaadd AAAA-MM-DD <serviço> [observação].',async c=>{const a=args(c);return resposta(c,A.esperaAdicionar(gid(c),uid(c),a[0],a[1],a.slice(2).join(' ')),x=>'Você entrou na lista de espera: '+x.item.id+'.')}),
    cmd('agendamentoesperaremover','Remove registro da lista de espera pelo ID.',async c=>resposta(c,A.esperaRemover(gid(c),uid(c),admin(c),args(c)[0]),x=>'Registro removido da lista de espera.')),
    cmd('agendamentoconfiguracao','Consulta as regras da agenda do grupo.',async c=>resposta(c,A.configuracao(gid(c)),x=>'⚙️ '+JSON.stringify(x.config))),
    cmd('agendamentoconfigurar','Configura agenda: ativo, antecedencia, janela, maxdia, duracao ou local.',async c=>{const a=args(c);return resposta(c,A.configurar(gid(c),uid(c),admin(c),a[0],a.slice(1).join(' ')),x=>'Configuração atualizada. '+JSON.stringify(x.config))}),
    cmd('agendamentohorarios','Lista horários de funcionamento por dia da semana.',async c=>resposta(c,A.horarios(gid(c)),x=>'🕒 '+Object.entries(x.horarios).map(([d,h])=>d+': '+h.inicio+'-'+h.fim).join('\n'))),
    cmd('agendamentohorarioadd','Define horário: #agendamentohorarioadd <dia 0-6> HH:MM HH:MM.',async c=>{const a=args(c);return resposta(c,A.horarioAdicionar(gid(c),uid(c),admin(c),a[0],a[1],a[2]),x=>'Horário atualizado.')} ),
    cmd('agendamentohorarioremover','Fecha um dia da semana: #agendamentohorarioremover <dia 0-6>.',async c=>resposta(c,A.horarioRemover(gid(c),uid(c),admin(c),args(c)[0]),x=>'Dia removido do horário de funcionamento.')),
    cmd('agendamentolembretes','Lista lembretes configurados para suas reservas.',async c=>lista(c,A.lembretes(gid(c),uid(c),admin(c)),'🔔 *LEMBRETES*',x=>x.id+' · '+new Date(x.lembreteEm).toLocaleString('pt-BR'))),
    cmd('agendamentolembrete','Define lembrete: #agendamentolembrete <id> <minutos antes>.',async c=>resposta(c,A.lembrete(gid(c),uid(c),args(c)[0],args(c)[1]),x=>'Lembrete programado para '+new Date(x.agendamento.lembreteEm).toLocaleString('pt-BR')+'.')),
    cmd('agendamentostatisticas','Mostra volume e estados da agenda.',async c=>resposta(c,A.estatisticas(gid(c),uid(c),admin(c)),x=>'📊 Total: '+x.total+' · '+JSON.stringify(x.estados))),
    cmd('agendamentorelatorio','Relatório por período: #agendamentorelatorio [AAAA-MM-DD] [AAAA-MM-DD].',async c=>{const a=args(c);return resposta(c,A.relatorio(gid(c),uid(c),admin(c),a[0],a[1]),x=>'📈 Reservas no período: '+x.total)}),
    cmd('agendamentoexportar','Exporta reservas visíveis em CSV textual.',async c=>resposta(c,A.exportar(gid(c),uid(c),admin(c)),x=>'📤 CSV ('+x.total+')\n'+x.csv.slice(0,3000))),
    cmd('agendamentocategoria','Classifica reserva: #agendamentocategoria <id> <categoria>.',async c=>resposta(c,A.categoria(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Categoria atualizada: '+x.agendamento.categoria+'.')),
    cmd('agendamentocategoriaadd','Cria categoria de agendamento (admin).',async c=>resposta(c,A.categoriaAdicionar(gid(c),uid(c),admin(c),args(c).join(' ')),x=>'Categorias: '+x.itens.join(', '))),
    cmd('agendamentocategoriaremover','Remove categoria sem reservas ativas.',async c=>resposta(c,A.categoriaRemover(gid(c),uid(c),admin(c),args(c).join(' ')),x=>'Categoria removida.')),
    cmd('agendamentoliberar','Libera profissional atribuído a uma reserva (equipe).',async c=>resposta(c,A.liberar(gid(c),uid(c),admin(c),args(c)[0]),x=>'Profissional liberado; reserva permanece na agenda.'))
]
