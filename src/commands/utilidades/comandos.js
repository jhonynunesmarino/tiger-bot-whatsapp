// #comandos [categoria] [página] — catálogo paginado e visualmente consistente.
const { painel } = require('../../ui/whatsapp')
const { enviarBotoes } = require('../../utils/interactive')

const ROTULOS = {
    utilidades: '🧰 UTILIDADES', grupo: '👥 GRUPO / ADMIN', rpg: '⚔️ RPG',
    dados: '🎲 DADOS', brincadeiras: '😂 BRINCADEIRAS',
    minijogos: '🎮 MINIJOGOS', dono: '👑 DONO',
    perfil: '👤 PERFIL E SOCIAL', geral: '📦 GERAIS', trocas: '🤝 TROCAS'
}
const APELIDOS_CATEGORIA = {
    jogos: 'minijogos', jogo: 'minijogos', game: 'minijogos',
    diversao: 'brincadeiras', brincadeira: 'brincadeiras',
    social: 'perfil', reacoes: 'perfil', perfil: 'perfil',
    admin: 'grupo', administracao: 'grupo', grupos: 'grupo',
    ferramenta: 'utilidades', ferramentas: 'utilidades', utilidade: 'utilidades',
    rpg: 'rpg', dados: 'dados', dono: 'dono', geral: 'geral', trocas: 'trocas'
}
const POR_PAGINA = 12
const normalizar = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()

module.exports = {
    name: 'comandos',
    aliases: ['listacomandos', 'cmds'],
    description: 'Lista comandos por categoria, com páginas curtas',
    run: async (sock, msg, ctx) => {
        const lista = require('../index')[Symbol.for('garcom.lista')] || []
        const porCategoria = new Map()
        for (const c of lista) {
            if (c.oculto) continue
            const cat = c.categoria || 'geral'
            if (!porCategoria.has(cat)) porCategoria.set(cat, [])
            porCategoria.get(cat).push(c)
        }
        for (const xs of porCategoria.values()) xs.sort((a, b) => a.name.localeCompare(b.name))

        const primeiro = normalizar(ctx.args[0])
        const filtroBruto = /^\d+$/.test(primeiro) ? '' : primeiro
        const filtro = APELIDOS_CATEGORIA[filtroBruto] || filtroBruto
        const paginaArg = /^\d+$/.test(primeiro) ? primeiro : ctx.args[1]
        const categorias = [...porCategoria.keys()].filter(k => !filtro || normalizar(k) === filtro)
        if (!categorias.length) {
            const nomes = [...porCategoria.keys()].map(k => (ROTULOS[k] || k) + ' (' + porCategoria.get(k).length + ')').join(' · ')
            return ctx.reply(painel('CATEGORIA NÃO ENCONTRADA', [{ linhas: ['Disponíveis: ' + nomes, 'Use *' + ctx.prefix + 'menu* para abrir as áreas ou *' + ctx.prefix + 'comandos jogos* para minijogos.'] }]))
        }

        const itens = categorias.flatMap(cat => porCategoria.get(cat).map(c => ({ ...c, _categoria: cat })))
        const totalPaginas = Math.max(1, Math.ceil(itens.length / POR_PAGINA))
        const pagina = Math.min(totalPaginas, Math.max(1, Number.parseInt(paginaArg || '1', 10) || 1))
        const inicio = (pagina - 1) * POR_PAGINA
        const fatia = itens.slice(inicio, inicio + POR_PAGINA)
        const titulo = filtro ? (ROTULOS[categorias[0]] || categorias[0].toUpperCase()) : '📚 CATÁLOGO DE COMANDOS'
        const linhas = fatia.map(c =>
            (c.ownerOnly ? '👑' : c.adminOnly ? '🛡️' : '🔹') + ' *' + ctx.prefix + c.name + '* — ' + String(c.description || 'Comando interativo').slice(0, 90)
        )
        const texto = painel(titulo, [
            { linhas: ['Página *' + pagina + '/' + totalPaginas + '* · ' + itens.length + ' comandos', 'Exibindo ' + (inicio + 1) + '–' + (inicio + fatia.length)] },
            { titulo: 'Comandos disponíveis', linhas },
            { linhas: ['👑 dono · 🛡️ admin', 'Use *' + ctx.prefix + (filtro ? 'comandos ' + filtro + ' ' + (pagina + 1) : 'comandos ' + (pagina + 1)) + '* para avançar.'] }
        ])

        const botoes = []
        if (pagina > 1) botoes.push({ text: '◀ Anterior', id: 'comandos ' + filtro + ' ' + (pagina - 1) })
        if (pagina < totalPaginas) botoes.push({ text: 'Próxima ▶', id: 'comandos ' + filtro + ' ' + (pagina + 1) })
        botoes.push({ text: '🏠 Menu', id: 'menu' })
        try {
            await enviarBotoes(sock, ctx.from, {
                text: texto, footer: 'Navegação do catálogo', buttons: botoes.slice(0, 3),
                quoted: msg, dono: ctx.senderId
            })
        } catch {
            await ctx.reply(texto)
        }
    }
}
