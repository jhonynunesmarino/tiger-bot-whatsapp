# Relatório — correção maior de qualidade

Comparação automatizada do registro canônico da branch com o registro de `main`, excluindo aliases.

| Métrica | Resultado aferido |
|---|---:|
| Base `main` | 3.003 |
| Comandos removidos | 2.814 |
| Comandos novos | 6 |
| Comandos mantidos | 189 |
| **Total final real** | **195** |

A soma das remoções por categoria confere: **2814**.

## Removidos por família

| Família | Comandos removidos |
|---|---:|
| Microferramentas F3 | 581 |
| Contratos F4 | 600 |
| Pacotes F5 | 360 |
| Etapas genéricas | 493 |
| Outras famílias de enchimento | 780 |
| **Total removido** | **2814** |

## Comandos novos nesta correção

| Comando | Função distinta |
|---|---|
| `antiflood` | Configura limite de mensagens por usuário e janela de tempo. |
| `antipalavrao` | Liga/desliga filtro configurável de palavras. |
| `despedida` | Configura mensagem de saída do participante. |
| `marcar` | Menciona até 25 participantes, incluindo administradores. |
| `palavrao` | Adiciona, remove e lista palavras bloqueadas. |
| `zeraradvertencias` | Zera advertências individualmente ou do grupo. |

Os comandos de administração que já existiam em `main` foram preservados e não foram contabilizados como novos.

## Validação CI

- `npm ci`: concluído.
- Comparação de inventário: concluída.
- `npm run inventory`: 195 comandos únicos em 9 categorias.
- `npm run check`: 132 arquivos verificados, zero erros de sintaxe.
- `npm test`: **1.022 aprovados, zero falhas**.
- PR #3: CI de `pull_request` concluída com sucesso.

IA generativa, boas-vindas com foto, sticker para imagem e renomeação de pacote não são declarados como implementados nesta correção.
