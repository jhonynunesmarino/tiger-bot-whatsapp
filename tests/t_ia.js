const path = require('path')
const { teste, secao } = require('./_helpers')
module.exports = async (_handler, R) => {
    secao('Assistente IA opcional e fallback')
    const IA = require(path.join(R, 'src/lib/ia-chat'))
    const antigaChave = process.env.OPENAI_API_KEY, antigoModelo = process.env.OPENAI_MODEL, antigaBase = process.env.OPENAI_BASE_URL
    const fetchOriginal = global.fetch
    try {
        delete process.env.OPENAI_API_KEY
        IA.limpar()
        const local = await IA.responder('Quanto é 2+2?', 'teste:1')
        teste('sem chave continua funcional com cálculo local', local.modo === 'fallback' && local.texto.includes('4'))
        teste('status identifica ausência de chave', IA.status().configurado === false)
        process.env.OPENAI_API_KEY = 'chave-falsa-de-teste'
        process.env.OPENAI_MODEL = 'modelo-teste'
        delete process.env.OPENAI_BASE_URL
        let requisicao
        global.fetch = async (url, opts) => {
            requisicao = { url, opts, body: JSON.parse(opts.body) }
            return { ok: true, status: 200, json: async () => ({ choices: [{ message: { content: 'Resposta simulada da IA.' } }] }) }
        }
        const primeira = await IA.responder('Explique fotossíntese.', 'grupo:usuario-a')
        teste('provedor compatível recebe chamada autenticada e retorna texto', primeira.modo === 'ia' && primeira.texto === 'Resposta simulada da IA.' && requisicao.opts.headers.Authorization === 'Bearer chave-falsa-de-teste')
        teste('modelo configurável é enviado à API', requisicao.body.model === 'modelo-teste')
        teste('endpoint padrão usa rota chat completions', requisicao.url === 'https://api.openai.com/v1/chat/completions')
        await IA.responder('Dê um exemplo.', 'grupo:usuario-a')
        teste('histórico mantém contexto da mesma conversa', requisicao.body.messages.some(m => m.role === 'assistant' && m.content === 'Resposta simulada da IA.'))
        await IA.responder('Outra conversa.', 'grupo:usuario-b')
        teste('histórico é isolado entre usuários/conversas', !requisicao.body.messages.some(m => m.content === 'Explique fotossíntese.'))
        IA.limpar('grupo:usuario-a')
        teste('limpar remove apenas o histórico solicitado', !IA._historicos.has('grupo:usuario-a') && IA._historicos.has('grupo:usuario-b'))
        global.fetch = async () => { throw new Error('offline') }
        const indisponivel = await IA.responder('Como está o tempo?', 'teste:offline')
        teste('falha de API aciona fallback local sem propagar exceção', indisponivel.modo === 'fallback' && indisponivel.texto.includes('modo local'))
        process.env.OPENAI_BASE_URL = 'http://exemplo-inseguro.test/v1'
        const urlInsegura = await IA.responder('Teste.', 'teste:url')
        teste('endpoint HTTP externo não é utilizado', urlInsegura.modo === 'fallback')
    } finally {
        global.fetch = fetchOriginal
        if (antigaChave === undefined) delete process.env.OPENAI_API_KEY; else process.env.OPENAI_API_KEY = antigaChave
        if (antigoModelo === undefined) delete process.env.OPENAI_MODEL; else process.env.OPENAI_MODEL = antigoModelo
        if (antigaBase === undefined) delete process.env.OPENAI_BASE_URL; else process.env.OPENAI_BASE_URL = antigaBase
        IA.limpar()
    }
}
