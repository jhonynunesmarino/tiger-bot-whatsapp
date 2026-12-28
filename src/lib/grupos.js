// ============================================================
// 👥 GRUPOS — o que cada grupo pode usar (regras + dados/grupos.json)
// ------------------------------------------------------------
// Cada grupo é independente (inclusive os grupos de uma comunidade, que o
// WhatsApp entrega como grupos separados). Sem configuração = tudo liberado.
//
// Decisão para um comando, nesta ordem:
//   restrições desligadas → libera
//   comando bloqueado → nega  ·  comando permitido → libera
//   categoria bloqueada → nega · categoria permitida → libera
//   senão: modo "livre" libera, modo "lista" nega
// ============================================================
const { criarStore } = require('./store')
const { normalizar } = require('./util')

const db = criarStore('grupos', { grupos: {} })

// categoria → [rótulo, comandos (nome principal de cada um)]
const CATEGORIAS = {
    geral: ['🏠 Menus e ajuda', ['menu', 'rpg', 'menudados', 'menuperfil', 'menurank', 'ajuda', 'comandos', 'atalhos', 'ping', 'testebotao', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', 'menudiversao', 'menuadm', 'planosbot', 'aluguelativos', 'aluguelvencidos', 'aluguelproximos', 'aluguelresumo', 'alugueltrial', 'aluguelrenovar', 'aluguelrevogar', 'aluguelpreco', 'aluguelpix', 'aluguelcontato', 'premiumativar', 'premiumrevogar', 'premiumstatus', 'premiumlista', 'premiumvalidade', 'premiumbeneficios', 'premiumlimites', 'premiumhistorico', 'premiumcupomcriar', 'avisocriar', 'avisoslistar', 'avisover', 'avisoeditar', 'avisocancelar', 'manutencaocriar', 'manutencaolistar', 'manutencaover', 'manutencaoeditar', 'manutencaoencerrar', 'bloqueiobotadd', 'bloqueiosbot', 'bloqueiobotver', 'bloqueiobotmotivo', 'bloqueiobotremover', 'cotaadd', 'cotas', 'cotaver', 'cotaeditar', 'cotaremover', 'l24geralfigurinhapacotecriar', 'l24geralfigurinhapacotelistar', 'l24geralfigurinhapacotever', 'l24geralfigurinhapacoteeditar', 'l24geralfigurinhafavoritacriar', 'l24geralfigurinhafavoritalistar', 'l24geralfigurinhafavoritaver', 'l24geralfigurinhafavoritaeditar', 'l24geralpremiumplanocriar', 'l24geralpremiumplanolistar', 'l24geralpremiumplanover', 'l24geralpremiumplanoeditar', 'l24geralaluguelciclocriar', 'l24geralaluguelciclolistar', 'l24geralaluguelciclover', 'l24geralaluguelcicloeditar', 'l24geraldonobeneficiocriar', 'l24geraldonobeneficiolistar', 'l24geraldonobeneficiover', 'l24geraldonobeneficioeditar', 'donodiagnostico']],
    personagem: ['🧙 Personagem', ['criar', 'ficha', 'classes', 'classe', 'racas', 'raca', 'habilidades', 'atributos', 'distribuir', 'descansar', 'personagem', 'perfil', 'inventario', 'equipamentos', 'equipar', 'desequipar', 'usar', 'pocoes', 'pets', 'pet', 'alimentar', 'guardarpet']],
    combate: ['⚔️ Combate', ['cacar', 'chefe', 'combate', 'atacar', 'habilidade', 'fugir']],
    dungeons: ['🏰 Dungeons', ['masmorra']],
    exploracao: ['🗺️ Exploração', ['areas', 'explorar', 'missoes', 'evento', 'campanha', 'evento-semanal', 'npcs', 'falar', 'entregar', 'trilhaheroi', 'minerar', 'buscartesouro', 'coletarervas', 'mapearregiao', 'estudarbestiario', 'rastrear', 'decifrarruna', 'arqueologia', 'pescarraro', 'pescarlegendario', 'desmontaritem', 'cozinharaventura', 'treinararma', 'domarcriatura', 'petapelido', 'petexpedicao', 'petduelo', 'forjarmarca', 'portalinstavel', 'desafioarena', 'esquivartreino', 'alquimiapratica', 'cacarecompensa', 'guildaexpedicao', 'purificarreliquia']],
    economia: ['💰 Economia', ['trabalhar', 'diario', 'profissoes', 'receitas', 'fabricar', 'aprimorar', 'vipstatus', 'vipassinar', 'viprenovar', 'vipcancelar', 'vipbeneficios', 'vipbonus', 'vipexpira', 'viptransferir', 'vipcupons', 'vipresgatar', 'economiacarteira', 'economiabanco', 'economiadepositar', 'economiasacar', 'economiaextrato', 'economiapoupanca', 'economiaresgatar', 'economiainvestir', 'economiainvestimentos', 'economiaregras', 'receitacriar', 'receitasoficina', 'receitacraftver', 'receitaeditar', 'receitaarquivar', 'ordemcraftcriar', 'ordenscraft', 'ordemcraftver', 'ordemcraftetapa', 'ordemcraftconcluir', 'guildamissaocriar', 'guildamissoes', 'guildamissaover', 'guildamissaoeditar', 'guildamissaoconcluir', 'pettreinar', 'pettreinos', 'pettreinaver', 'pettreinoeditar', 'pettreinoconcluir', 'cofreduelo', 'cofrinhometa', 'cassinoslots', 'cassinoraspadinha', 'cassinoaltobaixo', 'cassinoimparpar', 'cassinoalvodado', 'cassinominas', 'cassinoaviao', 'cassinoplinko', 'cassinocavalos', 'cassinojackpot', 'cassinoloteria', 'cassinobilhete', 'cassinocartas', 'cassinoresultado', 'cassinoquizpremio', 'economiaemprestimo', 'economiaquitar', 'economiaseguro', 'economiaseguroresgatar', 'economiacontrato', 'economiaaceitarcontrato', 'economiapagarcontrato', 'economiacobranca', 'economiapagarcobranca', 'economiacobrancas']],
    trocas: ['🤝 Trocas e loja', ['loja', 'item', 'comprar', 'vender', 'transferir', 'comparar', 'enviaritem', 'itenspendentes', 'aceitaritem', 'recusaritem', 'cancelaritem', 'mercadocatalogo', 'mercadopublicar', 'mercadoanuncios', 'mercadoofertar', 'mercadoofertas', 'mercadoaceitar', 'mercadorecusar', 'mercadoretirar', 'mercadocomprar', 'mercadovender', 'mercadomeus', 'mercadobuscar', 'mercadohistorico', 'mercadoreputacao', 'mercadodenunciar', 'mercadobloquear', 'mercadodesbloquear', 'mercadotaxa', 'mercadolimite', 'mercadoregras', 'leilaocriar', 'leiloesativos', 'leilaover', 'leilaolance', 'leilaofinalizar', 'desejoadd', 'desejos', 'desejover', 'desejoeditar', 'desejoremover', 'propostatrocacriar', 'propostastroca', 'propostatrocaver', 'propostatrocaaceitar', 'propostatrocacancelar', 'colecaoadd', 'colecoes', 'colecaover', 'colecaoeditar', 'colecaoarquivar', 'l24trocaslojavitrinecriar', 'l24trocaslojavitrinelistar', 'l24trocaslojavitrinever', 'l24trocaslojavitrineeditar', 'l24trocaslojacupomcriar', 'l24trocaslojacupomlistar', 'l24trocaslojacupomver', 'l24trocaslojacupomeditar', 'l24trocaslojavipcriar', 'l24trocaslojaviplistar', 'l24trocaslojavipver', 'l24trocaslojavipeditar', 'l24trocaslojapedidocriar', 'l24trocaslojapedidolistar', 'l24trocaslojapedidover', 'l24trocaslojapedidoeditar', 'l24trocaslojarecompensacriar', 'l24trocaslojarecompensalistar', 'l24trocaslojarecompensaver', 'l24trocaslojarecompensaeditar']],
    clans: ['🛡️ Clans (guildas)', ["guilda","guildabanco","guildadoar","guildasacar","guildaexpulsar","guildaliderar","guildaconvidar","guildaconvites","guildaaceitarconvite","guildarecusarconvite","guildacancelarconvite","guildacandidatar","guildacandidaturas","guildaaprovar","guildareprovar","guildasuspender","guildareativar","guildaexpulsos","guildaregras","guildadefinirregras","guildacargos","guildaatribuircargo","guildarevogarcargo","guildapermissoes","guildadefinirpermissao","guildahistorico","guildaextrato","guildacontribuicoes","guildameta","guildametas","guildadoarmeta","guildaencerrarmeta","guildaarmazem","guildadoaritem","guildaretiraritem","guildalogitens","guildaevento","guildaeventos","guildaconfirmar","guildaencerrar","guildatarefa","guildatarefas","guildaconcluir","guildaverificar","guildacancelartarefa","guildaanunciar","guildaavisos","guildaatividade","guildaranking","guildaperfil","guildaeditar","guildaalianca","guildaaliancas","guildaaceitaralianca","guildarecusaralianca","guildadesfazeralianca"]],
    duelos: ['🥊 Duelos', ['duelo', 'aceitar', 'recusar', 'torneiocriar', 'torneios', 'torneioentrar', 'torneiostatus', 'torneiocancelar', 'torneioiniciar', 'torneioproxima', 'torneioresultado', 'torneioranking', 'temporadastatus', 'temporadainiciar', 'temporadaencerrar', 'temporadapremios', 'desafioxp', 'desafiomoedas', 'desafiospendentes', 'desafioaceitar', 'desafiorecusar', 'desafiocancelar', 'duelorevanche']],
    rankings: ['🏆 Rankings', ['rank', 'conquistas', 'rankgeral']],
    dados: ['🎲 Dados', ['dado', 'd4', 'd6', 'd8', 'd10', 'd12', 'd20', 'd100', 'rolar', 'moeda', 'sorteio', 'dados']],
    minijogos: ['🎮 Minijogos', ['ppt', 'forca', 'adivinha', 'ligue4', '21', 'batalha', 'pedir', 'parar', 'jogos', 'rankjogos', 'velha', 'memoria', 'corrida', 'maratona', 'anagrama', 'impostor', 'pptls', 'caixamisterio', 'roletarecompensa', 'quizpremiado', 'memoriaflash', 'memoriaresponder', 'numerosecreto', 'numeropalpite', 'matematicarelampago', 'matematicaresponder', 'palavraoculta', 'palavraresponder', 'desafiodiario', 'desafioresgatar', 'dueloquiz', 'dueloquizresponder', 'ranksemanal', 'recordespessoais', 'jogosrecompensas', 'jogosstatus', 'jogosresgatar', 'desafiosemanalcriar', 'desafiossemanais', 'desafiosemanalver', 'desafiosemanalentrar', 'desafiosemanalencerrar', 'chefemundialinvocar', 'chefesmundiais', 'chefemundialver', 'chefemundialparticipar', 'chefemundialencerrar', 'temporadacriar', 'temporadasjogos', 'temporadaver', 'temporadaentrar', 'temporadafinalizar', 'copacriar', 'copasminijogos', 'copaver', 'copainscrever', 'copaencerrar', 'l24minijogosquizpersonalizadocriar', 'l24minijogosquizpersonalizadolistar', 'l24minijogosquizpersonalizadover', 'l24minijogosquizpersonalizadoeditar', 'l24minijogostorneiorelampagocriar', 'l24minijogostorneiorelampagolistar', 'l24minijogostorneiorelampagover', 'l24minijogostorneiorelampagoeditar', 'l24minijogosmissaodiariacriar', 'l24minijogosmissaodiarialistar', 'l24minijogosmissaodiariaver', 'l24minijogosmissaodiariaeditar', 'l24minijogosduelopontoscriar', 'l24minijogosduelopontoslistar', 'l24minijogosduelopontosver', 'l24minijogosduelopontoseditar', 'l24minijogospalpiteesportivocriar', 'l24minijogospalpiteesportivolistar', 'l24minijogospalpiteesportivover', 'l24minijogospalpiteesportivoeditar', 'codigoquatro', 'memoriapalavras']],
    brincadeiras: ['😂 Brincadeiras', ['verdadeoudesafio', 'verdade', 'desafio', 'eununca', 'provavel', 'escolha', 'pergunta', 'desafiorapido', 'roleta', 'quiz', 'resp', 'adivinhequem', 'chute', 'dica', 'desistir', 'brincadeiras', 'bola', 'ship', 'chance', 'nota', 'piada', 'curiosidade', 'elogio', 'frase', 'sorte', 'detetive', 'pista', 'acusar', 'historia', 'rodadeperguntas', 'rodaparticipar', 'rodainiciar', 'rodavotar', 'rodaresultado', 'bingogrupo', 'bingoparticipar', 'bingosortear', 'bingoresultado', 'amigosecretocriar', 'amigosecretoparticipar', 'amigosecretosortear', 'amigosecretolista', 'duplacriar', 'duplaparticipar', 'duplasorteio', 'desafiogrupo', 'desafioparticipar', 'desafiosorteio', 'desafioranking', 'equipediversaocriar', 'equipesdiversao', 'equipediversaover', 'equipediversaoentrar', 'equipediversaoencerrar', 'cacatesourocriar', 'cacastouros', 'cacatesourover', 'cacatesouroetapa', 'cacatesourofinalizar', 'salatriviacriar', 'salastrivia', 'salatriviaver', 'salatriviaparticipar', 'salatriviaencerrar', 'concursocriar', 'concursos', 'concursover', 'concursoparticipar', 'concursoencerrar', 'l24brincadeirasdesafiotematicocriar', 'l24brincadeirasdesafiotematicolistar', 'l24brincadeirasdesafiotematicover', 'l24brincadeirasdesafiotematicoeditar', 'l24brincadeirasrodaopinioescriar', 'l24brincadeirasrodaopinioeslistar', 'l24brincadeirasrodaopinioesver', 'l24brincadeirasrodaopinioeseditar', 'l24brincadeirasduelocriativocriar', 'l24brincadeirasduelocriativolistar', 'l24brincadeirasduelocriativover', 'l24brincadeirasduelocriativoeditar', 'l24brincadeirashistoriaemgrupocriar', 'l24brincadeirashistoriaemgrupolistar', 'l24brincadeirashistoriaemgrupover', 'l24brincadeirashistoriaemgrupoeditar', 'l24brincadeirasvotacaorelampagocriar', 'l24brincadeirasvotacaorelampagolistar', 'l24brincadeirasvotacaorelampagover', 'l24brincadeirasvotacaorelampagoeditar', 'tribunalgrupo', 'historiaemgrupo', 'legendadesafio', 'legendasubmeter', 'legendavotar', 'legendaresultado', 'rimaprimeiro', 'rimaresponder', 'rimaplacar', 'palavracorrente', 'palavracorrentefim', 'telefoneabrir', 'telefonepassar', 'telefonecomparar', 'debateabrir', 'debateargumentar', 'debatevotar', 'debateresultado', 'duelomimica', 'mimicachute', 'mimicapontuar', 'emojibatalha', 'emojichute', 'emojipontuar', 'sloganbatalha', 'slogansubmeter', 'sloganjulgar', 'animequiz', 'animepista', 'animechute', 'animeproxima', 'animeplacar', 'cosplaycriar', 'cosplaymontar', 'cosplaydetalhe', 'cosplayvotar', 'cosplayresultado', 'cenaroteiro', 'cenapersonagem', 'cenavotar', 'cenacapitulo', 'cenaencerrar', 'elementoselecionar', 'elementotreino', 'elementodesafiar', 'elementoresponder', 'elementoranking', 'otakucapsula', 'otakurevelar', 'otakucolecao', 'otakuequipar', 'otakuduelo']],
    perfil: ['🪪 Perfil e social', ['cartao', 'estatisticas', 'historico', 'titulos', 'titulo', 'abraco', 'tocaaqui', 'aplaudir', 'parabenizar', 'solicitaramizade', 'amizades', 'aceitaramizade', 'recusaramizade', 'removeramigo', 'xpstatus', 'xpdiario', 'nivelstatus', 'rankxp', 'rankstreak', 'streakstatus', 'streakresgatar', 'perfilbio', 'perfilvisibilidade', 'perfilbadge', 'perfilbadges', 'perfilprogresso', 'perfilmissao', 'perfilmissaoresgatar', 'perfilbonus', 'perfillimite', 'perfilmedalhas', 'perfilhistorico', 'perfilmeta', 'perfilmetaresgatar', 'amizadesolicitar', 'amizadespendentes', 'amizadever', 'amizadeaceitar', 'amizaderecusar', 'metapessoalcriar', 'metaspessoais', 'metapessoalver', 'metapessoalatualizar', 'metapessoalconcluir', 'selocriar', 'selos', 'selover', 'seloeditar', 'seloremover', 'diariopessoaladd', 'diariopessoal', 'diariopessoalver', 'diariopessoaleditar', 'diariopessoalapagar', 'l24perfilperfiltitulocriar', 'l24perfilperfiltitulolistar', 'l24perfilperfiltitulover', 'l24perfilperfiltituloeditar', 'l24perfilperfilemblemacriar', 'l24perfilperfilemblemalistar', 'l24perfilperfilemblemaver', 'l24perfilperfilemblemaeditar', 'l24perfilperfilprivacidadecriar', 'l24perfilperfilprivacidadelistar', 'l24perfilperfilprivacidadever', 'l24perfilperfilprivacidadeeditar', 'l24perfilperfilmetacriar', 'l24perfilperfilmetalistar', 'l24perfilperfilmetaver', 'l24perfilperfilmetaeditar', 'l24perfilperfilcartaocriar', 'l24perfilperfilcartaolistar', 'l24perfilperfilcartaover', 'l24perfilperfilcartaoeditar', 'animepersona']],
    pesquisa: ['🔎 Pesquisa', ['pesquisar', 'resumo', 'videos', 'imagens', 'noticias', 'sites', 'wiki', 'codigo', 'verificar']],
    ferramentas: ['🧰 Ferramentas', ['calc', 'converter', 'senha', 'clima', 'cotacao', 'cep', 'traduzir', 'lembrete', 'meuslembretes', 'cancelarlembrete', 'adiarlembrete', 'ia', 'iaresumir', 'iarevisar', 'iaexplicar', 'iaideias', 'iaplanejar', 'iatraduzir', 'iaformal', 'iasimples', 'iaobjetivo', 'iaemail', 'iamensagem', 'iacodigo', 'iaquiz', 'iaflashcards', 'iaestudar', 'iaargumentos', 'iaorganizar', 'iafeedback', 'iaalternativas', 'iafontes', 'atalhopessoalcriar', 'atalhospessoais', 'atalhopessoalver', 'atalhopessoaleditar', 'atalhopessoalremover', 'promptfavoritoadd', 'promptsfavoritos', 'promptfavoritover', 'promptfavoritoeditar', 'promptfavoritoremover', 'notarapidaadd', 'notasrapidas', 'notarapidaver', 'notarapidaeditar', 'notarapidaapagar', 'arquivometaregistrar', 'arquivosmeta', 'arquivometaver', 'arquivometeditar', 'arquivometaremover', 'iajogocriativo', 'emojiunicode', 'iaaventura']],
    galera: ['🤗 Galera do grupo', ['regras', 'boasvindas', 'despedida', 'enquete', 'aniversario']],
    grupo: ['🛡️ Moderação', ['remover', 'promover', 'rebaixar', 'advertir', 'advertencias', 'zeraradvertencias', 'fechargrupo', 'abrirgrupo', 'marcar', 'antiflood', 'antipalavrao', 'palavrao', 'antilink', 'nomegrupo', 'descricaogrupo', 'linkgrupo', 'revogarlink', 'mensagenstemporarias', 'denunciar', 'denuncias', 'resolverdenuncia', 'retirardenuncia', 'grupostatus', 'grupoadmins', 'grupolimparavisos', 'grupofloodstatus', 'grupofloodlimite', 'grupopalavraadd', 'grupopalavradel', 'grupodescricao', 'gruponome', 'grupolink', 'gruporevogarlink', 'grupotemporarias', 'grupopromover', 'gruporebaixar', 'gruporemover', 'grupomencionaradmins', 'grupomodelosalvar', 'grupomodelos', 'grupomodeloaplicar', 'gruporegrasstatus', 'verificacaoabrir', 'verificacoes', 'verificacaover', 'verificacaoaprovar', 'verificacaoreprovar', 'notadminadd', 'notasadmin', 'notadminver', 'notadmineditar', 'notadminapagar', 'regraavisoadd', 'regrasaviso', 'regraavisover', 'regraavisoeditar', 'regraavisorevogar', 'escalaadd', 'escalasadmin', 'escalaver', 'escalaeditar', 'escalaremover', 'turnosgrupo', 'torneioflash']],
    midia: ['🎵 Mídia', ['play', 'playaudio', 'playvideo', 'video', 'figsom', 'sticker', 'sanimado', 'ajudamidia', 'figquadrada', 'figinteira', 'figvideoanimado', 'midiaanalise', 'midiaformato', 'midiasize', 'midiaduracao', 'midiaresolucao', 'midiaimagem', 'midiaaudio', 'midiavideo', 'midiaautor', 'midiaorigem', 'midialinkvalidar', 'midiaformatos', 'midialimite', 'midiafigstatus', 'midiafigajuda', 'midiafiginfo', 'midiafigconverter', 'figurinhainfo', 'licencalink']]
}
// Remapeamento definitivo: remove categorias de trabalho e limpa nomes sem handler real.
const CATEGORIAS_ATIVAS = new Set(['geral','personagem','combate','dungeons','exploracao','economia','trocas','clans','duelos','rankings','dados','minijogos','brincadeiras','perfil','pesquisa','ferramentas','galera','grupo','midia'])
for (const chave of Object.keys(CATEGORIAS)) {
    if (!CATEGORIAS_ATIVAS.has(chave)) { delete CATEGORIAS[chave]; continue }
    CATEGORIAS[chave][1] = CATEGORIAS[chave][1].filter(nome => !/^l(?:23|24|25|26)/.test(nome))
}

// administração: tem checagem própria de permissão e nunca é bloqueada (senão o grupo "trancava")
const SEMPRE = new Set(['grupo', 'aluguel', 'antilink', 'darmoedas', 'daritem', 'resetarrpg', 'backup', 'remover', 'promover', 'rebaixar', 'advertir', 'advertencias', 'zeraradvertencias', 'fechargrupo', 'abrirgrupo', 'marcar', 'antiflood', 'antipalavrao', 'palavrao', 'despedida', 'nomegrupo', 'descricaogrupo', 'linkgrupo', 'revogarlink', 'mensagenstemporarias'])

const PARTE_RPG = ['personagem', 'geral', 'perfil']
const PERFIS = {
    avisos: { rotulo: 'Avisos: nenhum comando (só administração)', modo: 'lista', categorias: [] },
    trocas: { rotulo: 'Trocas: loja, vendas, transferências e personagem', modo: 'lista', categorias: ['trocas', ...PARTE_RPG] },
    clans: { rotulo: 'Clans: guildas, rankings, duelos e personagem', modo: 'lista', categorias: ['clans', 'rankings', 'duelos', 'combate', ...PARTE_RPG] },
    dungeons: { rotulo: 'Dungeons: masmorras, combate e personagem', modo: 'lista', categorias: ['dungeons', 'combate', ...PARTE_RPG] },
    global: { rotulo: 'Global: tudo liberado', modo: 'livre', categorias: [] }
}
const APELIDOS = { avisos: 'avisos', aviso: 'avisos', trocar: 'trocas', troca: 'trocas', trocas: 'trocas', clan: 'clans', clans: 'clans', dungeon: 'dungeons', dungeons: 'dungeons', global: 'global', 'global rpg': 'global' }
// Extras originais de diversão também entram no mapa de permissões do grupo.
for (const comando of require('../commands/extras/etapa3-diversao')) {
    const categoria = CATEGORIAS[comando.categoria]
    if (categoria && !categoria[1].includes(comando.name)) categoria[1].push(comando.name)
}

// Comandos do lote 40 pertencem à categoria de diversão do grupo.
for (const comando of require('../commands/brincadeiras/lote40')) {
    if (!CATEGORIAS.brincadeiras[1].includes(comando.name)) CATEGORIAS.brincadeiras[1].push(comando.name)
}

const CATEGORIA_DE = new Map()
for (const [cat, [, nomes]] of Object.entries(CATEGORIAS)) for (const n of nomes) CATEGORIA_DE.set(n, cat)

const padrao = () => ({ ativo: true, modo: 'livre', avisar: true, catBloqueadas: [], catPermitidas: [], cmdBloqueados: [], cmdPermitidos: [] })
const obter = (id) => ({ ...padrao(), ...(db.data.grupos[id] || {}) })
const configurado = (id) => Boolean(db.data.grupos[id])
function editar(id, fn) {
    const c = obter(id)
    fn(c)
    db.data.grupos[id] = c
    db.salvar()
    return c
}
function restaurar(id) { delete db.data.grupos[id]; db.salvar() }

// `nome` = nome principal do comando (aliases já resolvidos)
function permitido(grupo, nome) {
    if (SEMPRE.has(nome)) return true
    const c = db.data.grupos[grupo]
    if (!c || c.ativo === false) return true
    if (c.cmdBloqueados?.includes(nome)) return false
    if (c.cmdPermitidos?.includes(nome)) return true
    const cat = CATEGORIA_DE.get(nome)
    if (c.catBloqueadas?.includes(cat)) return false
    if (c.catPermitidas?.includes(cat)) return true
    return c.modo !== 'lista'
}

// comandos que um jogo precisa para funcionar: liberar o jogo libera junto
const VINCULOS = { 21: ['pedir', 'parar'], detetive: ['pista', 'acusar'], npcs: ['falar', 'entregar'], quiz: ['resp', 'dica', 'desistir'], adivinhequem: ['chute', 'dica', 'desistir'] }

// Alvos digitados: "minijogos dungeons" (categorias) ou "#loja vender" (comandos).
// Palavra que é os dois (dados, dungeons...) vale como categoria; com "#" vale como comando.
function interpretarAlvos(palavras, resolverComando) {
    const categorias = [], comandos = [], desconhecidos = [], protegidos = []
    for (const bruto of palavras.flatMap((p) => p.split(',')).filter(Boolean)) {
        const forcado = bruto.startsWith('#')
        const t = bruto.replace(/^#/, '').toLowerCase()
        const cat = !forcado && Object.keys(CATEGORIAS).find((k) => k === normalizar(t))
        const nome = cat ? null : resolverComando(t)
        if (cat) categorias.push(cat)
        else if (nome && SEMPRE.has(nome)) protegidos.push(nome)
        else if (nome) comandos.push(nome)
        else desconhecidos.push(bruto)
    }
    return { categorias, comandos, desconhecidos, protegidos }
}

const mover = (de, para, itens) => [de.filter((x) => !itens.includes(x)), [...new Set([...para, ...itens])]]

function aplicar(id, acao, { categorias, comandos }) {
    if (acao === 'liberar') comandos = [...new Set(comandos.flatMap((n) => [n, ...(VINCULOS[n] || [])]))]
    return editar(id, (c) => {
        c.ativo = true
        if (acao === 'restringir') {
            [c.catPermitidas, c.catBloqueadas] = mover(c.catPermitidas, c.catBloqueadas, categorias)
            ;[c.cmdPermitidos, c.cmdBloqueados] = mover(c.cmdPermitidos, c.cmdBloqueados, comandos)
        } else {
            [c.catBloqueadas, c.catPermitidas] = mover(c.catBloqueadas, c.catPermitidas, categorias)
            ;[c.cmdBloqueados, c.cmdPermitidos] = mover(c.cmdBloqueados, c.cmdPermitidos, comandos)
        }
        // liberar uma categoria inteira desfaz bloqueios individuais dela (e vice-versa)
        const fora = (n) => !categorias.includes(CATEGORIA_DE.get(n)) || comandos.includes(n)
        if (acao === 'restringir') c.cmdPermitidos = c.cmdPermitidos.filter(fora)
        else c.cmdBloqueados = c.cmdBloqueados.filter(fora)
    })
}

// "restringir tudo" / "liberar tudo"
const tudo = (id, acao) => editar(id, (c) => Object.assign(c, { ativo: true, modo: acao === 'restringir' ? 'lista' : 'livre', catBloqueadas: [], catPermitidas: [], cmdBloqueados: [], cmdPermitidos: [] }))

function aplicarPerfil(id, nome) {
    const p = PERFIS[APELIDOS[normalizar(nome)]]
    if (!p) return null
    tudo(id, p.modo === 'lista' ? 'restringir' : 'liberar')
    editar(id, (c) => { c.catPermitidas = [...p.categorias] })
    return p
}

// grupos onde o bot está, comunidades juntas; a mesma ordem vale para "em N"
async function gruposDoBot(sock) {
    const todos = Object.values(await sock.groupFetchAllParticipating())
    const nomePai = (g) => todos.find((x) => x.id === g.linkedParent)?.subject || ''
    return todos.filter((g) => !g.isCommunity)
        .map((g) => ({ ...g, comunidade: nomePai(g) }))
        .sort((a, b) => a.comunidade.localeCompare(b.comunidade) || String(a.subject).localeCompare(String(b.subject)) || a.id.localeCompare(b.id))
}

module.exports = { db, CATEGORIAS, PERFIS, SEMPRE, CATEGORIA_DE, obter, configurado, editar, restaurar, permitido, interpretarAlvos, aplicar, tudo, aplicarPerfil, gruposDoBot }
