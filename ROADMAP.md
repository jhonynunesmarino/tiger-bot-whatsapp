# Roadmap — meta de 3.000 comandos úteis

A contagem considera nomes principais únicos carregados pelo registro; aliases não contam. A meta atual da Fase 3 é validada por npm run inventory.

| Etapa | Meta acumulada | Situação | Escopo |
|---|---:|---|---|
| Fase 2 | 1.219 | Publicada | Base modular, comandos e inventário. |
| Fase 3 | 1.800+ | Implementada; publicação em andamento | 1.802 comandos, campanha encadeada, chefes de masmorra, eventos semanais e economia persistente em JSON. |
| Fase 4 | 2.050+ | Planejada | Moderação segura, auditoria e controles por grupo. |
| Fase 5 | 2.300+ | Planejada | Novos jogos com estado, placares e testes. |
| Fase 6 | 2.550+ | Planejada | Utilidades, texto, matemática e cotidiano. |
| Fase 7 | 2.750+ | Planejada | Mídia/figurinhas com validação e direitos de uso. |
| Fase 8 | 3.000 | Planejada | IA opcional, integrações, otimização e auditoria final. |

## Critérios de aceite

1. Inventário derivado do registro e contagem de nomes únicos; aliases excluídos.
2. Cada comando novo tem descrição, categoria, implementação e teste de execução.
3. Testes existentes preservados; sem enfraquecer assertions para obter aprovação.
4. Persistência, recompensas idempotentes e cooldowns testados.
5. Rate limit, deduplicação, minimização de logs e proteção de sessão preservados.
6. Sem spam em massa, marcação indiscriminada ou coleta de contatos.

## Próximas melhorias do RPG

- Ledger de economia com histórico de transações e reconciliação de saldos.
- Testes concorrentes de múltiplos processos e migrações de schema.
- Mais cadeias narrativas, ramificações e chefes com mecânicas específicas.
