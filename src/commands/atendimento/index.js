// Comandos da central de atendimento. Todas as operações são isoladas por grupo.
const A = require('../../lib/atendimento')
const { alvosDaMensagem, idsPossiveis } = require('../../lib/identidade')
const C = (name,description,run) => ({name,categoria:'atendimento',groupOnly:true,description,run})
const args = ctx => Array.isArray(ctx.args)?ctx.args.map(String):[]
const grupo = ctx => ctx.from
const autor = ctx => ctx.senderId
const admin = ctx => !!ctx.isDonoOuAdmin
const texto = (ctx,pos=0) => args(ctx).slice(pos).join(' ').trim()
const alvo = ctx => {
    for(const jid of alvosDaMensagem(ctx.msg)){
        const ids=idsPossiveis(jid,ctx.participants)
        if(ids.length)return ids[0]
    }
    return null
}
const falha = (ctx,r) => { if(!r.ok){ctx.reply('❌ '+r.erro);return true}return false }
const lista = (items,linha) => items.length?items.map(linha).join('\n'):'Nenhum registro encontrado.'
const linhaTicket = t => '• *'+t.id+'* ['+t.estado+'] ['+t.prioridade+'] '+t.assunto+(t.responsavel?' · @'+t.responsavel:'')
const CATEGORIA = (ctx,id) => A.categorias(grupo(ctx))
module.exports = [
 C('atendimentoligar','Ativa a central de atendimento do grupo (admin): #atendimentoligar.',async(s,m,c)=>{const r=A.configurar(grupo(c),admin(c),true);if(falha(c,r))return;c.reply('🎧 Central de atendimento ativada neste grupo.')}),
 C('atendimentodesligar','Desativa a abertura de novos tickets (admin), preservando os existentes.',async(s,m,c)=>{const r=A.configurar(grupo(c),admin(c),false);if(falha(c,r))return;c.reply('⏸️ Atendimento desativado. Tickets existentes continuam consultáveis.')}),
 C('atendimentostatus','Mostra estado da central, agentes, tickets e SLA.',async(s,m,c)=>{const r=A.status(grupo(c));if(falha(c,r))return;c.reply('🎧 *ATENDIMENTO*\\nEstado: '+(r.ativo?'ativo':'desativado')+'\\nAgentes: '+r.agentes+'\\nTickets: '+r.tickets+'\\nSLA primeira resposta: '+r.slaMinutos+' min.')}),
 C('atendimentoagenteadd','Adiciona participante marcado à equipe (admin): #atendimentoagenteadd @pessoa.',async(s,m,c)=>{const u=alvo(c);if(!u)return c.reply('Marque o participante que será agente.');const r=A.adicionarAgente(grupo(c),admin(c),u);if(falha(c,r))return;c.reply('✅ @'+u+' agora faz parte da equipe de atendimento.')}),
 C('atendimentoagenteremover','Remove agente marcado e libera tickets atribuídos (admin).',async(s,m,c)=>{const u=alvo(c);if(!u)return c.reply('Marque o agente que deseja remover.');const r=A.removerAgente(grupo(c),admin(c),u);if(falha(c,r))return;c.reply('Agente removido; tickets abertos foram devolvidos à fila.')}),
 C('atendimentoequipe','Lista agentes cadastrados na central.',async(s,m,c)=>{const r=A.listarAgentes(grupo(c));if(falha(c,r))return;c.reply('👥 *EQUIPE*\\n'+lista(r.agentes,x=>'• @'+x))}),
 C('ticketabrir','Abre chamado: #ticketabrir assunto | descrição opcional.',async(s,m,c)=>{const p=texto(c).split('|');const r=A.abrir(grupo(c),autor(c),p[0],p.slice(1).join('|'));if(falha(c,r))return;c.reply('🎫 Ticket *'+r.ticket.id+'* aberto: '+r.ticket.assunto+'. A equipe responderá por aqui.')}),
 C('tickets','Lista seus tickets ou a fila visível aos agentes: #tickets [estado].',async(s,m,c)=>{const r=A.listar(grupo(c),autor(c),admin(c),{estado:args(c)[0]});if(falha(c,r))return;c.reply('🎫 *TICKETS*\\n'+lista(r.tickets,linhaTicket))}),
 C('ticketver','Mostra detalhes e mensagens: #ticketver <id>. Notas internas nunca são exibidas.',async(s,m,c)=>{const r=A.ver(grupo(c),args(c)[0],autor(c),admin(c));if(falha(c,r))return;const t=r.ticket;c.reply('🎫 *'+t.id+' — '+t.assunto+'*\\nEstado: '+t.estado+' · Prioridade: '+t.prioridade+'\\nCategoria: '+t.categoria+' · Fila: '+t.fila+'\\nResponsável: '+(t.responsavel||'não atribuído')+'\\nDescrição: '+r.descricao+'\\n\\n'+lista(r.mensagens,x=>'['+x.tipo+'] '+x.autor+': '+x.texto))}),
 C('ticketassumir','Agente assume ticket sem responsável: #ticketassumir <id>.',async(s,m,c)=>{const r=A.assumir(grupo(c),args(c)[0],autor(c),admin(c));if(falha(c,r))return;c.reply('🙋 Você assumiu o ticket '+r.ticket.id+'.')}),
 C('ticketatribuir','Admin atribui ticket a agente marcado: #ticketatribuir <id> @agente.',async(s,m,c)=>{const u=alvo(c);if(!u)return c.reply('Marque um agente.');const r=A.atribuir(grupo(c),args(c)[0],admin(c),u);if(falha(c,r))return;c.reply('Ticket atribuído a @'+u+'.')}),
 C('tickettransferir','Responsável transfere ticket para outro agente: #tickettransferir <id> @agente.',async(s,m,c)=>{const u=alvo(c);if(!u)return c.reply('Marque o novo agente.');const r=A.transferir(grupo(c),args(c)[0],autor(c),u,admin(c));if(falha(c,r))return;c.reply('Ticket transferido para @'+u+'.')}),
 C('ticketresponder','Envia resposta pública: #ticketresponder <id> <mensagem>.',async(s,m,c)=>{const r=A.responder(grupo(c),args(c)[0],autor(c),texto(c,1),admin(c));if(falha(c,r))return;c.reply('💬 Resposta registrada no ticket '+r.ticket.id+'.')}),
 C('ticketfechar','Fecha ticket após atendimento: #ticketfechar <id>.',async(s,m,c)=>{const r=A.estado(grupo(c),args(c)[0],autor(c),'fechado',admin(c));if(falha(c,r))return;c.reply('🔒 Ticket '+r.ticket.id+' fechado.')}),
 C('ticketreabrir','Reabre ticket resolvido, fechado ou pausado: #ticketreabrir <id>.',async(s,m,c)=>{const r=A.estado(grupo(c),args(c)[0],autor(c),'aberto',admin(c));if(falha(c,r))return;c.reply('♻️ Ticket '+r.ticket.id+' reaberto.')}),
 C('ticketresolver','Agente marca ticket como resolvido: #ticketresolver <id>.',async(s,m,c)=>{const r=A.estado(grupo(c),args(c)[0],autor(c),'resolvido',admin(c));if(falha(c,r))return;c.reply('✅ Ticket '+r.ticket.id+' resolvido. O autor já pode avaliar.')}),
 C('ticketcancelar','Autor ou admin cancela ticket: #ticketcancelar <id>.',async(s,m,c)=>{const r=A.estado(grupo(c),args(c)[0],autor(c),'cancelado',admin(c));if(falha(c,r))return;c.reply('Ticket '+r.ticket.id+' cancelado.')}),
 C('ticketpausar','Agente pausa ticket aguardando ação interna: #ticketpausar <id>.',async(s,m,c)=>{const r=A.estado(grupo(c),args(c)[0],autor(c),'pausado',admin(c));if(falha(c,r))return;c.reply('⏸️ Ticket pausado.')}),
 C('ticketretomar','Agente retoma ticket pausado: #ticketretomar <id>.',async(s,m,c)=>{const r=A.estado(grupo(c),args(c)[0],autor(c),'em_atendimento',admin(c));if(falha(c,r))return;c.reply('▶️ Ticket retomado.')}),
 C('ticketprioridade','Agente define prioridade baixa|normal|alta|urgente: #ticketprioridade <id> <nível>.',async(s,m,c)=>{const r=A.prioridade(grupo(c),args(c)[0],autor(c),args(c)[1],admin(c));if(falha(c,r))return;c.reply('Prioridade atualizada para '+r.ticket.prioridade+'.')}),
 C('ticketcategoria','Agente classifica ticket: #ticketcategoria <id> <categoria>.',async(s,m,c)=>{const r=A.setCategoria(grupo(c),args(c)[0],autor(c),args(c)[1],admin(c));if(falha(c,r))return;c.reply('Categoria definida: '+r.ticket.categoria+'.')}),
 C('ticketcategorias','Lista categorias disponíveis para classificação.',async(s,m,c)=>{const r=A.categorias(grupo(c));if(falha(c,r))return;c.reply('Categorias: '+r.categorias.join(', '))}),
 C('ticketcategoriaadd','Admin cria categoria: #ticketcategoriaadd <nome>.',async(s,m,c)=>{const r=A.adicionarCategoria(grupo(c),admin(c),args(c)[0]);if(falha(c,r))return;c.reply('Categoria criada.')}),
 C('ticketcategoriaremover','Admin remove categoria sem tickets ativos: #ticketcategoriaremover <nome>.',async(s,m,c)=>{const r=A.removerCategoria(grupo(c),admin(c),args(c)[0]);if(falha(c,r))return;c.reply('Categoria removida.')}),
 C('ticketfila','Agente move ticket para fila: #ticketfila <id> <fila>.',async(s,m,c)=>{const r=A.setFila(grupo(c),args(c)[0],autor(c),args(c)[1],admin(c));if(falha(c,r))return;c.reply('Ticket movido para a fila '+r.ticket.fila+'.')}),
 C('ticketfilas','Lista filas de atendimento.',async(s,m,c)=>{const r=A.filas(grupo(c));if(falha(c,r))return;c.reply('📥 *FILAS*\\n'+lista(r.filas,x=>'• '+x.id+' — '+x.nome))}),
 C('ticketfilaadd','Admin cria fila de atendimento: #ticketfilaadd <nome>.',async(s,m,c)=>{const r=A.adicionarFila(grupo(c),admin(c),texto(c));if(falha(c,r))return;c.reply('Fila criada.')}),
 C('ticketfilaremover','Admin remove fila vazia: #ticketfilaremover <id>.',async(s,m,c)=>{const r=A.removerFila(grupo(c),admin(c),args(c)[0]);if(falha(c,r))return;c.reply('Fila removida.')}),
 C('ticketnota','Agente registra nota interna não visível ao cliente: #ticketnota <id> <texto>.',async(s,m,c)=>{const r=A.nota(grupo(c),args(c)[0],autor(c),texto(c,1),admin(c));if(falha(c,r))return;c.reply('🗒️ Nota interna registrada.')}),
 C('ticketmarcar','Agente adiciona marcador: #ticketmarcar <id> <tag>.',async(s,m,c)=>{const r=A.marcar(grupo(c),args(c)[0],autor(c),args(c)[1],true,admin(c));if(falha(c,r))return;c.reply('Marcador adicionado.')}),
 C('ticketdesmarcar','Agente remove marcador: #ticketdesmarcar <id> <tag>.',async(s,m,c)=>{const r=A.marcar(grupo(c),args(c)[0],autor(c),args(c)[1],false,admin(c));if(falha(c,r))return;c.reply('Marcador removido.')}),
 C('tickettags','Lista marcadores de ticket: #tickettags <id>.',async(s,m,c)=>{const r=A.tags(grupo(c),args(c)[0],autor(c),admin(c));if(falha(c,r))return;c.reply('Marcadores: '+(r.tags.join(', ')||'nenhum'))}),
 C('ticketobservar','Agente adiciona observador marcado: #ticketobservar <id> @pessoa.',async(s,m,c)=>{const u=alvo(c);if(!u)return c.reply('Marque um observador.');const r=A.observar(grupo(c),args(c)[0],autor(c),u,true,admin(c));if(falha(c,r))return;c.reply('Observador adicionado.')}),
 C('ticketdesobservar','Agente remove observador marcado: #ticketdesobservar <id> @pessoa.',async(s,m,c)=>{const u=alvo(c);if(!u)return c.reply('Marque um observador.');const r=A.observar(grupo(c),args(c)[0],autor(c),u,false,admin(c));if(falha(c,r))return;c.reply('Observador removido.')}),
 C('ticketbuscar','Agente pesquisa tickets por ID, assunto, descrição ou marcador.',async(s,m,c)=>{const r=A.buscar(grupo(c),autor(c),texto(c),admin(c));if(falha(c,r))return;c.reply('🔎 *RESULTADOS*\\n'+lista(r.tickets,linhaTicket))}),
 C('ticketmeus','Lista todos os seus tickets, inclusive encerrados.',async(s,m,c)=>{const r=A.meus(grupo(c),autor(c));if(falha(c,r))return;c.reply('🎫 *MEUS TICKETS*\\n'+lista(r.tickets,linhaTicket))}),
 C('ticketpendentes','Agente vê fila de tickets ativos ordenada por prioridade e idade.',async(s,m,c)=>{const r=A.pendentes(grupo(c),autor(c),admin(c));if(falha(c,r))return;c.reply('📥 *FILA PENDENTE*\\n'+lista(r.tickets,linhaTicket))}),
 C('ticketatrasados','Lista tickets que ultrapassaram o SLA da primeira resposta.',async(s,m,c)=>{const r=A.atrasados(grupo(c),autor(c),admin(c));if(falha(c,r))return;c.reply('⏰ *SLA VENCIDO*\\n'+lista(r.tickets,linhaTicket))}),
 C('tickethistorico','Consulta trilha de eventos do ticket: #tickethistorico <id>.',async(s,m,c)=>{const r=A.historico(grupo(c),args(c)[0],autor(c),admin(c));if(falha(c,r))return;c.reply('📚 *HISTÓRICO*\\n'+lista(r.historico,x=>'• '+x.tipo+' · '+x.autor+' · '+new Date(x.em).toLocaleString('pt-BR')))}),
 C('ticketsla','Mostra prazo atual de primeira resposta.',async(s,m,c)=>{const r=A.status(grupo(c));if(falha(c,r))return;c.reply('SLA configurado: '+r.slaMinutos+' minutos para primeira resposta.')}),
 C('ticketslaeditar','Admin define SLA de 5 a 10080 minutos: #ticketslaeditar <minutos>.',async(s,m,c)=>{const r=A.definirSla(grupo(c),admin(c),args(c)[0]);if(falha(c,r))return;c.reply('⏱️ SLA atualizado: '+r.slaMinutos+' minutos.')}),
 C('respostacriar','Admin salva resposta pronta: #respostacriar <atalho> | <texto>.',async(s,m,c)=>{const p=texto(c).split('|');const r=A.criarResposta(grupo(c),admin(c),p[0],p.slice(1).join('|'));if(falha(c,r))return;c.reply('Resposta pronta criada: '+r.resposta.title+'.')}),
 C('respostasprontas','Lista atalhos de respostas prontas.',async(s,m,c)=>{const r=A.listarRespostas(grupo(c));if(falha(c,r))return;c.reply('💬 *RESPOSTAS PRONTAS*\\n'+lista(r.respostas,x=>'• '+x.title+': '+x.body))}),
 C('respostaeditar','Admin edita resposta pronta: #respostaeditar <atalho> | <texto>.',async(s,m,c)=>{const p=texto(c).split('|');const r=A.editarResposta(grupo(c),admin(c),p[0],p.slice(1).join('|'));if(falha(c,r))return;c.reply('Resposta pronta atualizada.')}),
 C('respostaremover','Admin remove resposta pronta: #respostaremover <atalho>.',async(s,m,c)=>{const r=A.removerResposta(grupo(c),admin(c),args(c)[0]);if(falha(c,r))return;c.reply('Resposta pronta removida.')}),
 C('respostausar','Agente envia macro em ticket: #respostausar <ticket> <atalho>.',async(s,m,c)=>{const r=A.usarResposta(grupo(c),args(c)[0],autor(c),args(c)[1],admin(c));if(falha(c,r))return;c.reply('Resposta pronta enviada no ticket.')}),
 C('ticketavaliar','Autor avalia ticket resolvido de 1 a 5: #ticketavaliar <id> <nota>.',async(s,m,c)=>{const r=A.avaliar(grupo(c),args(c)[0],autor(c),args(c)[1]);if(falha(c,r))return;c.reply('⭐ Obrigado pela avaliação!')}),
 C('ticketavaliacoes','Agente consulta avaliações recentes.',async(s,m,c)=>{const r=A.avaliacoes(grupo(c),autor(c),admin(c));if(falha(c,r))return;c.reply('⭐ *AVALIAÇÕES*\\n'+lista(r.avaliacoes,x=>'• '+x.ticket+': '+x.nota+'/5'))}),
 C('ticketcsat','Calcula média CSAT e distribuição de avaliações.',async(s,m,c)=>{const r=A.csat(grupo(c),autor(c),admin(c));if(falha(c,r))return;c.reply('⭐ *CSAT*\\nAvaliações: '+r.total+'\\nMédia: '+r.media+'/5\\nPositivas (4–5): '+r.positivas+'\\nNegativas (1–2): '+r.negativas)}),
 C('ticketrelatorio','Relatório de volume, estados e tempo médio da primeira resposta.',async(s,m,c)=>{const r=A.relatorio(grupo(c),autor(c),admin(c));if(falha(c,r))return;c.reply('📊 *RELATÓRIO*\\nTotal: '+r.total+'\\n'+Object.entries(r.estados).map(([k,v])=>k+': '+v).join('\\n')+'\\nTempo médio da primeira resposta: '+r.tempoMedioPrimeiraRespostaMin+' min')}),
 C('ticketexportar','Agente exporta tickets em CSV textual: #ticketexportar.',async(s,m,c)=>{const r=A.exportar(grupo(c),autor(c),admin(c));if(falha(c,r))return;c.reply('📤 *EXPORTAÇÃO CSV*\\n'+r.linhas.join('\\n').slice(0,3500))}),
 C('ticketlimpar','Admin remove tickets fechados/cancelados antigos: #ticketlimpar [30-365 dias].',async(s,m,c)=>{const r=A.limpar(grupo(c),admin(c),args(c)[0]||90);if(falha(c,r))return;c.reply('Limpeza concluída: '+r.removidos+' tickets antigos removidos.')}),
 C('ticketestatisticas','Agente consulta volume e carga de tickets por responsável.',async(s,m,c)=>{const r=A.estatisticas(grupo(c),autor(c),admin(c));if(falha(c,r))return;c.reply('📈 *ESTATÍSTICAS*\\nTotal: '+r.total+' · Ativos: '+r.abertos+' · Encerrados: '+r.fechados+'\\n'+r.agentes.map(x=>'@'+x.id+': '+x.abertos+' ativos / '+x.fechados+' encerrados').join('\\n'))})
]
