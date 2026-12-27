// 50 comandos de atendimento: cada operação tem uma ação própria no motor persistente.
const A = require('../../lib/atendimento')
const cmd = (name, description, run) => ({ name, categoria: 'atendimento', description, run: async (_sock, _msg, ctx) => {
    if (!ctx.isGroup) return ctx.reply('Use a central de atendimento dentro de um grupo.')
    return run(ctx)
} })
const gid = c => c.from
const uid = c => String(c.senderId || '')
const admin = c => Boolean(c.isAdmin || c.isDono)
const args = c => (c.args || []).map(x => String(x))
const resto = c => {
    const body = String(c.body || '')
    const prefix = String(c.prefix || '#')
    const semPrefixo = body.startsWith(prefix) ? body.slice(prefix.length).trim() : body.trim()
    return semPrefixo.replace(/^\S+\s*/, '')
}
const splitBarra = s => { const i = s.indexOf('|'); return i < 0 ? [s.trim(), ''] : [s.slice(0,i).trim(), s.slice(i+1).trim()] }
const erro = r => '❌ ' + (r?.erro || 'Não foi possível concluir a operação.')
const ok = (c,r,m) => c.reply(r?.ok ? (typeof m === 'function' ? m(r) : m) : erro(r))
const lista = (c,r,titulo,formatar) => c.reply(r?.ok ? (r.itens.length ? titulo + '\n' + r.itens.map(formatar).join('\n') : 'Nenhum registro encontrado.') : erro(r))
const resumo = t => '• *' + t.id + '* [' + t.status + '/' + t.prioridade + '] ' + t.assunto + (t.responsavel ? ' · atendente ' + t.responsavel : '')
const id = c => args(c)[0] || ''
const textoAposId = c => args(c).slice(1).join(' ')
module.exports = [
    cmd('ticketabrir','Abre chamado: assunto | descrição opcional.', async c => { const [assunto,descricao] = splitBarra(resto(c)); return ok(c,A.criar(gid(c),uid(c),assunto,descricao),x=>'🎫 Chamado *'+x.ticket.id+'* aberto.') }),
    cmd('tickets','Lista seus chamados acessíveis por status.', async c => lista(c,A.listar(gid(c),uid(c),admin(c),{status:args(c)[0]}),'🎫 *CHAMADOS*',resumo)),
    cmd('ticketver','Mostra detalhes de um chamado pelo ID.', async c => { const r=A.ver(gid(c),uid(c),admin(c),id(c)); if(!r.ok)return c.reply(erro(r)); const t=r.ticket; return c.reply('🎫 *'+t.id+' — '+t.assunto+'*\nStatus: '+t.status+' · Prioridade: '+t.prioridade+'\nCategoria: '+t.categoria+' · Responsável: '+(t.responsavel||'não atribuído')+'\nSolicitante: '+t.autor+'\nPrazo: '+new Date(t.prazoEm).toLocaleString('pt-BR')+'\n\n'+(t.descricao||'Sem descrição')+'\nTags: '+(t.tags.join(', ')||'nenhuma')) }),
    cmd('ticketatribuir','Atribui chamado a um atendente pelo ID.',async c=>ok(c,A.atribuir(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Chamado '+x.ticket.id+' atribuído a '+x.ticket.responsavel+'.')),
    cmd('ticketassumir','Assume chamado sem responsável.',async c=>ok(c,A.assumir(gid(c),uid(c),admin(c),id(c)),x=>'Você assumiu '+x.ticket.id+'.')),
    cmd('ticketliberar','Libera o responsável atual e devolve à fila.',async c=>ok(c,A.liberar(gid(c),uid(c),admin(c),id(c)),x=>'Chamado '+x.ticket.id+' voltou à fila.')),
    cmd('ticketstatus','Altera status: aberto, em_atendimento, aguardando, resolvido ou fechado.',async c=>ok(c,A.status(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Status atualizado: '+x.ticket.status+'.')),
    cmd('ticketprioridade','Define prioridade: baixa, normal, alta ou urgente.',async c=>ok(c,A.prioridade(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Prioridade: '+x.ticket.prioridade+'.')),
    cmd('ticketcategoria','Move chamado para uma categoria cadastrada.',async c=>ok(c,A.categoria(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Categoria: '+x.ticket.categoria+'.')),
    cmd('tickettags','Define tags separadas por vírgula.',async c=>ok(c,A.tags(gid(c),uid(c),admin(c),args(c)[0],args(c).slice(1).join(' ')),x=>'Tags: '+x.ticket.tags.join(', '))),
    cmd('ticketmarcar','Passa a acompanhar um chamado.',async c=>ok(c,A.seguir(gid(c),uid(c),admin(c),id(c),true),x=>'Você está acompanhando '+x.ticket.id+'.')),
    cmd('ticketdesmarcar','Deixa de acompanhar um chamado.',async c=>ok(c,A.seguir(gid(c),uid(c),admin(c),id(c),false),x=>'Você deixou de acompanhar '+x.ticket.id+'.')),
    cmd('ticketcomentar','Adiciona comentário ao chamado.',async c=>ok(c,A.comentar(gid(c),uid(c),admin(c),args(c)[0],textoAposId(c)),()=>'Comentário registrado.')),
    cmd('ticketcomentarios','Lista comentários de um chamado.',async c=>lista(c,A.comentarios(gid(c),uid(c),admin(c),id(c)),'💬 *COMENTÁRIOS*',x=>'• '+x.autor+': '+x.texto)),
    cmd('tickethistorico','Consulta a trilha de auditoria do chamado.',async c=>lista(c,A.historico(gid(c),uid(c),admin(c),id(c)),'📚 *HISTÓRICO*',x=>'• '+x.tipo+' · '+x.autor+' · '+new Date(x.em).toLocaleString('pt-BR'))),
    cmd('ticketfechar','Fecha chamado como solicitante ou equipe.',async c=>ok(c,A.fechar(gid(c),uid(c),admin(c),id(c)),x=>'Chamado '+x.ticket.id+' fechado.')),
    cmd('ticketreabrir','Reabre chamado resolvido ou fechado.',async c=>ok(c,A.reabrir(gid(c),uid(c),admin(c),id(c)),x=>'Chamado '+x.ticket.id+' reaberto.')),
    cmd('ticketresolver','Resolve chamado (equipe), com nota opcional.',async c=>ok(c,A.resolver(gid(c),uid(c),admin(c),args(c)[0],args(c).slice(1).join(' ')),x=>'Chamado '+x.ticket.id+' resolvido.')),
    cmd('ticketescalar','Eleva a prioridade do chamado um nível.',async c=>ok(c,A.escalar(gid(c),uid(c),admin(c),id(c)),x=>'Prioridade elevada para '+x.ticket.prioridade+'.')),
    cmd('tickettransferir','Transfere responsável para outro atendente.',async c=>ok(c,A.transferir(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Chamado transferido para '+x.ticket.responsavel+'.')),
    cmd('ticketarquivar','Arquiva chamado resolvido ou fechado.',async c=>ok(c,A.arquivar(gid(c),uid(c),admin(c),id(c)),x=>'Chamado arquivado.')),
    cmd('ticketbuscar','Busca chamados acessíveis por texto.',async c=>lista(c,A.buscar(gid(c),uid(c),admin(c),resto(c)),'🔎 *RESULTADOS*',resumo)),
    cmd('ticketmeus','Lista chamados que você abriu.',async c=>lista(c,A.meus(gid(c),uid(c)),'🎫 *MEUS CHAMADOS*',resumo)),
    cmd('ticketpendentes','Lista chamados sem responsável (equipe).',async c=>lista(c,A.pendentes(gid(c),uid(c),admin(c)),'📥 *SEM RESPONSÁVEL*',resumo)),
    cmd('ticketatrasados','Lista chamados fora do prazo de SLA (equipe).',async c=>lista(c,A.atrasados(gid(c),uid(c),admin(c)),'⏰ *CHAMADOS ATRASADOS*',resumo)),
    cmd('ticketstats','Resumo de status e prioridades (equipe).',async c=>{const r=A.estatisticas(gid(c),uid(c),admin(c));return c.reply(r.ok?'📊 Total: '+r.total+'\nSem responsável: '+r.semResponsavel+'\nStatus: '+JSON.stringify(r.status)+'\nPrioridade: '+JSON.stringify(r.prioridade):erro(r))}),
    cmd('ticketconfig','Consulta configuração e equipe (equipe).',async c=>{const r=A.configuracao(gid(c),uid(c),admin(c));return c.reply(r.ok?'⚙️ Central: '+(r.config.enabled?'ativa':'pausada')+' · SLA '+r.config.slaHoras+'h · limite '+r.config.maxAbertos+'\nEquipe: '+(r.staff.join(', ')||'somente admins')+'\nCategorias: '+r.categorias.join(', '):erro(r))}),
    cmd('ticketconfigurar','Configura ativo, sla, limite, equipeadd ou equipedel.',async c=>ok(c,A.configurar(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Configuração atualizada. Equipe: '+(x.staff.join(', ')||'somente admins'))),
    cmd('ticketfilas','Lista as filas de atendimento do grupo.',async c=>lista(c,A.filas(gid(c)),'📥 *FILAS DE ATENDIMENTO*',x=>'• '+x)),
    cmd('ticketfilaadd','Cria uma fila de atendimento (admin): #ticketfilaadd <nome>.',async c=>ok(c,A.filaAdicionar(gid(c),uid(c),admin(c),resto(c)),x=>'Fila criada: '+x.itens.join(', '))),
    cmd('ticketfila','Move um chamado para uma fila: #ticketfila <id> <fila>.',async c=>ok(c,A.moverFila(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Chamado '+x.ticket.id+' movido para '+x.ticket.fila+'.')),
    cmd('ticketcategorias','Lista categorias de atendimento.',async c=>lista(c,A.categorias(gid(c)),'🏷️ *CATEGORIAS*',x=>'• '+x)),
    cmd('ticketcategoriaadd','Cria uma categoria de atendimento.',async c=>ok(c,A.categoriaAdicionar(gid(c),uid(c),admin(c),resto(c)),x=>'Categorias: '+x.itens.join(', '))),
    cmd('ticketcategoriaremover','Remove categoria sem chamados ativos.',async c=>ok(c,A.categoriaRemover(gid(c),uid(c),admin(c),args(c)[0]),x=>'Categoria removida.')),
    cmd('ticketmacros','Lista macros da equipe.',async c=>lista(c,A.listarTexto(gid(c),'macros'),'⚡ *MACROS*',x=>'• '+x.id+' — '+x.texto)),
    cmd('ticketmacroadd','Cria macro de atendimento usando chave | texto.',async c=>{const [k,v]=splitBarra(resto(c));return ok(c,A.adicionarTexto(gid(c),uid(c),admin(c),'macros',k,v),x=>'Macro '+x.id+' criada.')}),
    cmd('ticketmacroremover','Remove macro cadastrada.',async c=>ok(c,A.removerTexto(gid(c),uid(c),admin(c),'macros',id(c)),()=>'Macro removida.')),
    cmd('ticketmacroaplicar','Aplica macro como comentário no chamado.',async c=>ok(c,A.aplicarMacro(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),()=>'Macro aplicada como comentário.')),
    cmd('ticketrespostas','Lista respostas padronizadas.',async c=>lista(c,A.listarTexto(gid(c),'respostas'),'💬 *RESPOSTAS PADRÃO*',x=>'• '+x.id+' — '+x.texto)),
    cmd('ticketrespostaadd','Cadastra resposta padrão usando chave | texto.',async c=>{const [k,v]=splitBarra(resto(c));return ok(c,A.adicionarTexto(gid(c),uid(c),admin(c),'respostas',k,v),x=>'Resposta '+x.id+' cadastrada.')}),
    cmd('ticketrespostaremover','Remove resposta padrão cadastrada.',async c=>ok(c,A.removerTexto(gid(c),uid(c),admin(c),'respostas',id(c)),()=>'Resposta removida.')),
    cmd('ticketkb','Lista artigos da base de conhecimento.',async c=>lista(c,A.listarTexto(gid(c),'artigos'),'📚 *BASE DE CONHECIMENTO*',x=>'• '+x.id+' — '+x.texto.slice(0,160))),
    cmd('ticketkbadd','Publica artigo usando chave | conteúdo.',async c=>{const [k,v]=splitBarra(resto(c));return ok(c,A.adicionarTexto(gid(c),uid(c),admin(c),'artigos',k,v),x=>'Artigo '+x.id+' publicado.')}),
    cmd('ticketkbeditar','Edita artigo existente usando chave | conteúdo.',async c=>{const [k,v]=splitBarra(resto(c));return ok(c,A.editarTexto(gid(c),uid(c),admin(c),'artigos',k,v),x=>'Artigo atualizado.')}),
    cmd('ticketkbremover','Remove artigo da base de conhecimento.',async c=>ok(c,A.removerTexto(gid(c),uid(c),admin(c),'artigos',id(c)),()=>'Artigo removido.')),
    cmd('ticketkbbuscar','Busca artigos da base de conhecimento.',async c=>lista(c,A.listarTexto(gid(c),'artigos',resto(c)),'🔎 *ARTIGOS ENCONTRADOS*',x=>'• '+x.id+' — '+x.texto)),
    cmd('ticketvincular','Vincula dois chamados relacionados.',async c=>ok(c,A.vincular(gid(c),uid(c),admin(c),args(c)[0],args(c)[1],true),()=>'Chamados vinculados.')),
    cmd('ticketdesvincular','Remove vínculo entre dois chamados.',async c=>ok(c,A.vincular(gid(c),uid(c),admin(c),args(c)[0],args(c)[1],false),()=>'Vínculo removido.')),
    cmd('ticketfeedback','Avalia atendimento com nota de 1 a 5.',async c=>ok(c,A.feedback(gid(c),uid(c),args(c)[0],args(c)[1],args(c).slice(2).join(' ')),x=>'Obrigado! Nota '+x.avaliacao.nota+'/5 registrada.')),
    cmd('ticketavaliacoes','Lista avaliações recebidas (equipe).',async c=>lista(c,A.avaliacoes(gid(c),uid(c),admin(c)),'⭐ *AVALIAÇÕES*',x=>'• '+x.id+' — '+x.nota+'/5 '+x.comentario)),
    cmd('ticketrelatorio','Relatório dos últimos dias (1 a 365).',async c=>{const r=A.relatorio(gid(c),uid(c),admin(c),args(c)[0]||30);return c.reply(r.ok?'📈 Últimos '+r.dias+' dias: '+r.total+' chamados; '+r.resolvidos+' resolvidos; '+r.abertos+' abertos; avaliação média '+(r.media===null?'sem avaliações':r.media.toFixed(2)+'/5'):erro(r))}),
    cmd('ticketexportar','Exporta chamados visíveis em CSV textual.',async c=>{const r=A.exportar(gid(c),uid(c),admin(c));return c.reply(r.ok?'CSV:\n'+r.csv:erro(r))}),
    cmd('ticketcancelar','Cancela seu chamado ainda aberto.',async c=>ok(c,A.cancelar(gid(c),uid(c),id(c)),x=>'Chamado '+x.ticket.id+' cancelado.'))
]
