// =====================================================================
// tests/run.js — npm test  (sem WhatsApp e sem internet: socket falso)
// Os bancos JSON de teste ficam numa pasta temporária, nunca em ./dados.
// =====================================================================
const fs = require('fs'), os = require('os'), path = require('path')
const { execFileSync } = require('child_process')
const RAIZ = path.resolve(__dirname, '..')
for (const d of fs.readdirSync(os.tmpdir())) if (d.startsWith('bot-test-')) fs.rmSync(path.join(os.tmpdir(), d), { recursive: true, force: true })
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bot-test-'))
process.chdir(tmp)   // ANTES de carregar as libs: o store calcula a pasta no require

// Shim de protocolo somente para testes offline quando a dependência Baileys não está instalada.
// Não substitui o pacote em produção: npm ci instala a implementação real.
const Module = require('module')
const originalLoad = Module._load
Module._load = function(request, parent, isMain) {
    if (request === '@itsliaaa/baileys') {
        try { return originalLoad.call(this, request, parent, isMain) } catch (e) {
            if (e.code !== 'MODULE_NOT_FOUND') throw e
            return {
                downloadContentFromMessage: async function* () { throw new Error('Baileys não instalado; execute npm ci') },
                prepareWAMessageMedia: async (o) => ({ stickerMessage: { sticker: o.sticker }, audioMessage: { audio: o.audio } }),
                generateMessageIDV2: () => 'TEST-MESSAGE-ID',
                proto: { Message: { encode: (obj) => ({ finish: () => Buffer.from([0xb2, 0x08, 0x00, 0x01]) }) } }
            }
        }
    }
    return originalLoad.call(this, request, parent, isMain)
}

const H = require('./_helpers')
const { teste, secao, placar } = H

const SUITES = (process.argv[2] ? process.argv.slice(2) : ['t_base', 't_dados', 't_brincadeiras', 't_performance', 't_minijogos', 't_rpg', 't_menus', 't_robustez', 't_global', 't_expansao', 't_video', 't_pesquisa', 't_play', 't_parte1', 't_grupos', 't_aluguel', 't_atalhos', 't_midia', 't_novidades', 't_v3', 't_security_v1', 't_ia', 't_lote1_grupo', 't_boasvindas_foto', 't_lote2_trocas', 't_lote3_amizades', 't_lote4_guildas', 't_lote5_lembretes', 't_lote6_denuncias', 't_lote5_projetos', 't_qualidade', 't_lote7_guildas_avancadas', 't_lote8_atendimento', 't_lote9_agendamentos', 't_lote10_estoque', 't_lote11_crm', 't_lote12_marketing', 't_lote13_financas', 't_lote14_logistica', 't_lote15_votacoes', 't_lote15_profissionais', 't_lote16_profissionais', 't_lote17_profissionais', 't_lote18_profissionais', 't_lote19_extensoes', 't_lote20_operacoes_avancadas', 't_lote21_social_economia', 't_lote22_fluxos_comunidade', 't_lote23_operacoes_especializadas', 't_lote24_recursos_whatsapp', 't_lote25_fluxos_operacionais', 't_lote26_fechamento_meta'])
;(async () => {
    const logOriginal = console.log
    const quieto = (f) => { console.log = () => {}; try { return f() } finally { console.log = logOriginal } }
    const handler = quieto(() => require(path.join(RAIZ, 'handler.js')))
    for (const s of SUITES) {
        const arq = path.join(__dirname, s + '.js')
        if (!fs.existsSync(arq)) continue
        try { await require(arq)(handler, RAIZ, { tmp }) } catch (e) { teste(`${s} executou sem exceção`, false, e.stack) }
    }
    console.log(`\n${placar.falhas ? '❌' : '✅'} ${placar.ok} ok, ${placar.falhas} falhas`)
    if (placar.falhas) console.log('Falhas:\n - ' + placar.lista.join('\n - '))
    setTimeout(() => process.exit(placar.falhas ? 1 : 0), 700)
})()
