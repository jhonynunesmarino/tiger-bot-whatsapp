# Catálogo de comandos

O catálogo efetivo é o registro carregado pelo bot. Digite `#comandos` para listar todos os comandos registrados e `#menu` para navegar por categoria.

A contagem não inclui aliases. A CI confere:
- nomes canônicos e aliases sem colisões;
- comandos citados nos menus realmente registrados;
- ausência de repetição da mesma função dentro de uma página de menu;
- inventário comparado com a branch `main`.

## Administração de grupos

`#remover` · `#promover` · `#rebaixar` · `#advertir` · `#advertencias` · `#zeraradvertencias` · `#fechargrupo` · `#abrirgrupo` · `#marcar` · `#antiflood` · `#antipalavrao` · `#palavrao` · `#antilink` · `#despedida` · `#boasvindas` · `#regras` · `#enquete` · `#nomegrupo` · `#descricaogrupo` · `#linkgrupo` · `#revogarlink` · `#mensagenstemporarias`.

- `#nomegrupo <nome>` — altera o assunto do grupo.
- `#descricaogrupo` — consulta a descrição; com texto, atualiza-a.
- `#linkgrupo` — obtém o código de convite atual.
- `#revogarlink` — invalida o convite anterior e retorna o novo.
- `#mensagenstemporarias off|24h|7d|90d` — configura a expiração das mensagens.

Os cinco comandos de administração exigem grupo e administrador; usam as operações reais do WhatsApp/Baileys e têm testes offline com socket simulado.

## Transferência de itens no RPG
- `#enviaritem @pessoa <item> [quantidade]` — reserva itens e oferece ao destinatário.
- `#itenspendentes` — lista envios recebidos e enviados aguardando resposta.
- `#aceitaritem <id>` — aceita e recebe os itens reservados.
- `#recusaritem <id>` — recusa e devolve os itens ao remetente.
- `#cancelaritem <id>` — cancela o próprio envio e recupera os itens.

A reserva fica persistida junto aos dados do RPG; o envio só é concluído com aceite, e recusa/cancelamento devolvem o item sem duplicação.

## Denúncias privadas de grupo
- `#denunciar @pessoa <motivo>` — registra ocorrência sem publicar o motivo no grupo.
- `#denuncias` — admin recebe a fila aberta por mensagem privada.
- `#resolverdenuncia <id> [nota]` — registra responsável, resolução e nota interna.
- `#retirardenuncia <id>` — autor retira a própria denúncia ainda aberta.

Registros são isolados por grupo, com limite de cinco denúncias abertas por autor e 100 por grupo; duplicatas abertas para o mesmo alvo são bloqueadas.

## Gestão de lembretes
- `#meuslembretes` — lista lembretes pendentes próprios com ID, destino e prazo restante.
- `#cancelarlembrete <id>` — cancela somente um lembrete pertencente ao autor.
- `#adiarlembrete <id> <tempo>` — reagenda um lembrete próprio entre 1 minuto e 7 dias.

`#lembrete <tempo> <texto>` retorna um ID rastreável. Lembretes antigos recebem IDs automaticamente; os limites de cinco por pessoa e 500 no total são mantidos.

## Gestão cooperativa de guildas
- `#guildabanco` — consulta o saldo e as cinco maiores contribuições.
- `#guildadoar <valor>` — deposita moedas pessoais e registra a contribuição.
- `#guildasacar <valor>` — saque exclusivo do líder, com validação de saldo.
- `#guildaexpulsar @pessoa` — líder remove membro sem alterar o banco.
- `#guildaliderar @pessoa` — líder transfere a liderança a membro existente.

Tesouraria e contribuições persistem junto aos dados do RPG; saques e ações de liderança validam o cargo e os limites.

## Rede de amizades do perfil
- `#solicitaramizade @pessoa` — envia pedido que depende de consentimento.
- `#amizades` — lista amigos e pedidos recebidos/enviados.
- `#aceitaramizade <id>` — confirma amizade nos dois perfis.
- `#recusaramizade <id>` — recusa pedido recebido.
- `#removeramigo @pessoa` — remove a relação dos dois lados.

A lista é privada por usuário, persistente e limitada a 50 amizades por perfil; pedidos não criam amizade sem aceite.

## Guildas avançadas (v6.9.0)

**Recrutamento:** `#guildaconvidar`, `#guildaconvites`, `#guildaaceitarconvite`, `#guildarecusarconvite`, `#guildacancelarconvite`, `#guildacandidatar`, `#guildacandidaturas`, `#guildaaprovar` e `#guildareprovar`.

**Governança:** `#guildasuspender`, `#guildareativar`, `#guildaexpulsos`, `#guildaregras`, `#guildadefinirregras`, `#guildacargos`, `#guildaatribuircargo`, `#guildarevogarcargo`, `#guildapermissoes` e `#guildadefinirpermissao`.

**Finanças e armazém:** `#guildahistorico`, `#guildaextrato`, `#guildacontribuicoes`, `#guildameta`, `#guildametas`, `#guildadoarmeta`, `#guildaencerrarmeta`, `#guildaarmazem`, `#guildadoaritem`, `#guildaretiraritem` e `#guildalogitens`.

**Coordenação:** `#guildaevento`, `#guildaeventos`, `#guildaconfirmar`, `#guildaencerrar`, `#guildatarefa`, `#guildatarefas`, `#guildaconcluir`, `#guildaverificar`, `#guildacancelartarefa`, `#guildaanunciar`, `#guildaavisos`, `#guildaatividade` e `#guildaranking`.

**Perfil e diplomacia:** `#guildaperfil`, `#guildaeditar`, `#guildaalianca`, `#guildaaliancas`, `#guildaaceitaralianca`, `#guildarecusaralianca` e `#guildadesfazeralianca`. Gestão respeita cargos/permissões; alianças exigem aceite dos dois líderes.

## Projetos colaborativos e Kanban

Projetos são privados por grupo. O criador controla membros; tarefas guardam responsável, prioridade, prazo, estimativa, progresso, dependências, comentários e histórico.

**Projetos:**
- `#projetocriar <nome>` · `#projetos` · `#projetoinfo <id>` · `#projetobuscar <termo>`.
- `#projetorenomear <id> <nome>` · `#projetoarquivar <id>` · `#projetoreabrir <id>` · `#projetodeletar <id>`.
- `#projetomembros <id>` · `#projetoconvidar <id> @pessoa` · `#projetoremovermembro <id> @pessoa` · `#projetoexportar <id>`.

**Tarefas:**
- `#tarefacriar <projeto> <título>` · `#tarefas <projeto> [status]` · `#tarefaver <projeto> <tarefa>`.
- `#tarefarenomear` · `#tarefadescricao` · `#tarefaatribuir` · `#tarefadesatribuir`.
- `#tarefamover <projeto> <tarefa> <backlog|todo|doing|review|done|blocked>` · `#tarefaconcluir` · `#tarefareabrir` · `#tarefaremover`.
- `#tarefaprioridade` · `#tarefaprazo <projeto> <tarefa> <AAAA-MM-DD>` · `#tarefaestimativa` · `#tarefaprogresso`.
- `#tarefadepender` · `#tarefadependencias` · `#tarefabloquear` · `#tarefadesbloquear`.
- `#tarefamarcador` · `#tarefadesmarcador` · `#tarefacomentar` · `#tarefacomentarios` · `#tarefahistorico`.
- `#tarefaobservador` · `#tarefaobservadores` · `#tarefasatrasadas` · `#tarefasminhas` · `#tarefasconcluidas` · `#tarefaspendentes`.

**Sprints:**
- `#sprintcriar <projeto> <nome>` · `#sprints <projeto>` · `#sprintiniciar <projeto> <sprint>` · `#sprintencerrar`.
- `#sprintadicionar <projeto> <sprint> <tarefa>` · `#sprintremover` · `#sprintrelatorio` · `#sprintcancelar`.

Dependências não podem formar ciclos e bloqueiam a conclusão até serem resolvidas. O armazenamento é persistente e isolado por grupo. Projetos arquivados podem ser reabertos; exclusão exige arquivamento e tarefas encerradas.

A foto de boas-vindas é configurável por grupo via `#boasvindas foto <URL HTTPS pública|off>`; falhas de mídia usam fallback em texto. Recursos de IA generativa, conversão de figurinha para imagem e renomeação de pacote não são anunciados como implementados.

## Central de atendimento (v7.0.0)

A central cria chamados privados por solicitante e equipe, com SLA e filas por grupo. O administrador configura equipe, ativação, limite, SLA e filas. O solicitante abre com ticketabrir assunto | descrição; acompanha com tickets, ticketver, ticketcomentar e ticketfeedback. A equipe usa ticketassumir, ticketatribuir, ticketstatus, ticketprioridade, ticketfila, ticketresolver, ticketpendentes e ticketatrasados. Conteúdo de suporte: macros, respostas padrão e base de conhecimento. Gestão: ticketconfig, ticketcategorias, ticketfilas, ticketstats, ticketrelatorio e ticketexportar.

**53 comandos:**
- ticketabrir — Abre chamado: assunto | descrição opcional.
- tickets — Lista seus chamados acessíveis por status.
- ticketver — Mostra detalhes de um chamado pelo ID.
- ticketatribuir — Atribui chamado a um atendente pelo ID.
- ticketassumir — Assume chamado sem responsável.
- ticketliberar — Libera o responsável atual e devolve à fila.
- ticketstatus — Altera status: aberto, em_atendimento, aguardando, resolvido ou fechado.
- ticketprioridade — Define prioridade: baixa, normal, alta ou urgente.
- ticketcategoria — Move chamado para uma categoria cadastrada.
- tickettags — Define tags separadas por vírgula.
- ticketmarcar — Passa a acompanhar um chamado.
- ticketdesmarcar — Deixa de acompanhar um chamado.
- ticketcomentar — Adiciona comentário ao chamado.
- ticketcomentarios — Lista comentários de um chamado.
- tickethistorico — Consulta a trilha de auditoria do chamado.
- ticketfechar — Fecha chamado como solicitante ou equipe.
- ticketreabrir — Reabre chamado resolvido ou fechado.
- ticketresolver — Resolve chamado (equipe), com nota opcional.
- ticketescalar — Eleva a prioridade do chamado um nível.
- tickettransferir — Transfere responsável para outro atendente.
- ticketarquivar — Arquiva chamado resolvido ou fechado.
- ticketbuscar — Busca chamados acessíveis por texto.
- ticketmeus — Lista chamados que você abriu.
- ticketpendentes — Lista chamados sem responsável (equipe).
- ticketatrasados — Lista chamados fora do prazo de SLA (equipe).
- ticketstats — Resumo de status e prioridades (equipe).
- ticketconfig — Consulta configuração e equipe (equipe).
- ticketconfigurar — Configura ativo, sla, limite, equipeadd ou equipedel.
- ticketfilas — Lista as filas de atendimento do grupo.
- ticketfilaadd — Cria uma fila de atendimento (admin): #ticketfilaadd <nome>.
- ticketfila — Move um chamado para uma fila: #ticketfila <id> <fila>.
- ticketcategorias — Lista categorias de atendimento.
- ticketcategoriaadd — Cria uma categoria de atendimento.
- ticketcategoriaremover — Remove categoria sem chamados ativos.
- ticketmacros — Lista macros da equipe.
- ticketmacroadd — Cria macro de atendimento usando chave | texto.
- ticketmacroremover — Remove macro cadastrada.
- ticketmacroaplicar — Aplica macro como comentário no chamado.
- ticketrespostas — Lista respostas padronizadas.
- ticketrespostaadd — Cadastra resposta padrão usando chave | texto.
- ticketrespostaremover — Remove resposta padrão cadastrada.
- ticketkb — Lista artigos da base de conhecimento.
- ticketkbadd — Publica artigo usando chave | conteúdo.
- ticketkbeditar — Edita artigo existente usando chave | conteúdo.
- ticketkbremover — Remove artigo da base de conhecimento.
- ticketkbbuscar — Busca artigos da base de conhecimento.
- ticketvincular — Vincula dois chamados relacionados.
- ticketdesvincular — Remove vínculo entre dois chamados.
- ticketfeedback — Avalia atendimento com nota de 1 a 5.
- ticketavaliacoes — Lista avaliações recebidas (equipe).
- ticketrelatorio — Relatório dos últimos dias (1 a 365).
- ticketexportar — Exporta chamados visíveis em CSV textual.
- ticketcancelar — Cancela seu chamado ainda aberto.


## Agendamentos (v7.1.0)

- `#agendar AAAA-MM-DD HH:MM serviço [profissional]` — cria reserva pendente.
- `#agenda`, `#agendamentos`, `#agendamentomeus` — consulta agendas e reservas visíveis.
- `#agendamentover <id>`, `#agendamentobuscar <texto>`, `#agendamentododia <data>`, `#agendamentosemana`, `#agendamentomes <AAAA-MM>` — consulta reservas por período.
- `#agendamentoconfirmar`, `#agendamentorecusar`, `#agendamentocancelar`, `#agendamentoreagendar`, `#agendamentofinalizar`, `#agendamentofaltou`, `#agendamentopresenca` — ciclo de atendimento.
- `#agendamentohistorico`, `#agendamentotags`, `#agendamentolocal`, `#agendamentoobservacao` — auditoria e dados da reserva.
- `#agendamentoprofissionais`, `#agendamentoprofissionaladd`, `#agendamentoprofissionalremover` — equipe profissional.
- `#agendamentoservicos`, `#agendamentoservicoadd`, `#agendamentoservicoremover` — catálogo de serviços.
- `#agendamentodisponibilidade`, `#agendamentoslots`, `#agendamentobloquear`, `#agendamentodesbloquear` — disponibilidade e bloqueios.
- `#agendamentorecursos`, `#agendamentorecursoadd`, `#agendamentorecursoremover`, `#agendamentorecursoatribuir` — recursos compartilhados e atribuição por reserva.
- `#agendamentolistaespera`, `#agendamentoesperaadd`, `#agendamentoesperaremover` — lista de espera.
- `#agendamentoconfiguracao`, `#agendamentoconfigurar`, `#agendamentohorarios`, `#agendamentohorarioadd`, `#agendamentohorarioremover` — regras e expediente.
- `#agendamentolembretes`, `#agendamentolembrete`, `#agendamentostatisticas`, `#agendamentorelatorio`, `#agendamentoexportar` — lembretes e análise.
- `#agendamentocategoria`, `#agendamentocategoriaadd`, `#agendamentocategoriaremover`, `#agendamentoliberar` — classificação e liberação.


## Estoque (v7.2.0)

- `#produtoadd SKU nome categoria preço custo saldo [mínimo] [local] [validade]` — cadastra SKU.
- `#produtos`, `#produtover <sku>`, `#produtobuscar <termo>`, `#produtoeditar <sku> <campo> <valor>`, `#produtoremover <sku>` — catálogo.
- `#produtopreco`, `#produtocategoria`, `#produtocategoriaadd`, `#produtocategoriaremover` — preços e classificação.
- `#estoqueentrada`, `#estoquesaida`, `#estoqueajustar`, `#estoqueposicao`, `#estoquemovimentos` — movimentos e saldos.
- `#estoqueminimo`, `#estoquealertas`, `#estoquealertaadd`, `#estoquealertaremover` — reposição e alertas.
- `#estoquereservar`, `#estoqueliberar`, `#estoquereservas`, `#estoquetransferir` — reservas e transferências.
- `#estoqueinventario`, `#estoquecontageminiciar`, `#estoquecontagemregistrar`, `#estoquecontagemfechar` — contagem física.
- `#estoquelocalizacoes`, `#estoquelocaladd`, `#estoquelocalremover`, `#estoquefornecedores`, `#estoquefornecedoradd`, `#estoquefornecedorremover` — locais e fornecedores.
- `#estoquecompraabrir`, `#estoquecompras`, `#estoquecomprareceber`, `#estoquecompracancelar` — pedidos de compra.
- `#estoquevalidade`, `#estoquepereciveis`, `#estoqueperda` — validade e perdas.
- `#estoquecustos`, `#estoqueprecos`, `#estoquebuscar`, `#estoquerelatorio`, `#estoqueexportar` — análise e exportação.
- `#estoqueconfig`, `#estoqueconfigurar`, `#estoquecategorias`, `#estoquebalanco`, `#estoquedashboard` — configuração e painel.


## CRM (v7.3.0)

- `#contatoadd <nome> <telefone> [origem]`, `#contatos`, `#contatover`, `#contatobuscar`, `#contatoeditar`, `#contatoremover`, `#contatoatribuir` — cadastro e gestão de contatos.
- `#contatoetapa`, `#contatoetapas`, `#contatoetapaadd`, `#contatoetaparemover` — pipeline configurável.
- `#contatotag`, `#contatotags`, `#contatonota`, `#contatonotas`, `#contatohistorico` — organização e histórico.
- `#contatooptin`, `#contatooptout`, `#contatoexportar`, `#contatoimportar` — consentimento e portabilidade.
- `#leadadd`, `#leads`, `#leadconverter`, `#leadperdido`, `#leadprioridade`, `#leadorigem`, `#leadorigens`, `#leadorigemadd`, `#leadorigemremover` — aquisição e qualificação.
- `#crmtarefacriar`, `#crmtarefas`, `#crmtarefaver`, `#crmtarefaconcluir`, `#crmtarefacancelar`, `#crmtarefareagendar`, `#crmtarefaatribuir` — tarefas comerciais.
- `#lembreteadd`, `#lembretes`, `#lembreteremover` — lembretes.
- `#segmentoadd`, `#segmentos`, `#segmentover`, `#segmentoremo`, `#segmentotag` — segmentação dinâmica.
- `#crmrelatorio`, `#crmfunil`, `#crmatividade`, `#crmconfig`, `#crmconfigurar`, `#crmexportar`, `#crmconsentimentos` — análise e governança.


## Marketing (v7.4.0)

- `#campanhaadd <segmento> <título> <mensagem>`, `#campanhas`, `#campanhaver`, `#campanhaeditar`, `#campanhasegmento`, `#campanhacanal`, `#campanhaorcamento`, `#campanhapreview`, `#campanhaplanejar`, `#campanhapausar`, `#campanharetomar`, `#campanhacancelar`, `#campanharesultados`, `#campanhaexportar` — planejamento consentido, sem disparo automático.
- `#cupomadd`, `#cupons`, `#cupomver`, `#cupomeditar`, `#cupomativar`, `#cupomdesativar`, `#cupomremover`, `#cupomvalidar`, `#cupomusar`, `#cupomhistorico` — gestão de cupons.
- `#promocaoadd`, `#promocoes`, `#promocaover`, `#promocaoativar`, `#promocaoencerrar`, `#promocaoaplicar` — promoções e cálculo de descontos.
- `#fidelidadeconfig`, `#fidelidadepontos`, `#fidelidadeadicionar`, `#fidelidaderemover`, `#fidelidaderesgatar`, `#fidelidadehistorico` — pontos e recompensas.
- `#pesquisaadd`, `#pesquisas`, `#pesquisaver`, `#pesquisavotar`, `#pesquisaresultados`, `#pesquisafechar` — pesquisas com um voto por contato.
- `#indicacaoadd`, `#indicacoes`, `#indicacaover`, `#indicacaoconverter`, `#indicacaocancelar` — programa de indicações integrado ao CRM.
- `#marketingoptins`, `#marketingrelatorio`, `#marketingconfigurar`, `#marketingaudiencia` — governança, limites e público consentido.


## Finanças (v7.5.0)

- `#finlancamentoadd`, `#finlancamentos`, `#finlancamentover`, `#finlancamentoeditar`, `#finlancamentoremover` — lançamentos e histórico.
- `#finreceitaadd`, `#findespesaadd`, `#fintransferenciaadd` — receitas, despesas e transferências.
- `#fincategorias`, `#fincategoriaadd`, `#fincategoriaremover` — categorias financeiras.
- `#fincontas`, `#fincontaadd`, `#fincontaremover`, `#fincontaprincipal`, `#finsaldo`, `#finextrato` — contas e saldos.
- `#fincaixaabrir`, `#fincaixafechar`, `#fincaixastatus`, `#fincaixasuprimento`, `#fincaixaretirada` — controle de caixa.
- `#finrecebimentos`, `#finrecebimentoadd`, `#finrecebimentoconfirmar`, `#finrecebimentocancelar`, `#finrecebimentover` — contas a receber.
- `#finpagamentospendentes`, `#finpagamentoadd`, `#finpagamentoconfirmar`, `#finpagamentocancelar`, `#finpagamentover` — contas a pagar.
- `#finvencimentos`, `#finconciliar`, `#finconciliacao` — vencimentos e conciliação.
- `#finrecorrenteadd`, `#finrecorrentes`, `#finrecorrentever`, `#finrecorrenteativar`, `#finrecorrentedesativar` — modelos recorrentes (não geram lançamentos automaticamente).
- `#finorcamentoadd`, `#finorcamentos`, `#finorcamentover`, `#finorcamentolimite`, `#finorcamentorelatorio` — orçamento mensal.
- `#finfluxo`, `#finrelatorio`, `#finexportar`, `#finconfig`, `#finconfigurar`, `#findashboard` — análise e governança.


## Logística (v7.6.0)

- `#logentregaadd`, `#logentregas`, `#logentregaver`, `#logentregaeditar`, `#logentregaatribuir`, `#logentregastatus`, `#logentregaagendar`, `#logentregaatrasadas`, `#logentregaconcluir`, `#logentregacancelar`, `#logentregaspendentes` — entregas e estados.
- `#logmotoristaadd`, `#logmotoristas`, `#logmotoristaver`, `#logmotoristaeditar`, `#logmotoristaativar`, `#logmotoristainativar` — motoristas.
- `#logveiculoadd`, `#logveiculos`, `#logveiculover`, `#logveiculoeditar`, `#logveiculoatribuir` — frota.
- `#logveiculomanutencaoadd`, `#logveiculomanutencoes`, `#logveiculomanutencaofechar`, `#logveiculomanutencaocancelar` — manutenção.
- `#logrotaadd`, `#logrotas`, `#logrotaver`, `#logrotapontos`, `#logrotaatribuir`, `#logrotainiciar`, `#logrotafinalizar` — rotas e sequência de paradas.
- `#logareaadd`, `#logareas`, `#logareaver`, `#logarearemover`, `#logtaxaadd`, `#logtaxas`, `#logtaxaver`, `#logtaxaremover` — cobertura e taxas.
- `#logcomprovanteadd`, `#logcomprovantes`, `#logcomprovantever`, `#logentregaproblema`, `#logentregasporcliente` — comprovantes e ocorrências.
- `#logrotapontos`, `#logrelatorio`, `#logexportar`, `#logconfig`, `#logconfigurar`, `#logdashboard` — análise e governança.


## Votações e assembleias (v7.7.0)

- `#votacaocriar` — Cria votação: #votacaocriar pergunta | opção 1 | opção 2.
- `#votacoes` — Lista votações abertas, rascunhos e agendadas.
- `#votacaover` — Mostra detalhes, opções, regras e prazo de uma votação.
- `#votacaoabrir` — Abre rascunho ou inicia agendamento que já venceu.
- `#votacaoencerrar` — Encerra votação aberta e congela a contagem.
- `#votacaocancelar` — Cancela votação criada por você ou administrada.
- `#votacaoreabrir` — Reabre votação encerrada para nova rodada.
- `#votacaoeditar` — Edita pergunta e descrição: #votacaoeditar ID | pergunta | descrição.
- `#votacaoopcao` — Adiciona opção a um rascunho ou votação aberta.
- `#votacaoexcluir` — Remove opção pelo ID, limpando escolhas relacionadas.
- `#votacaoreordenar` — Reordena opções: #votacaoreordenar ID O02,O01,O03.
- `#votacaomodo` — Define modo unica, multipla, aprovacao, preferencial, pontuacao ou orcamento.
- `#votacaoanonima` — Ativa ou desativa sigilo dos votos antes da primeira cédula.
- `#votacaoprazo` — Define prazo: #votacaoprazo ID 2h (1 minuto a 30 dias).
- `#votacaoprorrogar` — Prorroga prazo de votação aberta: #votacaoprorrogar ID 30m.
- `#votacaoquorum` — Define número mínimo de cédulas para atingir quórum.
- `#votacaolimite` — Define mínimo e máximo de escolhas por eleitor.
- `#votacaovotar` — Registra voto: #votacaovotar ID O01,O02; no modo nota/orçamento use O01:5,O02:3.
- `#votacaoalterar` — Altera seu voto enquanto a votação estiver aberta.
- `#votacaoretirar` — Retira seu voto antes do encerramento.
- `#votacaomeuvoto` — Consulta o estado do seu próprio voto sem expor o voto alheio.
- `#votacaocontagem` — Mostra contagem parcial enquanto a votação está aberta.
- `#votacaoresultado` — Mostra resultado e situação do quórum.
- `#votacaoapuracao` — Fecha e apura a votação em uma operação.
- `#votacaoexportar` — Exporta resultado agregado em CSV, sem revelar cédulas individuais.
- `#votacaoparticipacao` — Mostra participação, eleitores elegíveis e percentual conhecido.
- `#votacaoelegiveis` — Lista eleitores habilitados e bloqueados.
- `#votacaoaddmembro` — Restringe votação a eleitor adicional: #votacaoaddmembro ID número.
- `#votacaoremovermembro` — Remove eleitor habilitado e invalida sua cédula.
- `#votacaobloquear` — Bloqueia eleitor e invalida cédula existente.
- `#votacaodesbloquear` — Remove bloqueio de eleitor.
- `#votacaocandidato` — Registra candidato e cria opção correspondente.
- `#votacaocandidatos` — Lista candidaturas registradas.
- `#votacaoretirarcandidato` — Retira candidatura pelo ID.
- `#votacaodebate` — Ativa ou desativa comentários da assembleia: on|off.
- `#votacaocomentar` — Adiciona comentário à discussão da votação.
- `#votacaocomentarios` — Lista comentários da discussão.
- `#votacaocontestar` — Contesta resultado encerrado com justificativa.
- `#votacaoresolver` — Resolve contestação: #votacaoresolver ID R0001 procedente|improcedente [nota].
- `#votacaoauditoria` — Consulta trilha de auditoria de alterações e operações.
- `#votacaohistorico` — Mostra histórico de eventos da votação.
- `#votacaoagendar` — Agenda abertura: #votacaoagendar ID AAAA-MM-DDTHH:mm.
- `#votacaoagenda` — Lista votações com abertura agendada.
- `#votacaocancelaragendamento` — Cancela agendamento e devolve votação ao rascunho.
- `#votacaoduplicar` — Duplica pergunta e opções de uma votação para nova rodada.
- `#votacaoarquivar` — Arquiva votação encerrada ou cancelada sem apagar auditoria.
- `#votacaoarquivadas` — Lista votações arquivadas.
- `#votacaomodelo` — Salva configuração como modelo reutilizável.
- `#votacaomodelos` — Lista modelos de votação deste grupo.
- `#votacaousarmodelo` — Cria votação a partir de modelo: #votacaousarmodelo nome.


## Suporte de TI (v7.7.0)

- `#itativoadd` — Cadastra ativo de TI: patrimônio e descrição.
- `#itativos` — Lista ativos de TI por estado opcional.
- `#itativover` — Consulta ativo pelo patrimônio/ID.
- `#itativoeditar` — Edita campo permitido de ativo: ID campo valor.
- `#itativoatribuir` — Atribui ativo a colaborador: ID telefone.
- `#itativodesatribuir` — Remove responsável atual do ativo.
- `#itativobaixar` — Registra baixa definitiva de ativo.
- `#itativomanutencao` — Abre ordem de manutenção para ativo.
- `#itmanutencoes` — Lista ordens de manutenção.
- `#itmanutencaofechar` — Conclui ordem de manutenção.
- `#itativoemprestar` — Registra empréstimo de ativo.
- `#itivodevolver` — Registra devolução de empréstimo.
- `#incidenteadd` — Abre incidente técnico com resumo e detalhes.
- `#incidentes` — Lista incidentes por estado.
- `#incidentever` — Consulta incidente e seu estado.
- `#incidenteprioridade` — Define prioridade low/normal/high/urgent.
- `#incidenteatribuir` — Atribui incidente a técnico por telefone.
- `#incidentecomentar` — Adiciona atualização ao incidente.
- `#incidentecomentarios` — Mostra trilha de atualizações do incidente.
- `#incidenteresolver` — Marca incidente como resolvido.
- `#incidenteencerrar` — Encerra incidente após validação.
- `#incidentereabrir` — Reabre incidente encerrado.
- `#incidenteescalar` — Atribui incidente ao responsável do próximo nível.
- `#incidentesla` — Relatório de SLA e incidentes atrasados.
- `#mudancaadd` — Registra solicitação de mudança técnica.
- `#mudancas` — Lista mudanças técnicas.
- `#mudancaver` — Consulta plano e risco da mudança.
- `#mudancaaprovar` — Aprova mudança após revisão.
- `#mudancarecusar` — Rejeita mudança com justificativa em comentário.
- `#mudancaexecutar` — Marca mudança aprovada em execução.
- `#mudancareverter` — Registra reversão/rollback da mudança.
- `#acessoadd` — Abre solicitação de acesso a sistema.
- `#acessos` — Lista solicitações de acesso.
- `#acessover` — Consulta solicitação de acesso.
- `#acessoaprovar` — Aprova solicitação de acesso.
- `#acessoconceder` — Registra concessão do acesso aprovado.
- `#acessorevogar` — Revoga acesso concedido.
- `#acessovencer` — Marca acesso como expirado/inativo.
- `#backupadd` — Registra execução de backup com escopo e destino.
- `#backups` — Lista backups registrados.
- `#backupver` — Consulta metadados do backup.
- `#backupvalidar` — Marca backup como validado após teste.
- `#backuprestaurar` — Registra restauração concluída a partir do backup.
- `#vulnerabilidadeadd` — Registra vulnerabilidade com evidência e risco.
- `#vulnerabilidades` — Lista vulnerabilidades por estado.
- `#vulnerabilidadever` — Consulta vulnerabilidade e plano de correção.
- `#vulnerabilidadetratar` — Atribui responsável e inicia tratamento.
- `#vulnerabilidadefechar` — Fecha vulnerabilidade após correção verificada.
- `#itrelatorio` — Resume ativos, incidentes, mudanças e acessos.
- `#itexportar` — Exporta registros de ativos em CSV.


## Recursos Humanos (v7.7.0)

- `#colaboradoradd` — Cadastra colaborador por nome e função.
- `#colaboradores` — Lista colaboradores ativos ou filtrados.
- `#colaboradorver` — Consulta ficha operacional de colaborador.
- `#colaboradoreditar` — Atualiza campo operacional do colaborador.
- `#colaboradorinativar` — Inativa cadastro de colaborador.
- `#colaboradorreativar` — Reativa cadastro de colaborador.
- `#colaboradorpromover` — Registra mudança de cargo/função.
- `#colaboradortransferir` — Atribui novo responsável/gestor.
- `#colaboradorhistorico` — Consulta histórico de alterações do colaborador.
- `#vagaadd` — Abre vaga com requisitos e descrição.
- `#vagas` — Lista vagas abertas e pausadas.
- `#vagaver` — Consulta detalhes e requisitos de vaga.
- `#vagapausar` — Pausa processo seletivo da vaga.
- `#vagaencerrar` — Encerra publicação da vaga.
- `#candidaturaregistrar` — Registra candidatura vinculada a vaga.
- `#candidaturas` — Lista candidaturas recebidas.
- `#candidataver` — Consulta candidatura e etapa atual.
- `#candidaturamover` — Move candidatura para outra etapa/status.
- `#candidaturareprovar` — Registra reprovação de candidatura.
- `#candidatoaprovar` — Aprova candidatura para próxima etapa.
- `#entrevistaagendar` — Registra entrevista com data no texto.
- `#entrevistas` — Lista entrevistas agendadas.
- `#entrevistaavaliar` — Registra avaliação de entrevista de 0 a 100.
- `#propostaemitir` — Registra proposta profissional emitida.
- `#propostaaceitar` — Registra aceite de proposta.
- `#propostarecusar` — Registra recusa de proposta.
- `#onboardingcriar` — Cria plano de integração de novo colaborador.
- `#onboardings` — Lista integrações em andamento.
- `#onboardingetapa` — Registra etapa concluída do onboarding.
- `#onboardingconcluir` — Conclui processo de integração.
- `#feriasolicitar` — Registra solicitação de férias com período.
- `#ferias` — Lista solicitações de férias.
- `#feriasaprovar` — Aprova solicitação de férias.
- `#feriasrecusar` — Recusa solicitação de férias.
- `#ausencias` — Lista ausências registradas.
- `#treinamentoadd` — Cadastra treinamento e seus objetivos.
- `#treinamentos` — Lista treinamentos disponíveis.
- `#treinamentoinscrever` — Registra inscrição em treinamento.
- `#treinamentoconcluir` — Registra conclusão de treinamento.
- `#avaliacaoabrir` — Abre ciclo de avaliação de desempenho.
- `#avaliacoes` — Lista ciclos de avaliação.
- `#avaliacaonota` — Registra nota de avaliação de 0 a 100.
- `#avaliacaofechar` — Fecha ciclo de avaliação.
- `#metaadd` — Registra meta de equipe ou colaborador.
- `#metas` — Lista metas acompanhadas.
- `#metaatualizar` — Atualiza progresso/descrição da meta.
- `#metaconcluir` — Marca meta como concluída.
- `#ausenciaregistrar` — Registra ausência com período e justificativa operacional.
- `#rhrelatorio` — Resume quadro, vagas, férias e treinamentos.
- `#rhexportar` — Exporta cadastro operacional de colaboradores em CSV.


## Educação (v7.7.0)

- `#cursoadd` — Cadastra curso, ementa e objetivos.
- `#cursos` — Lista cursos publicados e rascunhos.
- `#cursover` — Consulta ementa, objetivos e estado do curso.
- `#cursoeditar` — Edita campo de curso.
- `#cursoarquivar` — Arquiva curso encerrado.
- `#turmaadd` — Cria turma vinculada a um curso.
- `#turmas` — Lista turmas por estado.
- `#turmaver` — Consulta turma, instrutor e agenda.
- `#turmaabrir` — Abre turma para matrículas.
- `#turmaencerrar` — Encerra turma e congela frequência.
- `#matricular` — Registra matrícula de estudante.
- `#matriculas` — Lista matrículas de uma turma.
- `#desmatricular` — Cancela matrícula de estudante.
- `#alunover` — Consulta cadastro acadêmico do aluno.
- `#aulaadd` — Agenda aula com data e conteúdo.
- `#aulas` — Lista aulas de uma turma.
- `#aulapublicar` — Publica aula e libera material.
- `#aulaconcluir` — Marca aula como ministrada.
- `#materialadd` — Registra material didático e referência.
- `#materiais` — Lista materiais didáticos.
- `#materialver` — Consulta material e referência.
- `#materialvincular` — Vincula material a outro registro acadêmico.
- `#educacaotarefaadd` — Cria atividade com instruções e prazo.
- `#educacaotarefas` — Lista atividades da turma.
- `#educacaotarefaver` — Consulta instruções e prazo da atividade.
- `#educacaotarefapublicar` — Publica atividade para estudantes.
- `#educacaotarefaentregar` — Registra entrega de atividade pelo aluno.
- `#entregas` — Lista entregas recebidas.
- `#entregaavaliar` — Avalia entrega com nota de 0 a 100.
- `#entregaeditarprazo` — Define novo prazo de entrega.
- `#provaadd` — Cadastra prova com regras e duração.
- `#provas` — Lista provas cadastradas.
- `#provaver` — Consulta detalhes e regras da prova.
- `#provaabrir` — Abre janela de realização da prova.
- `#provaencerrar` — Encerra prova e impede novas entregas.
- `#questaoadd` — Adiciona questão ao banco da avaliação.
- `#questoes` — Lista questões cadastradas.
- `#notaadd` — Registra nota acadêmica de 0 a 100.
- `#notas` — Lista notas por turma/avaliação.
- `#frequencia` — Consulta registros de frequência.
- `#frequenciaregistrar` — Registra presença/falta com justificativa.
- `#frequenciarelatorio` — Gera resumo de frequência.
- `#certificadoemitir` — Registra emissão de certificado após conclusão.
- `#certificados` — Lista certificados emitidos.
- `#certificadovalidar` — Valida registro de certificado.
- `#bibliotecaadd` — Registra item no acervo didático.
- `#biblioteca` — Lista itens do acervo didático.
- `#reserva` — Reserva material do acervo.
- `#reservacancelar` — Cancela reserva de material.
- `#educacaorelatorio` — Resume cursos, matrículas, atividades e frequência.


## Produção (v7.8.0)

- `#ordemproducaoadd` — Abre ordem de produção com produto, lote e quantidade.
- `#ordensproducao` — Lista ordens de produção por estado.
- `#ordemproducaover` — Consulta ordem, lote, quantidade e responsáveis.
- `#ordemproducaoeditar` — Edita campo permitido da ordem de produção.
- `#ordemproducaoatribuir` — Atribui responsável à ordem de produção.
- `#ordemproducaoiniciar` — Inicia execução da ordem aprovada.
- `#ordemproducaoencerrar` — Conclui ordem após apontamento final.
- `#ordemproducaopausar` — Pausa ordem por falta de recurso ou bloqueio.
- `#ordemproducaoreabrir` — Reabre ordem suspensa ou encerrada para correção.
- `#ordemproducaoprioridade` — Define prioridade da ordem.
- `#ordemproducaoprazo` — Define prazo da ordem: ID AAAA-MM-DD.
- `#ordemproducaohistorico` — Consulta histórico de alterações da ordem.
- `#ordemproducaoetapa` — Registra etapa executada e observações.
- `#ordensproducaoatrasadas` — Relatório de ordens fora do prazo.
- `#produtoacabadoadd` — Registra lote de produto acabado.
- `#produtosacabados` — Lista lotes de produto acabado.
- `#produtoacabadover` — Consulta lote de produto acabado.
- `#produtoacabadoaprovar` — Libera lote após inspeção.
- `#produtoacabadoquarentena` — Coloca lote em quarentena.
- `#fichatecnicaadd` — Cria ficha técnica e composição do produto.
- `#fichastecnicas` — Lista fichas técnicas.
- `#fichatecnicaver` — Consulta composição e revisão da ficha.
- `#fichatecnicaeditar` — Atualiza campo da ficha técnica.
- `#fichatecnicavincular` — Vincula ficha técnica a uma ordem ou produto.
- `#centrotrabalhoadd` — Cadastra centro de trabalho e capacidade.
- `#centrostrabalho` — Lista centros de trabalho.
- `#centrotrabalhover` — Consulta capacidade e estado do centro.
- `#centrotrabalhoativar` — Ativa centro de trabalho disponível.
- `#centrotrabalhopausar` — Pausa centro de trabalho por indisponibilidade.
- `#maquinaadd` — Registra máquina/equipamento industrial.
- `#maquinas` — Lista máquinas e estado operacional.
- `#maquinaver` — Consulta máquina, local e responsável.
- `#maquinamanutencao` — Abre ordem de manutenção preventiva/corretiva.
- `#maquinamanutencoes` — Lista manutenções de máquinas.
- `#maquinamanutencaofechar` — Conclui manutenção e libera equipamento.
- `#inspecaoadd` — Abre inspeção de produto ou processo.
- `#inspecoes` — Lista inspeções por estado.
- `#inspecaover` — Consulta critérios, amostra e evidências.
- `#inspecaoaprovar` — Aprova inspeção conforme critérios registrados.
- `#inspecaoreprovar` — Reprova inspeção e registra não conformidade.
- `#refugoadd` — Registra refugo com quantidade e motivo.
- `#refugos` — Lista registros de refugo.
- `#refugover` — Consulta ocorrência de refugo.
- `#refugojustificar` — Adiciona análise de causa do refugo.
- `#refugoencerrar` — Encerra ocorrência após destinação definida.
- `#apontamentoadd` — Registra produção realizada, operador e quantidade.
- `#apontamentos` — Lista apontamentos de produção.
- `#apontamentover` — Consulta apontamento e histórico.
- `#producaoindicadores` — Resume ordens, lotes, atrasos e refugos.
- `#producaoexportar` — Exporta ordens de produção em CSV.


## Jurídico (v7.8.0)

- `#casojuridicoadd` — Abre processo/caso com assunto e referência interna.
- `#casosjuridicos` — Lista casos por estado.
- `#casojuridicover` — Consulta dados operacionais do caso.
- `#casojuridicoeditar` — Edita campo permitido do caso.
- `#casojuridicoatribuir` — Atribui responsável pelo acompanhamento.
- `#casojuridicoprioridade` — Define prioridade de acompanhamento.
- `#casojuridicoprazo` — Define prazo processual interno: ID AAAA-MM-DD.
- `#casojuridicohistorico` — Consulta histórico do caso.
- `#casojuridicocomentar` — Registra atualização no caso.
- `#casojuridicoencerrar` — Encerra caso após conclusão registrada.
- `#casojuridicoreabrir` — Reabre caso para acompanhamento adicional.
- `#contratoadd` — Registra contrato com partes e referência documental.
- `#contratos` — Lista contratos por estado.
- `#contratover` — Consulta metadados e vigência do contrato.
- `#contratoeditar` — Edita metadados permitidos do contrato.
- `#contratoaprovar` — Registra aprovação interna do contrato.
- `#contratorecusar` — Registra recusa para revisão.
- `#contratoarquivar` — Arquiva contrato encerrado.
- `#contratorenovar` — Registra nova versão/renovação contratual.
- `#contratovincular` — Vincula contrato a caso relacionado.
- `#prazojuridicoadd` — Registra prazo ou compromisso jurídico interno.
- `#prazosjuridicos` — Lista prazos e compromissos.
- `#prazojuridicover` — Consulta prazo e responsável.
- `#prazojuridicoalterar` — Altera data de prazo: ID AAAA-MM-DD.
- `#prazojuridicoconcluir` — Marca prazo como cumprido.
- `#audienciaadd` — Registra audiência/reunião formal com referência.
- `#audiencias` — Lista audiências agendadas.
- `#audienciaver` — Consulta detalhes de audiência.
- `#audienciaagendar` — Define data de audiência: ID AAAA-MM-DD.
- `#audienciarealizar` — Registra realização e resultado da audiência.
- `#evidenciaadd` — Registra evidência com referência segura ao documento.
- `#evidencias` — Lista evidências registradas.
- `#evidenciaver` — Consulta metadados da evidência.
- `#evidenciavincular` — Vincula evidência a caso jurídico.
- `#pareceradd` — Registra parecer ou análise interna.
- `#pareceres` — Lista pareceres internos.
- `#parecerver` — Consulta parecer e revisão.
- `#pareceraprovar` — Aprova parecer após revisão interna.
- `#obrigacaoadd` — Registra obrigação contratual ou regulatória.
- `#obrigacoes` — Lista obrigações e seus estados.
- `#obrigacaover` — Consulta obrigação e prazo.
- `#obrigacaoatribuir` — Atribui responsável pela obrigação.
- `#obrigacaoconcluir` — Marca obrigação como cumprida.
- `#documentojuridicoadd` — Registra documento jurídico por referência interna.
- `#documentosjuridicos` — Lista documentos jurídicos.
- `#documentojuridicover` — Consulta metadados do documento.
- `#documentojuridicoaprovar` — Aprova documento para uso interno.
- `#documentojuridicoarquivar` — Arquiva documento substituído.
- `#juridicorelatorio` — Resume casos, contratos, prazos e obrigações.
- `#juridicoexportar` — Exporta metadados de casos em CSV.


## Eventos (v7.8.0)

- `#eventoadd` — Cria evento com nome, local e objetivo.
- `#eventos` — Lista eventos e seus estados.
- `#eventover` — Consulta detalhes e agenda do evento.
- `#eventoeditar` — Edita campo permitido do evento.
- `#eventopublicar` — Publica evento e abre inscrições.
- `#eventopausar` — Pausa inscrições e divulgação.
- `#eventoretomar` — Retoma evento pausado.
- `#eventocancelar` — Cancela evento e registra motivo.
- `#eventoagenda` — Consulta programação e sessões do evento.
- `#palestranteadd` — Registra palestrante e tema.
- `#palestrantes` — Lista palestrantes cadastrados.
- `#palestrantever` — Consulta perfil operacional do palestrante.
- `#palestranteatribuir` — Vincula palestrante a uma sessão.
- `#inscricaoadd` — Registra inscrição de participante.
- `#inscricoes` — Lista inscrições por estado.
- `#inscricaover` — Consulta inscrição e dados de participação.
- `#inscricaoconfirmar` — Confirma inscrição pendente.
- `#inscricaocancelar` — Cancela inscrição de participante.
- `#checkinevento` — Registra entrada de participante no evento.
- `#checkoutevento` — Registra saída do participante.
- `#credencialadd` — Registra emissão de credencial de participante.
- `#credenciais` — Lista credenciais emitidas.
- `#credencialvalidar` — Valida credencial por ID.
- `#credencialrevogar` — Revoga credencial inválida.
- `#sessaoadd` — Cria sessão/atividade na programação.
- `#sessoes` — Lista sessões da programação.
- `#sessaover` — Consulta sessão, sala e horário.
- `#sessaoprogramar` — Define data da sessão: ID AAAA-MM-DD.
- `#sessaoconcluir` — Marca sessão como realizada.
- `#fornecedoradd` — Registra fornecedor e serviço contratado.
- `#fornecedores` — Lista fornecedores do evento.
- `#fornecedorver` — Consulta fornecedor e escopo.
- `#fornecedoratribuir` — Vincula fornecedor ao evento/sessão.
- `#orcamentoeventoadd` — Registra item de orçamento do evento.
- `#orcamentoeventos` — Lista itens de orçamento.
- `#orcamentoeventover` — Consulta item de orçamento.
- `#orcamentoeventoaprovar` — Aprova item de orçamento.
- `#tarefaeventoadd` — Registra tarefa de produção do evento.
- `#tarefasevento` — Lista tarefas de produção.
- `#tarefaeventover` — Consulta tarefa de evento.
- `#tarefaeventoatribuir` — Atribui responsável por tarefa.
- `#tarefaeventoconcluir` — Conclui tarefa de produção.
- `#feedbackeventoadd` — Registra feedback de participante.
- `#feedbackeventos` — Lista feedbacks recebidos.
- `#feedbackeventover` — Consulta feedback individual.
- `#eventoticketadd` — Cria ticket/credencial de entrada para participante.
- `#eventotickets` — Lista tickets emitidos.
- `#eventoticketvalidar` — Valida ticket de entrada.
- `#eventorelatorio` — Resume inscrições, presença, sessões e orçamento.
- `#eventoexportar` — Exporta inscrições do evento em CSV.


## Qualidade (v7.8.0)

- `#naoconformidadeadd` — Registra não conformidade com evidência e impacto.
- `#naoconformidades` — Lista não conformidades por estado.
- `#naoconformidadever` — Consulta ocorrência e plano de contenção.
- `#naoconformidadeatribuir` — Atribui responsável pela tratativa.
- `#naoconformidadeprioridade` — Define criticidade da ocorrência.
- `#naoconformidadeconter` — Registra contenção imediata.
- `#naoconformidadecausa` — Registra análise de causa raiz.
- `#naoconformidadecorrecao` — Registra ação corretiva.
- `#naoconformidadeprevencao` — Registra ação preventiva.
- `#naoconformidadeverificar` — Marca eficácia verificada.
- `#naoconformidadeencerrar` — Encerra não conformidade tratada.
- `#naoconformidadereabrir` — Reabre ocorrência após recorrência.
- `#auditoriaqualidadeadd` — Planeja auditoria interna ou de fornecedor.
- `#auditoriasqualidade` — Lista auditorias por estado.
- `#auditoriaqualidadever` — Consulta escopo e evidências da auditoria.
- `#auditoriaqualidadeagendar` — Define data de auditoria: ID AAAA-MM-DD.
- `#auditoriaqualidadeatribuir` — Atribui auditor responsável.
- `#auditoriaqualidadeaprovar` — Aprova relatório de auditoria.
- `#auditoriaqualidadereprovar` — Reprova relatório para revisão.
- `#auditoriaqualidadeencerrar` — Encerra auditoria concluída.
- `#checklistqualidadeadd` — Cria checklist de inspeção ou processo.
- `#checklistsqualidade` — Lista checklists disponíveis.
- `#checklistqualidadever` — Consulta itens e execução do checklist.
- `#checklistitemadd` — Adiciona item ao checklist como registro vinculado.
- `#checklistitemmarcar` — Registra execução/resultado de item.
- `#checklistconcluir` — Conclui checklist executado.
- `#inspecaoqualidadeadd` — Registra inspeção de recebimento/processo/final.
- `#inspecoesqualidade` — Lista inspeções de qualidade.
- `#inspecaoqualidadever` — Consulta amostragem e critérios da inspeção.
- `#inspecaoqualidadeaprovar` — Aprova lote ou processo inspecionado.
- `#inspecaoqualidadereprovar` — Reprova lote ou processo inspecionado.
- `#fornecedorqualificar` — Registra avaliação de fornecedor.
- `#fornecedoresqualidade` — Lista avaliações de fornecedores.
- `#fornecedorqualidadever` — Consulta avaliação e evidências.
- `#documentoqualidadeadd` — Registra procedimento ou documento controlado.
- `#documentosqualidade` — Lista documentos controlados.
- `#documentoqualidaderevisar` — Registra revisão documental.
- `#documentoqualidadeaprovar` — Aprova revisão documental.
- `#documentoqualidadearquivar` — Arquiva versão substituída.
- `#reclamacaoqualidadeadd` — Registra reclamação de cliente/usuário.
- `#reclamacoesqualidade` — Lista reclamações recebidas.
- `#reclamacaoqualidadever` — Consulta reclamação e tratativa.
- `#reclamacaoqualidaderesponder` — Registra resposta e plano de ação.
- `#reclamacaoqualidadeencerrar` — Encerra reclamação após validação.
- `#indicadoresqualidade` — Resume ocorrências, auditorias e inspeções.
- `#qualidaderelatorio` — Gera relatório consolidado de qualidade.
- `#qualidadeexportar` — Exporta não conformidades em CSV.
- `#calibracaoadd` — Registra calibração de instrumento de medição.
- `#calibracoes` — Lista calibrações e validade.
- `#calibracaover` — Consulta certificado, data e validade da calibração.


## Comércio (v7.9.0)

- `#lojaofertaadd` — Cria oferta comercial com vigência e regras.
- `#lojaofertas` — Lista ofertas por estado.
- `#lojaofertaver` — Consulta regras e vigência da oferta.
- `#lojaofertapublicar` — Publica oferta aprovada.
- `#lojaofertapausar` — Pausa oferta temporariamente.
- `#lojacategoriaadd` — Cadastra categoria de catálogo.
- `#lojacategorias` — Lista categorias de catálogo.
- `#lojaprodutoadd` — Cadastra produto comercial com SKU e descrição.
- `#lojaprodutos` — Lista produtos do catálogo online.
- `#lojaprodutover` — Consulta detalhes e estado do produto.
- `#lojaprodutoeditar` — Edita campo permitido do produto.
- `#lojaprodutopublicar` — Publica produto no catálogo.
- `#lojaprodutodesativar` — Desativa produto indisponível.
- `#lojavariacaoadd` — Registra variação de tamanho, cor ou modelo.
- `#lojavariacoes` — Lista variações de um catálogo.
- `#lojaprecocotar` — Registra cotação de preço para um produto.
- `#carrinhoabrir` — Abre carrinho de compra com identificação do cliente.
- `#carrinhos` — Lista carrinhos ativos e abandonados.
- `#carrinhover` — Consulta carrinho e seus dados.
- `#carrinhoitemadd` — Adiciona item ao carrinho como registro vinculado.
- `#carrinhoitemremover` — Registra remoção/cancelamento de item do carrinho.
- `#carrinhofechar` — Fecha carrinho para checkout.
- `#carrinhoconverter` — Registra conversão do carrinho em pedido.
- `#pedidoonlineadd` — Cria pedido online com itens e endereço de entrega.
- `#pedidosonline` — Lista pedidos online por estado.
- `#pedidoonlinever` — Consulta pedido, itens e status.
- `#pedidoonlineconfirmar` — Confirma pedido após validação comercial.
- `#pedidoonlinecancelar` — Cancela pedido antes da expedição.
- `#pedidoonlineenviar` — Registra expedição e início do transporte.
- `#pedidoonlineentregar` — Marca pedido como entregue.
- `#pedidoonlinerastrear` — Registra código de rastreio do pedido.
- `#pedidoonlinehistorico` — Consulta histórico de alterações do pedido.
- `#lojadevolucaoadd` — Abre solicitação de devolução com motivo.
- `#lojadevolucoes` — Lista devoluções solicitadas.
- `#lojadevolucaoaprovar` — Aprova solicitação de devolução.
- `#lojadevolucaorecusar` — Recusa solicitação de devolução.
- `#lojareembolsoadd` — Registra solicitação de reembolso vinculada ao pedido.
- `#lojareembolsos` — Lista solicitações de reembolso.
- `#lojareembolsoaprovar` — Aprova reembolso para processamento externo.
- `#lojafreteadd` — Cadastra modalidade de frete e condições.
- `#lojafretes` — Lista modalidades de frete.
- `#lojafretever` — Consulta modalidade e prazo estimado.
- `#lojafreteatribuir` — Atribui modalidade de frete a um pedido.
- `#lojavendaadd` — Registra venda concluída e referência do pedido.
- `#lojavendas` — Lista vendas online por período/estado.
- `#lojavendaver` — Consulta venda e referência comercial.
- `#lojaestoquevincular` — Registra referência do SKU de estoque no produto.
- `#lojaindicadores` — Resume pedidos, vendas, devoluções e reembolsos.
- `#lojarelatorio` — Gera relatório comercial do canal online.
- `#lojaexportar` — Exporta pedidos online em CSV.


## Agricultura (v7.9.0)

- `#talhaoadd` — Cadastra talhão com área, cultura e localização.
- `#talhoes` — Lista talhões por cultura e estado.
- `#talhaover` — Consulta dados e histórico do talhão.
- `#talhaoeditar` — Edita dados operacionais do talhão.
- `#safraadd` — Abre safra com cultura e período.
- `#safras` — Lista safras cadastradas.
- `#safraover` — Consulta safra e indicadores.
- `#safraencerrar` — Encerra safra após colheita.
- `#plantioadd` — Registra operação de plantio por talhão.
- `#plantios` — Lista operações de plantio.
- `#plantiover` — Consulta registro de plantio.
- `#plantioiniciar` — Inicia operação de plantio.
- `#plantioencerrar` — Conclui operação de plantio.
- `#irrigacaoadd` — Registra ciclo de irrigação e volume aplicado.
- `#irrigacoes` — Lista ciclos de irrigação.
- `#irrigacaover` — Consulta volume e área irrigada.
- `#irrigacaopausar` — Pausa ciclo de irrigação.
- `#irrigacaoretomar` — Retoma ciclo de irrigação.
- `#soloamostraadd` — Registra coleta de amostra de solo.
- `#soloamostraver` — Consulta análise e referência da amostra.
- `#soloanaliseadd` — Registra resultado de análise de solo.
- `#adubacaoadd` — Registra aplicação de fertilizante por talhão.
- `#adubacoes` — Lista aplicações de fertilizantes.
- `#adubacaover` — Consulta insumo, dose e data aplicada.
- `#pragaadd` — Registra ocorrência de praga ou doença.
- `#pragas` — Lista ocorrências fitossanitárias.
- `#pragaver` — Consulta ocorrência e evidências.
- `#pragatratar` — Atribui responsável e registra tratamento.
- `#pragafechar` — Encerra ocorrência após verificação.
- `#colheitaadd` — Planeja colheita por cultura e talhão.
- `#colheitas` — Lista planejamentos e colheitas.
- `#colheitaver` — Consulta produção e qualidade da colheita.
- `#colheitainiciar` — Inicia operação de colheita.
- `#colheitaconcluir` — Conclui colheita e registra quantidade final.
- `#armazenamentoadd` — Registra lote armazenado e localização.
- `#armazenamentos` — Lista lotes armazenados.
- `#armazenamentover` — Consulta lote, quantidade e condição.
- `#equipamentoagroadd` — Cadastra máquina ou implemento agrícola.
- `#equipamentosagro` — Lista equipamentos agrícolas.
- `#equipamentoagroman` — Abre manutenção de equipamento agrícola.
- `#equipamentoagrofechar` — Conclui manutenção do equipamento.
- `#custoagroadd` — Registra custo por safra ou talhão.
- `#custosagro` — Lista custos agrícolas.
- `#custosagrorelatorio` — Resume custos por safra e talhão.
- `#agroexportar` — Exporta operações de plantio e colheita em CSV.
- `#agrodashboard` — Painel de safras, irrigação, pragas e colheita.
- `#agroinsumoadd` — Registra insumo agrícola e lote de origem.
- `#agroinsumos` — Lista insumos agrícolas cadastrados.
- `#agroinsumover` — Consulta insumo, validade e estoque de referência.
- `#agroinsumoaplicar` — Registra aplicação de insumo em talhão.


## Imobiliário (v7.9.0)

- `#imoveladd` — Cadastra imóvel com endereço e características.
- `#imoveis` — Lista imóveis por estado e finalidade.
- `#imovelver` — Consulta dados operacionais do imóvel.
- `#imoveleditar` — Edita dados permitidos do imóvel.
- `#imovelativar` — Ativa imóvel disponível para negociação.
- `#imoveldesativar` — Desativa imóvel fora de oferta.
- `#unidadeadd` — Cadastra unidade vinculada a um imóvel.
- `#unidades` — Lista unidades e ocupação.
- `#unidadever` — Consulta unidade, área e estado.
- `#unidadeeditar` — Edita dados da unidade.
- `#proprietarioadd` — Registra proprietário e referência de contato.
- `#proprietarios` — Lista proprietários cadastrados.
- `#inquilinoadd` — Registra inquilino/locatário por referência.
- `#inquilinos` — Lista inquilinos cadastrados.
- `#locacaoadd` — Cria proposta de locação com período e valor acordado.
- `#locacoes` — Lista contratos de locação por estado.
- `#locacaover` — Consulta locação, unidade e prazo.
- `#locacaoaprovar` — Aprova proposta de locação.
- `#locacaoencerrar` — Encerra locação e registra entrega da unidade.
- `#locacaoprorrogar` — Registra prorrogação da locação.
- `#vistoriaadd` — Abre vistoria de entrada, saída ou rotina.
- `#vistorias` — Lista vistorias realizadas e pendentes.
- `#vistoriaver` — Consulta checklist e observações da vistoria.
- `#vistoriaaprovar` — Aprova vistoria após conferência.
- `#vistoriareprovar` — Reprova vistoria e solicita correções.
- `#visitaadd` — Registra solicitação de visita ao imóvel.
- `#visitas` — Lista visitas agendadas.
- `#visitaagendar` — Define data da visita: ID AAAA-MM-DD.
- `#visitarealizar` — Marca visita como realizada.
- `#manutencaoimoveladd` — Abre chamado de manutenção de imóvel.
- `#manutencoesimovel` — Lista manutenções imobiliárias.
- `#manutencaoimovelatribuir` — Atribui prestador responsável.
- `#manutencaoimovelfechar` — Conclui manutenção do imóvel.
- `#cobrancaadd` — Registra cobrança de aluguel ou encargo.
- `#cobrancas` — Lista cobranças por estado.
- `#cobrancaver` — Consulta cobrança e vencimento.
- `#cobrancaatribuir` — Atribui responsável pela cobrança.
- `#cobrancapagar` — Registra pagamento confirmado externamente.
- `#cobrancacancelar` — Cancela cobrança não liquidada.
- `#imovelcontratoadd` — Registra contrato imobiliário por referência documental.
- `#imovelcontratos` — Lista contratos imobiliários.
- `#imovelcontratover` — Consulta metadados e vigência contratual.
- `#imovelcontratoaprovar` — Aprova contrato para assinatura externa.
- `#imovelcontratoarquivar` — Arquiva contrato encerrado.
- `#imovelocupacao` — Resume ocupação e unidades disponíveis.
- `#imovelrelatorio` — Relatório de imóveis, locações e manutenção.
- `#imovelexportar` — Exporta imóveis e unidades em CSV.
- `#imovelagenda` — Lista visitas e vistorias por data.
- `#imovelavaliacaoadd` — Registra avaliação de imóvel por referência.
- `#imovelavaliacoes` — Lista avaliações imobiliárias.


## Sustentabilidade (v7.9.0)

- `#energiaregistro` — Registra consumo de energia por unidade e período.
- `#energiaregistros` — Lista registros de consumo energético.
- `#energiaver` — Consulta leitura de energia e referência.
- `#energiaeditar` — Corrige registro de consumo autorizado.
- `#energiarelatorio` — Resume consumo energético por período.
- `#aguaregistro` — Registra consumo de água por unidade e período.
- `#aguaregistros` — Lista registros de consumo de água.
- `#aguaver` — Consulta leitura de água e referência.
- `#aguaeditar` — Corrige registro de consumo de água autorizado.
- `#aguarelatorio` — Resume consumo de água por período.
- `#residuoadd` — Registra lote de resíduo por tipo e quantidade.
- `#residuos` — Lista lotes de resíduos gerados.
- `#residuover` — Consulta origem e destinação do resíduo.
- `#residuodestinar` — Registra destinação e comprovante do resíduo.
- `#residuorejeitar` — Marca destinação como rejeitada para correção.
- `#emissaoadd` — Registra fonte e estimativa de emissão.
- `#emissoes` — Lista inventário de emissões.
- `#emissaover` — Consulta emissão, escopo e período.
- `#emissaoeditar` — Atualiza estimativa e fator de emissão.
- `#emissaovalidar` — Valida registro de emissão documentado.
- `#carbonometaadd` — Define meta de redução de carbono.
- `#carbonometas` — Lista metas de carbono.
- `#carbonometaver` — Consulta meta e progresso.
- `#carbonometaatualizar` — Atualiza progresso da meta.
- `#carbonometaconcluir` — Conclui meta de redução atingida.
- `#iniciativaesgadd` — Registra iniciativa ambiental/social/governança.
- `#iniciativasesg` — Lista iniciativas ESG.
- `#iniciativaesgver` — Consulta iniciativa e indicadores.
- `#iniciativaesgatribuir` — Atribui responsável pela iniciativa.
- `#iniciativaesgaprovar` — Aprova iniciativa para execução.
- `#iniciativaesgencerrar` — Encerra iniciativa concluída.
- `#fornecedoresponsaveladd` — Registra avaliação socioambiental de fornecedor.
- `#fornecedoresresponsaveis` — Lista avaliações de fornecedores.
- `#fornecedorresponsavelver` — Consulta avaliação de fornecedor.
- `#fornecedorresponsavelaprovar` — Aprova fornecedor em avaliação ESG.
- `#incidenteambientaladd` — Registra incidente ambiental com impacto observado.
- `#incidentesambientais` — Lista incidentes ambientais.
- `#incidenteambientalver` — Consulta ocorrência e evidências.
- `#incidenteambientaltratar` — Atribui responsável e inicia tratamento.
- `#incidenteambientalencerrar` — Encerra incidente após verificação.
- `#auditoriaesgadd` — Planeja auditoria de indicadores ESG.
- `#auditoriasesg` — Lista auditorias ESG.
- `#auditoriaesgver` — Consulta escopo e achados da auditoria.
- `#auditoriaesgaprovar` — Aprova relatório de auditoria ESG.
- `#licencaambientaladd` — Registra licença ambiental e validade.
- `#licencasambientais` — Lista licenças ambientais.
- `#licencaambientalver` — Consulta licença e prazo de renovação.
- `#licencaambientalrenovar` — Registra renovação documental da licença.
- `#sustentabilidadeindicadores` — Painel de água, energia, resíduos e emissões.
- `#sustentabilidadeexportar` — Exporta registros ambientais em CSV.


## Restaurantes (v8.0.0)

- `#restaurantecardapioadd` — Cria cardápio com vigência e seção.
- `#restaurantecardapios` — Lista cardápios cadastrados.
- `#pratoadd` — Cadastra prato com ingredientes e descrição.
- `#pratos` — Lista pratos disponíveis.
- `#pratover` — Consulta composição e estado do prato.
- `#pratoeditar` — Edita dados permitidos do prato.
- `#pratopublicar` — Publica prato no cardápio.
- `#pratodesativar` — Desativa prato indisponível.
- `#mesaadd` — Cadastra mesa e capacidade.
- `#mesas` — Lista mesas e ocupação registrada.
- `#mesaver` — Consulta mesa e capacidade.
- `#mesapausar` — Bloqueia mesa temporariamente.
- `#reservamesaadd` — Registra reserva com data, horário e pessoas.
- `#reservasmesa` — Lista reservas por estado.
- `#reservamesaver` — Consulta reserva e observações.
- `#reservamesaconfirmar` — Confirma reserva de mesa.
- `#reservamesacancelar` — Cancela reserva de mesa.
- `#checkinmesa` — Registra chegada e ocupação da mesa.
- `#checkoutmesa` — Registra liberação da mesa.
- `#pedidoadd` — Abre pedido de salão com itens e mesa.
- `#pedidos` — Lista pedidos do restaurante.
- `#pedidover` — Consulta itens e estado do pedido.
- `#pedidoprioridade` — Define prioridade de preparo.
- `#pedidoaceitar` — Aceita pedido para produção.
- `#pedidoempreparo` — Inicia preparo do pedido.
- `#pedidopronto` — Marca pedido pronto para servir.
- `#pedidoretirar` — Fecha pedido após retirada pelo cliente.
- `#pedidocancelar` — Cancela pedido não concluído.
- `#entregarestauranteadd` — Registra pedido de delivery do restaurante.
- `#entregasrestaurante` — Lista entregas de delivery.
- `#entregarestauranteatribuir` — Atribui entregador ao pedido.
- `#entregarestauranteconcluir` — Marca delivery como concluído.
- `#cozinhaestacaoadd` — Cadastra estação de cozinha e especialidade.
- `#cozinhaestacoes` — Lista estações de cozinha.
- `#cozinhaestacaover` — Consulta estação e capacidade.
- `#cozinhaestacaoatribuir` — Atribui responsável à estação.
- `#ingredienteadd` — Registra ingrediente e unidade de medida.
- `#ingredientes` — Lista ingredientes cadastrados.
- `#ingredientever` — Consulta ingrediente e referência de estoque.
- `#receitaadd` — Registra receita, rendimento e modo de preparo.
- `#receitasrestaurante` — Lista receitas operacionais.
- `#receitaver` — Consulta receita e ingredientes.
- `#avaliacaorestauranteadd` — Registra avaliação de atendimento ou refeição.
- `#avaliacoesrestaurante` — Lista avaliações recebidas.
- `#avaliacaoresponder` — Registra resposta à avaliação.
- `#turnoadd` — Registra turno de equipe e horário.
- `#turnos` — Lista turnos de operação.
- `#turnover` — Consulta escala e responsáveis do turno.
- `#restauranteindicadores` — Resume pedidos, reservas, entregas e avaliações.
- `#restauranteexportar` — Exporta pedidos do restaurante em CSV.


## Turismo (v8.0.0)

- `#turismopacoteadd` — Cadastra pacote turístico com duração e inclusões.
- `#turismopacotes` — Lista pacotes turísticos.
- `#turismopacotever` — Consulta roteiro, inclusões e condições.
- `#turismopacoteeditar` — Edita dados permitidos do pacote.
- `#turismopacotepublicar` — Publica pacote para comercialização.
- `#turismopacotepausar` — Pausa pacote indisponível.
- `#roteiroturismoadd` — Cria roteiro com etapas e pontos de visita.
- `#roteirosturismo` — Lista roteiros turísticos.
- `#roteiroturismover` — Consulta etapas e duração do roteiro.
- `#roteiroturismoeditar` — Edita dados do roteiro.
- `#roteiroturismovincular` — Vincula roteiro a pacote turístico.
- `#viagemadd` — Cria operação de viagem com destino e período.
- `#viagens` — Lista viagens por estado.
- `#viagemver` — Consulta dados da viagem e passageiros.
- `#viagematribuir` — Atribui coordenador da viagem.
- `#viagemprioridade` — Define prioridade operacional da viagem.
- `#viageminiciar` — Inicia operação de viagem.
- `#viagemconcluir` — Conclui operação de viagem.
- `#viagemcancelar` — Cancela operação de viagem.
- `#viagemhistorico` — Consulta histórico da viagem.
- `#viagemagenda` — Lista viagens programadas.
- `#hospedagemadd` — Registra reserva de hospedagem e período.
- `#hospedagens` — Lista reservas de hospedagem.
- `#hospedagemver` — Consulta hospedagem e condições.
- `#hospedagemconfirmar` — Confirma hospedagem registrada.
- `#hospedagemcancelar` — Cancela hospedagem conforme política.
- `#guiaadd` — Cadastra guia turístico e idiomas.
- `#guias` — Lista guias cadastrados.
- `#guiaver` — Consulta perfil operacional do guia.
- `#guiaatribuir` — Atribui guia a viagem ou excursão.
- `#transferadd` — Registra transfer com origem e destino.
- `#transfers` — Lista transfers programados.
- `#transferver` — Consulta transfer e passageiros.
- `#transferagendar` — Define data do transfer: ID AAAA-MM-DD.
- `#transferatribuir` — Atribui motorista/operador do transfer.
- `#transferconcluir` — Conclui transfer realizado.
- `#excursaoadd` — Cria excursão com capacidade e percurso.
- `#excursoes` — Lista excursões disponíveis.
- `#excursaover` — Consulta detalhes da excursão.
- `#excursaopublicar` — Publica excursão para reservas.
- `#excursaocancelar` — Cancela excursão não realizada.
- `#viajanteadd` — Registra viajante por nome e referência de contato.
- `#viajantes` — Lista viajantes cadastrados.
- `#viajantever` — Consulta ficha operacional do viajante.
- `#voucheradd` — Emite registro de voucher e referência de reserva.
- `#vouchers` — Lista vouchers emitidos.
- `#voucherver` — Consulta voucher e validade.
- `#vouchervalidacao` — Valida voucher por ID.
- `#turismorelatorio` — Resume viagens, hospedagens, transfers e excursões.
- `#turismoexportar` — Exporta reservas de turismo em CSV.


## Oficina (v8.0.0)

- `#veiculooficinaadd` — Cadastra veículo atendido pela oficina.
- `#veiculosoficina` — Lista veículos atendidos.
- `#veiculooficinaver` — Consulta veículo e histórico de serviço.
- `#veiculooficinaeditar` — Edita dados operacionais do veículo.
- `#clienteoficinaadd` — Registra cliente da oficina por referência.
- `#clientesoficina` — Lista clientes da oficina.
- `#ordemservicoadd` — Abre ordem de serviço com queixa e veículo.
- `#ordensservico` — Lista ordens de serviço.
- `#ordemservicover` — Consulta ordem, diagnóstico e etapas.
- `#ordemservicoatribuir` — Atribui mecânico responsável.
- `#ordemservicoprioridade` — Define prioridade da ordem de serviço.
- `#ordemservicoiniciar` — Inicia execução do serviço.
- `#ordemservicopausar` — Pausa serviço por dependência de peça.
- `#ordemservicoretomar` — Retoma ordem de serviço.
- `#ordemservicofechar` — Conclui ordem após conferência.
- `#ordemservicocancelar` — Cancela ordem não executada.
- `#diagnosticoadd` — Registra diagnóstico técnico do veículo.
- `#diagnosticos` — Lista diagnósticos registrados.
- `#diagnosticover` — Consulta diagnóstico e evidências.
- `#orcamentooficinaadd` — Cria orçamento de peças e mão de obra.
- `#orcamentosoficina` — Lista orçamentos emitidos.
- `#orcamentooficinaver` — Consulta orçamento e validade.
- `#orcamentooficinaaprovar` — Registra aprovação do orçamento.
- `#orcamentooficinarecusar` — Registra recusa do orçamento.
- `#pecaoficinaadd` — Cadastra peça utilizada pela oficina.
- `#pecasoficina` — Lista peças cadastradas.
- `#pecaoficinaver` — Consulta peça e referência de estoque.
- `#pecaoficinavincular` — Vincula peça à ordem de serviço.
- `#servicooficinaadd` — Cadastra serviço e tempo padrão.
- `#servicosoficina` — Lista serviços disponíveis.
- `#servicooficinaver` — Consulta serviço e descrição.
- `#servicooficinapublicar` — Publica serviço no catálogo da oficina.
- `#revisaooficinaadd` — Agenda revisão periódica de veículo.
- `#revisoesoficina` — Lista revisões agendadas.
- `#revisaooficinaver` — Consulta revisão e itens previstos.
- `#revisaooficinaagendar` — Define data da revisão: ID AAAA-MM-DD.
- `#revisaooficinaconcluir` — Conclui revisão executada.
- `#inspecaooficinaadd` — Registra inspeção de entrega do veículo.
- `#inspecoesoficina` — Lista inspeções de oficina.
- `#inspecaooficinaver` — Consulta checklist de inspeção.
- `#inspecaooficinaaprovar` — Aprova inspeção final.
- `#garantiaoficinaadd` — Registra garantia de serviço ou peça.
- `#garantiasoficina` — Lista garantias registradas.
- `#garantiaoficinaver` — Consulta cobertura e validade da garantia.
- `#garantiaoficinaencerrar` — Encerra garantia vencida ou concluída.
- `#entregaveiculo` — Registra entrega do veículo ao cliente.
- `#oficinaindicadores` — Resume ordens, diagnósticos, orçamentos e revisões.
- `#oficinaexportar` — Exporta ordens de serviço em CSV.
- `#garantiaoficinaaprovar` — Aprova cobertura de garantia após análise.
- `#garantiaoficinaexpirar` — Marca garantia expirada.


## Construção (v8.0.0)

- `#obraadd` — Cadastra obra com endereço, escopo e prazo.
- `#obras` — Lista obras e estado de execução.
- `#obraver` — Consulta escopo, prazo e responsáveis da obra.
- `#obraeditar` — Edita dados permitidos da obra.
- `#obraatribuir` — Atribui gerente responsável pela obra.
- `#obrainiciar` — Inicia execução da obra.
- `#obrapausar` — Pausa obra por bloqueio ou clima.
- `#obraretomar` — Retoma obra pausada.
- `#obraencerrar` — Conclui obra após entrega formal.
- `#obraprioridade` — Define prioridade operacional da obra.
- `#etapaobraadd` — Cria etapa do cronograma da obra.
- `#etapasobra` — Lista etapas do cronograma.
- `#etapaobraver` — Consulta etapa e critérios de conclusão.
- `#etapaobraatribuir` — Atribui responsável por etapa.
- `#etapaobraconcluir` — Conclui etapa do cronograma.
- `#frenteobraadd` — Registra frente de trabalho e localização.
- `#frentesobra` — Lista frentes de trabalho.
- `#frenteobraver` — Consulta equipe e escopo da frente.
- `#equipeobraadd` — Registra equipe de execução da obra.
- `#equipesobra` — Lista equipes alocadas.
- `#equipeobraatribuir` — Atribui responsável à equipe.
- `#materialobraadd` — Registra material necessário à obra.
- `#materiaisobra` — Lista materiais planejados.
- `#materialobraver` — Consulta material e quantidade prevista.
- `#materialobrareceber` — Registra recebimento de material.
- `#equipamentoobraadd` — Registra equipamento alocado à obra.
- `#equipamentosobra` — Lista equipamentos da obra.
- `#equipamentoobraver` — Consulta equipamento e disponibilidade.
- `#inspecaoobraadd` — Abre inspeção técnica da obra.
- `#inspecoesobra` — Lista inspeções da obra.
- `#inspecaoobraver` — Consulta critérios e evidências da inspeção.
- `#inspecaoobraaprovar` — Aprova inspeção após conferência.
- `#inspecaoobrareprovar` — Reprova inspeção e exige correção.
- `#segurancaobraadd` — Registra ocorrência de segurança no canteiro.
- `#segurancaobras` — Lista ocorrências de segurança.
- `#segurancaobraver` — Consulta ocorrência e medidas preventivas.
- `#segurancaobraresolver` — Marca ocorrência de segurança tratada.
- `#medicaoobraadd` — Registra medição de avanço físico da obra.
- `#medicoesobra` — Lista medições de avanço.
- `#medicaoobraver` — Consulta medição e evidência.
- `#medicaoobraaprovar` — Aprova medição registrada.
- `#custobraadd` — Registra custo ou despesa da obra.
- `#custosobra` — Lista custos registrados.
- `#custosobrarelatorio` — Resume custo planejado e registrado.
- `#naoconformidadeobraadd` — Registra não conformidade de execução.
- `#naoconformidadesobra` — Lista não conformidades da obra.
- `#naoconformidadeobraver` — Consulta ocorrência e plano de correção.
- `#naoconformidadeobrafechar` — Encerra não conformidade após validação.
- `#obrarelatorio` — Gera relatório de cronograma, custo e inspeções.
- `#obraexportar` — Exporta obras e etapas em CSV.


## Hotelaria (v8.1.0)

- `#hoteladd` — Cadastra hotel e dados operacionais.
- `#hotels` — Lista hotéis cadastrados.
- `#hotelver` — Consulta dados e estado do hotel.
- `#hoteleditar` — Edita dados permitidos do hotel.
- `#quartoadd` — Cadastra quarto com capacidade e categoria.
- `#quartos` — Lista quartos e estados de ocupação.
- `#quartover` — Consulta quarto e características.
- `#quartoeditar` — Edita características do quarto.
- `#quartobloquear` — Bloqueia quarto para manutenção ou indisponibilidade.
- `#reservaadd` — Registra reserva de hospedagem e período.
- `#reservas` — Lista reservas por estado.
- `#reservaver` — Consulta reserva e condições.
- `#reservaconfirmar` — Confirma reserva de hospedagem.
- `#reservahotelcancelar` — Cancela reserva conforme política.
- `#hospedeadd` — Registra hóspede por nome e referência de contato.
- `#hospedes` — Lista hóspedes cadastrados.
- `#hospedever` — Consulta dados operacionais do hóspede.
- `#hospedeeditar` — Edita dados permitidos do hóspede.
- `#checkinhotel` — Registra check-in e entrega de quarto.
- `#checkouthotel` — Registra check-out e liberação do quarto.
- `#governancaadd` — Abre tarefa de arrumação e limpeza.
- `#governanca` — Lista tarefas de governança.
- `#governancaver` — Consulta tarefa e quarto relacionado.
- `#governancaatribuir` — Atribui tarefa à equipe de governança.
- `#governancaconcluir` — Conclui arrumação ou limpeza.
- `#manutencaoquartoadd` — Abre chamado de manutenção do quarto.
- `#manutencoesquarto` — Lista manutenções de quartos.
- `#manutencaoquartoatribuir` — Atribui técnico à manutenção.
- `#manutencaoquartofechar` — Conclui manutenção e libera quarto.
- `#servicoquartoadd` — Registra solicitação de serviço de quarto.
- `#servicosquarto` — Lista solicitações de serviço.
- `#servicoquartover` — Consulta solicitação e estado.
- `#servicoquartoatribuir` — Atribui solicitação à equipe.
- `#servicoquartoconcluir` — Conclui serviço solicitado.
- `#minibaradd` — Cadastra item de minibar e unidade.
- `#minibaritens` — Lista itens de minibar.
- `#minibarconsumir` — Registra consumo de item do minibar.
- `#minibarinventario` — Consulta registros de minibar.
- `#tarifahoteladd` — Registra tarifa por categoria e período.
- `#tarifashotel` — Lista tarifas cadastradas.
- `#tarifahoteleditar` — Atualiza valor ou vigência de tarifa.
- `#avaliacaohoteladd` — Registra avaliação de hospedagem.
- `#avaliacoeshotel` — Lista avaliações recebidas.
- `#avaliacaohotelresponder` — Registra resposta à avaliação.
- `#eventohoteladd` — Registra evento ou reunião hospedada.
- `#eventoshotel` — Lista eventos realizados no hotel.
- `#eventohotelver` — Consulta evento, sala e período.
- `#hotelocupacao` — Resume ocupação e disponibilidade dos quartos.
- `#hotelrelatorio` — Gera relatório de reservas, serviços e governança.
- `#hotelexportar` — Exporta reservas em CSV.


## Transportes (v8.1.0)

- `#veiculotransporteadd` — Cadastra veículo da operação de transporte.
- `#veiculostransporte` — Lista veículos e disponibilidade.
- `#veiculotransportever` — Consulta veículo e dados operacionais.
- `#veiculotransporteeditar` — Edita dados permitidos do veículo.
- `#motoristatransporteadd` — Cadastra motorista e referência de contato.
- `#motoristastransporte` — Lista motoristas cadastrados.
- `#motoristatransportever` — Consulta cadastro do motorista.
- `#motoristatransporteativar` — Ativa motorista disponível.
- `#rotatransporteadd` — Cria rota com origem, destino e paradas.
- `#rotastransporte` — Lista rotas cadastradas.
- `#rotatransportever` — Consulta rota e sequência de paradas.
- `#rotatransporteeditar` — Edita dados da rota.
- `#rotatransporteatribuir` — Atribui veículo e responsável por rota.
- `#rotatransportepublicar` — Publica rota para operação.
- `#viagemtransporteadd` — Abre viagem com data, rota e capacidade.
- `#viagenstransporte` — Lista viagens por estado.
- `#viagemtransportever` — Consulta viagem e escala.
- `#viagemtransporteiniciar` — Inicia viagem programada.
- `#viagemtransporteconcluir` — Conclui viagem realizada.
- `#viagemtransportecancelar` — Cancela viagem não iniciada.
- `#passageirotransporteadd` — Registra passageiro em viagem.
- `#passageirostransporte` — Lista passageiros registrados.
- `#passageirotransportever` — Consulta passageiro e assento.
- `#passageirotransporteconfirmar` — Confirma embarque reservado.
- `#passageirotransportecancelar` — Cancela reserva de passageiro.
- `#cargotransporteadd` — Registra carga com origem e destino.
- `#cargastransporte` — Lista cargas transportadas.
- `#cargotransportever` — Consulta carga e documentação de referência.
- `#cargotransporteatribuir` — Atribui carga a viagem e veículo.
- `#cargotransportefinalizar` — Registra entrega da carga.
- `#manifestotransporteadd` — Cria manifesto de passageiros ou carga.
- `#manifestostransporte` — Lista manifestos emitidos.
- `#manifestotransportever` — Consulta manifesto e itens vinculados.
- `#manifestotransportevalidar` — Valida manifesto antes da partida.
- `#combustiveltransporteadd` — Registra abastecimento e hodômetro.
- `#combustiveistransporte` — Lista abastecimentos registrados.
- `#combustiveltransportever` — Consulta abastecimento e veículo.
- `#manutencaotransporteadd` — Abre manutenção de veículo da frota.
- `#manutencoestransporte` — Lista manutenções de frota.
- `#manutencaotransportefechar` — Conclui manutenção e libera veículo.
- `#incidentetransporteadd` — Registra incidente operacional de transporte.
- `#incidentestransporte` — Lista incidentes de transporte.
- `#incidentetransportever` — Consulta incidente e evidências.
- `#incidentetransportetratar` — Atribui responsável pela tratativa.
- `#incidentetransportefechar` — Encerra incidente tratado.
- `#custotransporteadd` — Registra custo operacional de uma viagem.
- `#custostransporte` — Lista custos de transporte.
- `#custotransporterelatorio` — Resume custos por rota e viagem.
- `#transportesindicadores` — Painel de frota, viagens, cargas e incidentes.
- `#transportesexportar` — Exporta viagens e cargas em CSV.


## Energia (v8.1.0)

- `#usinaenergiaadd` — Cadastra unidade geradora e capacidade.
- `#usinasenergia` — Lista unidades geradoras.
- `#usinaenergiaver` — Consulta dados e capacidade da usina.
- `#usinaenergiaeditar` — Edita dados permitidos da unidade geradora.
- `#geradorenergiaadd` — Registra gerador e potência nominal.
- `#geradoresenergia` — Lista geradores cadastrados.
- `#geradorenergiaver` — Consulta gerador e estado operacional.
- `#geradorenergiaativar` — Ativa gerador disponível.
- `#medidorenergiaadd` — Cadastra medidor e unidade consumidora.
- `#medidoresenergia` — Lista medidores cadastrados.
- `#medidorenergiaver` — Consulta medidor e ponto de instalação.
- `#leituraenergiaadd` — Registra leitura de medidor e período.
- `#leiturasenergia` — Lista leituras de energia.
- `#leituraenergiaver` — Consulta leitura e histórico do medidor.
- `#leituraenergiaeditar` — Corrige leitura com justificativa operacional.
- `#consumoenergiaadd` — Registra consumo calculado por período.
- `#consumosenergia` — Lista consumos calculados.
- `#consumoenergiaver` — Consulta consumo e referência do medidor.
- `#consumoenergiarelatorio` — Resume consumo por unidade e período.
- `#interrupcaoenergiaadd` — Registra interrupção ou falha de fornecimento.
- `#interrupcoesenergia` — Lista interrupções registradas.
- `#interrupcaoenergiaver` — Consulta interrupção, área e duração.
- `#interrupcaoenergiaatribuir` — Atribui equipe para restabelecimento.
- `#interrupcaoenergiaresolver` — Registra restabelecimento do fornecimento.
- `#manutencaoenergiaadd` — Abre manutenção em ativo de energia.
- `#manutencoesenergia` — Lista manutenções de energia.
- `#manutencaoenergiaatribuir` — Atribui equipe de manutenção.
- `#manutencaoenergiafechar` — Conclui manutenção do ativo.
- `#painelenergiaadd` — Registra painel solar ou quadro elétrico.
- `#paineisenergia` — Lista painéis e quadros cadastrados.
- `#painelenergiaver` — Consulta painel e localização.
- `#inspecaoenergiaadd` — Abre inspeção de instalação elétrica.
- `#inspecoesenergia` — Lista inspeções elétricas.
- `#inspecaoenergiaver` — Consulta critérios e evidências da inspeção.
- `#inspecaoenergiaaprovar` — Aprova inspeção após verificação.
- `#tarifaenergiaadd` — Registra tarifa e faixa de consumo.
- `#tarifasenergia` — Lista tarifas de energia.
- `#tarifaenergiaver` — Consulta tarifa e período de validade.
- `#tarifaenergiaeditar` — Edita faixa ou valor de tarifa.
- `#eficienciaenergiaadd` — Registra iniciativa de eficiência energética.
- `#eficienciasenergia` — Lista iniciativas de eficiência.
- `#eficienciaenergiaver` — Consulta iniciativa e metas.
- `#eficienciaenergiaatribuir` — Atribui responsável pela iniciativa.
- `#eficienciaenergiaconcluir` — Conclui iniciativa implementada.
- `#energiaindicadores` — Painel de geração, consumo e interrupções.
- `#energiaoperacionalexportar` — Exporta leituras e consumos em CSV.
- `#bateriaenergiaadd` — Registra sistema de armazenamento e capacidade.
- `#bateriasenergia` — Lista sistemas de armazenamento.
- `#bateriaenergiaver` — Consulta capacidade e estado da bateria.
- `#bateriaenergiaatribuir` — Atribui responsável pela manutenção da bateria.


## Comunidade (v8.1.0)

- `#comunidadeadd` — Cadastra comunidade ou núcleo local.
- `#comunidades` — Lista comunidades cadastradas.
- `#comunidadever` — Consulta dados e objetivos da comunidade.
- `#comunidadeeditar` — Edita dados permitidos da comunidade.
- `#membrocomunidadeadd` — Registra membro por nome e referência de contato.
- `#membroscomunidade` — Lista membros ativos e inativos.
- `#membrocomunidadever` — Consulta cadastro operacional do membro.
- `#membrocomunidadeativar` — Ativa membro da comunidade.
- `#membrocomunidadeinativar` — Inativa membro sem apagar histórico.
- `#voluntarioadd` — Registra voluntário e áreas de interesse.
- `#voluntarios` — Lista voluntários cadastrados.
- `#voluntariover` — Consulta disponibilidade e perfil do voluntário.
- `#voluntarioatribuir` — Atribui voluntário a uma atividade.
- `#voluntarioconcluir` — Registra conclusão de participação voluntária.
- `#eventocomunidadeadd` — Cria evento comunitário com data e local.
- `#eventoscomunidade` — Lista eventos comunitários.
- `#eventocomunidadever` — Consulta evento e programação.
- `#eventocomunidadepublicar` — Publica evento para participantes.
- `#eventocomunidadecancelar` — Cancela evento e registra motivo.
- `#doacaoadd` — Registra doação recebida e referência.
- `#doacoes` — Lista doações registradas.
- `#doacaover` — Consulta doação e destinação prevista.
- `#doacaoatribuir` — Atribui responsável pela destinação.
- `#doacaoconcluir` — Registra destinação da doação.
- `#campanhacomunidadeadd` — Cria campanha de mobilização comunitária.
- `#campanhascomunidade` — Lista campanhas em andamento.
- `#campanhacomunidadever` — Consulta metas e período da campanha.
- `#campanhacomunidadepublicar` — Publica campanha para divulgação.
- `#campanhacomunidadeencerrar` — Encerra campanha finalizada.
- `#beneficiarioadd` — Registra beneficiário por código de referência.
- `#beneficiarios` — Lista beneficiários cadastrados.
- `#beneficiariover` — Consulta referência e participação do beneficiário.
- `#beneficiarioatribuir` — Vincula beneficiário a iniciativa.
- `#atividadecomunidadeadd` — Registra atividade ou oficina comunitária.
- `#atividadescomunidade` — Lista atividades comunitárias.
- `#atividadecomunidadever` — Consulta atividade e recursos necessários.
- `#atividadecomunidadeagendar` — Define data da atividade: ID AAAA-MM-DD.
- `#atividadecomunidadeconcluir` — Conclui atividade realizada.
- `#comiteadd` — Registra comitê ou grupo de trabalho.
- `#comites` — Lista comitês cadastrados.
- `#comitever` — Consulta objetivos e membros do comitê.
- `#comitemembroadd` — Registra membro em comitê.
- `#comitemembros` — Lista membros de comitê.
- `#recursoadd` — Registra recurso compartilhado da comunidade.
- `#recursos` — Lista recursos comunitários.
- `#recursover` — Consulta disponibilidade do recurso.
- `#recursoreservar` — Registra reserva de recurso comunitário.
- `#comunidaderelatorio` — Resume membros, voluntários, eventos e doações.
- `#comunidadeexportar` — Exporta membros e atividades em CSV.
- `#comunidadeindicadores` — Painel de participação, voluntariado e campanhas.
