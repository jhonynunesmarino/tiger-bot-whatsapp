// Central de atendimento por grupo: tickets, equipe, base de conhecimento e relatórios.
const { criarStore } = require('./store')
const db = criarStore('atendimento', { grupos: {} })
const STATUS = ['aberto', 'em_atendimento', 'aguardando', 'resolvido', 'fechado']
const PRIORIDADES = ['baixa', 'normal', 'alta', 'urgente']
const texto = v => String(v ?? '').trim()
const resultado = (ok, dados = {}) => ({ ok, ...dados })
function grupo(id) {
    if (!id || !String(id).endsWith('@g.us')) return null
    const key = String(id)
    if (!db.data.grupos[key]) db.data.grupos[key] = {
        seq: 1, tickets: {}, staff: [], filas: ['geral'], categorias: ['geral', 'financeiro', 'tecnico', 'comercial'], filas: ['geral'],
        macros: {}, respostas: {}, artigos: {}, config: { enabled: true, slaHoras: 24, maxAbertos: 20 },
        audit: []
    }
    const g = db.data.grupos[key]
    g.tickets ||= {}; g.staff ||= []; g.filas ||= ['geral']; g.categorias ||= ['geral']; g.filas ||= ['geral']; g.macros ||= {}; g.respostas ||= {}; g.artigos ||= {}; g.audit ||= []
    g.config = { enabled: true, slaHoras: 24, maxAbertos: 20, ...(g.config || {}) }
    return g
}
function equipe(g, uid, admin) { return Boolean(admin || g.staff.includes(String(uid))) }
function localizar(g, id) { return g.tickets[String(id || '').toUpperCase()] || null }
function auditar(g, tipo, uid, id, detalhe = '') {
    const evento = { tipo, autor: String(uid), detalhe: texto(detalhe).slice(0, 240), em: Date.now() }
    g.audit.push({ ...evento, ticket: id || null })
    if (id) {
        const t = localizar(g, id)
        if (t) {
            t.historico ||= []
            t.historico.push(evento)
            if (t.historico.length > 500) t.historico.splice(0, t.historico.length - 500)
        }
    }
    if (g.audit.length > 1000) g.audit.splice(0, g.audit.length - 1000)
}
function salvar(g) { db.salvar(); return g }
function visivel(t, uid, admin, g) { return equipe(g, uid, admin) || t.autor === String(uid) || t.seguidores.includes(String(uid)) }
function exigirTicket(gid, id) {
    const g = grupo(gid); if (!g) return { erro: 'Use este comando em um grupo.' }
    const t = localizar(g, id); if (!t) return { erro: 'Chamado não encontrado.' }
    return { g, t }
}
function exigirEquipe(g, uid, admin) { return equipe(g, uid, admin) ? null : 'Ação restrita à equipe de atendimento.' }
function alterar(g, t, uid, tipo, detalhe, fn) {
    fn(); t.atualizadoEm = Date.now(); auditar(g, tipo, uid, t.id, detalhe); salvar(g)
    return resultado(true, { ticket: t })
}
function criar(gid, uid, assunto, descricao = '') {
    const g = grupo(gid); if (!g) return resultado(false, { erro: 'Abra o chamado em um grupo.' })
    if (!g.config.enabled) return resultado(false, { erro: 'A central está temporariamente desativada.' })
    const abertos = Object.values(g.tickets).filter(t => t.autor === String(uid) && !['resolvido', 'fechado'].includes(t.status) && !t.arquivado).length
    if (abertos >= g.config.maxAbertos) return resultado(false, { erro: 'Você atingiu o limite de chamados abertos.' })
    const titulo = texto(assunto)
    if (titulo.length < 4 || titulo.length > 120) return resultado(false, { erro: 'O assunto deve ter entre 4 e 120 caracteres.' })
    if (texto(descricao).length > 2000) return resultado(false, { erro: 'A descrição aceita até 2.000 caracteres.' })
    const seq = g.seq++
    const id = 'T' + String(seq).padStart(6, '0')
    const agora = Date.now()
    const t = { id, autor: String(uid), assunto: titulo, descricao: texto(descricao), status: 'aberto', prioridade: 'normal', categoria: 'geral', fila: 'geral', tags: [], responsavel: null, seguidores: [String(uid)], comentarios: [], historico: [], links: [], criadoEm: agora, atualizadoEm: agora, prazoEm: agora + g.config.slaHoras * 3600000, resolvidoEm: null, fechadoEm: null, arquivado: false, avaliacao: null }
    g.tickets[id] = t; auditar(g, 'ticket_aberto', uid, id, titulo); salvar(g)
    return resultado(true, { ticket: t })
}
function listar(gid, uid, admin, filtro = {}) {
    const g = grupo(gid); if (!g) return resultado(false, { erro: 'Use em um grupo.' })
    let itens = Object.values(g.tickets).filter(t => visivel(t, uid, admin, g) && (!t.arquivado || filtro.arquivados))
    if (filtro.status) itens = itens.filter(t => t.status === filtro.status)
    if (filtro.prioridade) itens = itens.filter(t => t.prioridade === filtro.prioridade)
    if (filtro.categoria) itens = itens.filter(t => t.categoria === filtro.categoria)
    if (filtro.responsavel) itens = itens.filter(t => t.responsavel === String(filtro.responsavel))
    if (filtro.autor) itens = itens.filter(t => t.autor === String(filtro.autor))
    return resultado(true, { itens: itens.sort((a,b) => b.atualizadoEm - a.atualizadoEm).slice(0, 100) })
}
function ver(gid, uid, admin, id) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    if (!visivel(r.t, uid, admin, r.g)) return resultado(false, { erro: 'Este chamado é privado para o solicitante e a equipe.' })
    return resultado(true, { ticket: r.t })
}
function atribuir(gid, uid, admin, id, alvo) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    const erro = exigirEquipe(r.g, uid, admin); if (erro) return resultado(false, { erro })
    const pessoa = texto(alvo); if (!/^\d{8,20}(?::\d+)?$/.test(pessoa)) return resultado(false, { erro: 'Informe o número/ID do atendente.' })
    if (!r.g.staff.includes(pessoa) && !admin) return resultado(false, { erro: 'O atendente precisa estar cadastrado na equipe.' })
    return alterar(r.g, r.t, uid, 'ticket_atribuido', pessoa, () => { r.t.responsavel = pessoa; if (r.t.status === 'aberto') r.t.status = 'em_atendimento' })
}
function assumir(gid, uid, admin, id) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    if (!equipe(r.g, uid, admin)) return resultado(false, { erro: 'Somente a equipe pode assumir chamados.' })
    if (r.t.responsavel && r.t.responsavel !== String(uid)) return resultado(false, { erro: 'O chamado já tem responsável.' })
    return alterar(r.g, r.t, uid, 'ticket_assumido', uid, () => { r.t.responsavel = String(uid); if (r.t.status === 'aberto') r.t.status = 'em_atendimento' })
}
function liberar(gid, uid, admin, id) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    const erro = exigirEquipe(r.g, uid, admin); if (erro) return resultado(false, { erro })
    return alterar(r.g, r.t, uid, 'ticket_liberado', '', () => { r.t.responsavel = null; if (r.t.status === 'em_atendimento') r.t.status = 'aberto' })
}
function status(gid, uid, admin, id, valor) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    const erro = exigirEquipe(r.g, uid, admin); if (erro) return resultado(false, { erro })
    if (!STATUS.includes(valor)) return resultado(false, { erro: 'Status: ' + STATUS.join(', ') })
    return alterar(r.g, r.t, uid, 'status_alterado', valor, () => { r.t.status = valor; if (valor === 'resolvido') r.t.resolvidoEm = Date.now(); if (valor === 'fechado') r.t.fechadoEm = Date.now() })
}
function prioridade(gid, uid, admin, id, valor) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    const erro = exigirEquipe(r.g, uid, admin); if (erro) return resultado(false, { erro })
    if (!PRIORIDADES.includes(valor)) return resultado(false, { erro: 'Prioridade: ' + PRIORIDADES.join(', ') })
    return alterar(r.g, r.t, uid, 'prioridade_alterada', valor, () => { r.t.prioridade = valor })
}
function categoria(gid, uid, admin, id, valor) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    const erro = exigirEquipe(r.g, uid, admin); if (erro) return resultado(false, { erro })
    if (!r.g.categorias.includes(valor)) return resultado(false, { erro: 'Categoria inexistente. Consulte #ticketcategorias.' })
    return alterar(r.g, r.t, uid, 'categoria_alterada', valor, () => { r.t.categoria = valor })
}
function tags(gid, uid, admin, id, lista) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    const erro = exigirEquipe(r.g, uid, admin); if (erro) return resultado(false, { erro })
    const arr = [...new Set(String(lista).split(',').map(x => texto(x).toLowerCase()).filter(x => /^[\p{L}\p{N}_-]{2,24}$/u.test(x)))].slice(0, 10)
    if (!arr.length) return resultado(false, { erro: 'Informe tags separadas por vírgula (2–24 caracteres).' })
    return alterar(r.g, r.t, uid, 'tags_alteradas', arr.join(','), () => { r.t.tags = arr })
}
function seguir(gid, uid, admin, id, incluir) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    if (!visivel(r.t, uid, admin, r.g)) return resultado(false, { erro: 'Chamado não acessível.' })
    return alterar(r.g, r.t, uid, incluir ? 'seguidor_adicionado' : 'seguidor_removido', uid, () => { r.t.seguidores = incluir ? [...new Set([...r.t.seguidores, String(uid)])] : r.t.seguidores.filter(x => x !== String(uid)) })
}
function comentar(gid, uid, admin, id, mensagem) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    if (!visivel(r.t, uid, admin, r.g)) return resultado(false, { erro: 'Chamado não acessível.' })
    const msg = texto(mensagem); if (msg.length < 2 || msg.length > 1500) return resultado(false, { erro: 'Comentário deve ter entre 2 e 1.500 caracteres.' })
    r.t.comentarios.push({ autor: String(uid), texto: msg, em: Date.now() })
    return alterar(r.g, r.t, uid, 'comentario_adicionado', msg.slice(0, 100), () => {})
}
function comentarios(gid, uid, admin, id) {
    const r = ver(gid, uid, admin, id); return r.ok ? resultado(true, { itens: r.ticket.comentarios.slice(-50) }) : r
}
function historico(gid, uid, admin, id) {
    const r = ver(gid, uid, admin, id); return r.ok ? resultado(true, { itens: r.ticket.historico.slice(-100) }) : r
}
function fechar(gid, uid, admin, id) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    if (r.t.autor !== String(uid) && !equipe(r.g, uid, admin)) return resultado(false, { erro: 'Somente solicitante ou equipe pode fechar.' })
    return alterar(r.g, r.t, uid, 'ticket_fechado', '', () => { r.t.status = 'fechado'; r.t.fechadoEm = Date.now() })
}
function reabrir(gid, uid, admin, id) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    if (r.t.autor !== String(uid) && !equipe(r.g, uid, admin)) return resultado(false, { erro: 'Somente solicitante ou equipe pode reabrir.' })
    if (r.t.status !== 'fechado' && r.t.status !== 'resolvido') return resultado(false, { erro: 'Somente chamados resolvidos/fechados podem ser reabertos.' })
    return alterar(r.g, r.t, uid, 'ticket_reaberto', '', () => { r.t.status = 'aberto'; r.t.resolvidoEm = null; r.t.fechadoEm = null })
}
function resolver(gid, uid, admin, id, nota = '') {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    const erro = exigirEquipe(r.g, uid, admin); if (erro) return resultado(false, { erro })
    return alterar(r.g, r.t, uid, 'ticket_resolvido', nota, () => { r.t.status = 'resolvido'; r.t.resolvidoEm = Date.now(); if (texto(nota)) r.t.comentarios.push({ autor: String(uid), texto: 'Resolução: ' + texto(nota), em: Date.now() }) })
}
function escalar(gid, uid, admin, id) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    const erro = exigirEquipe(r.g, uid, admin); if (erro) return resultado(false, { erro })
    const idx = PRIORIDADES.indexOf(r.t.prioridade)
    if (idx === PRIORIDADES.length - 1) return resultado(false, { erro: 'O chamado já está na prioridade máxima.' })
    return prioridade(gid, uid, admin, id, PRIORIDADES[idx + 1])
}
function transferir(gid, uid, admin, id, alvo) { return atribuir(gid, uid, admin, id, alvo) }
function arquivar(gid, uid, admin, id) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    const erro = exigirEquipe(r.g, uid, admin); if (erro) return resultado(false, { erro })
    if (!['resolvido', 'fechado'].includes(r.t.status)) return resultado(false, { erro: 'Resolva ou feche antes de arquivar.' })
    return alterar(r.g, r.t, uid, 'ticket_arquivado', '', () => { r.t.arquivado = true })
}
function buscar(gid, uid, admin, termo) {
    const r = listar(gid, uid, admin, { arquivados: false }); if (!r.ok) return r
    const q = texto(termo).toLowerCase(); if (q.length < 2) return resultado(false, { erro: 'Informe ao menos dois caracteres.' })
    return resultado(true, { itens: r.itens.filter(t => (t.id + ' ' + t.assunto + ' ' + t.descricao + ' ' + t.tags.join(' ')).toLowerCase().includes(q)) })
}
function meus(gid, uid) { return listar(gid, uid, false, { autor: uid }) }
function pendentes(gid, uid, admin) {
    const r = listar(gid, uid, admin); return r.ok ? resultado(true, { itens: r.itens.filter(t => !t.responsavel && !['resolvido','fechado'].includes(t.status)) }) : r
}
function atrasados(gid, uid, admin) {
    const r = listar(gid, uid, admin); return r.ok ? resultado(true, { itens: r.itens.filter(t => t.prazoEm < Date.now() && !['resolvido','fechado'].includes(t.status)) }) : r
}
function estatisticas(gid, uid, admin) {
    const r = listar(gid, uid, admin); if (!r.ok) return r
    const itens = r.itens; const por = key => itens.reduce((o,t) => (o[t[key]] = (o[t[key]] || 0) + 1, o), {})
    return resultado(true, { total: itens.length, status: por('status'), prioridade: por('prioridade'), semResponsavel: itens.filter(t => !t.responsavel).length })
}
function configuracao(gid, uid, admin) {
    const g = grupo(gid); if (!g) return resultado(false, { erro: 'Use em um grupo.' })
    if (!equipe(g, uid, admin)) return resultado(false, { erro: 'Apenas equipe consulta a configuração.' })
    return resultado(true, { config: g.config, staff: g.staff, categorias: g.categorias })
}
function filas(gid) {
    const g = grupo(gid)
    return g ? resultado(true, { itens: [...g.filas] }) : resultado(false, { erro: 'Use em um grupo.' })
}
function filaAdicionar(gid, uid, admin, nome) {
    const g = grupo(gid)
    if (!g) return resultado(false, { erro: 'Use em um grupo.' })
    if (!admin) return resultado(false, { erro: 'Somente administrador cria filas.' })
    const n = texto(nome).toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/\\s+/g, '-')
    if (!/^[a-z0-9-]{3,24}$/.test(n) || g.filas.includes(n) || g.filas.length >= 20) return resultado(false, { erro: 'Nome de fila inválido, duplicado ou limite de 20 atingido.' })
    g.filas.push(n); auditar(g, 'fila_criada', uid, null, n); salvar(g)
    return resultado(true, { itens: [...g.filas] })
}
function moverFila(gid, uid, admin, id, nome) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    const erro = exigirEquipe(r.g, uid, admin); if (erro) return resultado(false, { erro })
    const n = texto(nome).toLowerCase()
    if (!r.g.filas.includes(n)) return resultado(false, { erro: 'Fila inexistente. Consulte #ticketfilas.' })
    return alterar(r.g, r.t, uid, 'fila_alterada', n, () => { r.t.fila = n })
}
function configurar(gid, uid, admin, chave, valor) {
    const g = grupo(gid); if (!g) return resultado(false, { erro: 'Use em um grupo.' })
    if (!admin) return resultado(false, { erro: 'Somente administrador do grupo pode configurar a central.' })
    const k = texto(chave).toLowerCase(), v = texto(valor)
    if (k === 'ativo') { if (!['on','off'].includes(v)) return resultado(false, { erro: 'Use ativo on|off.' }); g.config.enabled = v === 'on' }
    else if (k === 'sla') { const n = Number(v); if (!Number.isInteger(n) || n < 1 || n > 720) return resultado(false, { erro: 'SLA deve ser de 1 a 720 horas.' }); g.config.slaHoras = n }
    else if (k === 'limite') { const n = Number(v); if (!Number.isInteger(n) || n < 1 || n > 100) return resultado(false, { erro: 'Limite deve ser de 1 a 100 chamados por pessoa.' }); g.config.maxAbertos = n }
    else if (k === 'equipeadd') { if (!/^\d{8,20}(?::\d+)?$/.test(v)) return resultado(false, { erro: 'Informe ID numérico do atendente.' }); g.staff = [...new Set([...g.staff, v])] }
    else if (k === 'equipedel') { g.staff = g.staff.filter(x => x !== v); for (const t of Object.values(g.tickets)) if (t.responsavel === v) t.responsavel = null }
    else return resultado(false, { erro: 'Chaves: ativo, sla, limite, equipeadd, equipedel.' })
    auditar(g, 'config_atualizada', uid, null, k + '=' + v); salvar(g); return resultado(true, { config: g.config, staff: g.staff })
}
function filas(gid) { const g = grupo(gid); return g ? resultado(true, { itens: g.filas }) : resultado(false, { erro: 'Use em um grupo.' }) }
function filaAdicionar(gid, uid, admin, nome) {
    const g = grupo(gid); if (!g) return resultado(false, { erro: 'Use em um grupo.' })
    if (!admin) return resultado(false, { erro: 'Somente administrador cria filas.' })
    const n = texto(nome).toLowerCase().replace(/\\s+/g, '-')
    if (!/^[a-z0-9-]{3,24}$/.test(n) || g.filas.includes(n) || g.filas.length >= 20) return resultado(false, { erro: 'Nome inválido, duplicado ou limite de 20 filas atingido.' })
    g.filas.push(n); auditar(g, 'fila_criada', uid, null, n); salvar(g); return resultado(true, { itens: g.filas })
}
function moverFila(gid, uid, admin, id, nome) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    const erro = exigirEquipe(r.g, uid, admin); if (erro) return resultado(false, { erro })
    if (!r.g.filas.includes(nome)) return resultado(false, { erro: 'Fila inexistente. Consulte #ticketfilas.' })
    return alterar(r.g, r.t, uid, 'fila_alterada', nome, () => { r.t.fila = nome })
}
function categorias(gid) { const g = grupo(gid); return g ? resultado(true, { itens: g.categorias }) : resultado(false, { erro: 'Use em um grupo.' }) }
function categoriaAdicionar(gid, uid, admin, nome) {
    const g = grupo(gid); if (!g) return resultado(false, { erro: 'Use em um grupo.' })
    if (!admin) return resultado(false, { erro: 'Somente administrador adiciona categorias.' })
    const n = texto(nome).toLowerCase().replace(/\s+/g, '-')
    if (!/^[a-z0-9-]{3,24}$/.test(n) || g.categorias.includes(n) || g.categorias.length >= 20) return resultado(false, { erro: 'Categoria inválida, duplicada ou limite de 20 atingido.' })
    g.categorias.push(n); auditar(g, 'categoria_criada', uid, null, n); salvar(g); return resultado(true, { itens: g.categorias })
}
function categoriaRemover(gid, uid, admin, nome) {
    const g = grupo(gid); if (!g) return resultado(false, { erro: 'Use em um grupo.' })
    if (!admin) return resultado(false, { erro: 'Somente administrador remove categorias.' })
    if (['geral'].includes(nome) || !g.categorias.includes(nome)) return resultado(false, { erro: 'Categoria padrão ou inexistente.' })
    if (Object.values(g.tickets).some(t => t.categoria === nome && !t.arquivado)) return resultado(false, { erro: 'Há chamados ativos nesta categoria.' })
    g.categorias = g.categorias.filter(x => x !== nome); auditar(g, 'categoria_removida', uid, null, nome); salvar(g); return resultado(true, { itens: g.categorias })
}
function colecao(gid, chave) { const g = grupo(gid); return g ? g[chave] : null }
function adicionarTexto(gid, uid, admin, chave, id, valor) {
    const g = grupo(gid); if (!g) return resultado(false, { erro: 'Use em um grupo.' })
    if (!equipe(g, uid, admin)) return resultado(false, { erro: 'Somente equipe pode cadastrar conteúdo.' })
    const k = texto(id).toLowerCase().replace(/\s+/g, '-'), v = texto(valor)
    if (!/^[a-z0-9-]{2,32}$/.test(k) || v.length < 3 || v.length > 1200 || g[chave][k]) return resultado(false, { erro: 'Identificador inválido, conteúdo curto/longo ou já existente.' })
    g[chave][k] = { texto: v, autor: String(uid), em: Date.now() }; salvar(g); return resultado(true, { id: k })
}
function removerTexto(gid, uid, admin, chave, id) {
    const g = grupo(gid); if (!g) return resultado(false, { erro: 'Use em um grupo.' })
    if (!equipe(g, uid, admin)) return resultado(false, { erro: 'Somente equipe pode remover conteúdo.' })
    const k = texto(id).toLowerCase(); if (!g[chave][k]) return resultado(false, { erro: 'Registro não encontrado.' })
    delete g[chave][k]; salvar(g); return resultado(true)
}
function editarTexto(gid, uid, admin, chave, id, valor) {
    const g = grupo(gid); if (!g) return resultado(false, { erro: 'Use em um grupo.' })
    if (!equipe(g, uid, admin)) return resultado(false, { erro: 'Somente equipe pode editar conteúdo.' })
    const k = texto(id).toLowerCase(), v = texto(valor); if (!g[chave][k] || v.length < 3 || v.length > 1200) return resultado(false, { erro: 'Registro ausente ou conteúdo inválido.' })
    g[chave][k] = { texto: v, autor: String(uid), em: Date.now() }; salvar(g); return resultado(true, { id: k })
}
function listarTexto(gid, chave, termo = '') {
    const g = grupo(gid); if (!g) return resultado(false, { erro: 'Use em um grupo.' })
    const q = texto(termo).toLowerCase()
    return resultado(true, { itens: Object.entries(g[chave]).filter(([k,v]) => !q || (k + ' ' + v.texto).toLowerCase().includes(q)).map(([id,v]) => ({ id, texto: v.texto })) })
}
function aplicarMacro(gid, uid, admin, id, macro) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    const g = r.g; if (!equipe(g, uid, admin)) return resultado(false, { erro: 'Somente equipe pode aplicar macros.' })
    const m = g.macros[macro]; if (!m) return resultado(false, { erro: 'Macro inexistente.' })
    return comentar(gid, uid, admin, id, m.texto)
}
function vincular(gid, uid, admin, id, outro, incluir) {
    const a = exigirTicket(gid, id), b = exigirTicket(gid, outro)
    if (a.erro || b.erro) return resultado(false, { erro: a.erro || b.erro })
    if (!equipe(a.g, uid, admin)) return resultado(false, { erro: 'Somente equipe pode vincular chamados.' })
    if (id === outro) return resultado(false, { erro: 'Não é possível vincular o chamado a si mesmo.' })
    return alterar(a.g, a.t, uid, incluir ? 'ticket_vinculado' : 'ticket_desvinculado', outro, () => { a.t.links = incluir ? [...new Set([...a.t.links, outro])] : a.t.links.filter(x => x !== outro) })
}
function feedback(gid, uid, id, nota, comentario = '') {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    const n = Number(nota)
    if (r.t.autor !== String(uid)) return resultado(false, { erro: 'Somente solicitante avalia o atendimento.' })
    if (!['resolvido','fechado'].includes(r.t.status) || !Number.isInteger(n) || n < 1 || n > 5) return resultado(false, { erro: 'Avalie chamados resolvidos/fechados com nota de 1 a 5.' })
    if (r.t.avaliacao) return resultado(false, { erro: 'Este chamado já foi avaliado.' })
    r.t.avaliacao = { nota: n, comentario: texto(comentario).slice(0, 500), em: Date.now() }; auditar(r.g, 'feedback_recebido', uid, id, String(n)); salvar(r.g)
    return resultado(true, { avaliacao: r.t.avaliacao })
}
function avaliacoes(gid, uid, admin) {
    const g = grupo(gid); if (!g) return resultado(false, { erro: 'Use em um grupo.' })
    if (!equipe(g, uid, admin)) return resultado(false, { erro: 'Somente equipe consulta avaliações.' })
    return resultado(true, { itens: Object.values(g.tickets).filter(t => t.avaliacao).map(t => ({ id: t.id, ...t.avaliacao })) })
}
function relatorio(gid, uid, admin, dias = 30) {
    const g = grupo(gid); if (!g) return resultado(false, { erro: 'Use em um grupo.' })
    if (!equipe(g, uid, admin)) return resultado(false, { erro: 'Somente equipe consulta relatórios.' })
    const n = Number(dias); if (!Number.isInteger(n) || n < 1 || n > 365) return resultado(false, { erro: 'Período deve ser de 1 a 365 dias.' })
    const corte = Date.now() - n * 86400000, itens = Object.values(g.tickets).filter(t => t.criadoEm >= corte)
    return resultado(true, { dias: n, total: itens.length, resolvidos: itens.filter(t => ['resolvido','fechado'].includes(t.status)).length, abertos: itens.filter(t => !['resolvido','fechado'].includes(t.status)).length, media: itens.filter(t => t.avaliacao).length ? itens.filter(t => t.avaliacao).reduce((s,t) => s + t.avaliacao.nota, 0) / itens.filter(t => t.avaliacao).length : null })
}
function exportar(gid, uid, admin) {
    const r = listar(gid, uid, admin, { arquivados: true }); if (!r.ok) return r
    const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"'
    const linhas = [['id','assunto','autor','status','prioridade','categoria','responsavel','criado_em'].join(';'), ...r.itens.map(t => [t.id,t.assunto,t.autor,t.status,t.prioridade,t.categoria,t.responsavel,new Date(t.criadoEm).toISOString()].map(q).join(';'))]
    return resultado(true, { csv: linhas.join('\n') })
}
function cancelar(gid, uid, id) {
    const r = exigirTicket(gid, id); if (r.erro) return resultado(false, r)
    if (r.t.autor !== String(uid) || r.t.status !== 'aberto') return resultado(false, { erro: 'Somente o autor cancela chamado ainda aberto.' })
    return alterar(r.g, r.t, uid, 'ticket_cancelado', '', () => { r.t.status = 'fechado'; r.t.fechadoEm = Date.now() })
}
module.exports = { STATUS, PRIORIDADES, criar, listar, ver, atribuir, assumir, liberar, status, prioridade, categoria, tags, seguir, comentar, comentarios, historico, fechar, reabrir, resolver, escalar, transferir, arquivar, buscar, meus, pendentes, atrasados, estatisticas, configuracao, configurar, filas, filaAdicionar, moverFila, categorias, categoriaAdicionar, categoriaRemover, adicionarTexto, removerTexto, editarTexto, listarTexto, aplicarMacro, vincular, feedback, avaliacoes, relatorio, exportar, cancelar, _db: db }
