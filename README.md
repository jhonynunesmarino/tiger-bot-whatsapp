# Tiger Bot WhatsApp — v8.1.0

Bot de WhatsApp em Node.js com Baileys. Esta versão prioriza comandos distintos, implementações verificáveis e controles de qualidade; não há meta artificial de quantidade.

## Recursos disponíveis

- Administração de grupos: moderação, regras, enquetes, nome e descrição, geração/revogação de convite e mensagens temporárias (24h, 7d ou 90d), boas-vindas com foto opcional e denúncias privadas com triagem/resolução por administradores. Os comandos de gestão exigem permissão adequada.
- RPG e economia persistentes: personagem, classes, combate, chefes, masmorras, missões, inventário, loja, profissões, trocas, guildas e rankings. Transferência segura de itens entre jogadores com reserva, aceite, recusa e cancelamento.
- Diversão: brincadeiras, dados, quizzes e minijogos.
- Perfil social: pedidos de amizade com consentimento, lista bilateral, recusa e remoção mútua.
- Projetos colaborativos por grupo: quadros Kanban, atribuição de tarefas, prazos, dependências, comentários, histórico e sprints.
- Guildas avançadas: recrutamento, cargos e permissões, auditoria, metas financeiras, armazém compartilhado, eventos, tarefas, mural, métricas, perfis e alianças bilaterais.
- Central de atendimento por grupo: chamados privados, equipe, SLA, atribuição, prioridades, histórico, respostas padronizadas, macros, base de conhecimento, avaliações e relatórios.
- Agenda por grupo: reservas, serviços, profissionais, horários, disponibilidade, bloqueios, lista de espera, lembretes, presença e relatórios.
- Estoque por grupo: catálogo SKU, entradas/saídas, reservas, transferências, compras, fornecedores, contagem física, validade, perdas e alertas.
- CRM por grupo: contatos, leads, pipeline, tarefas, lembretes, segmentação e consentimento de marketing.
- Marketing consentido: campanhas planejadas sem disparo automático, cupons, promoções, fidelidade, pesquisas e indicações.
- Finanças por grupo: lançamentos, contas, caixa, recebimentos, pagamentos, conciliação, recorrências e orçamentos.
- Logística por grupo: entregas, motoristas, veículos, rotas, áreas, taxas, manutenção e comprovantes.
- Assistente conversacional opcional: `#ia <pergunta>`, `#ia status` e `#ia limpar`; sem chave usa fallback local, com histórico temporário isolado por usuário/conversa.
- Mídia e utilidades existentes: figurinhas, música/vídeo, pesquisa, notícias, clima, CEP, cotação, tradução, calculadora e lembretes. Lembretes podem ser listados, cancelados e reagendados pelo próprio criador.
- Aluguel por grupo e comandos de administração do bot existentes.

## Catálogo e qualidade

A contagem é calculada a partir do registro carregado em `src/commands`. Nomes canônicos contam uma vez; aliases não contam. O carregador falha em nomes/aliases duplicados e colisões de atalhos. Os testes verificam referências inexistentes e repetições dentro de cada página de menu. Consulte `docs/INVENTARIO_COMANDOS_QUALIDADE.md` para o inventário gerado pela CI.

## Moderação

- `#remover`, `#promover`, `#rebaixar`: participante mencionado ou respondido; exige admin do grupo e bot admin.
- `#advertir`, `#advertencias`, `#zeraradvertencias`: terceira advertência tenta remover o participante; se o WhatsApp negar, a ação informa a falha.
- `#fechargrupo` / `#abrirgrupo`: restringe/libera mensagens.
- `#marcar`: limite de 25 participantes por execução.
- `#antiflood on 5 10` / `#antiflood off`: limite de mensagens por remetente e janela em segundos.
- `#antipalavrao on|off` e `#palavrao adicionar|remover|listar`.
- `#antilink on|off`, `#regras`, `#boasvindas on|off`, `#boasvindas texto <mensagem>`, `#boasvindas foto <URL HTTPS pública|off>`, `#despedida on|off|texto`.

## Limitações explícitas

A foto de boas-vindas depende de uma URL HTTPS pública acessível pelo WhatsApp; se a URL estiver inválida ou o envio da mídia falhar, o bot envia a saudação em texto. Conversão de sticker para imagem e renomeação de pacote de figurinhas ainda não estão implementadas. Anti-flood e filtro dependem do bot permanecer conectado e ter permissão para apagar mensagens. Recursos externos podem ficar indisponíveis temporariamente. Downloads devem respeitar direitos autorais e termos dos serviços.

## Instalação (Termux)

```bash
pkg update -y && pkg install nodejs git ffmpeg python -y
git clone https://github.com/jhonynunesmarino/tiger-bot-whatsapp.git
cd tiger-bot-whatsapp
npm ci
cp .env.example .env
nano .env
npm run check
npm test
npm run inventory
npm start
```

Configure `BOT_OWNERS` com DDI+DDD+número no arquivo `.env`. Para ativar IA generativa, preencha `OPENAI_API_KEY` (opcional); `OPENAI_MODEL` e `OPENAI_BASE_URL` também podem ser ajustados. Sem chave, o bot continua operando no modo local. Não compartilhe `.env`, sessão do WhatsApp ou dados/.

O comando `#ia` só envia o texto digitado explicitamente ao provedor configurado. O histórico fica apenas em memória, separado por conversa/usuário, limitado às últimas quatro trocas e pode ser apagado com `#ia limpar`.

- Governança: votações e assembleias com cédulas configuráveis, quórum, sigilo e auditoria.
- Operações profissionais: service desk de TI, gestão de pessoas e ambiente acadêmico por grupo.

- Produção: ordens, máquinas, lotes, inspeções, refugo e apontamentos.
- Jurídico: acompanhamento interno de casos, contratos, prazos, audiências e evidências (sem substituir orientação profissional).
- Eventos: programação, inscrições, credenciais, fornecedores, orçamento e tarefas.
- Qualidade: não conformidades, auditorias, checklists, inspeções, calibração e ações corretivas.

- Comércio digital: catálogo, ofertas, carrinhos, pedidos, devoluções, reembolsos e frete.
- Agricultura: talhões, safras, plantio, irrigação, solo, pragas, colheita e custos.
- Imobiliário: imóveis, unidades, locações, vistorias, visitas, cobranças e manutenção.
- Sustentabilidade: consumo de água/energia, resíduos, emissões, metas, iniciativas ESG e licenças.

- Restaurantes: cardápios, mesas, reservas, pedidos, cozinha, delivery e avaliações.
- Turismo: pacotes, roteiros, viagens, hospedagem, guias, transfers, excursões e vouchers.
- Oficina: veículos, ordens de serviço, diagnósticos, orçamentos, peças, revisões e garantias.
- Construção: obras, cronogramas, equipes, materiais, inspeções, segurança, medições e custos.

- Hotelaria: reservas, quartos, check-in/out, governança, manutenção e serviços.
- Transportes: frota, motoristas, rotas, viagens, passageiros, cargas, manifestos e incidentes.
- Energia: geração, medidores, leituras, interrupções, manutenção e armazenamento.
- Comunidade: membros, voluntários, eventos, doações, campanhas, beneficiários e recursos.
