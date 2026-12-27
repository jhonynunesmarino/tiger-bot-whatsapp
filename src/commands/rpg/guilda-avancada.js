// 🏰 Comandos da expansão de guildas: recrutamento, governança e operações.
const A = require('../../lib/rpg/guilda-avancada')
const { obter, alvoJogador, num } = require('./_comum')
const { parseDuracao } = require('../../lib/util')

const textoApos = ctx => String(ctx.body || '').slice(String(ctx.prefix || '#').length).trim().replace(/^\S+\s*/, '')
const comando = (name, description, run) => ({
    name, categoria: 'clans', description,
    run: async (sock, msg, ctx) => {
        const j = await obter(ctx)
        if (!j) return
        return run(sock, msg, ctx, j)
    }
})
const falha = r => '❌ ' + (r?.erro || 'Não foi possível concluir a operação.')
const sucesso = (r, texto) => r?.ok ? texto(r) : falha(r)

module.exports = [
    comando('guildaconvidar', 'Convida um jogador com personagem para a guilda: #guildaconvidar @pessoa.', async (_s, _m, ctx) => {
        const alvo = alvoJogador(ctx)
        if (!alvo) return ctx.reply('Marque um jogador que tenha personagem.')
        const r = A.convidar(ctx.senderId, alvo.id)
        return ctx.reply(sucesso(r, x => '📨 Convite ' + x.convite.id + ' enviado para ' + alvo.j.nome + '. Expira em 7 dias.'))
    }),
    comando('guildaconvites', 'Lista convites de guilda recebidos e enviados ainda pendentes.', async (_s, _m, ctx) => {
        const r = A.listarConvites(ctx.senderId)
        if (!r.ok) return ctx.reply(falha(r))
        const linha = (x, direcao) => '• ' + x.id + ' — ' + x.guilda + ' (' + direcao + ')'
        const itens = [...r.recebidos.map(x => linha(x, 'recebido')), ...r.enviados.map(x => linha(x, 'enviado'))]
        return ctx.reply(itens.length ? '📨 *CONVITES PENDENTES*\n' + itens.join('\n') + '\n\nAceitar: ' + ctx.prefix + 'guildaaceitarconvite <id> · Recusar: ' + ctx.prefix + 'guildarecusarconvite <id>' : '📭 Você não tem convites pendentes.')
    }),
    comando('guildaaceitarconvite', 'Aceita um convite recebido: #guildaaceitarconvite <id>.', async (_s, _m, ctx) => {
        const r = A.responderConvite(ctx.senderId, String(ctx.args[0] || '').toUpperCase(), true)
        return ctx.reply(sucesso(r, x => '🏰 Você entrou em ' + x.guilda.nome + '!'))
    }),
    comando('guildarecusarconvite', 'Recusa um convite recebido: #guildarecusarconvite <id>.', async (_s, _m, ctx) => {
        const r = A.responderConvite(ctx.senderId, String(ctx.args[0] || '').toUpperCase(), false)
        return ctx.reply(sucesso(r, () => 'Convite recusado.'))
    }),
    comando('guildacancelarconvite', 'Cancela um convite enviado pela sua guilda: #guildacancelarconvite <id>.', async (_s, _m, ctx) => {
        const r = A.cancelarConvite(ctx.senderId, String(ctx.args[0] || '').toUpperCase())
        return ctx.reply(sucesso(r, () => 'Convite cancelado.'))
    }),
    comando('guildacandidatar', 'Envia candidatura: #guildacandidatar <guilda> | <mensagem opcional>.', async (_s, _m, ctx) => {
        const partes = textoApos(ctx).split('|').map(x => x.trim())
        const r = A.candidatar(ctx.senderId, partes[0], partes.slice(1).join(' | '))
        return ctx.reply(sucesso(r, x => '📝 Candidatura ' + x.candidatura.id + ' enviada para ' + x.guilda.nome + '.'))
    }),
    comando('guildacandidaturas', 'Lista candidaturas pendentes da sua guilda.', async (_s, _m, ctx) => {
        const r = A.listarCandidaturas(ctx.senderId)
        if (!r.ok) return ctx.reply(falha(r))
        return ctx.reply(r.candidaturas.length ? '📝 *CANDIDATURAS*\n' + r.candidaturas.map(x => '• ' + x.id + ' — ' + x.jogador + ': ' + (x.mensagem || 'sem mensagem')).join('\n') : '📭 Nenhuma candidatura pendente.')
    }),
    comando('guildaaprovar', 'Aprova uma candidatura pendente: #guildaaprovar <id>.', async (_s, _m, ctx) => {
        const r = A.decidirCandidatura(ctx.senderId, String(ctx.args[0] || '').toUpperCase(), true)
        return ctx.reply(sucesso(r, x => '✅ Candidatura aprovada; ' + x.candidatura.jogador + ' entrou na guilda.'))
    }),
    comando('guildareprovar', 'Reprova uma candidatura pendente: #guildareprovar <id>.', async (_s, _m, ctx) => {
        const r = A.decidirCandidatura(ctx.senderId, String(ctx.args[0] || '').toUpperCase(), false)
        return ctx.reply(sucesso(r, () => 'Candidatura reprovada.'))
    }),
    comando('guildasuspender', 'Suspende membro da guilda: #guildasuspender @pessoa <motivo>.', async (_s, _m, ctx) => {
        const alvo = alvoJogador(ctx); if (!alvo) return ctx.reply('Marque um membro da guilda.')
        const r = A.suspender(ctx.senderId, alvo.id, ctx.args.slice(1).join(' '))
        return ctx.reply(sucesso(r, () => alvo.j.nome + ' foi suspenso da participação na guilda.'))
    }),
    comando('guildareativar', 'Reativa membro suspenso: #guildareativar @pessoa.', async (_s, _m, ctx) => {
        const alvo = alvoJogador(ctx); if (!alvo) return ctx.reply('Marque um membro da guilda.')
        const r = A.reativar(ctx.senderId, alvo.id)
        return ctx.reply(sucesso(r, () => alvo.j.nome + ' foi reativado.'))
    }),
    comando('guildaexpulsos', 'Lista os registros recentes de membros expulsos da guilda.', async (_s, _m, ctx) => {
        const r = A.expulsos(ctx.senderId)
        if (!r.ok) return ctx.reply(falha(r))
        return ctx.reply(r.expulsos.length ? '🚪 *EXPULSÕES REGISTRADAS*\n' + r.expulsos.map(x => '• ' + x.nome + ' — ' + new Date(x.em).toLocaleDateString('pt-BR')).join('\n') : 'Nenhuma expulsão registrada.')
    }),
    comando('guildaregras', 'Mostra as regras internas da guilda.', async (_s, _m, ctx) => {
        const r = A.contexto(ctx.senderId)
        return ctx.reply(r.ok ? '📜 *REGRAS — ' + r.guilda.nome + '*\n\n' + (r.guilda.regras || 'Nenhuma regra cadastrada.') : falha(r))
    }),
    comando('guildadefinirregras', 'Define regras internas: #guildadefinirregras <texto>. Somente líder.', async (_s, _m, ctx) => {
        const r = A.definirRegras(ctx.senderId, textoApos(ctx))
        return ctx.reply(sucesso(r, () => '📜 Regras da guilda atualizadas.'))
    }),
    comando('guildacargos', 'Lista cargos e mostra o cargo atual de cada membro.', async (_s, _m, ctx) => {
        const r = A.listarCargos(ctx.senderId)
        return ctx.reply(sucesso(r, x => '🛡️ *CARGOS DA GUILDA*\n' + x.membros.map(m => '• ' + m.nome + ': ' + m.cargo).join('\n') + '\n\nCargos: ' + x.cargos.join(', ')))
    }),
    comando('guildaatribuircargo', 'Atribui cargo: #guildaatribuircargo @pessoa oficial|recrutador|tesoureiro|moderador|membro.', async (_s, _m, ctx) => {
        const alvo = alvoJogador(ctx); if (!alvo) return ctx.reply('Marque um membro da guilda.')
        const nomeCargo = String(ctx.args.at(-1) || '').toLowerCase()
        const r = A.atribuirCargo(ctx.senderId, alvo.id, nomeCargo)
        return ctx.reply(sucesso(r, x => '🛡️ Cargo de ' + alvo.j.nome + ' definido como ' + x.cargo + '.'))
    }),
    comando('guildarevogarcargo', 'Remove cargo especial e retorna o membro ao cargo padrão.', async (_s, _m, ctx) => {
        const alvo = alvoJogador(ctx); if (!alvo) return ctx.reply('Marque um membro da guilda.')
        const r = A.revogarCargo(ctx.senderId, alvo.id)
        return ctx.reply(sucesso(r, () => 'Cargo especial de ' + alvo.j.nome + ' removido.'))
    }),
    comando('guildapermissoes', 'Mostra permissões padrão e personalizadas dos cargos.', async (_s, _m, ctx) => {
        const r = A.listarPermissoes(ctx.senderId)
        if (!r.ok) return ctx.reply(falha(r))
        return ctx.reply('🔐 *PERMISSÕES POR CARGO*\n' + Object.entries(r.permissoes).map(([c, p]) => '• *' + c + '*: ' + (Object.entries(p).filter(([, v]) => v).map(([k]) => k).join(', ') || 'sem permissões extras')).join('\n'))
    }),
    comando('guildadefinirpermissao', 'Define permissão: #guildadefinirpermissao <cargo> <permissao> on|off.', async (_s, _m, ctx) => {
        const [c, p, v] = ctx.args.map(x => String(x).toLowerCase())
        const r = A.definirPermissao(ctx.senderId, c, p, v === 'on' ? true : v === 'off' ? false : null)
        return ctx.reply(sucesso(r, () => '🔐 Permissão ' + p + ' para ' + c + ' atualizada.'))
    }),
    comando('guildahistorico', 'Consulta auditoria recente da guilda: #guildahistorico [limite].', async (_s, _m, ctx) => {
        const r = A.historico(ctx.senderId, Number(ctx.args[0]) || 20)
        return ctx.reply(sucesso(r, x => x.itens.length ? '📚 *HISTÓRICO*\n' + x.itens.map(v => '• ' + v.tipo + ' — ' + v.autor + ' · ' + new Date(v.em).toLocaleString('pt-BR')).join('\n') : 'Histórico vazio.'))
    }),
    comando('guildaextrato', 'Consulta entradas e saídas do banco: #guildaextrato [limite].', async (_s, _m, ctx) => {
        const r = A.extrato(ctx.senderId, Number(ctx.args[0]) || 20)
        return ctx.reply(sucesso(r, x => '🏦 *EXTRATO* · Saldo ' + num(x.saldo) + '\n' + (x.itens.length ? x.itens.map(v => '• ' + v.tipo + ' ' + num(v.valor) + ' · ' + v.autor + ' · ' + v.detalhe).join('\n') : 'Sem movimentações registradas.')))
    }),
    comando('guildacontribuicoes', 'Lista contribuições individuais de todos os membros.', async (_s, _m, ctx) => {
        const r = A.contribuicoes(ctx.senderId)
        return ctx.reply(sucesso(r, x => x.itens.length ? '🤝 *CONTRIBUIÇÕES*\n' + x.itens.map(v => '• ' + v.nome + ': ' + num(v.valor) + ' moedas').join('\n') : 'Ainda não há contribuições.'))
    }),
    comando('guildameta', 'Cria meta financeira: #guildameta <valor> <nome da meta>.', async (_s, _m, ctx) => {
        const valor = Number(ctx.args[0]), titulo = ctx.args.slice(1).join(' ')
        const r = A.criarMeta(ctx.senderId, titulo, valor)
        return ctx.reply(sucesso(r, x => '🎯 Meta ' + x.meta.id + ' — ' + x.meta.titulo + ' criada: ' + num(valor) + ' moedas.'))
    }),
    comando('guildametas', 'Lista metas financeiras abertas e encerradas.', async (_s, _m, ctx) => {
        const r = A.listarMetas(ctx.senderId)
        return ctx.reply(sucesso(r, x => x.metas.length ? '🎯 *METAS DA GUILDA*\n' + x.metas.map(m => '• *' + m.id + '* ' + m.titulo + ': ' + num(m.arrecadado) + '/' + num(m.alvo) + ' · ' + m.estado).join('\n') : 'Nenhuma meta cadastrada.'))
    }),
    comando('guildadoarmeta', 'Contribui para uma meta: #guildadoarmeta <id> <valor>.', async (_s, _m, ctx) => {
        const r = A.doarMeta(ctx.senderId, String(ctx.args[0] || '').toUpperCase(), Number(ctx.args[1]))
        return ctx.reply(sucesso(r, x => '🎯 Contribuição registrada. Meta: ' + num(x.meta.arrecadado) + '/' + num(x.meta.alvo) + ' · Banco ' + num(x.saldo) + '.'))
    }),
    comando('guildaencerrarmeta', 'Encerra uma meta: #guildaencerrarmeta <id>. Somente líder.', async (_s, _m, ctx) => {
        const r = A.encerrarMeta(ctx.senderId, String(ctx.args[0] || '').toUpperCase())
        return ctx.reply(sucesso(r, x => 'Meta ' + x.meta.titulo + ' encerrada: ' + x.meta.estado + '.'))
    }),
    comando('guildaarmazem', 'Consulta itens disponíveis no armazém compartilhado da guilda.', async (_s, _m, ctx) => {
        const r = A.armazem(ctx.senderId)
        return ctx.reply(sucesso(r, x => x.itens.length ? '📦 *ARMAZÉM DA GUILDA*\n' + x.itens.map(v => '• ' + v.nome + ' x' + v.qtd + ' (' + v.id + ')').join('\n') : 'Armazém vazio.'))
    }),
    comando('guildadoaritem', 'Deposita item não equipado: #guildadoaritem <id-do-item> [qtd].', async (_s, _m, ctx) => {
        const r = A.depositarItem(ctx.senderId, String(ctx.args[0] || '').toLowerCase(), Number(ctx.args[1] || 1))
        return ctx.reply(sucesso(r, x => '📦 Depositado ' + x.item + ' x' + x.qtd + ' no armazém da guilda.'))
    }),
    comando('guildaretiraritem', 'Retira item do armazém (cargo com permissão): #guildaretiraritem <id-do-item> [qtd].', async (_s, _m, ctx) => {
        const r = A.retirarItem(ctx.senderId, String(ctx.args[0] || '').toLowerCase(), Number(ctx.args[1] || 1))
        return ctx.reply(sucesso(r, x => '📦 Retirado ' + x.item + ' x' + x.qtd + ' para sua mochila.'))
    }),
    comando('guildalogitens', 'Consulta o histórico recente do armazém: #guildalogitens [limite].', async (_s, _m, ctx) => {
        const r = A.logItens(ctx.senderId, Number(ctx.args[0]) || 20)
        return ctx.reply(sucesso(r, x => x.itens.length ? '📦 *MOVIMENTAÇÕES DO ARMAZÉM*\n' + x.itens.map(v => '• ' + v.tipo + ' ' + v.item + ' x' + v.qtd + ' · ' + v.autor).join('\n') : 'Sem movimentações.'))
    }),
    comando('guildaevento', 'Agenda evento: #guildaevento <tempo> <título> (até 30 dias).', async (_s, _m, ctx) => {
        const ms = parseDuracao(ctx.args[0]), titulo = ctx.args.slice(1).join(' ')
        const r = A.criarEvento(ctx.senderId, titulo, ms)
        return ctx.reply(sucesso(r, x => '📅 Evento ' + x.evento.id + ' — ' + x.evento.titulo + ' criado para ' + new Date(x.evento.inicioEm).toLocaleString('pt-BR') + '.'))
    }),
    comando('guildaeventos', 'Lista eventos futuros abertos e participantes confirmados.', async (_s, _m, ctx) => {
        const r = A.listarEventos(ctx.senderId)
        return ctx.reply(sucesso(r, x => x.eventos.length ? '📅 *EVENTOS*\n' + x.eventos.map(v => '• *' + v.id + '* ' + v.titulo + ' — ' + new Date(v.inicioEm).toLocaleString('pt-BR') + ' · ' + v.participantes.length + ' confirmado(s)').join('\n') : 'Nenhum evento aberto.'))
    }),
    comando('guildaconfirmar', 'Confirma presença em evento: #guildaconfirmar <id>.', async (_s, _m, ctx) => {
        const r = A.confirmarEvento(ctx.senderId, String(ctx.args[0] || '').toUpperCase())
        return ctx.reply(sucesso(r, x => '✅ Presença confirmada em ' + x.evento.titulo + '.'))
    }),
    comando('guildaencerrar', 'Encerra evento da guilda: #guildaencerrar <id>.', async (_s, _m, ctx) => {
        const r = A.encerrarEvento(ctx.senderId, String(ctx.args[0] || '').toUpperCase())
        return ctx.reply(sucesso(r, x => '📅 Evento ' + x.evento.titulo + ' encerrado com ' + x.evento.participantes.length + ' participante(s).'))
    }),
    comando('guildatarefa', 'Cria tarefa cooperativa: #guildatarefa <descrição>.', async (_s, _m, ctx) => {
        const r = A.criarTarefa(ctx.senderId, textoApos(ctx))
        return ctx.reply(sucesso(r, x => '📋 Tarefa ' + x.tarefa.id + ' — ' + x.tarefa.titulo + ' criada.'))
    }),
    comando('guildatarefas', 'Lista tarefas abertas e aguardando aprovação.', async (_s, _m, ctx) => {
        const r = A.listarTarefas(ctx.senderId)
        return ctx.reply(sucesso(r, x => x.tarefas.length ? '📋 *TAREFAS*\n' + x.tarefas.map(t => '• *' + t.id + '* ' + t.titulo + ' — ' + t.estado).join('\n') : 'Nenhuma tarefa pendente.'))
    }),
    comando('guildaconcluir', 'Envia tarefa concluída para revisão: #guildaconcluir <id>.', async (_s, _m, ctx) => {
        const r = A.concluirTarefa(ctx.senderId, String(ctx.args[0] || '').toUpperCase())
        return ctx.reply(sucesso(r, x => '📋 Tarefa ' + x.tarefa.id + ' enviada para aprovação.'))
    }),
    comando('guildaverificar', 'Aprova tarefa enviada por membro: #guildaverificar <id>.', async (_s, _m, ctx) => {
        const r = A.verificarTarefa(ctx.senderId, String(ctx.args[0] || '').toUpperCase())
        return ctx.reply(sucesso(r, x => '✅ Tarefa ' + x.tarefa.id + ' aprovada; ponto de atividade concedido.'))
    }),
    comando('guildacancelartarefa', 'Cancela tarefa em andamento: #guildacancelartarefa <id>.', async (_s, _m, ctx) => {
        const r = A.cancelarTarefa(ctx.senderId, String(ctx.args[0] || '').toUpperCase())
        return ctx.reply(sucesso(r, x => 'Tarefa ' + x.tarefa.id + ' cancelada.'))
    }),
    comando('guildaanunciar', 'Publica comunicado para a guilda: #guildaanunciar <texto>.', async (_s, _m, ctx) => {
        const r = A.anunciar(ctx.senderId, textoApos(ctx))
        return ctx.reply(sucesso(r, x => '📣 Comunicado ' + x.aviso.id + ' publicado no mural da guilda.'))
    }),
    comando('guildaavisos', 'Lista comunicados recentes da guilda.', async (_s, _m, ctx) => {
        const r = A.listarAvisos(ctx.senderId)
        return ctx.reply(sucesso(r, x => x.avisos.length ? '📣 *MURAL DA GUILDA*\n' + x.avisos.map(v => '• *' + v.id + '* ' + v.texto + ' — ' + v.autor).join('\n') : 'Nenhum comunicado.'))
    }),
    comando('guildaatividade', 'Consulta atividade sua ou de um membro: #guildaatividade [@pessoa].', async (_s, _m, ctx) => {
        const alvo = alvoJogador(ctx), id = alvo?.id || ctx.senderId
        const r = A.atividade(ctx.senderId, id)
        return ctx.reply(sucesso(r, x => '📈 Atividade de ' + x.membro + ': ' + x.total + ' ações registradas.\n' + x.recentes.map(v => '• ' + v.tipo).join('\n')))
    }),
    comando('guildaranking', 'Ranking interno por pontos, contribuições e tarefas aprovadas.', async (_s, _m, ctx) => {
        const r = A.ranking(ctx.senderId)
        return ctx.reply(sucesso(r, x => '🏆 *RANKING DA GUILDA*\n' + x.itens.map((v, i) => (i + 1) + '. ' + v.nome + ' — ' + v.pontos + ' pts · ' + num(v.contribuicoes) + ' moedas · ' + v.tarefas + ' tarefas').join('\n')))
    }),
    comando('guildaperfil', 'Mostra perfil, descrição, nível coletivo e alianças: #guildaperfil [nome].', async (_s, _m, ctx) => {
        const r = A.perfil(ctx.senderId, ctx.args.join(' '))
        return ctx.reply(sucesso(r, x => '🏰 *' + x.nome + '*\n' + (x.descricao || 'Sem descrição.') + '\nLíder: ' + x.lider + ' · Membros: ' + x.membros.length + '\nNível coletivo: ' + x.nivelTotal + ' · Banco: ' + num(x.banco) + ' · Alianças: ' + x.aliancas))
    }),
    comando('guildaeditar', 'Edita descrição pública da guilda: #guildaeditar <texto>. Somente líder.', async (_s, _m, ctx) => {
        const r = A.editarPerfil(ctx.senderId, textoApos(ctx))
        return ctx.reply(sucesso(r, () => '🏰 Descrição pública da guilda atualizada.'))
    }),
    comando('guildaalianca', 'Propõe aliança: #guildaalianca <nome da guilda>. Somente líder.', async (_s, _m, ctx) => {
        const r = A.proporAlianca(ctx.senderId, ctx.args.join(' '))
        return ctx.reply(sucesso(r, x => '🤝 Proposta ' + x.pedido.id + ' enviada para ' + x.guilda + '. O outro líder precisa aceitar.'))
    }),
    comando('guildaaliancas', 'Lista alianças ativas e propostas recebidas.', async (_s, _m, ctx) => {
        const r = A.listarAliancas(ctx.senderId)
        return ctx.reply(sucesso(r, x => '🤝 *ALIANÇAS*\nAtivas: ' + (x.ativas.map(a => a.nome).join(', ') || 'nenhuma') + '\nRecebidas: ' + (x.recebidas.map(a => a.id + ' · ' + a.guilda).join(', ') || 'nenhuma') + '\nEnviadas: ' + (x.enviadas.map(a => a.id + ' · ' + a.guilda).join(', ') || 'nenhuma')))
    }),
    comando('guildaaceitaralianca', 'Aceita proposta de aliança: #guildaaceitaralianca <id>.', async (_s, _m, ctx) => {
        const r = A.decidirAlianca(ctx.senderId, String(ctx.args[0] || '').toUpperCase(), true)
        return ctx.reply(sucesso(r, () => '🤝 Aliança aceita e registrada nos dois lados.'))
    }),
    comando('guildarecusaralianca', 'Recusa proposta de aliança: #guildarecusaralianca <id>.', async (_s, _m, ctx) => {
        const r = A.decidirAlianca(ctx.senderId, String(ctx.args[0] || '').toUpperCase(), false)
        return ctx.reply(sucesso(r, () => 'Proposta de aliança recusada.'))
    }),
    comando('guildadesfazeralianca', 'Desfaz aliança ativa: #guildadesfazeralianca <nome da guilda>. Somente líder.', async (_s, _m, ctx) => {
        const r = A.desfazerAlianca(ctx.senderId, ctx.args.join(' '))
        return ctx.reply(sucesso(r, x => 'Aliança com ' + x.guilda + ' desfeita nos dois lados.'))
    })
]
