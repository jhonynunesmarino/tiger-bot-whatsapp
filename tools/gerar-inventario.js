// Gera inventário a partir do registro real. Não há meta mínima; falha em nomes duplicados.
const fs = require('fs')
const path = require('path')
const os = require('os')
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bot-inventory-'))
process.chdir(tmp)
const raiz = path.join(__dirname, '..')
const commands = require(path.join(raiz, 'src/commands'))
const lista = commands[Symbol.for('garcom.lista')] || []
const nomes = lista.map((c) => c.name)
const duplicados = nomes.filter((n, i) => nomes.indexOf(n) !== i)
if (duplicados.length) throw new Error(`Comandos duplicados: ${[...new Set(duplicados)].join(', ')}`)
const grupos = new Map()
for (const c of lista) {
  const categoria = c.categoria || 'geral'
  if (!grupos.has(categoria)) grupos.set(categoria, [])
  grupos.get(categoria).push(c)
}
const linhas = ['# Inventário real de comandos', '', `Total: **${lista.length} comandos únicos registrados** em **${grupos.size} categorias**.`, '', 'Aliases não entram na contagem. Fonte de verdade: registro carregado. Não existe meta mínima.', '', '| Categoria | Comandos |', '|---|---:|']
for (const [categoria, itens] of [...grupos].sort((a, b) => a[0].localeCompare(b[0]))) linhas.push(`| ${categoria} | ${itens.length} |`)
for (const [categoria, itens] of [...grupos].sort((a,b)=>a[0].localeCompare(b[0]))) { linhas.push('', '## ' + categoria); for (const item of itens) linhas.push('- ' + item.name + ' — ' + (item.description || 'Sem descrição')) }
linhas.push('', 'Aliases são atalhos e não aumentam o total.', '')
const texto = linhas.join('\n')
fs.writeFileSync(path.join(raiz, 'docs', 'INVENTARIO_COMANDOS_FASE5.md'), texto)
fs.writeFileSync(path.join(raiz, 'docs', 'INVENTARIO_COMANDOS_REGISTRADOS.md'), texto)
console.log(`Inventário atualizado: ${lista.length} comandos únicos em ${grupos.size} categorias.`)
require(path.join(raiz, 'src/lib/store'))._esquecerTudo()
fs.rmSync(tmp, { recursive: true, force: true })
