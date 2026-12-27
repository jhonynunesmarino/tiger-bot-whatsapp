// Gera inventário a partir do registro real. Falha se houver duplicatas ou menos de 2.400 comandos.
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
if (lista.length < 2400) throw new Error(`Meta da Fase 4 não atingida: ${lista.length}/2400 comandos.`)
const grupos = new Map()
for (const c of lista) {
  const categoria = c.categoria || 'geral'
  if (!grupos.has(categoria)) grupos.set(categoria, [])
  grupos.get(categoria).push(c)
}
const linhas = ['# Inventário automático de comandos — Fase 4', '', `Total: **${lista.length} comandos únicos registrados** em **${grupos.size} categorias**.`, '', 'Aliases não entram na contagem. Gerado por `npm run inventory` a partir de `src/commands/index.js`. O processo falha se houver nomes duplicados ou menos de 2.400 comandos.', '', '| Categoria | Comandos |', '|---|---:|']
for (const [categoria, itens] of [...grupos].sort((a, b) => a[0].localeCompare(b[0]))) linhas.push(`| ${categoria} | ${itens.length} |`)
linhas.push('', 'O registro carregado em `src/commands/index.js` é a fonte de verdade para os nomes e aliases. A listagem nominal completa é composta diretamente pelo registro carregado; aliases são resolvidos pelo carregador e não somados como comandos distintos.', '')
const texto = linhas.join('\n')
fs.writeFileSync(path.join(raiz, 'docs', 'INVENTARIO_COMANDOS_FASE4.md'), texto)
fs.writeFileSync(path.join(raiz, 'docs', 'INVENTARIO_COMANDOS_REGISTRADOS.md'), texto)
console.log(`Inventário atualizado: ${lista.length} comandos únicos em ${grupos.size} categorias.`)
require(path.join(raiz, 'src/lib/store'))._esquecerTudo()
fs.rmSync(tmp, { recursive: true, force: true })
