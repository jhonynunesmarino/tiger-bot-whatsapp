// Respostas de sistema consistentes; não altera os textos próprios dos comandos.
const { painel } = require('./whatsapp')

function resposta(tipo, titulo, linhas) {
    const icones = { sucesso: '✅', erro: '❌', aviso: '⚠️', info: 'ℹ️' }
    const rotulos = { sucesso: 'CONCLUÍDO', erro: 'NÃO FOI POSSÍVEL', aviso: 'ATENÇÃO', info: 'INFORMAÇÃO' }
    const conteudo = Array.isArray(linhas) ? linhas : [linhas]
    return painel((icones[tipo] || 'ℹ️') + ' ' + (titulo || rotulos[tipo] || 'INFORMAÇÃO'), [
        { linhas: conteudo.filter((x) => x !== undefined && x !== null).map((x) => String(x)) }
    ])
}
const sucesso = (titulo, linhas) => resposta('sucesso', titulo, linhas)
const erro = (titulo, linhas) => resposta('erro', titulo, linhas)
const aviso = (titulo, linhas) => resposta('aviso', titulo, linhas)
const info = (titulo, linhas) => resposta('info', titulo, linhas)

module.exports = { resposta, sucesso, erro, aviso, info }
