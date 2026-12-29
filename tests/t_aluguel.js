// Aluguel, identidade única (número + @lid), figurinha e mídia.
const path = require('path'), fs = require('fs')
const { execFileSync } = require('child_process')

module.exports = async (handler, RAIZ, { tmp }) => {
    const H = require('./_helpers')
    const { teste, secao, criarSock, msgDe, admins, GRUPO } = H
    const req = (m) => require(path.join(RAIZ, m))
    const A = req('src/lib/aluguel'), limite = req('src/lib/limite'), J = req('src/lib/jogador'), I = req('src/lib/identidade'), motor = req('src/lib/minijogos/motor')
    const DONO = req('configurações/configurações.json').numerodono[0]
    const USER = '5588100000001', ADM = '5588100000002'
    const enviar = async (texto, de, { grupo = true, chave = {}, limpar = true } = {}) => {
        if (limpar) limite._limpar()
        handler._resetar()
        const s = criarSock(admins(ADM))
        s.groupFetchAllParticipating = async () => ({ [GRUPO]: { id: GRUPO, subject: 'Teste' } })
        const m = msgDe(texto, { grupo, de })
        Object.assign(m.key, chave)
        await handler(s, m)
        return s.enviados.map((e) => e.text || e.caption || '').join('\n')
    }
    secao('Planos unificados e compatibilidade de aluguel')
    A.definir('ativo', false); A.bloquear(GRUPO)
    const comandos = req('src/commands')
    teste('#aluguel aponta para o comando #planos', comandos.aluguel?.name === 'planos')
    teste('#alugar permanece como atalho compatível', comandos.alugar?.name === 'planos')
    teste('#alg permanece como atalho compatível', comandos.alg?.name === 'planos')
    const antigo = await enviar('#aluguel status', USER, { grupo: false })
    const novo = await enviar('#planos status', USER, { grupo: false })
    teste('#aluguel e #planos executam o mesmo fluxo', antigo === novo && /Premium ativo/.test(novo), antigo)
    teste('licenças de grupo continuam no armazenamento compartilhado', typeof A.liberado(GRUPO) === 'boolean')
    A.definir('ativo', false); A.bloquear(GRUPO)

    secao('Uma pessoa, um personagem')
    const num = '5588200000001', lid = '770000000000001'
    const saidaCriar = await enviar('#criar guerreiro humano', lid, { chave: { participant: `${lid}@lid` } })
    teste('criou como @lid', !!J.pegar(lid), saidaCriar)
    const ficha = await enviar('#ficha', num, { grupo: false, chave: { remoteJid: `${lid}@lid`, remoteJidAlt: `${num}@s.whatsapp.net` } })
    teste('no privado é o mesmo personagem', I.canonico(num) === lid && !/não tem personagem/.test(ficha), ficha)
    await enviar('#ficha', num, { grupo: false })
    await enviar('#criar mago elfo', num, { grupo: false })
    teste('não cria um segundo com o número', !J.pegar(num))
    const n2 = '5588200000002', l2 = '770000000000002'
    J.criar(n2, 'Fraco'); J.criar(l2, 'Forte'); J.pegar(l2).nivel = 9
    I.unificar(n2, l2)
    teste('com dois já criados, vale o de maior nível e o outro fica guardado', I.canonico(n2) === l2 && !!J.db.data.jogadores[n2])

    secao('Menus completos')
    const menus = req('src/lib/menus'), commands = req('src/commands')
    const citados = new Set(menus.comandosCitados().map((c) => commands[c]?.name))
    const soltos = commands[Symbol.for('garcom.lista')].filter((c) => !c.oculto && !citados.has(c.name) && !['rpg', 'menuperfil', 'menurank', 'ajuda', 'brincadeiras', 'd6', 'playaudio', 'playvideo'].includes(c.name)).map((c) => c.name)
    teste('todo comando aparece em algum menu', !soltos.length, soltos.join(', '))
    teste('menu do dono fechado para os outros', /exclusivo do dono/.test(await enviar('#menu dono', USER)) && /MENU DO DONO/.test(await enviar('#menu dono', DONO)))

    secao('Figurinha')
    const S = req('src/commands/utilidades/sticker')
    teste('sem mídia: explica como usar', /foto ou vídeo/.test(await enviar('#s', USER)))
    const dir = fs.mkdtempSync(path.join(tmp, 'fig-'))
    try {
        execFileSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'testsrc=size=320x240:rate=10:duration=2', path.join(dir, 'v.mp4')])
        for (const [anim, nome] of [[false, 'parada'], [true, 'animada']]) {
            const ok = await S.converter(path.join(dir, 'v.mp4'), path.join(dir, 'o.webp'), anim)
            const b = fs.readFileSync(path.join(dir, 'o.webp'))
            teste(`figurinha ${nome} em webp`, ok && b.subarray(8, 12).toString() === 'WEBP' && b.includes('ANIM') === anim)
        }
    } catch (e) { teste('ffmpeg disponível para o teste de figurinha', false, e.message) }
}
