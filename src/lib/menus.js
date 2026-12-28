// ============================================================
// 🏰 MENUS — conteúdo e desenho dos menus. Sem WhatsApp aqui.
// ------------------------------------------------------------
// Cada item é [comando, descrição, emoji]. O PRIMEIRO termo do comando precisa
// existir de verdade, e todo comando visível precisa estar em algum menu
// (os testes conferem os dois). Visual em src/ui/whatsapp.js.
// Botões: no máximo 3 por mensagem. Menus longos usam listagem compacta;
// ============================================================
const { painel, topo, separador, linha, base } = require('../ui/whatsapp')

// Categorias do menu principal: [número, chave, emoji, nome, resumo]
const CATEGORIAS = [
    [1, 'minijogos', '🎮', 'Jogos / Minijogos', 'partidas rápidas, desafios e placares'],
    [2, 'rpg', '⚔️', 'RPG', 'personagem, pets, clãs, dungeons e batalhas'],
    [3, 'economia', '🪙', 'Economia do jogo', 'daily, banco, loja e moedas virtuais'],
    [4, 'midia', '🖼️', 'Figurinhas', 'stickers, conversões e pacotes de mídia'],
    [5, 'reacoes', '💞', 'Reações / Anime', 'interações sociais e perfil'],
    [6, 'downloads', '📥', 'Downloads / Mídia', 'conteúdo permitido, limites e conversões'],
    [7, 'ia', '🤖', 'IA interativa', 'conversa, resumo, tradução e criação'],
    [8, 'admin', '🛡️', 'Grupo divertido / Admin', 'welcome, proteção, avisos e atividade'],
    [9, 'brincadeiras', '🎭', 'Brincadeiras', 'verdade, desafio, roleta e quizzes'],
    [10, 'dono', '👑', 'Dono / Premium / VIP', 'planos, aluguel e controles do bot'],
    [11, 'ferramentas', '🧰', 'Utilidades leves', 'ajuda, status e ferramentas rápidas']
]

const MENUS = {
    principal: {
        titulo: 'MENU PRINCIPAL',
        itens: CATEGORIAS.map(([n, chave, emoji, nome]) => [`menu ${chave}`, `*${n}* ${emoji} ${nome}`]),
        rapidos: CATEGORIAS.map(([n, chave, emoji, nome]) => [`${emoji} ${nome}`, `menu ${chave}`])
    },
    brincadeiras: {
        titulo: '🎭 DIVERSÃO', pai: 'principal',
        grupos: [
            ['Verdade e opinião', [['verdadeoudesafio', 'verdade ou desafio', '🎭'], ['verdade', 'pergunta de verdade', '💬'], ['desafio', 'desafio leve', '🎯'], ['eununca', 'eu nunca...', '🙈'], ['provavel', 'quem é mais provável?', '👉'], ['escolha', 'você prefere?', '⚖️'], ['pergunta', 'puxa assunto', '❓']]],
            ['Quiz e adivinhação', [['quiz', 'pergunta rápida', '🧠'], ['resp A', 'responde o quiz', '✍️'], ['adivinhequem', 'quem sou eu?', '🕵️'], ['dica', 'mais uma dica', '💡'], ['chute', 'seu palpite', '🗣️'], ['desistir', 'revela a resposta (admin)', '🏳️']]],
            ['Mistério e criação', [['detetive', 'resolva o caso', '🔎'], ['pista', 'mais uma pista', '🧩'], ['acusar', 'aponta o culpado', '👮'], ['historia', 'história coletiva', '📖']]],
            ['Roleta e sorte', [['roleta', 'roleta de atividades', '🎡'], ['desafiorapido', 'desafio relâmpago', '⚡'], ['bola', 'bola 8 mágica', '🎱'], ['chance', 'qual a chance?', '📊'], ['nota', 'dá uma nota', '📝'], ['sorte', 'sua sorte de hoje', '🔮'], ['ship', 'combina um casal', '💘']]],
            ['Para animar', [['piada', 'conta uma piada', '😄'], ['curiosidade', 'você sabia?', '🤓'], ['elogio', 'elogia alguém', '💐'], ['frase', 'frase do dia', '🌟'], ['brincadeiras', 'abre este menu', '📚']]],
            ['Dinâmicas sociais', [['rodadeperguntas','Abre roda de perguntas e respostas para o grupo.','🎭'],['rodaparticipar','Entra na roda de perguntas aberta.','🎭'],['rodainiciar','Sorteia participante para iniciar a roda.','🎭'],['rodavotar','Registra resposta curta na roda em andamento.','🎭'],['rodaresultado','Mostra respostas registradas na roda do grupo.','🎭'],['bingogrupo','Cria bingo de grupo com lista de participantes.','🎭'],['bingoparticipar','Inscreve usuário no bingo com inscrições abertas.','🎭'],['bingosortear','Sorteia número de bingo pelo criador.','🎭'],['bingoresultado','Mostra números sorteados e total de inscritos.','🎭'],['amigosecretocriar','Abre inscrições para amigo secreto do grupo.','🎭'],['amigosecretoparticipar','Inscreve participante no amigo secreto.','🎭'],['amigosecretosortear','Sorteia pares de amigo secreto com três ou mais pessoas.','🎭'],['amigosecretolista','Consulta no grupo o par individual sorteado.','🎭'],['duplacriar','Abre lista de participantes para sorteio de duplas.','🎭'],['duplaparticipar','Entra na lista de participantes de duplas.','🎭'],['duplasorteio','Sorteia duplas sem repetir participante na mesma rodada.','🎭'],['desafiogrupo','Cria desafio social para o grupo participar.','🎭'],['desafioparticipar','Registra participação no desafio social aberto.','🎭'],['desafiosorteio','Sorteia destaque entre participantes e concede prêmio virtual.','🎭'],['desafioranking','Mostra quantidade de participantes do desafio atual.','🎭']]]
        , ['Dinâmicas coletivas', [['equipediversaocriar', "Cria equipe para brincadeiras com nome, tema e limite de integrantes.", '🎭'],['equipesdiversao', "Lista equipes de brincadeiras cadastradas neste grupo.", '🎭'],['equipediversaover', "Consulta integrantes e tema de uma equipe de brincadeiras.", '🎭'],['equipediversaoentrar', "Adiciona participante a equipe de brincadeiras com vaga disponível.", '🎭'],['equipediversaoencerrar', "Encerra equipe de brincadeiras e registra seu resultado.", '🎭'],['cacatesourocriar', "Cria caça ao tesouro com pistas numeradas e solução reservada.", '🎭'],['cacastouros', "Lista caças ao tesouro ativas neste grupo.", '🎭'],['cacatesourover', "Consulta pista liberada e estado de uma caça ao tesouro.", '🎭'],['cacatesouroetapa', "Libera próxima pista e registra avanço da caça ao tesouro.", '🎭'],['cacatesourofinalizar', "Finaliza caça ao tesouro e registra participante vencedor.", '🎭'],['salatriviacriar', "Abre sala de trivia com tema, quantidade de perguntas e anfitrião.", '🎭'],['salastrivia', "Lista salas de trivia abertas para participação.", '🎭'],['salatriviaver', "Consulta tema, participantes e estado de uma sala de trivia.", '🎭'],['salatriviaparticipar', "Registra participante em sala de trivia com vagas disponíveis.", '🎭'],['salatriviaencerrar', "Encerra sala de trivia e consolida pontuação dos participantes.", '🎭'],['concursocriar', "Cria concurso de mídia com tema, regras e período de inscrição.", '🎭'],['concursos', "Lista concursos de mídia abertos e seus prazos.", '🎭'],['concursover', "Consulta regras e inscrições de um concurso de mídia.", '🎭'],['concursoparticipar', "Inscreve participante em concurso de mídia com referência enviada.", '🎭'],['concursoencerrar', "Encerra concurso de mídia e registra resultado informado pelo organizador.", '🎭']]]
            ,['Lote 24 — brincadeiras', [['l24brincadeirasdesafiotematicocriar', 'Cria desafios temáticos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasdesafiotematicocriar <título> | <detalhes>.', '✨'], ['l24brincadeirasdesafiotematicolistar', 'Lista desafios temáticos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasdesafiotematicolistar [estado].', '✨'], ['l24brincadeirasdesafiotematicover', 'Consulta detalhes de desafios temáticos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasdesafiotematicover <id>.', '✨'], ['l24brincadeirasdesafiotematicoeditar', 'Edita desafios temáticos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasdesafiotematicoeditar <id> <campo> <valor>.', '✨'], ['l24brincadeirasrodaopinioescriar', 'Cria rodas de opinião com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasrodaopinioescriar <título> | <detalhes>.', '✨'], ['l24brincadeirasrodaopinioeslistar', 'Lista rodas de opinião com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasrodaopinioeslistar [estado].', '✨'], ['l24brincadeirasrodaopinioesver', 'Consulta detalhes de rodas de opinião com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasrodaopinioesver <id>.', '✨'], ['l24brincadeirasrodaopinioeseditar', 'Edita rodas de opinião com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasrodaopinioeseditar <id> <campo> <valor>.', '✨'], ['l24brincadeirasduelocriativocriar', 'Cria duelos criativos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasduelocriativocriar <título> | <detalhes>.', '✨'], ['l24brincadeirasduelocriativolistar', 'Lista duelos criativos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasduelocriativolistar [estado].', '✨'], ['l24brincadeirasduelocriativover', 'Consulta detalhes de duelos criativos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasduelocriativover <id>.', '✨'], ['l24brincadeirasduelocriativoeditar', 'Edita duelos criativos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasduelocriativoeditar <id> <campo> <valor>.', '✨'], ['l24brincadeirashistoriacoletivacriar', 'Cria histórias coletivas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirashistoriacoletivacriar <título> | <detalhes>.', '✨'], ['l24brincadeirashistoriacoletivalistar', 'Lista histórias coletivas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirashistoriacoletivalistar [estado].', '✨'], ['l24brincadeirashistoriacoletivaver', 'Consulta detalhes de histórias coletivas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirashistoriacoletivaver <id>.', '✨'], ['l24brincadeirashistoriacoletivaeditar', 'Edita histórias coletivas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirashistoriacoletivaeditar <id> <campo> <valor>.', '✨'], ['l24brincadeirasvotacaorelampagocriar', 'Cria votações relâmpago com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasvotacaorelampagocriar <título> | <detalhes>.', '✨'], ['l24brincadeirasvotacaorelampagolistar', 'Lista votações relâmpago com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasvotacaorelampagolistar [estado].', '✨'], ['l24brincadeirasvotacaorelampagover', 'Consulta detalhes de votações relâmpago com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasvotacaorelampagover <id>.', '✨'], ['l24brincadeirasvotacaorelampagoeditar', 'Edita votações relâmpago com validação, isolamento por grupo e trilha de auditoria. Uso: #l24brincadeirasvotacaorelampagoeditar <id> <campo> <valor>.', '✨']]]],
        botoes: [{ text: '🎭 Verdade/Desafio', id: 'verdadeoudesafio' }, { text: '🧠 Quiz', id: 'quiz' }]
    },
    minijogos: {
        titulo: '🎮 MENU DE MINIJOGOS', pai: 'principal',
        intro: 'Digite o nome do jogo para abrir a sala. Outros mandam *{p}jogo entrar*; o dono, *{p}jogo iniciar*.',
        grupos: [
            ['Tabuleiro e cartas', [['velha', 'jogo da velha', '❌'], ['ligue4', 'ligue 4', '🔴'], ['batalha', 'batalha naval', '🚢'], ['memoria', 'jogo da memória', '🧠'], ['21', 'blackjack', '🃏'], ['pedir', '21: mais uma carta', '➕'], ['parar', '21: para', '✋']]],
            ['Palavras e números', [['forca', 'forca', '🔤'], ['anagrama', 'palavras embaralhadas', '🔀'], ['adivinha', 'adivinhe o número', '🔢'], ['maratona', 'quiz em 5 rodadas', '🏃']]],
            ['Galera', [['impostor', 'ache o impostor (3+)', '🕵️'], ['corrida', 'corrida maluca', '🏁']]],
            ['Rápidos', [['ppt', 'pedra, papel, tesoura', '✊'], ['pptls', '+ lagarto e Spock', '🖖']]],
            ['Placar', [['rankjogos', 'ranking dos jogos', '🏆'], ['jogos', 'abre este menu', '📚']]],
            ['Jogos premiados', [['caixamisterio','Abre baú diário com recompensa aleatória limitada.','🎮'],['roletarecompensa','Gira roleta diária de XP e moedas virtuais.','🎮'],['quizpremiado','Inicia pergunta relâmpago com prêmio por acerto.','🎮'],['memoriaflash','Exibe sequência curta para memorizar e responder.','🎮'],['memoriaresponder','Valida resposta da rodada de memória ativa.','🎮'],['numerosecreto','Gera número secreto de 1 a 20 para adivinhação.','🎮'],['numeropalpite','Envia palpite para o número secreto em andamento.','🎮'],['matematicarelampago','Gera conta de multiplicação com tempo limitado.','🎮'],['matematicaresponder','Confere resposta da rodada matemática ativa.','🎮'],['palavraoculta','Inicia palavra oculta com letras removidas.','🎮'],['palavraresponder','Confere palavra enviada na rodada ativa.','🎮'],['desafiodiario','Abre desafio diário de participação em minijogos.','🎮'],['desafioresgatar','Resgata prêmio do desafio diário após participação.','🎮'],['dueloquiz','Inicia pergunta de conhecimento com tempo limitado.','🎮'],['dueloquizresponder','Confere resposta da pergunta de conhecimento ativa.','🎮'],['ranksemanal','Mostra ranking de XP acumulado como placar semanal.','🎮'],['recordespessoais','Consulta os melhores resultados de progressão do jogador.','🎮'],['jogosrecompensas','Explica regras e limites das recompensas dos minijogos.','🎮'],['jogosstatus','Consulta status resumido das recompensas do grupo.','🎮'],['jogosresgatar','Explica quais prêmios são creditados automaticamente.','🎮']]]
        , ['Competições e temporadas', [['desafiosemanalcriar', "Cria desafio semanal com meta de partidas e recompensa em moedas virtuais.", '🏆'],['desafiossemanais', "Lista desafios semanais ativos e seus objetivos.", '🏆'],['desafiosemanalver', "Consulta progresso individual em um desafio semanal.", '🏆'],['desafiosemanalentrar', "Inscreve jogador em desafio semanal e registra participação.", '🏆'],['desafiosemanalencerrar', "Encerra desafio semanal e consolida participantes registrados.", '🏆'],['chefemundialinvocar', "Abre evento de chefe mundial com vida, nível e janela de participação.", '🏆'],['chefesmundiais', "Lista eventos de chefes mundiais abertos e encerrados.", '🏆'],['chefemundialver', "Consulta vida, dano acumulado e participantes de chefe mundial.", '🏆'],['chefemundialparticipar', "Registra jogador no evento de chefe mundial antes do combate.", '🏆'],['chefemundialencerrar', "Encerra evento de chefe mundial e registra o resultado coletivo.", '🏆'],['temporadacriar', "Cria temporada competitiva com período e pontuação inicial.", '🏆'],['temporadasjogos', "Lista temporadas competitivas de minijogos.", '🏆'],['temporadaver', "Consulta classificação e duração de uma temporada de jogos.", '🏆'],['temporadaentrar', "Inscreve jogador em temporada competitiva de minijogos.", '🏆'],['temporadafinalizar', "Finaliza temporada e congela a classificação registrada.", '🏆'],['copacriar', "Cria copa de minijogos com formato e número máximo de participantes.", '🏆'],['copasminijogos', "Lista copas de minijogos abertas para inscrição.", '🏆'],['copaver', "Consulta chave, participantes e rodada de uma copa.", '🏆'],['copainscrever', "Inscreve jogador em copa de minijogos com vaga disponível.", '🏆'],['copaencerrar', "Encerra copa de minijogos e registra classificação final.", '🏆']]]
            ,['Lote 24 — minijogos', [['l24minijogosquizpersonalizadocriar', 'Cria quizzes personalizados com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogosquizpersonalizadocriar <título> | <detalhes>.', '✨'], ['l24minijogosquizpersonalizadolistar', 'Lista quizzes personalizados com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogosquizpersonalizadolistar [estado].', '✨'], ['l24minijogosquizpersonalizadover', 'Consulta detalhes de quizzes personalizados com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogosquizpersonalizadover <id>.', '✨'], ['l24minijogosquizpersonalizadoeditar', 'Edita quizzes personalizados com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogosquizpersonalizadoeditar <id> <campo> <valor>.', '✨'], ['l24minijogostorneiorelampagocriar', 'Cria torneios relâmpago com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogostorneiorelampagocriar <título> | <detalhes>.', '✨'], ['l24minijogostorneiorelampagolistar', 'Lista torneios relâmpago com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogostorneiorelampagolistar [estado].', '✨'], ['l24minijogostorneiorelampagover', 'Consulta detalhes de torneios relâmpago com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogostorneiorelampagover <id>.', '✨'], ['l24minijogostorneiorelampagoeditar', 'Edita torneios relâmpago com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogostorneiorelampagoeditar <id> <campo> <valor>.', '✨'], ['l24minijogosmissaodiariacriar', 'Cria missões diárias com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogosmissaodiariacriar <título> | <detalhes>.', '✨'], ['l24minijogosmissaodiarialistar', 'Lista missões diárias com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogosmissaodiarialistar [estado].', '✨'], ['l24minijogosmissaodiariaver', 'Consulta detalhes de missões diárias com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogosmissaodiariaver <id>.', '✨'], ['l24minijogosmissaodiariaeditar', 'Edita missões diárias com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogosmissaodiariaeditar <id> <campo> <valor>.', '✨'], ['l24minijogosduelopontoscriar', 'Cria duelos por pontos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogosduelopontoscriar <título> | <detalhes>.', '✨'], ['l24minijogosduelopontoslistar', 'Lista duelos por pontos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogosduelopontoslistar [estado].', '✨'], ['l24minijogosduelopontosver', 'Consulta detalhes de duelos por pontos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogosduelopontosver <id>.', '✨'], ['l24minijogosduelopontoseditar', 'Edita duelos por pontos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogosduelopontoseditar <id> <campo> <valor>.', '✨'], ['l24minijogospalpiteesportivocriar', 'Cria palpites recreativos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogospalpiteesportivocriar <título> | <detalhes>.', '✨'], ['l24minijogospalpiteesportivolistar', 'Lista palpites recreativos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogospalpiteesportivolistar [estado].', '✨'], ['l24minijogospalpiteesportivover', 'Consulta detalhes de palpites recreativos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogospalpiteesportivover <id>.', '✨'], ['l24minijogospalpiteesportivoeditar', 'Edita palpites recreativos com validação, isolamento por grupo e trilha de auditoria. Uso: #l24minijogospalpiteesportivoeditar <id> <campo> <valor>.', '✨']]]],
        botoes: [{ text: '❌ Velha', id: 'velha' }, { text: '🔤 Forca', id: 'forca' }]
    },
    rpg: {
        titulo: '⚔️ MENU RPG',
        pai: 'principal',
        grupos: [
            ['🧙 Herói', [['menu personagem', 'ficha, atributos, habilidades, descanso'], ['menu inventario', 'mochila, equipamentos e itens'], ['menu pets', 'seus companheiros']]],
            ['⚔️ Aventura', [['menu combate', 'caçar, chefes e poções em luta'], ['menu dungeons', 'masmorras'], ['menu exploracao', 'áreas, exploração e missões']]],
            ['💰 Economia', [['menu loja', 'comprar e vender'], ['menu economia', 'trabalho, diário e moedas'], ['menu profissoes', 'fabricação e aprimoramento']]],
            ['🤝 Social', [['duelo', 'desafia um jogador'], ['guilda', 'guildas'], ['guildabanco', 'consulta tesouraria e contribuições'], ['guildadoar', 'contribui com moedas'], ['guildasacar', 'líder saca do banco'], ['guildaexpulsar', 'líder remove membro'], ['guildaliderar', 'transfere liderança'], ['menu guildaadmin', 'recrutamento e cargos'], ['menu guildafinancas', 'metas, extrato e armazém'], ['menu guildaeventos', 'eventos e tarefas'], ['menu guildacomunidade', 'avisos e atividade'], ['menu guildadiplomacia', 'perfil e alianças'], ['conquistas', 'suas conquistas'], ['npcs', 'NPCs e pedidos'], ['enviaritem', 'reserva e envia itens a outro jogador'], ['itenspendentes', 'lista envios aguardando resposta'], ['aceitaritem', 'recebe item enviado'], ['recusaritem', 'recusa e devolve item'], ['cancelaritem', 'cancela envio ainda pendente']]],
            ['Torneios e temporadas', [['torneiocriar','Cria torneio de RPG no grupo com inscrições abertas.','🏆'],['torneios','Lista torneios ainda ativos no grupo atual.','🏆'],['torneioentrar','Inscreve personagem em torneio pelo ID.','🏆'],['torneiostatus','Consulta estado, rodada e participantes do torneio.','🏆'],['torneiocancelar','Cancela torneio aberto criado pelo próprio usuário.','🏆'],['torneioiniciar','Gera chaves iniciais para torneio com dois ou mais inscritos.','🏆'],['torneioproxima','Avança rodada e registra vencedores do torneio.','🏆'],['torneioresultado','Mostra rodadas e vencedores registrados.','🏆'],['torneioranking','Lista campeões dos torneios encerrados.','🏆'],['temporadastatus','Consulta temporada competitiva do grupo.','🏆'],['temporadainiciar','Inicia temporada com duração de 1 a 90 dias (admin).','🏆'],['temporadaencerrar','Encerra temporada ativa (admin).','🏆'],['temporadapremios','Mostra participação e informações de premiação da temporada.','🏆'],['desafioxp','Desafia usuário para disputa amistosa por XP virtual.','🏆'],['desafiomoedas','Desafia usuário para disputa amistosa por moedas virtuais.','🏆'],['desafiospendentes','Lista desafios recebidos e enviados ainda pendentes.','🏆'],['desafioaceitar','Aceita desafio recebido e aplica a recompensa declarada.','🏆'],['desafiorecusar','Recusa desafio recebido sem movimentar moedas.','🏆'],['desafiocancelar','Cancela desafios enviados ainda pendentes.','🏆'],['duelorevanche','Mostra como iniciar revanche sem alterar resultado anterior.','🏆']]]
        , ['Oficina, missões e treino', [['receitacriar', "Cadastra receita de crafting com materiais e quantidade produzida.", '⚒️'],['receitasoficina', "Lista receitas de crafting disponíveis para consulta.", '⚒️'],['receitacraftver', "Consulta materiais, nível exigido e resultado de uma receita.", '⚒️'],['receitaeditar', "Atualiza materiais ou rendimento de uma receita de crafting.", '⚒️'],['receitaarquivar', "Arquiva receita de crafting que não deve mais ser utilizada.", '⚒️'],['ordemcraftcriar', "Abre ordem de fabricação com item, quantidade e solicitante.", '⚒️'],['ordenscraft', "Lista ordens de fabricação abertas e em execução.", '⚒️'],['ordemcraftver', "Consulta materiais, etapa e responsável de uma ordem de fabricação.", '⚒️'],['ordemcraftetapa', "Avança etapa de produção e registra observação da ordem.", '⚒️'],['ordemcraftconcluir', "Conclui ordem de fabricação após validar a entrega registrada.", '⚒️'],['guildamissaocriar', "Cria missão de guilda com objetivo, prazo e recompensa virtual.", '⚒️'],['guildamissoes', "Lista missões de guilda disponíveis e em andamento.", '⚒️'],['guildamissaover', "Consulta objetivo, participantes e progresso de missão de guilda.", '⚒️'],['guildamissaoeditar', "Atualiza objetivo ou prazo de missão de guilda.", '⚒️'],['guildamissaoconcluir', "Registra conclusão de missão de guilda e entrega recompensa virtual configurada.", '⚒️'],['pettreinar', "Registra sessão de treino de pet com habilidade e duração.", '⚒️'],['pettreinos', "Lista sessões de treino de pet do jogador.", '⚒️'],['pettreinaver', "Consulta habilidade, duração e resultado de treino de pet.", '⚒️'],['pettreinoeditar', "Ajusta habilidade ou observação de uma sessão de treino de pet.", '⚒️'],['pettreinoconcluir', "Conclui treino de pet e registra experiência de companheiro.", '⚒️']]]],
        rapidos: [['🧙 Personagem', 'menu personagem'], ['🎒 Inventário', 'menu inventario'], ['🐾 Pets', 'menu pets'], ['⚔️ Combate', 'menu combate'], ['🏰 Dungeons', 'menu dungeons'], ['🗺️ Exploração', 'menu exploracao'], ['🏪 Loja', 'menu loja'], ['💰 Economia', 'menu economia'], ['⚒️ Profissões', 'menu profissoes'], ['🤝 Duelo/Guilda', 'menu social']],
        botoes: [{ text: '🧙 Ficha', id: 'ficha' }]
    },
    guildaadmin: { titulo: '🏰 GESTÃO E RECRUTAMENTO', pai: 'rpg', grupos: [['🏰 GESTÃO E RECRUTAMENTO', [['guildaconvidar', 'convida jogador', '🏰'], ['guildaconvites', 'lista convites', '🏰'], ['guildaaceitarconvite', 'aceita convite', '🏰'], ['guildarecusarconvite', 'recusa convite', '🏰'], ['guildacancelarconvite', 'cancela convite', '🏰'], ['guildacandidatar', 'candidata-se', '🏰'], ['guildacandidaturas', 'lista candidaturas', '🏰'], ['guildaaprovar', 'aprova candidatura', '🏰'], ['guildareprovar', 'reprova candidatura', '🏰'], ['guildasuspender', 'suspende membro', '🏰'], ['guildareativar', 'reativa membro', '🏰'], ['guildaexpulsos', 'histórico de expulsões', '🏰'], ['guildaregras', 'consulta regras', '🏰'], ['guildadefinirregras', 'define regras', '🏰'], ['guildacargos', 'lista cargos', '🏰'], ['guildaatribuircargo', 'atribui cargo', '🏰'], ['guildarevogarcargo', 'remove cargo', '🏰'], ['guildapermissoes', 'consulta permissões', '🏰'], ['guildadefinirpermissao', 'altera permissão', '🏰']]]] },
    guildafinancas: { titulo: '🏦 FINANÇAS E ARMAZÉM', pai: 'rpg', grupos: [['🏦 FINANÇAS E ARMAZÉM', [['guildahistorico', 'auditoria da guilda', '🏰'], ['guildaextrato', 'movimentações do banco', '🏰'], ['guildacontribuicoes', 'contribuições por membro', '🏰'], ['guildameta', 'cria meta financeira', '🏰'], ['guildametas', 'lista metas', '🏰'], ['guildadoarmeta', 'contribui para meta', '🏰'], ['guildaencerrarmeta', 'encerra meta', '🏰'], ['guildaarmazem', 'consulta armazém', '🏰'], ['guildadoaritem', 'deposita item', '🏰'], ['guildaretiraritem', 'retira item', '🏰'], ['guildalogitens', 'log de itens', '🏰']]]] },
    guildaeventos: { titulo: '📅 EVENTOS E TAREFAS', pai: 'rpg', grupos: [['📅 EVENTOS E TAREFAS', [['guildaevento', 'agenda evento', '🏰'], ['guildaeventos', 'lista eventos', '🏰'], ['guildaconfirmar', 'confirma presença', '🏰'], ['guildaencerrar', 'encerra evento', '🏰'], ['guildatarefa', 'cria tarefa', '🏰'], ['guildatarefas', 'lista tarefas', '🏰'], ['guildaconcluir', 'envia tarefa concluída', '🏰'], ['guildaverificar', 'aprova tarefa', '🏰'], ['guildacancelartarefa', 'cancela tarefa', '🏰']]]] },
    guildacomunidade: { titulo: '📣 COMUNIDADE E PERFIL', pai: 'rpg', grupos: [['📣 COMUNIDADE E PERFIL', [['guildaanunciar', 'publica comunicado', '🏰'], ['guildaavisos', 'mural da guilda', '🏰'], ['guildaatividade', 'consulta atividade', '🏰'], ['guildaranking', 'ranking interno', '🏰'], ['guildaperfil', 'perfil público', '🏰'], ['guildaeditar', 'edita descrição', '🏰']]]] },
    guildadiplomacia: { titulo: '🤝 DIPLOMACIA', pai: 'rpg', grupos: [['🤝 DIPLOMACIA', [['guildaalianca', 'propõe aliança', '🏰'], ['guildaaliancas', 'lista alianças', '🏰'], ['guildaaceitaralianca', 'aceita proposta', '🏰'], ['guildarecusaralianca', 'recusa proposta', '🏰'], ['guildadesfazeralianca', 'desfaz aliança', '🏰']]]] },
    personagem: {
        titulo: '🧙 PERSONAGEM', pai: 'rpg',
        itens: [['criar', 'cria seu herói (12 classes · 12 raças)'], ['personagem', 'central do herói com todas as seções'], ['ficha', 'sua ficha'], ['racas', 'as 12 raças (ex.: racas elfo)'], ['raca', 'escolhe/troca sua raça'], ['classe', 'detalhes de uma classe (ex.: classe monge)'], ['atributos', 'atributos e pontos livres'], ['distribuir', 'gasta pontos (ex.: distribuir força 2)'], ['habilidades', 'habilidades e passivas da classe'], ['classes', 'lista de classes'], ['descansar', 'recupera 100% de vida e mana (a cada 10 min)'], ['perfil', 'perfil completo']],
        rapidos: [['🧙 Central', 'personagem'], ['🧙 Ficha', 'ficha'], ['📊 Atributos', 'atributos'], ['✨ Habilidades', 'habilidades'], ['🏛️ Classes', 'classes'], ['🧬 Raças', 'racas'], ['😴 Descansar', 'descansar'], ['👤 Perfil', 'perfil']]
    },
    inventario: {
        titulo: '🎒 INVENTÁRIO E EQUIPAMENTOS', pai: 'rpg',
        itens: [['inventario', 'sua mochila (ou inventario pocoes)'], ['equipamentos', 'o que você veste e bônus'], ['equipar', 'equipa um item'], ['desequipar', 'guarda um equipamento'], ['comparar', 'compara um item com o que você veste'], ['usar', 'usa poção/pergaminho/ovo'], ['pocoes', 'suas poções']],
        rapidos: [['🎒 Mochila', 'inventario'], ['🛡️ Equipamentos', 'equipamentos'], ['🔧 Equipar', 'equipar'], ['🧤 Desequipar', 'desequipar'], ['🧪 Usar item', 'usar'], ['🧪 Poções', 'pocoes']]
    },
    loja: {
        titulo: '🏪 LOJA', pai: 'rpg',
        intro: 'Categorias: armas, armaduras, acessorios, pocoes, exclusivos, pergaminhos, materiais, especiais. Filtros: classe, raridade e slot — *{p}loja armaduras raro capacete*.',
        itens: [['loja', 'categorias da loja'], ['item', 'detalhes de um item (ex.: item espada de ferro)'], ['comprar', 'compra (ex.: comprar pocao-vida-m 3)'], ['vender', 'vende (ex.: vender osso 2 · vender tudo)'],['mercadocatalogo','Lista anúncios disponíveis no mercado do RPG.'],['mercadopublicar','Publica item do inventário com preço em moedas virtuais.'],['mercadoanuncios','Lista os anúncios ativos do mercado.'],['mercadoofertar','Envia oferta de preço para um anúncio específico.'],['mercadoofertas','Lista ofertas recebidas nos seus anúncios.'],['mercadoaceitar','Compra anúncio pelo ID e transfere item e moedas.'],['mercadorecusar','Remove oferta recebida de um anúncio seu.'],['mercadoretirar','Retira anúncio e devolve o item reservado ao inventário.'],['mercadocomprar','Compra anúncio ativo pelo ID.'],['mercadovender','Mostra instruções de venda com reserva de inventário.'],['mercadomeus','Lista anúncios próprios e situação de cada um.'],['mercadobuscar','Busca anúncios pelo nome do item.'],['mercadohistorico','Consulta transações e anúncios anteriores do jogador.'],['mercadoreputacao','Mostra vendas concluídas registradas pelo mercado.'],['mercadodenunciar','Denuncia anúncio com ID e justificativa para revisão.'],['mercadobloquear','Bloqueia usuário de interações no mercado.'],['mercadodesbloquear','Remove usuário da lista de bloqueio do mercado.'],['mercadotaxa','Consulta taxa aplicada às vendas concluídas.'],['mercadolimite','Consulta limite de anúncios e faixa de preço.'],['mercadoregras','Mostra regras de escrow, itens e moedas virtuais.'], ['leilaocriar', "Publica leilão de item com lance inicial e prazo definido."], ['leiloesativos', "Lista leilões de itens ainda abertos no mercado virtual."], ['leilaover', "Consulta lance atual, vendedor e prazo de um leilão."], ['leilaolance', "Registra lance virtual superior no leilão e reserva moedas do participante."], ['leilaofinalizar', "Finaliza leilão e registra vencedor e valor do lance."], ['desejoadd', "Adiciona item desejado à lista pessoal de procura."], ['desejos', "Lista itens desejados e respectivos usuários interessados."], ['desejover', "Consulta detalhes de um item na lista de desejos."], ['desejoeditar', "Atualiza quantidade ou prioridade de um item desejado."], ['desejoremover', "Remove item da lista pessoal de desejos."], ['propostatrocacriar', "Cria proposta de troca com itens oferecidos e solicitados."], ['propostastroca', "Lista propostas de troca pendentes do mercado virtual."], ['propostatrocaver', "Consulta itens, partes e estado de uma proposta de troca."], ['propostatrocaaceitar', "Aceita proposta de troca após validar os dois inventários."], ['propostatrocacancelar', "Cancela proposta de troca e libera os itens reservados."], ['colecaoadd', "Registra coleção temática e os itens que faltam completar."], ['colecoes', "Lista coleções pessoais e progresso de conclusão."], ['colecaover', "Consulta itens reunidos e faltantes em uma coleção."], ['colecaoeditar', "Atualiza lista de itens de uma coleção temática."], ['colecaoarquivar', "Arquiva coleção concluída ou abandonada sem apagar o histórico."]
            ,['l24trocaslojavitrinecriar', 'Cria vitrines da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojavitrinecriar <título> | <detalhes>.'], ['l24trocaslojavitrinelistar', 'Lista vitrines da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojavitrinelistar [estado].'], ['l24trocaslojavitrinever', 'Consulta detalhes de vitrines da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojavitrinever <id>.'], ['l24trocaslojavitrineeditar', 'Edita vitrines da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojavitrineeditar <id> <campo> <valor>.'], ['l24trocaslojacupomcriar', 'Cria cupons da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojacupomcriar <título> | <detalhes>.'], ['l24trocaslojacupomlistar', 'Lista cupons da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojacupomlistar [estado].'], ['l24trocaslojacupomver', 'Consulta detalhes de cupons da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojacupomver <id>.'], ['l24trocaslojacupomeditar', 'Edita cupons da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojacupomeditar <id> <campo> <valor>.'], ['l24trocaslojavipcriar', 'Cria benefícios VIP da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojavipcriar <título> | <detalhes>.'], ['l24trocaslojaviplistar', 'Lista benefícios VIP da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojaviplistar [estado].'], ['l24trocaslojavipver', 'Consulta detalhes de benefícios VIP da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojavipver <id>.'], ['l24trocaslojavipeditar', 'Edita benefícios VIP da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojavipeditar <id> <campo> <valor>.'], ['l24trocaslojapedidocriar', 'Cria pedidos da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojapedidocriar <título> | <detalhes>.'], ['l24trocaslojapedidolistar', 'Lista pedidos da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojapedidolistar [estado].'], ['l24trocaslojapedidover', 'Consulta detalhes de pedidos da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojapedidover <id>.'], ['l24trocaslojapedidoeditar', 'Edita pedidos da loja com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojapedidoeditar <id> <campo> <valor>.'], ['l24trocaslojarecompensacriar', 'Cria recompensas resgatáveis com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojarecompensacriar <título> | <detalhes>.'], ['l24trocaslojarecompensalistar', 'Lista recompensas resgatáveis com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojarecompensalistar [estado].'], ['l24trocaslojarecompensaver', 'Consulta detalhes de recompensas resgatáveis com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojarecompensaver <id>.'], ['l24trocaslojarecompensaeditar', 'Edita recompensas resgatáveis com validação, isolamento por grupo e trilha de auditoria. Uso: #l24trocaslojarecompensaeditar <id> <campo> <valor>.']],
        rapidos: [['🏪 Loja', 'loja'], ['⚔️ Armas', 'loja armas'], ['🛡️ Armaduras', 'loja armaduras'], ['💍 Acessórios', 'loja acessorios'], ['🧪 Poções', 'loja pocoes'], ['🏆 Exclusivos', 'loja exclusivos'], ['📜 Pergaminhos', 'loja pergaminhos'], ['📦 Materiais', 'loja materiais'], ['🎁 Especiais', 'loja especiais']]
    },
    combate: {
        titulo: '⚔️ COMBATE', pai: 'rpg',
        itens: [['cacar', 'caça um monstro (cacar caverna)'], ['chefe', 'enfrenta o chefe da área'], ['atacar', 'ataque básico'], ['habilidade', 'usa habilidade (sem número abre a lista)'], ['usar', 'poção/pergaminho (gasta o turno)'], ['fugir', 'tenta fugir'], ['combate', 'reabre o painel da luta']],
        rapidos: [['🗡️ Caçar', 'cacar'], ['👑 Chefe', 'chefe'], ['⚔️ Painel da luta', 'combate'], ['✨ Habilidades', 'habilidade'], ['🧪 Poções', 'pocoes'], ['😴 Descansar', 'descansar']]
    },
    dungeons: {
        titulo: '🏰 DUNGEONS (MASMORRAS)', pai: 'rpg',
        itens: [['masmorra', 'lista as masmorras'], ['combate', 'reabre a luta em andamento'], ['descansar', 'recupere antes de entrar']],
        intro: 'Entre com *{p}masmorra <nome>*. Os andares seguem sem recuperar vida: prepare poções!',
        rapidos: [['🏰 Masmorras', 'masmorra'], ['⚔️ Painel da luta', 'combate'], ['🧪 Poções', 'pocoes'], ['😴 Descansar', 'descansar']]
    },
    exploracao: {
        titulo: '🗺️ EXPLORAÇÃO', pai: 'rpg',
        itens: [['areas', 'áreas e chefes'], ['npcs', 'personagens e pedidos'], ['falar', 'conversa com um NPC'], ['entregar', 'entrega o pedido'], ['explorar', 'eventos de exploração (5 min)'], ['missoes', 'missões diárias'], ['evento', 'evento do dia']],
        rapidos: [['🗺️ Áreas', 'areas'], ['🧭 Explorar', 'explorar'], ['📜 Missões', 'missoes'], ['🎉 Evento do dia', 'evento']]
    },
    economia: {
        titulo: '🪙 ECONOMIA DO JOGO', pai: 'rpg',
        itens: [['trabalhar', 'ganha moedas e XP (1h)'], ['diario', 'recompensa diária'], ['transferir', 'envia moedas (taxa 5%)'], ['loja', 'loja'], ['vender', 'vende itens'],['vipstatus','Consulta se a assinatura VIP está ativa e sua validade.'],['vipassinar','Compra 30 dias VIP com moedas virtuais do RPG.'],['viprenovar','Renova VIP por 30 dias usando moedas virtuais.'],['vipcancelar','Cancela benefícios VIP pessoais.'],['vipbeneficios','Lista benefícios e condições do plano VIP.'],['vipbonus','Resgata bônus periódico disponível a assinantes VIP.'],['vipexpira','Consulta quando termina o período VIP.'],['viptransferir','Presenteia sete dias VIP a usuário mencionado, mediante taxa.'],['vipcupons','Consulta informações sobre cupons promocionais.'],['vipresgatar','Resgata cupom VIP válido, se houver campanha ativa.'],['economiacarteira','Consulta saldo de moedas na carteira do RPG.'],['economiabanco','Consulta saldo armazenado no banco virtual.'],['economiadepositar','Transfere moedas da carteira para o banco virtual.'],['economiasacar','Retira moedas do banco virtual para a carteira.'],['economiaextrato','Consulta saldo e informações do extrato bancário.'],['economiapoupanca','Reserva moedas na poupança virtual.'],['economiaresgatar','Resgata saldo reservado na poupança.'],['economiainvestir','Reserva moedas em carteira de investimento virtual.'],['economiainvestimentos','Consulta valores reservados em poupança e investimento.'],['economiaregras','Explica regras da economia virtual e ausência de valor real.']],
        rapidos: [['💼 Trabalhar', 'trabalhar'], ['🎁 Diário', 'diario'], ['🏪 Loja', 'loja'], ['🎒 Mochila', 'inventario'], ['🏆 Mais ricos', 'rank moedas']]
    },
    profissoes: {
        titulo: '⚒️ PROFISSÕES E FABRICAÇÃO', pai: 'rpg',
        itens: [['profissoes', 'ferreiro e alquimista'], ['receitas', 'lista de receitas'], ['fabricar', 'fabrica (ex.: fabricar vida-m 3)'], ['aprimorar', 'aprimora equipamentos (+1 a +10)']],
        rapidos: [['⚒️ Profissões', 'profissoes'], ['📖 Receitas', 'receitas'], ['🔨 Aprimorar', 'aprimorar'], ['📦 Materiais', 'loja materiais']]
    },
    pets: {
        titulo: '🐾 PETS', pai: 'rpg',
        itens: [['pets', 'seus pets'], ['pet', 'ativa um pet (ex.: pet lobinho)'], ['alimentar', 'evolui um pet com rações'], ['guardarpet', 'guarda o pet ativo']],
        intro: 'Ovos: *{p}loja especiais* → *{p}usar ovo*. Rações: *{p}loja especiais*.',
        rapidos: [['🐾 Meus pets', 'pets'], ['🥚 Ovos e rações', 'loja especiais'], ['🍖 Evoluir pet', 'alimentar'], ['🧪 Usar ovo', 'usar']]
    },
    social: {
        titulo: '🤝 SOCIAL', pai: 'rpg',
        itens: [['duelo', 'desafia um jogador'], ['aceitar', 'aceita um duelo'], ['recusar', 'recusa um duelo'], ['guilda', 'guildas'], ['conquistas', 'suas conquistas'], ['rank nivel', 'ranking de níveis']],
        rapidos: [['⚔️ Duelo', 'duelo'], ['🏰 Guilda', 'guilda'], ['🏅 Conquistas', 'conquistas'], ['🏆 Ranking', 'rank nivel']]
    },
    dados: {
        titulo: '🎲 MENU DE DADOS', pai: 'principal',
        grupos: [
            ['Dados', [['d4', 'dado de 4', '🔺'], ['d6', 'dado de 6', '🎲'], ['d20', 'dado de 20', '🎯'], ['d100', 'dado de 100', '💯'], ['d8', 'também d10 e d12', '🔷'], ['dado', 'um dado comum', '🎲'], ['rolar 2d6+3', 'rolagem personalizada', '🧮'], ['dados ajuda', 'explica tudo', '📖']]],
            ['Sorteios', [['moeda', 'cara ou coroa', '🪙'], ['sorteio', 'participante ou opções', '🎟️']]]
        ],
        botoes: [{ text: '🎲 d20', id: 'd20' }, { text: '🪙 Moeda', id: 'moeda' }]
    },
    rankings: {
        titulo: '🏆 MENU DE RANKINGS', pai: 'principal',
        grupos: [
            ['Jogadores', [['rankgeral', 'ranking geral', '👑'], ['rankjogos', 'minijogos e vitórias', '🎮'], ['estatisticas', 'seus números', '📊']]],
            ['RPG', [['rank nivel', 'maiores níveis', '⭐'], ['rank moedas', 'mais ricos', '💰'], ['rank vitorias', 'duelos vencidos', '⚔️'], ['rank monstros', 'caçadores', '👹'], ['rank conquistas', 'mais conquistas', '🏅'], ['rank guildas', 'melhores guildas', '🏰']]]
        ],
        botoes: [{ text: '👑 Geral', id: 'rankgeral' }, { text: '🎮 Jogos', id: 'rankjogos' }]
    },
    perfil: {
        titulo: '💞 REAÇÕES, ANIME E PERFIL', pai: 'principal',
        grupos: [
            ['Você', [['perfil', 'perfil completo', '👤'], ['cartao', 'cartão de jogador', '🪪'], ['estatisticas', 'estatísticas', '📊'], ['historico', 'últimas partidas', '🕘']]],
            ['Títulos e conquistas', [['titulos', 'lista de títulos', '🎖️'], ['titulo', 'escolhe um título', '✏️'], ['conquistas', 'conquistas do RPG', '🏅']]],
            ['RPG', [['ficha', 'sua ficha', '🧙'], ['inventario', 'sua mochila', '🎒'], ['guilda', 'sua guilda', '🏰']]],
            ['Interações (marque com @)', [['abraco', 'abraçar', '🤗'], ['tocaaqui', 'toca aqui', '🙏'], ['aplaudir', 'aplaudir', '👏'], ['parabenizar', 'parabenizar', '🎉'], ['amizades', 'sua lista de amigos e pedidos', '👥'], ['solicitaramizade', 'envia pedido de amizade', '🤝'], ['aceitaramizade', 'aceita pedido recebido', '✅'], ['recusaramizade', 'recusa pedido recebido', '↩️'], ['removeramigo', 'remove amizade dos dois perfis', '👋']]],
            ['XP, níveis e objetivos', [['xpstatus','Mostra nível, XP acumulado e progresso até o próximo nível.','⭐'],['xpdiario','Resgata bônus diário de XP e moedas uma vez por dia.','⭐'],['nivelstatus','Consulta requisitos de XP e progresso do personagem.','⭐'],['rankxp','Mostra ranking dos personagens por XP acumulado.','⭐'],['rankstreak','Mostra ranking de sequência de atividade diária.','⭐'],['streakstatus','Consulta a sequência pessoal de resgates diários.','⭐'],['streakresgatar','Resgata recompensa diária e mantém a sequência de dias.','⭐'],['perfilbio','Define uma biografia curta no perfil: texto.','⭐'],['perfilvisibilidade','Define perfil como publico ou privado.','⭐'],['perfilbadge','Equipa selo desbloqueado por nível ou assinatura.','⭐'],['perfilbadges','Lista selos disponíveis e requisitos de desbloqueio.','⭐'],['perfilprogresso','Mostra barra de progresso de XP e próximo nível.','⭐'],['perfilmissao','Gera missão diária individual com objetivo.','⭐'],['perfilmissaoresgatar','Resgata prêmio da missão diária concluída.','⭐'],['perfilbonus','Consulta bônus de XP e moedas habilitados.','⭐'],['perfillimite','Mostra limites de perfil, XP diário e sequência.','⭐'],['perfilmedalhas','Consulta medalhas e selo atualmente equipado.','⭐'],['perfilhistorico','Mostra atividade recente registrada neste módulo.','⭐'],['perfilmeta','Define meta de nível pessoal: 1 a 100.','⭐'],['perfilmetaresgatar','Resgata prêmio ao atingir a meta de nível definida.','⭐']]]
        , ['Identidade, metas e diário', [['amizadesolicitar', "Envia solicitação de amizade para um usuário identificado.", '👤'],['amizadespendentes', "Lista solicitações de amizade recebidas e enviadas.", '👤'],['amizadever', "Consulta estado e data de uma solicitação de amizade.", '👤'],['amizadeaceitar', "Aceita solicitação de amizade pendente pelo identificador.", '👤'],['amizaderecusar', "Recusa solicitação de amizade pendente pelo identificador.", '👤'],['metapessoalcriar', "Cria meta pessoal com prazo e critério mensurável.", '👤'],['metaspessoais', "Lista metas pessoais ativas e concluídas.", '👤'],['metapessoalver', "Consulta progresso, prazo e critério de uma meta pessoal.", '👤'],['metapessoalatualizar', "Atualiza progresso e prazo de uma meta pessoal.", '👤'],['metapessoalconcluir', "Conclui meta pessoal e registra o resultado alcançado.", '👤'],['selocriar', "Registra selo pessoal com nome, critério e evidência textual.", '👤'],['selos', "Lista selos pessoais conquistados ou em avaliação.", '👤'],['selover', "Consulta critério e evidência de um selo pessoal.", '👤'],['seloeditar', "Edita descrição ou evidência de um selo pessoal.", '👤'],['seloremover', "Retira selo pessoal e registra a justificativa.", '👤'],['diariopessoaladd', "Cria entrada privada no diário pessoal do usuário.", '👤'],['diariopessoal', "Lista entradas do diário pessoal sem expor dados de outros usuários.", '👤'],['diariopessoalver', "Lê entrada do diário pessoal pertencente ao próprio usuário.", '👤'],['diariopessoaleditar', "Edita entrada do diário pessoal do próprio usuário.", '👤'],['diariopessoalapagar', "Arquiva entrada do diário pessoal do próprio usuário.", '👤']]]
            ,['Lote 24 — perfil', [['l24perfilperfiltitulocriar', 'Cria títulos de perfil com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfiltitulocriar <título> | <detalhes>.', '✨'], ['l24perfilperfiltitulolistar', 'Lista títulos de perfil com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfiltitulolistar [estado].', '✨'], ['l24perfilperfiltitulover', 'Consulta detalhes de títulos de perfil com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfiltitulover <id>.', '✨'], ['l24perfilperfiltituloeditar', 'Edita títulos de perfil com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfiltituloeditar <id> <campo> <valor>.', '✨'], ['l24perfilperfilemblemacriar', 'Cria emblemas de perfil com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilemblemacriar <título> | <detalhes>.', '✨'], ['l24perfilperfilemblemalistar', 'Lista emblemas de perfil com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilemblemalistar [estado].', '✨'], ['l24perfilperfilemblemaver', 'Consulta detalhes de emblemas de perfil com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilemblemaver <id>.', '✨'], ['l24perfilperfilemblemaeditar', 'Edita emblemas de perfil com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilemblemaeditar <id> <campo> <valor>.', '✨'], ['l24perfilperfilprivacidadecriar', 'Cria preferências de privacidade com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilprivacidadecriar <título> | <detalhes>.', '✨'], ['l24perfilperfilprivacidadelistar', 'Lista preferências de privacidade com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilprivacidadelistar [estado].', '✨'], ['l24perfilperfilprivacidadever', 'Consulta detalhes de preferências de privacidade com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilprivacidadever <id>.', '✨'], ['l24perfilperfilprivacidadeeditar', 'Edita preferências de privacidade com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilprivacidadeeditar <id> <campo> <valor>.', '✨'], ['l24perfilperfilmetacriar', 'Cria metas pessoais com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilmetacriar <título> | <detalhes>.', '✨'], ['l24perfilperfilmetalistar', 'Lista metas pessoais com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilmetalistar [estado].', '✨'], ['l24perfilperfilmetaver', 'Consulta detalhes de metas pessoais com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilmetaver <id>.', '✨'], ['l24perfilperfilmetaeditar', 'Edita metas pessoais com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilmetaeditar <id> <campo> <valor>.', '✨'], ['l24perfilperfilcartaocriar', 'Cria cartões de apresentação com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilcartaocriar <título> | <detalhes>.', '✨'], ['l24perfilperfilcartaolistar', 'Lista cartões de apresentação com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilcartaolistar [estado].', '✨'], ['l24perfilperfilcartaover', 'Consulta detalhes de cartões de apresentação com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilcartaover <id>.', '✨'], ['l24perfilperfilcartaoeditar', 'Edita cartões de apresentação com validação, isolamento por grupo e trilha de auditoria. Uso: #l24perfilperfilcartaoeditar <id> <campo> <valor>.', '✨']]]],
        botoes: [{ text: '🪪 Cartão', id: 'cartao' }, { text: '📊 Estatísticas', id: 'estatisticas' }]
    },
    reacoes: {
        titulo: '💞 REAÇÕES E PERFIL', pai: 'principal',
        grupos: [
            ['Interações sociais', [['abraco', 'abraçar alguém marcado', '🤗'], ['tocaaqui', 'toca aqui', '🙏'], ['aplaudir', 'aplaudir participante', '👏'], ['parabenizar', 'parabenizar alguém', '🎉'], ['amizades', 'lista de amizades', '👥'], ['solicitaramizade', 'enviar pedido de amizade', '🤝'], ['aceitaramizade', 'aceitar amizade', '💚']]],
            ['Perfil e conquistas', [['perfil', 'seu perfil de jogador', '👤'], ['cartao', 'cartão de jogador', '🪪'], ['conquistas', 'conquistas desbloqueadas', '🏅'], ['titulos', 'títulos conquistados', '🎖️'], ['estatisticas', 'estatísticas pessoais', '📊']]]
        ],
        botoes: [{ text: '🤗 Abraçar', id: 'abraco' }, { text: '🪪 Meu cartão', id: 'cartao' }]
    },
    downloads: {
        titulo: '📥 DOWNLOADS E MÍDIA PERMITIDA', pai: 'principal',
        intro: 'Use somente links e conteúdos que você tem direito de baixar. Os limites de tamanho e duração são aplicados pelo bot.',
        grupos: [
            ['Áudio e vídeo', [['play <nome>', 'buscar mídia disponível', '🎵'], ['playaudio <link>', 'baixar áudio permitido', '🎧'], ['playvideo <link>', 'baixar vídeo permitido', '📺'], ['video <link>', 'baixar foto/vídeo compatível', '🎬']]],
            ['Limites e validação', [['midialimite', 'consultar limites de mídia', '📏'], ['midialinkvalidar', 'validar link HTTPS e autorização', '🔒'], ['midiaformatos', 'formatos aceitos', '📄'], ['midiaanalise', 'analisar arquivo recebido', '🔎']]]
        ]
    },
    ia: {
        titulo: '🤖 IA INTERATIVA', pai: 'principal',
        grupos: [
            ['Conversa', [['ia <pergunta>', 'conversar com o assistente', '💬'], ['ia status', 'verificar configuração da IA', '⚙️'], ['ia limpar', 'limpar histórico temporário', '🧹']]],
            ['Transformar e aprender', [['iaresumir', 'resumir texto em tópicos', '📝'], ['iatraduzir', 'traduzir mantendo o sentido', '🌎'], ['iarevisar', 'revisar gramática e clareza', '✍️'], ['iaexplicar', 'explicar assunto com exemplos', '💡'], ['iaideias', 'gerar ideias sobre um tema', '✨'], ['iaquiz', 'criar perguntas de quiz', '🧠'], ['iaflashcards', 'criar cartões de estudo', '🗂️']]]
        ],
        botoes: [{ text: '💬 Conversar', id: 'ia' }, { text: '📝 Resumir', id: 'iaresumir' }]
    },
    midia: {
        titulo: '🖼️ FIGURINHAS E MÍDIA', pai: 'principal',
        intro: 'Para figurinhas, envie o arquivo com o comando na legenda ou responda a ele.',
        grupos: [
            ['Música e vídeo', [['play <nome>', 'busca música: áudio ou vídeo', '🎵'], ['playaudio <link>', 'só o áudio', '🎧'], ['playvideo <link>', 'só o vídeo', '📺'], ['video <link>', 'baixa vídeo/foto do link', '🎬']]],
            ['Figurinhas', [['sticker', 'foto vira figurinha', '🖼️'], ['sanimado', 'figurinha animada', '🎞️'], ['figsom', 'figurinha com som', '🔊']]],
            ['Ajuda', [['ajudamidia', 'como usar cada um', '❓']]],
            ['Análise e conversão de mídia', [['figquadrada','Converte foto/vídeo respondido em figurinha quadrada.','🎞️'],['figinteira','Converte mídia em figurinha sem cortar as bordas.','🎞️'],['figvideoanimado','Converte vídeo/GIF respondido em figurinha animada.','🎞️'],['midiaanalise','Analisa tipo, tamanho, resolução e duração da mídia.','🎞️'],['midiaformato','Identifica formato real da mídia enviada.','🎞️'],['midiasize','Mostra tamanho em bytes do arquivo enviado.','🎞️'],['midiaduracao','Mostra duração do vídeo enviado ou respondido.','🎞️'],['midiaresolucao','Mostra largura e altura da mídia.','🎞️'],['midiaimagem','Verifica se o arquivo é uma imagem compatível.','🎞️'],['midiaaudio','Informa opções de áudio quando o arquivo é vídeo.','🎞️'],['midiavideo','Verifica se o arquivo contém vídeo compatível.','🎞️'],['midiaautor','Explica limites de identificação de autoria do arquivo.','🎞️'],['midiaorigem','Informa a origem conversacional da mídia analisada.','🎞️'],['midialinkvalidar','Explica validação de links HTTPS e uso autorizado.','🎞️'],['midiaformatos','Lista formatos aceitos para conversão em figurinha.','🎞️'],['midialimite','Mostra limites de tamanho e duração do conversor.','🎞️'],['midiafigstatus','Verifica se a mídia pode seguir para conversão em figurinha.','🎞️'],['midiafigajuda','Mostra como enviar e responder mídia para converter.','🎞️'],['midiafiginfo','Mostra metadados técnicos antes de criar figurinha.','🎞️'],['midiafigconverter','Valida mídia e orienta conversão para figurinha.','🎞️']]]
        ]
    },
    admin: {
        titulo: '🛡️ GRUPO DIVERTIDO / ADMIN', pai: 'principal',
        intro: '👑 só o dono · 🛡️ admin do grupo',
        grupos: [
            ['Grupo', [['regras', 'ver/definir', '📜'], ['boasvindas', 'entrada com foto 🛡️', '👋'], ['despedida', 'texto de saída 🛡️', '👋'], ['enquete', 'votação', '📊'], ['aniversario', 'aniversários', '🎂'], ['nomegrupo', 'altera nome 🛡️', '✏️'], ['descricaogrupo', 'altera descrição 🛡️', '📝'], ['linkgrupo', 'link convite 🛡️', '🔗'], ['revogarlink', 'gera novo link 🛡️', '🔒'], ['mensagenstemporarias', 'expiração 🛡️', '⏳'], ['menu denuncias', 'triagem privada 🛡️', '📩']]],
            ['Moderação', [['remover', 'remove 🛡️', '🚫'], ['promover', 'promove 🛡️', '⬆️'], ['rebaixar', 'rebaixa 🛡️', '⬇️'], ['advertir', 'advertência 🛡️', '⚠️'], ['advertencias', 'consulta 🛡️', '📋'], ['zeraradvertencias', 'zera avisos 🛡️', '♻️'], ['fechargrupo', 'fecha grupo 🛡️', '🔒'], ['abrirgrupo', 'abre grupo 🛡️', '🔓'], ['marcar', 'menções 🛡️', '📣'], ['antiflood', 'anti-flood 🛡️', '🌊'], ['antipalavrao', 'filtro 🛡️', '🤬'], ['palavrao', 'palavras 🛡️', '📝'], ['antilink', 'anti-link 🛡️', '🔗']]],
            ['Acesso do bot', [['grupo', 'restrições por grupo 👑', '👥'], ['aluguel', 'aluguel do bot', '💳']]],
            ['Dono', [['menu dono', 'ferramentas do dono', '👑']]],
            ['Gestão avançada do grupo', [['grupostatus','Resume participantes, admins e proteções ativas do grupo.','🛡️'],['grupoadmins','Lista administradores atuais do grupo.','🛡️'],['grupolimparavisos','Zera advertências do grupo ou do participante marcado.','🛡️'],['grupofloodstatus','Consulta limite e janela atuais do anti-flood.','🛡️'],['grupofloodlimite','Configura anti-flood: quantidade segundos.','🛡️'],['grupopalavraadd','Adiciona expressão ao filtro de palavras do grupo.','🛡️'],['grupopalavradel','Remove expressão do filtro de palavras do grupo.','🛡️'],['grupodescricao','Atualiza descrição do grupo com texto informado.','🛡️'],['gruponome','Atualiza o nome do grupo.','🛡️'],['grupolink','Obtém o link de convite atual do grupo.','🛡️'],['gruporevogarlink','Revoga link anterior e gera novo convite.','🛡️'],['grupotemporarias','Configura expiração: 0, 86400, 604800 ou 7776000 segundos.','🛡️'],['grupopromover','Promove participante mencionado a administrador.','🛡️'],['gruporebaixar','Remove privilégio de administrador do participante.','🛡️'],['gruporemover','Remove participante mencionado do grupo.','🛡️'],['grupomencionaradmins','Menciona os administradores disponíveis no grupo.','🛡️'],['grupomodelosalvar','Salva um modelo das proteções atuais do grupo.','🛡️'],['grupomodelos','Consulta se há modelo de moderação salvo.','🛡️'],['grupomodeloaplicar','Reaplica o modelo de proteção salvo para este grupo.','🛡️'],['gruporegrasstatus','Mostra as regras cadastradas para o grupo.','🛡️']]]
        , ['Governança avançada do grupo', [['verificacaoabrir', "Abre verificação de entrada para um participante do grupo.", '🛡️'],['verificacoes', "Lista verificações pendentes e concluídas neste grupo.", '🛡️'],['verificacaover', "Consulta respostas e estado de uma verificação de membro.", '🛡️'],['verificacaoaprovar', "Aprova verificação de membro após conferência administrativa.", '🛡️'],['verificacaoreprovar', "Reprova verificação de membro e registra a justificativa.", '🛡️'],['notadminadd', "Registra nota interna sobre uma decisão da administração do grupo.", '🛡️'],['notasadmin', "Lista notas internas da equipe administrativa do grupo.", '🛡️'],['notadminver', "Consulta uma nota administrativa e seu histórico.", '🛡️'],['notadmineditar', "Corrige conteúdo de uma nota administrativa existente.", '🛡️'],['notadminapagar', "Arquiva uma nota administrativa sem apagar o histórico.", '🛡️'],['regraavisoadd', "Cria regra de advertência com infração e consequência documentadas.", '🛡️'],['regrasaviso', "Lista regras de advertência vigentes do grupo.", '🛡️'],['regraavisover', "Consulta critérios e consequência de uma regra de advertência.", '🛡️'],['regraavisoeditar', "Edita critérios de uma regra de advertência do grupo.", '🛡️'],['regraavisorevogar', "Revoga regra de advertência e registra o motivo.", '🛡️'],['escalaadd', "Cria escala de plantão com administrador e período de cobertura.", '🛡️'],['escalasadmin', "Lista escalas e plantões administrativos do grupo.", '🛡️'],['escalaver', "Consulta responsável e período de uma escala administrativa.", '🛡️'],['escalaeditar', "Altera responsável ou horário de uma escala administrativa.", '🛡️'],['escalaremover', "Encerra escala administrativa e libera o plantão.", '🛡️']]]]
    },
    denuncias: {
        titulo: '🛡️ DENÚNCIAS DO GRUPO', pai: 'admin',
        intro: '📩 triagem privada · 🛡️ somente administradores',
        grupos: [['Triagem', [['denuncias', 'fila aberta no privado', '📩'], ['resolverdenuncia', 'resolve por ID e nota', '✅']]]]
    },
    pesquisa: {
        titulo: '🤖 IA INTERATIVA E PESQUISA', pai: 'ferramentas',
        grupos: [['Buscar', [['pesquisar <pergunta>', 'escolhe o tipo', '🔎'], ['videos <termos>', 'vídeos', '🎬'], ['imagens <termos>', 'imagens', '🖼️'], ['noticias <assunto>', 'notícias', '📰'], ['sites <termos>', 'sites', '🌐'], ['wiki <assunto>', 'informações', '📚'], ['resumo <assunto>', 'explica o assunto', '📝'], ['codigo <termos>', 'repositórios', '💻'], ['verificar <link>', 'link é seguro?', '🛡️']]]],
        rapidos: [['📰 Notícias do dia', 'noticias Brasil hoje'], ['🔎 Como pesquisar', 'pesquisar']]
    },
    dono: {
        titulo: '👑 MENU DO DONO / PREMIUM / VIP / ALUGUEL', pai: 'admin',
        grupos: [
            ['Bot', [['grupo', 'comandos por grupo', '👥'], ['aluguel', 'liberar e cobrar', '💳'], ['antilink', 'AntiLink', '🔗'], ['testebotao', 'testa botões', '🔘']]],
            ['RPG', [['darmoedas', 'dá moedas', '💰'], ['daritem', 'dá item', '🎁'], ['resetarrpg', 'apaga personagem', '♻️'], ['backup', 'cópia dos dados', '💾']]],
            ['Aluguel e Premium', [['planosbot','Mostra planos de uso e limites sem cobrança automática.','👑'],['aluguelativos','Lista grupos com licença de aluguel vigente.','👑'],['aluguelvencidos','Lista grupos com licença vencida ou sem validade.','👑'],['aluguelproximos','Lista aluguéis que vencem nos próximos sete dias.','👑'],['aluguelresumo','Resume status global, grupos vigentes e vencidos.','👑'],['alugueltrial','Libera período de teste para um grupo: JID dias.','👑'],['aluguelrenovar','Renova prazo de um grupo: JID dias.','👑'],['aluguelrevogar','Revoga licença de um grupo pelo JID.','👑'],['aluguelpreco','Atualiza o preço público do aluguel do bot.','👑'],['aluguelpix','Atualiza a chave Pix exibida nas informações de contratação.','👑'],['aluguelcontato','Atualiza o contato comercial exibido no aluguel.','👑'],['premiumativar','Ativa premium para um usuário: @pessoa dias (0 ilimitado).','👑'],['premiumrevogar','Revoga premium de um usuário mencionado ou informado.','👑'],['premiumstatus','Consulta o status premium do próprio usuário.','👑'],['premiumlista','Lista assinaturas premium vigentes.','👑'],['premiumvalidade','Mostra a data de expiração do premium pessoal.','👑'],['premiumbeneficios','Explica benefícios e limites do plano premium.','👑'],['premiumlimites','Consulta os multiplicadores premium configurados.','👑'],['premiumhistorico','Consulta últimas alterações de premium feitas pelo dono.','👑'],['premiumcupomcriar','Cria cupom de assinatura: CODIGO dias (1-365).','👑']]]
        , ['Operação e limites', [['avisocriar', "Cria aviso oficial do bot com título, mensagem e validade.", '👑'],['avisoslistar', "Lista avisos oficiais ativos do bot.", '👑'],['avisover', "Consulta o conteúdo, autor e validade de um aviso oficial.", '👑'],['avisoeditar', "Edita título ou mensagem de um aviso oficial existente.", '👑'],['avisocancelar', "Cancela um aviso oficial e registra o motivo.", '👑'],['manutencaocriar', "Agenda janela de manutenção com início e duração previstos.", '👑'],['manutencaolistar', "Lista janelas de manutenção futuras e em andamento.", '👑'],['manutencaover', "Consulta detalhes e estado de uma janela de manutenção.", '👑'],['manutencaoeditar', "Atualiza horário, duração ou instruções de uma manutenção.", '👑'],['manutencaoencerrar', "Encerra uma janela de manutenção e registra a conclusão.", '👑'],['bloqueiobotadd', "Registra usuário bloqueado no controle de acesso do bot.", '👑'],['bloqueiosbot', "Lista bloqueios administrativos ativos do bot.", '👑'],['bloqueiobotver', "Consulta motivo, responsável e data de um bloqueio do bot.", '👑'],['bloqueiobotmotivo', "Atualiza o motivo documentado de um bloqueio do bot.", '👑'],['bloqueiobotremover', "Remove bloqueio administrativo e grava a revogação.", '👑'],['cotaadd', "Define cota de uso por usuário ou grupo para um recurso do bot.", '👑'],['cotas', "Lista cotas de uso configuradas para os recursos do bot.", '👑'],['cotaver', "Consulta limite, consumo e saldo de uma cota de uso.", '👑'],['cotaeditar', "Ajusta limite ou período de renovação de uma cota do bot.", '👑'],['cotaremover', "Remove uma cota de uso específica e registra a alteração.", '👑']]]
            ,['Lote 24 — geral', [['l24geralfigurinhapacotecriar', 'Cria pacotes de figurinhas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralfigurinhapacotecriar <título> | <detalhes>.', '✨'], ['l24geralfigurinhapacotelistar', 'Lista pacotes de figurinhas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralfigurinhapacotelistar [estado].', '✨'], ['l24geralfigurinhapacotever', 'Consulta detalhes de pacotes de figurinhas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralfigurinhapacotever <id>.', '✨'], ['l24geralfigurinhapacoteeditar', 'Edita pacotes de figurinhas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralfigurinhapacoteeditar <id> <campo> <valor>.', '✨'], ['l24geralfigurinhafavoritacriar', 'Cria figurinhas favoritas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralfigurinhafavoritacriar <título> | <detalhes>.', '✨'], ['l24geralfigurinhafavoritalistar', 'Lista figurinhas favoritas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralfigurinhafavoritalistar [estado].', '✨'], ['l24geralfigurinhafavoritaver', 'Consulta detalhes de figurinhas favoritas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralfigurinhafavoritaver <id>.', '✨'], ['l24geralfigurinhafavoritaeditar', 'Edita figurinhas favoritas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralfigurinhafavoritaeditar <id> <campo> <valor>.', '✨'], ['l24geralpremiumplanocriar', 'Cria planos premium com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralpremiumplanocriar <título> | <detalhes>.', '✨'], ['l24geralpremiumplanolistar', 'Lista planos premium com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralpremiumplanolistar [estado].', '✨'], ['l24geralpremiumplanover', 'Consulta detalhes de planos premium com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralpremiumplanover <id>.', '✨'], ['l24geralpremiumplanoeditar', 'Edita planos premium com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralpremiumplanoeditar <id> <campo> <valor>.', '✨'], ['l24geralaluguelciclocriar', 'Cria ciclos de aluguel com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralaluguelciclocriar <título> | <detalhes>.', '✨'], ['l24geralaluguelciclolistar', 'Lista ciclos de aluguel com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralaluguelciclolistar [estado].', '✨'], ['l24geralaluguelciclover', 'Consulta detalhes de ciclos de aluguel com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralaluguelciclover <id>.', '✨'], ['l24geralaluguelcicloeditar', 'Edita ciclos de aluguel com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geralaluguelcicloeditar <id> <campo> <valor>.', '✨'], ['l24geraldonobeneficiocriar', 'Cria benefícios do proprietário com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geraldonobeneficiocriar <título> | <detalhes>.', '✨'], ['l24geraldonobeneficiolistar', 'Lista benefícios do proprietário com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geraldonobeneficiolistar [estado].', '✨'], ['l24geraldonobeneficiover', 'Consulta detalhes de benefícios do proprietário com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geraldonobeneficiover <id>.', '✨'], ['l24geraldonobeneficioeditar', 'Edita benefícios do proprietário com validação, isolamento por grupo e trilha de auditoria. Uso: #l24geraldonobeneficioeditar <id> <campo> <valor>.', '✨']]]]
    },
    ferramentas: {
        titulo: '🧰 UTILIDADES E PESQUISA', pai: 'principal',
        grupos: [
            ['Úteis', [['calc', 'calculadora', '🧮'], ['converter', 'unidades', '📏'], ['clima', 'previsão do tempo', '🌦️'], ['cotacao', 'dólar, euro, bitcoin', '💱'], ['cep', 'endereço pelo CEP', '📮'], ['traduzir', 'tradutor', '🌍'], ['senha', 'senha forte', '🔐'], ['lembrete', 'aviso depois', '⏰'], ['meuslembretes', 'lista seus lembretes', '📋'], ['cancelarlembrete', 'cancela um aviso pendente', '🗑️'], ['adiarlembrete', 'reagenda um aviso', '🕒'], ['denunciar', 'reporta participante aos admins', '🛡️'], ['retirardenuncia', 'retira sua denúncia', '↩️']]],
            ['Internet e assistente', [['ia', 'conversa com assistente opcional', '🤖'], ['menu pesquisa', 'menu de pesquisa', '🔎']]],
            ['Assistente IA por tarefa', [['iaresumir','Resume texto ou conteúdo fornecido em tópicos claros.','🤖'],['iarevisar','Revisa gramática, ortografia e clareza sem inventar fatos.','🤖'],['iaexplicar','Explica assunto com linguagem didática e exemplo.','🤖'],['iaideias','Gera ideias práticas variadas sobre o tema informado.','🤖'],['iaplanejar','Monta plano em etapas com prioridades e riscos.','🤖'],['iatraduzir','Traduz texto mantendo tom e sentido.','🤖'],['iaformal','Reescreve texto em tom profissional e formal.','🤖'],['iasimples','Reescreve conteúdo em linguagem simples e acessível.','🤖'],['iaobjetivo','Produz resposta direta e curta sobre o conteúdo.','🤖'],['iaemail','Estrutura rascunho de e-mail sem inventar dados.','🤖'],['iamensagem','Adapta conteúdo para mensagem curta de WhatsApp.','🤖'],['iacodigo','Analisa código e sugere correção segura.','🤖'],['iaquiz','Cria perguntas de múltipla escolha sobre o tema.','🤖'],['iaflashcards','Cria cartões de estudo em formato pergunta/resposta.','🤖'],['iaestudar','Monta roteiro progressivo de estudo com exercícios.','🤖'],['iaargumentos','Compara argumentos favoráveis e contrários com equilíbrio.','🤖'],['iaorganizar','Organiza texto em checklist e categorias.','🤖'],['iafeedback','Fornece feedback construtivo com pontos fortes e melhorias.','🤖'],['iaalternativas','Compara alternativas e seus trade-offs.','🤖'],['iafontes','Sugere fontes verificáveis e pontos que precisam de checagem.','🤖']]]
        , ['Biblioteca pessoal e arquivos', [['atalhopessoalcriar', "Cria atalho pessoal que expande um texto curto salvo pelo usuário.", '🧰'],['atalhospessoais', "Lista atalhos pessoais disponíveis apenas ao próprio usuário.", '🧰'],['atalhopessoalver', "Consulta expansão e conteúdo de um atalho pessoal.", '🧰'],['atalhopessoaleditar', "Edita texto de expansão de um atalho pessoal existente.", '🧰'],['atalhopessoalremover', "Remove atalho pessoal sem afetar atalhos de outros usuários.", '🧰'],['promptfavoritoadd', "Salva prompt favorito para reutilizar em tarefas de IA.", '🧰'],['promptsfavoritos', "Lista prompts favoritos privados do próprio usuário.", '🧰'],['promptfavoritover', "Consulta texto e finalidade de um prompt favorito.", '🧰'],['promptfavoritoeditar', "Edita instrução de um prompt favorito salvo.", '🧰'],['promptfavoritoremover', "Remove prompt favorito da biblioteca pessoal.", '🧰'],['notarapidaadd', "Salva nota rápida privada com título e conteúdo textual.", '🧰'],['notasrapidas', "Lista notas rápidas pertencentes ao próprio usuário.", '🧰'],['notarapidaver', "Consulta conteúdo de uma nota rápida privada.", '🧰'],['notarapidaeditar', "Atualiza título ou texto de uma nota rápida privada.", '🧰'],['notarapidaapagar', "Arquiva nota rápida sem expor o conteúdo a terceiros.", '🧰'],['arquivometaregistrar', "Registra metadados de arquivo compartilhado sem baixar conteúdo externo.", '🧰'],['arquivosmeta', "Lista referências e metadados de arquivos registrados pelo usuário.", '🧰'],['arquivometaver', "Consulta nome, tipo, origem e licença declarada de arquivo.", '🧰'],['arquivometeditar', "Corrige metadados e declaração de autorização de um arquivo.", '🧰'],['arquivometaremover', "Remove registro de metadados de arquivo do acervo pessoal.", '🧰']]]]
    },
    projetos: {
        titulo: '🗂️ PROJETOS E TAREFAS', pai: 'principal',
        intro: 'Quadros colaborativos por grupo. Abra uma área para ver os comandos.',
        grupos: [['Áreas', [['menu projetoscad', 'projetos e membros'], ['menu projetosboard', 'quadro Kanban'], ['menu projetosequipe', 'equipe e colaboração'], ['menu projetosplanejamento', 'planejamento e qualidade'], ['menu projetossprints', 'ciclos de entrega']]]]
    },
    projetoscad: { titulo: '🗂️ PROJETOS E MEMBROS', pai: 'projetos', grupos: [['Projetos', [['projetocriar', 'cria quadro'], ['projetos', 'lista seus quadros'], ['projetoinfo', 'detalhes'], ['projetorenomear', 'renomeia'], ['projetoarquivar', 'arquiva'], ['projetoreabrir', 'reabre'], ['projetodeletar', 'exclui arquivado'], ['projetomembros', 'lista membros'], ['projetoconvidar', 'convida'], ['projetoremovermembro', 'remove membro'], ['projetoexportar', 'exporta CSV'], ['projetobuscar', 'busca quadros']]] ] },
    projetosboard: { titulo: '📋 QUADRO KANBAN', pai: 'projetos', grupos: [['Tarefas', [['tarefacriar', 'cria tarefa'], ['tarefas', 'lista por coluna'], ['tarefaver', 'detalhes'], ['tarefarenomear', 'renomeia'], ['tarefadescricao', 'descrição'], ['tarefamover', 'move coluna'], ['tarefaconcluir', 'conclui'], ['tarefareabrir', 'reabre'], ['tarefaremover', 'remove'], ['tarefaprioridade', 'prioridade'], ['tarefaprazo', 'prazo']]] ] },
    projetosequipe: { titulo: '👥 EQUIPE E COLABORAÇÃO', pai: 'projetos', grupos: [['Equipe', [['tarefaatribuir', 'define responsável'], ['tarefadesatribuir', 'libera responsável'], ['tarefacomentar', 'comenta'], ['tarefacomentarios', 'lê comentários'], ['tarefahistorico', 'histórico'], ['tarefaobservador', 'alterna observador'], ['tarefaobservadores', 'lista observadores']]] ] },
    projetosplanejamento: { titulo: '🧭 PLANEJAMENTO E QUALIDADE', pai: 'projetos', grupos: [['Planejamento', [['tarefadepender', 'cria dependência'], ['tarefadependencias', 'lista dependências'], ['tarefabloquear', 'registra bloqueio'], ['tarefadesbloquear', 'remove bloqueio'], ['tarefamarcador', 'adiciona etiqueta'], ['tarefadesmarcador', 'remove etiqueta'], ['tarefaestimativa', 'estima esforço'], ['tarefaprogresso', 'progresso'], ['tarefasatrasadas', 'vencidas'], ['tarefasminhas', 'minhas tarefas'], ['tarefasconcluidas', 'concluídas'], ['tarefaspendentes', 'pendentes']]] ] },
    projetossprints: { titulo: '🏃 SPRINTS', pai: 'projetos', grupos: [['Ciclos', [['sprintcriar', 'cria sprint'], ['sprints', 'lista sprints'], ['sprintiniciar', 'inicia'], ['sprintencerrar', 'encerra'], ['sprintadicionar', 'inclui tarefa'], ['sprintremover', 'retira tarefa'], ['sprintrelatorio', 'relatório'], ['sprintcancelar', 'cancela']]] ] },
    suporteti: { titulo: '🖥️ SUPORTE DE TI', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu suportetiativos','cadastros e operação'],['menu suportetiincidentes','acompanhamento e execução'],['menu suportetigovernanca','governança e relatórios']]]
            ,['Lote 24 — suporteti', [['l24suportetigrupopainelcriar', 'Cria painéis de administração de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupopainelcriar <título> | <detalhes>.', '✨'], ['l24suportetigrupopainellistar', 'Lista painéis de administração de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupopainellistar [estado].', '✨'], ['l24suportetigrupopainelver', 'Consulta detalhes de painéis de administração de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupopainelver <id>.', '✨'], ['l24suportetigrupopaineleditar', 'Edita painéis de administração de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupopaineleditar <id> <campo> <valor>.', '✨'], ['l24suportetibotlimitecriar', 'Cria limites operacionais do bot com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetibotlimitecriar <título> | <detalhes>.', '✨'], ['l24suportetibotlimitelistar', 'Lista limites operacionais do bot com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetibotlimitelistar [estado].', '✨'], ['l24suportetibotlimitever', 'Consulta detalhes de limites operacionais do bot com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetibotlimitever <id>.', '✨'], ['l24suportetibotlimiteeditar', 'Edita limites operacionais do bot com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetibotlimiteeditar <id> <campo> <valor>.', '✨'], ['l24suportetigrupoalertacriar', 'Cria alertas de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupoalertacriar <título> | <detalhes>.', '✨'], ['l24suportetigrupoalertalistar', 'Lista alertas de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupoalertalistar [estado].', '✨'], ['l24suportetigrupoalertaver', 'Consulta detalhes de alertas de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupoalertaver <id>.', '✨'], ['l24suportetigrupoalertaeditar', 'Edita alertas de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupoalertaeditar <id> <campo> <valor>.', '✨'], ['l24suportetigrupobackupcriar', 'Cria rotinas de backup de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupobackupcriar <título> | <detalhes>.', '✨'], ['l24suportetigrupobackuplistar', 'Lista rotinas de backup de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupobackuplistar [estado].', '✨'], ['l24suportetigrupobackupver', 'Consulta detalhes de rotinas de backup de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupobackupver <id>.', '✨'], ['l24suportetigrupobackupeditar', 'Edita rotinas de backup de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupobackupeditar <id> <campo> <valor>.', '✨'], ['l24suportetigrupoacessocriar', 'Cria revisões de acesso do grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupoacessocriar <título> | <detalhes>.', '✨'], ['l24suportetigrupoacessolistar', 'Lista revisões de acesso do grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupoacessolistar [estado].', '✨'], ['l24suportetigrupoacessover', 'Consulta detalhes de revisões de acesso do grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupoacessover <id>.', '✨'], ['l24suportetigrupoacessoeditar', 'Edita revisões de acesso do grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24suportetigrupoacessoeditar <id> <campo> <valor>.', '✨']]]] },
    suportetiativos: { titulo: '🖥️ SUPORTE DE TI — OPERAÇÃO', pai: 'suporteti', grupos: [['Comandos', [['itativoadd','itativoadd'],['itativos','itativos'],['itativover','itativover'],['itativoeditar','itativoeditar'],['itativoatribuir','itativoatribuir'],['itativodesatribuir','itativodesatribuir'],['itativobaixar','itativobaixar'],['itativomanutencao','itativomanutencao'],['itmanutencoes','itmanutencoes'],['itmanutencaofechar','itmanutencaofechar'],['itativoemprestar','itativoemprestar'],['itivodevolver','itivodevolver'],['incidenteadd','incidenteadd'],['incidentes','incidentes'],['incidentever','incidentever'],['incidenteprioridade','incidenteprioridade'],['incidenteatribuir','incidenteatribuir']]]] },
    suportetiincidentes: { titulo: '🖥️ SUPORTE DE TI — ACOMPANHAMENTO', pai: 'suporteti', grupos: [['Comandos', [['incidentecomentar','incidentecomentar'],['incidentecomentarios','incidentecomentarios'],['incidenteresolver','incidenteresolver'],['incidenteencerrar','incidenteencerrar'],['incidentereabrir','incidentereabrir'],['incidenteescalar','incidenteescalar'],['incidentesla','incidentesla'],['mudancaadd','mudancaadd'],['mudancas','mudancas'],['mudancaver','mudancaver'],['mudancaaprovar','mudancaaprovar'],['mudancarecusar','mudancarecusar'],['mudancaexecutar','mudancaexecutar'],['mudancareverter','mudancareverter'],['acessoadd','acessoadd'],['acessos','acessos'],['acessover','acessover']]]] },
    suportetigovernanca: { titulo: '🖥️ SUPORTE DE TI — GESTÃO', pai: 'suporteti', grupos: [['Comandos', [['acessoaprovar','acessoaprovar'],['acessoconceder','acessoconceder'],['acessorevogar','acessorevogar'],['acessovencer','acessovencer'],['backupadd','backupadd'],['backups','backups'],['backupver','backupver'],['backupvalidar','backupvalidar'],['backuprestaurar','backuprestaurar'],['vulnerabilidadeadd','vulnerabilidadeadd'],['vulnerabilidades','vulnerabilidades'],['vulnerabilidadever','vulnerabilidadever'],['vulnerabilidadetratar','vulnerabilidadetratar'],['vulnerabilidadefechar','vulnerabilidadefechar'],['itrelatorio','itrelatorio'],['itexportar','itexportar']]]] },
    rh: { titulo: '🧑‍💼 RECURSOS HUMANOS', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu rhpessoas','cadastros e operação'],['menu rhselecao','acompanhamento e execução'],['menu rhdesenvolvimento','governança e relatórios']]]] },
    rhpessoas: { titulo: '🧑‍💼 RECURSOS HUMANOS — OPERAÇÃO', pai: 'rh', grupos: [['Comandos', [['colaboradoradd','colaboradoradd'],['colaboradores','colaboradores'],['colaboradorver','colaboradorver'],['colaboradoreditar','colaboradoreditar'],['colaboradorinativar','colaboradorinativar'],['colaboradorreativar','colaboradorreativar'],['colaboradorpromover','colaboradorpromover'],['colaboradortransferir','colaboradortransferir'],['colaboradorhistorico','colaboradorhistorico'],['vagaadd','vagaadd'],['vagas','vagas'],['vagaver','vagaver'],['vagapausar','vagapausar'],['vagaencerrar','vagaencerrar'],['candidaturaregistrar','candidaturaregistrar'],['candidaturas','candidaturas'],['candidataver','candidataver']]]] },
    rhselecao: { titulo: '🧑‍💼 RECURSOS HUMANOS — ACOMPANHAMENTO', pai: 'rh', grupos: [['Comandos', [['candidaturamover','candidaturamover'],['candidaturareprovar','candidaturareprovar'],['candidatoaprovar','candidatoaprovar'],['entrevistaagendar','entrevistaagendar'],['entrevistas','entrevistas'],['entrevistaavaliar','entrevistaavaliar'],['propostaemitir','propostaemitir'],['propostaaceitar','propostaaceitar'],['propostarecusar','propostarecusar'],['onboardingcriar','onboardingcriar'],['onboardings','onboardings'],['onboardingetapa','onboardingetapa'],['onboardingconcluir','onboardingconcluir'],['feriasolicitar','feriasolicitar'],['ferias','ferias'],['feriasaprovar','feriasaprovar'],['feriasrecusar','feriasrecusar']]]] },
    rhdesenvolvimento: { titulo: '🧑‍💼 RECURSOS HUMANOS — GESTÃO', pai: 'rh', grupos: [['Comandos', [['ausencias','ausencias'],['treinamentoadd','treinamentoadd'],['treinamentos','treinamentos'],['treinamentoinscrever','treinamentoinscrever'],['treinamentoconcluir','treinamentoconcluir'],['avaliacaoabrir','avaliacaoabrir'],['avaliacoes','avaliacoes'],['avaliacaonota','avaliacaonota'],['avaliacaofechar','avaliacaofechar'],['metaadd','metaadd'],['metas','metas'],['metaatualizar','metaatualizar'],['metaconcluir','metaconcluir'],['ausenciaregistrar','ausenciaregistrar'],['rhrelatorio','rhrelatorio'],['rhexportar','rhexportar']]]] },
    educacao: { titulo: '🎓 EDUCAÇÃO', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu educacaocursos','cadastros e operação'],['menu educacaoatividades','acompanhamento e execução'],['menu educacaogestao','governança e relatórios']]]] },
    educacaocursos: { titulo: '🎓 EDUCAÇÃO — OPERAÇÃO', pai: 'educacao', grupos: [['Comandos', [['cursoadd','cursoadd'],['cursos','cursos'],['cursover','cursover'],['cursoeditar','cursoeditar'],['cursoarquivar','cursoarquivar'],['turmaadd','turmaadd'],['turmas','turmas'],['turmaver','turmaver'],['turmaabrir','turmaabrir'],['turmaencerrar','turmaencerrar'],['matricular','matricular'],['matriculas','matriculas'],['desmatricular','desmatricular'],['alunover','alunover'],['aulaadd','aulaadd'],['aulas','aulas'],['aulapublicar','aulapublicar']]]] },
    educacaoatividades: { titulo: '🎓 EDUCAÇÃO — ACOMPANHAMENTO', pai: 'educacao', grupos: [['Comandos', [['aulaconcluir','aulaconcluir'],['materialadd','materialadd'],['materiais','materiais'],['materialver','materialver'],['materialvincular','materialvincular'],['educacaotarefaadd','educacaotarefaadd'],['educacaotarefas','educacaotarefas'],['educacaotarefaver','educacaotarefaver'],['educacaotarefapublicar','educacaotarefapublicar'],['educacaotarefaentregar','educacaotarefaentregar'],['entregas','entregas'],['entregaavaliar','entregaavaliar'],['entregaeditarprazo','entregaeditarprazo'],['provaadd','provaadd'],['provas','provas'],['provaver','provaver'],['provaabrir','provaabrir']]]] },
    educacaogestao: { titulo: '🎓 EDUCAÇÃO — GESTÃO', pai: 'educacao', grupos: [['Comandos', [['provaencerrar','provaencerrar'],['questaoadd','questaoadd'],['questoes','questoes'],['notaadd','notaadd'],['notas','notas'],['frequencia','frequencia'],['frequenciaregistrar','frequenciaregistrar'],['frequenciarelatorio','frequenciarelatorio'],['certificadoemitir','certificadoemitir'],['certificados','certificados'],['certificadovalidar','certificadovalidar'],['bibliotecaadd','bibliotecaadd'],['biblioteca','biblioteca'],['reserva','reserva'],['reservacancelar','reservacancelar'],['educacaorelatorio','educacaorelatorio']]]] },
    producao: { titulo: '🏭 PRODUÇÃO', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu producaoordens','cadastros e operação'],['menu producaofabrica','acompanhamento e execução'],['menu producaocontrole','gestão e relatórios']]]] },
    producaoordens: { titulo: '🏭 PRODUÇÃO — OPERAÇÃO', pai: 'producao', grupos: [['Comandos', [['ordemproducaoadd','ordemproducaoadd'],['ordensproducao','ordensproducao'],['ordemproducaover','ordemproducaover'],['ordemproducaoeditar','ordemproducaoeditar'],['ordemproducaoatribuir','ordemproducaoatribuir'],['ordemproducaoiniciar','ordemproducaoiniciar'],['ordemproducaoencerrar','ordemproducaoencerrar'],['ordemproducaopausar','ordemproducaopausar'],['ordemproducaoreabrir','ordemproducaoreabrir'],['ordemproducaoprioridade','ordemproducaoprioridade'],['ordemproducaoprazo','ordemproducaoprazo'],['ordemproducaohistorico','ordemproducaohistorico'],['ordemproducaoetapa','ordemproducaoetapa'],['ordensproducaoatrasadas','ordensproducaoatrasadas'],['produtoacabadoadd','produtoacabadoadd'],['produtosacabados','produtosacabados'],['produtoacabadover','produtoacabadover']]]] },
    producaofabrica: { titulo: '🏭 PRODUÇÃO — ACOMPANHAMENTO', pai: 'producao', grupos: [['Comandos', [['produtoacabadoaprovar','produtoacabadoaprovar'],['produtoacabadoquarentena','produtoacabadoquarentena'],['fichatecnicaadd','fichatecnicaadd'],['fichastecnicas','fichastecnicas'],['fichatecnicaver','fichatecnicaver'],['fichatecnicaeditar','fichatecnicaeditar'],['fichatecnicavincular','fichatecnicavincular'],['centrotrabalhoadd','centrotrabalhoadd'],['centrostrabalho','centrostrabalho'],['centrotrabalhover','centrotrabalhover'],['centrotrabalhoativar','centrotrabalhoativar'],['centrotrabalhopausar','centrotrabalhopausar'],['maquinaadd','maquinaadd'],['maquinas','maquinas'],['maquinaver','maquinaver'],['maquinamanutencao','maquinamanutencao'],['maquinamanutencoes','maquinamanutencoes']]]] },
    producaocontrole: { titulo: '🏭 PRODUÇÃO — GESTÃO', pai: 'producao', grupos: [['Comandos', [['maquinamanutencaofechar','maquinamanutencaofechar'],['inspecaoadd','inspecaoadd'],['inspecoes','inspecoes'],['inspecaover','inspecaover'],['inspecaoaprovar','inspecaoaprovar'],['inspecaoreprovar','inspecaoreprovar'],['refugoadd','refugoadd'],['refugos','refugos'],['refugover','refugover'],['refugojustificar','refugojustificar'],['refugoencerrar','refugoencerrar'],['apontamentoadd','apontamentoadd'],['apontamentos','apontamentos'],['apontamentover','apontamentover'],['producaoindicadores','producaoindicadores'],['producaoexportar','producaoexportar']]]] },
    juridico: { titulo: '⚖️ JURÍDICO', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu juridicocasos','cadastros e operação'],['menu juridicocontratos','acompanhamento e execução'],['menu juridicogestao','gestão e relatórios']]]] },
    juridicocasos: { titulo: '⚖️ JURÍDICO — OPERAÇÃO', pai: 'juridico', grupos: [['Comandos', [['casojuridicoadd','casojuridicoadd'],['casosjuridicos','casosjuridicos'],['casojuridicover','casojuridicover'],['casojuridicoeditar','casojuridicoeditar'],['casojuridicoatribuir','casojuridicoatribuir'],['casojuridicoprioridade','casojuridicoprioridade'],['casojuridicoprazo','casojuridicoprazo'],['casojuridicohistorico','casojuridicohistorico'],['casojuridicocomentar','casojuridicocomentar'],['casojuridicoencerrar','casojuridicoencerrar'],['casojuridicoreabrir','casojuridicoreabrir'],['contratoadd','contratoadd'],['contratos','contratos'],['contratover','contratover'],['contratoeditar','contratoeditar'],['contratoaprovar','contratoaprovar'],['contratorecusar','contratorecusar']]]] },
    juridicocontratos: { titulo: '⚖️ JURÍDICO — ACOMPANHAMENTO', pai: 'juridico', grupos: [['Comandos', [['contratoarquivar','contratoarquivar'],['contratorenovar','contratorenovar'],['contratovincular','contratovincular'],['prazojuridicoadd','prazojuridicoadd'],['prazosjuridicos','prazosjuridicos'],['prazojuridicover','prazojuridicover'],['prazojuridicoalterar','prazojuridicoalterar'],['prazojuridicoconcluir','prazojuridicoconcluir'],['audienciaadd','audienciaadd'],['audiencias','audiencias'],['audienciaver','audienciaver'],['audienciaagendar','audienciaagendar'],['audienciarealizar','audienciarealizar'],['evidenciaadd','evidenciaadd'],['evidencias','evidencias'],['evidenciaver','evidenciaver'],['evidenciavincular','evidenciavincular']]]] },
    juridicogestao: { titulo: '⚖️ JURÍDICO — GESTÃO', pai: 'juridico', grupos: [['Comandos', [['pareceradd','pareceradd'],['pareceres','pareceres'],['parecerver','parecerver'],['pareceraprovar','pareceraprovar'],['obrigacaoadd','obrigacaoadd'],['obrigacoes','obrigacoes'],['obrigacaover','obrigacaover'],['obrigacaoatribuir','obrigacaoatribuir'],['obrigacaoconcluir','obrigacaoconcluir'],['documentojuridicoadd','documentojuridicoadd'],['documentosjuridicos','documentosjuridicos'],['documentojuridicover','documentojuridicover'],['documentojuridicoaprovar','documentojuridicoaprovar'],['documentojuridicoarquivar','documentojuridicoarquivar'],['juridicorelatorio','juridicorelatorio'],['juridicoexportar','juridicoexportar']]]] },
    eventos: { titulo: '🎟️ EVENTOS', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu eventosplanejamento','cadastros e operação'],['menu eventosparticipantes','acompanhamento e execução'],['menu eventosoperacao','gestão e relatórios']]]
            ,['Lote 24 — eventos', [['l24eventosxptemporadacriar', 'Cria temporadas de experiência com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventosxptemporadacriar <título> | <detalhes>.', '✨'], ['l24eventosxptemporadalistar', 'Lista temporadas de experiência com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventosxptemporadalistar [estado].', '✨'], ['l24eventosxptemporadaver', 'Consulta detalhes de temporadas de experiência com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventosxptemporadaver <id>.', '✨'], ['l24eventosxptemporadaeditar', 'Edita temporadas de experiência com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventosxptemporadaeditar <id> <campo> <valor>.', '✨'], ['l24eventosxpmissaocriar', 'Cria missões de experiência com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventosxpmissaocriar <título> | <detalhes>.', '✨'], ['l24eventosxpmissaolistar', 'Lista missões de experiência com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventosxpmissaolistar [estado].', '✨'], ['l24eventosxpmissaover', 'Consulta detalhes de missões de experiência com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventosxpmissaover <id>.', '✨'], ['l24eventosxpmissaoeditar', 'Edita missões de experiência com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventosxpmissaoeditar <id> <campo> <valor>.', '✨'], ['l24eventosnivelrecompensacriar', 'Cria recompensas por nível com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventosnivelrecompensacriar <título> | <detalhes>.', '✨'], ['l24eventosnivelrecompensalistar', 'Lista recompensas por nível com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventosnivelrecompensalistar [estado].', '✨'], ['l24eventosnivelrecompensaver', 'Consulta detalhes de recompensas por nível com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventosnivelrecompensaver <id>.', '✨'], ['l24eventosnivelrecompensaeditar', 'Edita recompensas por nível com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventosnivelrecompensaeditar <id> <campo> <valor>.', '✨'], ['l24eventoseconomiametacriar', 'Cria metas de economia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventoseconomiametacriar <título> | <detalhes>.', '✨'], ['l24eventoseconomiametalistar', 'Lista metas de economia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventoseconomiametalistar [estado].', '✨'], ['l24eventoseconomiametaver', 'Consulta detalhes de metas de economia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventoseconomiametaver <id>.', '✨'], ['l24eventoseconomiametaeditar', 'Edita metas de economia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventoseconomiametaeditar <id> <campo> <valor>.', '✨'], ['l24eventoseconomiabonuscriar', 'Cria bônus de atividade com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventoseconomiabonuscriar <título> | <detalhes>.', '✨'], ['l24eventoseconomiabonuslistar', 'Lista bônus de atividade com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventoseconomiabonuslistar [estado].', '✨'], ['l24eventoseconomiabonusver', 'Consulta detalhes de bônus de atividade com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventoseconomiabonusver <id>.', '✨'], ['l24eventoseconomiabonuseditar', 'Edita bônus de atividade com validação, isolamento por grupo e trilha de auditoria. Uso: #l24eventoseconomiabonuseditar <id> <campo> <valor>.', '✨']]]] },
    eventosplanejamento: { titulo: '🎟️ EVENTOS — OPERAÇÃO', pai: 'eventos', grupos: [['Comandos', [['eventoadd','eventoadd'],['eventos','eventos'],['eventover','eventover'],['eventoeditar','eventoeditar'],['eventopublicar','eventopublicar'],['eventopausar','eventopausar'],['eventoretomar','eventoretomar'],['eventocancelar','eventocancelar'],['eventoagenda','eventoagenda'],['palestranteadd','palestranteadd'],['palestrantes','palestrantes'],['palestrantever','palestrantever'],['palestranteatribuir','palestranteatribuir'],['inscricaoadd','inscricaoadd'],['inscricoes','inscricoes'],['inscricaover','inscricaover'],['inscricaoconfirmar','inscricaoconfirmar']]]] },
    eventosparticipantes: { titulo: '🎟️ EVENTOS — ACOMPANHAMENTO', pai: 'eventos', grupos: [['Comandos', [['inscricaocancelar','inscricaocancelar'],['checkinevento','checkinevento'],['checkoutevento','checkoutevento'],['credencialadd','credencialadd'],['credenciais','credenciais'],['credencialvalidar','credencialvalidar'],['credencialrevogar','credencialrevogar'],['sessaoadd','sessaoadd'],['sessoes','sessoes'],['sessaover','sessaover'],['sessaoprogramar','sessaoprogramar'],['sessaoconcluir','sessaoconcluir'],['fornecedoradd','fornecedoradd'],['fornecedores','fornecedores'],['fornecedorver','fornecedorver'],['fornecedoratribuir','fornecedoratribuir'],['orcamentoeventoadd','orcamentoeventoadd']]]] },
    eventosoperacao: { titulo: '🎟️ EVENTOS — GESTÃO', pai: 'eventos', grupos: [['Comandos', [['orcamentoeventos','orcamentoeventos'],['orcamentoeventover','orcamentoeventover'],['orcamentoeventoaprovar','orcamentoeventoaprovar'],['tarefaeventoadd','tarefaeventoadd'],['tarefasevento','tarefasevento'],['tarefaeventover','tarefaeventover'],['tarefaeventoatribuir','tarefaeventoatribuir'],['tarefaeventoconcluir','tarefaeventoconcluir'],['feedbackeventoadd','feedbackeventoadd'],['feedbackeventos','feedbackeventos'],['feedbackeventover','feedbackeventover'],['eventoticketadd','eventoticketadd'],['eventotickets','eventotickets'],['eventoticketvalidar','eventoticketvalidar'],['eventorelatorio','eventorelatorio'],['eventoexportar','eventoexportar']]]] },
    qualidade: { titulo: '✅ QUALIDADE', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu qualidadenaoconformidade','cadastros e operação'],['menu qualidadeauditorias','acompanhamento e execução'],['menu qualidadecontrole','gestão e relatórios']]]] },
    qualidadenaoconformidade: { titulo: '✅ QUALIDADE — OPERAÇÃO', pai: 'qualidade', grupos: [['Comandos', [['naoconformidadeadd','naoconformidadeadd'],['naoconformidades','naoconformidades'],['naoconformidadever','naoconformidadever'],['naoconformidadeatribuir','naoconformidadeatribuir'],['naoconformidadeprioridade','naoconformidadeprioridade'],['naoconformidadeconter','naoconformidadeconter'],['naoconformidadecausa','naoconformidadecausa'],['naoconformidadecorrecao','naoconformidadecorrecao'],['naoconformidadeprevencao','naoconformidadeprevencao'],['naoconformidadeverificar','naoconformidadeverificar'],['naoconformidadeencerrar','naoconformidadeencerrar'],['naoconformidadereabrir','naoconformidadereabrir'],['auditoriaqualidadeadd','auditoriaqualidadeadd'],['auditoriasqualidade','auditoriasqualidade'],['auditoriaqualidadever','auditoriaqualidadever'],['auditoriaqualidadeagendar','auditoriaqualidadeagendar'],['auditoriaqualidadeatribuir','auditoriaqualidadeatribuir']]]] },
    qualidadeauditorias: { titulo: '✅ QUALIDADE — ACOMPANHAMENTO', pai: 'qualidade', grupos: [['Comandos', [['auditoriaqualidadeaprovar','auditoriaqualidadeaprovar'],['auditoriaqualidadereprovar','auditoriaqualidadereprovar'],['auditoriaqualidadeencerrar','auditoriaqualidadeencerrar'],['checklistqualidadeadd','checklistqualidadeadd'],['checklistsqualidade','checklistsqualidade'],['checklistqualidadever','checklistqualidadever'],['checklistitemadd','checklistitemadd'],['checklistitemmarcar','checklistitemmarcar'],['checklistconcluir','checklistconcluir'],['inspecaoqualidadeadd','inspecaoqualidadeadd'],['inspecoesqualidade','inspecoesqualidade'],['inspecaoqualidadever','inspecaoqualidadever'],['inspecaoqualidadeaprovar','inspecaoqualidadeaprovar'],['inspecaoqualidadereprovar','inspecaoqualidadereprovar'],['fornecedorqualificar','fornecedorqualificar'],['fornecedoresqualidade','fornecedoresqualidade'],['fornecedorqualidadever','fornecedorqualidadever']]]] },
    qualidadecontrole: { titulo: '✅ QUALIDADE — GESTÃO', pai: 'qualidade', grupos: [['Comandos', [['documentoqualidadeadd','documentoqualidadeadd'],['documentosqualidade','documentosqualidade'],['documentoqualidaderevisar','documentoqualidaderevisar'],['documentoqualidadeaprovar','documentoqualidadeaprovar'],['documentoqualidadearquivar','documentoqualidadearquivar'],['reclamacaoqualidadeadd','reclamacaoqualidadeadd'],['reclamacoesqualidade','reclamacoesqualidade'],['reclamacaoqualidadever','reclamacaoqualidadever'],['reclamacaoqualidaderesponder','reclamacaoqualidaderesponder'],['reclamacaoqualidadeencerrar','reclamacaoqualidadeencerrar'],['indicadoresqualidade','indicadoresqualidade'],['qualidaderelatorio','qualidaderelatorio'],['qualidadeexportar','qualidadeexportar'],['calibracaoadd','calibracaoadd'],['calibracoes','calibracoes'],['calibracaover','calibracaover']]]] },
    comercio: { titulo: '🛍️ COMÉRCIO', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu comercioofertas','cadastros e operação'],['menu comerciopedidos','acompanhamento e execução'],['menu comerciogestao','gestão e relatórios']]]] },
    comercioofertas: { titulo: '🛍️ COMÉRCIO — OPERAÇÃO', pai: 'comercio', grupos: [['Comandos', [['lojaofertaadd','lojaofertaadd'],['lojaofertas','lojaofertas'],['lojaofertaver','lojaofertaver'],['lojaofertapublicar','lojaofertapublicar'],['lojaofertapausar','lojaofertapausar'],['lojacategoriaadd','lojacategoriaadd'],['lojacategorias','lojacategorias'],['lojaprodutoadd','lojaprodutoadd'],['lojaprodutos','lojaprodutos'],['lojaprodutover','lojaprodutover'],['lojaprodutoeditar','lojaprodutoeditar'],['lojaprodutopublicar','lojaprodutopublicar'],['lojaprodutodesativar','lojaprodutodesativar'],['lojavariacaoadd','lojavariacaoadd'],['lojavariacoes','lojavariacoes'],['lojaprecocotar','lojaprecocotar'],['carrinhoabrir','carrinhoabrir']]], ['Catálogo e cupons', [['produtoestoquecriar', "Cadastra produto de catálogo com preço, descrição e estoque inicial.", '🛍️'],['catalogoprodutos', "Lista produtos ativos do catálogo comercial do grupo.", '🛍️'],['produtoestoquever', "Consulta preço, estoque e detalhes de um produto cadastrado.", '🛍️'],['produtoestoqueeditar', "Atualiza descrição, preço ou estoque de um produto.", '🛍️'],['produtodesativar', "Desativa produto do catálogo sem apagar o histórico comercial.", '🛍️'],['cupomlojacriar', "Cria cupom de desconto com código, validade e percentual limitado.", '🛍️'],['cuponsloja', "Lista cupons comerciais ativos e respectivos vencimentos.", '🛍️'],['cupomlojaver', "Consulta validade, limite e uso de um cupom comercial.", '🛍️'],['cupomlojaeditar', "Edita validade ou limite de uso de cupom comercial.", '🛍️'],['cupomlojarevogar', "Revoga cupom comercial e impede novos resgates.", '🛍️']]]] },
    comerciopedidos: { titulo: '🛍️ COMÉRCIO — ACOMPANHAMENTO', pai: 'comercio', grupos: [['Comandos', [['carrinhos','carrinhos'],['carrinhover','carrinhover'],['carrinhoitemadd','carrinhoitemadd'],['carrinhoitemremover','carrinhoitemremover'],['carrinhofechar','carrinhofechar'],['carrinhoconverter','carrinhoconverter'],['pedidoonlineadd','pedidoonlineadd'],['pedidosonline','pedidosonline'],['pedidoonlinever','pedidoonlinever'],['pedidoonlineconfirmar','pedidoonlineconfirmar'],['pedidoonlinecancelar','pedidoonlinecancelar'],['pedidoonlineenviar','pedidoonlineenviar'],['pedidoonlineentregar','pedidoonlineentregar'],['pedidoonlinerastrear','pedidoonlinerastrear'],['pedidoonlinehistorico','pedidoonlinehistorico'],['lojadevolucaoadd','lojadevolucaoadd'],['lojadevolucoes','lojadevolucoes']]], ['Carrinhos e pedidos', [['carrinhoadd', "Abre carrinho de compra com item e quantidade solicitada.", '🛒'],['carrinhomostrar', "Mostra carrinho ativo do próprio cliente e seu subtotal.", '🛒'],['carrinhoitemver', "Consulta item, quantidade e preço registrado no carrinho.", '🛒'],['carrinhoalterar', "Altera quantidade de item no carrinho antes do pedido.", '🛒'],['carrinholimpar', "Esvazia carrinho ativo sem gerar pedido ou cobrança.", '🛒'],['pedidoabrir', "Converte carrinho validado em pedido comercial pendente.", '🛒'],['pedidoscomerciais', "Lista pedidoscomerciais comerciais por estado e data de criação.", '🛒'],['pedidocomercialver', "Consulta itens, total e estado de um pedido comercial.", '🛒'],['pedidoatualizar', "Atualiza estado e observação de um pedido comercial.", '🛒'],['pedidoentregar', "Marca pedido comercial como entregue e registra confirmação.", '🛒']]]] },
    comerciogestao: { titulo: '🛍️ COMÉRCIO — GESTÃO', pai: 'comercio', grupos: [['Comandos', [['lojadevolucaoaprovar','lojadevolucaoaprovar'],['lojadevolucaorecusar','lojadevolucaorecusar'],['lojareembolsoadd','lojareembolsoadd'],['lojareembolsos','lojareembolsos'],['lojareembolsoaprovar','lojareembolsoaprovar'],['lojafreteadd','lojafreteadd'],['lojafretes','lojafretes'],['lojafretever','lojafretever'],['lojafreteatribuir','lojafreteatribuir'],['lojavendaadd','lojavendaadd'],['lojavendas','lojavendas'],['lojavendaver','lojavendaver'],['lojaestoquevincular','lojaestoquevincular'],['lojaindicadores','lojaindicadores'],['lojarelatorio','lojarelatorio'],['lojaexportar','lojaexportar']]]] },
    agricultura: { titulo: '🌾 AGRICULTURA', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu agriculturatalhoes','cadastros e operação'],['menu agriculturacultivo','acompanhamento e execução'],['menu agriculturacontrole','gestão e relatórios']]]] },
    agriculturatalhoes: { titulo: '🌾 AGRICULTURA — OPERAÇÃO', pai: 'agricultura', grupos: [['Comandos', [['talhaoadd','talhaoadd'],['talhoes','talhoes'],['talhaover','talhaover'],['talhaoeditar','talhaoeditar'],['safraadd','safraadd'],['safras','safras'],['safraover','safraover'],['safraencerrar','safraencerrar'],['plantioadd','plantioadd'],['plantios','plantios'],['plantiover','plantiover'],['plantioiniciar','plantioiniciar'],['plantioencerrar','plantioencerrar'],['irrigacaoadd','irrigacaoadd'],['irrigacoes','irrigacoes'],['irrigacaover','irrigacaover'],['irrigacaopausar','irrigacaopausar']]]] },
    agriculturacultivo: { titulo: '🌾 AGRICULTURA — ACOMPANHAMENTO', pai: 'agricultura', grupos: [['Comandos', [['irrigacaoretomar','irrigacaoretomar'],['soloamostraadd','soloamostraadd'],['soloamostraver','soloamostraver'],['soloanaliseadd','soloanaliseadd'],['adubacaoadd','adubacaoadd'],['adubacoes','adubacoes'],['adubacaover','adubacaover'],['pragaadd','pragaadd'],['pragas','pragas'],['pragaver','pragaver'],['pragatratar','pragatratar'],['pragafechar','pragafechar'],['colheitaadd','colheitaadd'],['colheitas','colheitas'],['colheitaver','colheitaver'],['colheitainiciar','colheitainiciar'],['colheitaconcluir','colheitaconcluir']]]] },
    agriculturacontrole: { titulo: '🌾 AGRICULTURA — GESTÃO', pai: 'agricultura', grupos: [['Comandos', [['armazenamentoadd','armazenamentoadd'],['armazenamentos','armazenamentos'],['armazenamentover','armazenamentover'],['equipamentoagroadd','equipamentoagroadd'],['equipamentosagro','equipamentosagro'],['equipamentoagroman','equipamentoagroman'],['equipamentoagrofechar','equipamentoagrofechar'],['custoagroadd','custoagroadd'],['custosagro','custosagro'],['custosagrorelatorio','custosagrorelatorio'],['agroexportar','agroexportar'],['agrodashboard','agrodashboard'],['agroinsumoadd','agroinsumoadd'],['agroinsumos','agroinsumos'],['agroinsumover','agroinsumover'],['agroinsumoaplicar','agroinsumoaplicar']]]] },
    imobiliario: { titulo: '🏠 IMOBILIÁRIO', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu imobiliariocadastro','cadastros e operação'],['menu imobiliarilocacoes','acompanhamento e execução'],['menu imobiliariogestao','gestão e relatórios']]]] },
    imobiliariocadastro: { titulo: '🏠 IMOBILIÁRIO — OPERAÇÃO', pai: 'imobiliario', grupos: [['Comandos', [['imoveladd','imoveladd'],['imoveis','imoveis'],['imovelver','imovelver'],['imoveleditar','imoveleditar'],['imovelativar','imovelativar'],['imoveldesativar','imoveldesativar'],['unidadeadd','unidadeadd'],['unidades','unidades'],['unidadever','unidadever'],['unidadeeditar','unidadeeditar'],['proprietarioadd','proprietarioadd'],['proprietarios','proprietarios'],['inquilinoadd','inquilinoadd'],['inquilinos','inquilinos'],['locacaoadd','locacaoadd'],['locacoes','locacoes'],['locacaover','locacaover']]]] },
    imobiliarilocacoes: { titulo: '🏠 IMOBILIÁRIO — ACOMPANHAMENTO', pai: 'imobiliario', grupos: [['Comandos', [['locacaoaprovar','locacaoaprovar'],['locacaoencerrar','locacaoencerrar'],['locacaoprorrogar','locacaoprorrogar'],['vistoriaadd','vistoriaadd'],['vistorias','vistorias'],['vistoriaver','vistoriaver'],['vistoriaaprovar','vistoriaaprovar'],['vistoriareprovar','vistoriareprovar'],['visitaadd','visitaadd'],['visitas','visitas'],['visitaagendar','visitaagendar'],['visitarealizar','visitarealizar'],['manutencaoimoveladd','manutencaoimoveladd'],['manutencoesimovel','manutencoesimovel'],['manutencaoimovelatribuir','manutencaoimovelatribuir'],['manutencaoimovelfechar','manutencaoimovelfechar'],['cobrancaadd','cobrancaadd']]]] },
    imobiliariogestao: { titulo: '🏠 IMOBILIÁRIO — GESTÃO', pai: 'imobiliario', grupos: [['Comandos', [['cobrancas','cobrancas'],['cobrancaver','cobrancaver'],['cobrancaatribuir','cobrancaatribuir'],['cobrancapagar','cobrancapagar'],['cobrancacancelar','cobrancacancelar'],['imovelcontratoadd','imovelcontratoadd'],['imovelcontratos','imovelcontratos'],['imovelcontratover','imovelcontratover'],['imovelcontratoaprovar','imovelcontratoaprovar'],['imovelcontratoarquivar','imovelcontratoarquivar'],['imovelocupacao','imovelocupacao'],['imovelrelatorio','imovelrelatorio'],['imovelexportar','imovelexportar'],['imovelagenda','imovelagenda'],['imovelavaliacaoadd','imovelavaliacaoadd'],['imovelavaliacoes','imovelavaliacoes']]]] },
    sustentabilidade: { titulo: '🌱 SUSTENTABILIDADE', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu sustentabilidadeambiental','cadastros e operação'],['menu sustentabilidadeesg','acompanhamento e execução'],['menu sustentabilidadegovernanca','gestão e relatórios']]]] },
    sustentabilidadeambiental: { titulo: '🌱 SUSTENTABILIDADE — OPERAÇÃO', pai: 'sustentabilidade', grupos: [['Comandos', [['energiaregistro','energiaregistro'],['energiaregistros','energiaregistros'],['energiaver','energiaver'],['energiaeditar','energiaeditar'],['energiarelatorio','energiarelatorio'],['aguaregistro','aguaregistro'],['aguaregistros','aguaregistros'],['aguaver','aguaver'],['aguaeditar','aguaeditar'],['aguarelatorio','aguarelatorio'],['residuoadd','residuoadd'],['residuos','residuos'],['residuover','residuover'],['residuodestinar','residuodestinar'],['residuorejeitar','residuorejeitar'],['emissaoadd','emissaoadd'],['emissoes','emissoes']]]] },
    sustentabilidadeesg: { titulo: '🌱 SUSTENTABILIDADE — ACOMPANHAMENTO', pai: 'sustentabilidade', grupos: [['Comandos', [['emissaover','emissaover'],['emissaoeditar','emissaoeditar'],['emissaovalidar','emissaovalidar'],['carbonometaadd','carbonometaadd'],['carbonometas','carbonometas'],['carbonometaver','carbonometaver'],['carbonometaatualizar','carbonometaatualizar'],['carbonometaconcluir','carbonometaconcluir'],['iniciativaesgadd','iniciativaesgadd'],['iniciativasesg','iniciativasesg'],['iniciativaesgver','iniciativaesgver'],['iniciativaesgatribuir','iniciativaesgatribuir'],['iniciativaesgaprovar','iniciativaesgaprovar'],['iniciativaesgencerrar','iniciativaesgencerrar'],['fornecedoresponsaveladd','fornecedoresponsaveladd'],['fornecedoresresponsaveis','fornecedoresresponsaveis'],['fornecedorresponsavelver','fornecedorresponsavelver']]]] },
    sustentabilidadegovernanca: { titulo: '🌱 SUSTENTABILIDADE — GESTÃO', pai: 'sustentabilidade', grupos: [['Comandos', [['fornecedorresponsavelaprovar','fornecedorresponsavelaprovar'],['incidenteambientaladd','incidenteambientaladd'],['incidentesambientais','incidentesambientais'],['incidenteambientalver','incidenteambientalver'],['incidenteambientaltratar','incidenteambientaltratar'],['incidenteambientalencerrar','incidenteambientalencerrar'],['auditoriaesgadd','auditoriaesgadd'],['auditoriasesg','auditoriasesg'],['auditoriaesgver','auditoriaesgver'],['auditoriaesgaprovar','auditoriaesgaprovar'],['licencaambientaladd','licencaambientaladd'],['licencasambientais','licencasambientais'],['licencaambientalver','licencaambientalver'],['licencaambientalrenovar','licencaambientalrenovar'],['sustentabilidadeindicadores','sustentabilidadeindicadores'],['sustentabilidadeexportar','sustentabilidadeexportar']]]] },
    restaurantes: { titulo: '🍽️ RESTAURANTES', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu restaurantescardapio','cadastros e operação'],['menu restaurantesalao','acompanhamento e execução'],['menu restaurantesgestao','gestão e relatórios']]]] },
    restaurantescardapio: { titulo: '🍽️ RESTAURANTES — OPERAÇÃO', pai: 'restaurantes', grupos: [['Comandos', [['restaurantecardapioadd','restaurantecardapioadd'],['restaurantecardapios','restaurantecardapios'],['pratoadd','pratoadd'],['pratos','pratos'],['pratover','pratover'],['pratoeditar','pratoeditar'],['pratopublicar','pratopublicar'],['pratodesativar','pratodesativar'],['mesaadd','mesaadd'],['mesas','mesas'],['mesaver','mesaver'],['mesapausar','mesapausar'],['reservamesaadd','reservamesaadd'],['reservasmesa','reservasmesa'],['reservamesaver','reservamesaver'],['reservamesaconfirmar','reservamesaconfirmar'],['reservamesacancelar','reservamesacancelar']]]] },
    restaurantesalao: { titulo: '🍽️ RESTAURANTES — ACOMPANHAMENTO', pai: 'restaurantes', grupos: [['Comandos', [['checkinmesa','checkinmesa'],['checkoutmesa','checkoutmesa'],['pedidoadd','pedidoadd'],['pedidos','pedidos'],['pedidover','pedidover'],['pedidoprioridade','pedidoprioridade'],['pedidoaceitar','pedidoaceitar'],['pedidoempreparo','pedidoempreparo'],['pedidopronto','pedidopronto'],['pedidoretirar','pedidoretirar'],['pedidocancelar','pedidocancelar'],['entregarestauranteadd','entregarestauranteadd'],['entregasrestaurante','entregasrestaurante'],['entregarestauranteatribuir','entregarestauranteatribuir'],['entregarestauranteconcluir','entregarestauranteconcluir'],['cozinhaestacaoadd','cozinhaestacaoadd'],['cozinhaestacoes','cozinhaestacoes']]]] },
    restaurantesgestao: { titulo: '🍽️ RESTAURANTES — GESTÃO', pai: 'restaurantes', grupos: [['Comandos', [['cozinhaestacaover','cozinhaestacaover'],['cozinhaestacaoatribuir','cozinhaestacaoatribuir'],['ingredienteadd','ingredienteadd'],['ingredientes','ingredientes'],['ingredientever','ingredientever'],['receitaadd','receitaadd'],['receitasrestaurante','receitasrestaurante'],['receitaver','receitaver'],['avaliacaorestauranteadd','avaliacaorestauranteadd'],['avaliacoesrestaurante','avaliacoesrestaurante'],['avaliacaoresponder','avaliacaoresponder'],['turnoadd','turnoadd'],['turnos','turnos'],['turnover','turnover'],['restauranteindicadores','restauranteindicadores'],['restauranteexportar','restauranteexportar']]]] },
    turismo: { titulo: '🧭 TURISMO', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu turismopacotes','cadastros e operação'],['menu turismoviagens','acompanhamento e execução'],['menu turismoreservas','gestão e relatórios']]]] },
    turismopacotes: { titulo: '🧭 TURISMO — OPERAÇÃO', pai: 'turismo', grupos: [['Comandos', [['turismopacoteadd','turismopacoteadd'],['turismopacotes','turismopacotes'],['turismopacotever','turismopacotever'],['turismopacoteeditar','turismopacoteeditar'],['turismopacotepublicar','turismopacotepublicar'],['turismopacotepausar','turismopacotepausar'],['roteiroturismoadd','roteiroturismoadd'],['roteirosturismo','roteirosturismo'],['roteiroturismover','roteiroturismover'],['roteiroturismoeditar','roteiroturismoeditar'],['roteiroturismovincular','roteiroturismovincular'],['viagemadd','viagemadd'],['viagens','viagens'],['viagemver','viagemver'],['viagematribuir','viagematribuir'],['viagemprioridade','viagemprioridade'],['viageminiciar','viageminiciar']]]] },
    turismoviagens: { titulo: '🧭 TURISMO — ACOMPANHAMENTO', pai: 'turismo', grupos: [['Comandos', [['viagemconcluir','viagemconcluir'],['viagemcancelar','viagemcancelar'],['viagemhistorico','viagemhistorico'],['viagemagenda','viagemagenda'],['hospedagemadd','hospedagemadd'],['hospedagens','hospedagens'],['hospedagemver','hospedagemver'],['hospedagemconfirmar','hospedagemconfirmar'],['hospedagemcancelar','hospedagemcancelar'],['guiaadd','guiaadd'],['guias','guias'],['guiaver','guiaver'],['guiaatribuir','guiaatribuir'],['transferadd','transferadd'],['transfers','transfers'],['transferver','transferver'],['transferagendar','transferagendar']]]] },
    turismoreservas: { titulo: '🧭 TURISMO — GESTÃO', pai: 'turismo', grupos: [['Comandos', [['transferatribuir','transferatribuir'],['transferconcluir','transferconcluir'],['excursaoadd','excursaoadd'],['excursoes','excursoes'],['excursaover','excursaover'],['excursaopublicar','excursaopublicar'],['excursaocancelar','excursaocancelar'],['viajanteadd','viajanteadd'],['viajantes','viajantes'],['viajantever','viajantever'],['voucheradd','voucheradd'],['vouchers','vouchers'],['voucherver','voucherver'],['vouchervalidacao','vouchervalidacao'],['turismorelatorio','turismorelatorio'],['turismoexportar','turismoexportar']]]] },
    oficina: { titulo: '🔧 OFICINA', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu oficinaordens','cadastros e operação'],['menu oficinadiagnosticos','acompanhamento e execução'],['menu oficinacontrole','gestão e relatórios']]]] },
    oficinaordens: { titulo: '🔧 OFICINA — OPERAÇÃO', pai: 'oficina', grupos: [['Comandos', [['veiculooficinaadd','veiculooficinaadd'],['veiculosoficina','veiculosoficina'],['veiculooficinaver','veiculooficinaver'],['veiculooficinaeditar','veiculooficinaeditar'],['clienteoficinaadd','clienteoficinaadd'],['clientesoficina','clientesoficina'],['ordemservicoadd','ordemservicoadd'],['ordensservico','ordensservico'],['ordemservicover','ordemservicover'],['ordemservicoatribuir','ordemservicoatribuir'],['ordemservicoprioridade','ordemservicoprioridade'],['ordemservicoiniciar','ordemservicoiniciar'],['ordemservicopausar','ordemservicopausar'],['ordemservicoretomar','ordemservicoretomar'],['ordemservicofechar','ordemservicofechar'],['ordemservicocancelar','ordemservicocancelar'],['diagnosticoadd','diagnosticoadd']]]] },
    oficinadiagnosticos: { titulo: '🔧 OFICINA — ACOMPANHAMENTO', pai: 'oficina', grupos: [['Comandos', [['diagnosticos','diagnosticos'],['diagnosticover','diagnosticover'],['orcamentooficinaadd','orcamentooficinaadd'],['orcamentosoficina','orcamentosoficina'],['orcamentooficinaver','orcamentooficinaver'],['orcamentooficinaaprovar','orcamentooficinaaprovar'],['orcamentooficinarecusar','orcamentooficinarecusar'],['pecaoficinaadd','pecaoficinaadd'],['pecasoficina','pecasoficina'],['pecaoficinaver','pecaoficinaver'],['pecaoficinavincular','pecaoficinavincular'],['servicooficinaadd','servicooficinaadd'],['servicosoficina','servicosoficina'],['servicooficinaver','servicooficinaver'],['servicooficinapublicar','servicooficinapublicar'],['revisaooficinaadd','revisaooficinaadd'],['revisoesoficina','revisoesoficina']]]] },
    oficinacontrole: { titulo: '🔧 OFICINA — GESTÃO', pai: 'oficina', grupos: [['Comandos', [['revisaooficinaver','revisaooficinaver'],['revisaooficinaagendar','revisaooficinaagendar'],['revisaooficinaconcluir','revisaooficinaconcluir'],['inspecaooficinaadd','inspecaooficinaadd'],['inspecoesoficina','inspecoesoficina'],['inspecaooficinaver','inspecaooficinaver'],['inspecaooficinaaprovar','inspecaooficinaaprovar'],['garantiaoficinaadd','garantiaoficinaadd'],['garantiasoficina','garantiasoficina'],['garantiaoficinaver','garantiaoficinaver'],['garantiaoficinaencerrar','garantiaoficinaencerrar'],['entregaveiculo','entregaveiculo'],['oficinaindicadores','oficinaindicadores'],['oficinaexportar','oficinaexportar'],['garantiaoficinaaprovar','garantiaoficinaaprovar'],['garantiaoficinaexpirar','garantiaoficinaexpirar']]]] },
    construcao: { titulo: '🏗️ CONSTRUÇÃO', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu construcaoobras','cadastros e operação'],['menu construcaoexecucao','acompanhamento e execução'],['menu construcaocontrole','gestão e relatórios']]]] },
    construcaoobras: { titulo: '🏗️ CONSTRUÇÃO — OPERAÇÃO', pai: 'construcao', grupos: [['Comandos', [['obraadd','obraadd'],['obras','obras'],['obraver','obraver'],['obraeditar','obraeditar'],['obraatribuir','obraatribuir'],['obrainiciar','obrainiciar'],['obrapausar','obrapausar'],['obraretomar','obraretomar'],['obraencerrar','obraencerrar'],['obraprioridade','obraprioridade'],['etapaobraadd','etapaobraadd'],['etapasobra','etapasobra'],['etapaobraver','etapaobraver'],['etapaobraatribuir','etapaobraatribuir'],['etapaobraconcluir','etapaobraconcluir'],['frenteobraadd','frenteobraadd'],['frentesobra','frentesobra']]]] },
    construcaoexecucao: { titulo: '🏗️ CONSTRUÇÃO — ACOMPANHAMENTO', pai: 'construcao', grupos: [['Comandos', [['frenteobraver','frenteobraver'],['equipeobraadd','equipeobraadd'],['equipesobra','equipesobra'],['equipeobraatribuir','equipeobraatribuir'],['materialobraadd','materialobraadd'],['materiaisobra','materiaisobra'],['materialobraver','materialobraver'],['materialobrareceber','materialobrareceber'],['equipamentoobraadd','equipamentoobraadd'],['equipamentosobra','equipamentosobra'],['equipamentoobraver','equipamentoobraver'],['inspecaoobraadd','inspecaoobraadd'],['inspecoesobra','inspecoesobra'],['inspecaoobraver','inspecaoobraver'],['inspecaoobraaprovar','inspecaoobraaprovar'],['inspecaoobrareprovar','inspecaoobrareprovar'],['segurancaobraadd','segurancaobraadd']]]] },
    construcaocontrole: { titulo: '🏗️ CONSTRUÇÃO — GESTÃO', pai: 'construcao', grupos: [['Comandos', [['segurancaobras','segurancaobras'],['segurancaobraver','segurancaobraver'],['segurancaobraresolver','segurancaobraresolver'],['medicaoobraadd','medicaoobraadd'],['medicoesobra','medicoesobra'],['medicaoobraver','medicaoobraver'],['medicaoobraaprovar','medicaoobraaprovar'],['custobraadd','custobraadd'],['custosobra','custosobra'],['custosobrarelatorio','custosobrarelatorio'],['naoconformidadeobraadd','naoconformidadeobraadd'],['naoconformidadesobra','naoconformidadesobra'],['naoconformidadeobraver','naoconformidadeobraver'],['naoconformidadeobrafechar','naoconformidadeobrafechar'],['obrarelatorio','obrarelatorio'],['obraexportar','obraexportar']]]] },
    atendimento: { titulo: '🎫 CENTRAL DE ATENDIMENTO', pai: 'principal', intro: 'Chamados privados por solicitante, equipe e grupo. Abra um chamado e acompanhe o ID.', grupos: [['Áreas', [['menu atendimentogeral', 'abrir e acompanhar chamados'], ['menu atendimentogestao', 'fila e operações da equipe'], ['menu atendimentoadmin', 'configuração e respostas'], ['menu atendimentobase', 'conhecimento e relatórios']]]] },
    agendamentos: { titulo: '🗓️ AGENDA E RESERVAS', pai: 'principal', intro: 'Gerencie reservas, serviços e disponibilidade do grupo.', grupos: [['Seções', [['menu agendamentosclientes','consultas e reservas'],['menu agendamentosestados','confirmações e presença'],['menu agendamentoscatalogo','serviços e profissionais'],['menu agendamentosdisponibilidade','horários e recursos'],['menu agendamentosgestao','configuração e relatórios']]]] },
    agendamentosclientes: { titulo: '📅 RESERVAS', pai: 'agendamentos', grupos: [['Clientes', [['agendar','cria reserva'],['agenda','agenda de hoje'],['agendamentos','lista reservas'],['agendamentover','detalhes por ID'],['agendamentomeus','minhas reservas'],['agendamentobuscar','busca reservas'],['agendamentododia','agenda por data'],['agendamentosemana','próximos sete dias'],['agendamentomes','agenda mensal'],['agendamentoreagendar','reagenda reserva']]]] },
    agendamentosestados: { titulo: '🔄 ESTADOS E PRESENÇA', pai: 'agendamentos', grupos: [['Operação', [['agendamentoconfirmar','confirma reserva'],['agendamentorecusar','recusa reserva'],['agendamentocancelar','cancela reserva'],['agendamentofinalizar','finaliza atendimento'],['agendamentofaltou','registra falta'],['agendamentopresenca','registra presença'],['agendamentohistorico','histórico'],['agendamentotags','marcadores'],['agendamentolocal','local da reserva'],['agendamentoobservacao','observação']]]] },
    agendamentoscatalogo: { titulo: '👥 SERVIÇOS E PROFISSIONAIS', pai: 'agendamentos', grupos: [['Catálogo', [['agendamentoprofissionais','lista profissionais'],['agendamentoprofissionaladd','cadastra profissional'],['agendamentoprofissionalremover','remove profissional'],['agendamentoservicos','lista serviços'],['agendamentoservicoadd','cadastra serviço'],['agendamentoservicoremover','remove serviço'],['agendamentoliberar','libera profissional'],['agendamentocategoria','classifica reserva'],['agendamentocategoriaadd','cria categoria'],['agendamentocategoriaremover','remove categoria']]]] },
    agendamentosdisponibilidade: { titulo: '🕒 DISPONIBILIDADE E RECURSOS', pai: 'agendamentos', grupos: [['Horários', [['agendamentodisponibilidade','consulta horários livres'],['agendamentoslots','lista slots'],['agendamentobloquear','bloqueia horário'],['agendamentodesbloquear','remove bloqueio'],['agendamentorecursos','lista recursos'],['agendamentorecursoadd','cadastra recurso'],['agendamentorecursoremover','remove recurso'],['agendamentorecursoatribuir','atribui recurso à reserva'],['agendamentolistaespera','lista espera'],['agendamentoesperaadd','entra na espera'],['agendamentoesperaremover','sai da espera']]]] },
    agendamentosgestao: { titulo: '⚙️ CONFIGURAÇÃO E RELATÓRIOS', pai: 'agendamentos', grupos: [['Gestão', [['agendamentoconfiguracao','consulta regras'],['agendamentoconfigurar','altera regras'],['agendamentohorarios','horários semanais'],['agendamentohorarioadd','define expediente'],['agendamentohorarioremover','fecha dia'],['agendamentolembretes','lista lembretes'],['agendamentolembrete','define lembrete'],['agendamentostatisticas','estatísticas'],['agendamentorelatorio','relatório por período'],['agendamentoexportar','exporta CSV']]]] },
    estoque: { titulo: '📦 ESTOQUE E INVENTÁRIO', pai: 'principal', intro: 'Controle produtos, compras, reservas e contagens físicas do grupo.', grupos: [['Seções', [['menu estoqueprodutos','cadastro e catálogo'],['menu estoquemovimentos','entradas, saídas e reservas'],['menu estoqueinventarios','inventário, locais e fornecedores'],['menu estoquecompras','compras, validade e alertas'],['menu estoqueanalise','custos, relatórios e configuração']]]
            ,['Lote 24 — estoque', [['l24estoquefigurinhafilacriar', 'Cria fila de figurinhas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquefigurinhafilacriar <título> | <detalhes>.', '✨'], ['l24estoquefigurinhafilalistar', 'Lista fila de figurinhas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquefigurinhafilalistar [estado].', '✨'], ['l24estoquefigurinhafilaver', 'Consulta detalhes de fila de figurinhas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquefigurinhafilaver <id>.', '✨'], ['l24estoquefigurinhafilaeditar', 'Edita fila de figurinhas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquefigurinhafilaeditar <id> <campo> <valor>.', '✨'], ['l24estoquemidialegendacriar', 'Cria legendas de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidialegendacriar <título> | <detalhes>.', '✨'], ['l24estoquemidialegendalistar', 'Lista legendas de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidialegendalistar [estado].', '✨'], ['l24estoquemidialegendaver', 'Consulta detalhes de legendas de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidialegendaver <id>.', '✨'], ['l24estoquemidialegendaeditar', 'Edita legendas de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidialegendaeditar <id> <campo> <valor>.', '✨'], ['l24estoquemidialicencacriar', 'Cria registros de licença de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidialicencacriar <título> | <detalhes>.', '✨'], ['l24estoquemidialicencalistar', 'Lista registros de licença de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidialicencalistar [estado].', '✨'], ['l24estoquemidialicencaver', 'Consulta detalhes de registros de licença de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidialicencaver <id>.', '✨'], ['l24estoquemidialicencaeditar', 'Edita registros de licença de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidialicencaeditar <id> <campo> <valor>.', '✨'], ['l24estoquemidiacatalogocriar', 'Cria catálogos de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidiacatalogocriar <título> | <detalhes>.', '✨'], ['l24estoquemidiacatalogolistar', 'Lista catálogos de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidiacatalogolistar [estado].', '✨'], ['l24estoquemidiacatalogover', 'Consulta detalhes de catálogos de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidiacatalogover <id>.', '✨'], ['l24estoquemidiacatalogoeditar', 'Edita catálogos de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidiacatalogoeditar <id> <campo> <valor>.', '✨'], ['l24estoquemidiacolecaocriar', 'Cria coleções de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidiacolecaocriar <título> | <detalhes>.', '✨'], ['l24estoquemidiacolecaolistar', 'Lista coleções de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidiacolecaolistar [estado].', '✨'], ['l24estoquemidiacolecaover', 'Consulta detalhes de coleções de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidiacolecaover <id>.', '✨'], ['l24estoquemidiacolecaoeditar', 'Edita coleções de mídia com validação, isolamento por grupo e trilha de auditoria. Uso: #l24estoquemidiacolecaoeditar <id> <campo> <valor>.', '✨']]]] },
    estoqueprodutos: { titulo: '📦 PRODUTOS', pai: 'estoque', grupos: [['Catálogo', [['produtoadd','cadastra produto'],['produtos','lista produtos'],['produtover','detalhes por SKU'],['produtobuscar','busca produto'],['produtoeditar','edita cadastro'],['produtoremover','inativa produto'],['produtopreco','altera preço'],['produtocategoria','classifica produto'],['produtocategoriaadd','cria categoria'],['produtocategoriaremover','remove categoria']]]] },
    estoquemovimentos: { titulo: '📊 MOVIMENTAÇÕES', pai: 'estoque', grupos: [['Saldo', [['estoqueentrada','entrada de saldo'],['estoquesaida','saída de saldo'],['estoqueajustar','ajuste físico'],['estoqueposicao','posição atual'],['estoquemovimentos','histórico de movimentos'],['estoqueminimo','limite de reposição'],['estoquealertas','alertas ativos'],['estoquereservar','reserva saldo'],['estoqueliberar','libera reserva'],['estoquereservas','lista reservas']]]] },
    estoqueinventarios: { titulo: '🧮 INVENTÁRIO E LOCAIS', pai: 'estoque', grupos: [['Operação', [['estoquetransferir','transfere saldo total'],['estoqueinventario','resumo físico'],['estoquecontageminiciar','abre contagem'],['estoquecontagemregistrar','registra contagem'],['estoquecontagemfechar','fecha contagem'],['estoquelocalizacoes','lista locais'],['estoquelocaladd','cria local'],['estoquelocalremover','remove local'],['estoquefornecedores','lista fornecedores'],['estoquefornecedoradd','cadastra fornecedor']]]] },
    estoquecompras: { titulo: '🚚 COMPRAS E VALIDADE', pai: 'estoque', grupos: [['Compras', [['estoquefornecedorremover','remove fornecedor'],['estoquecompraabrir','abre pedido'],['estoquecompras','lista pedidos'],['estoquecomprareceber','recebe pedido'],['estoquecompracancelar','cancela pedido'],['estoquevalidade','próximos vencimentos'],['estoquepereciveis','lista perecíveis'],['estoqueperda','registra perda'],['estoquealertaadd','define alerta SKU'],['estoquealertaremover','remove alerta SKU']]]] },
    estoqueanalise: { titulo: '📈 ANÁLISE E CONFIGURAÇÃO', pai: 'estoque', grupos: [['Gestão', [['estoquecustos','custos e valor imobilizado'],['estoqueprecos','preços de venda'],['estoquebuscar','busca estoque'],['estoquerelatorio','relatório de movimentos'],['estoqueexportar','exporta CSV'],['estoqueconfig','consulta configuração'],['estoqueconfigurar','altera configuração'],['estoquecategorias','lista categorias'],['estoquebalanco','balanço do estoque'],['estoquedashboard','painel de estoque']]]] },
    crm: { titulo: '👥 CRM E PIPELINE', pai: 'principal', intro: 'Organize contatos, leads, tarefas, consentimentos e segmentos.', grupos: [['Seções', [['menu crmcontatos','cadastro e relacionamento'],['menu crmleads','leads e origens'],['menu crmtarefas','tarefas e lembretes'],['menu crmsegmentos','segmentação e consentimento'],['menu crmrelatorios','relatórios e configuração']]]
            ,['Lote 24 — crm', [['l24crmiapromptcriar', 'Cria modelos de perguntas para IA com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiapromptcriar <título> | <detalhes>.', '✨'], ['l24crmiapromptlistar', 'Lista modelos de perguntas para IA com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiapromptlistar [estado].', '✨'], ['l24crmiapromptver', 'Consulta detalhes de modelos de perguntas para IA com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiapromptver <id>.', '✨'], ['l24crmiaprompteditar', 'Edita modelos de perguntas para IA com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiaprompteditar <id> <campo> <valor>.', '✨'], ['l24crmiaresumocriar', 'Cria preferências de resumo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiaresumocriar <título> | <detalhes>.', '✨'], ['l24crmiaresumolistar', 'Lista preferências de resumo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiaresumolistar [estado].', '✨'], ['l24crmiaresumover', 'Consulta detalhes de preferências de resumo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiaresumover <id>.', '✨'], ['l24crmiaresumoeditar', 'Edita preferências de resumo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiaresumoeditar <id> <campo> <valor>.', '✨'], ['l24crmiatraducaocriar', 'Cria glossários de tradução com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiatraducaocriar <título> | <detalhes>.', '✨'], ['l24crmiatraducaolistar', 'Lista glossários de tradução com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiatraducaolistar [estado].', '✨'], ['l24crmiatraducaover', 'Consulta detalhes de glossários de tradução com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiatraducaover <id>.', '✨'], ['l24crmiatraducaoeditar', 'Edita glossários de tradução com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiatraducaoeditar <id> <campo> <valor>.', '✨'], ['l24crmiacontextocriar', 'Cria contextos de conversa com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiacontextocriar <título> | <detalhes>.', '✨'], ['l24crmiacontextolistar', 'Lista contextos de conversa com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiacontextolistar [estado].', '✨'], ['l24crmiacontextover', 'Consulta detalhes de contextos de conversa com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiacontextover <id>.', '✨'], ['l24crmiacontextoeditar', 'Edita contextos de conversa com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiacontextoeditar <id> <campo> <valor>.', '✨'], ['l24crmiafontecriar', 'Cria fontes autorizadas para consulta com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiafontecriar <título> | <detalhes>.', '✨'], ['l24crmiafontelistar', 'Lista fontes autorizadas para consulta com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiafontelistar [estado].', '✨'], ['l24crmiafontever', 'Consulta detalhes de fontes autorizadas para consulta com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiafontever <id>.', '✨'], ['l24crmiafonteeditar', 'Edita fontes autorizadas para consulta com validação, isolamento por grupo e trilha de auditoria. Uso: #l24crmiafonteeditar <id> <campo> <valor>.', '✨']]]] },
    crmcontatos: { titulo: '👥 CONTATOS', pai: 'crm', grupos: [['Cadastro', [['contatoadd','novo contato'],['contatos','lista contatos'],['contatover','detalhes'],['contatobuscar','busca'],['contatoeditar','edita dados'],['contatoremover','remove contato'],['contatoatribuir','atribui responsável'],['contatoetapa','move no funil'],['contatoetapas','lista etapas'],['contatoetapaadd','cria etapa']]]] },
    crmleads: { titulo: '🎯 LEADS E HISTÓRICO', pai: 'crm', grupos: [['Relacionamento', [['contatoetaparemover','remove etapa'],['contatotag','define tags'],['contatotags','lista tags'],['contatonota','adiciona nota'],['contatonotas','lista notas'],['contatohistorico','histórico'],['contatooptin','consentimento de marketing'],['contatooptout','opt-out de marketing'],['contatoexportar','exporta contatos'],['contatoimportar','importa contatos']]]] },
    crmtarefas: { titulo: '📌 LEADS E TAREFAS', pai: 'crm', grupos: [['Pipeline', [['leadadd','novo lead'],['leads','lista leads'],['leadconverter','converte lead'],['leadperdido','marca perdido'],['leadprioridade','define prioridade'],['leadorigem','altera origem'],['leadorigens','lista origens'],['leadorigemadd','cria origem'],['leadorigemremover','remove origem'],['crmtarefacriar','cria tarefa']]]] },
    crmsegmentos: { titulo: '⏰ TAREFAS E SEGMENTOS', pai: 'crm', grupos: [['Acompanhamento', [['crmtarefas','lista tarefas'],['crmtarefaver','detalhes tarefa'],['crmtarefaconcluir','conclui tarefa'],['crmtarefacancelar','cancela tarefa'],['crmtarefareagendar','reagenda tarefa'],['crmtarefaatribuir','atribui tarefa'],['lembreteadd','cria lembrete'],['lembretes','lista lembretes'],['lembreteremover','remove lembrete'],['segmentoadd','cria segmento']]]] },
    crmrelatorios: { titulo: '📊 RELATÓRIOS E CONFIGURAÇÃO', pai: 'crm', grupos: [['Análise', [['segmentos','lista segmentos'],['segmentover','consulta segmento'],['segmentoremo','remove segmento'],['segmentotag','aplica tag em lote'],['crmrelatorio','relatório CRM'],['crmfunil','funil de vendas'],['crmatividade','atividade recente'],['crmconfig','configuração'],['crmconfigurar','altera configuração'],['crmexportar','exporta CRM'],['crmconsentimentos','opt-ins ativos']]]] },
    marketing: { titulo: '📣 MARKETING E FIDELIDADE', pai: 'principal', intro: 'Planeje campanhas consentidas, cupons, promoções, pesquisas e fidelidade.', grupos: [['Seções', [['menu marketingcampanhas','planejamento de campanhas'],['menu marketingcupons','cupons e promoções'],['menu marketingfidelidade','pontos e recompensas'],['menu marketingpesquisas','pesquisas e indicações'],['menu marketinggestao','público, métricas e configuração']]]] },
    marketingcampanhas: { titulo: '📣 CAMPANHAS', pai: 'marketing', grupos: [['Planejamento', [['campanhaadd','cria rascunho'],['campanhas','lista campanhas'],['campanhaver','detalhes'],['campanhaeditar','edita rascunho'],['campanhasegmento','define segmento'],['campanhacanal','define canal'],['campanhaorcamento','orçamento'],['campanhapreview','prévia consentida'],['campanhaplanejar','planeja sem disparo'],['campanhapausar','pausa']]]] },
    marketingcupons: { titulo: '🎟️ CUPONS E PROMOÇÕES', pai: 'marketing', grupos: [['Ofertas', [['campanharetomar','retoma planejamento'],['campanhacancelar','cancela campanha'],['campanharesultados','métricas'],['campanhaexportar','exporta CSV'],['cupomadd','cria cupom'],['cupons','lista cupons'],['cupomver','detalhes'],['cupomeditar','edita cupom'],['cupomativar','ativa cupom'],['cupomdesativar','desativa cupom']]]] },
    marketingfidelidade: { titulo: '⭐ FIDELIDADE', pai: 'marketing', grupos: [['Pontos', [['cupomremover','remove cupom sem uso'],['cupomvalidar','valida código'],['cupomusar','registra uso'],['cupomhistorico','histórico de cupom'],['promocaoadd','cria promoção'],['promocoes','lista promoções'],['promocaover','detalhes'],['promocaoativar','ativa promoção'],['promocaoencerrar','encerra promoção'],['promocaoaplicar','calcula desconto']]]] },
    marketingpesquisas: { titulo: '🗳️ PESQUISAS E INDICAÇÕES', pai: 'marketing', grupos: [['Relacionamento', [['fidelidadeconfig','taxa de pontos'],['fidelidadepontos','saldo de pontos'],['fidelidadeadicionar','credita pontos'],['fidelidaderemover','debita pontos'],['fidelidaderesgatar','resgata pontos'],['fidelidadehistorico','histórico de pontos'],['pesquisaadd','cria pesquisa'],['pesquisas','lista pesquisas'],['pesquisaver','pergunta e opções'],['pesquisavotar','registra voto']]]] },
    marketinggestao: { titulo: '📊 GESTÃO DE MARKETING', pai: 'marketing', grupos: [['Governança', [['pesquisaresultados','apura votos'],['pesquisafechar','encerra pesquisa'],['indicacaoadd','registra indicação'],['indicacoes','lista indicações'],['indicacaover','detalhes'],['indicacaoconverter','converte lead'],['indicacaocancelar','cancela indicação'],['marketingoptins','lista opt-ins'],['marketingrelatorio','relatório'],['marketingconfigurar','configura limites'],['marketingaudiencia','público consentido']]]] },
    financas: { titulo: '💰 FINANÇAS E CAIXA', pai: 'principal', intro: 'Controle lançamentos, contas, caixa, recebimentos, pagamentos e orçamento.', grupos: [['Seções', [['menu finlancamentos','lançamentos e categorias'],['menu fincontas','contas e saldos'],['menu fincaixa','caixa e recebimentos'],['menu finpendencias','pagamentos e conciliação'],['menu finrelatorios','orçamentos e relatórios']]]] },
    finlancamentos: { titulo: '📒 LANÇAMENTOS', pai: 'financas', grupos: [['Movimentos', [['finlancamentoadd','novo lançamento'],['finlancamentos','lista lançamentos'],['finlancamentover','detalhes'],['finlancamentoeditar','edita pendente'],['finlancamentoremover','remove pendente'],['finreceitaadd','registra receita'],['findespesaadd','registra despesa'],['fintransferenciaadd','transfere entre contas'],['fincategorias','lista categorias'],['fincategoriaadd','cria categoria']]]] },
    fincontas: { titulo: '🏦 CONTAS E SALDOS', pai: 'financas', grupos: [['Contas', [['fincategoriaremover','remove categoria vazia'],['fincontas','lista contas'],['fincontaadd','cria conta'],['fincontaremover','remove conta vazia'],['fincontaprincipal','define padrão'],['finsaldo','consulta saldos'],['finextrato','extrato'],['fincaixaabrir','abre caixa'],['fincaixafechar','fecha caixa'],['fincaixastatus','estado do caixa']]]] },
    fincaixa: { titulo: '💵 CAIXA E RECEBIMENTOS', pai: 'financas', grupos: [['Operação', [['fincaixasuprimento','suprimento'],['fincaixaretirada','retirada'],['finrecebimentos','contas a receber'],['finrecebimentoadd','cria recebível'],['finrecebimentoconfirmar','confirma recebimento'],['finrecebimentocancelar','cancela recebível'],['finrecebimentover','detalhes'],['finpagamentospendentes','contas a pagar'],['finpagamentoadd','cria pagamento'],['finpagamentoconfirmar','confirma pagamento']]]] },
    finpendencias: { titulo: '📅 PAGAMENTOS E CONCILIAÇÃO', pai: 'financas', grupos: [['Controle', [['finpagamentocancelar','cancela pagamento'],['finpagamentover','detalhes'],['finvencimentos','lista vencimentos'],['finconciliar','concilia lançamento'],['finconciliacao','pendências de conciliação'],['finrecorrenteadd','cria recorrência'],['finrecorrentes','lista recorrências'],['finrecorrentever','detalhes'],['finrecorrenteativar','ativa modelo'],['finrecorrentedesativar','desativa modelo']]]] },
    finrelatorios: { titulo: '📊 ORÇAMENTO E RELATÓRIOS', pai: 'financas', grupos: [['Gestão', [['finorcamentoadd','cria orçamento'],['finorcamentos','lista orçamentos'],['finorcamentover','detalhes'],['finorcamentolimite','altera limite'],['finorcamentorelatorio','execução orçamentária'],['finfluxo','fluxo de caixa'],['finrelatorio','relatório consolidado'],['finexportar','exporta CSV'],['finconfig','configuração'],['finconfigurar','altera configuração'],['findashboard','painel financeiro']]]] },
    votacoes: { titulo: '🗳️ VOTAÇÕES', pai: 'principal', intro: 'Escolha uma seção para abrir os comandos.', grupos: [['Seções', [['menu votacoesgestao','cadastros e operação'],['menu votacoescedulas','acompanhamento e execução'],['menu votacoesassembleia','governança e relatórios']]]
            ,['Lote 24 — votacoes', [['l24votacoesgruporegracriar', 'Cria regras operacionais de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgruporegracriar <título> | <detalhes>.', '✨'], ['l24votacoesgruporegralistar', 'Lista regras operacionais de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgruporegralistar [estado].', '✨'], ['l24votacoesgruporegraver', 'Consulta detalhes de regras operacionais de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgruporegraver <id>.', '✨'], ['l24votacoesgruporegraeditar', 'Edita regras operacionais de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgruporegraeditar <id> <campo> <valor>.', '✨'], ['l24votacoesgrupoboasvindascriar', 'Cria fluxos de boas-vindas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupoboasvindascriar <título> | <detalhes>.', '✨'], ['l24votacoesgrupoboasvindaslistar', 'Lista fluxos de boas-vindas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupoboasvindaslistar [estado].', '✨'], ['l24votacoesgrupoboasvindasver', 'Consulta detalhes de fluxos de boas-vindas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupoboasvindasver <id>.', '✨'], ['l24votacoesgrupoboasvindaseditar', 'Edita fluxos de boas-vindas com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupoboasvindaseditar <id> <campo> <valor>.', '✨'], ['l24votacoesgrupoantispamcriar', 'Cria regras antispam com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupoantispamcriar <título> | <detalhes>.', '✨'], ['l24votacoesgrupoantispamlistar', 'Lista regras antispam com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupoantispamlistar [estado].', '✨'], ['l24votacoesgrupoantispamver', 'Consulta detalhes de regras antispam com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupoantispamver <id>.', '✨'], ['l24votacoesgrupoantispameditar', 'Edita regras antispam com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupoantispameditar <id> <campo> <valor>.', '✨'], ['l24votacoesgrupoagendacriar', 'Cria agendas de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupoagendacriar <título> | <detalhes>.', '✨'], ['l24votacoesgrupoagendalistar', 'Lista agendas de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupoagendalistar [estado].', '✨'], ['l24votacoesgrupoagendaver', 'Consulta detalhes de agendas de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupoagendaver <id>.', '✨'], ['l24votacoesgrupoagendaeditar', 'Edita agendas de grupo com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupoagendaeditar <id> <campo> <valor>.', '✨'], ['l24votacoesgrupomoderacaocriar', 'Cria protocolos de moderação com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupomoderacaocriar <título> | <detalhes>.', '✨'], ['l24votacoesgrupomoderacaolistar', 'Lista protocolos de moderação com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupomoderacaolistar [estado].', '✨'], ['l24votacoesgrupomoderacaover', 'Consulta detalhes de protocolos de moderação com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupomoderacaover <id>.', '✨'], ['l24votacoesgrupomoderacaoeditar', 'Edita protocolos de moderação com validação, isolamento por grupo e trilha de auditoria. Uso: #l24votacoesgrupomoderacaoeditar <id> <campo> <valor>.', '✨']]]] },
    votacoesgestao: { titulo: '🗳️ VOTAÇÕES — OPERAÇÃO', pai: 'votacoes', grupos: [['Comandos', [['votacaocriar','votacaocriar'],['votacoes','votacoes'],['votacaover','votacaover'],['votacaoabrir','votacaoabrir'],['votacaoencerrar','votacaoencerrar'],['votacaocancelar','votacaocancelar'],['votacaoreabrir','votacaoreabrir'],['votacaoeditar','votacaoeditar'],['votacaoopcao','votacaoopcao'],['votacaoexcluir','votacaoexcluir'],['votacaoreordenar','votacaoreordenar'],['votacaomodo','votacaomodo'],['votacaoanonima','votacaoanonima'],['votacaoprazo','votacaoprazo'],['votacaoprorrogar','votacaoprorrogar'],['votacaoquorum','votacaoquorum'],['votacaolimite','votacaolimite']]]] },
    votacoescedulas: { titulo: '🗳️ VOTAÇÕES — ACOMPANHAMENTO', pai: 'votacoes', grupos: [['Comandos', [['votacaovotar','votacaovotar'],['votacaoalterar','votacaoalterar'],['votacaoretirar','votacaoretirar'],['votacaomeuvoto','votacaomeuvoto'],['votacaocontagem','votacaocontagem'],['votacaoresultado','votacaoresultado'],['votacaoapuracao','votacaoapuracao'],['votacaoexportar','votacaoexportar'],['votacaoparticipacao','votacaoparticipacao'],['votacaoelegiveis','votacaoelegiveis'],['votacaoaddmembro','votacaoaddmembro'],['votacaoremovermembro','votacaoremovermembro'],['votacaobloquear','votacaobloquear'],['votacaodesbloquear','votacaodesbloquear'],['votacaocandidato','votacaocandidato'],['votacaocandidatos','votacaocandidatos'],['votacaoretirarcandidato','votacaoretirarcandidato']]]] },
    votacoesassembleia: { titulo: '🗳️ VOTAÇÕES — GESTÃO', pai: 'votacoes', grupos: [['Comandos', [['votacaodebate','votacaodebate'],['votacaocomentar','votacaocomentar'],['votacaocomentarios','votacaocomentarios'],['votacaocontestar','votacaocontestar'],['votacaoresolver','votacaoresolver'],['votacaoauditoria','votacaoauditoria'],['votacaohistorico','votacaohistorico'],['votacaoagendar','votacaoagendar'],['votacaoagenda','votacaoagenda'],['votacaocancelaragendamento','votacaocancelaragendamento'],['votacaoduplicar','votacaoduplicar'],['votacaoarquivar','votacaoarquivar'],['votacaoarquivadas','votacaoarquivadas'],['votacaomodelo','votacaomodelo'],['votacaomodelos','votacaomodelos'],['votacaousarmodelo','votacaousarmodelo']]]] },
    logistica: { titulo: '🚚 LOGÍSTICA E ENTREGAS', pai: 'principal', intro: 'Gerencie entregas, motoristas, veículos, rotas, áreas, taxas e comprovantes.', grupos: [['Seções', [['menu logentregas','gestão de entregas'],['menu logfrota','motoristas e veículos'],['menu logrotas','rotas e paradas'],['menu logareas','áreas e taxas'],['menu loggestao','comprovantes e relatórios']]]] },
    logentregas: { titulo: '📦 ENTREGAS', pai: 'logistica', grupos: [['Operação', [['logentregaadd','cria entrega'],['logentregas','lista entregas'],['logentregaver','detalhes'],['logentregaeditar','edita pendente'],['logentregaatribuir','atribui motorista e veículo'],['logentregastatus','altera status'],['logentregaagendar','agenda entrega'],['logentregaatrasadas','atrasadas'],['logentregaconcluir','conclui com comprovante'],['logentregacancelar','cancela pendente'],['logentregaspendentes','sem rota']]]] },
    logfrota: { titulo: '🚐 FROTA E MANUTENÇÃO', pai: 'logistica', grupos: [['Recursos', [['logmotoristaadd','cadastra motorista'],['logmotoristas','lista motoristas'],['logmotoristaver','detalhes'],['logmotoristaeditar','edita motorista'],['logmotoristaativar','ativa'],['logmotoristainativar','inativa'],['logveiculoadd','cadastra veículo'],['logveiculos','lista frota'],['logveiculover','detalhes'],['logveiculoeditar','edita veículo'],['logveiculoatribuir','vincula motorista']]]] },
    logrotas: { titulo: '🗺️ ROTAS E PARADAS', pai: 'logistica', grupos: [['Planejamento', [['logveiculomanutencaoadd','agenda manutenção'],['logveiculomanutencoes','lista manutenções'],['logveiculomanutencaofechar','conclui manutenção'],['logveiculomanutencaocancelar','cancela manutenção'],['logrotaadd','cria rota'],['logrotas','lista rotas'],['logrotaver','detalhes'],['logrotapontos','sequência de paradas'],['logrotaatribuir','atribui motorista e veículo'],['logrotainiciar','inicia rota'],['logrotafinalizar','finaliza rota']]]] },
    logareas: { titulo: '📍 ÁREAS E TAXAS', pai: 'logistica', grupos: [['Cobertura', [['logareaadd','cadastra área'],['logareas','lista áreas'],['logareaver','detalhes'],['logarearemover','remove área sem vínculos'],['logtaxaadd','define taxa'],['logtaxas','lista taxas'],['logtaxaver','detalhes da taxa'],['logtaxaremover','remove taxa']]]] },
    loggestao: { titulo: '🧾 COMPROVANTES E GESTÃO', pai: 'logistica', grupos: [['Controle', [['logcomprovanteadd','registra comprovante'],['logcomprovantes','lista comprovantes'],['logcomprovantever','consulta comprovante'],['logentregaproblema','registra ocorrência'],['logentregasporcliente','histórico do cliente'],['logrelatorio','relatório logístico'],['logexportar','exporta CSV'],['logconfig','configuração'],['logconfigurar','altera configuração'],['logdashboard','painel logístico']]]] },
    atendimentogeral: { titulo: '🎫 CHAMADOS', pai: 'atendimento', grupos: [['Solicitante', [['ticketabrir', 'abre chamado', '🎫'], ['tickets', 'lista chamados acessíveis', '📋'], ['ticketver', 'detalhes do chamado', '🔎'], ['ticketmeus', 'seus chamados', '👤'], ['ticketbuscar', 'busca por texto', '🔍'], ['ticketcomentar', 'adiciona comentário', '💬'], ['ticketcomentarios', 'lista comentários', '🗨️'], ['tickethistorico', 'trilha de auditoria', '📚'], ['ticketfechar', 'fecha chamado', '🔒'], ['ticketreabrir', 'reabre chamado', '🔓'], ['ticketfeedback', 'avalia atendimento', '⭐'], ['ticketcancelar', 'cancela chamado aberto', '✖️']]], ['Chamados de suporte', [['chamadoabrir', "Abre chamado de suporte com assunto, descrição e prioridade inicial.", '🎫'],['chamados', "Lista chamados de suporte por estado e prioridade.", '🎫'],['chamadover', "Consulta solicitante, responsável, prazo e histórico de um chamado.", '🎫'],['chamadoatribuir', "Atribui chamado de suporte a um atendente identificado.", '🎫'],['chamadoencerrar', "Encerra chamado de suporte com resumo da solução aplicada.", '🎫']]]] },
    atendimentogestao: { titulo: '🛠️ OPERAÇÃO DA EQUIPE', pai: 'atendimento', grupos: [['Fila e execução', [['ticketatribuir', 'atribui atendente', '👥'], ['ticketassumir', 'assume chamado', '🙋'], ['ticketliberar', 'devolve à fila', '↩️'], ['ticketstatus', 'altera status', '🔄'], ['ticketprioridade', 'define prioridade', '🚦'], ['ticketcategoria', 'classifica chamado', '🏷️'], ['tickettags', 'define tags', '🔖'], ['ticketmarcar', 'segue chamado', '👁️'], ['ticketdesmarcar', 'deixa de seguir', '🙈'], ['ticketresolver', 'registra resolução', '✅'], ['ticketescalar', 'eleva prioridade', '⬆️'], ['tickettransferir', 'transfere atendente', '🔁'], ['ticketarquivar', 'arquiva encerrado', '🗄️'], ['ticketpendentes', 'sem responsável', '📥'], ['ticketatrasados', 'fora do SLA', '⏰'], ['ticketfilas', 'lista filas', '📥'], ['ticketfilaadd', 'cria fila', '➕'], ['ticketfila', 'move chamado de fila', '↔️']]]] },
    atendimentoadmin: { titulo: '⚙️ CONFIGURAÇÃO E RESPOSTAS', pai: 'atendimento', grupos: [['Central', [['ticketstats', 'estatísticas', '📊'], ['ticketconfig', 'consulta configuração', '⚙️'], ['ticketconfigurar', 'altera configuração', '🛠️'], ['ticketcategorias', 'lista categorias', '🏷️'], ['ticketcategoriaadd', 'cria categoria', '➕'], ['ticketcategoriaremover', 'remove categoria', '➖'], ['ticketmacros', 'lista macros', '⚡'], ['ticketmacroadd', 'cria macro', '➕'], ['ticketmacroremover', 'remove macro', '➖'], ['ticketmacroaplicar', 'aplica macro', '🧩'], ['ticketrespostas', 'respostas padrão', '💬'], ['ticketrespostaadd', 'cadastra resposta', '➕'], ['ticketrespostaremover', 'remove resposta', '➖']]], ['SLA, respostas e escalações', [['respostapadraocriar', "Cadastra resposta padrão para uma dúvida recorrente de atendimento.", '🎫'],['respostasprontas', "Lista respostas padrão disponíveis para a equipe de atendimento.", '🎫'],['respostapadraover', "Consulta texto e contexto de uma resposta padrão.", '🎫'],['respostapadraoeditar', "Edita conteúdo de uma resposta padrão de atendimento.", '🎫'],['respostapadraoarquivar', "Arquiva resposta padrão que deixou de ser válida.", '🎫'],['slacriar', "Define política de SLA com prazo de primeira resposta e resolução.", '🎫'],['slas', "Lista políticas de SLA aplicadas à fila de atendimento.", '🎫'],['slaver', "Consulta prazos e prioridade de uma política de SLA.", '🎫'],['slaeditar', "Ajusta prazo ou prioridade de uma política de SLA.", '🎫'],['slaencerrar', "Desativa política de SLA e registra justificativa.", '🎫'],['escalacaoabrir', "Abre escalação de suporte com motivo e equipe de destino.", '🎫'],['escalacoes', "Lista escalações de suporte pendentes e resolvidas.", '🎫'],['escalacaover', "Consulta motivo, nível e histórico de uma escalação.", '🎫'],['escalacaoassumir', "Assume responsabilidade por escalação de suporte.", '🎫'],['escalacaoresolver', "Resolve escalação de suporte e registra a providência tomada.", '🎫']]]] },
    atendimentobase: { titulo: '📚 CONHECIMENTO E RELATÓRIOS', pai: 'atendimento', grupos: [['Base e análise', [['ticketkb', 'lista artigos', '📚'], ['ticketkbadd', 'publica artigo', '➕'], ['ticketkbeditar', 'edita artigo', '✏️'], ['ticketkbremover', 'remove artigo', '➖'], ['ticketkbbuscar', 'busca artigo', '🔎'], ['ticketvincular', 'vincula chamados', '🔗'], ['ticketdesvincular', 'remove vínculo', '✂️'], ['ticketavaliacoes', 'avaliações recebidas', '⭐'], ['ticketrelatorio', 'relatório de atendimento', '📈'], ['ticketexportar', 'exporta CSV textual', '📄']]]] },
    ajuda: {
        titulo: '📚 AJUDA', pai: 'principal',
        intro: '• Comandos começam com *{p}*.\n• Cada categoria tem seu menu.\n• Botões não apareceram? Digite o comando.',
        grupos: [['Ajuda', [['comandos', 'lista TODOS os comandos', '📚'], ['atalhos', 'abreviações', '⚡'], ['menu', 'menu principal', '🏰'], ['ping', 'bot online?', '🏓']]]],
        botoes: [{ text: '⚡ Atalhos', id: 'atalhos' }, { text: '📚 Comandos', id: 'comandos' }]
    }
}

MENUS.estoque.grupos.push(['Consulta e edição avançada', [["extestoquelotever","Consulta lotes e rastreabilidade","🔎"],["extestoqueloteeditar","Edita lotes e rastreabilidade","✏️"],["extestoquevalidadever","Consulta validade e vencimento","🔎"],["extestoquevalidadeeditar","Edita validade e vencimento","✏️"],["extestoquegarantiaver","Consulta garantias de produtos","🔎"],["extestoquegarantiaeditar","Edita garantias de produtos","✏️"],["extestoquedevolucaover","Consulta devoluções ao fornecedor","🔎"],["extestoquedevolucaoeditar","Edita devoluções ao fornecedor","✏️"],["extestoqueinventariociclicover","Consulta contagens cíclicas","🔎"],["extestoqueinventariociclicoeditar","Edita contagens cíclicas","✏️"],["extestoquelocalizacaover","Consulta endereços de armazenagem","🔎"],["extestoquelocalizacaoeditar","Edita endereços de armazenagem","✏️"],["extestoquekitsver","Consulta kits e composição","🔎"],["extestoquekitseditar","Edita kits e composição","✏️"],["extestoqueavariaver","Consulta avarias e perdas","🔎"],["extestoqueavariaeditar","Edita avarias e perdas","✏️"],["extestoquetransferenciaver","Consulta transferências entre locais","🔎"],["extestoquetransferenciaeditar","Edita transferências entre locais","✏️"],["extestoquereabastecimentover","Consulta ordens de reposição","🔎"],["extestoquereabastecimentoeditar","Edita ordens de reposição","✏️"]]])
MENUS.crm.grupos.push(['Consulta e edição avançada', [["extcrminteracaover","Consulta interações e contatos realizados","🔎"],["extcrminteracaoeditar","Edita interações e contatos realizados","✏️"],["extcrmpropostaver","Consulta propostas comerciais","🔎"],["extcrmpropostaeditar","Edita propostas comerciais","✏️"],["extcrmvisitaver","Consulta visitas comerciais","🔎"],["extcrmvisitaeditar","Edita visitas comerciais","✏️"],["extcrmindicacaover","Consulta indicações recebidas","🔎"],["extcrmindicacaoeditar","Edita indicações recebidas","✏️"],["extcrmconsentimentover","Consulta comprovantes de consentimento","🔎"],["extcrmconsentimentoeditar","Edita comprovantes de consentimento","✏️"],["extcrmpreferenciaver","Consulta preferências de contato","🔎"],["extcrmpreferenciaeditar","Edita preferências de contato","✏️"],["extcrmconcorrentever","Consulta informações de concorrentes","🔎"],["extcrmconcorrenteeditar","Edita informações de concorrentes","✏️"],["extcrmmotivoperdaver","Consulta motivos de perda de oportunidades","🔎"],["extcrmmotivoperdaeditar","Edita motivos de perda de oportunidades","✏️"],["extcrmposvendaver","Consulta acompanhamentos de pós-venda","🔎"],["extcrmposvendaeditar","Edita acompanhamentos de pós-venda","✏️"],["extcrmrenovacaover","Consulta renovações de relacionamento","🔎"],["extcrmrenovacaoeditar","Edita renovações de relacionamento","✏️"]]])
MENUS.marketing.grupos.push(['Consulta e edição avançada', [["extmarketingcalendariover","Consulta publicações do calendário editorial","🔎"],["extmarketingcalendarioeditar","Edita publicações do calendário editorial","✏️"],["extmarketingcriativover","Consulta peças criativas e versões","🔎"],["extmarketingcriativoeditar","Edita peças criativas e versões","✏️"],["extmarketingbriefingver","Consulta briefings de campanha","🔎"],["extmarketingbriefingeditar","Edita briefings de campanha","✏️"],["extmarketingparceriaver","Consulta parcerias e permutas","🔎"],["extmarketingparceriaeditar","Edita parcerias e permutas","✏️"],["extmarketinginfluenciadorver","Consulta criadores parceiros","🔎"],["extmarketinginfluenciadoreditar","Edita criadores parceiros","✏️"],["extmarketingeventover","Consulta ações promocionais presenciais","🔎"],["extmarketingeventoeditar","Edita ações promocionais presenciais","✏️"],["extmarketingexperimentover","Consulta experimentos a/b planejados","🔎"],["extmarketingexperimentoeditar","Edita experimentos a/b planejados","✏️"],["extmarketingmetricasver","Consulta medições de campanha","🔎"],["extmarketingmetricaseditar","Edita medições de campanha","✏️"],["extmarketingreclamacaover","Consulta feedback e reclamações recebidas","🔎"],["extmarketingreclamacaoeditar","Edita feedback e reclamações recebidas","✏️"],["extmarketingrecompensaver","Consulta resgates de fidelidade","🔎"],["extmarketingrecompensaeditar","Edita resgates de fidelidade","✏️"]]])
MENUS.financas.grupos.push(['Consulta e edição avançada', [["extfinancascentrocustover","Consulta centros de custo","🔎"],["extfinancascentrocustoeditar","Edita centros de custo","✏️"],["extfinancasadiantamentover","Consulta adiantamentos a colaboradores","🔎"],["extfinancasadiantamentoeditar","Edita adiantamentos a colaboradores","✏️"],["extfinancasreembolsover","Consulta solicitações de reembolso","🔎"],["extfinancasreembolsoeditar","Edita solicitações de reembolso","✏️"],["extfinancasnotafiscalver","Consulta referências de notas fiscais","🔎"],["extfinancasnotafiscaleditar","Edita referências de notas fiscais","✏️"],["extfinancascomprovantever","Consulta comprovantes financeiros","🔎"],["extfinancascomprovanteeditar","Edita comprovantes financeiros","✏️"],["extfinancasauditoriaver","Consulta registros de auditoria financeira","🔎"],["extfinancasauditoriaeditar","Edita registros de auditoria financeira","✏️"],["extfinancasdividaver","Consulta obrigações e parcelamentos","🔎"],["extfinancasdividaeditar","Edita obrigações e parcelamentos","✏️"],["extfinancasativover","Consulta ativos e bens patrimoniais","🔎"],["extfinancasativoeditar","Edita ativos e bens patrimoniais","✏️"],["extfinancasprevisaover","Consulta previsões de fluxo de caixa","🔎"],["extfinancasprevisaoeditar","Edita previsões de fluxo de caixa","✏️"],["extfinancasfechamentover","Consulta fechamentos mensais","🔎"],["extfinancasfechamentoeditar","Edita fechamentos mensais","✏️"]]])
MENUS.logistica.grupos.push(['Consulta e edição avançada', [["extlogisticacoletaver","Consulta coletas programadas","🔎"],["extlogisticacoletaeditar","Edita coletas programadas","✏️"],["extlogisticaocorrenciaver","Consulta ocorrências de transporte","🔎"],["extlogisticaocorrenciaeditar","Edita ocorrências de transporte","✏️"],["extlogisticadevolucaover","Consulta logística reversa","🔎"],["extlogisticadevolucaoeditar","Edita logística reversa","✏️"],["extlogisticajanelaver","Consulta janelas de recebimento","🔎"],["extlogisticajanelaeditar","Edita janelas de recebimento","✏️"],["extlogisticadocumentover","Consulta documentos de transporte","🔎"],["extlogisticadocumentoeditar","Edita documentos de transporte","✏️"],["extlogisticacombustivelver","Consulta abastecimentos da frota","🔎"],["extlogisticacombustiveleditar","Edita abastecimentos da frota","✏️"],["extlogisticapedagiover","Consulta despesas de pedágio","🔎"],["extlogisticapedagioeditar","Edita despesas de pedágio","✏️"],["extlogisticatemperaturaver","Consulta registros de temperatura da carga","🔎"],["extlogisticatemperaturaeditar","Edita registros de temperatura da carga","✏️"],["extlogisticaembalagemver","Consulta embalagens retornáveis","🔎"],["extlogisticaembalagemeditar","Edita embalagens retornáveis","✏️"],["extlogisticaavariaver","Consulta avarias em trânsito","🔎"],["extlogisticaavariaeditar","Edita avarias em trânsito","✏️"]]])
MENUS.comercio.grupos.push(['Consulta e edição avançada', [["extcomerciofornecedorver","Consulta fornecedores comerciais","🔎"],["extcomerciofornecedoreditar","Edita fornecedores comerciais","✏️"],["extcomerciogarantiaver","Consulta garantias de vendas","🔎"],["extcomerciogarantiaeditar","Edita garantias de vendas","✏️"],["extcomerciotrocaver","Consulta trocas de produtos","🔎"],["extcomerciotrocaeditar","Edita trocas de produtos","✏️"],["extcomercioreservaver","Consulta reservas de mercadoria","🔎"],["extcomercioreservaeditar","Edita reservas de mercadoria","✏️"],["extcomercioorcamentover","Consulta orçamentos de clientes","🔎"],["extcomercioorcamentoeditar","Edita orçamentos de clientes","✏️"],["extcomerciocomissaover","Consulta comissões de vendas","🔎"],["extcomerciocomissaoeditar","Edita comissões de vendas","✏️"],["extcomerciocondicaover","Consulta condições comerciais","🔎"],["extcomerciocondicaoeditar","Edita condições comerciais","✏️"],["extcomercioposvendaver","Consulta atendimentos de pós-venda","🔎"],["extcomercioposvendaeditar","Edita atendimentos de pós-venda","✏️"],["extcomercioavaliacaover","Consulta avaliações de pedidos","🔎"],["extcomercioavaliacaoeditar","Edita avaliações de pedidos","✏️"],["extcomercioretiradaver","Consulta retiradas em loja","🔎"],["extcomercioretiradaeditar","Edita retiradas em loja","✏️"]]])
MENUS.rh.grupos.push(['Consulta e edição avançada', [["extrhcandidatover","Consulta candidatos em processo seletivo","🔎"],["extrhcandidatoeditar","Edita candidatos em processo seletivo","✏️"],["extrhentrevistaver","Consulta entrevistas agendadas","🔎"],["extrhentrevistaeditar","Edita entrevistas agendadas","✏️"],["extrhadmissaover","Consulta checklists de admissão","🔎"],["extrhadmissaoeditar","Edita checklists de admissão","✏️"],["extrhintegracaover","Consulta planos de integração","🔎"],["extrhintegracaoeditar","Edita planos de integração","✏️"],["extrhferiasver","Consulta solicitações de férias","🔎"],["extrhferiaseditar","Edita solicitações de férias","✏️"],["extrhtreinamentover","Consulta treinamentos internos","🔎"],["extrhtreinamentoeditar","Edita treinamentos internos","✏️"],["extrhfeedbackver","Consulta feedbacks de desenvolvimento","🔎"],["extrhfeedbackeditar","Edita feedbacks de desenvolvimento","✏️"],["extrhdocumentover","Consulta documentos funcionais pendentes","🔎"],["extrhdocumentoeditar","Edita documentos funcionais pendentes","✏️"],["extrhdesligamentover","Consulta checklists de desligamento","🔎"],["extrhdesligamentoeditar","Edita checklists de desligamento","✏️"],["extrhbeneficiover","Consulta solicitações de benefícios","🔎"],["extrhbeneficioeditar","Edita solicitações de benefícios","✏️"]]])
MENUS.educacao.grupos.push(['Consulta e edição avançada', [["exteducacaomatriculaver","Consulta matrículas e inscrições","🔎"],["exteducacaomatriculaeditar","Edita matrículas e inscrições","✏️"],["exteducacaofrequenciaver","Consulta registros de frequência","🔎"],["exteducacaofrequenciaeditar","Edita registros de frequência","✏️"],["exteducacaomaterialver","Consulta materiais didáticos","🔎"],["exteducacaomaterialeditar","Edita materiais didáticos","✏️"],["exteducacaoatividadever","Consulta atividades complementares","🔎"],["exteducacaoatividadeeditar","Edita atividades complementares","✏️"],["exteducacaorecuperacaover","Consulta planos de recuperação","🔎"],["exteducacaorecuperacaoeditar","Edita planos de recuperação","✏️"],["exteducacaocertificadover","Consulta certificados emitidos","🔎"],["exteducacaocertificadoeditar","Edita certificados emitidos","✏️"],["exteducacaotutoriaver","Consulta sessões de tutoria","🔎"],["exteducacaotutoriaeditar","Edita sessões de tutoria","✏️"],["exteducacaoequipamentover","Consulta empréstimos de equipamentos","🔎"],["exteducacaoequipamentoeditar","Edita empréstimos de equipamentos","✏️"],["exteducacaoocorrenciaver","Consulta ocorrências acadêmicas","🔎"],["exteducacaoocorrenciaeditar","Edita ocorrências acadêmicas","✏️"],["exteducacaoestagiover","Consulta acompanhamentos de estágio","🔎"],["exteducacaoestagioeditar","Edita acompanhamentos de estágio","✏️"]]])
MENUS.producao.grupos.push(['Consulta e edição avançada', [["extproducaoordemmanutencaover","Consulta ordens de manutenção","🔎"],["extproducaoordemmanutencaoeditar","Edita ordens de manutenção","✏️"],["extproducaosetupver","Consulta preparações de máquina","🔎"],["extproducaosetupeditar","Edita preparações de máquina","✏️"],["extproducaoparadaver","Consulta paradas de linha","🔎"],["extproducaoparadaeditar","Edita paradas de linha","✏️"],["extproducaoamostraver","Consulta amostras de produção","🔎"],["extproducaoamostraeditar","Edita amostras de produção","✏️"],["extproducaolotever","Consulta lotes produzidos","🔎"],["extproducaoloteeditar","Edita lotes produzidos","✏️"],["extproducaoconsumover","Consulta consumo de insumos","🔎"],["extproducaoconsumoeditar","Edita consumo de insumos","✏️"],["extproducaorefugover","Consulta registros de refugo","🔎"],["extproducaorefugoeditar","Edita registros de refugo","✏️"],["extproducaocalibracaover","Consulta calibrações de instrumentos","🔎"],["extproducaocalibracaoeditar","Edita calibrações de instrumentos","✏️"],["extproducaoturnover","Consulta passagem de turno","🔎"],["extproducaoturnoeditar","Edita passagem de turno","✏️"],["extproducaoexpedicaover","Consulta liberações para expedição","🔎"],["extproducaoexpedicaoeditar","Edita liberações para expedição","✏️"]]])
MENUS.eventos.grupos.push(['Consulta e edição avançada', [["exteventospatrociniover","Consulta cotas de patrocínio","🔎"],["exteventospatrocinioeditar","Edita cotas de patrocínio","✏️"],["exteventosfornecedorver","Consulta fornecedores do evento","🔎"],["exteventosfornecedoreditar","Edita fornecedores do evento","✏️"],["exteventospalestrantever","Consulta palestrantes e convidados","🔎"],["exteventospalestranteeditar","Edita palestrantes e convidados","✏️"],["exteventossalaver","Consulta salas e espaços reservados","🔎"],["exteventossalaeditar","Edita salas e espaços reservados","✏️"],["exteventosequipamentover","Consulta equipamentos de evento","🔎"],["exteventosequipamentoeditar","Edita equipamentos de evento","✏️"],["exteventoscredencialver","Consulta credenciais emitidas","🔎"],["exteventoscredencialeditar","Edita credenciais emitidas","✏️"],["exteventosvoluntariover","Consulta escalas de voluntários","🔎"],["exteventosvoluntarioeditar","Edita escalas de voluntários","✏️"],["exteventosincidentever","Consulta incidentes operacionais","🔎"],["exteventosincidenteeditar","Edita incidentes operacionais","✏️"],["exteventospesquisaver","Consulta pesquisas pós-evento","🔎"],["exteventospesquisaeditar","Edita pesquisas pós-evento","✏️"],["exteventosprestacaover","Consulta prestações de contas do evento","🔎"],["exteventosprestacaoeditar","Edita prestações de contas do evento","✏️"]]])

// todo submenu ganha a lista de opções (até 10, o limite do WhatsApp)
const itensDe = (m) => [...(m.itens || []), ...(m.grupos || []).flatMap(([, itens]) => itens)]
for (const [chave, m] of Object.entries(MENUS)) {
    if (chave === 'principal' || m.rapidos) continue
    m.rapidos = itensDe(m).filter(([c]) => !c.includes('<')).slice(0, 10).map(([c]) => [c.charAt(0).toUpperCase() + c.slice(1), c])
}

// Números do menu principal → chave
const NUMEROS = Object.fromEntries(CATEGORIAS.map(([n, chave]) => [n, chave]))

// Apelidos digitáveis → chave
const APELIDOS = {
    rpg: 'rpg', diversao: 'brincadeiras', admin: 'admin', administracao: 'admin', dados: 'dados', dado: 'dados', jogos: 'minijogos', minijogos: 'minijogos', minijogo: 'minijogos',
    brincadeiras: 'brincadeiras', brincadeira: 'brincadeiras', rank: 'rankings', rankings: 'rankings', ranking: 'rankings',
    perfil: 'perfil', pesquisa: 'pesquisa', pesquisar: 'pesquisa', busca: 'pesquisa', reacoes: 'reacoes', anime: 'reacoes', downloads: 'downloads', baixar: 'downloads', ia: 'ia', assistente: 'ia', ajuda: 'ajuda', help: 'ajuda', principal: 'principal',
    personagem: 'personagem', heroi: 'personagem', atributos: 'personagem', habilidades: 'personagem', classes: 'personagem',
    inventario: 'inventario', mochila: 'inventario', equipamentos: 'inventario', equipamento: 'inventario',
    loja: 'loja', mercado: 'loja', combate: 'combate', luta: 'combate', dungeons: 'dungeons', dungeon: 'dungeons', masmorras: 'dungeons', masmorra: 'dungeons',
    exploracao: 'exploracao', explorar: 'exploracao', economia: 'economia', profissoes: 'profissoes', profissao: 'profissoes', fabricacao: 'profissoes',
    pets: 'pets', pet: 'pets', social: 'social', dono: 'dono', midia: 'midia', musica: 'midia', figurinhas: 'midia',
    ferramentas: 'ferramentas', utilidades: 'ferramentas', galera: 'ferramentas',
    votacoes: 'votacoes', votacao: 'votacoes', assembleia: 'votacoes', eleicao: 'votacoes',
    votacoesgestao: 'votacoesgestao', votacoescedulas: 'votacoescedulas', votacoesassembleia: 'votacoesassembleia',
    suportetiativos: 'suportetiativos', suportetiincidentes: 'suportetiincidentes', suportetigovernanca: 'suportetigovernanca',
    rhpessoas: 'rhpessoas', rhselecao: 'rhselecao', rhdesenvolvimento: 'rhdesenvolvimento',
    educacaocursos: 'educacaocursos', educacaoatividades: 'educacaoatividades', educacaogestao: 'educacaogestao',
    suporteti: 'suporteti', ti: 'suporteti', tecnologia: 'suporteti',
    rh: 'rh', recursos: 'rh', pessoas: 'rh',
    educacao: 'educacao', cursos: 'educacao', escola: 'educacao',
    producao: 'producao', fabrica: 'producao', manufatura: 'producao',
    juridico: 'juridico', legal: 'juridico', contratos: 'juridico',
    eventos: 'eventos', evento: 'eventos', agendaeventos: 'eventos',
    qualidade: 'qualidade', auditoria: 'qualidade', conformidade: 'qualidade',
    comercio: 'comercio', ecommerce: 'comercio',
    agricultura: 'agricultura', agro: 'agricultura', fazenda: 'agricultura',
    imobiliario: 'imobiliario', imoveis: 'imobiliario', locacoes: 'imobiliario',
    sustentabilidade: 'sustentabilidade', esg: 'sustentabilidade', ambiental: 'sustentabilidade',
    restaurantes: 'restaurantes', restaurante: 'restaurantes', gastronomia: 'restaurantes',
    turismo: 'turismo', viagem: 'turismo', viagens: 'turismo',
    oficina: 'oficina', mecanica: 'oficina', automotiva: 'oficina',
    construcao: 'construcao', obra: 'construcao', obras: 'construcao',
    restaurantescardapio: 'restaurantescardapio', restaurantesalao: 'restaurantesalao', restaurantesgestao: 'restaurantesgestao',
    turismopacotes: 'turismopacotes', turismoviagens: 'turismoviagens', turismoreservas: 'turismoreservas',
    oficinaordens: 'oficinaordens', oficinadiagnosticos: 'oficinadiagnosticos', oficinacontrole: 'oficinacontrole',
    construcaoobras: 'construcaoobras', construcaoexecucao: 'construcaoexecucao', construcaocontrole: 'construcaocontrole',
    comercioofertas: 'comercioofertas', comerciopedidos: 'comerciopedidos', comerciogestao: 'comerciogestao',
    agriculturatalhoes: 'agriculturatalhoes', agriculturacultivo: 'agriculturacultivo', agriculturacontrole: 'agriculturacontrole',
    imobiliariocadastro: 'imobiliariocadastro', imobiliarilocacoes: 'imobiliarilocacoes', imobiliariogestao: 'imobiliariogestao',
    sustentabilidadeambiental: 'sustentabilidadeambiental', sustentabilidadeesg: 'sustentabilidadeesg', sustentabilidadegovernanca: 'sustentabilidadegovernanca',
    producaoordens: 'producaoordens', producaofabrica: 'producaofabrica', producaocontrole: 'producaocontrole',
    juridicocasos: 'juridicocasos', juridicocontratos: 'juridicocontratos', juridicogestao: 'juridicogestao',
    eventosplanejamento: 'eventosplanejamento', eventosparticipantes: 'eventosparticipantes', eventosoperacao: 'eventosoperacao',
    qualidadenaoconformidade: 'qualidadenaoconformidade', qualidadeauditorias: 'qualidadeauditorias', qualidadecontrole: 'qualidadecontrole',
    atendimento: 'atendimento', suporte: 'atendimento', atendimentogeral: 'atendimentogeral', atendimentogestao: 'atendimentogestao', atendimentoadmin: 'atendimentoadmin', atendimentobase: 'atendimentobase'
}

// Recursos adicionais do lote 19: permanecem dentro dos menus existentes.
const EXTENSOES_LOTE19 = {
  "estoque": [
    [
      "extestoqueloteadd",
      "registra lotes e rastreabilidade",
      "➕"
    ],
    [
      "extestoquelotes",
      "lista lotes e rastreabilidade",
      "📋"
    ],
    [
      "extestoquevalidadeadd",
      "registra validade e vencimento",
      "➕"
    ],
    [
      "extestoquevalidades",
      "lista validade e vencimento",
      "📋"
    ],
    [
      "extestoquegarantiaadd",
      "registra garantias de produtos",
      "➕"
    ],
    [
      "extestoquegarantias",
      "lista garantias de produtos",
      "📋"
    ],
    [
      "extestoquedevolucaoadd",
      "registra devoluções ao fornecedor",
      "➕"
    ],
    [
      "extestoquedevolucaos",
      "lista devoluções ao fornecedor",
      "📋"
    ],
    [
      "extestoqueinventariociclicoadd",
      "registra contagens cíclicas",
      "➕"
    ],
    [
      "extestoqueinventariociclicos",
      "lista contagens cíclicas",
      "📋"
    ],
    [
      "extestoquelocalizacaoadd",
      "registra endereços de armazenagem",
      "➕"
    ],
    [
      "extestoquelocalizacaos",
      "lista endereços de armazenagem",
      "📋"
    ],
    [
      "extestoquekitsadd",
      "registra kits e composição",
      "➕"
    ],
    [
      "extestoquekitss",
      "lista kits e composição",
      "📋"
    ],
    [
      "extestoqueavariaadd",
      "registra avarias e perdas",
      "➕"
    ],
    [
      "extestoqueavarias",
      "lista avarias e perdas",
      "📋"
    ],
    [
      "extestoquetransferenciaadd",
      "registra transferências entre locais",
      "➕"
    ],
    [
      "extestoquetransferencias",
      "lista transferências entre locais",
      "📋"
    ],
    [
      "extestoquereabastecimentoadd",
      "registra ordens de reposição",
      "➕"
    ],
    [
      "extestoquereabastecimentos",
      "lista ordens de reposição",
      "📋"
    ]
  ],
  "crm": [
    [
      "extcrminteracaoadd",
      "registra interações e contatos realizados",
      "➕"
    ],
    [
      "extcrminteracaos",
      "lista interações e contatos realizados",
      "📋"
    ],
    [
      "extcrmpropostaadd",
      "registra propostas comerciais",
      "➕"
    ],
    [
      "extcrmpropostas",
      "lista propostas comerciais",
      "📋"
    ],
    [
      "extcrmvisitaadd",
      "registra visitas comerciais",
      "➕"
    ],
    [
      "extcrmvisitas",
      "lista visitas comerciais",
      "📋"
    ],
    [
      "extcrmindicacaoadd",
      "registra indicações recebidas",
      "➕"
    ],
    [
      "extcrmindicacaos",
      "lista indicações recebidas",
      "📋"
    ],
    [
      "extcrmconsentimentoadd",
      "registra comprovantes de consentimento",
      "➕"
    ],
    [
      "extcrmconsentimentos",
      "lista comprovantes de consentimento",
      "📋"
    ],
    [
      "extcrmpreferenciaadd",
      "registra preferências de contato",
      "➕"
    ],
    [
      "extcrmpreferencias",
      "lista preferências de contato",
      "📋"
    ],
    [
      "extcrmconcorrenteadd",
      "registra informações de concorrentes",
      "➕"
    ],
    [
      "extcrmconcorrentes",
      "lista informações de concorrentes",
      "📋"
    ],
    [
      "extcrmmotivoperdaadd",
      "registra motivos de perda de oportunidades",
      "➕"
    ],
    [
      "extcrmmotivoperdas",
      "lista motivos de perda de oportunidades",
      "📋"
    ],
    [
      "extcrmposvendaadd",
      "registra acompanhamentos de pós-venda",
      "➕"
    ],
    [
      "extcrmposvendas",
      "lista acompanhamentos de pós-venda",
      "📋"
    ],
    [
      "extcrmrenovacaoadd",
      "registra renovações de relacionamento",
      "➕"
    ],
    [
      "extcrmrenovacaos",
      "lista renovações de relacionamento",
      "📋"
    ]
  ],
  "marketing": [
    [
      "extmarketingcalendarioadd",
      "registra publicações do calendário editorial",
      "➕"
    ],
    [
      "extmarketingcalendarios",
      "lista publicações do calendário editorial",
      "📋"
    ],
    [
      "extmarketingcriativoadd",
      "registra peças criativas e versões",
      "➕"
    ],
    [
      "extmarketingcriativos",
      "lista peças criativas e versões",
      "📋"
    ],
    [
      "extmarketingbriefingadd",
      "registra briefings de campanha",
      "➕"
    ],
    [
      "extmarketingbriefings",
      "lista briefings de campanha",
      "📋"
    ],
    [
      "extmarketingparceriaadd",
      "registra parcerias e permutas",
      "➕"
    ],
    [
      "extmarketingparcerias",
      "lista parcerias e permutas",
      "📋"
    ],
    [
      "extmarketinginfluenciadoradd",
      "registra criadores parceiros",
      "➕"
    ],
    [
      "extmarketinginfluenciadors",
      "lista criadores parceiros",
      "📋"
    ],
    [
      "extmarketingeventoadd",
      "registra ações promocionais presenciais",
      "➕"
    ],
    [
      "extmarketingeventos",
      "lista ações promocionais presenciais",
      "📋"
    ],
    [
      "extmarketingexperimentoadd",
      "registra experimentos a/b planejados",
      "➕"
    ],
    [
      "extmarketingexperimentos",
      "lista experimentos a/b planejados",
      "📋"
    ],
    [
      "extmarketingmetricasadd",
      "registra medições de campanha",
      "➕"
    ],
    [
      "extmarketingmetricass",
      "lista medições de campanha",
      "📋"
    ],
    [
      "extmarketingreclamacaoadd",
      "registra feedback e reclamações recebidas",
      "➕"
    ],
    [
      "extmarketingreclamacaos",
      "lista feedback e reclamações recebidas",
      "📋"
    ],
    [
      "extmarketingrecompensaadd",
      "registra resgates de fidelidade",
      "➕"
    ],
    [
      "extmarketingrecompensas",
      "lista resgates de fidelidade",
      "📋"
    ]
  ],
  "financas": [
    [
      "extfinancascentrocustoadd",
      "registra centros de custo",
      "➕"
    ],
    [
      "extfinancascentrocustos",
      "lista centros de custo",
      "📋"
    ],
    [
      "extfinancasadiantamentoadd",
      "registra adiantamentos a colaboradores",
      "➕"
    ],
    [
      "extfinancasadiantamentos",
      "lista adiantamentos a colaboradores",
      "📋"
    ],
    [
      "extfinancasreembolsoadd",
      "registra solicitações de reembolso",
      "➕"
    ],
    [
      "extfinancasreembolsos",
      "lista solicitações de reembolso",
      "📋"
    ],
    [
      "extfinancasnotafiscaladd",
      "registra referências de notas fiscais",
      "➕"
    ],
    [
      "extfinancasnotafiscals",
      "lista referências de notas fiscais",
      "📋"
    ],
    [
      "extfinancascomprovanteadd",
      "registra comprovantes financeiros",
      "➕"
    ],
    [
      "extfinancascomprovantes",
      "lista comprovantes financeiros",
      "📋"
    ],
    [
      "extfinancasauditoriaadd",
      "registra registros de auditoria financeira",
      "➕"
    ],
    [
      "extfinancasauditorias",
      "lista registros de auditoria financeira",
      "📋"
    ],
    [
      "extfinancasdividaadd",
      "registra obrigações e parcelamentos",
      "➕"
    ],
    [
      "extfinancasdividas",
      "lista obrigações e parcelamentos",
      "📋"
    ],
    [
      "extfinancasativoadd",
      "registra ativos e bens patrimoniais",
      "➕"
    ],
    [
      "extfinancasativos",
      "lista ativos e bens patrimoniais",
      "📋"
    ],
    [
      "extfinancasprevisaoadd",
      "registra previsões de fluxo de caixa",
      "➕"
    ],
    [
      "extfinancasprevisaos",
      "lista previsões de fluxo de caixa",
      "📋"
    ],
    [
      "extfinancasfechamentoadd",
      "registra fechamentos mensais",
      "➕"
    ],
    [
      "extfinancasfechamentos",
      "lista fechamentos mensais",
      "📋"
    ]
  ],
  "logistica": [
    [
      "extlogisticacoletaadd",
      "registra coletas programadas",
      "➕"
    ],
    [
      "extlogisticacoletas",
      "lista coletas programadas",
      "📋"
    ],
    [
      "extlogisticaocorrenciaadd",
      "registra ocorrências de transporte",
      "➕"
    ],
    [
      "extlogisticaocorrencias",
      "lista ocorrências de transporte",
      "📋"
    ],
    [
      "extlogisticadevolucaoadd",
      "registra logística reversa",
      "➕"
    ],
    [
      "extlogisticadevolucaos",
      "lista logística reversa",
      "📋"
    ],
    [
      "extlogisticajanelaadd",
      "registra janelas de recebimento",
      "➕"
    ],
    [
      "extlogisticajanelas",
      "lista janelas de recebimento",
      "📋"
    ],
    [
      "extlogisticadocumentoadd",
      "registra documentos de transporte",
      "➕"
    ],
    [
      "extlogisticadocumentos",
      "lista documentos de transporte",
      "📋"
    ],
    [
      "extlogisticacombustiveladd",
      "registra abastecimentos da frota",
      "➕"
    ],
    [
      "extlogisticacombustivels",
      "lista abastecimentos da frota",
      "📋"
    ],
    [
      "extlogisticapedagioadd",
      "registra despesas de pedágio",
      "➕"
    ],
    [
      "extlogisticapedagios",
      "lista despesas de pedágio",
      "📋"
    ],
    [
      "extlogisticatemperaturaadd",
      "registra registros de temperatura da carga",
      "➕"
    ],
    [
      "extlogisticatemperaturas",
      "lista registros de temperatura da carga",
      "📋"
    ],
    [
      "extlogisticaembalagemadd",
      "registra embalagens retornáveis",
      "➕"
    ],
    [
      "extlogisticaembalagems",
      "lista embalagens retornáveis",
      "📋"
    ],
    [
      "extlogisticaavariaadd",
      "registra avarias em trânsito",
      "➕"
    ],
    [
      "extlogisticaavarias",
      "lista avarias em trânsito",
      "📋"
    ]
  ],
  "comercio": [
    [
      "extcomerciofornecedoradd",
      "registra fornecedores comerciais",
      "➕"
    ],
    [
      "extcomerciofornecedors",
      "lista fornecedores comerciais",
      "📋"
    ],
    [
      "extcomerciogarantiaadd",
      "registra garantias de vendas",
      "➕"
    ],
    [
      "extcomerciogarantias",
      "lista garantias de vendas",
      "📋"
    ],
    [
      "extcomerciotrocaadd",
      "registra trocas de produtos",
      "➕"
    ],
    [
      "extcomerciotrocas",
      "lista trocas de produtos",
      "📋"
    ],
    [
      "extcomercioreservaadd",
      "registra reservas de mercadoria",
      "➕"
    ],
    [
      "extcomercioreservas",
      "lista reservas de mercadoria",
      "📋"
    ],
    [
      "extcomercioorcamentoadd",
      "registra orçamentos de clientes",
      "➕"
    ],
    [
      "extcomercioorcamentos",
      "lista orçamentos de clientes",
      "📋"
    ],
    [
      "extcomerciocomissaoadd",
      "registra comissões de vendas",
      "➕"
    ],
    [
      "extcomerciocomissaos",
      "lista comissões de vendas",
      "📋"
    ],
    [
      "extcomerciocondicaoadd",
      "registra condições comerciais",
      "➕"
    ],
    [
      "extcomerciocondicaos",
      "lista condições comerciais",
      "📋"
    ],
    [
      "extcomercioposvendaadd",
      "registra atendimentos de pós-venda",
      "➕"
    ],
    [
      "extcomercioposvendas",
      "lista atendimentos de pós-venda",
      "📋"
    ],
    [
      "extcomercioavaliacaoadd",
      "registra avaliações de pedidos",
      "➕"
    ],
    [
      "extcomercioavaliacaos",
      "lista avaliações de pedidos",
      "📋"
    ],
    [
      "extcomercioretiradaadd",
      "registra retiradas em loja",
      "➕"
    ],
    [
      "extcomercioretiradas",
      "lista retiradas em loja",
      "📋"
    ]
  ],
  "rh": [
    [
      "extrhcandidatoadd",
      "registra candidatos em processo seletivo",
      "➕"
    ],
    [
      "extrhcandidatos",
      "lista candidatos em processo seletivo",
      "📋"
    ],
    [
      "extrhentrevistaadd",
      "registra entrevistas agendadas",
      "➕"
    ],
    [
      "extrhentrevistas",
      "lista entrevistas agendadas",
      "📋"
    ],
    [
      "extrhadmissaoadd",
      "registra checklists de admissão",
      "➕"
    ],
    [
      "extrhadmissaos",
      "lista checklists de admissão",
      "📋"
    ],
    [
      "extrhintegracaoadd",
      "registra planos de integração",
      "➕"
    ],
    [
      "extrhintegracaos",
      "lista planos de integração",
      "📋"
    ],
    [
      "extrhferiasadd",
      "registra solicitações de férias",
      "➕"
    ],
    [
      "extrhferiass",
      "lista solicitações de férias",
      "📋"
    ],
    [
      "extrhtreinamentoadd",
      "registra treinamentos internos",
      "➕"
    ],
    [
      "extrhtreinamentos",
      "lista treinamentos internos",
      "📋"
    ],
    [
      "extrhfeedbackadd",
      "registra feedbacks de desenvolvimento",
      "➕"
    ],
    [
      "extrhfeedbacks",
      "lista feedbacks de desenvolvimento",
      "📋"
    ],
    [
      "extrhdocumentoadd",
      "registra documentos funcionais pendentes",
      "➕"
    ],
    [
      "extrhdocumentos",
      "lista documentos funcionais pendentes",
      "📋"
    ],
    [
      "extrhdesligamentoadd",
      "registra checklists de desligamento",
      "➕"
    ],
    [
      "extrhdesligamentos",
      "lista checklists de desligamento",
      "📋"
    ],
    [
      "extrhbeneficioadd",
      "registra solicitações de benefícios",
      "➕"
    ],
    [
      "extrhbeneficios",
      "lista solicitações de benefícios",
      "📋"
    ]
  ],
  "educacao": [
    [
      "exteducacaomatriculaadd",
      "registra matrículas e inscrições",
      "➕"
    ],
    [
      "exteducacaomatriculas",
      "lista matrículas e inscrições",
      "📋"
    ],
    [
      "exteducacaofrequenciaadd",
      "registra registros de frequência",
      "➕"
    ],
    [
      "exteducacaofrequencias",
      "lista registros de frequência",
      "📋"
    ],
    [
      "exteducacaomaterialadd",
      "registra materiais didáticos",
      "➕"
    ],
    [
      "exteducacaomaterials",
      "lista materiais didáticos",
      "📋"
    ],
    [
      "exteducacaoatividadeadd",
      "registra atividades complementares",
      "➕"
    ],
    [
      "exteducacaoatividades",
      "lista atividades complementares",
      "📋"
    ],
    [
      "exteducacaorecuperacaoadd",
      "registra planos de recuperação",
      "➕"
    ],
    [
      "exteducacaorecuperacaos",
      "lista planos de recuperação",
      "📋"
    ],
    [
      "exteducacaocertificadoadd",
      "registra certificados emitidos",
      "➕"
    ],
    [
      "exteducacaocertificados",
      "lista certificados emitidos",
      "📋"
    ],
    [
      "exteducacaotutoriaadd",
      "registra sessões de tutoria",
      "➕"
    ],
    [
      "exteducacaotutorias",
      "lista sessões de tutoria",
      "📋"
    ],
    [
      "exteducacaoequipamentoadd",
      "registra empréstimos de equipamentos",
      "➕"
    ],
    [
      "exteducacaoequipamentos",
      "lista empréstimos de equipamentos",
      "📋"
    ],
    [
      "exteducacaoocorrenciaadd",
      "registra ocorrências acadêmicas",
      "➕"
    ],
    [
      "exteducacaoocorrencias",
      "lista ocorrências acadêmicas",
      "📋"
    ],
    [
      "exteducacaoestagioadd",
      "registra acompanhamentos de estágio",
      "➕"
    ],
    [
      "exteducacaoestagios",
      "lista acompanhamentos de estágio",
      "📋"
    ]
  ],
  "producao": [
    [
      "extproducaoordemmanutencaoadd",
      "registra ordens de manutenção",
      "➕"
    ],
    [
      "extproducaoordemmanutencaos",
      "lista ordens de manutenção",
      "📋"
    ],
    [
      "extproducaosetupadd",
      "registra preparações de máquina",
      "➕"
    ],
    [
      "extproducaosetups",
      "lista preparações de máquina",
      "📋"
    ],
    [
      "extproducaoparadaadd",
      "registra paradas de linha",
      "➕"
    ],
    [
      "extproducaoparadas",
      "lista paradas de linha",
      "📋"
    ],
    [
      "extproducaoamostraadd",
      "registra amostras de produção",
      "➕"
    ],
    [
      "extproducaoamostras",
      "lista amostras de produção",
      "📋"
    ],
    [
      "extproducaoloteadd",
      "registra lotes produzidos",
      "➕"
    ],
    [
      "extproducaolotes",
      "lista lotes produzidos",
      "📋"
    ],
    [
      "extproducaoconsumoadd",
      "registra consumo de insumos",
      "➕"
    ],
    [
      "extproducaoconsumos",
      "lista consumo de insumos",
      "📋"
    ],
    [
      "extproducaorefugoadd",
      "registra registros de refugo",
      "➕"
    ],
    [
      "extproducaorefugos",
      "lista registros de refugo",
      "📋"
    ],
    [
      "extproducaocalibracaoadd",
      "registra calibrações de instrumentos",
      "➕"
    ],
    [
      "extproducaocalibracaos",
      "lista calibrações de instrumentos",
      "📋"
    ],
    [
      "extproducaoturnoadd",
      "registra passagem de turno",
      "➕"
    ],
    [
      "extproducaoturnos",
      "lista passagem de turno",
      "📋"
    ],
    [
      "extproducaoexpedicaoadd",
      "registra liberações para expedição",
      "➕"
    ],
    [
      "extproducaoexpedicaos",
      "lista liberações para expedição",
      "📋"
    ]
  ],
  "eventos": [
    [
      "exteventospatrocinioadd",
      "registra cotas de patrocínio",
      "➕"
    ],
    [
      "exteventospatrocinios",
      "lista cotas de patrocínio",
      "📋"
    ],
    [
      "exteventosfornecedoradd",
      "registra fornecedores do evento",
      "➕"
    ],
    [
      "exteventosfornecedors",
      "lista fornecedores do evento",
      "📋"
    ],
    [
      "exteventospalestranteadd",
      "registra palestrantes e convidados",
      "➕"
    ],
    [
      "exteventospalestrantes",
      "lista palestrantes e convidados",
      "📋"
    ],
    [
      "exteventossalaadd",
      "registra salas e espaços reservados",
      "➕"
    ],
    [
      "exteventossalas",
      "lista salas e espaços reservados",
      "📋"
    ],
    [
      "exteventosequipamentoadd",
      "registra equipamentos de evento",
      "➕"
    ],
    [
      "exteventosequipamentos",
      "lista equipamentos de evento",
      "📋"
    ],
    [
      "exteventoscredencialadd",
      "registra credenciais emitidas",
      "➕"
    ],
    [
      "exteventoscredencials",
      "lista credenciais emitidas",
      "📋"
    ],
    [
      "exteventosvoluntarioadd",
      "registra escalas de voluntários",
      "➕"
    ],
    [
      "exteventosvoluntarios",
      "lista escalas de voluntários",
      "📋"
    ],
    [
      "exteventosincidenteadd",
      "registra incidentes operacionais",
      "➕"
    ],
    [
      "exteventosincidentes",
      "lista incidentes operacionais",
      "📋"
    ],
    [
      "exteventospesquisaadd",
      "registra pesquisas pós-evento",
      "➕"
    ],
    [
      "exteventospesquisas",
      "lista pesquisas pós-evento",
      "📋"
    ],
    [
      "exteventosprestacaoadd",
      "registra prestações de contas do evento",
      "➕"
    ],
    [
      "exteventosprestacaos",
      "lista prestações de contas do evento",
      "📋"
    ]
  ]
}
for (const [menu, itens] of Object.entries(EXTENSOES_LOTE19)) {
    if (MENUS[menu]) MENUS[menu].grupos.push(['Controles adicionais', itens])
}

// Lote 23: operações incorporadas às entradas de menu já existentes.
const EXTENSOES_LOTE23={"crm":[["l23crmcarteiracontascriar","cria carteiras de contas empresariais","➕"],["l23crmcarteiracontaslistar","lista carteiras de contas empresariais","📋"],["l23crmcarteiracontasver","consulta carteiras de contas empresariais","🔎"],["l23crmcarteiracontaseditar","edita carteiras de contas empresariais","✏️"],["l23crmoportunidadeparceriacriar","cria oportunidades de parceria comercial","➕"],["l23crmoportunidadeparcerialistar","lista oportunidades de parceria comercial","📋"],["l23crmoportunidadeparceriaver","consulta oportunidades de parceria comercial","🔎"],["l23crmoportunidadeparceriaeditar","edita oportunidades de parceria comercial","✏️"],["l23crmprospeccaocanalcriar","cria canais de prospecção","➕"],["l23crmprospeccaocanallistar","lista canais de prospecção","📋"],["l23crmprospeccaocanalver","consulta canais de prospecção","🔎"],["l23crmprospeccaocanaleditar","edita canais de prospecção","✏️"],["l23crmplanocontacriar","cria planos de relacionamento por conta","➕"],["l23crmplanocontalistar","lista planos de relacionamento por conta","📋"],["l23crmplanocontaver","consulta planos de relacionamento por conta","🔎"],["l23crmplanocontaeditar","edita planos de relacionamento por conta","✏️"],["l23crmriscoclientecriar","cria riscos de retenção de clientes","➕"],["l23crmriscoclientelistar","lista riscos de retenção de clientes","📋"],["l23crmriscoclientever","consulta riscos de retenção de clientes","🔎"],["l23crmriscoclienteeditar","edita riscos de retenção de clientes","✏️"]],"eventos":[["l23eventosproducaopalcocriar","cria planos de produção de palco","➕"],["l23eventosproducaopalcolistar","lista planos de produção de palco","📋"],["l23eventosproducaopalcover","consulta planos de produção de palco","🔎"],["l23eventosproducaopalcoeditar","edita planos de produção de palco","✏️"],["l23eventosmapamontagemcriar","cria mapas de montagem e desmontagem","➕"],["l23eventosmapamontagemlistar","lista mapas de montagem e desmontagem","📋"],["l23eventosmapamontagemver","consulta mapas de montagem e desmontagem","🔎"],["l23eventosmapamontagemeditar","edita mapas de montagem e desmontagem","✏️"],["l23eventosplanocontingenciacriar","cria planos de contingência de evento","➕"],["l23eventosplanocontingencialistar","lista planos de contingência de evento","📋"],["l23eventosplanocontingenciaver","consulta planos de contingência de evento","🔎"],["l23eventosplanocontingenciaeditar","edita planos de contingência de evento","✏️"],["l23eventoschecklistacessibilidadecriar","cria checklists de acessibilidade","➕"],["l23eventoschecklistacessibilidadelistar","lista checklists de acessibilidade","📋"],["l23eventoschecklistacessibilidadever","consulta checklists de acessibilidade","🔎"],["l23eventoschecklistacessibilidadeeditar","edita checklists de acessibilidade","✏️"],["l23eventosrelatoriopublicocriar","cria relatórios de público e participação","➕"],["l23eventosrelatoriopublicolistar","lista relatórios de público e participação","📋"],["l23eventosrelatoriopublicover","consulta relatórios de público e participação","🔎"],["l23eventosrelatoriopublicoeditar","edita relatórios de público e participação","✏️"]],"estoque":[["l23estoquecurvaabccriar","cria análises de curva ABC de materiais","➕"],["l23estoquecurvaabclistar","lista análises de curva ABC de materiais","📋"],["l23estoquecurvaabcver","consulta análises de curva ABC de materiais","🔎"],["l23estoquecurvaabceditar","edita análises de curva ABC de materiais","✏️"],["l23estoquepontoreposicaocriar","cria pontos de reposição por SKU","➕"],["l23estoquepontoreposicaolistar","lista pontos de reposição por SKU","📋"],["l23estoquepontoreposicaover","consulta pontos de reposição por SKU","🔎"],["l23estoquepontoreposicaoeditar","edita pontos de reposição por SKU","✏️"],["l23estoqueloterastreiocriar","cria rastreios de lote por fornecedor","➕"],["l23estoqueloterastreiolistar","lista rastreios de lote por fornecedor","📋"],["l23estoqueloterastreiover","consulta rastreios de lote por fornecedor","🔎"],["l23estoqueloterastreioeditar","edita rastreios de lote por fornecedor","✏️"],["l23estoquedivergenciacontagemcriar","cria divergências de contagem física","➕"],["l23estoquedivergenciacontagemlistar","lista divergências de contagem física","📋"],["l23estoquedivergenciacontagemver","consulta divergências de contagem física","🔎"],["l23estoquedivergenciacontagemeditar","edita divergências de contagem física","✏️"],["l23estoqueplanoenderecamentocriar","cria planos de endereçamento de armazenagem","➕"],["l23estoqueplanoenderecamentolistar","lista planos de endereçamento de armazenagem","📋"],["l23estoqueplanoenderecamentover","consulta planos de endereçamento de armazenagem","🔎"],["l23estoqueplanoenderecamentoeditar","edita planos de endereçamento de armazenagem","✏️"]],"rh":[["l23rhmatrizcompetenciacriar","cria matrizes de competência por função","➕"],["l23rhmatrizcompetencialistar","lista matrizes de competência por função","📋"],["l23rhmatrizcompetenciaver","consulta matrizes de competência por função","🔎"],["l23rhmatrizcompetenciaeditar","edita matrizes de competência por função","✏️"],["l23rhplanosucessaocriar","cria planos de sucessão de posições","➕"],["l23rhplanosucessaolistar","lista planos de sucessão de posições","📋"],["l23rhplanosucessaover","consulta planos de sucessão de posições","🔎"],["l23rhplanosucessaoeditar","edita planos de sucessão de posições","✏️"],["l23rhpesquisaclimacriar","cria pesquisas de clima organizacional","➕"],["l23rhpesquisaclimalistar","lista pesquisas de clima organizacional","📋"],["l23rhpesquisaclimaver","consulta pesquisas de clima organizacional","🔎"],["l23rhpesquisaclimaeditar","edita pesquisas de clima organizacional","✏️"],["l23rhplanopdicriar","cria planos individuais de desenvolvimento","➕"],["l23rhplanopdilistar","lista planos individuais de desenvolvimento","📋"],["l23rhplanopdiver","consulta planos individuais de desenvolvimento","🔎"],["l23rhplanopdieditar","edita planos individuais de desenvolvimento","✏️"],["l23rhindicadorabsenteismocriar","cria indicadores de absenteísmo por equipe","➕"],["l23rhindicadorabsenteismolistar","lista indicadores de absenteísmo por equipe","📋"],["l23rhindicadorabsenteismover","consulta indicadores de absenteísmo por equipe","🔎"],["l23rhindicadorabsenteismoeditar","edita indicadores de absenteísmo por equipe","✏️"]],"marketing":[["l23marketingcalendarioeditorialcriar","cria calendários editoriais por canal","➕"],["l23marketingcalendarioeditoriallistar","lista calendários editoriais por canal","📋"],["l23marketingcalendarioeditorialver","consulta calendários editoriais por canal","🔎"],["l23marketingcalendarioeditorialeditar","edita calendários editoriais por canal","✏️"],["l23marketingbriefingcriativocriar","cria briefings de peças criativas","➕"],["l23marketingbriefingcriativolistar","lista briefings de peças criativas","📋"],["l23marketingbriefingcriativover","consulta briefings de peças criativas","🔎"],["l23marketingbriefingcriativoeditar","edita briefings de peças criativas","✏️"],["l23marketingtesteabcriar","cria experimentos de teste A/B de campanha","➕"],["l23marketingtesteablistar","lista experimentos de teste A/B de campanha","📋"],["l23marketingtesteabver","consulta experimentos de teste A/B de campanha","🔎"],["l23marketingtesteabeditar","edita experimentos de teste A/B de campanha","✏️"],["l23marketingparceriainfluenciadorcriar","cria parcerias com criadores de conteúdo","➕"],["l23marketingparceriainfluenciadorlistar","lista parcerias com criadores de conteúdo","📋"],["l23marketingparceriainfluenciadorver","consulta parcerias com criadores de conteúdo","🔎"],["l23marketingparceriainfluenciadoreditar","edita parcerias com criadores de conteúdo","✏️"],["l23marketingmonitoramentomarcacriar","cria registros de monitoramento de marca","➕"],["l23marketingmonitoramentomarcalistar","lista registros de monitoramento de marca","📋"],["l23marketingmonitoramentomarcaver","consulta registros de monitoramento de marca","🔎"],["l23marketingmonitoramentomarcaeditar","edita registros de monitoramento de marca","✏️"]],"suporteti":[["l23suportetiinventariolicencacriar","cria inventários de licenças de software","➕"],["l23suportetiinventariolicencalistar","lista inventários de licenças de software","📋"],["l23suportetiinventariolicencaver","consulta inventários de licenças de software","🔎"],["l23suportetiinventariolicencaeditar","edita inventários de licenças de software","✏️"],["l23suportetiplanorecuperacaocriar","cria planos de recuperação de serviço","➕"],["l23suportetiplanorecuperacaolistar","lista planos de recuperação de serviço","📋"],["l23suportetiplanorecuperacaover","consulta planos de recuperação de serviço","🔎"],["l23suportetiplanorecuperacaoeditar","edita planos de recuperação de serviço","✏️"],["l23suportetirevisaoacessocriar","cria revisões periódicas de acesso","➕"],["l23suportetirevisaoacessolistar","lista revisões periódicas de acesso","📋"],["l23suportetirevisaoacessover","consulta revisões periódicas de acesso","🔎"],["l23suportetirevisaoacessoeditar","edita revisões periódicas de acesso","✏️"],["l23suportetijanelamudancacriar","cria janelas de mudança de infraestrutura","➕"],["l23suportetijanelamudancalistar","lista janelas de mudança de infraestrutura","📋"],["l23suportetijanelamudancaver","consulta janelas de mudança de infraestrutura","🔎"],["l23suportetijanelamudancaeditar","edita janelas de mudança de infraestrutura","✏️"],["l23suportetimapadependenciacriar","cria mapas de dependência entre serviços","➕"],["l23suportetimapadependencialistar","lista mapas de dependência entre serviços","📋"],["l23suportetimapadependenciaver","consulta mapas de dependência entre serviços","🔎"],["l23suportetimapadependenciaeditar","edita mapas de dependência entre serviços","✏️"]],"qualidade":[["l23qualidadeplanoamostragemcriar","cria planos de amostragem de inspeção","➕"],["l23qualidadeplanoamostragemlistar","lista planos de amostragem de inspeção","📋"],["l23qualidadeplanoamostragemver","consulta planos de amostragem de inspeção","🔎"],["l23qualidadeplanoamostragemeditar","edita planos de amostragem de inspeção","✏️"],["l23qualidadecalibracaoinstrumentocriar","cria registros de calibração de instrumentos","➕"],["l23qualidadecalibracaoinstrumentolistar","lista registros de calibração de instrumentos","📋"],["l23qualidadecalibracaoinstrumentover","consulta registros de calibração de instrumentos","🔎"],["l23qualidadecalibracaoinstrumentoeditar","edita registros de calibração de instrumentos","✏️"],["l23qualidadeacaocorretivacriar","cria ações corretivas e preventivas","➕"],["l23qualidadeacaocorretivalistar","lista ações corretivas e preventivas","📋"],["l23qualidadeacaocorretivaver","consulta ações corretivas e preventivas","🔎"],["l23qualidadeacaocorretivaeditar","edita ações corretivas e preventivas","✏️"],["l23qualidadecriterioaceitecriar","cria critérios de aceite de produto","➕"],["l23qualidadecriterioaceitelistar","lista critérios de aceite de produto","📋"],["l23qualidadecriterioaceitever","consulta critérios de aceite de produto","🔎"],["l23qualidadecriterioaceiteeditar","edita critérios de aceite de produto","✏️"],["l23qualidadeanalisecausacriar","cria análises de causa raiz de desvios","➕"],["l23qualidadeanalisecausalistar","lista análises de causa raiz de desvios","📋"],["l23qualidadeanalisecausaver","consulta análises de causa raiz de desvios","🔎"],["l23qualidadeanalisecausaeditar","edita análises de causa raiz de desvios","✏️"]],"juridico":[["l23juridicoobrigacaocontratualcriar","cria obrigações e marcos contratuais","➕"],["l23juridicoobrigacaocontratuallistar","lista obrigações e marcos contratuais","📋"],["l23juridicoobrigacaocontratualver","consulta obrigações e marcos contratuais","🔎"],["l23juridicoobrigacaocontratualeditar","edita obrigações e marcos contratuais","✏️"],["l23juridicomatrizclausulacriar","cria matrizes de cláusulas de contrato","➕"],["l23juridicomatrizclausulalistar","lista matrizes de cláusulas de contrato","📋"],["l23juridicomatrizclausulaver","consulta matrizes de cláusulas de contrato","🔎"],["l23juridicomatrizclausulaeditar","edita matrizes de cláusulas de contrato","✏️"],["l23juridicodiligenciadocumentalcriar","cria diligências documentais de processos","➕"],["l23juridicodiligenciadocumentallistar","lista diligências documentais de processos","📋"],["l23juridicodiligenciadocumentalver","consulta diligências documentais de processos","🔎"],["l23juridicodiligenciadocumentaleditar","edita diligências documentais de processos","✏️"],["l23juridicoparecerinternocriar","cria pareceres jurídicos internos","➕"],["l23juridicoparecerinternolistar","lista pareceres jurídicos internos","📋"],["l23juridicoparecerinternover","consulta pareceres jurídicos internos","🔎"],["l23juridicoparecerinternoeditar","edita pareceres jurídicos internos","✏️"],["l23juridicocontroleprocuracaocriar","cria controles de procurações e poderes","➕"],["l23juridicocontroleprocuracaolistar","lista controles de procurações e poderes","📋"],["l23juridicocontroleprocuracaover","consulta controles de procurações e poderes","🔎"],["l23juridicocontroleprocuracaoeditar","edita controles de procurações e poderes","✏️"]],"projetos":[["l23projetosmapastakeholdercriar","cria mapas de partes interessadas","➕"],["l23projetosmapastakeholderlistar","lista mapas de partes interessadas","📋"],["l23projetosmapastakeholderver","consulta mapas de partes interessadas","🔎"],["l23projetosmapastakeholdereditar","edita mapas de partes interessadas","✏️"],["l23projetosregistrodecisaocriar","cria registros de decisões de projeto","➕"],["l23projetosregistrodecisaolistar","lista registros de decisões de projeto","📋"],["l23projetosregistrodecisaover","consulta registros de decisões de projeto","🔎"],["l23projetosregistrodecisaoeditar","edita registros de decisões de projeto","✏️"],["l23projetosplanocomunicacaocriar","cria planos de comunicação de projeto","➕"],["l23projetosplanocomunicacaolistar","lista planos de comunicação de projeto","📋"],["l23projetosplanocomunicacaover","consulta planos de comunicação de projeto","🔎"],["l23projetosplanocomunicacaoeditar","edita planos de comunicação de projeto","✏️"],["l23projetosmatrizriscocriar","cria matrizes de riscos e respostas","➕"],["l23projetosmatrizriscolistar","lista matrizes de riscos e respostas","📋"],["l23projetosmatrizriscover","consulta matrizes de riscos e respostas","🔎"],["l23projetosmatrizriscoeditar","edita matrizes de riscos e respostas","✏️"],["l23projetosliacaoaprendidacriar","cria lições aprendidas de entregas","➕"],["l23projetosliacaoaprendidalistar","lista lições aprendidas de entregas","📋"],["l23projetosliacaoaprendidaver","consulta lições aprendidas de entregas","🔎"],["l23projetosliacaoaprendidaeditar","edita lições aprendidas de entregas","✏️"]],"votacoes":[["l23votacoescredenciamentoeleitorcriar","cria credenciamentos de eleitores","➕"],["l23votacoescredenciamentoeleitorlistar","lista credenciamentos de eleitores","📋"],["l23votacoescredenciamentoeleitorver","consulta credenciamentos de eleitores","🔎"],["l23votacoescredenciamentoeleitoreditar","edita credenciamentos de eleitores","✏️"],["l23votacoesregraelegibilidadecriar","cria regras de elegibilidade de votação","➕"],["l23votacoesregraelegibilidadelistar","lista regras de elegibilidade de votação","📋"],["l23votacoesregraelegibilidadever","consulta regras de elegibilidade de votação","🔎"],["l23votacoesregraelegibilidadeeditar","edita regras de elegibilidade de votação","✏️"],["l23votacoesapontamentofiscalcriar","cria apontamentos de fiscais de votação","➕"],["l23votacoesapontamentofiscallistar","lista apontamentos de fiscais de votação","📋"],["l23votacoesapontamentofiscalver","consulta apontamentos de fiscais de votação","🔎"],["l23votacoesapontamentofiscaleditar","edita apontamentos de fiscais de votação","✏️"],["l23votacoesataapuracaocriar","cria atas de apuração e conferência","➕"],["l23votacoesataapuracaolistar","lista atas de apuração e conferência","📋"],["l23votacoesataapuracaover","consulta atas de apuração e conferência","🔎"],["l23votacoesataapuracaoeditar","edita atas de apuração e conferência","✏️"],["l23votacoespedidorecontagemcriar","cria pedidos de recontagem de votos","➕"],["l23votacoespedidorecontagemlistar","lista pedidos de recontagem de votos","📋"],["l23votacoespedidorecontagemver","consulta pedidos de recontagem de votos","🔎"],["l23votacoespedidorecontagemeditar","edita pedidos de recontagem de votos","✏️"]]};
for(const [menu,itens] of Object.entries(EXTENSOES_LOTE23))if(MENUS[menu])MENUS[menu].grupos.push(['Operações especializadas — Lote 23',itens]);
const LOTE25_COMMANDS=require('../commands/lote25')
for(const cat of ["brincadeiras","minijogos","crm","estoque","eventos","geral","trocas","perfil","suporteti","votacoes"]){const destino=MENUS[cat]?cat:null;const itens=LOTE25_COMMANDS.filter(c=>c.categoria===cat).map(c=>[c.name,c.description,'🧩']);if(itens.length&&MENUS[destino])MENUS[destino].grupos.push(['Fluxos operacionais — Lote 25',itens])}
const LOTE26_COMMANDS=require('../commands/lote26')
for(const cat of ["brincadeiras","minijogos","crm","estoque","eventos","geral","perfil","suporteti","trocas","votacoes"]){const destino=MENUS[cat]?cat:null;const itens=LOTE26_COMMANDS.filter(c=>c.categoria===cat).map(c=>[c.name,c.description,'🧭']);if(itens.length&&MENUS[destino])MENUS[destino].grupos.push(['Operações finais — Lote 26',itens])}
const LEGADO_INTERNO = [...LOTE25_COMMANDS, ...LOTE26_COMMANDS].filter(c => ['geral', 'trocas'].includes(c.categoria))
MENUS.legado_interno = {
    titulo: 'Arquivo interno de comandos não exibidos',
    grupos: [['Referências internas', LEGADO_INTERNO.map(c => [c.name, c.description, '📦'])]]
}
const CATEGORIAS_PUBLICAS = new Set(CATEGORIAS.map(([, chave]) => chave))

const MENUS_OCULTOS = new Set(['dados', 'rankings', 'perfil', 'pesquisa', 'ajuda', 'legado_interno'])

function menuVisivel(chave, vistos = new Set()) {
    if (!chave || vistos.has(chave) || MENUS_OCULTOS.has(chave)) return false
    if (chave === 'principal') return true
    const menu = MENUS[chave]
    if (!menu) return false
    if (CATEGORIAS_PUBLICAS.has(chave)) return true
    if (menu.pai === 'principal' || !menu.pai) return false
    const proximos = new Set(vistos)
    proximos.add(chave)
    return menuVisivel(menu.pai, proximos)
}

function resolverMenu(texto) {
    const t = String(texto || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim()
    if (!t) return 'principal'
    const chave = NUMEROS[t] || APELIDOS[t] || null
    return chave && menuVisivel(chave) ? chave : null
}

// esconde o que o grupo não pode usar; `pode(comando)` vem de quem chama
function filtrar(chave, pode, vistos = new Set()) {
    const m = MENUS[chave]
    if (!m || !pode) return m
    vistos.add(chave)
    const ok = (c) => {
        const [nome, sub] = c.split(' ')
        if (nome !== 'menu') return pode(nome)
        const destino = resolverMenu(sub)
        if (!destino || (destino === 'dono' && !pode('dono'))) return false
        if (vistos.has(destino)) return true
        const f = filtrar(destino, pode, new Set(vistos))
        return Boolean(f && (f.itens?.length || f.grupos?.length))
    }
    const f = { ...m }
    if (m.itens) f.itens = m.itens.filter(([c]) => ok(c))
    if (m.grupos) f.grupos = m.grupos.map(([g, itens]) => [g, itens.filter(([c]) => ok(c))]).filter(([, itens]) => itens.length)
    if (m.rapidos) f.rapidos = m.rapidos.filter(([, c]) => ok(c))
    if (m.botoes) f.botoes = m.botoes.filter((b) => ok(b.id))
    return f
}

function montarTextoSemCache(chave, prefix = '#', pode) {
    const m = filtrar(chave, pode)
    if (!m) return null
    const p = (t) => t.replace(/\{p\}/g, prefix)
    const item = ([c, d, emoji]) => `${emoji ? emoji + ' ' : '▸ '}*${prefix}${c}* — ${d}`
    const secoes = []
    if (m.intro) secoes.push({ linhas: [p(m.intro)] })
    if (chave === 'principal') {
        secoes.push({ linhas: m.itens.map(([, d]) => d) })
        secoes.push({ linhas: [`Responda com o *número* ou`, `digite *${prefix}menu rpg*`] })
    } else {
        for (const [titulo, itens] of m.grupos || []) secoes.push({ titulo, linhas: itens.map(item) })
        if (m.itens) secoes.push({ linhas: m.itens.map(item) })
        const volta = m.pai && m.pai !== 'principal' ? `menu ${m.pai}` : 'menu'
        secoes.push({ linhas: [`↩️ *${prefix}${volta}*`] })
    }
    const texto = painel(m.titulo, secoes)
    if (texto.length <= 1500) return texto

    // Menus extensos usam uma visão compacta: preserva os comandos no menu
    // estrutural e no registro, mas troca descrições por nomes para caber no WhatsApp.
    const compactas = []
    if (m.intro) compactas.push({ linhas: [p(m.intro)] })
    if (chave === 'principal') {
        compactas.push({ linhas: m.itens.map(([, d]) => d) })
    } else {
        for (const [titulo, itens] of m.grupos || []) {
            const nomes = itens.map(([c]) => `${prefix}${c}`)
            compactas.push({ titulo, linhas: nomes.length ? [nomes.join(' · ')] : [] })
        }
        if (m.itens) compactas.push({ titulo: 'Comandos', linhas: [m.itens.map(([c]) => `${prefix}${c}`).join(' · ')] })
        const volta = m.pai && m.pai !== 'principal' ? `menu ${m.pai}` : 'menu'
        compactas.push({ linhas: [`↩️ *${prefix}${volta}*`] })
    }
    const compacto = painel(m.titulo, compactas)
    if (compacto.length <= 1500) return compacto

    // Último fallback: mantém grupos e comandos inteiros até o limite, com
    // orientação de busca; nenhum comando é removido do registro ou da permissão.
    const cabecalho = topo(m.titulo) + '\n' + linha()
    const volta = m.pai && m.pai !== 'principal' ? `menu ${m.pai}` : 'menu'
    const rodape = '\n' + linha('Lista resumida. Use *' + prefix + 'comandos* para localizar outros comandos.') + '\n' + linha(`↩️ *${prefix}${volta}*`) + '\n' + base()
    let corpo = ''
    for (const secao of compactas) {
        const tituloSecao = secao.titulo ? linha(`◆ *${secao.titulo}*`) + '\n' : ''
        const linhas = secao.linhas.join(' ')
        const bloco = (corpo ? separador() + '\n' : '') + tituloSecao + linha(linhas)
        if ((cabecalho + '\n' + corpo + bloco + rodape).length > 1500) break
        corpo += (corpo ? separador() + '\n' : '') + tituloSecao + linha(linhas)
    }
    return cabecalho + '\n' + corpo + rodape
}

// Cache limitado para menus públicos sem filtro dinâmico por grupo.
const cacheTextoMenus = new Map()
function montarTexto(chave, prefix = '#', pode) {
    if (pode) return montarTextoSemCache(chave, prefix, pode)
    const key = chave + '\\0' + prefix
    if (cacheTextoMenus.has(key)) return cacheTextoMenus.get(key)
    const texto = montarTextoSemCache(chave, prefix)
    if (cacheTextoMenus.size >= 128) cacheTextoMenus.delete(cacheTextoMenus.keys().next().value)
    cacheTextoMenus.set(key, texto)
    return texto
}

// Todos os "primeiros termos" de comando citados nos menus (para o teste de consistência)
function comandosCitados() {
    const out = new Set(Object.keys(NUMEROS).map(String))
    for (const m of Object.values(MENUS)) {
        for (const [c] of itensDe(m)) out.add(c.split(' ')[0])
        for (const b of m.botoes || []) out.add(b.id.split(' ')[0])
        for (const [, id] of m.rapidos || []) out.add(id.split(' ')[0])
    }
    return [...out]
}

// Funcionalidades = entradas distintas oferecidas nos menus (sem contar navegação)
const totalFuncionalidades = () => new Set(Object.values(MENUS).flatMap(itensDe).map(([c]) => c.replace(/ <.*/, '')).filter((c) => !c.startsWith('menu'))).size

module.exports = { MENUS, NUMEROS, CATEGORIAS, resolverMenu, menuVisivel, filtrar, montarTexto, comandosCitados, totalFuncionalidades }
