const path = require('path')
const { teste, secao } = require('./_helpers')

module.exports = async (_handler, R) => {
    secao('Lote 6 — denúncias privadas e moderação')
    const S = require(path.join(R, 'src/lib/social-grupo'))
    const comandos = require(path.join(R, 'src/commands'))
    const nomes = ['denunciar', 'denuncias', 'resolverdenuncia', 'retirardenuncia']
    teste('quatro comandos canônicos novos e distintos', nomes.every(n => comandos[n]?.name === n) && new Set(nomes.map(n => comandos[n].name)).size === 4)
    teste('todos exigem contexto de grupo e categoria grupo', nomes.every(n => comandos[n].groupOnly && comandos[n].categoria === 'grupo'))
    teste('consulta e resolução de denúncias exigem admin', comandos.denuncias.adminOnly && comandos.resolverdenuncia.adminOnly && !comandos.denunciar.adminOnly)

    const chat = '120363777777777@g.us', outroChat = '120363666666666@g.us'
    const R1 = '5577444400001', R2 = '5577444400002', T1 = '5577444400003', ADMIN = '5577444400004'
    const criada = S.criarDenuncia(chat, R1, T1, 'Compartilhou link suspeito no grupo')
    teste('cria denúncia com ID rastreável e estado aberto', criada.ok && /^D\d{5}$/.test(criada.denuncia.id) && criada.denuncia.estado === 'aberta')
    teste('denúncia aparece apenas no grupo correspondente', S.listarDenuncias(chat).some(d => d.id === criada.denuncia.id) && S.listarDenuncias(outroChat).length === 0)
    teste('bloqueia denúncia duplicada ainda aberta', !S.criarDenuncia(chat, R1, T1, 'Mesmo motivo novamente').ok)
    teste('bloqueia auto-denúncia e motivo curto', !S.criarDenuncia(chat, R1, R1, 'motivo completo').ok && !S.criarDenuncia(chat, R1, R2, 'curto').ok)
    teste('somente autor pode retirar denúncia', !S.retirarDenuncia(chat, criada.denuncia.id, R2).ok)
    const resolvida = S.resolverDenuncia(chat, criada.denuncia.id, ADMIN, 'Analisado pela equipe')
    teste('admin resolve e registra responsável/nota', resolvida.ok && resolvida.denuncia.estado === 'resolvida' && resolvida.denuncia.resolvidaPor === ADMIN && resolvida.denuncia.nota === 'Analisado pela equipe')
    teste('denúncia resolvida sai da fila e não pode resolver de novo', S.listarDenuncias(chat).length === 0 && !S.resolverDenuncia(chat, criada.denuncia.id, ADMIN).ok)

    const retirada = S.criarDenuncia(chat, R1, R2, 'Comportamento ofensivo recorrente')
    const r = S.retirarDenuncia(chat, retirada.denuncia.id, R1)
    teste('autor pode retirar e encerrar a própria denúncia', r.ok && r.denuncia.estado === 'retirada' && S.listarDenuncias(chat).length === 0)
    teste('não resolve denúncia de outro grupo', !S.resolverDenuncia(outroChat, retirada.denuncia.id, ADMIN).ok)

    const limiteChat = '120363555555555@g.us'
    const ids = []
    for (let i = 0; i < 5; i++) {
        const x = S.criarDenuncia(limiteChat, R1, String(5577000000100 + i), 'Motivo detalhado número ' + i)
        if (x.ok) ids.push(x.denuncia.id)
    }
    teste('limita cinco denúncias abertas por pessoa no mesmo grupo', ids.length === 5 && !S.criarDenuncia(limiteChat, R1, '5577000000199', 'Sexto motivo detalhado').ok)
    for (const id of ids) S.retirarDenuncia(limiteChat, id, R1)
}
