# Tiger Bot WhatsApp

Bot modular de WhatsApp em **Node.js 20+ / CommonJS**, baseado em Baileys. Integra RPG, economia, minijogos, brincadeiras, ferramentas de grupo, utilidades, texto, matemática, cotidiano e ferramentas de mídia.

> **Release de referência:** Fase 2 · v3.1.0  
> **Inventário validado pelo Muse:** 1.219 comandos únicos (aliases não contam).  
> **Estado deste repositório:** documentação inicial publicada; o código-fonte integral da Fase 2 ainda não foi enviado. Portanto, os comandos de instalação abaixo só funcionarão depois que a árvore de código for publicada.

## Requisitos

- Node.js 20 ou superior
- npm
- Android com Termux atualizado ou PC Linux/macOS/Windows
- Conexão estável com a internet
- Uma conta WhatsApp que você controla e autorização para conectá-la

## Instalação no Termux (após publicação do código)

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

## Instalação no PC (após publicação do código)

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

**Nunca publique `.env`, credenciais, sessão, arquivos de `database/`, logs ou dados pessoais.** Não compartilhe a pasta de sessão do WhatsApp.

## Conectar ao WhatsApp

Na primeira execução, o conector pede o número da conta em formato internacional (somente dígitos) e solicita um **código de pareamento**. No WhatsApp, abra **Aparelhos conectados → Conectar com número de telefone** e informe o código exibido no terminal. A sessão fica em `database/nero-qr/`, ignorada pelo Git. Não compartilhe essa pasta.

O conector da versão de referência usa código de pareamento; QR não está documentado como método suportado.

## Categorias e comandos

O carregador da versão de referência percorre `src/commands/` recursivamente. Cada módulo registra nome, descrição, função e permissões quando aplicável (`ownerOnly`, `adminOnly`, `groupOnly`, `botAdmin`). Categorias: RPG, economia, grupo/moderação, brincadeiras, minijogos, dados, utilidades, mídia/figurinhas, texto, matemática e cotidiano.

A contagem de **1.219** corresponde a nomes principais únicos do registro; aliases não são somados. O inventário completo está planejado em `docs/INVENTARIO_COMANDOS_FASE2.md` e é gerado por `npm run inventory` quando o código estiver publicado.

## Segurança e uso responsável

- O bot responde a comandos com prefixo; não faz disparo em massa.
- A versão de referência possui deduplicação, limitação de velocidade e controles por remetente.
- Não deve coletar listas de contatos, travar números ou marcar indiscriminadamente participantes.
- Recursos administrativos dependem das permissões do grupo e do bot.
- Use downloads apenas para conteúdo público que você tenha direito de baixar.
- A análise de links é indicativa, não substitui antivírus ou avaliação humana.
- Respeite os Termos do WhatsApp e use uma conta sob seu controle.

## Desenvolvimento e testes

A validação independente do Muse para a Fase 2 reportou **1.701 testes aprovados e zero falhas**. Uma execução local limpa do ZIP de referência, após regenerar o inventário, reproduziu **1.702 aprovações e zero falhas**; a diferença de um teste precisa ser reconciliada entre ambientes. Resultado de testes com mocks não substitui integração em grupo de teste.

## Documentação

- [CHANGELOG](CHANGELOG.md)
- [ROADMAP até 3.000 comandos](ROADMAP.md)
