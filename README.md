# 🎉 BOT DIVERSÃO — RPG & Diversão — bot de WhatsApp (Termux)

Bot de WhatsApp em Node.js (CommonJS, Baileys) com dois sistemas integrados:

- **⚔️ RPG** — personagem com 12 classes e 12 raças, poções, equipamentos, combate por turnos, caça, chefes, masmorras, exploração,
  missões diárias, evento do dia, economia (trabalho, diário, loja, transferência), inventário e
  equipamentos, duelos com aposta, guildas, conquistas e rankings.
- **🎮 Diversão** — dados (d4…d100, `#rolar 2d6+3`), moeda e sorteios; brincadeiras de grupo (verdade ou
  desafio, eu nunca, quem é mais provável, você prefere, quiz, adivinhe quem…); 6 minijogos (Forca,
  Adivinha o número, Ligue 4, Batalha naval, 21/Blackjack, Pedra-papel-tesoura) solo contra o bot ou
  multiplayer por sala; menus interativos com botões e fallback em texto.

Os dois sistemas são independentes mas compartilham a identidade do jogador (`senderId`) e o perfil.

> **Versão 5.0.0 — Fase 5 FINAL:** 3.003 comandos únicos registrados (aliases excluídos), com 567 novos comandos funcionais.
> Inventário: 3.003/78 categorias · Sintaxe: 143 arquivos/0 erros · Testes: 2.328/0 falhas. [Relatório Fase 5](docs/RELATORIO_FASE5.md) · [CI aprovado](https://github.com/jhonynunesmarino/tiger-bot-whatsapp/actions/runs/52136956171).



## Fase 5 FINAL — 3.003 comandos úteis

- **3.003 comandos únicos** confirmados pelo carregador; aliases excluídos. `npm run inventory` falha com nomes duplicados ou abaixo de 3.000.
- **300 ordens RPG persistentes** em caça, chefes, masmorras, ofícios, comércio e arena; objetivos baseados nas estatísticas reais da ficha e recompensas de resgate único.
- **72 calculadoras comerciais** em oito setores, com markup, margem, desconto, comissão, imposto estimado, lucro, ponto de equilíbrio, parcelas e variação.
- **60 comandos de grupo** com 12 perfis operacionais; aplicam regras, boas-vindas, pausas e enquetes, com controles administrativos.
- **61 quizzes temáticos**, mais resposta e placar persistentes por chat.
- **72 utilidades offline** para matemática, datas, tempo, armazenamento, texto, geometria, física, culinária, viagem, eletricidade, bases numéricas e notas.
- Mídia: preservadas as funções existentes de áudio, vídeo e figurinhas; não são contados atalhos duplicados.
- Consulte [inventário Fase 5](docs/INVENTARIO_COMANDOS_FASE5.md) e [relatório técnico](docs/RELATORIO_FASE5.md).

## Fase 4 — RPG profundo e ferramentas funcionais

- **2.436 comandos únicos registrados**; aliases não entram na contagem. O inventário automático falha em duplicatas ou abaixo de 2.400.
- 600 contratos persistentes em seis trilhas: caça, chefes, masmorras, ofícios, comércio e jornada. Os objetivos usam estatísticas reais da ficha e as recompensas só podem ser resgatadas uma vez.
- Oito comandos administrativos de grupo com travas de permissão e chamadas à API do WhatsApp; oito atalhos para salas multiplayer já implementadas.
- Dezoito utilidades locais de porcentagem, regra de três, conversões de unidades e transformação/análise de texto.
- Validação: `npm run inventory`, `npm run check` e `npm test`; consulte `docs/RELATORIO_FASE4.md`.

## Fase 3 — campanha e expansão

- **1.802 comandos únicos** registrados; aliases não entram na contagem. O inventário é conferido automaticamente por `npm run inventory` e falha em duplicatas ou abaixo de 1.800.
- Campanha encadeada: `#campanha iniciar`, acompanhar com `#campanha` e resgatar com `#campanha resgatar`. As etapas pedem exploração, vitórias, chefe e masmorra; o progresso é salvo na ficha.
- Eventos semanais: `#evento-semanal` exibe os multiplicadores de XP, moedas e exploração aplicados ao jogo.
- Cinco masmorras têm chefe final real; a recompensa é paga ao concluir o último andar.

## Instalação (Termux)

```bash
pkg update -y && pkg install nodejs git ffmpeg -y
unzip BOT_DIVERSAO_COMPLETO.zip && cd bot-rpg-diversao
npm install                 # se reclamar de git: npm install --allow-git=all
cp .env.example .env
nano .env   # informe BOT_OWNERS com DDI+DDD+número; nunca compartilhe esse arquivo
npm test                    # ver docs/VERSAO_3.md, seção de testes
npm start
```

Na 1ª execução o bot pede seu número e mostra um **código de pareamento**. No WhatsApp:
*Aparelhos conectados → Conectar com número de telefone* e digite o código.
A sessão fica em `database/` — **nunca compartilhe essa pasta**.

**Atualizando de uma versão anterior:** faça uma cópia da pasta antiga e leve para a nova as pastas
`configurações/`, `dados/` (fichas dos jogadores) e `database/` (sessão do WhatsApp). O ZIP não traz nenhuma delas.
As fichas antigas são atualizadas sozinhas na primeira leitura: viram **Humano**, com **1 troca de raça grátis**
(`#raca <nome>`), sem perder nível, moedas ou itens.

## Configuração (`configurações/configurações.json`)

O ZIP não inclui este arquivo. Exemplo mínimo:

```json
{
  "prefix": "#",
  "NomeDoBot": "BOT DIVERSÃO",
  "botoes": true,
  "bot": { "timezone": "America/Sao_Paulo" }
}
```

O `npm test` espera `NomeDoBot` igual a `"BOT DIVERSÃO"`.

| Chave | O que faz |
|---|---|
| `BOT_PREFIX` (.env) | prefixo dos comandos (padrão `#`); também pode ficar em `configurações/configurações.json`. |
| `NomeDoBot` | nome mostrado nos menus |
| `BOT_PIX` (.env) | chave Pix opcional para cobrança de aluguel; vazia por padrão. |
| `BOT_OWNERS` (.env) | números do dono separados por vírgula, com DDI+DDD. Não coloque números reais no código nem no Git. Libera comandos exclusivos do dono. |
| `botoes` | `true` usa botões nos menus; `false` força só texto |
| `bot.timezone` | fuso usado para o "dia" (missões, diário, evento do dia) |

## Segurança operacional

- O bot só processa mensagens que correspondem a comandos (exceto jogadas de partidas já abertas).
- Limite global de 1 comando por remetente a cada 700 ms, fila por usuário e deduplicação de mensagens/cliques.
- Logs operacionais guardam apenas nome do comando, categoria, escopo e data; não guardam mensagem, telefone ou JID.
- `#todos` foi removido para evitar marcação em massa. Ações administrativas exigem admin do grupo e admin do bot quando necessário.
- Baixe apenas mídia pública que você tenha direito de usar. Não há recurso de bloqueio de números, disparo em massa ou coleta de contatos.

## Restrições por grupo (`#grupo`) — só o dono
Sem configuração, todos os comandos funcionam. O `#antilink` também é só do dono.

| Comando | Para quê |
|---|---|
| `#grupo` | ajuda |
| `#grupo info` / `categorias` | consultar |
| `#grupo restringir minijogos #transferir` | bloquear categorias ou comandos |
| `#grupo liberar dungeons #ficha` / `liberar tudo` | liberar |
| `#grupo configurar perfil avisos\|trocas\|clans\|dungeons\|global` | modelo pronto |
| `#grupo configurar modo lista\|livre` · `aviso on\|off` | opções |
| `#grupo ativar` / `desativar` / `padrao` | ligar, pausar, apagar |
| `#grupo listar` / `em 2 info` | outros grupos (também no privado) |

## Aluguel (`#aluguel`)
Vem **desligado**. O pagamento é conferido por você (Pix etc.); o bot não confirma pagamento sozinho.

1. `#aluguel pix <chave>`, `#aluguel preco <texto>`, `#aluguel contato <número>`
2. `#aluguel ligar` — só grupos liberados são atendidos
3. `#aluguel liberar todos 7` — para os grupos atuais não pararem
4. No grupo: `#aluguel liberar 30` · `31/01/2027` · `ilimitado` · `#aluguel bloquear`

Há aviso na véspera e no vencimento. Sem aluguel em dia, o grupo perde os comandos e o AntiLink. O privado não é afetado, e o dono passa sempre.

## Pesquisa na internet

| Comando | O que faz |
|---|---|
| `#pesquisar <pergunta ou palavras>` | escolhe o tipo sozinho (vídeo, imagem, notícia, informação, site, código) |
| `#videos` `#imagens` `#noticias` `#sites` `#wiki` `#codigo` | busca direto naquele tipo |
| `#verificar <link>` | diz se o link parece seguro, sem abrir |

Os botões permitem passar de página, baixar um vídeo, ver uma imagem ou repetir a busca em outro tipo.
Não precisa de chave de API. Fontes: Wikipédia, DuckDuckGo, Bing, Google Notícias, Bing Notícias, YouTube
(via yt-dlp), Dailymotion, Openverse, Wikimedia e GitHub.

**Testar as fontes no seu aparelho:** `node tools/testar-pesquisa.js gato`

**Segurança:** links para IPs e rede interna, arquivos instaláveis (`.apk`, `.exe` etc.) e sites bloqueados pelo DNS
família da Cloudflare são removidos; encurtadores e HTTP recebem aviso. A busca não abre nem baixa nada sozinha.
Isso reduz o risco, mas **não é um antivírus**. Buscas de conteúdo adulto são recusadas. Listas editáveis em
`src/data/pesquisa-bloqueio.json`. Opcional: Google Safe Browsing, com `"pesquisa": { "safeBrowsingKey": "SUA_CHAVE" }`
em `configurações/configurações.json`.

## Ferramentas, diversão e grupo
`#menu ferramentas` mostra tudo. Exemplos: `#clima Maringá`, `#cotacao`, `#cep 87013000`,
`#traduzir en bom dia`, `#converter 10 km mi`, `#calc 15% de 200`, `#lembrete 30m tirar o bolo`,
`#enquete Pizza ou lanche? | Pizza | Lanche`, `#boasvindas on` (admin), `#aniversario 25/12`.
Boas-vindas só funcionam com o bot conectado; lembretes e parabéns são conferidos a cada minuto.

## Dados

`#rolar` aceita até 100.000 dados e lados/modificador com até 100 dígitos (`#rolar 100 de 10000000000`).

## Vídeo por link (`#video` ou `#link`)

Envie `#video <link>`, ou responda uma mensagem que tenha um link com `#video`. O bot baixa o vídeo, converte
para MP4 e manda no chat. Instale antes (só uma vez):

```bash
pkg upgrade -y && pkg install python ffmpeg -y
pip install -U yt-dlp yt-dlp-ejs
```

- Funciona com os sites que o [yt-dlp](https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md) suporta e com links diretos de vídeo. Não funciona com tudo.
- Só vídeos públicos: privados, com login, com DRM e transmissões ao vivo não funcionam.
- Envio de até 60 MB (vídeos maiores são comprimidos; se ainda passar, o bot avisa). Até 720p quando o site oferece.
- 2 downloads ao mesmo tempo, 1 pedido a cada 30 s por pessoa. Endereços da rede interna são bloqueados.
- Se um site parar de funcionar, atualize: `pip install -U yt-dlp yt-dlp-ejs`.
- Baixe apenas o que você tem direito de usar e respeite as regras de cada site.

## Música e figurinhas
- `#play <nome>` — pesquisa e baixa o áudio ou o vídeo (precisa de `ffmpeg` e `yt-dlp`).
- `#sticker` (`#s`) — foto ou vídeo vira figurinha; envie com o comando na legenda ou responda.
- `#sanimado` — vídeo ou GIF vira figurinha animada (6 s).
- `#stickeraudio` (`#sa`) — vídeo vira figurinha com som; `#sa separado` manda figurinha e áudio à parte.
- `#ajudamidia` — ajuda. Limite dos arquivos: 30 MB e 60 s.

## Atalhos
`#d` descansar · `#p` play · `#s` sticker · `#inv` inventário · `#c` caçar · `#a` atacar · `#f` ficha · `#aj` ajuda. A lista completa está em `#atalhos`.
Maiúsculas, acentos e espaços a mais não atrapalham.

## Como usar rápido

1. `#menu` → escolha uma opção (`#menu 1` abre o RPG).
2. `#criar guerreiro anao Aragorn` (veja `#classes` e `#racas`) → `#cacar` → `#atacar`.
3. `#d20`, `#rolar 2d6+3`, `#moeda`, `#sorteio`.
4. Em grupo: `#forca`, `#forca iniciar` (solo vs bot) ou `#forca entrar` com amigos; `#quiz`, `#verdadeoudesafio`.

Lista completa de comandos: **[COMANDOS.md](COMANDOS.md)**. Relatórios técnicos: **[RELATORIO.md](RELATORIO.md)**.

## Estrutura

```
index.js, connect.js, handler.js     infraestrutura original (conexão, leitura de mensagens, permissões)
configurações/                       prefixo, nome, donos, botões
src/commands/{rpg,dados,brincadeiras,minijogos,utilidades}/   um arquivo por área; só leem o ctx e respondem
src/lib/rpg/                         regras puras do RPG (personagem, combate, economia, mundo, missões, social)
src/lib/minijogos/                   motor de salas, regras, ranking, duelo PPT, jogos
src/lib/{dados,brincadeiras,menus,perfil,identidade,aleatorio,limite,store,jogador}.js
src/data/*.json                      conteúdo editável (perguntas, itens, monstros, classes, áreas…)
src/utils/                           botões com fallback, envio de mensagens de jogo
tests/                               npm test (socket falso, sem internet)
tools/                               geradores de itens, auditoria e simulador de balanceamento
docs/                                relatório da auditoria
dados/                               bancos JSON (criados em execução; fora do ZIP)
```

## Adicionar conteúdo sem programar

Edite os JSON em `src/data/`: `racas.json`, `receitas.json`, `verdade.json`, `desafio.json`, `nunca.json`, `provavel.json`, `escolhas.json`,
`quiz.json`, `adivinhe.json`, `perguntas.json`, `desafios_rapidos.json`, `roleta.json`, `forca.json`,
`itens.json`, `monstros.json`, `areas.json`, `masmorras.json`, `missoes.json`, `eventos.json`, `conquistas.json`,
`trabalhos.json`, `classes.json`. O `npm test` valida o formato.

## Segurança e robustez

- Jogador identificado por `senderId`; sem `eval`/`Function` (o teste verifica o código-fonte).
- Dados com `crypto.randomInt`; limites de dados/lados/modificador; anti-flood por usuário.
- Regras do RPG são síncronas: recompensas só são pagas depois de encerrar o combate/duelo/missão (sem duplicação).
- Moedas nunca ficam negativas; transferências validadas (taxa 5%, teto, sem auto-transferência); apostas de duelo em custódia, devolvidas se expirar.
- Gravação JSON atômica (arquivo temporário + rename); arquivo corrompido não impede o bot de iniciar.
- Salas de minijogo expiram por inatividade (10 min); duelos RPG e PPT expiram e devolvem apostas.


## O RPG em resumo

**Classes (12):** Guerreiro, Mago, Arqueiro, Ladino, Paladino, Assassino, Berserker, Necromante, Invocador,
Cavaleiro Arcano, Monge e Druida. **Raças (12):** Humano, Elfo, Elfo Negro, Anão, Orc, Demônio, Vampiro,
Draconiano, Fada, Meio-Fera, Morto-vivo e Celestial. Qualquer raça combina com qualquer classe.

| Tema | Como funciona |
|---|---|
| Personagem | `#personagem`, `#ficha`, `#atributos` (base + raça + poção), `#distribuir`, `#habilidades` (com os seus números), `#classe <nome>` |
| Raça | `#racas`, `#raca <nome>`; trocar custa 2000 + 200×nível (a 1ª é grátis para fichas antigas) |
| Equipamentos | arma, mão secundária (escudo/foco), armadura, capacete, luvas, botas, capa, anel, amuleto e relíquia; arma de duas mãos ocupa a secundária |
| Loja | `#loja [categoria] [classe] [raridade] [slot] [página]`, `#item`, `#comparar`; raridades até Mítico, com requisitos de nível/chefes |
| Poções | vida, mana e efeitos temporários; poções do mesmo grupo se substituem; máximo de 5 efeitos; em duelo só as de vida/mana (3 por duelo) |
| Descanso | `#descansar`: 100% de vida e mana, recarga de 10 min, bloqueado em combate e masmorra |
| Profissões | `#receitas`, `#fabricar`, `#aprimorar` (+8% por nível sobre ataque/defesa do item) |

O catálogo tem ~600 itens em `src/data/itens.json`. Para regenerá-lo (os dois passos são idempotentes):
`node tools/gerar-itens.js && node tools/gerar-expansao.js`.

### Fórmulas e tetos

Tudo está em `src/lib/rpg/formulas.js` e `personagem.statsDe`. Tetos: crítico 50%, dano crítico 2,6x, esquiva 35%,
precisão 25%, sorte 35%, velocidade 25%, resistência elemental 50%, redução de dano 40%, regeneração 6%/turno,
XP +50%, controle (custo de mana) 30%, poções de atributo +25%, ataque/defesa +60%, vida/mana máx. +30%.

### Balanceamento

`docs/AUDITORIA.md` traz a simulação das 12 classes e 12 raças. Para refazer, rode de uma pasta temporária:

```bash
P="$PWD"; mkdir -p /tmp/aud && cd /tmp/aud && node "$P/tools/auditoria.js" 300 --md "$P/docs/AUDITORIA.md"
```

No Termux, use `$PREFIX/tmp/aud` no lugar de `/tmp/aud`.

## Fase 2 — 1.219 comandos

O projeto inclui 539 comandos adicionais registrados sem aliases (1.219 no total). Consulte `docs/RELATORIO_FASE2.md` e o inventário automático `docs/INVENTARIO_COMANDOS_FASE2.md`. Gere novamente o inventário com `npm run inventory`.
