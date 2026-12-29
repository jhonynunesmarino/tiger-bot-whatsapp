const { teste, secao, criarSock, msgDe } = require('./_helpers')
const path = require('path')

module.exports = async (handler, RAIZ) => {
    const limite = require(path.join(RAIZ, 'src/lib/limite'))
    const menus = require(path.join(RAIZ, 'src/lib/menus'))
    const commands = require(path.join(RAIZ, 'src/commands'))
    const cmd = async (texto, opts = {}, sockOpts = {}) => {
        limite._limpar()
        const sock = criarSock([], sockOpts)
        await handler(sock, msgDe(texto, opts))
        return sock
    }
    const txt = sock => sock.enviados.map(e => [e.text, e.caption, e.footer].filter(Boolean).join('\n')).join('\n')

    secao('Menus — identidade de diversão')
    const faltando = menus.comandosCitados().filter(c => !commands[c])
    teste('todo comando citado nos menus existe', faltando.length === 0, faltando.join(', '))
    const repetidos = []
    for (const [pagina, menu] of Object.entries(menus.MENUS)) {
        const itens = [...(menu.itens || []), ...(menu.grupos || []).flatMap(([, xs]) => xs)]
        const nomes = itens.map(([c]) => c.trim().toLowerCase()).filter(c => !c.startsWith('menu '))
        const dup = nomes.filter((c, i) => nomes.indexOf(c) !== i)
        if (dup.length) repetidos.push(pagina + ':' + [...new Set(dup)].join(','))
    }
    teste('nenhuma função repetida na mesma página', repetidos.length === 0, repetidos.join('; '))

    const esperadas = [
        'Jogos / Minijogos', 'RPG', 'Economia do jogo', 'Figurinhas',
        'Reações / Anime', 'Downloads / Mídia', 'IA interativa',
        'Grupo divertido / Admin', 'Brincadeiras', 'Utilidades leves'
    ]
    const principal = txt(await cmd('#menu'))
    teste('menu principal apresenta as 10 áreas novas', esperadas.every(x => principal.includes(x)), principal)
    const categoriasEmpresariais = [
        'Atendimento', 'Agendamentos', 'Estoque', 'CRM', 'Marketing', 'Finanças',
        'Logística', 'Suporte de TI', 'Recursos Humanos', 'Educação', 'Produção',
        'Jurídico', 'Qualidade', 'Comércio', 'Agricultura', 'Imobiliário',
        'Sustentabilidade', 'Restaurantes', 'Turismo', 'Oficina', 'Construção',
        'Projetos', 'Votações'
    ]
    teste('menu principal não exibe categorias empresariais', !categoriasEmpresariais.some(x => principal.includes(x)), principal)

    const rotas = [
        [1, 'minijogos'], [2, 'rpg'], [3, 'economia'], [4, 'midia'],
        [5, 'reacoes'], [6, 'downloads'], [7, 'ia'], [8, 'admin'],
        [9, 'brincadeiras'], [10, 'dono'], [11, 'ferramentas']
    ]
    for (const [numero, chave] of rotas) {
        teste('#menu ' + numero + ' resolve ' + chave, menus.resolverMenu(String(numero)) === chave)
        teste('#menu ' + chave + ' resolve', menus.resolverMenu(chave) === chave)
    }

    const ocultas = [
        'atendimento', 'agendamentos', 'estoque', 'crm', 'marketing', 'financas',
        'logistica', 'suporteti', 'rh', 'educacao', 'producao', 'juridico',
        'qualidade', 'comercio', 'agricultura', 'imobiliario', 'sustentabilidade',
        'restaurantes', 'turismo', 'oficina', 'construcao', 'projetos', 'votacoes', 'perfil', 'pesquisa'
    ]
    for (const chave of ocultas) teste('menu empresarial oculto: ' + chave, menus.resolverMenu(chave) === null)

    for (let n = 1; n <= 11; n++) {
        const s = await cmd('#menu ' + n)
        teste('#menu ' + n + ' abre submenu', txt(s).length > 20, txt(s).slice(0, 120))
    }
    const donoBloqueado = await cmd('#menu dono', { de: '5588100000001' })
    teste('menu do dono permanece exclusivo', /exclusivo do dono/i.test(txt(donoBloqueado)), txt(donoBloqueado))
    const bloqueado = await cmd('#menu crm')
    teste('menu empresarial não pode ser aberto pelo atalho', /não encontrado|não existe|nao existe|opção/i.test(txt(bloqueado)), txt(bloqueado).slice(0, 160))

    secao('Menus — botões e fallback')
    const opcoes = require(path.join(RAIZ, 'src/lib/opcoes'))
    const { enviarBotoes } = require(path.join(RAIZ, 'src/utils/interactive'))
    opcoes._limpar()
    const enviadosDiretos = []
    await enviarBotoes({ sendMessage: async (jid, payload) => enviadosDiretos.push({ jid, ...payload }) }, 'chat-teste', {
        text: 'Escolha uma ação', dono: 'usuario-teste',
        buttons: [{ text: 'Aceitar', id: 'aceitar' }, { text: 'Recusar', id: 'recusar' }]
    })
    teste('botões são enviados junto com fallback numerado visível', enviadosDiretos[0]?.buttons?.length === 2 && /1\\. Aceitar → #aceitar/.test(enviadosDiretos[0]?.text || '') && /2\\. Recusar → #recusar/.test(enviadosDiretos[0]?.text || ''), enviadosDiretos[0]?.text)
    teste('opções ficam registradas mesmo quando o envio dos botões funciona', opcoes.resolver('chat-teste', 'usuario-teste', '1') === '#aceitar' && opcoes.resolver('chat-teste', 'usuario-teste', '2') === '#recusar')
    let s = await cmd('#menu')
    teste('menu renderiza texto ou botões', s.enviados.length > 0)
    teste('menu principal inclui lista numérica junto dos botões', /1\\. 🎮 Jogos \/ Minijogos → #menu minijogos/.test(txt(s)) && /11\\. 🧰 Utilidades leves → #menu ferramentas/.test(txt(s)), txt(s).slice(-650))
    teste('número 11 do menu principal continua resolvendo a categoria correta', opcoes.resolver('5511999999999@s.whatsapp.net', '5511999999999', '11') === '#menu ferramentas')
    s = await cmd('#menu', {}, { falhaBotoes: true })
    teste('fallback em texto quando botões falham', /MENU PRINCIPAL/.test(txt(s)) && s.enviados.length >= 1, txt(s).slice(0, 100))
    s = await cmd('#comandos')
    const catalogo = txt(s)
    teste('catálogo de comandos usa páginas curtas e cabeçalho padronizado', /CATÁLOGO DE COMANDOS/.test(catalogo) && /Página \*1\//.test(catalogo) && catalogo.length < 1800, catalogo.slice(0, 180))
    teste('catálogo oferece navegação interativa ou fallback', s.enviados.some(e => Array.isArray(e.buttons) || /Próxima/.test(e.text || '')), txt(s).slice(-180))
    s = await cmd('#comandos rpg 2')
    teste('catálogo aceita categoria e número de página', /Página \*2\//.test(txt(s)), txt(s).slice(0, 180))
    s = await cmd('#comandos jogos')
    teste('#comandos jogos abre categoria de minijogos', /MINIJOGOS/.test(txt(s)), txt(s).slice(0, 180))
    s = await cmd('#comandos social')
    teste('#comandos social abre categoria de perfil', /PERFIL E SOCIAL/.test(txt(s)), txt(s).slice(0, 180))
    s = await cmd('#comandos admin')
    teste('#comandos admin abre categoria de grupo', /GRUPO \/ ADMIN/.test(txt(s)), txt(s).slice(0, 180))
    s = await cmd('#comandos categoria-inexistente')
    teste('categoria inválida lista opções disponíveis sem despejar JSON', /CATEGORIA NÃO ENCONTRADA/.test(txt(s)) && /Disponíveis:/.test(txt(s)) && !/\{\\s*"/.test(txt(s)))
    s = await cmd('#verdadeoudesafio', { grupo: true }, { falhaBotoes: true })
    teste('verdade ou desafio continua funcionando sem botões', txt(s).length > 20)
}
