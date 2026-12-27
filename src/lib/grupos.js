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
    geral: ['🏠 Menus e ajuda', ['menu', 'rpg', 'menudados', 'menuperfil', 'menurank', 'ajuda', 'comandos', 'atalhos', 'ping', 'testebotao', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', 'menudiversao', 'menuadm']],
    personagem: ['🧙 Personagem', ['criar', 'ficha', 'classes', 'classe', 'racas', 'raca', 'habilidades', 'atributos', 'distribuir', 'descansar', 'personagem', 'perfil', 'inventario', 'equipamentos', 'equipar', 'desequipar', 'usar', 'pocoes', 'pets', 'pet', 'alimentar', 'guardarpet']],
    combate: ['⚔️ Combate', ['cacar', 'chefe', 'combate', 'atacar', 'habilidade', 'fugir']],
    dungeons: ['🏰 Dungeons', ['masmorra']],
    exploracao: ['🗺️ Exploração', ['areas', 'explorar', 'missoes', 'evento', 'campanha', 'evento-semanal', 'npcs', 'falar', 'entregar']],
    economia: ['💰 Economia', ['trabalhar', 'diario', 'profissoes', 'receitas', 'fabricar', 'aprimorar']],
    trocas: ['🤝 Trocas e loja', ['loja', 'item', 'comprar', 'vender', 'transferir', 'comparar', 'enviaritem', 'itenspendentes', 'aceitaritem', 'recusaritem', 'cancelaritem']],
    projetos: ['🗂️ Projetos e Kanban', ['projetocriar', 'projetos', 'projetoinfo', 'projetorenomear', 'projetoarquivar', 'projetoreabrir', 'projetodeletar', 'projetomembros', 'projetoconvidar', 'projetoremovermembro', 'projetoexportar', 'projetobuscar', 'tarefacriar', 'tarefas', 'tarefaver', 'tarefarenomear', 'tarefadescricao', 'tarefaatribuir', 'tarefadesatribuir', 'tarefaconcluir', 'tarefareabrir', 'tarefamover', 'tarefaprioridade', 'tarefaprazo', 'tarefaremover', 'tarefacomentar', 'tarefacomentarios', 'tarefahistorico', 'tarefadepender', 'tarefadependencias', 'tarefabloquear', 'tarefadesbloquear', 'tarefamarcador', 'tarefadesmarcador', 'tarefaestimativa', 'tarefaprogresso', 'tarefaobservador', 'tarefaobservadores', 'tarefasatrasadas', 'tarefasminhas', 'tarefasconcluidas', 'tarefaspendentes', 'sprintcriar', 'sprints', 'sprintiniciar', 'sprintencerrar', 'sprintadicionar', 'sprintremover', 'sprintrelatorio', 'sprintcancelar']],
    votacoes: ['🗳️ Votações e assembleias', ['votacaocriar', 'votacoes', 'votacaover', 'votacaoabrir', 'votacaoencerrar', 'votacaocancelar', 'votacaoreabrir', 'votacaoeditar', 'votacaoopcao', 'votacaoexcluir', 'votacaoreordenar', 'votacaomodo', 'votacaoanonima', 'votacaoprazo', 'votacaoprorrogar', 'votacaoquorum', 'votacaolimite', 'votacaovotar', 'votacaoalterar', 'votacaoretirar', 'votacaomeuvoto', 'votacaocontagem', 'votacaoresultado', 'votacaoapuracao', 'votacaoexportar', 'votacaoparticipacao', 'votacaoelegiveis', 'votacaoaddmembro', 'votacaoremovermembro', 'votacaobloquear', 'votacaodesbloquear', 'votacaocandidato', 'votacaocandidatos', 'votacaoretirarcandidato', 'votacaodebate', 'votacaocomentar', 'votacaocomentarios', 'votacaocontestar', 'votacaoresolver', 'votacaoauditoria', 'votacaohistorico', 'votacaoagendar', 'votacaoagenda', 'votacaocancelaragendamento', 'votacaoduplicar', 'votacaoarquivar', 'votacaoarquivadas', 'votacaomodelo', 'votacaomodelos', 'votacaousarmodelo']],
    suporteti: ['🖥️ Suporte de TI', ['itativoadd', 'itativos', 'itativover', 'itativoeditar', 'itativoatribuir', 'itativodesatribuir', 'itativobaixar', 'itativomanutencao', 'itmanutencoes', 'itmanutencaofechar', 'itativoemprestar', 'itivodevolver', 'incidenteadd', 'incidentes', 'incidentever', 'incidenteprioridade', 'incidenteatribuir', 'incidentecomentar', 'incidentecomentarios', 'incidenteresolver', 'incidenteencerrar', 'incidentereabrir', 'incidenteescalar', 'incidentesla', 'mudancaadd', 'mudancas', 'mudancaver', 'mudancaaprovar', 'mudancarecusar', 'mudancaexecutar', 'mudancareverter', 'acessoadd', 'acessos', 'acessover', 'acessoaprovar', 'acessoconceder', 'acessorevogar', 'acessovencer', 'backupadd', 'backups', 'backupver', 'backupvalidar', 'backuprestaurar', 'vulnerabilidadeadd', 'vulnerabilidades', 'vulnerabilidadever', 'vulnerabilidadetratar', 'vulnerabilidadefechar', 'itrelatorio', 'itexportar']],
    rh: ['🧑‍💼 Recursos Humanos', ['colaboradoradd', 'colaboradores', 'colaboradorver', 'colaboradoreditar', 'colaboradorinativar', 'colaboradorreativar', 'colaboradorpromover', 'colaboradortransferir', 'colaboradorhistorico', 'vagaadd', 'vagas', 'vagaver', 'vagapausar', 'vagaencerrar', 'candidaturaregistrar', 'candidaturas', 'candidataver', 'candidaturamover', 'candidaturareprovar', 'candidatoaprovar', 'entrevistaagendar', 'entrevistas', 'entrevistaavaliar', 'propostaemitir', 'propostaaceitar', 'propostarecusar', 'onboardingcriar', 'onboardings', 'onboardingetapa', 'onboardingconcluir', 'feriasolicitar', 'ferias', 'feriasaprovar', 'feriasrecusar', 'ausencias', 'treinamentoadd', 'treinamentos', 'treinamentoinscrever', 'treinamentoconcluir', 'avaliacaoabrir', 'avaliacoes', 'avaliacaonota', 'avaliacaofechar', 'metaadd', 'metas', 'metaatualizar', 'metaconcluir', 'ausenciaregistrar', 'rhrelatorio', 'rhexportar']],
    educacao: ['🎓 Educação', ['cursoadd', 'cursos', 'cursover', 'cursoeditar', 'cursoarquivar', 'turmaadd', 'turmas', 'turmaver', 'turmaabrir', 'turmaencerrar', 'matricular', 'matriculas', 'desmatricular', 'alunover', 'aulaadd', 'aulas', 'aulapublicar', 'aulaconcluir', 'materialadd', 'materiais', 'materialver', 'materialvincular', 'educacaotarefaadd', 'educacaotarefas', 'educacaotarefaver', 'educacaotarefapublicar', 'educacaotarefaentregar', 'entregas', 'entregaavaliar', 'entregaeditarprazo', 'provaadd', 'provas', 'provaver', 'provaabrir', 'provaencerrar', 'questaoadd', 'questoes', 'notaadd', 'notas', 'frequencia', 'frequenciaregistrar', 'frequenciarelatorio', 'certificadoemitir', 'certificados', 'certificadovalidar', 'bibliotecaadd', 'biblioteca', 'reserva', 'reservacancelar', 'educacaorelatorio']],
    producao: ['🏭 Produção', ['ordemproducaoadd', 'ordensproducao', 'ordemproducaover', 'ordemproducaoeditar', 'ordemproducaoatribuir', 'ordemproducaoiniciar', 'ordemproducaoencerrar', 'ordemproducaopausar', 'ordemproducaoreabrir', 'ordemproducaoprioridade', 'ordemproducaoprazo', 'ordemproducaohistorico', 'ordemproducaoetapa', 'ordensproducaoatrasadas', 'produtoacabadoadd', 'produtosacabados', 'produtoacabadover', 'produtoacabadoaprovar', 'produtoacabadoquarentena', 'fichatecnicaadd', 'fichastecnicas', 'fichatecnicaver', 'fichatecnicaeditar', 'fichatecnicavincular', 'centrotrabalhoadd', 'centrostrabalho', 'centrotrabalhover', 'centrotrabalhoativar', 'centrotrabalhopausar', 'maquinaadd', 'maquinas', 'maquinaver', 'maquinamanutencao', 'maquinamanutencoes', 'maquinamanutencaofechar', 'inspecaoadd', 'inspecoes', 'inspecaover', 'inspecaoaprovar', 'inspecaoreprovar', 'refugoadd', 'refugos', 'refugover', 'refugojustificar', 'refugoencerrar', 'apontamentoadd', 'apontamentos', 'apontamentover', 'producaoindicadores', 'producaoexportar']],
    juridico: ['⚖️ Jurídico', ['casojuridicoadd', 'casosjuridicos', 'casojuridicover', 'casojuridicoeditar', 'casojuridicoatribuir', 'casojuridicoprioridade', 'casojuridicoprazo', 'casojuridicohistorico', 'casojuridicocomentar', 'casojuridicoencerrar', 'casojuridicoreabrir', 'contratoadd', 'contratos', 'contratover', 'contratoeditar', 'contratoaprovar', 'contratorecusar', 'contratoarquivar', 'contratorenovar', 'contratovincular', 'prazojuridicoadd', 'prazosjuridicos', 'prazojuridicover', 'prazojuridicoalterar', 'prazojuridicoconcluir', 'audienciaadd', 'audiencias', 'audienciaver', 'audienciaagendar', 'audienciarealizar', 'evidenciaadd', 'evidencias', 'evidenciaver', 'evidenciavincular', 'pareceradd', 'pareceres', 'parecerver', 'pareceraprovar', 'obrigacaoadd', 'obrigacoes', 'obrigacaover', 'obrigacaoatribuir', 'obrigacaoconcluir', 'documentojuridicoadd', 'documentosjuridicos', 'documentojuridicover', 'documentojuridicoaprovar', 'documentojuridicoarquivar', 'juridicorelatorio', 'juridicoexportar']],
    eventos: ['🎟️ Eventos', ['eventoadd', 'eventos', 'eventover', 'eventoeditar', 'eventopublicar', 'eventopausar', 'eventoretomar', 'eventocancelar', 'eventoagenda', 'palestranteadd', 'palestrantes', 'palestrantever', 'palestranteatribuir', 'inscricaoadd', 'inscricoes', 'inscricaover', 'inscricaoconfirmar', 'inscricaocancelar', 'checkinevento', 'checkoutevento', 'credencialadd', 'credenciais', 'credencialvalidar', 'credencialrevogar', 'sessaoadd', 'sessoes', 'sessaover', 'sessaoprogramar', 'sessaoconcluir', 'fornecedoradd', 'fornecedores', 'fornecedorver', 'fornecedoratribuir', 'orcamentoeventoadd', 'orcamentoeventos', 'orcamentoeventover', 'orcamentoeventoaprovar', 'tarefaeventoadd', 'tarefasevento', 'tarefaeventover', 'tarefaeventoatribuir', 'tarefaeventoconcluir', 'feedbackeventoadd', 'feedbackeventos', 'feedbackeventover', 'eventoticketadd', 'eventotickets', 'eventoticketvalidar', 'eventorelatorio', 'eventoexportar']],
    qualidade: ['✅ Qualidade', ['naoconformidadeadd', 'naoconformidades', 'naoconformidadever', 'naoconformidadeatribuir', 'naoconformidadeprioridade', 'naoconformidadeconter', 'naoconformidadecausa', 'naoconformidadecorrecao', 'naoconformidadeprevencao', 'naoconformidadeverificar', 'naoconformidadeencerrar', 'naoconformidadereabrir', 'auditoriaqualidadeadd', 'auditoriasqualidade', 'auditoriaqualidadever', 'auditoriaqualidadeagendar', 'auditoriaqualidadeatribuir', 'auditoriaqualidadeaprovar', 'auditoriaqualidadereprovar', 'auditoriaqualidadeencerrar', 'checklistqualidadeadd', 'checklistsqualidade', 'checklistqualidadever', 'checklistitemadd', 'checklistitemmarcar', 'checklistconcluir', 'inspecaoqualidadeadd', 'inspecoesqualidade', 'inspecaoqualidadever', 'inspecaoqualidadeaprovar', 'inspecaoqualidadereprovar', 'fornecedorqualificar', 'fornecedoresqualidade', 'fornecedorqualidadever', 'documentoqualidadeadd', 'documentosqualidade', 'documentoqualidaderevisar', 'documentoqualidadeaprovar', 'documentoqualidadearquivar', 'reclamacaoqualidadeadd', 'reclamacoesqualidade', 'reclamacaoqualidadever', 'reclamacaoqualidaderesponder', 'reclamacaoqualidadeencerrar', 'indicadoresqualidade', 'qualidaderelatorio', 'qualidadeexportar', 'calibracaoadd', 'calibracoes', 'calibracaover']],
    comercio: ['🛍️ Comércio', ['lojaofertaadd', 'lojaofertas', 'lojaofertaver', 'lojaofertapublicar', 'lojaofertapausar', 'lojacategoriaadd', 'lojacategorias', 'lojaprodutoadd', 'lojaprodutos', 'lojaprodutover', 'lojaprodutoeditar', 'lojaprodutopublicar', 'lojaprodutodesativar', 'lojavariacaoadd', 'lojavariacoes', 'lojaprecocotar', 'carrinhoabrir', 'carrinhos', 'carrinhover', 'carrinhoitemadd', 'carrinhoitemremover', 'carrinhofechar', 'carrinhoconverter', 'pedidoonlineadd', 'pedidosonline', 'pedidoonlinever', 'pedidoonlineconfirmar', 'pedidoonlinecancelar', 'pedidoonlineenviar', 'pedidoonlineentregar', 'pedidoonlinerastrear', 'pedidoonlinehistorico', 'lojadevolucaoadd', 'lojadevolucoes', 'lojadevolucaoaprovar', 'lojadevolucaorecusar', 'lojareembolsoadd', 'lojareembolsos', 'lojareembolsoaprovar', 'lojafreteadd', 'lojafretes', 'lojafretever', 'lojafreteatribuir', 'lojavendaadd', 'lojavendas', 'lojavendaver', 'lojaestoquevincular', 'lojaindicadores', 'lojarelatorio', 'lojaexportar']],
    agricultura: ['🌾 Agricultura', ['talhaoadd', 'talhoes', 'talhaover', 'talhaoeditar', 'safraadd', 'safras', 'safraover', 'safraencerrar', 'plantioadd', 'plantios', 'plantiover', 'plantioiniciar', 'plantioencerrar', 'irrigacaoadd', 'irrigacoes', 'irrigacaover', 'irrigacaopausar', 'irrigacaoretomar', 'soloamostraadd', 'soloamostraver', 'soloanaliseadd', 'adubacaoadd', 'adubacoes', 'adubacaover', 'pragaadd', 'pragas', 'pragaver', 'pragatratar', 'pragafechar', 'colheitaadd', 'colheitas', 'colheitaver', 'colheitainiciar', 'colheitaconcluir', 'armazenamentoadd', 'armazenamentos', 'armazenamentover', 'equipamentoagroadd', 'equipamentosagro', 'equipamentoagroman', 'equipamentoagrofechar', 'custoagroadd', 'custosagro', 'custosagrorelatorio', 'agroexportar', 'agrodashboard', 'agroinsumoadd', 'agroinsumos', 'agroinsumover', 'agroinsumoaplicar']],
    imobiliario: ['🏠 Imobiliário', ['imoveladd', 'imoveis', 'imovelver', 'imoveleditar', 'imovelativar', 'imoveldesativar', 'unidadeadd', 'unidades', 'unidadever', 'unidadeeditar', 'proprietarioadd', 'proprietarios', 'inquilinoadd', 'inquilinos', 'locacaoadd', 'locacoes', 'locacaover', 'locacaoaprovar', 'locacaoencerrar', 'locacaoprorrogar', 'vistoriaadd', 'vistorias', 'vistoriaver', 'vistoriaaprovar', 'vistoriareprovar', 'visitaadd', 'visitas', 'visitaagendar', 'visitarealizar', 'manutencaoimoveladd', 'manutencoesimovel', 'manutencaoimovelatribuir', 'manutencaoimovelfechar', 'cobrancaadd', 'cobrancas', 'cobrancaver', 'cobrancaatribuir', 'cobrancapagar', 'cobrancacancelar', 'imovelcontratoadd', 'imovelcontratos', 'imovelcontratover', 'imovelcontratoaprovar', 'imovelcontratoarquivar', 'imovelocupacao', 'imovelrelatorio', 'imovelexportar', 'imovelagenda', 'imovelavaliacaoadd', 'imovelavaliacoes']],
    sustentabilidade: ['🌱 Sustentabilidade', ['energiaregistro', 'energiaregistros', 'energiaver', 'energiaeditar', 'energiarelatorio', 'aguaregistro', 'aguaregistros', 'aguaver', 'aguaeditar', 'aguarelatorio', 'residuoadd', 'residuos', 'residuover', 'residuodestinar', 'residuorejeitar', 'emissaoadd', 'emissoes', 'emissaover', 'emissaoeditar', 'emissaovalidar', 'carbonometaadd', 'carbonometas', 'carbonometaver', 'carbonometaatualizar', 'carbonometaconcluir', 'iniciativaesgadd', 'iniciativasesg', 'iniciativaesgver', 'iniciativaesgatribuir', 'iniciativaesgaprovar', 'iniciativaesgencerrar', 'fornecedoresponsaveladd', 'fornecedoresresponsaveis', 'fornecedorresponsavelver', 'fornecedorresponsavelaprovar', 'incidenteambientaladd', 'incidentesambientais', 'incidenteambientalver', 'incidenteambientaltratar', 'incidenteambientalencerrar', 'auditoriaesgadd', 'auditoriasesg', 'auditoriaesgver', 'auditoriaesgaprovar', 'licencaambientaladd', 'licencasambientais', 'licencaambientalver', 'licencaambientalrenovar', 'sustentabilidadeindicadores', 'sustentabilidadeexportar']],
    atendimento: ['🎫 Atendimento e chamados', ['ticketabrir', 'tickets', 'ticketver', 'ticketatribuir', 'ticketassumir', 'ticketliberar', 'ticketstatus', 'ticketprioridade', 'ticketcategoria', 'tickettags', 'ticketmarcar', 'ticketdesmarcar', 'ticketcomentar', 'ticketcomentarios', 'tickethistorico', 'ticketfechar', 'ticketreabrir', 'ticketresolver', 'ticketescalar', 'tickettransferir', 'ticketarquivar', 'ticketbuscar', 'ticketmeus', 'ticketpendentes', 'ticketatrasados', 'ticketstats', 'ticketconfig', 'ticketconfigurar', 'ticketcategorias', 'ticketcategoriaadd', 'ticketcategoriaremover', 'ticketmacros', 'ticketmacroadd', 'ticketmacroremover', 'ticketmacroaplicar', 'ticketrespostas', 'ticketrespostaadd', 'ticketrespostaremover', 'ticketkb', 'ticketkbadd', 'ticketkbeditar', 'ticketkbremover', 'ticketkbbuscar', 'ticketvincular', 'ticketdesvincular', 'ticketfeedback', 'ticketavaliacoes', 'ticketrelatorio', 'ticketexportar', 'ticketcancelar', 'ticketfilas', 'ticketfilaadd', 'ticketfila']],
    crm: ['👥 CRM e pipeline', ['contatoadd', 'contatos', 'contatover', 'contatobuscar', 'contatoeditar', 'contatoremover', 'contatoatribuir', 'contatoetapa', 'contatoetapas', 'contatoetapaadd', 'contatoetaparemover', 'contatotag', 'contatotags', 'contatonota', 'contatonotas', 'contatohistorico', 'contatooptin', 'contatooptout', 'contatoexportar', 'contatoimportar', 'leadadd', 'leads', 'leadconverter', 'leadperdido', 'leadprioridade', 'leadorigem', 'leadorigens', 'leadorigemadd', 'leadorigemremover', 'crmtarefacriar', 'crmtarefas', 'crmtarefaver', 'crmtarefaconcluir', 'crmtarefacancelar', 'crmtarefareagendar', 'crmtarefaatribuir', 'lembreteadd', 'lembretes', 'lembreteremover', 'segmentoadd', 'segmentos', 'segmentover', 'segmentoremo', 'segmentotag', 'crmrelatorio', 'crmfunil', 'crmatividade', 'crmconfig', 'crmconfigurar', 'crmexportar', 'crmconsentimentos']],
    estoque: ['📦 Estoque e inventário', ['produtoadd', 'produtos', 'produtover', 'produtobuscar', 'produtoeditar', 'produtoremover', 'produtopreco', 'produtocategoria', 'produtocategoriaadd', 'produtocategoriaremover', 'estoqueentrada', 'estoquesaida', 'estoqueajustar', 'estoqueposicao', 'estoquemovimentos', 'estoqueminimo', 'estoquealertas', 'estoquereservar', 'estoqueliberar', 'estoquereservas', 'estoquetransferir', 'estoqueinventario', 'estoquecontageminiciar', 'estoquecontagemregistrar', 'estoquecontagemfechar', 'estoquelocalizacoes', 'estoquelocaladd', 'estoquelocalremover', 'estoquefornecedores', 'estoquefornecedoradd', 'estoquefornecedorremover', 'estoquecompraabrir', 'estoquecompras', 'estoquecomprareceber', 'estoquecompracancelar', 'estoquevalidade', 'estoquepereciveis', 'estoqueperda', 'estoquealertaadd', 'estoquealertaremover', 'estoquecustos', 'estoqueprecos', 'estoquebuscar', 'estoquerelatorio', 'estoqueexportar', 'estoqueconfig', 'estoqueconfigurar', 'estoquecategorias', 'estoquebalanco', 'estoquedashboard']],
    agendamentos: ['🗓️ Agenda e reservas', ['agendar', 'agenda', 'agendamentos', 'agendamentover', 'agendamentomeus', 'agendamentobuscar', 'agendamentododia', 'agendamentosemana', 'agendamentomes', 'agendamentoconfirmar', 'agendamentorecusar', 'agendamentocancelar', 'agendamentoreagendar', 'agendamentofinalizar', 'agendamentofaltou', 'agendamentopresenca', 'agendamentohistorico', 'agendamentotags', 'agendamentolocal', 'agendamentoobservacao', 'agendamentoprofissionais', 'agendamentoprofissionaladd', 'agendamentoprofissionalremover', 'agendamentoservicos', 'agendamentoservicoadd', 'agendamentoservicoremover', 'agendamentodisponibilidade', 'agendamentoslots', 'agendamentobloquear', 'agendamentodesbloquear', 'agendamentorecursos', 'agendamentorecursoadd', 'agendamentorecursoremover', 'agendamentorecursoatribuir', 'agendamentolistaespera', 'agendamentoesperaadd', 'agendamentoesperaremover', 'agendamentoconfiguracao', 'agendamentoconfigurar', 'agendamentohorarios', 'agendamentohorarioadd', 'agendamentohorarioremover', 'agendamentolembretes', 'agendamentolembrete', 'agendamentostatisticas', 'agendamentorelatorio', 'agendamentoexportar', 'agendamentocategoria', 'agendamentocategoriaadd', 'agendamentocategoriaremover', 'agendamentoliberar']],
    clans: ['🛡️ Clans (guildas)', ["guilda","guildabanco","guildadoar","guildasacar","guildaexpulsar","guildaliderar","guildaconvidar","guildaconvites","guildaaceitarconvite","guildarecusarconvite","guildacancelarconvite","guildacandidatar","guildacandidaturas","guildaaprovar","guildareprovar","guildasuspender","guildareativar","guildaexpulsos","guildaregras","guildadefinirregras","guildacargos","guildaatribuircargo","guildarevogarcargo","guildapermissoes","guildadefinirpermissao","guildahistorico","guildaextrato","guildacontribuicoes","guildameta","guildametas","guildadoarmeta","guildaencerrarmeta","guildaarmazem","guildadoaritem","guildaretiraritem","guildalogitens","guildaevento","guildaeventos","guildaconfirmar","guildaencerrar","guildatarefa","guildatarefas","guildaconcluir","guildaverificar","guildacancelartarefa","guildaanunciar","guildaavisos","guildaatividade","guildaranking","guildaperfil","guildaeditar","guildaalianca","guildaaliancas","guildaaceitaralianca","guildarecusaralianca","guildadesfazeralianca"]],
    duelos: ['🥊 Duelos', ['duelo', 'aceitar', 'recusar']],
    rankings: ['🏆 Rankings', ['rank', 'conquistas', 'rankgeral']],
    dados: ['🎲 Dados', ['dado', 'd4', 'd6', 'd8', 'd10', 'd12', 'd20', 'd100', 'rolar', 'moeda', 'sorteio', 'dados']],
    logistica: ['🚚 Logística e entregas', ['logentregaadd', 'logentregas', 'logentregaver', 'logentregaeditar', 'logentregaatribuir', 'logentregastatus', 'logentregaagendar', 'logentregaatrasadas', 'logentregaconcluir', 'logentregacancelar', 'logentregaspendentes', 'logmotoristaadd', 'logmotoristas', 'logmotoristaver', 'logmotoristaeditar', 'logmotoristaativar', 'logmotoristainativar', 'logveiculoadd', 'logveiculos', 'logveiculover', 'logveiculoeditar', 'logveiculoatribuir', 'logveiculomanutencaoadd', 'logveiculomanutencoes', 'logveiculomanutencaofechar', 'logveiculomanutencaocancelar', 'logrotaadd', 'logrotas', 'logrotaver', 'logrotapontos', 'logrotaatribuir', 'logrotainiciar', 'logrotafinalizar', 'logareaadd', 'logareas', 'logareaver', 'logarearemover', 'logtaxaadd', 'logtaxas', 'logtaxaver', 'logtaxaremover', 'logcomprovanteadd', 'logcomprovantes', 'logcomprovantever', 'logentregaproblema', 'logentregasporcliente', 'logrelatorio', 'logexportar', 'logconfig', 'logconfigurar', 'logdashboard']],
    financas: ['💰 Finanças e caixa', ['finlancamentoadd', 'finlancamentos', 'finlancamentover', 'finlancamentoeditar', 'finlancamentoremover', 'finreceitaadd', 'findespesaadd', 'fintransferenciaadd', 'fincategorias', 'fincategoriaadd', 'fincategoriaremover', 'fincontas', 'fincontaadd', 'fincontaremover', 'fincontaprincipal', 'finsaldo', 'finextrato', 'fincaixaabrir', 'fincaixafechar', 'fincaixastatus', 'fincaixasuprimento', 'fincaixaretirada', 'finrecebimentos', 'finrecebimentoadd', 'finrecebimentoconfirmar', 'finrecebimentocancelar', 'finrecebimentover', 'finpagamentospendentes', 'finpagamentoadd', 'finpagamentoconfirmar', 'finpagamentocancelar', 'finpagamentover', 'finvencimentos', 'finconciliar', 'finconciliacao', 'finrecorrenteadd', 'finrecorrentes', 'finrecorrentever', 'finrecorrenteativar', 'finrecorrentedesativar', 'finorcamentoadd', 'finorcamentos', 'finorcamentover', 'finorcamentolimite', 'finorcamentorelatorio', 'finfluxo', 'finrelatorio', 'finexportar', 'finconfig', 'finconfigurar', 'findashboard']],
    marketing: ['📣 Marketing e fidelidade', ['campanhaadd', 'campanhas', 'campanhaver', 'campanhaeditar', 'campanhasegmento', 'campanhacanal', 'campanhaorcamento', 'campanhapreview', 'campanhaplanejar', 'campanhapausar', 'campanharetomar', 'campanhacancelar', 'campanharesultados', 'campanhaexportar', 'cupomadd', 'cupons', 'cupomver', 'cupomeditar', 'cupomativar', 'cupomdesativar', 'cupomremover', 'cupomvalidar', 'cupomusar', 'cupomhistorico', 'promocaoadd', 'promocoes', 'promocaover', 'promocaoativar', 'promocaoencerrar', 'promocaoaplicar', 'fidelidadeconfig', 'fidelidadepontos', 'fidelidadeadicionar', 'fidelidaderemover', 'fidelidaderesgatar', 'fidelidadehistorico', 'pesquisaadd', 'pesquisas', 'pesquisaver', 'pesquisavotar', 'pesquisaresultados', 'pesquisafechar', 'indicacaoadd', 'indicacoes', 'indicacaover', 'indicacaoconverter', 'indicacaocancelar', 'marketingoptins', 'marketingrelatorio', 'marketingconfigurar', 'marketingaudiencia']],
    minijogos: ['🎮 Minijogos', ['ppt', 'forca', 'adivinha', 'ligue4', '21', 'batalha', 'pedir', 'parar', 'jogos', 'rankjogos', 'velha', 'memoria', 'corrida', 'maratona', 'anagrama', 'impostor', 'pptls']],
    brincadeiras: ['😂 Brincadeiras', ['verdadeoudesafio', 'verdade', 'desafio', 'eununca', 'provavel', 'escolha', 'pergunta', 'desafiorapido', 'roleta', 'quiz', 'resp', 'adivinhequem', 'chute', 'dica', 'desistir', 'brincadeiras', 'bola', 'ship', 'chance', 'nota', 'piada', 'curiosidade', 'elogio', 'frase', 'sorte', 'detetive', 'pista', 'acusar', 'historia']],
    perfil: ['🪪 Perfil e social', ['cartao', 'estatisticas', 'historico', 'titulos', 'titulo', 'abraco', 'tocaaqui', 'aplaudir', 'parabenizar', 'solicitaramizade', 'amizades', 'aceitaramizade', 'recusaramizade', 'removeramigo']],
    pesquisa: ['🔎 Pesquisa', ['pesquisar', 'resumo', 'videos', 'imagens', 'noticias', 'sites', 'wiki', 'codigo', 'verificar']],
    ferramentas: ['🧰 Ferramentas', ['calc', 'converter', 'senha', 'clima', 'cotacao', 'cep', 'traduzir', 'lembrete', 'meuslembretes', 'cancelarlembrete', 'adiarlembrete', 'ia']],
    galera: ['🤗 Galera do grupo', ['regras', 'boasvindas', 'despedida', 'enquete', 'aniversario']],
    grupo: ['🛡️ Moderação', ['remover', 'promover', 'rebaixar', 'advertir', 'advertencias', 'zeraradvertencias', 'fechargrupo', 'abrirgrupo', 'marcar', 'antiflood', 'antipalavrao', 'palavrao', 'antilink', 'nomegrupo', 'descricaogrupo', 'linkgrupo', 'revogarlink', 'mensagenstemporarias', 'denunciar', 'denuncias', 'resolverdenuncia', 'retirardenuncia']],
    midia: ['🎵 Mídia', ['play', 'playaudio', 'playvideo', 'video', 'figsom', 'sticker', 'sanimado', 'ajudamidia']]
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
