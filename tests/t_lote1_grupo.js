const path = require('path')
const { teste, secao } = require('./_helpers')

module.exports = async (_handler, R) => {
    secao('Lote 1 — ferramentas administrativas de grupo')
    const comandos = require(path.join(R, 'src/commands/grupo/configuracao'))
    const registro = require(path.join(R, 'src/commands'))
    const porNome = Object.fromEntries(comandos.map(c => [c.name, registro[c.name]]))
    const chamadas = []
    const respostas = []
    const sock = {
        groupUpdateSubject: async (...a) => chamadas.push(['subject', ...a]),
        groupUpdateDescription: async (...a) => chamadas.push(['description', ...a]),
        groupMetadata: async (...a) => { chamadas.push(['metadata', ...a]); return { desc: 'Descrição atual' } },
        groupInviteCode: async (...a) => { chamadas.push(['invite', ...a]); return 'CODIGO_ATUAL' },
        groupRevokeInvite: async (...a) => { chamadas.push(['revoke', ...a]); return 'CODIGO_NOVO' },
        groupToggleEphemeral: async (...a) => chamadas.push(['ephemeral', ...a])
    }
    const ctx = (args = [], admin = true) => ({
        from: '120363000000000000@g.us', args, text: args.join(' '), prefix: '#',
        isGroup: true, isAdmin: admin, isDono: false,
        reply: async texto => { respostas.push(texto); return texto }
    })
    const executar = (nome, args = [], admin = true) => porNome[nome].run(sock, {}, ctx(args, admin))

    teste('lote contém cinco nomes canônicos distintos', comandos.length === 5 && new Set(comandos.map(c => c.name)).size === 5)
    teste('todos os comandos exigem grupo e administrador', comandos.every(c => c.groupOnly && c.adminOnly))
    await executar('nomegrupo', ['Comunidade', 'Tiger'])
    teste('nomegrupo chama API de alteração de assunto', chamadas.some(c => c[0] === 'subject' && c[2] === 'Comunidade Tiger'))
    await executar('descricaogrupo', [])
    teste('descricaogrupo consulta metadados reais', chamadas.some(c => c[0] === 'metadata') && respostas.at(-1).includes('Descrição atual'))
    await executar('descricaogrupo', ['Novas', 'regras'])
    teste('descricaogrupo grava descrição via API', chamadas.some(c => c[0] === 'description' && c[2] === 'Novas regras'))
    await executar('linkgrupo')
    teste('linkgrupo obtém código real de convite', chamadas.some(c => c[0] === 'invite') && respostas.at(-1).includes('CODIGO_ATUAL'))
    await executar('revogarlink')
    teste('revogarlink invalida convite anterior e retorna novo código', chamadas.some(c => c[0] === 'revoke') && respostas.at(-1).includes('CODIGO_NOVO'))
    await executar('mensagenstemporarias', ['7d'])
    teste('mensagenstemporarias aplica duração de sete dias', chamadas.some(c => c[0] === 'ephemeral' && c[2] === 604800))
    const antes = chamadas.length
    await executar('mensagenstemporarias', ['45d'])
    teste('duração inválida não chama API', chamadas.length === antes && respostas.at(-1).includes('Use:'))
    respostas.length = 0
    await executar('nomegrupo', ['Bloqueado'], false)
    teste('membro comum não altera configuração administrativa', chamadas.length === antes && respostas.at(-1).includes('Apenas administradores'))
}
