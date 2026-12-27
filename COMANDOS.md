# Catálogo de comandos

O catálogo efetivo é o registro carregado pelo bot. Digite `#comandos` para listar todos os comandos registrados e `#menu` para navegar por categoria.

A contagem não inclui aliases. A CI confere:
- nomes canônicos e aliases sem colisões;
- comandos citados nos menus realmente registrados;
- ausência de repetição da mesma função dentro de uma página de menu;
- inventário comparado com a branch `main`.

## Administração de grupos

`#remover` · `#promover` · `#rebaixar` · `#advertir` · `#advertencias` · `#zeraradvertencias` · `#fechargrupo` · `#abrirgrupo` · `#marcar` · `#antiflood` · `#antipalavrao` · `#palavrao` · `#antilink` · `#despedida` · `#boasvindas` · `#regras` · `#enquete` · `#nomegrupo` · `#descricaogrupo` · `#linkgrupo` · `#revogarlink` · `#mensagenstemporarias`.

- `#nomegrupo <nome>` — altera o assunto do grupo.
- `#descricaogrupo` — consulta a descrição; com texto, atualiza-a.
- `#linkgrupo` — obtém o código de convite atual.
- `#revogarlink` — invalida o convite anterior e retorna o novo.
- `#mensagenstemporarias off|24h|7d|90d` — configura a expiração das mensagens.

Os cinco comandos de administração exigem grupo e administrador; usam as operações reais do WhatsApp/Baileys e têm testes offline com socket simulado.

## Denúncias privadas do grupo
- `#denunciar @pessoa <motivo>` — registra ocorrência sem expor o motivo no grupo.
- `#denuncias` — administrador recebe no privado a fila aberta.
- `#resolverdenuncia <id> [nota]` — encerra a ocorrência e registra responsável/nota.
- `#retirardenuncia <id>` — autor pode retirar denúncia ainda aberta.

Há limites contra duplicação e excesso de denúncias; a consulta detalhada é enviada por mensagem privada ao administrador.

## Transferência de itens no RPG
- `#enviaritem @pessoa <item> [quantidade]` — reserva itens e oferece ao destinatário.
- `#itenspendentes` — lista envios recebidos e enviados aguardando resposta.
- `#aceitaritem <id>` — aceita e recebe os itens reservados.
- `#recusaritem <id>` — recusa e devolve os itens ao remetente.
- `#cancelaritem <id>` — cancela o próprio envio e recupera os itens.

A reserva fica persistida junto aos dados do RPG; o envio só é concluído com aceite, e recusa/cancelamento devolvem o item sem duplicação.

## Rede de amizades do perfil
- `#solicitaramizade @pessoa` — envia pedido que depende de consentimento.
- `#amizades` — lista amigos e pedidos recebidos/enviados.
- `#aceitaramizade <id>` — confirma amizade nos dois perfis.
- `#recusaramizade <id>` — recusa pedido recebido.
- `#removeramigo @pessoa` — remove a relação dos dois lados.

A lista é privada por usuário, persistente e limitada a 50 amizades por perfil; pedidos não criam amizade sem aceite.

## Gestão cooperativa de guildas
- `#guildabanco` — consulta saldo e maiores contribuições.
- `#guildadoar <valor>` — deposita moedas pessoais na tesouraria.
- `#guildasacar <valor>` — saque exclusivo do líder.
- `#guildaexpulsar @pessoa` — remove membro, exclusivo do líder.
- `#guildaliderar @pessoa` — transfere a liderança a um membro.

A tesouraria é persistente; depósitos registram contribuições e os comandos de gestão validam o cargo do líder.

## Gestão de lembretes
- `#lembrete 30m texto` — cria lembrete e retorna um ID rastreável.
- `#meuslembretes` — lista seus lembretes pendentes, destino e prazo restante.
- `#cancelarlembrete L00001` — cancela apenas um lembrete seu.
- `#adiarlembrete L00001 2h` — reagenda o aviso a partir de agora.

IDs persistentes também são atribuídos automaticamente a lembretes antigos; cada usuário mantém no máximo cinco lembretes e o prazo permitido é de 1 minuto a 7 dias.

Recursos de IA generativa, boas-vindas com foto, conversão de figurinha para imagem e renomeação de pacote não são anunciados como implementados.
