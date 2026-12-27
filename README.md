# Tiger Bot WhatsApp

Bot modular de WhatsApp em **Node.js 20+ / CommonJS**, baseado em Baileys. Integra RPG, economia, minijogos, brincadeiras, ferramentas de grupo, utilidades, texto, matemática, cotidiano e ferramentas de mídia.

> **Versão publicada:** Fase 2 · v3.1.0  
> **Inventário de referência:** 1.219 comandos únicos no registro (`src/commands/index.js`); aliases não entram na contagem.  
> **Projeto em evolução:** consulte [CHANGELOG.md](CHANGELOG.md), [ROADMAP.md](ROADMAP.md) e `docs/`.

## Requisitos

- Node.js 20 ou superior
- npm
- Android com Termux atualizado ou PC Linux/macOS/Windows
- Conexão estável com a internet
- Uma conta WhatsApp que você controla e autorização para conectá-la

## Instalação no Termux

```bash
pkg update -y && pkg upgrade -y
pkg install nodejs-lts git ffmpeg unzip -y
git clone https://github.com/jhonynunesmarino/tiger-bot-whatsapp.git
cd tiger-bot-whatsapp
npm ci
cp .env.example .env
nano .env
npm run check
npm test
npm start
```

## Instalação no PC

Instale Node.js 20+ e Git. Em seguida:

```bash
git clone https://github.com/jhonynunesmarino/tiger-bot-whatsapp.git
cd tiger-bot-whatsapp
npm ci
cp .env.example .env
# Edite .env com seu editor
npm run check
npm test
npm start
```

No Windows PowerShell, use `Copy-Item .env.example .env` no lugar de `cp`.

## Configuração do `.env`

Use `.env.example` como modelo. Configure os valores somente no arquivo `.env` local:

- `BOT_PREFIX`: prefixo, padrão `#`.
- `BOT_OWNERS`: números dos donos separados por vírgula, com DDI + DDD, sem `+`.
- `BOT_PIX`: chave Pix opcional para o módulo de aluguel; deixe vazia se não usar.

**Nunca publique `.env`, credenciais, sessão, arquivos de `database/`, logs ou dados pessoais.** O `.gitignore` bloqueia esses itens. Não compartilhe a pasta de sessão do WhatsApp.

## Conectar ao WhatsApp

Na primeira execução, o conector pede o número da conta em formato internacional (somente dígitos) e solicita um **código de pareamento**. No WhatsApp, abra **Aparelhos conectados → Conectar com número de telefone** e informe o código exibido no terminal. A sessão fica em `database/nero-qr/`, ignorada pelo Git. Não compartilhe essa pasta.

Este projeto usa o fluxo de código de pareamento implementado em `connect.js`; não anuncia QR como método suportado por este conector.

## Categorias e comandos

O carregador percorre `src/commands/` recursivamente. As subpastas definem categorias; cada módulo registra nome, descrição, função e, quando aplicável, permissões (`ownerOnly`, `adminOnly`, `groupOnly`, `botAdmin`). Consulte `docs/INVENTARIO_COMANDOS_FASE2.md` para a listagem nominal gerada a partir do registro.

Categorias abrangidas: RPG, economia, grupo/moderação, brincadeiras, minijogos, dados, utilidades, mídia/figurinhas, texto, matemática e cotidiano. A contagem de **1.219** é de nomes principais registrados; aliases não são somados.

Gerar novamente o inventário:

```bash
npm run inventory
```

## Segurança e uso responsável

- O bot responde a comandos com prefixo; não faz disparo em massa.
- Há deduplicação, limitação de velocidade e controles por remetente.
- Não há ferramenta para travar números, coletar listas de contatos ou marcar todos os participantes.
- Recursos administrativos dependem das permissões do grupo e do bot.
- Use downloads apenas para conteúdo público que você tenha direito de baixar.
- A análise de links é indicativa, não substitui antivírus ou avaliação humana.
- Respeite os Termos do WhatsApp e evite automação abusiva. Use uma conta sob seu controle.

## Desenvolvimento e testes

```bash
npm ci
npm run check
npm test
npm run inventory
```

O teste automatizado usa mocks e cenários locais; um resultado verde não substitui teste de integração em um grupo de teste nem garante disponibilidade contínua do WhatsApp/Baileys. Na validação independente do Muse foram reportados **1.701 testes aprovados e zero falhas**; uma execução local do ZIP de referência reproduziu 1.703, diferença que precisa ser reconciliada entre ambientes.

## Estrutura

- `index.js`, `connect.js`, `handler.js`: inicialização, conexão e roteamento.
- `src/commands/`: registro e módulos de comandos.
- `src/lib/`: regras de negócio, RPG, economia, segurança e persistência.
- `src/data/`: conteúdo estático do jogo e utilidades.
- `tests/`: testes automatizados.
- `tools/`: verificações e geração do inventário.
- `docs/`: auditorias, arquitetura e inventários.

## Licença

Consulte `LICENSE` (a definir pelo mantenedor) e verifique licenças de dependências e fontes de mídia antes de redistribuir ou habilitar downloads.
