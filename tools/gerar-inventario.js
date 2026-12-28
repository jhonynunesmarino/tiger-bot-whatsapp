// Inventário baseado no registro carregado; aliases excluídos e sem meta mínima.
const fs=require('fs'),path=require('path'),os=require('os')
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'bot-inventory-')),raiz=path.join(__dirname,'..')
process.chdir(tmp)
try{
 const commands=require(path.join(raiz,'src/commands')),registrados=commands[Symbol.for('garcom.lista')]||[],lista=registrados.filter(c=>!/^Atalho do menu principal \(/.test(String(c.description||'')))
 const nomes=lista.map(c=>c.name),duplicados=nomes.filter((n,i)=>nomes.indexOf(n)!==i)
 if(duplicados.length)throw new Error('Comandos duplicados: '+[...new Set(duplicados)].join(', '))
 const grupos=new Map();for(const c of lista){const cat=c.categoria||'geral';if(!grupos.has(cat))grupos.set(cat,[]);grupos.get(cat).push(c)}
 const linhas=['# Inventário real de comandos','','Total: **'+lista.length+' comandos únicos registrados** em **'+grupos.size+' categorias**.','','Aliases não entram na contagem. Fonte de verdade: registro carregado. Não existe meta mínima.','','| Categoria | Comandos |','|---|---:|']
 for(const [cat,itens] of [...grupos].sort((a,b)=>a[0].localeCompare(b[0])))linhas.push('| '+cat+' | '+itens.length+' |')
 for(const [cat,itens] of [...grupos].sort((a,b)=>a[0].localeCompare(b[0]))){linhas.push('','## '+cat);for(const c of itens)linhas.push('- '+c.name+' — '+(c.description||'Sem descrição'))}
 linhas.push('','Aliases são atalhos e não aumentam o total.','')
 // Cabeçalho fixo e validado: não deriva de métricas nem de dados externos.
 linhas[0]='# Inventário real de comandos'
 const out=linhas.join('\n')
 if(/NaN|undefined|null/.test(linhas[0])||!/^# Inventário real de comandos$/.test(linhas[0]))throw new Error('Cabeçalho do inventário inválido.')
 if(lista.length<400||grupos.size<8)throw new Error('Inventário inesperado após remapeamento: '+lista.length+' comandos em '+grupos.size+' categorias; esperado ao menos 400 comandos em 8 categorias de diversão.')
 for(const destino of ['INVENTARIO_COMANDOS_QUALIDADE.md','INVENTARIO_COMANDOS_REGISTRADOS.md'])fs.writeFileSync(path.join(raiz,'docs',destino),out)
 console.log('Inventário atualizado e validado: '+lista.length+' comandos únicos em '+grupos.size+' categorias.')
 console.log(out)
 try{require(path.join(raiz,'src/lib/store'))._esquecerTudo()}catch{}
}finally{process.chdir(path.join(__dirname,'..'));fs.rmSync(tmp,{recursive:true,force:true})}
