// Carregamento sob demanda com cache de módulo e métodos vinculados ao export original.
function criarLazy(carregar) {
    let modulo
    const obter = () => (modulo || (modulo = carregar()))
    return new Proxy(Object.create(null), {
        get(_alvo, propriedade) {
            if (propriedade === '__carregado') return Boolean(modulo)
            const valor = obter()[propriedade]
            return typeof valor === 'function' ? valor.bind(obter()) : valor
        },
        has(_alvo, propriedade) { return propriedade in obter() },
        ownKeys() { return Reflect.ownKeys(obter()) },
        getOwnPropertyDescriptor(_alvo, propriedade) {
            const descritor = Object.getOwnPropertyDescriptor(obter(), propriedade)
            return descritor ? { ...descritor, configurable: true } : undefined
        }
    })
}
const lazyRequire = (caminho) => criarLazy(() => require(caminho))
module.exports = { criarLazy, lazyRequire }
