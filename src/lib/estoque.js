// Controle de estoque por grupo: produtos, movimentos, compras, reservas e inventários.
const { criarStore } = require('./store')
const db = criarStore('estoque', { grupos: {} })
const txt = v => String(v ?? '').trim()
const ok = (data = {}) => ({ ok: true, ...data })
const erro = mensagem => ({ ok: false, erro: mensagem })
function grupo(id) {
    if (!id || !String(id).endsWith('@g.us')) return null
    const key = String(id)
    if (!db.data.grupos[key]) db.data.grupos[key] = {
        seq: 1, seqMov: 1, seqReserva: 1, seqCompra: 1, produtos: {}, movimentos: [], reservas: {},
        categorias: ['geral'], locais: ['principal'], fornecedores: [], compras: {}, contagem: null,
        config: { ativo: true, moeda: 'BRL', alertaPadrao: 5, permitirNegativo: false }
    }
    const g = db.data.grupos[key]
    g.produtos ||= {}; g.movimentos ||= []; g.reservas ||= {}; g.compras ||= {}
    g.categorias ||= ['geral']; g.locais ||= ['principal']; g.fornecedores ||= []
    g.config = { ativo: true, moeda: 'BRL', alertaPadrao: 5, permitirNegativo: false, ...(g.config || {}) }
    return g
}
function salvar(g) { db.salvar(); return g }
function adminOk(admin) { return Boolean(admin) }
function produto(g, ref) {
    const q = txt(ref).toLowerCase()
    return Object.values(g.produtos).find(p => p.id.toLowerCase() === q || p.sku.toLowerCase() === q) || null
}
function movimento(g, p, tipo, quantidade, uid, motivo = '', origem = '', destino = '') {
    const m = { id: 'M' + String(g.seqMov++).padStart(6,'0'), produto: p.id, sku: p.sku, tipo, quantidade, saldo: p.estoque, autor: String(uid), motivo: txt(motivo).slice(0,180), origem, destino, em: Date.now() }
    g.movimentos.push(m); if (g.movimentos.length > 5000) g.movimentos.splice(0,g.movimentos.length-5000)
    p.atualizadoEm = Date.now(); return m
}
function produtoAdicionar(gid, uid, admin, dados = {}) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!adminOk(admin)) return erro('Somente administrador pode cadastrar produtos.')
    const sku = txt(dados.sku).toUpperCase(), nome = txt(dados.nome), categoria = txt(dados.categoria || 'geral').toLowerCase()
    const preco = Number(dados.preco || 0), custo = Number(dados.custo || 0), estoque = Number(dados.estoque || 0), minimo = Number(dados.minimo ?? g.config.alertaPadrao)
    if (!/^[A-Z0-9._-]{2,32}$/.test(sku) || !nome || nome.length > 100 || Object.values(g.produtos).some(p=>p.sku===sku)) return erro('SKU inválido/duplicado ou nome ausente.')
    if (!g.categorias.includes(categoria) || !Number.isFinite(preco) || preco < 0 || !Number.isFinite(custo) || custo < 0 || !Number.isFinite(estoque) || estoque < 0 || !Number.isFinite(minimo) || minimo < 0) return erro('Categoria, preço, custo, estoque ou mínimo inválido.')
    const local = txt(dados.local || 'principal').toLowerCase()
    if (!g.locais.includes(local)) return erro('Local de estoque inexistente.')
    const id = 'P' + String(g.seq++).padStart(6,'0')
    const p = { id, sku, nome: nome.slice(0,100), categoria, unidade: txt(dados.unidade || 'un'), preco, custo, estoque, reservado: 0, minimo, local, fornecedor: txt(dados.fornecedor || ''), validade: txt(dados.validade || ''), alerta: minimo, ativo: true, criadoEm: Date.now(), atualizadoEm: Date.now() }
    g.produtos[id] = p
    if (estoque > 0) movimento(g,p,'cadastro',estoque,uid,'saldo inicial')
    salvar(g); return ok({ produto: { ...p } })
}
function produtos(gid, incluirInativos = false) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    return ok({ itens: Object.values(g.produtos).filter(p=>incluirInativos||p.ativo).sort((a,b)=>a.nome.localeCompare(b.nome)).map(p=>({...p})) })
}
function produtoVer(gid, ref) { const g=grupo(gid); if(!g)return erro('Use em um grupo.');const p=produto(g,ref);return p?ok({produto:{...p}}):erro('Produto não encontrado.') }
function produtoBuscar(gid, q) {
    const g=grupo(gid);if(!g)return erro('Use em um grupo.')
    const s=txt(q).toLowerCase();if(!s)return erro('Informe termo para busca.')
    return ok({itens:Object.values(g.produtos).filter(p=>p.ativo&&[p.sku,p.nome,p.categoria,p.fornecedor].join(' ').toLowerCase().includes(s)).map(p=>({...p}))})
}
function produtoEditar(gid,uid,admin,ref,campos={}) {
    const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador pode editar produtos.')
    const p=produto(g,ref);if(!p)return erro('Produto não encontrado.')
    const permitidos=['nome','unidade','fornecedor','validade','categoria','local'];if(Object.keys(campos).some(k=>!permitidos.includes(k)))return erro('Campo de edição não permitido.')
    if(campos.nome!==undefined&&!txt(campos.nome))return erro('Nome não pode ficar vazio.')
    if(campos.categoria!==undefined&&!g.categorias.includes(txt(campos.categoria).toLowerCase()))return erro('Categoria inexistente.')
    if(campos.local!==undefined&&!g.locais.includes(txt(campos.local).toLowerCase()))return erro('Local inexistente.')
    for(const k of ['nome','unidade','fornecedor','validade'])if(campos[k]!==undefined)p[k]=txt(campos[k]).slice(0,120)
    if(campos.categoria!==undefined)p.categoria=txt(campos.categoria).toLowerCase()
    if(campos.local!==undefined)p.local=txt(campos.local).toLowerCase()
    p.atualizadoEm=Date.now();salvar(g);return ok({produto:{...p}})
}
function produtoRemover(gid,uid,admin,ref) {
    const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador pode remover produtos.')
    const p=produto(g,ref);if(!p)return erro('Produto não encontrado.')
    if(p.estoque>0||p.reservado>0||Object.values(g.reservas).some(r=>r.produto===p.id&&r.ativa))return erro('Produto possui saldo ou reserva ativa; zere/libere antes.')
    p.ativo=false;p.atualizadoEm=Date.now();movimento(g,p,'inativacao',0,uid,'produto inativado');salvar(g);return ok({produto:{...p}})
}
function preco(gid,uid,admin,ref,valor) {
    const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador altera preços.')
    const p=produto(g,ref),v=Number(valor);if(!p)return erro('Produto não encontrado.');if(!Number.isFinite(v)||v<0)return erro('Preço inválido.')
    p.preco=v;p.atualizadoEm=Date.now();salvar(g);return ok({produto:{...p}})
}
function categoria(gid,uid,admin,ref,nome) {
    const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador classifica produtos.')
    const p=produto(g,ref),n=txt(nome).toLowerCase();if(!p)return erro('Produto não encontrado.');if(!g.categorias.includes(n))return erro('Categoria inexistente.')
    p.categoria=n;p.atualizadoEm=Date.now();salvar(g);return ok({produto:{...p}})
}
function categoriaAdicionar(gid,uid,admin,nome) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador cadastra categorias.');const n=txt(nome).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'-');if(!/^[a-z0-9-]{3,30}$/.test(n)||g.categorias.includes(n))return erro('Categoria inválida ou duplicada.');g.categorias.push(n);salvar(g);return ok({itens:[...g.categorias]}) }
function categoriaRemover(gid,uid,admin,nome) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador remove categorias.');const n=txt(nome).toLowerCase();if(!g.categorias.includes(n))return erro('Categoria inexistente.');if(Object.values(g.produtos).some(p=>p.ativo&&p.categoria===n))return erro('Categoria ainda possui produtos ativos.');g.categorias=g.categorias.filter(x=>x!==n);salvar(g);return ok({itens:[...g.categorias]}) }
function moverSaldo(g,p,tipo,q,uid,motivo='') {
    const n=Number(q);if(!Number.isInteger(n)||n<=0||n>1000000)return erro('Quantidade deve ser inteiro positivo.')
    if(tipo==='saida'&&p.estoque-p.reservado<n)return erro('Saldo disponível insuficiente.')
    if(tipo==='entrada')p.estoque+=n;else p.estoque-=n
    movimento(g,p,tipo,n,uid,motivo);salvar(g);return ok({produto:{...p}})
}
function entrada(gid,uid,admin,ref,q,motivo='') { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador registra entradas.');const p=produto(g,ref);return p?moverSaldo(g,p,'entrada',q,uid,motivo):erro('Produto não encontrado.') }
function saida(gid,uid,admin,ref,q,motivo='') { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador registra saídas.');const p=produto(g,ref);return p?moverSaldo(g,p,'saida',q,uid,motivo):erro('Produto não encontrado.') }
function ajustar(gid,uid,admin,ref,q,motivo='') { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador ajusta estoque.');const p=produto(g,ref),n=Number(q);if(!p)return erro('Produto não encontrado.');if(!Number.isInteger(n)||n<0||n>1000000||n<p.reservado)return erro('Saldo inválido ou inferior ao reservado.');const delta=n-p.estoque;p.estoque=n;movimento(g,p,'ajuste',delta,uid,motivo);salvar(g);return ok({produto:{...p},delta}) }
function posicao(gid) { const r=produtos(gid);return r.ok?ok({itens:r.itens.map(p=>({sku:p.sku,nome:p.nome,estoque:p.estoque,reservado:p.reservado,disponivel:p.estoque-p.reservado,local:p.local}))}):r }
function movimentos(gid,ref) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');const p=ref?produto(g,ref):null;if(ref&&!p)return erro('Produto não encontrado.');return ok({itens:g.movimentos.filter(m=>!p||m.produto===p.id).slice(-200).reverse().map(m=>({...m}))}) }
function minimo(gid,uid,admin,ref,n) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador altera mínimo.');const p=produto(g,ref),v=Number(n);if(!p)return erro('Produto não encontrado.');if(!Number.isInteger(v)||v<0||v>1000000)return erro('Mínimo inválido.');p.minimo=v;salvar(g);return ok({produto:{...p}}) }
function alertas(gid) { const r=produtos(gid);return r.ok?ok({itens:r.itens.filter(p=>p.alerta!==null&&p.alerta!==undefined&&p.estoque-p.reservado<=p.alerta).map(p=>({...p}))}):r }
function reservar(gid,uid,admin,ref,q,motivo='') { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador reserva saldo.');const p=produto(g,ref),n=Number(q);if(!p)return erro('Produto não encontrado.');if(!Number.isInteger(n)||n<=0||p.estoque-p.reservado<n)return erro('Quantidade disponível insuficiente.');const id='R'+String(g.seqReserva++).padStart(5,'0');const r={id,produto:p.id,sku:p.sku,quantidade:n,autor:String(uid),motivo:txt(motivo),ativa:true,criadaEm:Date.now()};g.reservas[id]=r;p.reservado+=n;movimento(g,p,'reserva',n,uid,motivo);salvar(g);return ok({reserva:{...r},produto:{...p}}) }
function liberar(gid,uid,admin,id) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador libera reserva.');const r=g.reservas[txt(id).toUpperCase()];if(!r||!r.ativa)return erro('Reserva ativa não encontrada.');const p=g.produtos[r.produto];r.ativa=false;r.liberadaEm=Date.now();p.reservado-=r.quantidade;movimento(g,p,'liberacao',r.quantidade,uid,r.id);salvar(g);return ok({reserva:{...r},produto:{...p}}) }
function reservas(gid) { const g=grupo(gid);return g?ok({itens:Object.values(g.reservas).filter(r=>r.ativa).map(r=>({...r}))}):erro('Use em um grupo.') }
function transferir(gid,uid,admin,ref,destino,q) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador transfere saldo.');const p=produto(g,ref),n=txt(destino).toLowerCase(),v=Number(q);if(!p)return erro('Produto não encontrado.');if(!g.locais.includes(n))return erro('Local de destino inexistente.');if(!Number.isInteger(v)||v<=0||v!==p.estoque||p.reservado>0)return erro('A transferência move o saldo total e exige ausência de reservas ativas.');const origem=p.local;p.local=n;movimento(g,p,'transferencia',v,uid,'saldo total',origem,n);salvar(g);return ok({produto:{...p},origem,destino:n,quantidade:v}) }
function inventario(gid) { const r=posicao(gid);return r.ok?ok({total:r.itens.length,quantidade:r.itens.reduce((s,p)=>s+p.estoque,0),itens:r.itens}):r }
function contagemIniciar(gid,uid,admin) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador inicia contagem.');if(g.contagem&&!g.contagem.fechada)return erro('Já existe contagem aberta.');const id='C'+Date.now().toString(36).toUpperCase();g.contagem={id,autor:String(uid),criadaEm:Date.now(),fechada:false,itens:Object.fromEntries(Object.values(g.produtos).filter(p=>p.ativo).map(p=>[p.id,{sistema:p.estoque,contado:null}]))};salvar(g);return ok({contagem:{...g.contagem}}) }
function contagemRegistrar(gid,uid,admin,ref,q) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador registra contagem.');if(!g.contagem||g.contagem.fechada)return erro('Nenhuma contagem aberta.');const p=produto(g,ref),n=Number(q);if(!p||!g.contagem.itens[p.id])return erro('Produto não pertence à contagem.');if(!Number.isInteger(n)||n<0)return erro('Quantidade contada inválida.');g.contagem.itens[p.id].contado=n;g.contagem.itens[p.id].por=String(uid);salvar(g);return ok({item:{...g.contagem.itens[p.id]}}) }
function contagemFechar(gid,uid,admin) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador fecha contagem.');if(!g.contagem||g.contagem.fechada)return erro('Nenhuma contagem aberta.');const pend=Object.values(g.contagem.itens).filter(x=>x.contado===null);if(pend.length)return erro('Ainda faltam '+pend.length+' produtos sem contagem.');for(const [id,x] of Object.entries(g.contagem.itens)){const p=g.produtos[id];if(x.contado<p.reservado)return erro('Contagem inferior ao saldo reservado do produto '+p.sku+'.')}for(const [id,x] of Object.entries(g.contagem.itens)){const p=g.produtos[id],delta=x.contado-p.estoque;p.estoque=x.contado;movimento(g,p,'inventario',delta,uid,'contagem '+g.contagem.id)}g.contagem.fechada=true;g.contagem.fechadaEm=Date.now();salvar(g);return ok({contagem:{...g.contagem},ajustados:Object.keys(g.contagem.itens).length}) }
function locais(gid) { const g=grupo(gid);return g?ok({itens:[...g.locais]}):erro('Use em um grupo.') }
function localAdicionar(gid,uid,admin,nome) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador cadastra locais.');const n=txt(nome).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'-');if(!/^[a-z0-9-]{3,30}$/.test(n)||g.locais.includes(n))return erro('Local inválido ou duplicado.');g.locais.push(n);salvar(g);return ok({itens:[...g.locais]}) }
function localRemover(gid,uid,admin,nome) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador remove locais.');const n=txt(nome).toLowerCase();if(n==='principal')return erro('Local principal não pode ser removido.');if(!g.locais.includes(n))return erro('Local inexistente.');if(Object.values(g.produtos).some(p=>p.ativo&&p.local===n))return erro('Local ainda possui produtos.');g.locais=g.locais.filter(x=>x!==n);salvar(g);return ok({itens:[...g.locais]}) }
function fornecedores(gid) { const g=grupo(gid);return g?ok({itens:[...g.fornecedores]}):erro('Use em um grupo.') }
function fornecedorAdicionar(gid,uid,admin,nome) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador cadastra fornecedores.');const n=txt(nome).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'-');if(!/^[a-z0-9-]{3,30}$/.test(n)||g.fornecedores.includes(n))return erro('Fornecedor inválido ou duplicado.');g.fornecedores.push(n);salvar(g);return ok({itens:[...g.fornecedores]}) }
function fornecedorRemover(gid,uid,admin,nome) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador remove fornecedores.');const n=txt(nome).toLowerCase();if(!g.fornecedores.includes(n))return erro('Fornecedor inexistente.');if(Object.values(g.produtos).some(p=>p.ativo&&p.fornecedor===n))return erro('Fornecedor vinculado a produtos.');g.fornecedores=g.fornecedores.filter(x=>x!==n);salvar(g);return ok({itens:[...g.fornecedores]}) }
function compraAbrir(gid,uid,admin,fornecedor,ref,q) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador abre compras.');const f=txt(fornecedor).toLowerCase(),p=produto(g,ref),n=Number(q);if(!g.fornecedores.includes(f)||!p||!Number.isInteger(n)||n<=0)return erro('Fornecedor, produto ou quantidade inválida.');const id='OC'+String(g.seqCompra++).padStart(5,'0');const o={id,fornecedor:f,produto:p.id,sku:p.sku,quantidade:n,estado:'aberta',autor:String(uid),criadaEm:Date.now()};g.compras[id]=o;salvar(g);return ok({compra:{...o}}) }
function compras(gid) { const g=grupo(gid);return g?ok({itens:Object.values(g.compras).map(x=>({...x}))}):erro('Use em um grupo.') }
function compraReceber(gid,uid,admin,id) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador recebe compras.');const o=g.compras[txt(id).toUpperCase()];if(!o||o.estado!=='aberta')return erro('Compra aberta não encontrada.');const p=g.produtos[o.produto];p.estoque+=o.quantidade;o.estado='recebida';o.recebidaEm=Date.now();movimento(g,p,'compra',o.quantidade,uid,o.id);salvar(g);return ok({compra:{...o},produto:{...p}}) }
function compraCancelar(gid,uid,admin,id) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador cancela compras.');const o=g.compras[txt(id).toUpperCase()];if(!o||o.estado!=='aberta')return erro('Compra aberta não encontrada.');o.estado='cancelada';o.canceladaEm=Date.now();salvar(g);return ok({compra:{...o}}) }
function validade(gid,dias=30) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');const n=Number(dias);if(!Number.isInteger(n)||n<0||n>3650)return erro('Janela de validade deve ser de 0 a 3650 dias.');const limite=Date.now()+n*86400000;return ok({itens:Object.values(g.produtos).filter(p=>p.ativo&&p.validade&&new Date(p.validade+'T23:59:59').getTime()<=limite).map(p=>({...p}))}) }
function pereciveis(gid) { const r=produtos(gid);return r.ok?ok({itens:r.itens.filter(p=>Boolean(p.validade))}):r }
function perda(gid,uid,admin,ref,q,motivo='') { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador registra perdas.');const p=produto(g,ref),n=Number(q);if(!p)return erro('Produto não encontrado.');if(!Number.isInteger(n)||n<=0||p.estoque-p.reservado<n)return erro('Quantidade disponível insuficiente.');p.estoque-=n;movimento(g,p,'perda',n,uid,motivo);salvar(g);return ok({produto:{...p}}) }
function alertaAdicionar(gid,uid,admin,ref,n) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador altera alertas.');const p=produto(g,ref),v=Number(n);if(!p)return erro('Produto não encontrado.');if(!Number.isInteger(v)||v<0||v>1000000)return erro('Limite de alerta inválido.');p.alerta=v;salvar(g);return ok({produto:{...p}}) }
function alertaRemover(gid,uid,admin,ref) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador altera alertas.');const p=produto(g,ref);if(!p)return erro('Produto não encontrado.');p.alerta=null;salvar(g);return ok({produto:{...p}}) }
function custos(gid) { const r=produtos(gid);return r.ok?ok({itens:r.itens.map(p=>({sku:p.sku,nome:p.nome,custo:p.custo,estoque:p.estoque,valorCusto:p.custo*p.estoque}))}):r }
function precos(gid) { const r=produtos(gid);return r.ok?ok({itens:r.itens.map(p=>({sku:p.sku,nome:p.nome,preco:p.preco,estoque:p.estoque}))}):r }
function relatorio(gid,de,ate) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');const a=de?new Date(de+'T00:00:00').getTime():0,b=ate?new Date(ate+'T23:59:59').getTime():Date.now();const ms=g.movimentos.filter(m=>m.em>=a&&m.em<=b);return ok({totalMovimentos:ms.length,entradas:ms.filter(m=>['entrada','compra'].includes(m.tipo)).reduce((s,m)=>s+Math.abs(m.quantidade),0),saidas:ms.filter(m=>['saida','perda'].includes(m.tipo)).reduce((s,m)=>s+Math.abs(m.quantidade),0),itens:ms.map(x=>({...x}))}) }
function exportar(gid) { const r=produtos(gid);if(!r.ok)return r;const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const linhas=['sku,nome,categoria,estoque,reservado,disponivel,preco,custo,local',...r.itens.map(p=>[p.sku,p.nome,p.categoria,p.estoque,p.reservado,p.estoque-p.reservado,p.preco,p.custo,p.local].map(q).join(','))];return ok({csv:linhas.join('\n'),total:r.itens.length}) }
function configuracao(gid) { const g=grupo(gid);return g?ok({config:{...g.config}}):erro('Use em um grupo.') }
function configurar(gid,uid,admin,chave,valor) { const g=grupo(gid);if(!g)return erro('Use em um grupo.');if(!adminOk(admin))return erro('Somente administrador configura estoque.');const v=txt(valor);if(chave==='ativo'){if(!['on','off'].includes(v))return erro('Use ativo on|off.');g.config.ativo=v==='on'}else if(chave==='alerta'){const n=Number(v);if(!Number.isInteger(n)||n<0||n>1000000)return erro('Alerta inválido.');g.config.alertaPadrao=n}else if(chave==='moeda'){if(!/^[A-Z]{3}$/.test(v.toUpperCase()))return erro('Moeda deve ser código de três letras.');g.config.moeda=v.toUpperCase()}else return erro('Chave inválida: ativo, alerta ou moeda.');salvar(g);return ok({config:{...g.config}}) }
function categorias(gid) { const g=grupo(gid);return g?ok({itens:[...g.categorias]}):erro('Use em um grupo.') }
function balanco(gid) { const r=produtos(gid);return r.ok?ok({itens:r.itens.length,unidades:r.itens.reduce((s,p)=>s+p.estoque,0),custo:r.itens.reduce((s,p)=>s+p.estoque*p.custo,0),venda:r.itens.reduce((s,p)=>s+p.estoque*p.preco,0)}):r }
function dashboard(gid) { const r=produtos(gid);if(!r.ok)return r;return ok({produtos:r.itens.length,baixoEstoque:r.itens.filter(p=>p.estoque-p.reservado<=p.minimo).length,semEstoque:r.itens.filter(p=>p.estoque===0).length,reservado:r.itens.reduce((s,p)=>s+p.reservado,0),valorCusto:r.itens.reduce((s,p)=>s+p.estoque*p.custo,0),valorVenda:r.itens.reduce((s,p)=>s+p.estoque*p.preco,0)}) }
module.exports = {
    _db:db,produtoAdicionar,produtos,produtoVer,produtoBuscar,produtoEditar,produtoRemover,preco,categoria,categoriaAdicionar,categoriaRemover,
    entrada,saida,ajustar,posicao,movimentos,minimo,alertas,reservar,liberar,reservas,transferir,inventario,contagemIniciar,contagemRegistrar,contagemFechar,
    locais,localAdicionar,localRemover,fornecedores,fornecedorAdicionar,fornecedorRemover,compraAbrir,compras,compraReceber,compraCancelar,
    validade,pereciveis,perda,alertaAdicionar,alertaRemover,custos,precos,relatorio,exportar,configuracao,configurar,categorias,balanco,dashboard
}
