const L = require('../../lib/lote45')

// Entradas explícitas: cada nome aponta para uma mecânica própria do lote.
module.exports = [
    {
        name: 'animequiz', categoria: 'brincadeiras', groupOnly: true,
        description: 'Abre quiz de obras anime com pistas progressivas e pontuação por acerto.',
        run: async (sock, msg, ctx) => L.animeQuiz(sock, msg, ctx)
    },
    {
        name: 'animepista', categoria: 'brincadeiras', groupOnly: true,
        description: 'Libera a próxima pista da obra anime sem entregar a resposta.',
        run: async (sock, msg, ctx) => L.animePista(sock, msg, ctx)
    },
    {
        name: 'animechute', categoria: 'brincadeiras', groupOnly: true,
        description: 'Registra palpite de obra anime com limite de tentativas por participante.',
        run: async (sock, msg, ctx) => L.animeChute(sock, msg, ctx)
    },
    {
        name: 'animeproxima', categoria: 'brincadeiras', groupOnly: true,
        description: 'Avança para uma nova obra depois que a rodada atual termina.',
        run: async (sock, msg, ctx) => L.animeProxima(sock, msg, ctx)
    },
    {
        name: 'animeplacar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Revela classificação de fãs e encerra a rodada atual.',
        run: async (sock, msg, ctx) => L.animePlacar(sock, msg, ctx)
    },
    {
        name: 'cosplaycriar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Abre desfile de cosplay por tema com inscrições e votação separadas.',
        run: async (sock, msg, ctx) => L.cosplayCriar(sock, msg, ctx)
    },
    {
        name: 'cosplaymontar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Inscreve visual de cosplay com personagem, roupa, acessório e paleta.',
        run: async (sock, msg, ctx) => L.cosplayMontar(sock, msg, ctx)
    },
    {
        name: 'cosplaydetalhe', categoria: 'brincadeiras', groupOnly: true,
        description: 'Mostra as fichas de visuais inscritos no desfile do grupo.',
        run: async (sock, msg, ctx) => L.cosplayDetalhe(sock, msg, ctx)
    },
    {
        name: 'cosplayvotar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Registra voto secreto em visual de outra pessoa no desfile.',
        run: async (sock, msg, ctx) => L.cosplayVotar(sock, msg, ctx)
    },
    {
        name: 'cosplayresultado', categoria: 'brincadeiras', groupOnly: true,
        description: 'Apura votos do desfile e encerra a competição de cosplay.',
        run: async (sock, msg, ctx) => L.cosplayResultado(sock, msg, ctx)
    },
    {
        name: 'cenaroteiro', categoria: 'brincadeiras', groupOnly: true,
        description: 'Cria aventura coletiva original em capítulos com escolhas de rota.',
        run: async (sock, msg, ctx) => L.cenaRoteiro(sock, msg, ctx)
    },
    {
        name: 'cenapersonagem', categoria: 'brincadeiras', groupOnly: true,
        description: 'Escolhe papel narrativo individual para influenciar a aventura.',
        run: async (sock, msg, ctx) => L.cenaPersonagem(sock, msg, ctx)
    },
    {
        name: 'cenavotar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Registra voto secreto na decisão narrativa A ou B.',
        run: async (sock, msg, ctx) => L.cenaVotar(sock, msg, ctx)
    },
    {
        name: 'cenacapitulo', categoria: 'brincadeiras', groupOnly: true,
        description: 'Apura a rota escolhida e abre o próximo capítulo da história.',
        run: async (sock, msg, ctx) => L.cenaCapitulo(sock, msg, ctx)
    },
    {
        name: 'cenaencerrar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Fecha a aventura e publica o histórico dos capítulos escolhidos.',
        run: async (sock, msg, ctx) => L.cenaEncerrar(sock, msg, ctx)
    },
    {
        name: 'elementoselecionar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Define afinidade elemental permanente do participante na arena do grupo.',
        run: async (sock, msg, ctx) => L.elementoSelecionar(sock, msg, ctx)
    },
    {
        name: 'elementotreino', categoria: 'brincadeiras', groupOnly: true,
        description: 'Treina afinidade elemental e acumula experiência para subir de nível.',
        run: async (sock, msg, ctx) => L.elementoTreino(sock, msg, ctx)
    },
    {
        name: 'elementodesafiar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Desafia outro mestre elemental para duelo com vantagem de afinidades.',
        run: async (sock, msg, ctx) => L.elementoDesafiar(sock, msg, ctx)
    },
    {
        name: 'elementoresponder', categoria: 'brincadeiras', groupOnly: true,
        description: 'Aceita duelo elemental e resolve vantagem, nível e resultado.',
        run: async (sock, msg, ctx) => L.elementoResponder(sock, msg, ctx)
    },
    {
        name: 'elementoranking', categoria: 'brincadeiras', groupOnly: true,
        description: 'Mostra classificação de mestres por vitórias e nível elemental.',
        run: async (sock, msg, ctx) => L.elementoRanking(sock, msg, ctx)
    },
    {
        name: 'otakucapsula', categoria: 'brincadeiras', groupOnly: true,
        description: 'Abre cápsula virtual gratuita e recebe carta colecionável inédita.',
        run: async (sock, msg, ctx) => L.otakuCapsula(sock, msg, ctx)
    },
    {
        name: 'otakurevelar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Exibe as cartas que o próprio participante já coletou.',
        run: async (sock, msg, ctx) => L.otakuRevelar(sock, msg, ctx)
    },
    {
        name: 'otakucolecao', categoria: 'brincadeiras', groupOnly: true,
        description: 'Mostra progresso dos álbuns de cartas de todo o grupo.',
        run: async (sock, msg, ctx) => L.otakuColecao(sock, msg, ctx)
    },
    {
        name: 'otakuequipar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Equipa uma carta do álbum para disputar duelos de fandom.',
        run: async (sock, msg, ctx) => L.otakuEquipar(sock, msg, ctx)
    },
    {
        name: 'otakuduelo', categoria: 'brincadeiras', groupOnly: true,
        description: 'Compara cartas equipadas com bônus de afinidade e registra o duelo.',
        run: async (sock, msg, ctx) => L.otakuDuelo(sock, msg, ctx)
    }
]
