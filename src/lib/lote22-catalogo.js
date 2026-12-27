module.exports = {
  "geral": [
    [
      "avisocriar",
      "avisos",
      "create",
      "Cria aviso oficial do bot com título, mensagem e validade."
    ],
    [
      "avisoslistar",
      "avisos",
      "list",
      "Lista avisos oficiais ativos do bot."
    ],
    [
      "avisover",
      "avisos",
      "view",
      "Consulta o conteúdo, autor e validade de um aviso oficial."
    ],
    [
      "avisoeditar",
      "avisos",
      "edit",
      "Edita título ou mensagem de um aviso oficial existente."
    ],
    [
      "avisocancelar",
      "avisos",
      "close",
      "Cancela um aviso oficial e registra o motivo."
    ],
    [
      "manutencaocriar",
      "janelas_manutencao",
      "create",
      "Agenda janela de manutenção com início e duração previstos."
    ],
    [
      "manutencaolistar",
      "janelas_manutencao",
      "list",
      "Lista janelas de manutenção futuras e em andamento."
    ],
    [
      "manutencaover",
      "janelas_manutencao",
      "view",
      "Consulta detalhes e estado de uma janela de manutenção."
    ],
    [
      "manutencaoeditar",
      "janelas_manutencao",
      "edit",
      "Atualiza horário, duração ou instruções de uma manutenção."
    ],
    [
      "manutencaoencerrar",
      "janelas_manutencao",
      "close",
      "Encerra uma janela de manutenção e registra a conclusão."
    ],
    [
      "bloqueiobotadd",
      "bloqueios_bot",
      "create",
      "Registra usuário bloqueado no controle de acesso do bot."
    ],
    [
      "bloqueiosbot",
      "bloqueios_bot",
      "list",
      "Lista bloqueios administrativos ativos do bot."
    ],
    [
      "bloqueiobotver",
      "bloqueios_bot",
      "view",
      "Consulta motivo, responsável e data de um bloqueio do bot."
    ],
    [
      "bloqueiobotmotivo",
      "bloqueios_bot",
      "edit",
      "Atualiza o motivo documentado de um bloqueio do bot."
    ],
    [
      "bloqueiobotremover",
      "bloqueios_bot",
      "close",
      "Remove bloqueio administrativo e grava a revogação."
    ],
    [
      "cotaadd",
      "cotas_uso",
      "create",
      "Define cota de uso por usuário ou grupo para um recurso do bot."
    ],
    [
      "cotas",
      "cotas_uso",
      "list",
      "Lista cotas de uso configuradas para os recursos do bot."
    ],
    [
      "cotaver",
      "cotas_uso",
      "view",
      "Consulta limite, consumo e saldo de uma cota de uso."
    ],
    [
      "cotaeditar",
      "cotas_uso",
      "edit",
      "Ajusta limite ou período de renovação de uma cota do bot."
    ],
    [
      "cotaremover",
      "cotas_uso",
      "close",
      "Remove uma cota de uso específica e registra a alteração."
    ]
  ],
  "grupo": [
    [
      "verificacaoabrir",
      "verificacoes_membros",
      "create",
      "Abre verificação de entrada para um participante do grupo."
    ],
    [
      "verificacoes",
      "verificacoes_membros",
      "list",
      "Lista verificações pendentes e concluídas neste grupo."
    ],
    [
      "verificacaover",
      "verificacoes_membros",
      "view",
      "Consulta respostas e estado de uma verificação de membro."
    ],
    [
      "verificacaoaprovar",
      "verificacoes_membros",
      "approve",
      "Aprova verificação de membro após conferência administrativa."
    ],
    [
      "verificacaoreprovar",
      "verificacoes_membros",
      "reject",
      "Reprova verificação de membro e registra a justificativa."
    ],
    [
      "notadminadd",
      "notas_administracao",
      "create",
      "Registra nota interna sobre uma decisão da administração do grupo."
    ],
    [
      "notasadmin",
      "notas_administracao",
      "list",
      "Lista notas internas da equipe administrativa do grupo."
    ],
    [
      "notadminver",
      "notas_administracao",
      "view",
      "Consulta uma nota administrativa e seu histórico."
    ],
    [
      "notadmineditar",
      "notas_administracao",
      "edit",
      "Corrige conteúdo de uma nota administrativa existente."
    ],
    [
      "notadminapagar",
      "notas_administracao",
      "close",
      "Arquiva uma nota administrativa sem apagar o histórico."
    ],
    [
      "regraavisoadd",
      "politicas_advertencia",
      "create",
      "Cria regra de advertência com infração e consequência documentadas."
    ],
    [
      "regrasaviso",
      "politicas_advertencia",
      "list",
      "Lista regras de advertência vigentes do grupo."
    ],
    [
      "regraavisover",
      "politicas_advertencia",
      "view",
      "Consulta critérios e consequência de uma regra de advertência."
    ],
    [
      "regraavisoeditar",
      "politicas_advertencia",
      "edit",
      "Edita critérios de uma regra de advertência do grupo."
    ],
    [
      "regraavisorevogar",
      "politicas_advertencia",
      "close",
      "Revoga regra de advertência e registra o motivo."
    ],
    [
      "escalaadd",
      "escalas_admin",
      "create",
      "Cria escala de plantão com administrador e período de cobertura."
    ],
    [
      "escalasadmin",
      "escalas_admin",
      "list",
      "Lista escalas e plantões administrativos do grupo."
    ],
    [
      "escalaver",
      "escalas_admin",
      "view",
      "Consulta responsável e período de uma escala administrativa."
    ],
    [
      "escalaeditar",
      "escalas_admin",
      "edit",
      "Altera responsável ou horário de uma escala administrativa."
    ],
    [
      "escalaremover",
      "escalas_admin",
      "close",
      "Encerra escala administrativa e libera o plantão."
    ]
  ],
  "perfil": [
    [
      "amizadesolicitar",
      "amizades",
      "create",
      "Envia solicitação de amizade para um usuário identificado."
    ],
    [
      "amizadespendentes",
      "amizades",
      "list",
      "Lista solicitações de amizade recebidas e enviadas."
    ],
    [
      "amizadever",
      "amizades",
      "view",
      "Consulta estado e data de uma solicitação de amizade."
    ],
    [
      "amizadeaceitar",
      "amizades",
      "approve",
      "Aceita solicitação de amizade pendente pelo identificador."
    ],
    [
      "amizaderecusar",
      "amizades",
      "reject",
      "Recusa solicitação de amizade pendente pelo identificador."
    ],
    [
      "metapessoalcriar",
      "metas_pessoais",
      "create",
      "Cria meta pessoal com prazo e critério mensurável."
    ],
    [
      "metaspessoais",
      "metas_pessoais",
      "list",
      "Lista metas pessoais ativas e concluídas."
    ],
    [
      "metapessoalver",
      "metas_pessoais",
      "view",
      "Consulta progresso, prazo e critério de uma meta pessoal."
    ],
    [
      "metapessoalatualizar",
      "metas_pessoais",
      "edit",
      "Atualiza progresso e prazo de uma meta pessoal."
    ],
    [
      "metapessoalconcluir",
      "metas_pessoais",
      "finish",
      "Conclui meta pessoal e registra o resultado alcançado."
    ],
    [
      "selocriar",
      "selos_pessoais",
      "create",
      "Registra selo pessoal com nome, critério e evidência textual."
    ],
    [
      "selos",
      "selos_pessoais",
      "list",
      "Lista selos pessoais conquistados ou em avaliação."
    ],
    [
      "selover",
      "selos_pessoais",
      "view",
      "Consulta critério e evidência de um selo pessoal."
    ],
    [
      "seloeditar",
      "selos_pessoais",
      "edit",
      "Edita descrição ou evidência de um selo pessoal."
    ],
    [
      "seloremover",
      "selos_pessoais",
      "close",
      "Retira selo pessoal e registra a justificativa."
    ],
    [
      "diariopessoaladd",
      "diario_pessoal",
      "create",
      "Cria entrada privada no diário pessoal do usuário."
    ],
    [
      "diariopessoal",
      "diario_pessoal",
      "list",
      "Lista entradas do diário pessoal sem expor dados de outros usuários."
    ],
    [
      "diariopessoalver",
      "diario_pessoal",
      "view",
      "Lê entrada do diário pessoal pertencente ao próprio usuário."
    ],
    [
      "diariopessoaleditar",
      "diario_pessoal",
      "edit",
      "Edita entrada do diário pessoal do próprio usuário."
    ],
    [
      "diariopessoalapagar",
      "diario_pessoal",
      "close",
      "Arquiva entrada do diário pessoal do próprio usuário."
    ]
  ],
  "rpg": [
    [
      "receitacriar",
      "receitas_craft",
      "create",
      "Cadastra receita de crafting com materiais e quantidade produzida."
    ],
    [
      "receitasoficina",
      "receitas_craft",
      "list",
      "Lista receitas de crafting disponíveis para consulta."
    ],
    [
      "receitacraftver",
      "receitas_craft",
      "view",
      "Consulta materiais, nível exigido e resultado de uma receita."
    ],
    [
      "receitaeditar",
      "receitas_craft",
      "edit",
      "Atualiza materiais ou rendimento de uma receita de crafting."
    ],
    [
      "receitaarquivar",
      "receitas_craft",
      "close",
      "Arquiva receita de crafting que não deve mais ser utilizada."
    ],
    [
      "ordemcraftcriar",
      "ordens_craft",
      "create",
      "Abre ordem de fabricação com item, quantidade e solicitante."
    ],
    [
      "ordenscraft",
      "ordens_craft",
      "list",
      "Lista ordens de fabricação abertas e em execução."
    ],
    [
      "ordemcraftver",
      "ordens_craft",
      "view",
      "Consulta materiais, etapa e responsável de uma ordem de fabricação."
    ],
    [
      "ordemcraftetapa",
      "ordens_craft",
      "step",
      "Avança etapa de produção e registra observação da ordem."
    ],
    [
      "ordemcraftconcluir",
      "ordens_craft",
      "finish",
      "Conclui ordem de fabricação após validar a entrega registrada."
    ],
    [
      "guildamissaocriar",
      "missoes_guilda",
      "create",
      "Cria missão de guilda com objetivo, prazo e recompensa virtual."
    ],
    [
      "guildamissoes",
      "missoes_guilda",
      "list",
      "Lista missões de guilda disponíveis e em andamento."
    ],
    [
      "guildamissaover",
      "missoes_guilda",
      "view",
      "Consulta objetivo, participantes e progresso de missão de guilda."
    ],
    [
      "guildamissaoeditar",
      "missoes_guilda",
      "edit",
      "Atualiza objetivo ou prazo de missão de guilda."
    ],
    [
      "guildamissaoconcluir",
      "missoes_guilda",
      "finish",
      "Registra conclusão de missão de guilda e entrega recompensa virtual configurada."
    ],
    [
      "pettreinar",
      "treinos_pet",
      "create",
      "Registra sessão de treino de pet com habilidade e duração."
    ],
    [
      "pettreinos",
      "treinos_pet",
      "list",
      "Lista sessões de treino de pet do jogador."
    ],
    [
      "pettreinaver",
      "treinos_pet",
      "view",
      "Consulta habilidade, duração e resultado de treino de pet."
    ],
    [
      "pettreinoeditar",
      "treinos_pet",
      "edit",
      "Ajusta habilidade ou observação de uma sessão de treino de pet."
    ],
    [
      "pettreinoconcluir",
      "treinos_pet",
      "finish",
      "Conclui treino de pet e registra experiência de companheiro."
    ]
  ],
  "trocas": [
    [
      "leilaocriar",
      "leiloes_itens",
      "create",
      "Publica leilão de item com lance inicial e prazo definido."
    ],
    [
      "leiloesativos",
      "leiloes_itens",
      "list",
      "Lista leilões de itens ainda abertos no mercado virtual."
    ],
    [
      "leilaover",
      "leiloes_itens",
      "view",
      "Consulta lance atual, vendedor e prazo de um leilão."
    ],
    [
      "leilaolance",
      "leiloes_itens",
      "bid",
      "Registra lance virtual superior no leilão e reserva moedas do participante."
    ],
    [
      "leilaofinalizar",
      "leiloes_itens",
      "finish",
      "Finaliza leilão e registra vencedor e valor do lance."
    ],
    [
      "desejoadd",
      "listas_desejos",
      "create",
      "Adiciona item desejado à lista pessoal de procura."
    ],
    [
      "desejos",
      "listas_desejos",
      "list",
      "Lista itens desejados e respectivos usuários interessados."
    ],
    [
      "desejover",
      "listas_desejos",
      "view",
      "Consulta detalhes de um item na lista de desejos."
    ],
    [
      "desejoeditar",
      "listas_desejos",
      "edit",
      "Atualiza quantidade ou prioridade de um item desejado."
    ],
    [
      "desejoremover",
      "listas_desejos",
      "close",
      "Remove item da lista pessoal de desejos."
    ],
    [
      "propostatrocacriar",
      "propostas_troca",
      "create",
      "Cria proposta de troca com itens oferecidos e solicitados."
    ],
    [
      "propostastroca",
      "propostas_troca",
      "list",
      "Lista propostas de troca pendentes do mercado virtual."
    ],
    [
      "propostatrocaver",
      "propostas_troca",
      "view",
      "Consulta itens, partes e estado de uma proposta de troca."
    ],
    [
      "propostatrocaaceitar",
      "propostas_troca",
      "approve",
      "Aceita proposta de troca após validar os dois inventários."
    ],
    [
      "propostatrocacancelar",
      "propostas_troca",
      "close",
      "Cancela proposta de troca e libera os itens reservados."
    ],
    [
      "colecaoadd",
      "colecoes_itens",
      "create",
      "Registra coleção temática e os itens que faltam completar."
    ],
    [
      "colecoes",
      "colecoes_itens",
      "list",
      "Lista coleções pessoais e progresso de conclusão."
    ],
    [
      "colecaover",
      "colecoes_itens",
      "view",
      "Consulta itens reunidos e faltantes em uma coleção."
    ],
    [
      "colecaoeditar",
      "colecoes_itens",
      "edit",
      "Atualiza lista de itens de uma coleção temática."
    ],
    [
      "colecaoarquivar",
      "colecoes_itens",
      "close",
      "Arquiva coleção concluída ou abandonada sem apagar o histórico."
    ]
  ],
  "minijogos": [
    [
      "desafiosemanalcriar",
      "desafios_semanais",
      "create",
      "Cria desafio semanal com meta de partidas e recompensa em moedas virtuais."
    ],
    [
      "desafiossemanais",
      "desafios_semanais",
      "list",
      "Lista desafios semanais ativos e seus objetivos."
    ],
    [
      "desafiosemanalver",
      "desafios_semanais",
      "view",
      "Consulta progresso individual em um desafio semanal."
    ],
    [
      "desafiosemanalentrar",
      "desafios_semanais",
      "join",
      "Inscreve jogador em desafio semanal e registra participação."
    ],
    [
      "desafiosemanalencerrar",
      "desafios_semanais",
      "finish",
      "Encerra desafio semanal e consolida participantes registrados."
    ],
    [
      "chefemundialinvocar",
      "chefes_mundiais",
      "create",
      "Abre evento de chefe mundial com vida, nível e janela de participação."
    ],
    [
      "chefesmundiais",
      "chefes_mundiais",
      "list",
      "Lista eventos de chefes mundiais abertos e encerrados."
    ],
    [
      "chefemundialver",
      "chefes_mundiais",
      "view",
      "Consulta vida, dano acumulado e participantes de chefe mundial."
    ],
    [
      "chefemundialparticipar",
      "chefes_mundiais",
      "join",
      "Registra jogador no evento de chefe mundial antes do combate."
    ],
    [
      "chefemundialencerrar",
      "chefes_mundiais",
      "finish",
      "Encerra evento de chefe mundial e registra o resultado coletivo."
    ],
    [
      "temporadacriar",
      "temporadas_jogos",
      "create",
      "Cria temporada competitiva com período e pontuação inicial."
    ],
    [
      "temporadasjogos",
      "temporadas_jogos",
      "list",
      "Lista temporadas competitivas de minijogos."
    ],
    [
      "temporadaver",
      "temporadas_jogos",
      "view",
      "Consulta classificação e duração de uma temporada de jogos."
    ],
    [
      "temporadaentrar",
      "temporadas_jogos",
      "join",
      "Inscreve jogador em temporada competitiva de minijogos."
    ],
    [
      "temporadafinalizar",
      "temporadas_jogos",
      "finish",
      "Finaliza temporada e congela a classificação registrada."
    ],
    [
      "copacriar",
      "copas_minijogos",
      "create",
      "Cria copa de minijogos com formato e número máximo de participantes."
    ],
    [
      "copasminijogos",
      "copas_minijogos",
      "list",
      "Lista copas de minijogos abertas para inscrição."
    ],
    [
      "copaver",
      "copas_minijogos",
      "view",
      "Consulta chave, participantes e rodada de uma copa."
    ],
    [
      "copainscrever",
      "copas_minijogos",
      "join",
      "Inscreve jogador em copa de minijogos com vaga disponível."
    ],
    [
      "copaencerrar",
      "copas_minijogos",
      "finish",
      "Encerra copa de minijogos e registra classificação final."
    ]
  ],
  "brincadeiras": [
    [
      "equipediversaocriar",
      "equipes_diversao",
      "create",
      "Cria equipe para brincadeiras com nome, tema e limite de integrantes."
    ],
    [
      "equipesdiversao",
      "equipes_diversao",
      "list",
      "Lista equipes de brincadeiras cadastradas neste grupo."
    ],
    [
      "equipediversaover",
      "equipes_diversao",
      "view",
      "Consulta integrantes e tema de uma equipe de brincadeiras."
    ],
    [
      "equipediversaoentrar",
      "equipes_diversao",
      "join",
      "Adiciona participante a equipe de brincadeiras com vaga disponível."
    ],
    [
      "equipediversaoencerrar",
      "equipes_diversao",
      "finish",
      "Encerra equipe de brincadeiras e registra seu resultado."
    ],
    [
      "cacatesourocriar",
      "cacacas_tesouro",
      "create",
      "Cria caça ao tesouro com pistas numeradas e solução reservada."
    ],
    [
      "cacastouros",
      "cacacas_tesouro",
      "list",
      "Lista caças ao tesouro ativas neste grupo."
    ],
    [
      "cacatesourover",
      "cacacas_tesouro",
      "view",
      "Consulta pista liberada e estado de uma caça ao tesouro."
    ],
    [
      "cacatesouroetapa",
      "cacacas_tesouro",
      "step",
      "Libera próxima pista e registra avanço da caça ao tesouro."
    ],
    [
      "cacatesourofinalizar",
      "cacacas_tesouro",
      "finish",
      "Finaliza caça ao tesouro e registra participante vencedor."
    ],
    [
      "salatriviacriar",
      "salas_trivia",
      "create",
      "Abre sala de trivia com tema, quantidade de perguntas e anfitrião."
    ],
    [
      "salastrivia",
      "salas_trivia",
      "list",
      "Lista salas de trivia abertas para participação."
    ],
    [
      "salatriviaver",
      "salas_trivia",
      "view",
      "Consulta tema, participantes e estado de uma sala de trivia."
    ],
    [
      "salatriviaparticipar",
      "salas_trivia",
      "join",
      "Registra participante em sala de trivia com vagas disponíveis."
    ],
    [
      "salatriviaencerrar",
      "salas_trivia",
      "finish",
      "Encerra sala de trivia e consolida pontuação dos participantes."
    ],
    [
      "concursocriar",
      "concursos_midia",
      "create",
      "Cria concurso de mídia com tema, regras e período de inscrição."
    ],
    [
      "concursos",
      "concursos_midia",
      "list",
      "Lista concursos de mídia abertos e seus prazos."
    ],
    [
      "concursover",
      "concursos_midia",
      "view",
      "Consulta regras e inscrições de um concurso de mídia."
    ],
    [
      "concursoparticipar",
      "concursos_midia",
      "join",
      "Inscreve participante em concurso de mídia com referência enviada."
    ],
    [
      "concursoencerrar",
      "concursos_midia",
      "finish",
      "Encerra concurso de mídia e registra resultado informado pelo organizador."
    ]
  ],
  "utilidades": [
    [
      "atalhopessoalcriar",
      "atalhos_pessoais",
      "create",
      "Cria atalho pessoal que expande um texto curto salvo pelo usuário."
    ],
    [
      "atalhospessoais",
      "atalhos_pessoais",
      "list",
      "Lista atalhos pessoais disponíveis apenas ao próprio usuário."
    ],
    [
      "atalhopessoalver",
      "atalhos_pessoais",
      "view",
      "Consulta expansão e conteúdo de um atalho pessoal."
    ],
    [
      "atalhopessoaleditar",
      "atalhos_pessoais",
      "edit",
      "Edita texto de expansão de um atalho pessoal existente."
    ],
    [
      "atalhopessoalremover",
      "atalhos_pessoais",
      "close",
      "Remove atalho pessoal sem afetar atalhos de outros usuários."
    ],
    [
      "promptfavoritoadd",
      "prompts_favoritos",
      "create",
      "Salva prompt favorito para reutilizar em tarefas de IA."
    ],
    [
      "promptsfavoritos",
      "prompts_favoritos",
      "list",
      "Lista prompts favoritos privados do próprio usuário."
    ],
    [
      "promptfavoritover",
      "prompts_favoritos",
      "view",
      "Consulta texto e finalidade de um prompt favorito."
    ],
    [
      "promptfavoritoeditar",
      "prompts_favoritos",
      "edit",
      "Edita instrução de um prompt favorito salvo."
    ],
    [
      "promptfavoritoremover",
      "prompts_favoritos",
      "close",
      "Remove prompt favorito da biblioteca pessoal."
    ],
    [
      "notarapidaadd",
      "notas_rapidas",
      "create",
      "Salva nota rápida privada com título e conteúdo textual."
    ],
    [
      "notasrapidas",
      "notas_rapidas",
      "list",
      "Lista notas rápidas pertencentes ao próprio usuário."
    ],
    [
      "notarapidaver",
      "notas_rapidas",
      "view",
      "Consulta conteúdo de uma nota rápida privada."
    ],
    [
      "notarapidaeditar",
      "notas_rapidas",
      "edit",
      "Atualiza título ou texto de uma nota rápida privada."
    ],
    [
      "notarapidaapagar",
      "notas_rapidas",
      "close",
      "Arquiva nota rápida sem expor o conteúdo a terceiros."
    ],
    [
      "arquivometaregistrar",
      "metadados_arquivos",
      "create",
      "Registra metadados de arquivo compartilhado sem baixar conteúdo externo."
    ],
    [
      "arquivosmeta",
      "metadados_arquivos",
      "list",
      "Lista referências e metadados de arquivos registrados pelo usuário."
    ],
    [
      "arquivometaver",
      "metadados_arquivos",
      "view",
      "Consulta nome, tipo, origem e licença declarada de arquivo."
    ],
    [
      "arquivometeditar",
      "metadados_arquivos",
      "edit",
      "Corrige metadados e declaração de autorização de um arquivo."
    ],
    [
      "arquivometaremover",
      "metadados_arquivos",
      "close",
      "Remove registro de metadados de arquivo do acervo pessoal."
    ]
  ],
  "atendimento": [
    [
      "chamadoabrir",
      "chamados_suporte",
      "create",
      "Abre chamado de suporte com assunto, descrição e prioridade inicial."
    ],
    [
      "chamados",
      "chamados_suporte",
      "list",
      "Lista chamados de suporte por estado e prioridade."
    ],
    [
      "chamadover",
      "chamados_suporte",
      "view",
      "Consulta solicitante, responsável, prazo e histórico de um chamado."
    ],
    [
      "chamadoatribuir",
      "chamados_suporte",
      "assign",
      "Atribui chamado de suporte a um atendente identificado."
    ],
    [
      "chamadoencerrar",
      "chamados_suporte",
      "close",
      "Encerra chamado de suporte com resumo da solução aplicada."
    ],
    [
      "respostapadraocriar",
      "respostas_padrao",
      "create",
      "Cadastra resposta padrão para uma dúvida recorrente de atendimento."
    ],
    [
      "respostasprontas",
      "respostas_padrao",
      "list",
      "Lista respostas padrão disponíveis para a equipe de atendimento."
    ],
    [
      "respostapadraover",
      "respostas_padrao",
      "view",
      "Consulta texto e contexto de uma resposta padrão."
    ],
    [
      "respostapadraoeditar",
      "respostas_padrao",
      "edit",
      "Edita conteúdo de uma resposta padrão de atendimento."
    ],
    [
      "respostapadraoarquivar",
      "respostas_padrao",
      "close",
      "Arquiva resposta padrão que deixou de ser válida."
    ],
    [
      "slacriar",
      "politicas_sla",
      "create",
      "Define política de SLA com prazo de primeira resposta e resolução."
    ],
    [
      "slas",
      "politicas_sla",
      "list",
      "Lista políticas de SLA aplicadas à fila de atendimento."
    ],
    [
      "slaver",
      "politicas_sla",
      "view",
      "Consulta prazos e prioridade de uma política de SLA."
    ],
    [
      "slaeditar",
      "politicas_sla",
      "edit",
      "Ajusta prazo ou prioridade de uma política de SLA."
    ],
    [
      "slaencerrar",
      "politicas_sla",
      "close",
      "Desativa política de SLA e registra justificativa."
    ],
    [
      "escalacaoabrir",
      "escalacoes_suporte",
      "create",
      "Abre escalação de suporte com motivo e equipe de destino."
    ],
    [
      "escalacoes",
      "escalacoes_suporte",
      "list",
      "Lista escalações de suporte pendentes e resolvidas."
    ],
    [
      "escalacaover",
      "escalacoes_suporte",
      "view",
      "Consulta motivo, nível e histórico de uma escalação."
    ],
    [
      "escalacaoassumir",
      "escalacoes_suporte",
      "assign",
      "Assume responsabilidade por escalação de suporte."
    ],
    [
      "escalacaoresolver",
      "escalacoes_suporte",
      "finish",
      "Resolve escalação de suporte e registra a providência tomada."
    ]
  ],
  "comercio": [
    [
      "produtoestoquecriar",
      "catalogo_produtos",
      "create",
      "Cadastra produto de catálogo com preço, descrição e estoque inicial."
    ],
    [
      "catalogoprodutos",
      "catalogo_produtos",
      "list",
      "Lista produtos ativos do catálogo comercial do grupo."
    ],
    [
      "produtoestoquever",
      "catalogo_produtos",
      "view",
      "Consulta preço, estoque e detalhes de um produto cadastrado."
    ],
    [
      "produtoestoqueeditar",
      "catalogo_produtos",
      "edit",
      "Atualiza descrição, preço ou estoque de um produto."
    ],
    [
      "produtodesativar",
      "catalogo_produtos",
      "close",
      "Desativa produto do catálogo sem apagar o histórico comercial."
    ],
    [
      "carrinhoadd",
      "carrinhos_compra",
      "create",
      "Abre carrinho de compra com item e quantidade solicitada."
    ],
    [
      "carrinhomostrar",
      "carrinhos_compra",
      "list",
      "Mostra carrinho ativo do próprio cliente e seu subtotal."
    ],
    [
      "carrinhoitemver",
      "carrinhos_compra",
      "view",
      "Consulta item, quantidade e preço registrado no carrinho."
    ],
    [
      "carrinhoalterar",
      "carrinhos_compra",
      "edit",
      "Altera quantidade de item no carrinho antes do pedido."
    ],
    [
      "carrinholimpar",
      "carrinhos_compra",
      "close",
      "Esvazia carrinho ativo sem gerar pedido ou cobrança."
    ],
    [
      "pedidoabrir",
      "pedidoscomerciais_comerciais",
      "create",
      "Converte carrinho validado em pedido comercial pendente."
    ],
    [
      "pedidoscomerciais",
      "pedidoscomerciais_comerciais",
      "list",
      "Lista pedidoscomerciais comerciais por estado e data de criação."
    ],
    [
      "pedidocomercialver",
      "pedidoscomerciais_comerciais",
      "view",
      "Consulta itens, total e estado de um pedido comercial."
    ],
    [
      "pedidoatualizar",
      "pedidoscomerciais_comerciais",
      "edit",
      "Atualiza estado e observação de um pedido comercial."
    ],
    [
      "pedidoentregar",
      "pedidoscomerciais_comerciais",
      "finish",
      "Marca pedido comercial como entregue e registra confirmação."
    ],
    [
      "cupomlojacriar",
      "cupons_comerciais",
      "create",
      "Cria cupom de desconto com código, validade e percentual limitado."
    ],
    [
      "cuponsloja",
      "cupons_comerciais",
      "list",
      "Lista cupons comerciais ativos e respectivos vencimentos."
    ],
    [
      "cupomlojaver",
      "cupons_comerciais",
      "view",
      "Consulta validade, limite e uso de um cupom comercial."
    ],
    [
      "cupomlojaeditar",
      "cupons_comerciais",
      "edit",
      "Edita validade ou limite de uso de cupom comercial."
    ],
    [
      "cupomlojarevogar",
      "cupons_comerciais",
      "close",
      "Revoga cupom comercial e impede novos resgates."
    ]
  ]
}
