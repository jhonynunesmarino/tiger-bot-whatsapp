const { teste, secao } = require('./_helpers')
const path = require('path')
module.exports = async () => {
    secao('Carregamento sob demanda')
    const { criarLazy } = require(path.resolve(__dirname, '../src/lib/lazy'))
    let cargas = 0
    const alvo = criarLazy(() => {
        cargas++
        return {
            estado: 7,
            somar(n) { return this.estado + n },
            identidade() { return this }
        }
    })
    teste('criar proxy não carrega o módulo', cargas === 0 && alvo.__carregado === false, 'cargas=' + cargas)
    teste('primeiro acesso carrega uma única vez', alvo.estado === 7 && cargas === 1 && alvo.__carregado)
    teste('métodos preservam this do módulo original', alvo.somar(5) === 12 && alvo.identidade() !== alvo)
    teste('acessos seguintes reutilizam o módulo', alvo.somar(1) === 8 && cargas === 1, 'cargas=' + cargas)
    teste('verificação de propriedades funciona', 'estado' in alvo && Object.keys(alvo).includes('somar'))
}
