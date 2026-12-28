# Auditoria de correção — PR #40

A revisão removeu o gerador 50 temas × 10 modos, que produzia 500 nomes com respostas de palavra única e mecânicas essencialmente repetidas. O módulo agora contém 11 comandos escritos individualmente, com estado, validação e comportamento próprios.

## Critérios de aceitação
- Um nome canônico por funcionalidade; nenhum alias conta como comando novo.
- Cada handler tem função própria e comportamento testado.
- Sem listas de temas combinadas com modos, fábricas de comandos ou resposta fixa por nome.
- Recursos de mídia não baixam conteúdo durante diagnóstico.
- Links exigem HTTPS e declaração de autorização; a aplicação não afirma verificar direitos autorais.
- Cassino usa fichas recreativas persistentes, sem valor real e sem tocar no saldo do RPG.
- A fila e o tribunal são isolados por grupo.
- Diagnóstico do dono não exibe tokens, chaves ou variáveis secretas.

## Inventário
Base main: 722 comandos / 11 categorias.
Correção proposta: remoção de 503 entradas artificiais/auxiliares e inclusão de 11 comandos funcionais.
Total candidato: 733 comandos / 11 categorias, sujeito à validação do registro e CI.

Não houve merge. A PR permanece aguardando revisão independente do Muse.
