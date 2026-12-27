// Carregador .env mínimo (sem dependência externa). Variáveis do sistema prevalecem.
const fs = require('fs')
const path = require('path')
function carregarEnv(arquivo = path.join(process.cwd(), '.env')) {
  if (!fs.existsSync(arquivo)) return
  for (const linha of fs.readFileSync(arquivo, 'utf8').split(/\r?\n/)) {
    const m = linha.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/)
    if (!m || m[1].startsWith('#') || Object.prototype.hasOwnProperty.call(process.env, m[1])) continue
    let valor = m[2]
    if ((valor.startsWith('"') && valor.endsWith('"')) || (valor.startsWith("'") && valor.endsWith("'"))) valor = valor.slice(1, -1)
    process.env[m[1]] = valor
  }
}
module.exports = { carregarEnv }
