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

## Votações e assembleias (v6.10.0)

Crie uma consulta com `#votacaocriar pergunta | opção 1 | opção 2`, configure-a como rascunho e abra com `#votacaoabrir ID`. Os métodos disponíveis são voto único, múltiplo/aprovação, preferencial, pontuação de 0 a 5 e distribuição de orçamento de 100 pontos. Há controles de sigilo, quórum, elegibilidade, prazo, auditoria e contestações.

- `#votacaocriar` — Cria votação com pergunta e opções separadas por |.
- `#votacoes` — Lista votações abertas, rascunhos e agendadas.
- `#votacaover` — Mostra regras, opções, estado, votos e prazo.
- `#votacaoabrir` — Abre rascunho ou agendamento vencido.
- `#votacaoencerrar` — Encerra votação e congela a contagem.
- `#votacaocancelar` — Cancela votação sem apagar auditoria.
- `#votacaoreabrir` — Reabre votação encerrada.
- `#votacaoeditar` — Edita pergunta e descrição.
- `#votacaoopcao` — Adiciona opção antes do encerramento.
- `#votacaoexcluir` — Remove opção e limpa escolhas associadas.
- `#votacaoreordenar` — Reordena opções por ID.
- `#votacaomodo` — Escolhe método de votação.
- `#votacaoanonima` — Ativa sigilo antes do primeiro voto.
- `#votacaoprazo` — Define prazo entre um minuto e 30 dias.
- `#votacaoprorrogar` — Prorroga prazo de votação aberta.
- `#votacaoquorum` — Define quórum mínimo.
- `#votacaolimite` — Define mínimo e máximo de escolhas.
- `#votacaovotar` — Registra cédula do eleitor.
- `#votacaoalterar` — Altera cédula própria enquanto aberta.
- `#votacaoretirar` — Retira cédula própria.
- `#votacaomeuvoto` — Consulta apenas a própria cédula.
- `#votacaocontagem` — Mostra contagem parcial.
- `#votacaoresultado` — Mostra resultado e quórum.
- `#votacaoapuracao` — Encerra e apura em uma operação.
- `#votacaoexportar` — Exporta resultados agregados em CSV.
- `#votacaoparticipacao` — Mostra participação e percentual conhecido.
- `#votacaoelegiveis` — Lista eleitores habilitados e bloqueados.
- `#votacaoaddmembro` — Inclui eleitor na lista restrita.
- `#votacaoremovermembro` — Remove eleitor e invalida sua cédula.
- `#votacaobloquear` — Bloqueia eleitor e invalida cédula.
- `#votacaodesbloquear` — Retira bloqueio de eleitor.
- `#votacaocandidato` — Registra candidato e opção correspondente.
- `#votacaocandidatos` — Lista candidatos.
- `#votacaoretirarcandidato` — Retira candidatura pelo ID.
- `#votacaodebate` — Ativa ou desativa debate.
- `#votacaocomentar` — Publica comentário na discussão.
- `#votacaocomentarios` — Lista comentários.
- `#votacaocontestar` — Abre contestação de resultado encerrado.
- `#votacaoresolver` — Resolve contestação com decisão e nota.
- `#votacaoauditoria` — Consulta trilha de auditoria.
- `#votacaohistorico` — Mostra histórico de eventos.
- `#votacaoagendar` — Agenda abertura futura.
- `#votacaoagenda` — Lista aberturas agendadas.
- `#votacaocancelaragendamento` — Cancela agendamento e devolve a rascunho.
- `#votacaoduplicar` — Duplica pergunta e opções para nova rodada.
- `#votacaoarquivar` — Arquiva votação encerrada ou cancelada.
- `#votacaoarquivadas` — Lista votações arquivadas.
- `#votacaomodelo` — Salva configuração como modelo.
- `#votacaomodelos` — Lista modelos do grupo.
- `#votacaousarmodelo` — Cria votação a partir de modelo.

Os votos são persistidos por grupo. O modo sigiloso oculta a identidade na trilha de voto e não exporta cédulas individuais. A participação só apresenta percentual quando há lista explícita de eleitores elegíveis. Prazos e agendamentos são processados automaticamente enquanto o bot está ativo.


- `#12` — atalho numérico para abrir diretamente o menu de votações.
