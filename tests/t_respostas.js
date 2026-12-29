const { teste, secao } = require('./_helpers')
const { sucesso, erro, aviso, info } = require('../src/ui/respostas')
module.exports = async () => {
    secao('Respostas padronizadas')
    const ok = sucesso('COMPRA REALIZADA', ['Item adicionado.', 'Saldo atualizado.'])
    const falha = erro('AÇÃO NÃO CONCLUÍDA', ['Tente novamente.', 'Se persistir, avise o dono.'])
    const atencao = aviso('ATENÇÃO', 'Confira os dados antes de continuar.')
    const informacao = info('AJUDA', 'Use #menu para navegar.')
    teste('sucesso usa painel, emoji e bordas', /╭━━━/.test(ok) && /✅/.test(ok) && /╰━━/.test(ok))
    teste('erro usa padrão visual sem perder mensagem', /❌/.test(falha) && /Tente novamente/.test(falha))
    teste('aviso e informação têm identificadores próprios', /⚠️/.test(atencao) && /ℹ️/.test(informacao))
    teste('respostas padronizadas são texto puro e não JSON', !/^\s*[{[]/.test(ok + falha + atencao + informacao))
}
