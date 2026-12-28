const L = require('../../lib/lote44')

// Cada comando declara sua própria entrada e aponta para uma mecânica específica.
module.exports = [
    {
        name: 'legendadesafio', categoria: 'brincadeiras', groupOnly: true,
        description: 'Abre disputa de legendas textuais com tema e votação anônima.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:legendadesafio'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.legendaAbrir(sock, msg, ctx)
        }
    },
    {
        name: 'legendasubmeter', categoria: 'brincadeiras', groupOnly: true,
        description: 'Envia uma legenda única para a disputa coletiva em andamento.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:legendasubmeter'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.legendaSubmeter(sock, msg, ctx)
        }
    },
    {
        name: 'legendavotar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Vota uma vez em legenda alheia sem revelar o placar parcial.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:legendavotar'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.legendaVotar(sock, msg, ctx)
        }
    },
    {
        name: 'legendaresultado', categoria: 'brincadeiras', groupOnly: true,
        description: 'Encerra a disputa e revela classificação por votos.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:legendaresultado'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.legendaResultado(sock, msg, ctx)
        }
    },
    {
        name: 'rimaprimeiro', categoria: 'brincadeiras', groupOnly: true,
        description: 'Abre duelo de rimas com palavra-alvo e terminação obrigatória.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:rimaprimeiro'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.rimaPrimeiro(sock, msg, ctx)
        }
    },
    {
        name: 'rimaresponder', categoria: 'brincadeiras', groupOnly: true,
        description: 'Registra uma rima inédita por pessoa e pontua variedade.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:rimaresponder'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.rimaResponder(sock, msg, ctx)
        }
    },
    {
        name: 'rimaplacar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Encerra o duelo e revela a roda de rimas e pontos.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:rimaplacar'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.rimaPlacar(sock, msg, ctx)
        }
    },
    {
        name: 'palavracorrente', categoria: 'brincadeiras', groupOnly: true,
        description: 'Joga corrente de palavras validando letra final e evitando repetição.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:palavracorrente'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.palavraCorrente(sock, msg, ctx)
        }
    },
    {
        name: 'palavracorrentefim', categoria: 'brincadeiras', groupOnly: true,
        description: 'Encerra corrente e mostra sequência e maior participação.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:palavracorrentefim'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.palavraCorrenteFim(sock, msg, ctx)
        }
    },
    {
        name: 'telefoneabrir', categoria: 'brincadeiras', groupOnly: true,
        description: 'Inicia telefone sem fio e guarda a frase original para comparação.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:telefoneabrir'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.telefoneAbrir(sock, msg, ctx)
        }
    },
    {
        name: 'telefonepassar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Repassa a mensagem alterada; cada membro participa uma vez.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:telefonepassar'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.telefonePassar(sock, msg, ctx)
        }
    },
    {
        name: 'telefonecomparar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Revela original e versão final e mede fidelidade das palavras.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:telefonecomparar'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.telefoneComparar(sock, msg, ctx)
        }
    },
    {
        name: 'debateabrir', categoria: 'brincadeiras', groupOnly: true,
        description: 'Abre debate binário com tema e lados SIM/NÃO.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:debateabrir'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.debateAbrir(sock, msg, ctx)
        }
    },
    {
        name: 'debateargumentar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Registra um argumento por pessoa em um dos lados do debate.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:debateargumentar'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.debateArgumentar(sock, msg, ctx)
        }
    },
    {
        name: 'debatevotar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Computa voto secreto sem permitir autoavaliação de debatedor.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:debatevotar'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.debateVotar(sock, msg, ctx)
        }
    },
    {
        name: 'debateresultado', categoria: 'brincadeiras', groupOnly: true,
        description: 'Encerra debate e compara votos e argumentos de cada lado.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:debateresultado'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.debateResultado(sock, msg, ctx)
        }
    },
    {
        name: 'duelomimica', categoria: 'brincadeiras', groupOnly: true,
        description: 'Sorteia missão de mímica para um membro e abre palpites do grupo.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:duelomimica'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.dueloMimica(sock, msg, ctx)
        }
    },
    {
        name: 'mimicachute', categoria: 'brincadeiras', groupOnly: true,
        description: 'Envia palpite para a missão de mímica e premia o primeiro acerto.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:mimicachute'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.mimicaChute(sock, msg, ctx)
        }
    },
    {
        name: 'mimicapontuar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Revela a missão de mímica e encerra a rodada.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:mimicapontuar'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.mimicaPontuar(sock, msg, ctx)
        }
    },
    {
        name: 'emojibatalha', categoria: 'brincadeiras', groupOnly: true,
        description: 'Abre enigma visual com sequência de emojis para decifrar.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:emojibatalha'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.emojiBatalha(sock, msg, ctx)
        }
    },
    {
        name: 'emojichute', categoria: 'brincadeiras', groupOnly: true,
        description: 'Tenta decifrar sequência de emojis e premia o primeiro acerto.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:emojichute'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.emojiChute(sock, msg, ctx)
        }
    },
    {
        name: 'emojipontuar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Revela a solução do enigma de emojis e encerra a rodada.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:emojipontuar'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.emojiPontuar(sock, msg, ctx)
        }
    },
    {
        name: 'sloganbatalha', categoria: 'brincadeiras', groupOnly: true,
        description: 'Abre batalha de slogans com tema, frases originais e júri.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:sloganbatalha'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.sloganBatalha(sock, msg, ctx)
        }
    },
    {
        name: 'slogansubmeter', categoria: 'brincadeiras', groupOnly: true,
        description: 'Inscreve uma frase original por pessoa na batalha de slogans.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:slogansubmeter'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.sloganSubmeter(sock, msg, ctx)
        }
    },
    {
        name: 'sloganjulgar', categoria: 'brincadeiras', groupOnly: true,
        description: 'Vota uma vez em slogan alheio e apura quando o júri fecha.',
        run: async (sock, msg, ctx) => {
            const key = ctx.from + ':' + ctx.senderId + ':cd:sloganjulgar'
            const wait = L.db.data.cooldowns[key] || 0
            if (wait > Date.now()) return ctx.reply('⏳ Aguarde ' + Math.ceil((wait - Date.now()) / 1000) + ' segundo(s) antes de usar novamente.')
            L.db.data.cooldowns[key] = Date.now() + 5000
            L.db.salvar()
            return L.sloganJulgar(sock, msg, ctx)
        }
    }
]
