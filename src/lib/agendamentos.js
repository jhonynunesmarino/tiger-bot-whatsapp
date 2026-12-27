// Agenda de serviços por grupo: reservas, disponibilidade, equipe, recursos e histórico.
const { criarStore } = require('./store')
const db = criarStore('agendamentos', { grupos: {} })
const ATIVOS = new Set(['pendente', 'confirmado'])
const texto = v => String(v ?? '').trim()
const ok = (dados = {}) => ({ ok: true, ...dados })
const erro = mensagem => ({ ok: false, erro: mensagem })
function grupo(id) {
    if (!id || !String(id).endsWith('@g.us')) return null
    const key = String(id)
    if (!db.data.grupos[key]) db.data.grupos[key] = {
        seq: 1, seqBloqueio: 1, agendamentos: {}, equipe: [], profissionais: [], servicos: [{ nome: 'consulta', duracao: 30, preco: 0 }],
        recursos: [], categorias: ['geral'], listaEspera: [], bloqueios: [], historico: [],
        config: { ativo: true, antecedenciaMin: 30, janelaDias: 90, maxDia: 30, duracaoPadrao: 30, local: '' },
        horarios: Object.fromEntries(Array.from({ length: 7 }, (_, d) => [d, { inicio: '08:00', fim: '20:00' }]))
    }
    const g = db.data.grupos[key]
    g.agendamentos ||= {}; g.equipe ||= []; g.profissionais ||= []; g.servicos ||= [{ nome: 'consulta', duracao: 30, preco: 0 }]
    g.recursos ||= []; g.categorias ||= ['geral']; g.listaEspera ||= []; g.bloqueios ||= []; g.historico ||= []
    g.config = { ativo: true, antecedenciaMin: 30, janelaDias: 90, maxDia: 30, duracaoPadrao: 30, local: '', ...(g.config || {}) }
    g.horarios ||= Object.fromEntries(Array.from({ length: 7 }, (_, d) => [d, { inicio: '08:00', fim: '20:00' }]))
    return g
}
function salvar(g) { db.salvar(); return g }
function staff(g, uid, admin) { return Boolean(admin || g.equipe.includes(String(uid))) }
function evento(g, tipo, uid, id, detalhe = '') {
    const e = { tipo, autor: String(uid), id: id || null, detalhe: texto(detalhe).slice(0, 180), em: Date.now() }
    g.historico.push(e)
    if (id && g.agendamentos[id]) {
        const a = g.agendamentos[id]
        a.historico ||= []; a.historico.push(e)
        if (a.historico.length > 300) a.historico.splice(0, a.historico.length - 300)
    }
    if (g.historico.length > 1500) g.historico.splice(0, g.historico.length - 1500)
}
function idNovo(g) { return 'A' + String(g.seq++).padStart(6, '0') }
function buscar(g, id) { return g.agendamentos[String(id || '').toUpperCase()] || null }
function dataHora(data, hora) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(texto(data)) || !/^\d{2}:\d{2}$/.test(texto(hora))) return NaN
    const d = new Date(data + 'T' + hora + ':00')
    return Number.isNaN(d.getTime()) ? NaN : d.getTime()
}
function sobrepoe(a, b) { return a.inicio < b.fim && b.inicio < a.fim }
function conflito(g, inicio, fim, profissional, ignorarId) {
    const probe = { inicio, fim }
    for (const a of Object.values(g.agendamentos)) {
        if (a.id === ignorarId || !ATIVOS.has(a.estado)) continue
        if (profissional && a.profissional && a.profissional !== profissional) continue
        if (sobrepoe(probe, { inicio: a.inicio, fim: a.fim })) return a
    }
    for (const b of g.bloqueios) if (sobrepoe(probe, b)) return { bloqueio: b }
    return null
}
function podeData(g, inicio) {
    const agora = Date.now()
    return inicio >= agora + g.config.antecedenciaMin * 60000 && inicio <= agora + g.config.janelaDias * 86400000
}
function criar(gid, uid, data, hora, servico = 'consulta', profissional = '', observacao = '') {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!g.config.ativo) return erro('A agenda está desativada neste grupo.')
    const inicio = dataHora(data, hora); if (!Number.isFinite(inicio)) return erro('Data/hora inválida. Use AAAA-MM-DD HH:MM.')
    if (!podeData(g, inicio)) return erro('Horário fora da janela permitida ou com antecedência insuficiente.')
    const s = g.servicos.find(x => x.nome === texto(servico).toLowerCase())
    if (!s) return erro('Serviço inexistente. Consulte #agendamentoservicos.')
    const prof = texto(profissional).toLowerCase()
    if (prof && !g.profissionais.includes(prof)) return erro('Profissional inexistente. Consulte #agendamentoprofissionais.')
    const duracao = s.duracao || g.config.duracaoPadrao
    const fim = inicio + duracao * 60000
    const dia = new Date(inicio).toISOString().slice(0, 10)
    if (Object.values(g.agendamentos).filter(a => new Date(a.inicio).toISOString().slice(0, 10) === dia && !['cancelado','recusado','faltou'].includes(a.estado)).length >= g.config.maxDia) return erro('Limite diário de agendamentos atingido.')
    const choque = conflito(g, inicio, fim, prof, null)
    if (choque) return erro(choque.bloqueio ? 'Horário bloqueado.' : 'Horário indisponível; já existe uma reserva neste intervalo.')
    const id = idNovo(g)
    const a = { id, cliente: String(uid), servico: s.nome, profissional: prof || null, inicio, fim, duracao, estado: 'pendente', categoria: 'geral', tags: [], local: g.config.local, observacao: texto(observacao).slice(0, 500), lembreteEm: null, criadoEm: Date.now(), atualizadoEm: Date.now(), historico: [] }
    g.agendamentos[id] = a; evento(g, 'criado', uid, id, s.nome); salvar(g)
    return ok({ agendamento: { ...a } })
}
function visivel(a, uid, admin, g) { return staff(g, uid, admin) || a.cliente === String(uid) }
function listar(gid, uid, admin, filtros = {}) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    let itens = Object.values(g.agendamentos).filter(a => visivel(a, uid, admin, g))
    if (filtros.estado) itens = itens.filter(a => a.estado === filtros.estado)
    if (filtros.de) itens = itens.filter(a => a.inicio >= filtros.de)
    if (filtros.ate) itens = itens.filter(a => a.inicio < filtros.ate)
    if (filtros.texto) { const q = texto(filtros.texto).toLowerCase(); itens = itens.filter(a => [a.id,a.servico,a.cliente,a.profissional,a.observacao].join(' ').toLowerCase().includes(q)) }
    return ok({ itens: itens.sort((a,b) => a.inicio - b.inicio).map(a => ({ ...a })) })
}
function ver(gid, uid, admin, id) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    const a = buscar(g, id); if (!a || !visivel(a, uid, admin, g)) return erro('Agendamento não encontrado.')
    return ok({ agendamento: { ...a, tags: [...a.tags], historico: [...a.historico] } })
}
function alterarEstado(gid, uid, admin, id, estado) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    const a = buscar(g, id); if (!a) return erro('Agendamento não encontrado.')
    if (!staff(g, uid, admin) && a.cliente !== String(uid)) return erro('Sem permissão para alterar este agendamento.')
    if (!staff(g, uid, admin) && !['cancelado'].includes(estado)) return erro('Somente a equipe pode alterar este estado.')
    const permitidos = { confirmado: ['pendente'], recusado: ['pendente'], cancelado: ['pendente','confirmado'], finalizado: ['confirmado'], faltou: ['confirmado'] }
    if (!permitidos[estado] || !permitidos[estado].includes(a.estado)) return erro('Transição de estado inválida.')
    a.estado = estado; a.atualizadoEm = Date.now(); evento(g, estado, uid, id); salvar(g)
    return ok({ agendamento: { ...a } })
}
function reagendar(gid, uid, admin, id, data, hora) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    const a = buscar(g, id); if (!a) return erro('Agendamento não encontrado.')
    if (!staff(g, uid, admin) && a.cliente !== String(uid)) return erro('Sem permissão para reagendar.')
    if (!ATIVOS.has(a.estado)) return erro('Somente reservas pendentes ou confirmadas podem ser reagendadas.')
    const inicio = dataHora(data, hora); if (!Number.isFinite(inicio) || !podeData(g, inicio)) return erro('Nova data/hora inválida ou fora da janela permitida.')
    const fim = inicio + a.duracao * 60000
    const choque = conflito(g, inicio, fim, a.profissional, id)
    if (choque) return erro('Novo horário indisponível.')
    a.inicio = inicio; a.fim = fim; a.atualizadoEm = Date.now(); evento(g, 'reagendado', uid, id, data + ' ' + hora); salvar(g)
    return ok({ agendamento: { ...a } })
}
function lista(gid, campo) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    return ok({ itens: [...g[campo]].map(x => typeof x === 'object' ? { ...x } : x) })
}
function adicionarNome(gid, uid, admin, campo, nome) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!admin) return erro('Somente administrador pode cadastrar itens.')
    const n = texto(nome).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-')
    if (!/^[a-z0-9-]{3,30}$/.test(n) || !Array.isArray(g[campo]) || g[campo].includes(n) || g[campo].length >= 100) return erro('Nome inválido, duplicado ou limite atingido.')
    g[campo].push(n); evento(g, campo + '_adicionado', uid, null, n); salvar(g); return ok({ itens: [...g[campo]] })
}
function removerNome(gid, uid, admin, campo, nome) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!admin) return erro('Somente administrador pode remover itens.')
    const n = texto(nome).toLowerCase()
    if (!g[campo].includes(n)) return erro('Item não encontrado.')
    if (campo === 'servicos' && Object.values(g.agendamentos).some(a => a.servico === n && ATIVOS.has(a.estado))) return erro('Serviço possui reservas ativas.')
    g[campo] = g[campo].filter(x => x !== n); evento(g, campo + '_removido', uid, null, n); salvar(g); return ok({ itens: [...g[campo]] })
}
function profissionais(gid) { return lista(gid, 'profissionais') }
function profissionalAdicionar(gid, uid, admin, nome) { return adicionarNome(gid, uid, admin, 'profissionais', nome) }
function profissionalRemover(gid, uid, admin, nome) { const g = grupo(gid); if (!g) return erro('Use em um grupo.'); const n = texto(nome).toLowerCase(); if (Object.values(g.agendamentos).some(a => a.profissional === n && ATIVOS.has(a.estado))) return erro('Profissional possui reservas ativas.'); return removerNome(gid, uid, admin, 'profissionais', nome) }
function servicos(gid) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    return ok({ itens: g.servicos.map(x => ({ ...x })) })
}
function servicoAdicionar(gid, uid, admin, nome, duracao = 30, preco = 0) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!admin) return erro('Somente administrador pode cadastrar serviços.')
    const n = texto(nome).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-')
    const d = Number(duracao), p = Number(preco)
    if (!/^[a-z0-9-]{3,30}$/.test(n) || !Number.isInteger(d) || d < 5 || d > 480 || !Number.isFinite(p) || p < 0 || g.servicos.some(x => x.nome === n)) return erro('Serviço, duração ou preço inválido.')
    g.servicos.push({ nome: n, duracao: d, preco: p }); evento(g, 'servico_adicionado', uid, null, n); salvar(g); return ok({ itens: g.servicos.map(x => ({ ...x })) })
}
function servicoRemover(gid, uid, admin, nome) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!admin) return erro('Somente administrador pode remover serviços.')
    const n = texto(nome).toLowerCase()
    if (!g.servicos.some(x => x.nome === n)) return erro('Serviço não encontrado.')
    if (Object.values(g.agendamentos).some(a => a.servico === n && ATIVOS.has(a.estado))) return erro('Serviço possui reservas ativas.')
    g.servicos = g.servicos.filter(x => x.nome !== n); evento(g, 'servico_removido', uid, null, n); salvar(g); return ok({ itens: g.servicos.map(x => ({ ...x })) })
}
function disponibilidade(gid, data, profissional = '') {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!/^\d{4}-\d{2}-\d{2}$/.test(texto(data))) return erro('Use a data AAAA-MM-DD.')
    const dia = new Date(data + 'T12:00:00').getDay(), h = g.horarios[dia]
    if (!h) return ok({ slots: [] })
    const start = dataHora(data, h.inicio), end = dataHora(data, h.fim), slots = []
    for (let t = start; t + g.config.duracaoPadrao * 60000 <= end; t += 30 * 60000) {
        if (t < Date.now() + g.config.antecedenciaMin * 60000) continue
        if (!conflito(g, t, t + g.config.duracaoPadrao * 60000, texto(profissional), null)) slots.push(new Date(t).toISOString().slice(11,16))
    }
    return ok({ slots })
}
function bloquear(gid, uid, admin, data, hora, duracao, motivo = '') {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!admin) return erro('Somente administrador pode bloquear horários.')
    const inicio = dataHora(data, hora), d = Number(duracao)
    if (!Number.isFinite(inicio) || inicio <= Date.now() || !Number.isInteger(d) || d < 5 || d > 1440) return erro('Data, hora ou duração inválida.')
    if (conflito(g, inicio, inicio + d * 60000, '', null)) return erro('Já existe reserva ou bloqueio nesse intervalo.')
    const b = { id: 'B' + String(g.seqBloqueio++).padStart(5, '0'), inicio, fim: inicio + d * 60000, motivo: texto(motivo).slice(0,120) }
    g.bloqueios.push(b); evento(g, 'horario_bloqueado', uid, null, b.id); salvar(g); return ok({ bloqueio: { ...b } })
}
function desbloquear(gid, uid, admin, id) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!admin) return erro('Somente administrador pode desbloquear horários.')
    const b = g.bloqueios.find(x => x.id === id); if (!b) return erro('Bloqueio não encontrado.')
    g.bloqueios = g.bloqueios.filter(x => x.id !== id); evento(g, 'horario_desbloqueado', uid, null, id); salvar(g); return ok({ bloqueios: [...g.bloqueios] })
}
function recursos(gid) { return lista(gid, 'recursos') }
function recursoAdicionar(gid, uid, admin, nome) { return adicionarNome(gid, uid, admin, 'recursos', nome) }
function recursoRemover(gid, uid, admin, nome) { const g = grupo(gid); if (!g) return erro('Use em um grupo.'); const n = texto(nome).toLowerCase(); if (Object.values(g.agendamentos).some(a => a.recurso === n && ATIVOS.has(a.estado))) return erro('Recurso está vinculado a reservas ativas.'); return removerNome(gid, uid, admin, 'recursos', nome) }
function recursoAtribuir(gid, uid, admin, id, nome) { const g = grupo(gid); if (!g) return erro('Use em um grupo.'); if (!staff(g, uid, admin)) return erro('Somente equipe pode atribuir recursos.'); const a = buscar(g, id), n = texto(nome).toLowerCase(); if (!a) return erro('Agendamento não encontrado.'); if (!ATIVOS.has(a.estado)) return erro('Somente reservas ativas recebem recursos.'); if (!g.recursos.includes(n)) return erro('Recurso inexistente.'); for (const x of Object.values(g.agendamentos)) if (x.id !== a.id && x.recurso === n && ATIVOS.has(x.estado) && sobrepoe(a, x)) return erro('Recurso já está reservado nesse horário.'); a.recurso = n; evento(g, 'recurso_atribuido', uid, id, n); salvar(g); return ok({ agendamento: { ...a } }) }
function esperaAdicionar(gid, uid, data, servico, observacao = '') {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    const inicio = dataHora(data, '12:00'); if (!Number.isFinite(inicio) || inicio < Date.now()) return erro('Informe uma data futura válida.')
    if (!g.servicos.some(x => x.nome === texto(servico).toLowerCase())) return erro('Serviço inexistente.')
    const item = { id: 'E' + String(g.listaEspera.length + 1).padStart(5,'0'), cliente: String(uid), data, servico: texto(servico).toLowerCase(), observacao: texto(observacao).slice(0,180), criadoEm: Date.now() }
    if (g.listaEspera.some(x => x.cliente === item.cliente && x.data === data && x.servico === item.servico)) return erro('Você já está na lista de espera para esse serviço/data.')
    g.listaEspera.push(item); evento(g, 'lista_espera_adicionada', uid, null, item.id); salvar(g); return ok({ item: { ...item } })
}
function listaEspera(gid, uid, admin) { const g = grupo(gid); return g ? ok({ itens: g.listaEspera.filter(x => staff(g, uid, admin) || x.cliente === String(uid)).map(x => ({ ...x })) }) : erro('Use em um grupo.') }
function esperaRemover(gid, uid, admin, id) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    const item = g.listaEspera.find(x => x.id === id)
    if (!item || (!admin && item.cliente !== String(uid))) return erro('Registro não encontrado.')
    g.listaEspera = g.listaEspera.filter(x => x.id !== id); evento(g, 'lista_espera_removida', uid, null, id); salvar(g); return ok({ itens: [...g.listaEspera] })
}
function configuracao(gid) { const g = grupo(gid); return g ? ok({ config: { ...g.config } }) : erro('Use em um grupo.') }
function configurar(gid, uid, admin, chave, valor) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!admin) return erro('Somente administrador pode configurar a agenda.')
    const k = texto(chave), v = texto(valor)
    if (k === 'ativo') { if (!['on','off'].includes(v)) return erro('Use ativo on|off.'); g.config.ativo = v === 'on' }
    else if (k === 'antecedencia') { const n = Number(v); if (!Number.isInteger(n) || n < 0 || n > 10080) return erro('Antecedência deve ser de 0 a 10080 minutos.'); g.config.antecedenciaMin = n }
    else if (k === 'janela') { const n = Number(v); if (!Number.isInteger(n) || n < 1 || n > 365) return erro('Janela deve ser de 1 a 365 dias.'); g.config.janelaDias = n }
    else if (k === 'maxdia') { const n = Number(v); if (!Number.isInteger(n) || n < 1 || n > 200) return erro('Limite diário deve ser de 1 a 200.'); g.config.maxDia = n }
    else if (k === 'duracao') { const n = Number(v); if (!Number.isInteger(n) || n < 5 || n > 480) return erro('Duração padrão deve ser de 5 a 480 minutos.'); g.config.duracaoPadrao = n }
    else if (k === 'local') g.config.local = v.slice(0, 160)
    else return erro('Chave desconhecida. Use ativo, antecedencia, janela, maxdia, duracao ou local.')
    evento(g, 'configuracao_alterada', uid, null, k + '=' + v); salvar(g); return ok({ config: { ...g.config } })
}
function horarios(gid) { const g = grupo(gid); return g ? ok({ horarios: { ...g.horarios } }) : erro('Use em um grupo.') }
function horarioAdicionar(gid, uid, admin, dia, inicio, fim) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!admin) return erro('Somente administrador pode editar horários.')
    const d = Number(dia)
    if (!Number.isInteger(d) || d < 0 || d > 6 || !/^\d{2}:\d{2}$/.test(inicio) || !/^\d{2}:\d{2}$/.test(fim) || inicio >= fim) return erro('Use dia 0-6 e horários HH:MM com início anterior ao fim.')
    g.horarios[d] = { inicio, fim }; evento(g, 'horario_definido', uid, null, d + ' ' + inicio + '-' + fim); salvar(g); return ok({ horarios: { ...g.horarios } })
}
function horarioRemover(gid, uid, admin, dia) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!admin) return erro('Somente administrador pode editar horários.')
    const d = Number(dia); if (!Number.isInteger(d) || d < 0 || d > 6) return erro('Dia deve ser 0 (domingo) a 6 (sábado).')
    delete g.horarios[d]; evento(g, 'horario_removido', uid, null, d); salvar(g); return ok({ horarios: { ...g.horarios } })
}
function lembrete(gid, uid, id, minutos) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    const a = buscar(g, id); if (!a || (!staff(g, uid, false) && a.cliente !== String(uid))) return erro('Agendamento não encontrado.')
    const n = Number(minutos); if (!Number.isInteger(n) || n < 5 || n > 10080) return erro('Lembrete deve ser entre 5 e 10080 minutos antes.')
    a.lembreteEm = a.inicio - n * 60000; evento(g, 'lembrete_definido', uid, id, n + ' min'); salvar(g); return ok({ agendamento: { ...a } })
}
function lembretes(gid, uid, admin) {
    const r = listar(gid, uid, admin)
    if (!r.ok) return r
    return ok({ itens: r.itens.filter(a => a.lembreteEm).map(a => ({ id: a.id, cliente: a.cliente, lembreteEm: a.lembreteEm, inicio: a.inicio })) })
}
function tags(gid, uid, admin, id, valor) {
    const r = ver(gid, uid, admin, id); if (!r.ok) return r
    const g = grupo(gid), a = buscar(g, id)
    if (!staff(g, uid, admin)) return erro('Somente equipe pode alterar marcadores.')
    a.tags = [...new Set(texto(valor).split(',').map(x => x.trim().toLowerCase()).filter(Boolean))].slice(0,10)
    evento(g, 'tags_alteradas', uid, id); salvar(g); return ok({ agendamento: { ...a } })
}
function campo(gid, uid, admin, id, chave, valor) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    const a = buscar(g, id); if (!a || (!staff(g, uid, admin) && a.cliente !== String(uid))) return erro('Agendamento não encontrado.')
    if (chave === 'local' || chave === 'observacao') a[chave] = texto(valor).slice(0,500)
    else return erro('Campo inválido.')
    evento(g, chave + '_alterado', uid, id); salvar(g); return ok({ agendamento: { ...a } })
}
function presenca(gid, uid, admin, id, valor) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!staff(g, uid, admin)) return erro('Somente equipe pode registrar presença.')
    if (!['compareceu','faltou'].includes(valor)) return erro('Use compareceu|faltou.')
    return alterarEstado(gid, uid, admin, id, valor === 'faltou' ? 'faltou' : 'finalizado')
}
function historico(gid, uid, admin, id) { const r = ver(gid, uid, admin, id); return r.ok ? ok({ itens: [...r.agendamento.historico] }) : r }
function liberar(gid, uid, admin, id) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!staff(g, uid, admin)) return erro('Somente equipe pode liberar profissional.')
    const a = buscar(g, id); if (!a) return erro('Agendamento não encontrado.')
    a.profissional = null; a.atualizadoEm = Date.now(); evento(g, 'profissional_liberado', uid, id); salvar(g); return ok({ agendamento: { ...a } })
}
function categoria(gid, uid, admin, id, nome) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!staff(g, uid, admin)) return erro('Somente equipe pode classificar.')
    const n = texto(nome).toLowerCase(); if (!g.categorias.includes(n)) return erro('Categoria inexistente.')
    const a = buscar(g, id); if (!a) return erro('Agendamento não encontrado.')
    a.categoria = n; evento(g, 'categoria_alterada', uid, id, n); salvar(g); return ok({ agendamento: { ...a } })
}
function categoriaAdicionar(gid, uid, admin, nome) { return adicionarNome(gid, uid, admin, 'categorias', nome) }
function categoriaRemover(gid, uid, admin, nome) {
    const g = grupo(gid); if (!g) return erro('Use em um grupo.')
    if (!admin) return erro('Somente administrador pode remover categorias.')
    const n = texto(nome).toLowerCase()
    if (!g.categorias.includes(n)) return erro('Categoria não encontrada.')
    if (Object.values(g.agendamentos).some(a => a.categoria === n && ATIVOS.has(a.estado))) return erro('Categoria possui reservas ativas.')
    g.categorias = g.categorias.filter(x => x !== n); salvar(g); return ok({ itens: [...g.categorias] })
}
function estatisticas(gid, uid, admin) {
    const r = listar(gid, uid, admin); if (!r.ok) return r
    const itens = r.itens, estados = {}
    for (const a of itens) estados[a.estado] = (estados[a.estado] || 0) + 1
    return ok({ total: itens.length, estados, servicos: Object.fromEntries([...new Set(itens.map(a => a.servico))].map(s => [s, itens.filter(a => a.servico === s).length])) })
}
function relatorio(gid, uid, admin, de, ate) {
    const inicio = de ? new Date(de + 'T00:00:00').getTime() : Date.now() - 30 * 86400000
    const fim = ate ? new Date(ate + 'T23:59:59').getTime() : Date.now() + 86400000
    const r = listar(gid, uid, admin, { de: inicio, ate: fim }); return r.ok ? ok({ total: r.itens.length, itens: r.itens }) : r
}
function exportar(gid, uid, admin) {
    const r = listar(gid, uid, admin); if (!r.ok) return r
    const q = v => '"' + String(v ?? '').replace(/"/g,'""') + '"'
    const linhas = ['id,cliente,servico,profissional,inicio,estado', ...r.itens.map(a => [a.id,a.cliente,a.servico,a.profissional,new Date(a.inicio).toISOString(),a.estado].map(q).join(','))]
    return ok({ csv: linhas.join('\n'), total: r.itens.length })
}
module.exports = {
    _db: db, criar, listar, ver, alterarEstado, reagendar, profissionais, profissionalAdicionar, profissionalRemover,
    servicos, servicoAdicionar, servicoRemover, disponibilidade, bloquear, desbloquear, recursos, recursoAdicionar,
    recursoRemover, recursoAtribuir, esperaAdicionar, listaEspera, esperaRemover, configuracao, configurar, horarios, horarioAdicionar, horarioRemover,
    lembrete, lembretes, tags, campo, presenca, historico, liberar, categoria, categoriaAdicionar, categoriaRemover,
    estatisticas, relatorio, exportar
}
