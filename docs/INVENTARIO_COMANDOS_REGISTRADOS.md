# Inventário real de comandos

Total: **481 comandos únicos registrados** em **15 categorias**.

Aliases não entram na contagem. Fonte de verdade: registro carregado. Não existe meta mínima.

| Categoria | Comandos |
|---|---:|
| agendamentos | 51 |
| atendimento | 53 |
| brincadeiras | 29 |
| clans | 55 |
| dados | 12 |
| dono | 4 |
| estoque | 50 |
| geral | 2 |
| grupo | 29 |
| minijogos | 17 |
| perfil | 15 |
| projetos | 50 |
| rpg | 56 |
| trocas | 5 |
| utilidades | 53 |

## agendamentos
- agendar — Cria reserva: #agendar AAAA-MM-DD HH:MM serviço [profissional].
- agenda — Mostra sua agenda de hoje ou a agenda operacional da equipe.
- agendamentos — Lista reservas visíveis por data e estado: #agendamentos [estado].
- agendamentover — Mostra detalhes de uma reserva: #agendamentover <id>.
- agendamentomeus — Lista suas próprias reservas, incluindo encerradas.
- agendamentobuscar — Busca reservas visíveis por ID, serviço ou cliente.
- agendamentododia — Lista agenda de uma data: #agendamentododia AAAA-MM-DD.
- agendamentosemana — Lista reservas dos próximos sete dias.
- agendamentomes — Lista reservas do mês: #agendamentomes AAAA-MM.
- agendamentoconfirmar — Confirma uma reserva pendente (equipe): #agendamentoconfirmar <id>.
- agendamentorecusar — Recusa uma reserva pendente (equipe).
- agendamentocancelar — Cancela sua reserva pendente/confirmada ou a reserva selecionada (equipe).
- agendamentoreagendar — Reagenda: #agendamentoreagendar <id> AAAA-MM-DD HH:MM.
- agendamentofinalizar — Marca uma reserva confirmada como concluída.
- agendamentofaltou — Registra ausência do cliente em uma reserva confirmada.
- agendamentopresenca — Registra comparecimento ou falta: #agendamentopresenca <id> compareceu|faltou.
- agendamentohistorico — Consulta a trilha de auditoria da reserva.
- agendamentotags — Define marcadores de uma reserva: #agendamentotags <id> tag1,tag2.
- agendamentolocal — Altera o local de uma reserva: #agendamentolocal <id> <local>.
- agendamentoobservacao — Atualiza observação da reserva: #agendamentoobservacao <id> <texto>.
- agendamentoprofissionais — Lista profissionais cadastrados.
- agendamentoprofissionaladd — Cadastra profissional (admin): #agendamentoprofissionaladd <nome>.
- agendamentoprofissionalremover — Remove profissional sem apagar reservas históricas.
- agendamentoservicos — Lista serviços e durações cadastrados.
- agendamentoservicoadd — Cadastra serviço: #agendamentoservicoadd <nome> <minutos> [preço].
- agendamentoservicoremover — Remove serviço sem reservas ativas.
- agendamentodisponibilidade — Consulta horários livres: #agendamentodisponibilidade AAAA-MM-DD [profissional].
- agendamentoslots — Lista quantidade e horários livres para uma data.
- agendamentobloquear — Bloqueia horário: #agendamentobloquear AAAA-MM-DD HH:MM <minutos> [motivo].
- agendamentodesbloquear — Remove bloqueio: #agendamentodesbloquear <id>.
- agendamentorecursos — Lista recursos compartilhados da agenda.
- agendamentorecursoatribuir — Atribui recurso a uma reserva: #agendamentorecursoatribuir <id> <recurso>.
- agendamentorecursoadd — Cadastra recurso: #agendamentorecursoadd <nome>.
- agendamentorecursoremover — Remove recurso cadastrado.
- agendamentolistaespera — Lista pessoas aguardando vaga.
- agendamentoesperaadd — Entra na lista de espera: #agendamentoesperaadd AAAA-MM-DD <serviço> [observação].
- agendamentoesperaremover — Remove registro da lista de espera pelo ID.
- agendamentoconfiguracao — Consulta as regras da agenda do grupo.
- agendamentoconfigurar — Configura agenda: ativo, antecedencia, janela, maxdia, duracao ou local.
- agendamentohorarios — Lista horários de funcionamento por dia da semana.
- agendamentohorarioadd — Define horário: #agendamentohorarioadd <dia 0-6> HH:MM HH:MM.
- agendamentohorarioremover — Fecha um dia da semana: #agendamentohorarioremover <dia 0-6>.
- agendamentolembretes — Lista lembretes configurados para suas reservas.
- agendamentolembrete — Define lembrete: #agendamentolembrete <id> <minutos antes>.
- agendamentostatisticas — Mostra volume e estados da agenda.
- agendamentorelatorio — Relatório por período: #agendamentorelatorio [AAAA-MM-DD] [AAAA-MM-DD].
- agendamentoexportar — Exporta reservas visíveis em CSV textual.
- agendamentocategoria — Classifica reserva: #agendamentocategoria <id> <categoria>.
- agendamentocategoriaadd — Cria categoria de agendamento (admin).
- agendamentocategoriaremover — Remove categoria sem reservas ativas.
- agendamentoliberar — Libera profissional atribuído a uma reserva (equipe).

## atendimento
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

## brincadeiras
- verdadeoudesafio — Verdade ou desafio (com botões)
- verdade — Uma pergunta de verdade
- desafio — Um desafio leve e divertido
- eununca — Eu nunca... (quem já fez, conta!)
- provavel — Quem é mais provável de...? (o bot aponta alguém)
- escolha — Você prefere A ou B?
- pergunta — Pergunta aleatória para puxar assunto
- desafiorapido — Desafio relâmpago de palavras
- roleta — Roleta de atividades (ou de opções suas)
- quiz — Quiz de conhecimentos gerais (responda com #resp A)
- resp — Responde ao quiz (A, B, C ou D)
- adivinhequem — Adivinhe quem sou eu (dicas progressivas)
- chute — Chuta a resposta do Adivinhe quem
- dica — Mais uma dica do Adivinhe quem
- desistir — Revela a resposta do Adivinhe quem e encerra a rodada
- brincadeiras — Menu de brincadeiras
- bola — Bola 8 mágica: #bola vou passar?
- ship — Combina duas pessoas: #ship @a @b
- chance — Qual a chance? #chance de chover
- nota — Dá uma nota: #nota meu time
- piada — Conta uma piada
- curiosidade — Uma curiosidade
- elogio — Elogia alguém: #elogio @pessoa
- frase — Frase para animar o dia
- sorte — Sua sorte de hoje
- detetive — Resolva um mistério com pistas
- pista — Mais uma pista do caso do detetive
- acusar — Acusa um suspeito do caso
- historia — História coletiva: cada um escreve um pedaço

## clans
- guildaconvidar — Convida um jogador com personagem para a guilda: #guildaconvidar @pessoa.
- guildaconvites — Lista convites de guilda recebidos e enviados ainda pendentes.
- guildaaceitarconvite — Aceita um convite recebido: #guildaaceitarconvite <id>.
- guildarecusarconvite — Recusa um convite recebido: #guildarecusarconvite <id>.
- guildacancelarconvite — Cancela um convite enviado pela sua guilda: #guildacancelarconvite <id>.
- guildacandidatar — Envia candidatura: #guildacandidatar <guilda> | <mensagem opcional>.
- guildacandidaturas — Lista candidaturas pendentes da sua guilda.
- guildaaprovar — Aprova uma candidatura pendente: #guildaaprovar <id>.
- guildareprovar — Reprova uma candidatura pendente: #guildareprovar <id>.
- guildasuspender — Suspende membro da guilda: #guildasuspender @pessoa <motivo>.
- guildareativar — Reativa membro suspenso: #guildareativar @pessoa.
- guildaexpulsos — Lista os registros recentes de membros expulsos da guilda.
- guildaregras — Mostra as regras internas da guilda.
- guildadefinirregras — Define regras internas: #guildadefinirregras <texto>. Somente líder.
- guildacargos — Lista cargos e mostra o cargo atual de cada membro.
- guildaatribuircargo — Atribui cargo: #guildaatribuircargo @pessoa oficial|recrutador|tesoureiro|moderador|membro.
- guildarevogarcargo — Remove cargo especial e retorna o membro ao cargo padrão.
- guildapermissoes — Mostra permissões padrão e personalizadas dos cargos.
- guildadefinirpermissao — Define permissão: #guildadefinirpermissao <cargo> <permissao> on|off.
- guildahistorico — Consulta auditoria recente da guilda: #guildahistorico [limite].
- guildaextrato — Consulta entradas e saídas do banco: #guildaextrato [limite].
- guildacontribuicoes — Lista contribuições individuais de todos os membros.
- guildameta — Cria meta financeira: #guildameta <valor> <nome da meta>.
- guildametas — Lista metas financeiras abertas e encerradas.
- guildadoarmeta — Contribui para uma meta: #guildadoarmeta <id> <valor>.
- guildaencerrarmeta — Encerra uma meta: #guildaencerrarmeta <id>. Somente líder.
- guildaarmazem — Consulta itens disponíveis no armazém compartilhado da guilda.
- guildadoaritem — Deposita item não equipado: #guildadoaritem <id-do-item> [qtd].
- guildaretiraritem — Retira item do armazém (cargo com permissão): #guildaretiraritem <id-do-item> [qtd].
- guildalogitens — Consulta o histórico recente do armazém: #guildalogitens [limite].
- guildaevento — Agenda evento: #guildaevento <tempo> <título> (até 30 dias).
- guildaeventos — Lista eventos futuros abertos e participantes confirmados.
- guildaconfirmar — Confirma presença em evento: #guildaconfirmar <id>.
- guildaencerrar — Encerra evento da guilda: #guildaencerrar <id>.
- guildatarefa — Cria tarefa cooperativa: #guildatarefa <descrição>.
- guildatarefas — Lista tarefas abertas e aguardando aprovação.
- guildaconcluir — Envia tarefa concluída para revisão: #guildaconcluir <id>.
- guildaverificar — Aprova tarefa enviada por membro: #guildaverificar <id>.
- guildacancelartarefa — Cancela tarefa em andamento: #guildacancelartarefa <id>.
- guildaanunciar — Publica comunicado para a guilda: #guildaanunciar <texto>.
- guildaavisos — Lista comunicados recentes da guilda.
- guildaatividade — Consulta atividade sua ou de um membro: #guildaatividade [@pessoa].
- guildaranking — Ranking interno por pontos, contribuições e tarefas aprovadas.
- guildaperfil — Mostra perfil, descrição, nível coletivo e alianças: #guildaperfil [nome].
- guildaeditar — Edita descrição pública da guilda: #guildaeditar <texto>. Somente líder.
- guildaalianca — Propõe aliança: #guildaalianca <nome da guilda>. Somente líder.
- guildaaliancas — Lista alianças ativas e propostas recebidas.
- guildaaceitaralianca — Aceita proposta de aliança: #guildaaceitaralianca <id>.
- guildarecusaralianca — Recusa proposta de aliança: #guildarecusaralianca <id>.
- guildadesfazeralianca — Desfaz aliança ativa: #guildadesfazeralianca <nome da guilda>. Somente líder.
- guildabanco — Consulta o saldo e as maiores contribuições do banco da guilda.
- guildadoar — Deposita moedas pessoais no banco coletivo: #guildadoar <valor>.
- guildasacar — Saca moedas do banco coletivo (somente líder): #guildasacar <valor>.
- guildaexpulsar — Remove um membro da guilda (somente líder): #guildaexpulsar @pessoa.
- guildaliderar — Transfere a liderança para um membro da guilda: #guildaliderar @pessoa.

## dados
- dado — Lança um dado de 6 lados
- d4 — Lança 1d4 (aceita modificador, ex.: +3)
- d6 — Lança 1d6 (aceita modificador, ex.: +3)
- d8 — Lança 1d8 (aceita modificador, ex.: +3)
- d10 — Lança 1d10 (aceita modificador, ex.: +3)
- d12 — Lança 1d12 (aceita modificador, ex.: +3)
- d20 — Lança 1d20 (aceita modificador, ex.: +3)
- d100 — Lança 1d100 (aceita modificador, ex.: +3)
- rolar — Rola dados. Ex.: #rolar 2d6 ou #rolar 1d20+5
- moeda — Cara ou coroa
- sorteio — Sorteia um participante ou uma opção
- dados — Menu e ajuda do sistema de dados

## dono
- darmoedas — Dá moedas: #darmoedas @pessoa <valor>
- daritem — Dá um item: #daritem @pessoa <item> [qtd]
- resetarrpg — Apaga o personagem de alguém: #resetarrpg @pessoa
- backup — Copia os dados (dados/*.json) para dados/backups/<data>

## estoque
- produtoadd — Cadastra produto: #produtoadd SKU nome categoria preço custo saldo [mínimo] [local] [validade].
- produtos — Lista produtos ativos e seus saldos.
- produtover — Mostra produto por SKU ou ID.
- produtobuscar — Busca produtos por SKU, nome, categoria ou fornecedor.
- produtoeditar — Edita produto: #produtoeditar <sku> <campo> <valor>.
- produtoremover — Inativa produto sem saldo, reserva ou pendência.
- produtopreco — Altera preço de venda: #produtopreco <sku> <valor>.
- produtocategoria — Move produto para categoria cadastrada.
- produtocategoriaadd — Cria categoria de produtos (admin).
- produtocategoriaremover — Remove categoria sem produtos ativos.
- estoqueentrada — Registra entrada: #estoqueentrada <sku> <quantidade> [motivo].
- estoquesaida — Registra saída respeitando saldo disponível e reservas.
- estoqueajustar — Define saldo contado manualmente: #estoqueajustar <sku> <saldo> [motivo].
- estoqueposicao — Mostra saldo, reservado, disponível e local por produto.
- estoquemovimentos — Consulta movimentações de um SKU ou do grupo.
- estoqueminimo — Define limite mínimo de reposição: #estoqueminimo <sku> <quantidade>.
- estoquealertas — Lista produtos abaixo do limite de alerta configurado.
- estoquereservar — Reserva saldo: #estoquereservar <sku> <quantidade> [motivo].
- estoqueliberar — Libera reserva de saldo: #estoqueliberar <id>.
- estoquereservas — Lista reservas ativas de estoque.
- estoquetransferir — Transfere todo o saldo disponível: #estoquetransferir <sku> <local> <quantidade>.
- estoqueinventario — Resumo físico do inventário por SKU.
- estoquecontageminiciar — Abre contagem física de estoque (admin).
- estoquecontagemregistrar — Registra contagem: #estoquecontagemregistrar <sku> <quantidade>.
- estoquecontagemfechar — Fecha contagem e aplica diferenças (admin).
- estoquelocalizacoes — Lista locais de armazenamento.
- estoquelocaladd — Cadastra local: #estoquelocaladd <nome>.
- estoquelocalremover — Remove local sem produtos ativos vinculados.
- estoquefornecedores — Lista fornecedores cadastrados.
- estoquefornecedoradd — Cadastra fornecedor: #estoquefornecedoradd <nome>.
- estoquefornecedorremover — Remove fornecedor sem produtos vinculados.
- estoquecompraabrir — Abre pedido: #estoquecompraabrir <fornecedor> <sku> <quantidade>.
- estoquecompras — Lista pedidos de compra e seus estados.
- estoquecomprareceber — Recebe pedido aberto e atualiza saldo automaticamente.
- estoquecompracancelar — Cancela pedido ainda não recebido.
- estoquevalidade — Lista produtos que vencem nos próximos dias: #estoquevalidade [dias].
- estoquepereciveis — Lista produtos com controle de validade.
- estoqueperda — Registra perda/quebra: #estoqueperda <sku> <quantidade> [motivo].
- estoquealertaadd — Define alerta específico: #estoquealertaadd <sku> <limite>.
- estoquealertaremover — Remove alerta específico de um SKU.
- estoquecustos — Lista custos e valor imobilizado (somente admin).
- estoqueprecos — Lista preços de venda cadastrados.
- estoquebuscar — Busca SKU, nome, categoria ou fornecedor.
- estoquerelatorio — Relatório de movimentos: #estoquerelatorio [de] [até].
- estoqueexportar — Exporta posição atual em CSV (admin).
- estoqueconfig — Consulta configuração de estoque.
- estoqueconfigurar — Configura ativo, alerta padrão ou moeda: #estoqueconfigurar <chave> <valor>.
- estoquecategorias — Lista categorias de produtos.
- estoquebalanco — Calcula unidades, custo total e valor de venda do estoque.
- estoquedashboard — Painel: produtos, ruptura, alertas e valores totais.

## geral
- antilink — Sem descrição
- testebotao — Exemplo de mensagem com botões (máx. 3)

## grupo
- aluguel — Aluguel do bot no grupo
- nomegrupo — Altera o nome/assunto do grupo: #nomegrupo <novo nome>.
- descricaogrupo — Consulta ou altera a descrição do grupo: #descricaogrupo <texto>.
- linkgrupo — Gera e mostra o link de convite atual do grupo.
- revogarlink — Revoga o link de convite atual e gera um novo código.
- mensagenstemporarias — Configura mensagens temporárias: off, 24h, 7d ou 90d.
- denunciar — Registra denúncia privada contra participante: #denunciar @pessoa <motivo>.
- denuncias — Envia no privado do administrador a lista de denúncias abertas do grupo.
- resolverdenuncia — Resolve denúncia aberta: #resolverdenuncia <id> [nota interna].
- retirardenuncia — Retira uma denúncia aberta criada por você: #retirardenuncia <id>.
- grupo — Restrições por grupo (só o dono)
- remover — Remove participante mencionado/respondido.
- promover — Promove participante a administrador.
- rebaixar — Rebaixa administrador.
- advertir — Registra advertência; na terceira tenta remover.
- advertencias — Consulta advertências.
- zeraradvertencias — Zera advertências individualmente ou do grupo.
- fechargrupo — Somente admins podem enviar mensagens.
- abrirgrupo — Todos podem enviar mensagens.
- marcar — Menciona no máximo 25 participantes.
- antiflood — Configura limite por usuário: on/off [3-12] [5-60 segundos].
- antipalavrao — Liga ou desliga filtro configurável de palavras.
- palavrao — Adiciona, remove ou lista palavras bloqueadas.
- despedida — Ativa mensagem de saída personalizada.
- regras — Mostra as regras do grupo (admin: #regras definir <texto>)
- boasvindas — Boas-vindas por grupo: liga/desliga, texto personalizado e foto HTTPS opcional
- enquete — Cria enquete: #enquete Pizza ou lanche? | Pizza | Lanche
- aniversario — Aniversários do grupo: #aniversario 25/12
- lembrete — Lembrete: #lembrete 30m tirar o bolo

## minijogos
- ppt — Pedra, papel e tesoura (contra o bot ou duelo com @alguém)
- forca — Forca (1 a 5 jogadores)
- adivinha — Adivinha o número de 1 a 100
- ligue4 — Ligue 4 (contra o bot ou 2 jogadores)
- 21 — 21 / Blackjack contra a mesa
- batalha — Batalha naval (contra o bot ou 2 jogadores)
- velha — Jogo da velha (contra o bot ou 2 jogadores)
- memoria — Jogo da memória (1 a 4 jogadores)
- corrida — Corrida maluca: aposte no corredor (sem moedas)
- maratona — Maratona de quiz: 5 perguntas
- anagrama — Desafio de palavras embaralhadas
- impostor — Jogo do impostor (3 a 10 jogadores)
- pedir — 21: pede mais uma carta
- parar — 21: para de pedir cartas
- jogos — Menu de minijogos
- pptls — Pedra, papel, tesoura, lagarto, Spock
- rankjogos — Ranking dos minijogos (opcional: #rankjogos forca)

## perfil
- solicitaramizade — Envia pedido de amizade a um jogador marcado: #solicitaramizade @pessoa.
- amizades — Mostra sua lista de amigos e pedidos recebidos/enviados.
- aceitaramizade — Aceita um pedido de amizade recebido: #aceitaramizade <id>.
- recusaramizade — Recusa um pedido de amizade recebido: #recusaramizade <id>.
- removeramigo — Remove uma amizade dos dois perfis: #removeramigo @pessoa.
- cartao — Seu cartão de jogador
- estatisticas — Estatísticas detalhadas
- historico — Últimas partidas de minijogos
- titulos — Seus títulos (liberados jogando)
- titulo — Escolhe o título do seu cartão
- rankgeral — Ranking geral de jogadores (jogos + RPG)
- abraco — Interação: abraçar alguém (marque com @)
- tocaaqui — Interação: toca aqui alguém (marque com @)
- aplaudir — Interação: aplaudir alguém (marque com @)
- parabenizar — Interação: parabenizar alguém (marque com @)

## projetos
- projetocriar — Cria um quadro Kanban privado ao grupo: #projetocriar <nome>.
- projetos — Lista projetos ativos dos quais você participa neste grupo.
- projetoinfo — Mostra membros, estado e resumo de um projeto: #projetoinfo <id>.
- projetorenomear — Renomeia um projeto (somente criador): #projetorenomear <id> <novo nome>.
- projetoarquivar — Arquiva um projeto sem apagar seu histórico: #projetoarquivar <id>.
- projetoreabrir — Reabre projeto arquivado: #projetoreabrir <id>.
- projetodeletar — Exclui projeto arquivado somente quando todas as tarefas estão concluídas/canceladas.
- projetomembros — Lista participantes de um projeto: #projetomembros <id>.
- projetoconvidar — Convida participante marcado: #projetoconvidar <projeto> @pessoa.
- projetoremovermembro — Remove participante marcado (criador ou admin): #projetoremovermembro <projeto> @pessoa.
- projetoexportar — Exporta tarefas do projeto em texto CSV: #projetoexportar <id>.
- projetobuscar — Busca projetos pelo nome ou descrição neste grupo: #projetobuscar <termo>.
- tarefacriar — Cria tarefa no backlog: #tarefacriar <projeto> <título>.
- tarefas — Lista tarefas do projeto: #tarefas <projeto> [backlog|todo|doing|review|done|blocked].
- tarefaver — Mostra todos os detalhes de uma tarefa: #tarefaver <projeto> <tarefa>.
- tarefarenomear — Altera o título de uma tarefa: #tarefarenomear <projeto> <tarefa> <título>.
- tarefadescricao — Atualiza a descrição detalhada: #tarefadescricao <projeto> <tarefa> <texto>.
- tarefaatribuir — Atribui tarefa a participante marcado: #tarefaatribuir <projeto> <tarefa> @pessoa.
- tarefadesatribuir — Remove o responsável atual: #tarefadesatribuir <projeto> <tarefa>.
- tarefaconcluir — Conclui tarefa se todas as dependências estiverem concluídas: #tarefaconcluir <projeto> <tarefa>.
- tarefareabrir — Reabre tarefa concluída: #tarefareabrir <projeto> <tarefa>.
- tarefamover — Move tarefa no Kanban: #tarefamover <projeto> <tarefa> <status>.
- tarefaprioridade — Define prioridade baixa, normal, alta ou urgente: #tarefaprioridade <projeto> <tarefa> <prioridade>.
- tarefaprazo — Define prazo AAAA-MM-DD ou DD/MM/AAAA: #tarefaprazo <projeto> <tarefa> <data>.
- tarefaremover — Remove tarefa concluída ou ainda no backlog: #tarefaremover <projeto> <tarefa>.
- tarefacomentar — Registra comentário em tarefa: #tarefacomentar <projeto> <tarefa> <texto>.
- tarefacomentarios — Consulta os últimos comentários: #tarefacomentarios <projeto> <tarefa>.
- tarefahistorico — Consulta trilha de auditoria da tarefa: #tarefahistorico <projeto> <tarefa>.
- tarefadepender — Adiciona dependência: #tarefadepender <projeto> <tarefa> <tarefa prévia>.
- tarefadependencias — Lista dependências de uma tarefa: #tarefadependencias <projeto> <tarefa>.
- tarefabloquear — Marca tarefa bloqueada e registra motivo: #tarefabloquear <projeto> <tarefa> <motivo>.
- tarefadesbloquear — Remove bloqueio de tarefa: #tarefadesbloquear <projeto> <tarefa>.
- tarefamarcador — Adiciona marcador para classificar tarefa: #tarefamarcador <projeto> <tarefa> <tag>.
- tarefadesmarcador — Remove marcador de tarefa: #tarefadesmarcador <projeto> <tarefa> <tag>.
- tarefaestimativa — Registra esforço estimado em minutos: #tarefaestimativa <projeto> <tarefa> <minutos>.
- tarefaprogresso — Atualiza progresso percentual: #tarefaprogresso <projeto> <tarefa> <0-100>.
- tarefaobservador — Adiciona/remove observador marcado em uma tarefa: #tarefaobservador <projeto> <tarefa> @pessoa.
- tarefaobservadores — Lista observadores de tarefa: #tarefaobservadores <projeto> <tarefa>.
- tarefasatrasadas — Lista tarefas vencidas e ainda não concluídas: #tarefasatrasadas <projeto>.
- tarefasminhas — Lista tarefas atribuídas a você: #tarefasminhas <projeto>.
- tarefasconcluidas — Lista tarefas concluídas: #tarefasconcluidas <projeto>.
- tarefaspendentes — Lista tarefas ainda não concluídas: #tarefaspendentes <projeto>.
- sprintcriar — Cria sprint com meta: #sprintcriar <projeto> <nome da sprint>.
- sprints — Lista sprints do projeto e seus estados: #sprints <projeto>.
- sprintiniciar — Inicia sprint planejada: #sprintiniciar <projeto> <sprint>.
- sprintencerrar — Encerra sprint ativa: #sprintencerrar <projeto> <sprint>.
- sprintadicionar — Inclui tarefa em sprint: #sprintadicionar <projeto> <sprint> <tarefa>.
- sprintremover — Retira tarefa de sprint: #sprintremover <projeto> <sprint> <tarefa>.
- sprintrelatorio — Relatório de execução da sprint: #sprintrelatorio <projeto> <sprint>.
- sprintcancelar — Cancela sprint planejada ou ativa sem apagar tarefas: #sprintcancelar <projeto> <sprint>.

## rpg
- campanha — Campanha encadeada persistente com quatro etapas e recompensas únicas
- evento-semanal — Evento semanal determinístico com bônus de exploração e combate
- cacar — Caça um monstro: #cacar [área]
- chefe — Enfrenta o chefe da área (1x por hora)
- combate — Reabre o painel do combate atual (botões)
- atacar — Ataque básico no combate/duelo
- habilidade — Usa uma habilidade: #habilidade <número> (sem número abre a lista)
- fugir — Foge do combate (ou desiste do duelo)
- trabalhar — Ganha moedas e XP (a cada 1 hora)
- diario — Recompensa diária (a cada 24 h, com sequência)
- loja — Loja: #loja [categoria] [classe] [raridade] [slot] [página]  (armas, armaduras, acessorios, pocoes, exclusivos, pergaminhos, materiais, especiais)
- item — Detalhes de um item: #item <nome>
- comprar — Compra um item: #comprar <item> [qtd]
- vender — Vende itens: #vender <item> [qtd] ou #vender tudo (materiais)
- transferir — Transfere moedas: #transferir @pessoa <valor> (taxa de 5%)
- racas — Lista as 12 raças ou mostra uma: #racas [nome]
- raca — Escolhe/troca sua raça: #raca <nome> (1ª troca grátis para fichas sem escolha)
- classe — Detalhes de uma classe: #classe <nome>
- comparar — Compara um item com o que você veste: #comparar <item>
- personagem — Central do personagem: ficha, raça, classe, atributos, equipamentos, poções e descanso
- inventario — Mochila: #inventario [categoria]
- equipamentos — Mostra o que você veste e os bônus totais
- equipar — Equipa uma arma, armadura, capacete, luvas, botas, anel, amuleto ou relíquia
- desequipar — Remove um equipamento: #desequipar arma|armadura|capacete|luvas|botas|anel|amuleto|acessorio
- usar — Usa poção/pergaminho/item: #usar [item] (em combate gasta o turno)
- pocoes — Lista suas poções (em combate abre o seletor)
- areas — Áreas de exploração e seus chefes
- explorar — Explora uma área e encontra eventos (a cada 5 min)
- masmorra — Masmorras: #masmorra (lista) · #masmorra <nome> (entra)
- missoes — Missões diárias (use #missoes coletar)
- evento — Evento do dia (bônus de XP/moedas)
- npcs — Personagens do mundo e seus pedidos
- falar — Conversa com um NPC: #falar ferreiro
- entregar — Entrega o pedido de um NPC
- criar — Cria seu personagem: #criar <classe> [raça] [nome]
- ficha — Mostra a ficha do seu personagem (ou de quem você marcar)
- classes — Lista as classes e seus atributos iniciais
- habilidades — Suas habilidades de classe
- distribuir — Gasta pontos livres: #distribuir força 2
- atributos — Seus atributos e pontos livres (com botões para distribuir)
- descansar — Recupera 100% de vida e mana (recarga de 10 min; não gasta se já estiver cheio)
- pets — Seus pets e o pet ativo
- pet — Ativa um pet: #pet <nome>
- guardarpet — Guarda o pet ativo
- alimentar — Evolui um pet com rações: #alimentar <pet>
- profissoes — Suas profissões (ferreiro e alquimista) e atalhos
- receitas — Lista receitas: #receitas [ferreiro|alquimista]
- fabricar — Fabrica um item: #fabricar <receita> [qtd]
- aprimorar — Aprimora um equipamento: #aprimorar <item|slot>
- duelo — Desafia alguém: #duelo @pessoa [aposta]
- aceitar — Aceita um desafio de duelo
- recusar — Recusa/cancela um desafio de duelo pendente
- rank — Rankings: #rank [nivel|moedas|vitorias|monstros|conquistas|guildas|jogos]
- conquistas — Suas conquistas
- guilda — Guildas: criar <nome> · entrar <nome> · sair · info · membros
- perfil — Seu perfil: RPG, minijogos e brincadeiras

## trocas
- enviaritem — Reserva e oferece itens do inventário a outro personagem: #enviaritem @pessoa <item> [quantidade].
- itenspendentes — Lista envios de itens aguardando sua decisão ou resposta.
- aceitaritem — Aceita um envio pendente e recebe os itens reservados: #aceitaritem <id>.
- recusaritem — Recusa um envio pendente e devolve os itens reservados ao remetente: #recusaritem <id>.
- cancelaritem — Cancela um envio ainda pendente e recupera os itens reservados: #cancelaritem <id>.

## utilidades
- atalhos — Lista as abreviações dos comandos
- comandos — Lista todos os comandos por categoria
- calc — Calculadora: #calc 25% de 80 · #calc (10+5)*3
- converter — Converte unidades: #converter 10 km mi
- senha — Gera uma senha forte (só no privado): #senha 16
- clima — Previsão do tempo: #clima Maringá
- cotacao — Dólar, euro, libra, peso e bitcoin agora
- cep — Consulta um CEP: #cep 87013-000
- traduzir — Traduz: #traduzir en bom dia (ou responda uma mensagem)
- figsom — Vídeo vira figurinha com som: responda um vídeo com #figsom
- ia — Conversa com IA opcional: #ia <pergunta> · #ia limpar · #ia status
- meuslembretes — Lista seus lembretes pendentes com ID, destino e prazo restante.
- cancelarlembrete — Cancela um lembrete seu ainda pendente: #cancelarlembrete <id>.
- adiarlembrete — Reagenda um lembrete seu a partir de agora: #adiarlembrete <id> <tempo>.
- ajudamidia — Como usar música, figurinhas e vídeo
- menu — Menu principal (ou #menu rpg, #menu 3...)
- rpg — Menu do RPG
- menudados — Menu de dados
- menudiversao — Menu de diversão
- menuadm — Menu de administração
- menuperfil — Menu de perfil
- menurank — Menu de rankings
- ajuda — Ajuda
- 1 — Atalho do menu principal (brincadeiras)
- 2 — Atalho do menu principal (minijogos)
- 3 — Atalho do menu principal (rpg)
- 4 — Atalho do menu principal (dados)
- 5 — Atalho do menu principal (rankings)
- 6 — Atalho do menu principal (perfil)
- 7 — Atalho do menu principal (midia)
- 8 — Atalho do menu principal (admin)
- 9 — Atalho do menu principal (ferramentas)
- 10 — Atalho do menu principal (ajuda)
- 11 — Atalho do menu principal (projetos)
- 12 — Atalho do menu principal (atendimento)
- 13 — Atalho do menu principal (agendamentos)
- 14 — Atalho do menu principal (estoque)
- pesquisar — Pesquisa na internet e escolhe o tipo sozinho: #pesquisar <o que você quer>
- videos — Pesquisa vídeos: #videos <termos>
- imagens — Pesquisa imagens: #imagens <termos>
- noticias — Pesquisa notícias: #noticias <assunto>
- sites — Pesquisa sites: #sites <termos>
- wiki — Informações sobre um assunto: #wiki <assunto>
- codigo — Pesquisa repositórios de código: #codigo <termos>
- resumo — Resumo completo de um assunto: #resumo <assunto>
- verificar — Confere se um link parece seguro (sem abrir): #verificar <link>
- ping — Testa se o bot está online
- play — Pesquisa uma música e baixa o áudio ou o vídeo: #play <nome>
- playaudio — Baixa o áudio de uma música (usado pelo botão do #play)
- playvideo — Baixa o vídeo de uma música (usado pelo botão do #play)
- sticker — Foto ou vídeo vira figurinha
- sanimado — Vídeo ou GIF vira figurinha animada
- video — Baixa o vídeo ou a foto de um link: #link <link> (ou responda uma mensagem com o link)

Aliases são atalhos e não aumentam o total.
