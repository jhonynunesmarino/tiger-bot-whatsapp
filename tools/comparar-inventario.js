const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process')
const root=path.join(__dirname,'..'),baseline=process.argv[2]
if(!baseline)throw new Error('Uso: node tools/comparar-inventario.js <diretorio-main>')
const exportador=path.join(__dirname,'exportar-registro.js')
const ler=r=>JSON.parse(execFileSync(process.execPath,[exportador,r],{encoding:'utf8',maxBuffer:30*1024*1024}))
const antigo=ler(baseline),atual=ler(root),oldMap=new Map(antigo.map(x=>[x.name,x])),newMap=new Map(atual.map(x=>[x.name,x]))
const removidos=[...oldMap.keys()].filter(n=>!newMap.has(n)).sort(),novos=[...newMap.keys()].filter(n=>!oldMap.has(n)).sort(),retidos=[...newMap.keys()].filter(n=>oldMap.has(n))
const porCategoria=new Map();for(const n of removidos){const cat=oldMap.get(n).category;porCategoria.set(cat,(porCategoria.get(cat)||0)+1)}
const linhas=['# Relatório de correção de qualidade — comparação com main','',`- Base (main): **${oldMap.size} comandos únicos**`,`- Removidos: **${removidos.length} comandos únicos**`,`- Novos nesta correção: **${novos.length} comandos únicos**`,`- Mantidos: **${retidos.length} comandos únicos**`,`- Total final real: **${newMap.size} comandos únicos**`,'','## Removidos por categoria','','| Categoria de origem | Removidos |','|---|---:|']
for(const [cat,n] of [...porCategoria].sort((a,b)=>a[0].localeCompare(b[0])))linhas.push(`| ${cat} | ${n} |`)
linhas.push('','## Novos comandos','')
for(const n of novos){const x=newMap.get(n);linhas.push(`- **${n}** — ${x.description||'Sem descrição'}`)}
linhas.push('','## Nomes removidos','',removidos.join(', ')||'Nenhum.','')
fs.writeFileSync(path.join(root,'docs','RELATORIO_CORRECAO_QUALIDADE.md'),linhas.join('\n'))
console.log(`BASELINE_COMMANDS=${oldMap.size}`)
console.log(`REMOVED_COMMANDS=${removidos.length}`)
console.log(`NEW_COMMANDS=${novos.length}`)
console.log(`RETAINED_COMMANDS=${retidos.length}`)
console.log(`FINAL_COMMANDS=${newMap.size}`)
console.log('REMOVED_BY_CATEGORY='+JSON.stringify(Object.fromEntries([...porCategoria].sort((a,b)=>a[0].localeCompare(b[0])))))\nconsole.log('NEW_COMMANDS_LIST=')
for(const n of novos){const x=newMap.get(n);console.log(`- ${n}: ${x.description||'Sem descrição'}`)}
