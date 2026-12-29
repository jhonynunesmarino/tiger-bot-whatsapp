const { teste, secao } = require('./_helpers')
const M = require('../src/lib/moderacao-grupo')

module.exports = async function (handler) {
    secao('Proteção contra transferência de grupo e links em pagamento')
    const grupo = '120363077700001@g.us'
    const bot = '5511999999999@s.whatsapp.net'
    const participante = '5511888888888@s.whatsapp.net'
    const admins = [ { id: bot, admin: 'admin' }, { id: participante, admin: null } ]
    const criarSock = (lista = admins) => {
        const chamadas = { mensagens: [], remocoes: [] }
        return {
            chamadas,
            user: { id: bot },
            groupMetadata: async () => ({ participants: lista }),
            sendMessage: async (jid, payload) => { chamadas.mensagens.push({ jid, payload }); return {} },
            groupParticipantsUpdate: async (jid, jids, acao) => { chamadas.remocoes.push({ jid, jids, acao }); return [] }
        }
    }
    const msg = (id, message, sender = participante) => ({
        key: { remoteJid: grupo, participant: sender, id, fromMe: false },
        message
    })

    M.configurarTransferencia(grupo, true, 'advertir')
    const linksRepetidos = 'TRANSFERÊNCIA DE GRUPO\nhttps://chat.whatsapp.com/AbCdEfGhIjKl\nhttps://chat.whatsapp.com/AbCdEfGhIjKl\nhttps://chat.whatsapp.com/AbCdEfGhIjKl\nesse grupo será apagado, entre no novo grupo'
    const s1 = criarSock()
    await handler(s1, msg('transfer-texto-1', { conversation: linksRepetidos }))
    teste('remove mensagem comum com frase de transferência e convite repetido', s1.chamadas.mensagens.some(x => x.payload.delete?.id === 'transfer-texto-1'))

    const s2 = criarSock()
    await handler(s2, msg('transfer-pagamento-1', {
        requestPaymentMessage: {
            currencyCodeIso4217: 'BRL',
            noteMessage: { extendedTextMessage: { text: 'TRANSFERÊNCIA DE GRUPO\nhttps://chat.whatsapp.com/AbCdEfGhIjKl' } }
        }
    }))
    teste('detecta e apaga convite dentro da nota de mensagem de pagamento, mesmo com um link', s2.chamadas.mensagens.some(x => x.payload.delete?.id === 'transfer-pagamento-1'))

    const s3 = criarSock()
    await handler(s3, msg('transfer-admin-1', {
        requestPaymentMessage: { noteMessage: { text: 'TRANSFERÊNCIA DE GRUPO https://chat.whatsapp.com/AbCdEfGhIjKl' } }
    }, participante),)
    // Este remetente não é admin no primeiro conjunto; a proteção deve ter agido.
    teste('mensagem de pagamento gera aviso após tentativa de exclusão', s3.chamadas.mensagens.some(x => typeof x.payload.text === 'string' && x.payload.text.includes('PROTEÇÃO CONTRA TRANSFERÊNCIA')))

    const grupoAdmins = '120363077700004@g.us'
    M.configurarTransferencia(grupoAdmins, true, 'advertir')
    const s4 = criarSock([{ id: bot, admin: 'admin' }, { id: participante, admin: 'admin' }])
    await handler(s4, {
        key: { remoteJid: grupoAdmins, participant: participante, id: 'transfer-admin-2', fromMe: false },
        message: { requestPaymentMessage: { noteMessage: { text: 'https://chat.whatsapp.com/AbCdEfGhIjKl' } } }
    })
    teste('administradores ficam isentos da punição automática', s4.chamadas.mensagens.length === 0 && s4.chamadas.remocoes.length === 0)

    const outro = '120363077700002@g.us'
    M.configurarTransferencia(outro, true, 'remover')
    const s5 = criarSock()
    await handler(s5, {
        key: { remoteJid: outro, participant: participante, id: 'transfer-remove-1', fromMe: false },
        message: { requestPaymentMessage: { noteMessage: { text: 'Convite https://chat.whatsapp.com/AbCdEfGhIjKl' } } }
    })
    teste('punição configurada como remover expulsa o autor do grupo', s5.chamadas.remocoes.some(x => x.acao === 'remove' && x.jids.includes(participante)), JSON.stringify({config: M.obterTransferencia(outro), mensagens: s5.chamadas.mensagens, remocoes: s5.chamadas.remocoes}))

    const neutro = '120363077700003@g.us'
    M.configurarTransferencia(neutro, true, 'advertir')
    const s6 = criarSock()
    await handler(s6, {
        key: { remoteJid: neutro, participant: participante, id: 'transfer-normal-1', fromMe: false },
        message: { conversation: 'Confira o convite oficial: https://chat.whatsapp.com/AbCdEfGhIjKl' }
    })
    teste('link isolado em conversa comum não dispara a proteção especial', s6.chamadas.mensagens.length === 0)
}
