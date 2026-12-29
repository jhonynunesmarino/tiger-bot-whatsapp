// Política de reconexão exponencial com teto e jitter.
// maxTentativas=0 significa continuar tentando indefinidamente (exceto logout).
function criarPoliticaReconexao({
    baseMs = 2000,
    maxMs = 60000,
    maxTentativas = 0,
    jitter = 0.2,
    random = Math.random
} = {}) {
    return {
        atraso(tentativa) {
            const n = Math.max(1, Number(tentativa) || 1)
            const expoente = Math.min(30, n - 1)
            const base = Math.min(maxMs, baseMs * (2 ** expoente))
            const variacao = Math.max(0, Math.min(1, jitter))
            const fator = 1 - variacao + (2 * variacao * random())
            return Math.max(0, Math.min(maxMs, Math.round(base * fator)))
        },
        deveContinuar(tentativa) {
            return maxTentativas <= 0 || tentativa <= maxTentativas
        }
    }
}
module.exports = { criarPoliticaReconexao }
