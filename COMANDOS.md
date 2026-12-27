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

## Central de atendimento por grupo (v6.9.0)

**Configuração e equipe:** `#atendimentoligar`, `#atendimentodesligar`, `#atendimentostatus`, `#atendimentoagenteadd @pessoa`, `#atendimentoagenteremover @pessoa`, `#atendimentoequipe`.

**Tickets:** `#ticketabrir assunto | descrição`, `#tickets [estado]`, `#ticketver <id>`, `#ticketassumir <id>`, `#ticketatribuir <id> @agente`, `#tickettransferir <id> @agente`, `#ticketresponder <id> <texto>`, `#ticketfechar <id>`, `#ticketreabrir <id>`, `#ticketresolver <id>`, `#ticketcancelar <id>`, `#ticketpausar <id>`, `#ticketretomar <id>`.

**Classificação e filas:** `#ticketprioridade <id> baixa|normal|alta|urgente`, `#ticketcategoria <id> <categoria>`, `#ticketcategorias`, `#ticketcategoriaadd <nome>`, `#ticketcategoriaremover <nome>`, `#ticketfila <id> <fila>`, `#ticketfilas`, `#ticketfilaadd <nome>`, `#ticketfilaremover <id>`, `#ticketmarcar <id> <tag>`, `#ticketdesmarcar <id> <tag>`, `#tickettags <id>`, `#ticketobservar <id> @pessoa`, `#ticketdesobservar <id> @pessoa`.

**Operação e qualidade:** `#ticketnota <id> <texto>` (interna), `#ticketbuscar <termo>`, `#ticketmeus`, `#ticketpendentes`, `#ticketatrasados`, `#tickethistorico <id>`, `#ticketsla`, `#ticketslaeditar <minutos>`, `#respostacriar <atalho> | <texto>`, `#respostasprontas`, `#respostaeditar <atalho> | <texto>`, `#respostaremover <atalho>`, `#respostausar <id> <atalho>`, `#ticketavaliar <id> 1-5`, `#ticketavaliacoes`, `#ticketcsat`, `#ticketrelatorio`, `#ticketexportar`, `#ticketlimpar [dias]` e `#ticketestatisticas`.

O atendimento é configurado por grupo. Clientes consultam seus próprios tickets; agentes e administradores gerenciam filas e respostas; notas internas não aparecem ao cliente. SLA mede o prazo da primeira resposta.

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
