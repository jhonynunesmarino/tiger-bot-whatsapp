# Roadmap — meta de 3.000 comandos úteis

A contagem é feita por nomes principais registrados e executáveis; aliases não contam. Cada comando novo deve ter descrição, categoria, permissão explícita, validação de entrada e teste próprio. Comandos apenas informativos devem ser identificados como tal, sem serem apresentados como ações automáticas.

| Etapa | Meta acumulada | Escopo |
|---|---:|---|
| Fase 2 | 1.219 | Base publicada, inventário automático e expansão inicial. |
| Fase 3 | 1.800+ | RPG jogável: missões encadeadas com objetivos/recompensas, masmorras com chefes e estados persistentes, eventos, classes/itens e economia transacional persistente. |
| Fase 4 | 2.050+ | Grupo/moderação: ferramentas administrativas seguras, auditoria, configurações por grupo e controles de abuso. |
| Fase 5 | 2.300+ | Jogos e brincadeiras: novas modalidades, partidas com estado, placares e testes de fluxo. |
| Fase 6 | 2.550+ | Utilidades, texto, matemática e cotidiano com operações verificáveis. |
| Fase 7 | 2.750+ | Mídia/figurinhas e downloads legais, com validação de URL, tamanho, MIME e direitos de uso. |
| Fase 8 | 3.000 | IA opcional, integração de serviços, otimização, documentação, segurança e auditoria final. |

## Critérios de aceite por fase

1. Inventário gerado diretamente do registro e contagem independente conferida.
2. Nenhum nome duplicado; aliases excluídos da métrica.
3. Cada comando tem implementação funcional, descrição, categoria, permissão e teste automatizado.
4. Testes existentes preservados; regressões corrigidas na origem, sem reduzir cobertura ou enfraquecer assertions.
5. Persistência validada contra concorrência, reinício e falha parcial.
6. Rate limit, deduplicação, logs com minimização de dados e proteção de sessão preservados.
7. Sem spam em massa, marcação indiscriminada, coleta de contatos ou ações abusivas.

## Prioridade da Fase 3

- Modelar estado de personagem, missões, dungeon, chefes, evento e carteira com persistência transacional.
- Implementar progressão e pré-requisitos entre missões, com recompensas idempotentes.
- Criar masmorras com salas/etapas, encontros e chefe final; impedir recompensas duplicadas e corridas concorrentes.
- Integrar classes e equipamentos aos atributos e ao combate real.
- Criar economia com ledger de transações, saldo não negativo, transferências atômicas e cooldowns.
- Cobrir os fluxos com testes unitários, integração e reinicialização.
