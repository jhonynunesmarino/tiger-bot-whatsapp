let iaChat
const getIA = () => iaChat || (iaChat = require('../../lib/ia-chat'))
const ultimo = new Map()
const ESPERA_MS = 5000
module.exports = {
    name: 'ia',
    description: 'Conversa com IA opcional: #ia <pergunta> · #ia limpar · #ia status',
    run: async (_sock, _msg, ctx) => {
        const texto = String(ctx.text || '').trim()
        const acao = texto.toLowerCase()
        const escopo = String(ctx.from) + ':' + String(ctx.senderId)
        if (acao === 'status') {
            const s = getIA().status()
            return ctx.reply(s.configurado
                ? '🤖 IA configurada. Modelo: *' + s.modelo + '*.\nHistórico temporário por usuário e conversa.'
                : '🤖 IA generativa desativada. O bot segue funcionando no modo local. Configure OPENAI_API_KEY no .env para ativar.')
        }
        if (acao === 'limpar') {
            getIA().limpar(escopo)
            return ctx.reply('🧹 Histórico temporário desta conversa apagado.')
        }
        if (!texto) return ctx.reply('🤖 *ASSISTENTE IA*\n\nUse: *' + ctx.prefix + 'ia <sua pergunta>*\n• *' + ctx.prefix + 'ia status* — verifica se a chave opcional está configurada\n• *' + ctx.prefix + 'ia limpar* — apaga o histórico desta conversa\n\nSem chave, o bot usa respostas locais e continua funcionando. Configure OPENAI_API_KEY no .env para habilitar IA generativa. A conversa não é salva em disco.')
        const agora = Date.now(), anterior = ultimo.get(escopo) || 0
        if (agora - anterior < ESPERA_MS) return ctx.reply('⏳ Aguarde alguns segundos antes de perguntar novamente.')
        ultimo.set(escopo, agora)
        if (ultimo.size > 2000) ultimo.clear()
        const r = await getIA().responder(texto, escopo)
        return ctx.reply(r.texto)
    },
    _resetar: () => { ultimo.clear(); getIA().limpar() }
}
