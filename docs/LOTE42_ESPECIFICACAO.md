# Lote 42 — especificação de expansão (110 candidatos)

**Estado:** branch de trabalho criada a partir da main pós-PR #40. Este documento é planejamento, não inventário nem afirmação de comandos implementados. Nenhum nome abaixo conta para o total até existir handler próprio, registro, menu e teste.

## Distribuição planejada

| Menu | Candidatos | Foco funcional |
|---|---:|---|
| Jogos / Minijogos | 12 | criptograma, lógica, bandeiras, capitais, memória, cálculo e desafios de sequência |
| RPG | 10 | grimório, bestiário, rotas, relíquias, alquimia, tática e crônicas |
| Economia/cassino virtual | 8 | cotações fictícias, cofre coletivo, extrato isolado, loja diária e auditoria |
| Figurinhas | 8 | organização de coleções, legendas, paletas, favoritos e guia de conversão |
| Reações / Anime | 8 | elementos, classes, poderes, falas, aura e compatibilidade lúdica |
| Downloads legais | 7 | licenças, checklist de autorização, sintaxe HTTPS e direitos de uso |
| IA interativa | 8 | enigmas, quiz, narração, contraponto, personagens, poesia e pistas |
| Grupo divertido / Admin | 10 | presença, mural, fila, metas de participação, memória coletiva e campanhas |
| Brincadeiras | 10 | improviso, desenho, mímica, debate, enigmas e desafios de grupo |
| Dono / Premium / VIP | 10 | checklists de operação, permissões, backup, rotação de credenciais e auditoria segura |
| Utilidades leves | 10 | texto, palíndromo, anagrama, Morse, Braille, Unicode, sorteios e fusos |
| **Total de candidatos** | **101** | A lista final será ampliada para 110 somente se cada recurso passar revisão de duplicidade e utilidade. |

## Regras de implementação

1. Não usar geradores de comandos, matrizes tema×modo, factories de handlers, aliases como contagem ou um mesmo mecanismo renomeado.
2. Cada comando precisa ter mecânica, conteúdo ou operação própria, descrição específica e tratamento de entrada inválida.
3. Recursos persistentes usam store com escopo correto (usuário/grupo), limites de tamanho e validação. Fichas/cassino são estritamente fictícios e não movimentam saldo real sem integração explícita ao sistema RPG.
4. Recursos de mídia devem chamar APIs existentes e testar ausência de mídia, formatos inválidos e limites; não anunciar conversão que não executam.
5. Recursos de IA usam o serviço opcional existente e declaram fallback local quando não configurado; nenhum teste depende de rede ou chave.
6. Downloads não contornam DRM, paywall, autenticação nem licença. Validação HTTPS não será descrita como prova de segurança ou titularidade.
7. Cada comando será inserido no menu de diversão correto e nas regras de grupo correspondentes; nenhuma categoria de trabalho será criada ou restaurada.
8. O carregamento de comandos deve preservar o lazy load e a resposta rápida do play.
9. Testes precisam verificar comportamento de cada handler, permissões, isolamento por grupo/usuário, persistência e entradas inválidas. Um teste de contagem isolado não basta.
10. CI obrigatório: comparação contra main, inventário de nomes canônicos, aliases excluídos da contagem, sintaxe, suíte integral e benchmark. Só abrir PR após todos os testes passarem.
11. PR fica aberta para revisão do Muse; não haverá merge próprio.

## Critério de contagem

O total do lote será o número de nomes canônicos inéditos em relação à main, com handler funcional e teste correspondente. Remoções serão subtraídas. Itens sem implementação, duplicados por mecânica/conteúdo, aliases, atalhos de menu e itens profissionais serão excluídos.

## Estado da base

- Main pós-PR #40: 738 comandos únicos registrados em 11 categorias.
- PR #40: merge commit 8d7d67d567ced0c02029e50672a7affbbc13c515.
- CI pós-merge: 1.387 testes aprovados, 0 falhas.
- Benchmark pós-merge: startup 63,09 → 63,44 ms (+0,6%); ping simulado 0,034 → 0,036 ms (+5,9%); RSS 66,04 → 65,98 MB (-0,1%). Variação pequena e sem ganho geral; não é medição de rede WhatsApp.
- Os 2.343 comandos profissionais removidos na PR #38 permanecem fora da base.
