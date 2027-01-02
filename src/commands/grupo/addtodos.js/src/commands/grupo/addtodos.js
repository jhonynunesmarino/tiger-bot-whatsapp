// Comando #addtodos — envia o link de convite do grupo para os contatos
// de uma mensagem respondida. Nunca adiciona ninguém diretamente ao grupo:
// apenas envia o link de convite por mensagem privada.
// Limites de segurança: no máximo 20 contatos por execução e 2 segundos
// entre envios (RateLimiter de src/lib/rate-limit.js).
const { RateLimiter } = require('../../lib/rate-limit')

const LIMITE_CONTATOS = 20
const INTERVALO_MS = 2000

// Extrai o número do campo TEL do vCard (ex.: "TEL;TYPE=CELL:+55 11 99999-9999").
function extrairNumero(vcard) {
  if (!vcard || typeof vcard !== 'string') return ''
  const tel = vcard.match(/TEL[^:]*:([^\r\n]+)/i)?.[1]
  return (tel || '').replace(/\D/g, '')
}

// Caixa de resumo da execução, no mesmo formato do comando original.
function montarResumo(total, enviados, falhas, limitado) {
  const linhas = [
    '╭━━〔 ADD TODOS 〕━━╮',
    `┃ Contatos: ${total}`,
    `┃ Convites enviados: ${enviados}`,
    `┃ Falhas: ${falhas}`
  ]
  if (limitado) linhas.push(`┃ Limite: ${LIMITE_CONTATOS} contatos por execução`)
  linhas.push('╰━━━━━━━━━━━━━━╯')
  return linhas.join('\n')
}

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function run(sock, msg, ctx) {
  const { reply, isGroup, isBotAdmin, from } = ctx

  // As travas groupOnly/botAdmin do carregador (src/commands/index.js) já
  // barram estes casos antes; as verificações abaixo mantêm as mensagens
  // originais quando o comando é executado diretamente.
  if (!isGroup) return reply('❌ Só funciona em grupos!')
  if (!isBotAdmin) return reply('❌ Preciso ser administrador!')

  const quoted = msg?.message?.extendedTextMessage?.contextInfo?.quotedMessage
  if (!quoted) return reply('❌ Responda à mensagem com os contatos!')

  const contatos = quoted.contactsArrayMessage?.contacts
    || (quoted.contactMessage ? [quoted.contactMessage] : [])
  if (!contatos.length) return reply('❌ Nenhum contato encontrado!')

  const limitado = contatos.length > LIMITE_CONTATOS
  const lista = contatos.slice(0, LIMITE_CONTATOS)

  try {
    const codigo = await sock.groupInviteCode(from)
    const linkGrupo = `https://chat.whatsapp.com/${codigo}`

    // O RateLimiter do repositório foi feito para mensagens automáticas, com
    // intervalo padrão de 30 s; aqui ele é instanciado com o intervalo de
    // 2 s exigido pelo comando, como rede de segurança entre os envios.
    // ctx.delayMs só existe nos testes, para executar sem esperar.
    const intervalo = ctx.delayMs ?? INTERVALO_MS
    const limiter = new RateLimiter({ maxPerHour: LIMITE_CONTATOS, minGapMs: intervalo })

    let enviados = 0
    let falhas = 0

    for (const contato of lista) {
      const numero = extrairNumero(contato.vcard)
      if (!numero || numero.length < 10) {
        falhas++
        continue
      }
      try {
        const espera = limiter.nextAllowedAt() - Date.now()
        if (espera > 0) await esperar(espera)
        if (!limiter.canSend()) {
          falhas++
          continue
        }
        const jid = `${numero}@s.whatsapp.net`
        await sock.sendMessage(jid, {
          text: `Olá! Você tem um convite para nosso grupo:\n\n${linkGrupo}\n\nSe quiser participar, seja bem-vindo!`
        })
        limiter.record()
        enviados++
        await esperar(intervalo)
      } catch (err) {
        falhas++
      }
    }

    return reply(montarResumo(contatos.length, enviados, falhas, limitado))
  } catch (err) {
    console.error(err)
    return reply('❌ Erro ao obter o link do grupo!')
  }
}

module.exports = {
  name: 'addtodos',
  aliases: [],
  description: 'Envia o link de convite do grupo para os contatos da mensagem respondida (máx. 20 por vez).',
  categoria: 'grupo',
  groupOnly: true,
  botAdmin: true,
  run
}

// Utilitários exportados para os testes (tests/t_addtodos.js).
module.exports.extrairNumero = extrairNumero
module.exports.montarResumo = montarResumo
module.exports.LIMITE_CONTATOS = LIMITE_CONTATOS
module.exports.INTERVALO_MS = INTERVALO_MS

// fim.
