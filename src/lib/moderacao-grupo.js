const fs=require('fs')
const path=require('path')
const file=path.join(process.cwd(),'dados','moderacao-grupos.json')
let db={};try{db=JSON.parse(fs.readFileSync(file,'utf8'))||{}}catch{}
const memory=new Map()
const defaults=()=>({advertencias:{},flood:{ativo:false,limite:5,janelaMs:10000},palavras:{ativo:false,lista:[]},despedida:false,mensagemSaida:'',transferencia:{ativo:false,punicao:'advertir'}})
const grupo=id=>{const g=db[id]||(db[id]={});const d=defaults();g.advertencias ||= {};g.flood ||= d.flood;g.palavras ||= d.palavras;g.palavras.lista ||= [];if(typeof g.despedida!=='boolean')g.despedida=false;if(typeof g.mensagemSaida!=='string')g.mensagemSaida='';if(!g.transferencia||typeof g.transferencia!=='object')g.transferencia={ativo:false,punicao:'advertir'};if(typeof g.transferencia.ativo!=='boolean')g.transferencia.ativo=false;if(!['advertir','remover'].includes(g.transferencia.punicao))g.transferencia.punicao='advertir';return g}
const save=()=>{fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file+'.tmp',JSON.stringify(db,null,2));fs.renameSync(file+'.tmp',file)}
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
function adicionarAdvertencia(id,alvo){const g=grupo(id),n=Math.min(3,(g.advertencias[alvo]||0)+1);g.advertencias[alvo]=n;save();return n}
function zerarAdvertencias(id,alvo){const g=grupo(id);if(alvo)delete g.advertencias[alvo];else g.advertencias={};save()}
function quantidadeAdvertencias(id,alvo){return grupo(id).advertencias[alvo]||0}
function configurarFlood(id,ativo,limite=5,janela=10){if(!Number.isInteger(limite)||limite<3||limite>12||!Number.isInteger(janela)||janela<5||janela>60)return false;grupo(id).flood={ativo,limite,janelaMs:janela*1000};save();return true}
function configurarPalavras(id,ativo){grupo(id).palavras.ativo=ativo;save()}
function editarPalavra(id,acao,palavra){const g=grupo(id),p=norm(palavra).trim();if(!p||p.length>40||/[\r\n]/.test(p))return false;if(acao==='adicionar'){if(!g.palavras.lista.includes(p))g.palavras.lista.push(p)}else if(acao==='remover')g.palavras.lista=g.palavras.lista.filter(x=>x!==p);else return false;save();return true}
function configurarTransferencia(id,ativo,punicao){const g=grupo(id);if(typeof ativo==='boolean')g.transferencia.ativo=ativo;if(punicao!==undefined){if(!['advertir','remover'].includes(punicao))return false;g.transferencia.punicao=punicao}save();return {...g.transferencia}}
function obterTransferencia(id){return {...grupo(id).transferencia}}
function transferenciaAtiva(id){return grupo(id).transferencia.ativo===true}
function configurarDespedida(id,ativo,texto){const g=grupo(id);g.despedida=ativo;if(texto&&texto.trim())g.mensagemSaida=texto.trim().slice(0,500);save()}
function temProtecao(id){const g=grupo(id);return g.flood.ativo||g.palavras.ativo}
async function aoMensagem(sock,msg,ctx){if(ctx.isAdmin||ctx.isDono)return false;const g=grupo(ctx.from),now=Date.now(),key=ctx.from+':'+ctx.senderId;let reason='';if(g.palavras.ativo&&g.palavras.lista.some(p=>norm(ctx.body).includes(p)))reason='palavra';if(!reason&&g.flood.ativo){const a=(memory.get(key)||[]).filter(t=>now-t<=g.flood.janelaMs);a.push(now);memory.set(key,a);if(a.length>=g.flood.limite){reason='flood';memory.set(key,[])}}if(!reason)return false;try{await sock.sendMessage(msg.key.remoteJid,{delete:msg.key})}catch{};try{await sock.sendMessage(msg.key.remoteJid,{text:reason==='palavra'?'🚫 Mensagem removida: palavra bloqueada.':'🌊 Mensagem removida: limite anti-flood atingido.'})}catch{};return true}
async function aoSair(sock,ev){if(ev?.action!=='remove'||!ev.id)return;const g=grupo(ev.id);if(!g.despedida)return;const js=(ev.participants||[]).map(p=>typeof p==='string'?p:p.id).filter(Boolean).slice(0,5);if(!js.length)return;let nome='grupo';try{nome=(await sock.groupMetadata(ev.id)).subject||nome}catch{};const mentions=js.map(j=>'@'+j.split('@')[0].split(':')[0]);const text=(g.mensagemSaida||'👋 {nome} saiu do grupo {grupo}.').replace('{nome}',mentions.join(' ')).replace('{grupo}',nome);await sock.sendMessage(ev.id,{text,mentions:js})}
module.exports={grupo,temProtecao,adicionarAdvertencia,zerarAdvertencias,quantidadeAdvertencias,configurarFlood,configurarPalavras,editarPalavra,configurarDespedida,configurarTransferencia,obterTransferencia,transferenciaAtiva,aoMensagem,aoSair}