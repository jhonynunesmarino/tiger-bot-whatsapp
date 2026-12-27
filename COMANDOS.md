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
- `#holeriteprotocolo` — Registra protocolo de entrega de documento salarial sem armazenar valores.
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
