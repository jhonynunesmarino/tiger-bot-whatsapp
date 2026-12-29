const fs = require('fs')
const path = require('path')
const M = require('../lib/moderacao-grupo')

const pastaDados = path.join(process.cwd(), 'dados')
const arquivo = path.join(pastaDados, 'antilink.json')

if (!fs.existsSync(pastaDados)) {
    fs.mkdirSync(pastaDados, { recursive: true })
}

function carregar() {
    try {
        if (!fs.existsSync(arquivo)) {
            fs.writeFileSync(arquivo, '{}', 'utf8')
        }

        return JSON.parse(fs.readFileSync(arquivo, 'utf8'))
    } catch {
        return {}
    }
}

function salvar(dados) {
    // grava em .tmp e renomeia: uma queda no meio não corrompe o arquivo
    fs.writeFileSync(`${arquivo}.tmp`, JSON.stringify(dados, null, 2), 'utf8')
    fs.renameSync(`${arquivo}.tmp`, arquivo)
}

module.exports = {
    name: 'antilink',
    aliases: ['anti-link'],
    groupOnly: true,
    adminOnly: true,
    botAdmin: true,

    run: async (sock, msg, {
        from,
        args,
        reply,
        isGroup
    }) => {

        if (!isGroup) {
            return reply('❌ *Esse comando só pode ser usado em grupos!*')
        }

        const opcao = String(args[0] || '').toLowerCase()

        const dados = carregar()
        const transferencia = M.obterTransferencia(from)

        if (!opcao) {
            const status = dados[from] === true ? '🟢 ATIVADO' : '🔴 DESATIVADO'

            return reply(
                `╭━━━〔 🔗 ANTILINK 〕━━━╮
┃
┃ 📊 *Status:* ${status}
┃ 🛡️ *Transferência:* ${transferencia.ativo ? '🟢 ATIVA' : '🔴 DESATIVADA'}
┃ ⚖️ *Punição:* ${transferencia.punicao}
┃
┣━━━〔 COMANDOS 〕━━━┫
┃
┃ ✅ #antilink on
┃ ❌ #antilink off
┃ 🛡️ #antilink transferencia on|off
┃ ⚖️ #antilink punir advertir|remover
┃
╰━━━━━━━━━━━━━━━━━━━━╯`
            )
        }

        if (opcao === 'transferencia' || opcao === 'transferência') {
            const escolha = String(args[1] || '').toLowerCase()
            if (['on', 'ativar', 'ativa'].includes(escolha)) {
                M.configurarTransferencia(from, true)
                return reply('🛡️ Proteção contra transferência de grupo ativada. Convites suspeitos em mensagens comuns e de pagamento serão removidos.')
            }
            if (['off', 'desativar', 'desativa'].includes(escolha)) {
                M.configurarTransferencia(from, false)
                return reply('🔕 Proteção contra transferência de grupo desativada.')
            }
            return reply('Use: #antilink transferencia on ou #antilink transferencia off')
        }

        if (opcao === 'punir' || opcao === 'punição' || opcao === 'punicao') {
            const escolha = String(args[1] || '').toLowerCase()
            if (!['advertir', 'remover'].includes(escolha)) return reply('Use: #antilink punir advertir ou #antilink punir remover')
            M.configurarTransferencia(from, undefined, escolha)
            return reply(`⚖️ Punição da proteção de transferência configurada: ${escolha}.`)
        }

        if (opcao === 'on' || opcao === 'ativar' || opcao === 'ativa') {

            if (dados[from] === true) {
                return reply('⚠️ *O AntiLink já está ativado neste grupo!*')
            }

            dados[from] = true
            salvar(dados)

            return reply(
                `╭━━━〔 🔗 ANTILINK 〕━━━╮
┃
┃ 🟢 *ANTILINK ATIVADO!*
┃
┃ 🚫 Links enviados no grupo
┃ serão removidos.
┃
┃ 👮 Administradores ficam
┃ protegidos.
┃
╰━━━━━━━━━━━━━━━━━━━━╯`
            )
        }

        if (opcao === 'off' || opcao === 'desativar' || opcao === 'desativa') {

            if (dados[from] !== true) {
                return reply('⚠️ *O AntiLink já está desativado neste grupo!*')
            }

            dados[from] = false
            salvar(dados)

            return reply(
                `╭━━━〔 🔗 ANTILINK 〕━━━╮
┃
┃ 🔴 *ANTILINK DESATIVADO!*
┃
┃ 🔓 Links podem ser enviados
┃ normalmente.
┃
╰━━━━━━━━━━━━━━━━━━━━╯`
            )
        }

        return reply(
            `❌ *Opção inválida!*

Use:
#antilink on
#antilink off`
        )
    }
}