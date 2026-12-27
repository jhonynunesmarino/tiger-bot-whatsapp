# Arquitetura profissional — Base v1.0

## Estado herdado e decisões

- Runtime: Node.js >=20, CommonJS.
- Transporte: Baileys (`@itsliaaa/baileys`), conexão e autenticação em `connect.js`.
- Registro: `src/commands/index.js` carrega módulos recursivamente; cada comando declara `name`, `aliases`, `categoria`, `run` e travas opcionais (`ownerOnly`, `adminOnly`, `groupOnly`, `botAdmin`).
- Domínio: `src/lib/rpg`, `src/lib/minijogos`, `src/lib/pesquisa`, `src/lib/video`, `src/lib/midia`.
- Persistência herdada: JSON por domínio em `dados/`, gravação atômica e backup `.bak` via `src/lib/store.js`. Adequado à escala inicial; não é banco relacional nem recomendado para milhares de usuários concorrentes.
- Próxima migração de produção: camada Repository/DAO com SQLite (instalação local/Termux) e PostgreSQL em hospedagem multi-instância; migrações versionadas e transações para economia/inventário.

## Pipeline de mensagem

1. Ignora eventos que não são mensagens novas e mensagens que não sejam comandos, salvo entradas de partidas abertas.
2. Extrai texto e identifica o comando/alias no registro central.
3. Calcula dono/admin do grupo e estado de admin do bot.
4. Aplica AntiLink e políticas por grupo.
5. Deduplica mensagem/clique, aplica limites específicos, fila por remetente e deduplicação.
6. Executa o comando com contexto e permissões declarativas.
7. Registra evento operacional sem conteúdo ou identificadores pessoais.

## Permissões

- `ownerOnly`: somente números declarados em `BOT_OWNERS`.
- `adminOnly`: administrador do grupo ou dono do bot.
- `groupOnly`: apenas grupos.
- `botAdmin`: exige que o próprio bot seja administrador.
- Membro: comandos públicos que não declarem restrição.

## Proteções implementadas nesta fase

- `.env` local ignorado pelo Git; `.env.example` sem segredos.
- Prefixo e lista de donos podem ser configurados por variáveis de ambiente.
- Limites específicos por comando/ação, deduplicação de mensagens e cliques e fila serial por remetente; evitado um throttle global que atrapalharia turnos legítimos de jogos/RPG.
- Fila serial por usuário, deduplicação de mensagens e clique repetido.
- Log em `logs/commands.log` sem mensagem, telefone, JID ou conteúdo privado.
- Remoção do comando de marcação em massa `#todos`.
- Sessão Baileys em `database/`, excluída do pacote e do Git.

## Política de comandos

Um comando conta somente quando tem implementação real, validação de entrada e resposta/efeito definido. Alias não soma como comando. Não se contam itens de menu, rótulos, exemplos, conteúdo JSON ou comandos futuros.

## Lacunas para produção

- Trocar o armazenamento JSON por SQLite/PostgreSQL antes de alta concorrência/escala.
- Adicionar métricas de latência, alertas e rotação de logs.
- Cobrir integração ponta a ponta em aparelho/conta de teste e reconexão real.
- Revisar licenças/termos de cada fonte de mídia e pesquisa antes de habilitar em produção.
- Criar testes de migração de dados e recuperação de backup.
