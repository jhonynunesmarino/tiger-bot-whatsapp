// Utilitários leves de URL compartilhados sem carregar o downloader de mídia.
function extrairLink(texto) {
    const m = String(texto || '').match(/https?:\/\/[^\s<>"']+/i)
    if (!m || m[0].length > 2000) return null
    try {
        const u = new URL(m[0].replace(/[)\].,;!?]+$/, ''))
        return u.username || u.password ? null : u.href
    } catch { return null }
}
module.exports = { extrairLink }
