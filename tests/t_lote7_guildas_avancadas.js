const path = require('path')
const { teste, secao } = require('./_helpers')

module.exports = async (_handler, R) => {
    secao('Lote 7 — 50 comandos de guildas avançadas')
    const jogador = require(path.join(R, 'src/lib/jogador'))
    const social = require(path.join(R, 'src/lib/rpg/social'))
    const A = require(path.join(R, 'src/lib/rpg/guilda-avancada'))
    const comandos = require(path.join(R, 'src/commands'))
    const nomes = [
        'guildaconvidar','guildaconvites','guildaaceitarconvite','guildarecusarconvite','guildacancelarconvite',
        'guildacandidatar','guildacandidaturas','guildaaprovar','guildareprovar','guildasuspender','guildareativar','guildaexpulsos',
        'guildaregras','guildadefinirregras','guildacargos','guildaatribuircargo','guildarevogarcargo','guildapermissoes','guildadefinirpermissao',
        'guildahistorico','guildaextrato','guildacontribuicoes','guildameta','guildametas','guildadoarmeta','guildaencerrarmeta',
        'guildaarmazem','guildadoaritem','guildaretiraritem','guildalogitens','guildaevento','guildaeventos','guildaconfirmar','guildaencerrar',
        'guildatarefa','guildatarefas','guildaconcluir','guildaverificar','guildacancelartarefa','guildaanunciar','guildaavisos',
        'guildaatividade','guildaranking','guildaperfil','guildaeditar','guildaalianca','guildaaliancas','guildaaceitaralianca',
        'guildarecusaralianca','guildadesfazeralianca'
    ]
    teste('50 nomes canônicos novos, únicos e sem aliases duplicados', nomes.length === 50 && new Set(nomes).size === 50)
    teste('todos os 50 comandos são carregados na categoria clans', nomes.every(n => comandos[n]?.name === n && comandos[n].categoria === 'clans' && typeof comandos[n].run === 'function'))

    const AID = '5577888800001', BID = '5577888800002', CID = '5577888800003'
    const DID = '5577888800004', EID = '5577888800005', FID = '5577888800006'
    for (const [id, nome] of [[AID,'Líder Avançado'],[BID,'Membro Avançado'],[CID,'Convidado'],[DID,'Líder Beta'],[EID,'Candidato Beta'],[FID,'Candidato Gama']]) {
        jogador.criar(id, nome)
        const j = jogador.pegar(id); j.nivel = 10; j.moedas = 20000
    }
    jogador.salvar()
    teste('cria duas guildas para testar isolamento e diplomacia', social.criarGuilda(AID, 'Aurora').ok && social.criarGuilda(DID, 'Nebula').ok)
    teste('membro entra na guilda principal', social.entrarGuilda(BID, 'Aurora').ok)

    const convite = A.convidar(AID, CID)
    teste('líder envia convite com ID e expiração', convite.ok && /^CV\d{5}$/.test(convite.convite.id) && convite.convite.expiraEm > convite.convite.criadoEm)
    teste('jogador sem guilda consegue listar convite recebido', A.listarConvites(CID).recebidos.some(x => x.id === convite.convite.id))
    teste('destinatário aceita convite e entra na guilda', A.responderConvite(CID, convite.convite.id, true).ok && jogador.pegar(CID).guilda === 'aurora')
    teste('não aceita o mesmo convite duas vezes', !A.responderConvite(CID, convite.convite.id, true).ok)

    const conviteCancelar = A.convidar(AID, EID)
    teste('convite enviado pode ser cancelado pelo autor', conviteCancelar.ok && A.cancelarConvite(AID, conviteCancelar.convite.id).ok)
    const conviteRecusar = A.convidar(AID, FID)
    teste('destinatário pode recusar convite', conviteRecusar.ok && A.responderConvite(FID, conviteRecusar.convite.id, false).ok)

    const candidatura = A.candidatar(EID, 'Aurora', 'Quero colaborar com eventos')
    teste('jogador envia candidatura para guilda aberta', candidatura.ok && A.listarCandidaturas(AID).candidaturas.some(x => x.id === candidatura.candidatura.id))
    teste('líder aprova candidatura e adiciona membro', A.decidirCandidatura(AID, candidatura.candidatura.id, true).ok && jogador.pegar(EID).guilda === 'aurora')
    const outra = A.candidatar(FID, 'Aurora', 'Tenho interesse')
    teste('líder pode reprovar outra candidatura', outra.ok && A.decidirCandidatura(AID, outra.candidatura.id, false).ok)

    teste('líder suspende membro sem removê-lo da guilda', A.suspender(AID, BID, 'revisão de conduta').ok && jogador.pegar(BID).guilda === 'aurora')
    teste('membro suspenso não executa ações avançadas', !A.atividade(BID).ok)
    teste('líder reativa membro suspenso', A.reativar(AID, BID).ok && A.contexto(BID).ok)
    teste('não suspende o próprio líder', !A.suspender(AID, AID, 'teste').ok)

    teste('líder define regras internas', A.definirRegras(AID, 'Respeitar membros e cumprir acordos.')?.ok)
    teste('regras ficam persistidas na guilda', A.contexto(BID).guilda.regras.includes('Respeitar'))
    teste('lista cargos dos membros', A.listarCargos(AID).membros.length === 4)
    teste('líder atribui cargo de recrutador', A.atribuirCargo(AID, BID, 'recrutador').ok && A.listarCargos(AID).membros.find(x => x.id === BID).cargo === 'recrutador')
    teste('recrutador recebe permissão padrão para convidar', A.convidar(BID, FID).ok)
    const conviteB = A.listarConvites(FID).recebidos.find(x => x.de === BID)
    teste('destinatário pode recusar convite do recrutador', !!conviteB && A.responderConvite(FID, conviteB.id, false).ok)
    teste('líder revoga cargo especial', A.revogarCargo(AID, BID).ok && A.listarCargos(AID).membros.find(x => x.id === BID).cargo === 'membro')
    teste('líder personaliza permissão de cargo', A.definirPermissao(AID, 'membro', 'eventos', true).ok && A.listarPermissoes(AID).permissoes.membro.eventos === true)
    teste('membro recebe permissão personalizada para eventos', A.criarEvento(BID, 'Treino de guilda', 3600000).ok)
    teste('membro sem permissão não altera regras', !A.definirRegras(BID, 'Outra regra válida para o grupo.').ok)

    teste('auditoria registra operações de recrutamento e governança', A.historico(AID, 50).itens.some(x => x.tipo === 'convite_enviado') && A.historico(AID, 50).itens.some(x => x.tipo === 'cargo_atribuido'))
    teste('depósito e saque existentes aparecem no extrato', social.doarGuilda(BID, 500).ok && social.sacarGuilda(AID, 100).ok && A.extrato(AID).itens.some(x => x.tipo === 'deposito') && A.extrato(AID).itens.some(x => x.tipo === 'saque'))
    teste('contribuições detalhadas somam depósitos por membro', A.contribuicoes(AID).itens.some(x => x.id === BID && x.valor >= 500))

    const meta = A.criarMeta(AID, 'Comprar portal da guilda', 1000)
    teste('líder cria meta com ID e valor-alvo', meta.ok && meta.meta.alvo === 1000)
    teste('membro contribui para meta e banco aumenta', A.doarMeta(BID, meta.meta.id, 300).ok && A.listarMetas(AID).metas.find(x => x.id === meta.meta.id).arrecadado === 300)
    teste('lista metas abertas e encerra meta', A.listarMetas(AID).metas.length > 0 && A.encerrarMeta(AID, meta.meta.id).ok)
    teste('não permite contribuir para meta encerrada', !A.doarMeta(BID, meta.meta.id, 10).ok)

    const item = 'pocao-vida-p'
    teste('membro deposita item não equipado no armazém', A.depositarItem(BID, item, 1).ok && A.armazem(AID).itens.some(x => x.id === item && x.qtd === 1))
    teste('cargo sem permissão não retira item do armazém', !A.retirarItem(BID, item, 1).ok)
    const pocaoAntes = jogador.pegar(AID).inventario[item] || 0
    teste('líder retira item e recebe na mochila', A.retirarItem(AID, item, 1).ok && (jogador.pegar(AID).inventario[item] || 0) === pocaoAntes + 1)
    teste('armazém rejeita item inválido e quantidade excessiva', !A.depositarItem(BID, 'item-inexistente', 1).ok && !A.depositarItem(BID, item, 1000).ok)
    teste('log de itens registra depósito e retirada', A.logItens(AID).itens.length >= 2)

    const evento = A.criarEvento(AID, 'Raid de sábado', 3600000)
    teste('líder agenda evento com data futura', evento.ok && evento.evento.inicioEm > Date.now())
    teste('membro confirma presença sem duplicar inscrição', A.confirmarEvento(BID, evento.evento.id).ok && A.confirmarEvento(BID, evento.evento.id).ok && A.listarEventos(AID).eventos.find(x => x.id === evento.evento.id).participantes.filter(x => x === BID).length === 1)
    teste('líder encerra evento e remove da agenda aberta', A.encerrarEvento(AID, evento.evento.id).ok && !A.listarEventos(AID).eventos.some(x => x.id === evento.evento.id))

    const tarefa = A.criarTarefa(AID, 'Reunir poções para a raid')
    teste('líder cria tarefa cooperativa', tarefa.ok)
    teste('membro envia tarefa concluída para revisão', A.concluirTarefa(BID, tarefa.tarefa.id).ok)
    teste('líder aprova tarefa e concede ponto de atividade', A.verificarTarefa(AID, tarefa.tarefa.id).ok && A.ranking(AID).itens.find(x => x.id === BID).pontos === 1)
    const cancelar = A.criarTarefa(AID, 'Revisar mural da guilda')
    teste('líder cancela tarefa aberta', cancelar.ok && A.cancelarTarefa(AID, cancelar.tarefa.id).ok)

    teste('líder publica comunicado no mural', A.anunciar(AID, 'Reunião geral neste sábado às 19h.').ok)
    teste('membros consultam avisos publicados', A.listarAvisos(BID).avisos.length === 1)
    teste('atividade individual agrega ações registradas', A.atividade(AID, BID).ok && A.atividade(AID, BID).total > 0)
    teste('ranking ordena pontos, contribuições e tarefas', A.ranking(AID).itens.some(x => x.id === BID))
    teste('perfil público mostra descrição e dados da guilda', A.perfil(AID).ok && A.perfil(AID).nome === 'Aurora')
    teste('líder edita descrição pública', A.editarPerfil(AID, 'Guilda focada em cooperação e aventuras.').ok && A.perfil(AID).descricao.includes('cooperação'))

    const proposta = A.proporAlianca(AID, 'Nebula')
    teste('líder propõe aliança com outra guilda', proposta.ok && /^AL\d{5}$/.test(proposta.pedido.id))
    teste('guilda de destino lista proposta recebida', A.listarAliancas(DID).recebidas.some(x => x.id === proposta.pedido.id))
    teste('segundo líder aceita e aliança fica bilateral', A.decidirAlianca(DID, proposta.pedido.id, true).ok && A.listarAliancas(AID).ativas.some(x => x.nome === 'Nebula') && A.listarAliancas(DID).ativas.some(x => x.nome === 'Aurora'))
    teste('líder pode desfazer aliança dos dois lados', A.desfazerAlianca(AID, 'Nebula').ok && A.listarAliancas(DID).ativas.length === 0)
    teste('não aceita aliança com a própria guilda', !A.proporAlianca(AID, 'Aurora').ok)

    teste('expulsão antiga gera histórico consultável', social.expulsarGuilda(AID, BID).ok && A.expulsos(AID).expulsos.some(x => x.id === BID))
    teste('expulso não acessa mais recursos da guilda', !A.contexto(BID).ok)
    teste('não transfere convite para jogador que já tem guilda', !A.convidar(AID, CID).ok)
}
