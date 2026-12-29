const fs=require('fs'),path=require('path'),crypto=require('crypto')
const {criarStore}=require('./store')
const A=require('./aluguel')
const configPath=path.join(process.cwd(),'configurações','configurações.json')
const db=criarStore('pagamentos',{pedidos:{},premium:{},precos:{},migracoes:{}})
const DIA=86400000
// Migração idempotente: os direitos de grupo já vivem no store compartilhado
// usado pelo plano novo; migra apenas configurações antigas que ainda faltarem.
function migrarConfiguracaoLegada(){
 const m=db.data.migracoes||(db.data.migracoes={})
 if(m.aluguelV1)return
 let alterou=false
 let cfg
 try{cfg=configAtual()}catch{return}
 if(!cfg.pix&&A.db.data.pix){cfg.pix=String(A.db.data.pix).trim().slice(0,160);const tmp=configPath+'.tmp';fs.writeFileSync(tmp,JSON.stringify(cfg,null,2)+'\n');fs.renameSync(tmp,configPath)}
 db.data.precos=db.data.precos||{}
 if(!db.data.precos.aluguel&&A.db.data.preco){db.data.precos.aluguel=String(A.db.data.preco).slice(0,80);alterou=true}
 m.aluguelV1={em:Date.now(),licencasGrupoMantidas:true}
 alterou=true
 if(alterou)db.salvarAgora()
}
migrarConfiguracaoLegada()
const idNovo=()=> 'P'+Date.now().toString(36).toUpperCase()+crypto.randomBytes(2).toString('hex').toUpperCase()
function configAtual(){return JSON.parse(fs.readFileSync(configPath,'utf8'))}
function configurarPix(chave){
 const c=configAtual();c.pix=String(chave||'').trim().slice(0,160)
 const tmp=configPath+'.tmp';fs.writeFileSync(tmp,JSON.stringify(c,null,2)+'\n');fs.renameSync(tmp,configPath);return c.pix
}
function pix(){migrarConfiguracaoLegada();return String(configAtual().pix||process.env.BOT_PIX||'').trim()}
function criarPedido({usuario,chat,tipo='premium',dias=30,nome='Usuário'}){
 if(!['premium','aluguel'].includes(tipo))throw new Error('Plano inválido.')
 if(!Number.isInteger(Number(dias))||Number(dias)<1||Number(dias)>365)throw new Error('Prazo deve ser de 1 a 365 dias.')
 if(tipo==='aluguel'&&!String(chat||'').endsWith('@g.us'))throw new Error('O plano aluguel deve ser contratado dentro do grupo.')
 if(tipo==='premium'&&String(chat||'').endsWith('@g.us'))throw new Error('O premium pessoal deve ser contratado no privado.')
 const id=idNovo();db.data.pedidos[id]={id,usuario:String(usuario),chat:String(chat),tipo,dias:Number(dias),nome:String(nome).slice(0,60),estado:'aguardando_comprovante',criado:Date.now(),comprovante:null}
 db.salvar();return db.data.pedidos[id]
}
function anexarComprovante(id,usuario,midia){
 const p=db.data.pedidos[id];if(!p||p.estado!=='aguardando_comprovante')return false
 if(p.usuario!==String(usuario))return false
 p.estado='aguardando_aprovacao';p.comprovante={tipo:midia.tipo||'imagem',mensagem:midia.mensagem||'',recebido:Date.now()};db.salvar();return p
}
function aprovar(id,agora=Date.now()){
 const p=db.data.pedidos[id];if(!p||p.estado!=='aguardando_aprovacao')return null
 if(p.tipo==='aluguel'){
  if(!A.liberar(p.chat,String(p.dias),p.nome,agora))throw new Error('Não foi possível ativar a licença do grupo.')
 }else{
  const atual=db.data.premium[p.usuario]
  const base=atual?.ate&&atual.ate>agora?atual.ate:agora
  db.data.premium[p.usuario]={ate:base+p.dias*DIA,nome:p.nome,avisouVespera:false,avisouFim:false}
 }
 p.estado='aprovado';p.aprovado=agora;db.salvar();return p
}
function recusar(id,motivo='Comprovante não confirmado'){
 const p=db.data.pedidos[id];if(!p||!['aguardando_aprovacao','aguardando_comprovante'].includes(p.estado))return null
 p.estado='recusado';p.motivo=String(motivo).slice(0,160);db.salvar();return p
}
function statusPremium(usuario,agora=Date.now()){
 const p=db.data.premium[String(usuario)];return p&&p.ate>agora?p:null
}
function pendentes(){return Object.values(db.data.pedidos).filter(p=>['aguardando_comprovante','aguardando_aprovacao'].includes(p.estado)).sort((a,b)=>a.criado-b.criado)}
function varrer(agora=Date.now()){
 const avisos=[]
 for(const [id,p] of Object.entries(db.data.premium)){
  if(!p.ate)continue
  if(p.ate<=agora&&!p.avisouFim){p.avisouFim=true;avisos.push([id,'⌛ Seu Premium venceu. Para renovar: #planos contratar premium 30.'])}
  else if(p.ate>agora&&p.ate-agora<=DIA&&!p.avisouVespera){p.avisouVespera=true;avisos.push([id,'⏰ Seu Premium vence em menos de 24 horas. Para renovar: #planos contratar premium 30.'])}
 }
 if(avisos.length)db.salvar();return avisos
}
module.exports={db,DIA,criarPedido,anexarComprovante,aprovar,recusar,statusPremium,pendentes,varrer,pix,configurarPix}
