// Testes do comando #addtodos (src/commands/grupo/addtodos.js).
// Cobrem a extração do número do vCard, o resumo e a execução com limite.
const path = require('path')

module.exports = async (_handler, RAIZ, { tmp }) => {
  const { teste, secao, criarSock } = require('./_helpers')
  const req = (p) => require(path.join(RAIZ, p))
  const A = req('src/commands/grupo/addtodos')

  const GRUPO = '120363000000000000@g.us'
  const contato = (vcard) => ({ vcard })
  const msgCom = (quotedMessage) => ({
    key: { remoteJid: GRUPO, participant: '5511999999999@s.whatsapp.net', id: 'ADD1' },
    pushName: 'Teste',
    message: { extendedTextMessage: { text: '#addtodos', contextInfo: { quotedMessage } } }
  })
  const montarCtx = (overrides = {}) => {
    const respostas = []
    return {
      ctx: {
        reply: async (t) => { respostas.push(t); return t },
        isGroup: true,
        isBotAdmin: true,
        isAdmin: true,
        from: GRUPO,
        sender: '5511999999999@s.whatsapp.net',
        senderId: '5511999999999@s.whatsapp.net',
        msg: null,
        sock: null,
        delayMs: 0,
        ...overrides
      },
      respostas
    }
  }
  const montarSock = (overrides = {}) => {
    const base = criarSock()
    return Object.assign(base, {
      groupInviteCode: async () => 'ABCDEF123456',
      ...overrides
    })
  }

  secao('#addtodos — metadados do comando')
  teste('nome é addtodos', A.name === 'addtodos')
  teste('sem aliases', Array.isArray(A.aliases) && A.aliases.length === 0)
  teste('categoria grupo', A.categoria === 'grupo')
  teste('só em grupos (groupOnly)', A.groupOnly === true)
  teste('exige bot admin (botAdmin)', A.botAdmin === true)
  teste('exporta run como função', typeof A.run === 'function')

  secao('#addtodos — extração do número do vCard')
  teste('extrai número com DDI/DDD e formatação', A.extrairNumero('BEGIN:VCARD\nVERSION:3.0\nFN:Fulano\nTEL;TYPE=CELL:+55 11 99999-8888\nEND:VCARD') === '5511999998888')
  teste('extrai número sem formatação', A.extrairNumero('BEGIN:VCARD\nTEL:+5511987654321\nEND:VCARD') === '5511987654321')
  teste('ignora campo que não é TEL', A.extrairNumero('BEGIN:VCARD\nEMAIL:fulano@exemplo.com\nEND:VCARD') === '')
  teste('vCard ausente retorna vazio', A.extrairNumero(undefined) === '')

  secao('#addtodos — resumo')
  const resumo = A.montarResumo(3, 2, 1, false)
  teste('resumo traz total, enviados e falhas', resumo.includes('Contatos: 3') && resumo.includes('Convites enviados: 2') && resumo.includes('Falhas: 1'))
  teste('resumo avisa o limite quando há mais contatos', A.montarResumo(25, 20, 0, true).includes('Limite: 20 contatos por execução'))

  secao('#addtodos — execução')
  const sock = montarSock()
  const { ctx, respostas } = montarCtx()
  const msg = msgCom({ contactsArrayMessage: { contacts: [contato('BEGIN:VCARD\nTEL:+5511911111111\nEND:VCARD'), contato('BEGIN:VCARD\nTEL:+5511922222222\nEND:VCARD'), contato('BEGIN:VCARD\nFN:Sem telefone\nEND:VCARD')] } })
  await A.run(sock, msg, ctx)
  teste('envia o convite só para os contatos com número válido', sock.enviados.length === 2)
  teste('envia para o JID certo', sock.enviados.every((e) => /^\d+@s\.whatsapp\.net$/.test(e.jid)))
  teste('mensagem contém o link de convite do grupo', sock.enviados.every((e) => e.text.includes('https://chat.whatsapp.com/ABCDEF123456')))
  teste('resumo final: 3 contatos, 2 enviados, 1 falha', respostas.length === 1 && respostas[0].includes('Contatos: 3') && respostas[0].includes('Convites enviados: 2') && respostas[0].includes('Falhas: 1'))

  secao('#addtodos — limite de 20 contatos')
  const muitos = Array.from({ length: 25 }, (_, i) => contato(`BEGIN:VCARD\nTEL:+55119000000${String(i).padStart(2, '0')}\nEND:VCARD`))
  const sock2 = montarSock()
  const c2 = montarCtx()
  await A.run(sock2, msgCom({ contactsArrayMessage: { contacts: muitos } }), c2.ctx)
  teste('envia no máximo 20 convites', sock2.enviados.length === 20)
  teste('resumo avisa o limite de 20', c2.respostas[0].includes('Limite: 20 contatos por execução'))

  secao('#addtodos — travas e erros')
  const c3 = montarCtx({ isGroup: false })
  await A.run(montarSock(), msgCom({ contactsArrayMessage: { contacts: [] } }), c3.ctx)
  teste('fora de grupo avisa que só funciona em grupos', c3.respostas[0] === '❌ Só funciona em grupos!')
  const c4 = montarCtx({ isBotAdmin: false })
  await A.run(montarSock(), msgCom({ contactsArrayMessage: { contacts: [] } }), c4.ctx)
  teste('sem bot admin avisa que precisa ser administrador', c4.respostas[0] === '❌ Preciso ser administrador!')
  const c5 = montarCtx()
  await A.run(montarSock(), { key: { remoteJid: GRUPO }, message: { conversation: '#addtodos' } }, c5.ctx)
  teste('sem mensagem respondida pede os contatos', c5.respostas[0] === '❌ Responda à mensagem com os contatos!')
  const c6 = montarCtx()
  await A.run(montarSock(), msgCom({ conversation: 'oi' }), c6.ctx)
  teste('mensagem respondida sem contatos avisa', c6.respostas[0] === '❌ Nenhum contato encontrado!')
  const c7 = montarCtx()
  const sockErro = montarSock({ groupInviteCode: async () => { throw new Error('sem link') } })
  await A.run(sockErro, msgCom({ contactMessage: contato('BEGIN:VCARD\nTEL:+5511911111111\nEND:VCARD') }), c7.ctx)
  teste('erro no link do grupo é informado', c7.respostas[0] === '❌ Erro ao obter o link do grupo!')
  const c8 = montarCtx()
  const s8 = montarSock()
  await A.run(s8, msgCom({ contactMessage: contato('BEGIN:VCARD\nTEL:+5511911111111\nEND:VCARD') }), c8.ctx)
  teste('contato único (contactMessage) também é aceito', s8.enviados.length === 1)
}
