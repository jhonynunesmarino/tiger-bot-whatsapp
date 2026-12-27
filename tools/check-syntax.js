const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')
let checked = 0, errors = 0
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'database', 'dados', 'logs'].includes(entry.name)) continue
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(file)
    else if (entry.isFile() && file.endsWith('.js')) {
      checked++
      const r = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' })
      if (r.status !== 0) { errors++; process.stderr.write(`${file}\n${r.stderr}`) }
    }
  }
}
walk(path.resolve(__dirname, '..'))
console.log(`Sintaxe: ${checked} arquivos verificados; ${errors} erro(s).`)
process.exitCode = errors ? 1 : 0
