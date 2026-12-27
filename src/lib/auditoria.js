// Log operacional sem conteúdo de mensagens, números, JIDs ou identificadores pessoais.
const fs = require('fs')
const path = require('path')
const pasta = path.join(process.cwd(), 'logs')
function registrar({ comando, categoria, grupo }) {
  try {
    fs.mkdirSync(pasta, { recursive: true })
    const linha = JSON.stringify({ at: new Date().toISOString(), event: 'command', command: String(comando).slice(0, 48), category: String(categoria).slice(0, 32), scope: grupo ? 'group' : 'private' }) + '\n'
    fs.appendFileSync(path.join(pasta, 'commands.log'), linha, { mode: 0o600 })
  } catch (e) { console.error('[audit-log]', e.message) }
}
module.exports = { registrar }
