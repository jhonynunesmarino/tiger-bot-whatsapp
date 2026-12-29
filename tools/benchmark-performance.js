const { spawnSync } = require('child_process')
const path = require('path')
const roots = process.argv.slice(2).map(p => path.resolve(p))
if (roots.length < 2) throw new Error('Uso: node tools/benchmark-performance.js <baseline> <candidato>')
const code = "const path=require('path'),os=require('os'),fs=require('fs')\nconst root=process.argv[1],dir=fs.mkdtempSync(path.join(os.tmpdir(),'tiger-perf-'));process.chdir(dir)\nconst start=process.hrtime.bigint()\nconst handler=require(path.join(root,'handler.js'))\nconst startupMs=Number(process.hrtime.bigint()-start)/1e6\nconst sock={user:{id:'5500000000000:1@s.whatsapp.net'},sendMessage:async()=>({})}\nconst msg=i=>({key:{remoteJid:'5511999999999@s.whatsapp.net',id:'perf-'+i,fromMe:false},messageTimestamp:Math.floor(Date.now()/1000),message:{conversation:'#ping'}})\n;(async()=>{for(let i=0;i<30;i++)await handler(sock,msg(i));const n=200,t=process.hrtime.bigint();for(let i=30;i<30+n;i++)await handler(sock,msg(i));const avgMs=Number(process.hrtime.bigint()-t)/1e6/n;const burstN=5000,bt=process.hrtime.bigint();for(let i=230;i<230+burstN;i++)await handler(sock,msg(i));const burstMs=Number(process.hrtime.bigint()-bt)/1e6;const burstAvgMs=burstMs/burstN;const rssMb=process.memoryUsage().rss/1024/1024;console.log(JSON.stringify({startupMs:Number(startupMs.toFixed(2)),pingAvgMs:Number(avgMs.toFixed(3)),burstAvgMs:Number(burstAvgMs.toFixed(3)),burstMsgPerSec:Math.round(burstN/(burstMs/1000)),rssMb:Number(rssMb.toFixed(2))}));fs.rmSync(dir,{recursive:true,force:true})})().catch(e=>{console.error(e);process.exit(1)})"
function run(root) {
  const r = spawnSync(process.execPath, ['-e', code, root], { cwd: root, encoding: 'utf8', timeout: 120000 })
  if (r.status !== 0) throw new Error('Benchmark falhou em ' + root + ': ' + (r.stderr || r.stdout))
  const line = r.stdout.trim().split(/\r?\n/).reverse().find(x => x.startsWith('{'))
  if (!line) throw new Error('Sem resultado de benchmark em ' + root + ': ' + r.stdout)
  return JSON.parse(line)
}
const [baseline,candidato] = roots.map(run)
const pct = (a,b) => a ? Number(((b-a)/a*100).toFixed(1)) : null
console.log(JSON.stringify({ baseline, candidato, variacaoPercentual: { startup:pct(baseline.startupMs,candidato.startupMs), pingMedio:pct(baseline.pingAvgMs,candidato.pingAvgMs), memoria:pct(baseline.rssMb,candidato.rssMb) } }, null, 2))
