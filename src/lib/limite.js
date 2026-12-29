// ============================================================
// 🚧 LIMITE — anti-flood por usuário/ação (em memória)
// ------------------------------------------------------------
// A checagem+marcação é síncrona: duas chamadas concorrentes não passam.
// O mapa tem teto rígido e política LRU para nunca crescer sem limite.
// ============================================================
const ultimo = new Map()
const MAX_CHAVES = 5000

function limitar(chave, ms, agora = Date.now()) {
    const t = ultimo.get(chave) || 0
    if (agora - t < ms) {
        // Atualiza a posição LRU sem alterar o instante do bloqueio.
        ultimo.delete(chave)
        ultimo.set(chave, t)
        return false
    }
    ultimo.delete(chave)
    ultimo.set(chave, agora)
    while (ultimo.size > MAX_CHAVES) ultimo.delete(ultimo.keys().next().value)
    return true
}

function _limpar() { ultimo.clear() }
function _estatisticas() { return { chaves: ultimo.size, maximo: MAX_CHAVES } }

module.exports = { limitar, _limpar, _estatisticas }
