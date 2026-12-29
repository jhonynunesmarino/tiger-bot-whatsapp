// 🎙️ #addsom — regras e processamento em src/lib/figaddsom.js
module.exports = {
    name: 'addsom',
    description: 'Adiciona áudio a uma figurinha WebP existente',
    run: (sock, msg, ctx) => require('../../lib/figaddsom').comando(sock, msg, ctx)
}
