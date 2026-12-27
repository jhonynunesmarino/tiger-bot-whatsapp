const path = require('path')
const { teste, secao } = require('./_helpers')

module.exports = async (_handler, R) => {
    secao('Boas-vindas com foto por grupo (offline)')
    const S = require(path.join(R, 'src/lib/social-grupo'))
    const comandos = require(path.join(R, 'src/commands/grupo/social'))
    const comando = comandos.find(c => c.name === 'boasvindas')
    const G1 = '120363900001@g.us', G2 = '120363900002@g.us'
    const URL = 'https://cdn.example.com/boas-vindas.jpg'
    const g1 = S.grupo(G1), g2 = S.grupo(G2)
    g1.boasVindas = true
    g1.mensagem = 'Olá {nome}, seja bem-vindo ao {grupo}!'
    g1.imagemBoasVindas = URL
    g1.regras = 'Respeite todos.'
    g2.boasVindas = true
    g2.mensagem = 'Bem-vindo {nome}!'
    delete g2.imagemBoasVindas

    teste('aceita URL HTTPS pública', S.urlImagemValida(URL))
    teste('recusa HTTP sem TLS', !S.urlImagemValida('http://cdn.example.com/a.jpg'))
    teste('recusa URL malformada', !S.urlImagemValida('não é url'))
    teste('recusa localhost e rede privada', !S.urlImagemValida('https://localhost/a.jpg') && !S.urlImagemValida('https://192.168.1.10/a.jpg'))
    teste('recusa credenciais embutidas na URL', !S.urlImagemValida('https://user:pass@cdn.example.com/a.jpg'))
    teste('configuração de foto fica isolada por grupo', g1.imagemBoasVindas === URL && !g2.imagemBoasVindas)

    const enviados = []
    const sock = {
        groupMetadata: async () => ({ subject: 'Grupo Teste' }),
        sendMessage: async (jid, payload) => enviados.push({ jid, payload })
    }
    await S.aoEntrar(sock, { id: G1, action: 'add', participants: ['5511999990001@s.whatsapp.net'] })
    teste('entrada envia imagem com legenda, regras e menção', enviados.length === 1 &&
        Boolean(enviados[0].payload.image?.url === URL) &&
        enviados[0].payload.caption.includes('Grupo Teste') &&
        enviados[0].payload.caption.includes('Respeite todos.') &&
        enviados[0].payload.mentions.length === 1)

    enviados.length = 0
    await S.aoEntrar(sock, { id: G2, action: 'add', participants: ['5511999990002@s.whatsapp.net'] })
    teste('sem foto envia saudação em texto', enviados.length === 1 &&
        typeof enviados[0].payload.text === 'string' &&
        enviados[0].payload.text.includes('Bem-vindo'))

    g2.imagemBoasVindas = 'https://localhost/privada.jpg'
    enviados.length = 0
    await S.aoEntrar(sock, { id: G2, action: 'add', participants: ['5511999990002@s.whatsapp.net'] })
    teste('URL inválida usa fallback em texto sem tentar mídia', enviados.length === 1 && Boolean(enviados[0].payload.text))

    g2.imagemBoasVindas = URL
    enviados.length = 0
    let tentativas = 0
    const falhaMidia = {
        groupMetadata: async () => ({ subject: 'Grupo Teste' }),
        sendMessage: async (jid, payload) => {
            tentativas++
            if (payload.image) throw new Error('falha simulada de mídia')
            enviados.push({ jid, payload })
        }
    }
    await S.aoEntrar(falhaMidia, { id: G2, action: 'add', participants: ['5511999990002@s.whatsapp.net'] })
    teste('falha de envio da imagem tenta texto automaticamente', tentativas === 2 &&
        enviados.length === 1 && Boolean(enviados[0].payload.text))

    const respostas = []
    const ctx = (args, body) => ({
        from: G2, args, body, prefix: '#', isAdmin: true, isDono: false,
        reply: async t => { respostas.push(t) }
    })
    await comando.run({}, {}, ctx(['foto', URL], '#boasvindas foto '+URL))
    teste('admin configura foto pelo comando existente', g2.imagemBoasVindas === URL)
    const anterior = g2.imagemBoasVindas
    await comando.run({}, {}, ctx(['foto', 'invalida'], '#boasvindas foto invalida'))
    teste('comando rejeita URL inválida sem sobrescrever configuração', g2.imagemBoasVindas === anterior && /URL inválida/.test(respostas.at(-1)))
    await comando.run({}, {}, ctx(['foto', 'off'], '#boasvindas foto off'))
    teste('comando foto off remove somente a imagem', !g2.imagemBoasVindas && g2.boasVindas === true)

    delete S.db.data.grupos[G1]
    delete S.db.data.grupos[G2]
    S.db.salvar()
}
