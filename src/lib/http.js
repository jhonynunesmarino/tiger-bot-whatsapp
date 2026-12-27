// Cliente HTTP carregado sob demanda: testes offline e comandos locais não exigem axios.
let instancia
function getClient() {
  if (!instancia) {
    let axios
    try { axios = require('axios') } catch { throw new Error('Dependência axios ausente. Execute npm ci.') }
    instancia = axios.create({ timeout: 15000, headers: { 'User-Agent': 'Mozilla/5.0 (Linux; Android 12) GARCOM-Bot' } })
  }
  return instancia
}
module.exports = { get: (...a) => getClient().get(...a), post: (...a) => getClient().post(...a), request: (...a) => getClient().request(...a) }
