// Gera o inventário diretamente do registro carregado pelo bot.
const fs = require('fs')
const path = require('path')
const os = require('os')
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bot-inventory-'))
process.chdir(tmp)
const commands = require(path.join(__dirname, '../src/commands'))
const lista = commands[Symbol.for('garcom.lista')] || []
const grupos = new Map()
for (const c of lista) (grupos.get(c.categoria || 'geral') || (grupos.set(c.categoria || 'geral', []), grupos.get(c.categoria || 'geral'))).push(c)
const linhas = ['# Inventário automático de comandos', '', `Total: **${lista.length} comandos únicos registrados**.`, '', 'Aliases não entram na contagem. Este arquivo é gerado por `npm run inventory` a partir de `src/commands/index.js`.', '']
for (const [categoria, itens] of [...grupos].sort((a,b)=>a[0].localeCompare(b[0]))) {
  linhas.push(`## ${categoria} (${itens.length})`, '')
  for (const c of itens.sort((a,b)=>a.name.localeCompare(b.name))) linhas.push(`- **#${c.name}** — ${c.description || 'Sem descrição'} · permissão: ${c.ownerOnly?'dono':c.adminOnly?'admin':c.groupOnly?'grupo':'membro'}`)
  linhas.push('')
}
fs.writeFileSync(path.join(__dirname, '..', 'docs', 'INVENTARIO_COMANDOS_FASE2.md'), linhas.join('\n'))
console.log(`Inventário atualizado: ${lista.length} comandos únicos.`)
require(path.join(__dirname, '../src/lib/store'))._esquecerTudo()
fs.rmSync(tmp, { recursive: true, force: true })
