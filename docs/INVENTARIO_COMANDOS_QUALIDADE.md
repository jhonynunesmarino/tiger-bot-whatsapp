# Inventário real de comandos — revisão da PR #40

Total previsto após a revisão: **733 comandos canônicos únicos em 11 categorias**.

Base confirmada na `main`: 722 comandos / 11 categorias. Esta branch remove as 500 entradas temáticas geradas e os três comandos auxiliares artificiais do lote anterior e acrescenta somente 11 comandos com mecânicas próprias. Aliases não entram na contagem.

| Categoria | Comandos |
|---|---:|
| brincadeiras | 129 |
| clans | 75 |
| dados | 12 |
| dono | 4 |
| geral | 43 |
| grupo | 70 |
| minijogos | 98 |
| perfil | 56 |
| rpg | 98 |
| trocas | 45 |
| utilidades | 103 |

## Novos comandos do lote 40

- `codigoquatro` — quebra-código com quatro dígitos únicos, pistas de posição e limite de tentativas.
- `trilhaheroi` — aventura narrativa com bifurcações, vida, item e desfechos.
- `cofreduelo` — cassino de fichas recreativas persistidas, separado da economia do RPG.
- `figurinhainfo` — identifica a mídia respondida e recomenda o fluxo de conversão sem baixar o arquivo.
- `animepersona` — cria arquétipo original com elemento, talento, relíquia e atributos.
- `licencalink` — valida HTTPS e exige declaração de autorização, sem afirmar que verifica licenças.
- `iaprompt` — estrutura prompt por objetivo, público, formato e restrições.
- `turnosgrupo` — fila de fala isolada por grupo, com controles administrativos.
- `tribunalgrupo` — julgamento fictício com voto individual e resultado por maioria.
- `donodiagnostico` — diagnóstico operacional exclusivo do dono, sem expor segredos.
- `emojiunicode` — inspeção de grafemas e pontos de código Unicode.

## Integridade preservada

- Os 2.343 comandos profissionais removidos anteriormente não foram reintroduzidos.
- O módulo de reprodução rápida e as otimizações de performance das PRs #37 e #39 foram preservados.
- Os 99 comandos RPG/diversão já integrados na PR #38 continuam fora da contagem de novidades deste lote.
- As 391 entradas restantes do arquivo EXTRAS original continuam fora de escopo; não são contadas como comandos novos.
- A contagem final será confirmada pelo registro carregado e pelo CI, não por aliases ou nomes gerados.
- PR #40 permanece aberta e sem merge próprio, aguardando auditoria e aprovação do Muse.
