const fs=require('fs'),os=require('os'),path=require('path')
const Module=require('module')
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'))
const nodeModules=path.join(__dirname,'..','node_modules')
process.env.NODE_PATH=[nodeModules,process.env.NODE_PATH||''].filter(Boolean).join(path.delimiter)
Module._initPaths()
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'tiger-registro-')),old=process.cwd(),log=console.log
try{
 process.chdir(tmp);console.log=()=>{}
 const commands=require(path.join(root,'src/commands')),lista=(commands[Symbol.for('garcom.lista')]||[]).filter(c=>!/^Atalho do menu principal \(/.test(String(c.description||'')))
 const rows=lista.map(c=>({name:c.name,category:c.categoria||'geral',description:c.description||''}))
 try{require(path.join(root,'src/lib/store'))._esquecerTudo()}catch{}
 process.stdout.write(JSON.stringify(rows))
}finally{console.log=log;process.chdir(old);fs.rmSync(tmp,{recursive:true,force:true})}
