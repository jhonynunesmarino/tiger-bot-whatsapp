// Mede o caminho de pesquisa do #play com provedor determinístico de 12 ms.
// O teste isola a latência de consulta/código do bot, sem depender do YouTube/rede.
const { spawnSync } = require('child_process')
const path = require('path')
const roots = process.argv.slice(2).map((p) => path.resolve(p))
if (roots.length < 2) throw new Error('Uso: node tools/benchmark-play.js <baseline> <candidato>')

const code = String.raw`
const path=require('path'),os=require('os'),fs=require('fs')
const root=process.argv[1],tmp=fs.mkdtempSync(path.join(os.tmpdir(),'tiger-play-bench-'));process.chdir(tmp)
const [play]=require(path.join(root,'src/commands/utilidades/play.js'))
let chamadas=0
play.buscador=async(q)=>{chamadas++;await new Promise(r=>setTimeout(r,12));return [{id:'abcdefghijk',titulo:'Benchmark',canal:'Teste',duracao:120,views:10}]}
const sock={sendMessage:async()=>({})}
const amostrasFrias=[],amostrasQuentes=[]
;(async()=>{
 for(let i=0;i<15;i++){
  const termo='consulta de benchmark '+i
  const ctx={from:'5511999999999@s.whatsapp.net',senderId:'usuario-'+i,text:termo,prefix:'#',args:[],reply:async()=>{}}
  let t=process.hrtime.bigint();await play.run(sock,{},ctx);amostrasFrias.push(Number(process.hrtime.bigint()-t)/1e6)
  const ctx2={...ctx,senderId:'usuario-quente-'+i}
  t=process.hrtime.bigint();await play.run(sock,{},ctx2);amostrasQuentes.push(Number(process.hrtime.bigint()-t)/1e6)
 }
 const media=a=>a.reduce((x,y)=>x+y,0)/a.length
 console.log(JSON.stringify({coldAvgMs:+media(amostrasFrias).toFixed(3),warmAvgMs:+media(amostrasQuentes).toFixed(3),providerCalls:chamadas,samples:15}))
 fs.rmSync(tmp,{recursive:true,force:true})
})().catch(e=>{console.error(e);process.exit(1)})
`
function run(root){
 const r=spawnSync(process.execPath,['-e',code,root],{cwd:root,encoding:'utf8',timeout:120000})
 if(r.status!==0)throw new Error('Benchmark #play falhou em '+root+': '+(r.stderr||r.stdout))
 const line=r.stdout.trim().split(/\\r?\\n/).reverse().find(x=>x.startsWith('{'))
 if(!line)throw new Error('Sem resultado #play em '+root+': '+r.stdout)
 return JSON.parse(line)
}
const [baseline,candidato]=roots.map(run)
const pct=(a,b)=>a?Number(((b-a)/a*100).toFixed(1)):null
console.log(JSON.stringify({baseline,candidato,variacaoPercentual:{
 coldAvgMs:pct(baseline.coldAvgMs,candidato.coldAvgMs),
 warmAvgMs:pct(baseline.warmAvgMs,candidato.warmAvgMs),
 chamadasProvedor:candidato.providerCalls-baseline.providerCalls
}},null,2))
