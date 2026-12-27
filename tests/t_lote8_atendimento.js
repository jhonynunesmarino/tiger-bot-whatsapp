const path = require('path')
const { teste, secao } = require('./_helpers')

module.exports = async (_handler, R) => {
    secao('Lote 8 — Central de atendimento')
    const A = require(path.join(R,'src/lib/atendimento'))
    const commands = require(path.join(R,'src/commands'))
    const menus = require(path.join(R,'src/lib/menus'))
    const grupos = require(path.join(R,'src/lib/grupos'))
    const nomes = [
        'atendimentoligar','atendimentodesligar','atendimentostatus','atendimentoagenteadd','atendimentoagenteremover','atendimentoequipe',
        'ticketabrir','tickets','ticketver','ticketassumir','ticketatribuir','tickettransferir','ticketresponder','ticketfechar','ticketreabrir',
        'ticketresolver','ticketcancelar','ticketpausar','ticketretomar','ticketprioridade','ticketcategoria','ticketcategorias',
        'ticketcategoriaadd','ticketcategoriaremover','ticketfila','ticketfilas','ticketfilaadd','ticketfilaremover','ticketnota',
        'ticketmarcar','ticketdesmarcar','tickettags','ticketobservar','ticketdesobservar','ticketbuscar','ticketmeus','ticketpendentes',
        'ticketatrasados','tickethistorico','ticketsla','ticketslaeditar','respostacriar','respostasprontas','respostaeditar','respostaremover',
        'respostausar','ticketavaliar','ticketavaliacoes','ticketcsat','ticketrelatorio','ticketexportar','ticketlimpar','ticketestatisticas'
    ]
    teste('53 comandos de atendimento distintos', nomes.length===53&&new Set(nomes).size===53)
    teste('todos os comandos carregam implementação real e categoria atendimento', nomes.every(n=>commands[n]?.name===n&&commands[n].categoria==='atendimento'&&commands[n].groupOnly===true&&typeof commands[n].run==='function'))
    teste('todos os comandos pertencem ao mapa de permissões por grupo', nomes.every(n=>grupos.CATEGORIA_DE.get(n)==='atendimento'))
    teste('menu principal inclui atendimento como categoria 12', menus.resolverMenu('12')==='atendimento'&&menus.resolverMenu('suporte')==='atendimento'&&commands['12'])
    teste('todos os comandos novos aparecem nos menus', nomes.every(n=>menus.comandosCitados().includes(n)))

    const G='120363800000001@g.us', G2='120363800000002@g.us'
    const ADMIN='550000000001', AG='550000000002', AG2='550000000003', USER='550000000004', OBS='550000000005', OUTRO='550000000006'
    teste('atendimento começa desativado', A.status(G).ativo===false)
    teste('usuário não pode ativar a central', !A.configurar(G,false,true).ok)
    teste('admin ativa a central', A.configurar(G,true,true).ok&&A.status(G).ativo)
    teste('grupo diferente mantém central isolada', A.status(G2).ativo===false&&!A.abrir(G2,USER,'Ajuda técnica').ok)
    teste('assunto curto é rejeitado', !A.abrir(G,USER,'oi').ok)
    const aberto=A.abrir(G,USER,'Problema no pagamento','Pedido #123 não foi confirmado.')
    teste('cliente abre ticket com ID sequencial e SLA', aberto.ok&&/^T\d{5}$/.test(aberto.ticket.id)&&aberto.ticket.prazoResposta>Date.now())
    const id=aberto.ticket.id
    teste('cliente vê o próprio ticket e descrição', A.ver(G,id,USER).descricao.includes('Pedido #123'))
    teste('outro cliente não acessa ticket privado', !A.ver(G,id,OUTRO).ok)
    teste('agente não cadastrado não assume ticket', !A.assumir(G,id,AG).ok)
    teste('admin cadastra agente', A.adicionarAgente(G,true,AG).ok)
    teste('agente duplicado é rejeitado', !A.adicionarAgente(G,true,AG).ok)
    teste('segundo agente também pode ser cadastrado', A.adicionarAgente(G,true,AG2).ok)
    teste('agente assume ticket aberto', A.assumir(G,id,AG).ok&&A.ver(G,id,USER).ticket.responsavel===AG)
    teste('outro agente não toma ticket já assumido', !A.assumir(G,id,AG2).ok)
    teste('agente responde publicamente e cumpre SLA', A.responder(G,id,AG,'Olá! Estamos verificando o pagamento.').ok&&A.ver(G,id,USER).ticket.prazoResposta===null)
    teste('cliente responde e ticket volta para atendimento', A.responder(G,id,USER,'Obrigado, vou aguardar.').ok&&A.ver(G,id,USER).ticket.estado==='em_atendimento')
    teste('nota interna só fica acessível à equipe', A.nota(G,id,AG,'Conferir gateway externo.').ok&&!('notas' in A.ver(G,id,USER)))
    teste('cliente não consegue criar nota interna', !A.nota(G,id,USER,'nota indevida').ok)
    teste('observador é adicionado e pode consultar', A.observar(G,id,AG,OBS,true).ok&&A.ver(G,id,OBS).ok)
    teste('observador não pode responder nem fechar ticket', !A.responder(G,id,OBS,'Resposta não autorizada').ok&&!A.estado(G,id,OBS,'fechado').ok)
    teste('agente remove observador', A.observar(G,id,AG,OBS,false).ok&&!A.ver(G,id,OBS).ok)
    teste('prioridade urgente pode ser aplicada por agente', A.prioridade(G,id,AG,'urgente').ok&&A.ver(G,id,USER).ticket.prioridade==='urgente')
    teste('prioridade inválida é rejeitada', !A.prioridade(G,id,AG,'critica').ok)
    teste('admin cria categoria específica', A.adicionarCategoria(G,true,'garantia').ok)
    teste('agente classifica ticket', A.setCategoria(G,id,AG,'garantia').ok&&A.ver(G,id,USER).ticket.categoria==='garantia')
    teste('categoria com ticket ativo não pode ser removida', !A.removerCategoria(G,true,'garantia').ok)
    teste('admin cria fila de atendimento', A.adicionarFila(G,true,'Financeiro').ok)
    teste('agente move ticket para fila', A.setFila(G,id,AG,'financeiro').ok&&A.ver(G,id,USER).ticket.fila==='financeiro')
    teste('fila com ticket ativo não pode ser removida', !A.removerFila(G,true,'financeiro').ok)
    teste('marcadores são adicionados e consultados', A.marcar(G,id,AG,'pix',true).ok&&A.tags(G,id,USER).tags.includes('pix'))
    teste('marcador pode ser removido', A.marcar(G,id,AG,'pix',false).ok&&!A.tags(G,id,USER).tags.includes('pix'))
    teste('pesquisa global é restrita à equipe', !A.buscar(G,USER,'pagamento').ok&&A.buscar(G,AG,'pagamento').tickets.some(t=>t.id===id))
    teste('cliente vê seus tickets e equipe vê fila pendente', A.meus(G,USER).tickets.some(t=>t.id===id)&&A.pendentes(G,AG).tickets.some(t=>t.id===id))
    teste('agente atribui ticket a outro agente somente como admin', !A.atribuir(G,id,false,AG2).ok&&A.atribuir(G,id,true,AG2).ok)
    teste('transferência pelo responsável atual funciona', A.transferir(G,id,AG2,AG).ok)
    teste('transferência por agente não responsável é negada', !A.transferir(G,id,AG2,OUTRO).ok)
    teste('SLA aceita limites válidos e rejeita valores fora da faixa', A.definirSla(G,true,60).ok&&!A.definirSla(G,true,4).ok&&!A.definirSla(G,false,90).ok)
    teste('resposta pronta é criada, listada e editada', A.criarResposta(G,true,'boasvindas','Olá! Vamos ajudar você.').ok&&A.listarRespostas(G).respostas.length===1&&A.editarResposta(G,true,'boasvindas','Olá! Já estamos analisando.').ok)
    teste('resposta pronta pode ser usada em ticket', A.usarResposta(G,id,AG,'boasvindas').ok)
    teste('macro inexistente não é enviada', !A.usarResposta(G,id,AG,'inexistente').ok)
    teste('resposta pronta pode ser removida', A.removerResposta(G,true,'boasvindas').ok&&A.listarRespostas(G).respostas.length===0)
    teste('histórico registra ações sem expor nota privada', A.historico(G,id,USER).historico.some(x=>x.tipo==='ticket_aberto')&&A.historico(G,id,USER).historico.some(x=>x.tipo==='nota_interna'))
    teste('agente resolve ticket e autor avalia', A.estado(G,id,AG,'resolvido').ok&&A.avaliar(G,id,USER,5).ok)
    teste('avaliação duplicada ou fora da faixa é rejeitada', !A.avaliar(G,id,USER,4).ok)
    teste('CSAT calcula média e quantidade', A.csat(G,AG).total===1&&A.csat(G,AG).media===5)
    teste('relatório e estatísticas agregam tickets', A.relatorio(G,AG).total===1&&A.estatisticas(G,AG).total===1)
    teste('exportação gera CSV com cabeçalho e dados', A.exportar(G,AG).linhas[0].startsWith('id;criador;')&&A.exportar(G,AG).linhas.length===2)
    teste('ticket resolvido pode ser reaberto e fechado pelo autor', A.estado(G,id,USER,'aberto').ok&&A.estado(G,id,USER,'fechado').ok)
    teste('avaliação de ticket fechado permanece consultável', A.avaliacoes(G,AG).avaliacoes.length===1)
    teste('ticket fechado pode ser removido após retenção', (()=>{const real=Date.now;Date.now=()=>real()+100*86400000;const r=A.limpar(G,true,90);Date.now=real;return r.ok&&r.removidos===1&&!A.ver(G,id,USER).ok})())
    teste('admin pode remover agente e consulta equipe atualizada', A.removerAgente(G,true,AG2).ok&&!A.listarAgentes(G).agentes.includes(AG2))
    teste('admin desativa a central sem apagar registros', A.configurar(G,true,false).ok&&A.status(G).tickets===0&&!A.abrir(G,USER,'Novo pedido').ok)

    const real=Date.now
    Date.now=()=>real()-10*60*60*1000
    const vencido=A.abrir(G2,USER,'Acesso expirado','Conta sem acesso.')
    Date.now=real
    A.configurar(G2,true,true)
    teste('SLA vencido é identificado pela fila de atrasados', A.atrasados(G2,AG,true).tickets.some(t=>t.id===vencido.ticket.id))
    teste('limpeza rejeita retenção menor que 30 dias', !A.limpar(G,true,7).ok)
}
