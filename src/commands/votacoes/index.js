// 50 comandos de votações formais, consultas e assembleias por grupo.
const V = require('../../lib/votacoes')
const C = (name, description, run) => ({ name, categoria: 'votacoes', groupOnly: true, description, run })
const args = ctx => Array.isArray(ctx.args) ? ctx.args.map(String) : []
const texto = (ctx, i=0) => args(ctx).slice(i).join(' ').trim()
const grupo = ctx => ctx.from
const autor = ctx => ctx.senderId
const admin = ctx => !!ctx.isAdmin
const erro = (ctx,r) => !r.ok ? ctx.reply('❌ '+r.erro) : null
const ok = (ctx,r,msg) => { if(erro(ctx,r)) return; return ctx.reply(msg || '✅ Operação concluída.') }
const tempo = s => { const m=String(s||'').match(/^(\d+)(m|h|d)$/i);return m?Number(m[1])*({m:60000,h:3600000,d:86400000}[m[2].toLowerCase()]):NaN }
const ids = s => String(s||'').split(/[>,]/).map(x=>x.trim().toUpperCase()).filter(Boolean)
const alvo = s => String(s||'').replace(/\D/g,'')
const buscar = (ctx,id) => V.ver(grupo(ctx),id)
module.exports = [
 C('votacaocriar','Cria votação: #votacaocriar pergunta | opção 1 | opção 2.',async(s,m,c)=>{const p=texto(c).split('|').map(x=>x.trim());const r=V.criar(grupo(c),autor(c),p.shift(),p);return ok(c,r,r.ok?`🗳️ Rascunho ${r.votacao.id} criado com ${r.votacao.opcoes.length} opções. Abra com #votacaoabrir ${r.votacao.id}.`:undefined)}),
 C('votacoes','Lista votações abertas, rascunhos e agendadas.',async(s,m,c)=>{const r=V.listar(grupo(c));return c.reply(r.votacoes.map(v=>`#${v.id} · ${v.pergunta} [${v.estado}]`).join('\n')||'Nenhuma votação ativa.')}),
 C('votacaover','Mostra detalhes, opções, regras e prazo de uma votação.',async(s,m,c)=>{const r=buscar(c,args(c)[0]);if(erro(c,r))return;const v=r.votacao;return c.reply(`🗳️ *${v.id} — ${v.pergunta}*\nEstado: ${v.estado} · Modo: ${v.modo} · Sigilosa: ${v.anonima?'sim':'não'}\n${v.opcoes.map(o=>o.id+' · '+o.texto).join('\n')}\nVotos: ${Object.keys(v.votos).length} · Quórum: ${v.quorum||'não definido'}\nPrazo: ${v.prazo?new Date(v.prazo).toLocaleString('pt-BR'):'sem prazo'}\n${v.descricao}`)}),
 C('votacaoabrir','Abre rascunho ou inicia agendamento que já venceu.',async(s,m,c)=>ok(c,V.abrir(grupo(c),args(c)[0],autor(c),admin(c)),'🟢 Votação aberta.')),
 C('votacaoencerrar','Encerra votação aberta e congela a contagem.',async(s,m,c)=>{const r=V.encerrar(grupo(c),args(c)[0],autor(c),admin(c));return ok(c,r,r.ok?`🔒 Encerrada. Votos: ${r.resultado.total}. Quórum: ${r.resultado.quorumAtingido?'atingido':'não atingido'}.`:undefined)}),
 C('votacaocancelar','Cancela votação criada por você ou administrada.',async(s,m,c)=>ok(c,V.cancelar(grupo(c),args(c)[0],autor(c),admin(c)),'🛑 Votação cancelada.')),
 C('votacaoreabrir','Reabre votação encerrada para nova rodada.',async(s,m,c)=>ok(c,V.reabrir(grupo(c),args(c)[0],autor(c),admin(c)),'🔓 Votação reaberta.')),
 C('votacaoeditar','Edita pergunta e descrição: #votacaoeditar ID | pergunta | descrição.',async(s,m,c)=>{const p=texto(c).split('|').map(x=>x.trim());return ok(c,V.editar(grupo(c),p[0],autor(c),p[1],p.slice(2).join(' | '),admin(c)),'✏️ Votação atualizada.')} ),
 C('votacaoopcao','Adiciona opção a um rascunho ou votação aberta.',async(s,m,c)=>{const a=args(c);return ok(c,V.adicionarOpcao(grupo(c),a[0],autor(c),a.slice(1).join(' '),admin(c)),'➕ Opção adicionada.')} ),
 C('votacaoexcluir','Remove opção pelo ID, limpando escolhas relacionadas.',async(s,m,c)=>{const a=args(c);return ok(c,V.removerOpcao(grupo(c),a[0],autor(c),a[1],admin(c)),'➖ Opção removida.')} ),
 C('votacaoreordenar','Reordena opções: #votacaoreordenar ID O02,O01,O03.',async(s,m,c)=>{const a=args(c);return ok(c,V.reordenarOpcoes(grupo(c),a[0],autor(c),ids(a[1]),admin(c)),'↕️ Opções reordenadas.')} ),
 C('votacaomodo','Define modo unica, multipla, aprovacao, preferencial, pontuacao ou orcamento.',async(s,m,c)=>{const a=args(c);return ok(c,V.definirModo(grupo(c),a[0],autor(c),a[1],admin(c)),`⚙️ Modo definido: ${a[1]}.`)} ),
 C('votacaoanonima','Ativa ou desativa sigilo dos votos antes da primeira cédula.',async(s,m,c)=>{const a=args(c);return ok(c,V.definirAnonima(grupo(c),a[0],autor(c),a[1]==='on',admin(c)),'🕶️ Privacidade atualizada.')} ),
 C('votacaoprazo','Define prazo: #votacaoprazo ID 2h (1 minuto a 30 dias).',async(s,m,c)=>{const a=args(c);return ok(c,V.definirPrazo(grupo(c),a[0],autor(c),tempo(a[1]),admin(c)),'⏳ Prazo configurado.')} ),
 C('votacaoprorrogar','Prorroga prazo de votação aberta: #votacaoprorrogar ID 30m.',async(s,m,c)=>{const a=args(c);return ok(c,V.prorrogar(grupo(c),a[0],autor(c),tempo(a[1]),admin(c)),'⏱️ Prazo prorrogado.')} ),
 C('votacaoquorum','Define número mínimo de cédulas para atingir quórum.',async(s,m,c)=>{const a=args(c);return ok(c,V.definirQuorum(grupo(c),a[0],autor(c),a[1],admin(c)),'📊 Quórum configurado.')} ),
 C('votacaolimite','Define mínimo e máximo de escolhas por eleitor.',async(s,m,c)=>{const a=args(c);return ok(c,V.definirLimite(grupo(c),a[0],autor(c),a[1],a[2],admin(c)),'🔢 Limites de seleção atualizados.')} ),
 C('votacaovotar','Registra voto: #votacaovotar ID O01,O02; no modo nota/orçamento use O01:5,O02:3.',async(s,m,c)=>{const a=args(c),r=buscar(c,a[0]);if(erro(c,r))return;const raw=a.slice(1).join(' '),v=r.votacao,escolhas=['pontuacao','orcamento'].includes(v.modo)?Object.fromEntries(raw.split(',').map(x=>x.split(':').map(y=>y.trim()))):ids(raw);return ok(c,V.votar(grupo(c),a[0],autor(c),escolhas),'🗳️ Voto registrado.')} ),
 C('votacaoalterar','Altera seu voto enquanto a votação estiver aberta.',async(s,m,c)=>{const a=args(c),r=buscar(c,a[0]);if(erro(c,r))return;const raw=a.slice(1).join(' '),v=r.votacao,x=['pontuacao','orcamento'].includes(v.modo)?Object.fromEntries(raw.split(',').map(z=>z.split(':').map(y=>y.trim()))):ids(raw);return ok(c,V.alterarVoto(grupo(c),a[0],autor(c),x),'🔁 Voto atualizado.')} ),
 C('votacaoretirar','Retira seu voto antes do encerramento.',async(s,m,c)=>ok(c,V.retirarVoto(grupo(c),args(c)[0],autor(c)),'↩️ Seu voto foi retirado.')),
 C('votacaomeuvoto','Consulta o estado do seu próprio voto sem expor o voto alheio.',async(s,m,c)=>{const r=V.meuVoto(grupo(c),args(c)[0],autor(c));if(erro(c,r))return;return c.reply(r.voto.sigiloso?'🕶️ Seu voto foi registrado em modo sigiloso.':`Seu voto: ${r.voto.escolhas.join(', ')}`)}),
 C('votacaocontagem','Mostra contagem parcial enquanto a votação está aberta.',async(s,m,c)=>{const r=V.resultado(grupo(c),args(c)[0]);if(erro(c,r))return;return c.reply(`📊 ${r.resultado.total} votos\n${r.resultado.opcoes.map(o=>o.texto+': '+o.votos+' ('+o.percentual+'%)').join('\n')}`)}),
 C('votacaoresultado','Mostra resultado e situação do quórum.',async(s,m,c)=>{const r=V.resultado(grupo(c),args(c)[0]);if(erro(c,r))return;return c.reply(`🏁 Resultado · ${r.resultado.total} votos · quórum ${r.resultado.quorumAtingido?'atingido':'não atingido'}\n${r.resultado.opcoes.map(o=>o.texto+': '+o.votos).join('\n')}`)}),
 C('votacaoapuracao','Fecha e apura a votação em uma operação.',async(s,m,c)=>{const r=V.apurar(grupo(c),args(c)[0],autor(c),admin(c));return ok(c,r,r.ok?`🔐 Apuração concluída: ${r.resultado.total} votos.`:undefined)}),
 C('votacaoexportar','Exporta resultado agregado em CSV, sem revelar cédulas individuais.',async(s,m,c)=>{const r=V.exportar(grupo(c),args(c)[0]);if(erro(c,r))return;return c.reply(r.csv)}),
 C('votacaoparticipacao','Mostra participação, eleitores elegíveis e percentual conhecido.',async(s,m,c)=>{const r=V.participacao(grupo(c),args(c)[0]);if(erro(c,r))return;return c.reply(`Participação: ${r.votos} votos${r.elegiveis===null?' (lista aberta)':` de ${r.elegiveis} (${r.percentual}%)`}`)}),
 C('votacaoelegiveis','Lista eleitores habilitados e bloqueados.',async(s,m,c)=>{const r=V.listarElegiveis(grupo(c),args(c)[0]);if(erro(c,r))return;return c.reply(`Habilitados: ${r.elegiveis.join(', ')||'todos os membros'}\nBloqueados: ${r.bloqueados.join(', ')||'nenhum'}`)}),
 C('votacaoaddmembro','Restringe votação a eleitor adicional: #votacaoaddmembro ID número.',async(s,m,c)=>{const a=args(c);return ok(c,V.addEleitor(grupo(c),a[0],autor(c),alvo(a[1]),admin(c)),'➕ Eleitor incluído.')} ),
 C('votacaoremovermembro','Remove eleitor habilitado e invalida sua cédula.',async(s,m,c)=>{const a=args(c);return ok(c,V.removerEleitor(grupo(c),a[0],autor(c),alvo(a[1]),admin(c)),'➖ Eleitor removido.')} ),
 C('votacaobloquear','Bloqueia eleitor e invalida cédula existente.',async(s,m,c)=>{const a=args(c);return ok(c,V.bloquear(grupo(c),a[0],autor(c),alvo(a[1]),admin(c)),'⛔ Eleitor bloqueado.')} ),
 C('votacaodesbloquear','Remove bloqueio de eleitor.',async(s,m,c)=>{const a=args(c);return ok(c,V.desbloquear(grupo(c),a[0],autor(c),alvo(a[1]),admin(c)),'✅ Eleitor desbloqueado.')} ),
 C('votacaocandidato','Registra candidato e cria opção correspondente.',async(s,m,c)=>{const a=args(c);return ok(c,V.adicionarCandidato(grupo(c),a[0],autor(c),a.slice(1).join(' '),admin(c)),'🗳️ Candidato cadastrado.')} ),
 C('votacaocandidatos','Lista candidaturas registradas.',async(s,m,c)=>{const r=V.candidatos(grupo(c),args(c)[0]);if(erro(c,r))return;return c.reply(r.candidatos.map(x=>x.id+' · '+x.nome).join('\n')||'Sem candidatos.')}),
 C('votacaoretirarcandidato','Retira candidatura pelo ID.',async(s,m,c)=>{const a=args(c);return ok(c,V.retirarCandidato(grupo(c),a[0],autor(c),a[1],admin(c)),'Candidatura retirada.')} ),
 C('votacaodebate','Ativa ou desativa comentários da assembleia: on|off.',async(s,m,c)=>{const a=args(c);return ok(c,V.debate(grupo(c),a[0],autor(c),a[1]==='on',admin(c)),'💬 Configuração de debate atualizada.')} ),
 C('votacaocomentar','Adiciona comentário à discussão da votação.',async(s,m,c)=>{const a=args(c);return ok(c,V.comentar(grupo(c),a[0],autor(c),a.slice(1).join(' ')),'💬 Comentário publicado.')} ),
 C('votacaocomentarios','Lista comentários da discussão.',async(s,m,c)=>{const r=V.comentarios(grupo(c),args(c)[0]);if(erro(c,r))return;return c.reply(r.comentarios.map(x=>x.autor+': '+x.texto).join('\n')||'Sem comentários.')} ),
 C('votacaocontestar','Contesta resultado encerrado com justificativa.',async(s,m,c)=>{const a=args(c),r=V.contestar(grupo(c),a[0],autor(c),a.slice(1).join(' '));return ok(c,r,r.ok?`Contestação ${r.contestacao.id} registrada.`:undefined)} ),
 C('votacaoresolver','Resolve contestação: #votacaoresolver ID R0001 procedente|improcedente [nota].',async(s,m,c)=>{const a=args(c);return ok(c,V.resolverContestacao(grupo(c),a[0],autor(c),a[1],a[2],a.slice(3).join(' '),admin(c)),'⚖️ Contestação resolvida.')} ),
 C('votacaoauditoria','Consulta trilha de auditoria de alterações e operações.',async(s,m,c)=>{const r=V.auditoria(grupo(c),args(c)[0]);if(erro(c,r))return;return c.reply(r.historico.map(x=>new Date(x.em).toLocaleString('pt-BR')+' · '+x.tipo+' · '+x.ator+' · '+x.detalhe).join('\n')||'Sem eventos.')} ),
 C('votacaohistorico','Mostra histórico de eventos da votação.',async(s,m,c)=>{const r=V.historico(grupo(c),args(c)[0]);if(erro(c,r))return;return c.reply(r.historico.map(x=>x.tipo+' · '+x.detalhe).join('\n')||'Sem histórico.')} ),
 C('votacaoagendar','Agenda abertura: #votacaoagendar ID AAAA-MM-DDTHH:mm.',async(s,m,c)=>{const a=args(c),n=Date.parse(a[1]);return ok(c,V.agendar(grupo(c),a[0],autor(c),n,admin(c)),'📅 Abertura agendada.')} ),
 C('votacaoagenda','Lista votações com abertura agendada.',async(s,m,c)=>{const r=V.agenda(grupo(c));return c.reply(r.votacoes.map(x=>x.id+' · '+x.pergunta+' · '+new Date(x.agendadaPara).toLocaleString('pt-BR')).join('\n')||'Nenhuma abertura agendada.')} ),
 C('votacaocancelaragendamento','Cancela agendamento e devolve votação ao rascunho.',async(s,m,c)=>ok(c,V.cancelarAgendamento(grupo(c),args(c)[0],autor(c),admin(c)),'📅 Agendamento cancelado.')),
 C('votacaoduplicar','Duplica pergunta e opções de uma votação para nova rodada.',async(s,m,c)=>{const r=V.duplicar(grupo(c),args(c)[0],autor(c),admin(c));return ok(c,r,r.ok?`📄 Cópia criada: ${r.votacao.id}.`:undefined)} ),
 C('votacaoarquivar','Arquiva votação encerrada ou cancelada sem apagar auditoria.',async(s,m,c)=>ok(c,V.arquivar(grupo(c),args(c)[0],autor(c),admin(c)),'🗄️ Votação arquivada.')),
 C('votacaoarquivadas','Lista votações arquivadas.',async(s,m,c)=>{const r=V.arquivadas(grupo(c));return c.reply(r.votacoes.map(x=>x.id+' · '+x.pergunta).join('\n')||'Nenhuma votação arquivada.')} ),
 C('votacaomodelo','Salva configuração como modelo reutilizável.',async(s,m,c)=>{const a=args(c);return ok(c,V.salvarModelo(grupo(c),a[0],autor(c),a.slice(1).join(' '),admin(c)),'📌 Modelo salvo.')} ),
 C('votacaomodelos','Lista modelos de votação deste grupo.',async(s,m,c)=>{const r=V.modelos(grupo(c));return c.reply(r.modelos.map(x=>x.nome+' · '+x.modo).join('\n')||'Nenhum modelo salvo.')} ),
 C('votacaousarmodelo','Cria votação a partir de modelo: #votacaousarmodelo nome.',async(s,m,c)=>{const r=V.usarModelo(grupo(c),autor(c),texto(c));return ok(c,r,r.ok?`🗳️ Nova votação criada: ${r.votacao.id}.`:undefined)} )
]
