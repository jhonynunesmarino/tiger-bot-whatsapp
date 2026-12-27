const path = require('path')
const { teste, secao } = require('./_helpers')

module.exports = async (_handler, R) => {
    secao('Lote 5 — gestão de lembretes')
    const S = require(path.join(R, 'src/lib/social-grupo'))
    const comandos = require(path.join(R, 'src/commands'))
    const nomes = ['meuslembretes', 'cancelarlembrete', 'adiarlembrete']
    teste('três comandos canônicos novos e distintos', nomes.every(n => comandos[n]?.name === n) && new Set(nomes.map(n => comandos[n].name)).size === 3)
    teste('comandos de gestão estão na categoria utilidades', nomes.every(n => comandos[n].categoria === 'utilidades' && typeof comandos[n].run === 'function'))

    const dono = '5577555500001', outro = '5577555500002'
    const agora = Date.now()
    const criado = S.criarLembrete('120363000000000000@g.us', dono, 'Enviar relatório', 60000, agora)
    teste('cria lembrete com ID estável e prazo', Boolean(criado?.id) && /^L\\d{5}$/.test(criado.id) && criado.em === agora + 60000)
    teste('lista apenas lembretes do próprio usuário', S.listarLembretes(dono).some(x => x.id === criado.id) && S.listarLembretes(outro).length === 0)
    teste('outro usuário não pode cancelar nem adiar lembrete', !S.cancelarLembrete(outro, criado.id).ok && !S.adiarLembrete(outro, criado.id, 120000).ok)
    const adiado = S.adiarLembrete(dono, criado.id, 3600000, agora + 1000)
    teste('reagenda prazo a partir do momento atual', adiado.ok && adiado.lembrete.em === agora + 3601000)
    teste('rejeita prazos inválidos', !S.adiarLembrete(dono, criado.id, 1000).ok && !S.adiarLembrete(dono, criado.id, 8 * 86400000).ok)
    const cancelado = S.cancelarLembrete(dono, criado.id)
    teste('cancelamento remove o lembrete pendente', cancelado.ok && !S.listarLembretes(dono).some(x => x.id === criado.id))
    teste('não cancela duas vezes o mesmo lembrete', !S.cancelarLembrete(dono, criado.id).ok)

    const legado = { chat: '5511999999999@s.whatsapp.net', dono: outro, texto: 'Lembrete legado', em: agora + 90000 }
    S.db.data.lembretes.push(legado)
    const migrados = S.listarLembretes(outro)
    teste('lembretes antigos recebem ID automaticamente', migrados.some(x => x.texto === 'Lembrete legado' && /^L\\d{5}$/.test(x.id)))
    const idLegado = migrados.find(x => x.texto === 'Lembrete legado').id
    teste('lembrete legado pode ser cancelado pelo dono', S.cancelarLembrete(outro, idLegado).ok)

    const limitado = '5577555500003'
    const ids = []
    for (let i = 0; i < S.MAX_POR_PESSOA; i++) {
        const x = S.criarLembrete('5511999999999@s.whatsapp.net', limitado, 'Aviso ' + i, 60000, agora)
        if (x) ids.push(x.id)
    }
    teste('mantém limite de cinco lembretes por pessoa', ids.length === 5 && S.criarLembrete('5511999999999@s.whatsapp.net', limitado, 'Excedente', 60000, agora) === null)
    for (const id of ids) S.cancelarLembrete(limitado, id)
    teste('recusa criação fora da janela de 1 minuto a 7 dias', S.criarLembrete('5511999999999@s.whatsapp.net', dono, 'Prazo inválido', 1000, agora) === null)
}
