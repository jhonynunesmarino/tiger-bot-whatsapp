const fs = require('fs'), path = require('path')
const { teste, secao } = require('./_helpers')
module.exports = async (_handler, RAIZ) => {
  secao('v1 — configuração e privacidade')
  const env = require(path.join(RAIZ, 'src/lib/env'))
  const arquivo = path.join(process.cwd(), '.env.test')
  fs.writeFileSync(arquivo, 'BOT_PREFIX=!\nBOT_OWNERS="5511999999999,5521999999999"\n')
  const antes = { p: process.env.BOT_PREFIX, o: process.env.BOT_OWNERS }
  delete process.env.BOT_PREFIX; delete process.env.BOT_OWNERS
  env.carregarEnv(arquivo)
  teste('.env carrega prefixo e donos', process.env.BOT_PREFIX === '!' && process.env.BOT_OWNERS === '5511999999999,5521999999999')
  process.env.BOT_PREFIX = antes.p; process.env.BOT_OWNERS = antes.o
  fs.rmSync(arquivo, { force: true })
  const audit = require(path.join(RAIZ, 'src/lib/auditoria'))
  audit.registrar({ comando: 'ping', categoria: 'utilidades', grupo: true })
  const log = fs.readFileSync(path.join(process.cwd(), 'logs', 'commands.log'), 'utf8')
  teste('log registra evento sem telefone/JID/conteúdo', log.includes('"command":"ping"') && !/5511|@s\.whatsapp\.net|"body"|"message"/.test(log))
  const cfg = JSON.parse(fs.readFileSync(path.join(RAIZ, 'configurações', 'configurações.json'), 'utf8'))
  teste('configuração distribuída não contém número real nem Pix', cfg.numerodono.every(n => /^5500000000000$|^0+$/.test(n)) && cfg.pix === '')
}
