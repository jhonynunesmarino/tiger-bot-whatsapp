// Backup ZIP nativo: sem binário externo/dependência adicional.
const fs = require('fs')
const path = require('path')
const zlib = require('zlib')
const crypto = require('crypto')

const ROOT = process.cwd()
const PASTA = path.join(ROOT, 'database', 'backups')
const DIA = 86400000
const crcTabela = new Uint32Array(256)
for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crcTabela[n] = c >>> 0 }
function crc32(buf) { let c = 0xffffffff; for (const b of buf) c = crcTabela[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }
function dosDate(ts) { const d = new Date(ts); return { time: (d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1), date: ((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate() } }
function walk(dir, prefix, out) {
  if (!fs.existsSync(dir)) return
  for (const ent of fs.readdirSync(dir, {withFileTypes:true})) {
    if (prefix === 'database' && (ent.name === 'nero-qr' || ent.name === 'backups')) continue
    const abs = path.join(dir, ent.name), rel = prefix + '/' + ent.name
    if (ent.isSymbolicLink()) continue
    if (ent.isDirectory()) walk(abs, rel, out)
    else if (ent.isFile()) out.push({name:rel.replace(/\\/g,'/'),data:fs.readFileSync(abs)})
  }
}
function zip(entries) {
  const locals=[], centrals=[]; let offset=0
  const dt=dosDate(Date.now())
  for (const e of entries) {
    const name=Buffer.from(e.name), raw=e.data, packed=zlib.deflateRawSync(raw,{level:6}), crc=crc32(raw)
    const h=Buffer.alloc(30); h.writeUInt32LE(0x04034b50,0); h.writeUInt16LE(20,4); h.writeUInt16LE(0x0800,6); h.writeUInt16LE(8,8); h.writeUInt16LE(dt.time,10); h.writeUInt16LE(dt.date,12); h.writeUInt32LE(crc,14); h.writeUInt32LE(packed.length,18); h.writeUInt32LE(raw.length,22); h.writeUInt16LE(name.length,26)
    locals.push(h,name,packed)
    const c=Buffer.alloc(46); c.writeUInt32LE(0x02014b50,0); c.writeUInt16LE(0x0314,4); c.writeUInt16LE(20,6); c.writeUInt16LE(0x0800,8); c.writeUInt16LE(8,10); c.writeUInt16LE(dt.time,12); c.writeUInt16LE(dt.date,14); c.writeUInt32LE(crc,16); c.writeUInt32LE(packed.length,20); c.writeUInt32LE(raw.length,24); c.writeUInt16LE(name.length,28); c.writeUInt32LE(0,38); c.writeUInt32LE(offset,42)
    centrals.push(c,name); offset += h.length+name.length+packed.length
  }
  const central=Buffer.concat(centrals), body=Buffer.concat(locals), end=Buffer.alloc(22)
  end.writeUInt32LE(0x06054b50,0); end.writeUInt16LE(entries.length,8); end.writeUInt16LE(entries.length,10); end.writeUInt32LE(central.length,12); end.writeUInt32LE(body.length,16)
  return Buffer.concat([body,central,end])
}
function criar(agora=Date.now()) {
  fs.mkdirSync(PASTA,{recursive:true})
  const entries=[]; walk(path.join(ROOT,'dados'),'dados',entries); walk(path.join(ROOT,'database'),'database',entries)
  if (!entries.length) throw new Error('Não há arquivos em dados/ ou database/ para copiar.')
  const nome='backup-'+new Date(agora).toISOString().replace(/[:.]/g,'-')+'-'+crypto.randomBytes(3).toString('hex')+'.zip'
  const destino=path.join(PASTA,nome), tmp=destino+'.tmp'
  fs.writeFileSync(tmp,zip(entries),{flag:'wx'}); fs.renameSync(tmp,destino)
  return {nome,arquivos:entries.length,tamanho:fs.statSync(destino).size}
}
function listar() {
  fs.mkdirSync(PASTA,{recursive:true})
  return fs.readdirSync(PASTA).filter(n=>/^backup-[\w.-]+\.zip$/.test(n)).map(nome=>({nome,mtime:fs.statSync(path.join(PASTA,nome)).mtimeMs,tamanho:fs.statSync(path.join(PASTA,nome)).size})).sort((a,b)=>b.mtime-a.mtime)
}
function reter(n=7) { const lista=listar(), removidos=lista.slice(Math.max(1,Math.min(50,Number(n)||7))); for(const x of removidos) fs.unlinkSync(path.join(PASTA,x.nome)); return removidos.length }
function extrair(buf) {
  let eocd=-1
  for(let i=buf.length-22;i>=Math.max(0,buf.length-65557);i--) if(buf.readUInt32LE(i)===0x06054b50){eocd=i;break}
  if(eocd<0) throw new Error('ZIP inválido: diretório central ausente.')
  const total=buf.readUInt16LE(eocd+10); let p=buf.readUInt32LE(eocd+16); const out=[]
  for(let i=0;i<total;i++){
    if(buf.readUInt32LE(p)!==0x02014b50) throw new Error('ZIP inválido: entrada corrompida.')
    const method=buf.readUInt16LE(p+10), csize=buf.readUInt32LE(p+20), usize=buf.readUInt32LE(p+24), nl=buf.readUInt16LE(p+28), el=buf.readUInt16LE(p+30), cl=buf.readUInt16LE(p+32), local=buf.readUInt32LE(p+42)
    const name=buf.subarray(p+46,p+46+nl).toString('utf8'), lp=local+30+buf.readUInt16LE(local+26)+buf.readUInt16LE(local+28), data=buf.subarray(lp,lp+csize)
    if(name.startsWith('/') || name.split('/').some(x=>x==='..') || !/^(dados|database)\//.test(name) || name.startsWith('database/nero-qr/') || name.startsWith('database/backups/')) throw new Error('ZIP contém caminho não permitido.')
    if(usize>100*1024*1024) throw new Error('Arquivo acima do limite de restauração (100 MB).')
    const raw=method===0?Buffer.from(data):method===8?zlib.inflateRawSync(data):null
    if(!raw || raw.length!==usize || crc32(raw)!==buf.readUInt32LE(p+16)) throw new Error('Compressão, CRC ou tamanho ZIP inválido.')
    out.push({name,data:raw}); p+=46+nl+el+cl
  }
  return out
}
function restaurar(nome) {
  if(!/^backup-[\w.-]+\.zip$/.test(String(nome))) throw new Error('Nome de backup inválido.')
  const arquivo=path.join(PASTA,nome), base=path.resolve(PASTA), real=path.resolve(arquivo)
  if(!real.startsWith(base+path.sep) || !fs.existsSync(real)) throw new Error('Backup não encontrado.')
  const entries=extrair(fs.readFileSync(real))
  // Pré-valida e descompacta tudo antes de tocar no estado atual.
  for(const e of entries){const dest=path.resolve(ROOT,e.name);if(!dest.startsWith(ROOT+path.sep))throw new Error('Caminho de restauração inválido.')}
  const incluidos=new Set(entries.map(e=>path.resolve(ROOT,e.name)))
  // Remove apenas arquivos gerenciados pelo snapshot; preserva sessão e a própria coleção de backups.
  function limpar(dir,prefix){
    if(!fs.existsSync(dir))return
    for(const ent of fs.readdirSync(dir,{withFileTypes:true})){
      if(prefix==='database'&&(ent.name==='nero-qr'||ent.name==='backups'))continue
      const abs=path.join(dir,ent.name)
      if(ent.isDirectory()){limpar(abs,prefix+'/'+ent.name);try{if(!fs.readdirSync(abs).length)fs.rmdirSync(abs)}catch{}}
      else if(ent.isFile()&&!incluidos.has(path.resolve(abs)))fs.unlinkSync(abs)
    }
  }
  limpar(path.join(ROOT,'dados'),'dados');limpar(path.join(ROOT,'database'),'database')
  for(const e of entries){const dest=path.resolve(ROOT,e.name);fs.mkdirSync(path.dirname(dest),{recursive:true});const tmp=dest+'.restore-tmp';fs.writeFileSync(tmp,e.data);fs.renameSync(tmp,dest)}
  return entries.length
}
function lerMeta(){const meta=path.join(PASTA,'ultima.json');try{return JSON.parse(fs.readFileSync(meta,'utf8'))||{}}catch{return {}}}
function retencao(){return Math.max(1,Math.min(50,Number(lerMeta().retencao)||7))}
function definirRetencao(n){const valor=Number(n);if(!Number.isInteger(valor)||valor<1||valor>50)throw new Error('Retenção deve ficar entre 1 e 50.');fs.mkdirSync(PASTA,{recursive:true});const m=lerMeta();m.retencao=valor;fs.writeFileSync(path.join(PASTA,'ultima.json'),JSON.stringify(m));return valor}
function diaria(agora=Date.now()) {
  require('./store').salvarTudo()
  const meta=path.join(PASTA,'ultima.json'); fs.mkdirSync(PASTA,{recursive:true})
  const dados=lerMeta(),ultima=dados.ultima||0
  if(agora-ultima<DIA)return null
  const b=criar(agora); fs.writeFileSync(meta,JSON.stringify({...dados,ultima:agora})); b.removidos=reter(retencao()); return b
}
module.exports={criar,listar,reter,restaurar,diaria,PASTA,extrair,retencao,definirRetencao}
