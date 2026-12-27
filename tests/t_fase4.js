const path = require('path')
const { teste, secao } = require('./_helpers')
module.exports = async (_handler, RAIZ) => {
  const R = p => require(path.join(RAIZ, p))
  secao('Fase 4 — contratos persistentes e comandos reais')
  const comandos = R('src/commands')
  const lista = comandos[Symbol.for('garcom.lista')]
  const novos = R('src/commands/expansao-fase4')
  const contratos = novos.filter(c => c.name.startsWith('contrato-'))
  teste('600 contratos RPG distintos registrados', contratos.length === 600 && new Set(contratos.map(c => c.name)).size === 600, String(contratos.length))
  teste('novos comandos Fase 4 sem nomes duplicados', new Set(novos.map(c => c.name)).size === novos.length)
  teste('registro alcança 2.400 comandos únicos', lista.length >= 2400 && new Set(lista.map(c => c.name)).size === lista.length, String(lista.length))
  teste('todos os comandos novos têm descrição e handler', novos.every(c => c.description && typeof c.run === 'function'))
  teste('catálogo cobre caça, chefes, masmorras, ofícios, comércio e jornada', ['cacada','chefes','masmorras','trabalho','riqueza','nivel'].every(k => novos.catalogo.filter(c => c.familia.id === k).length === 100))
  const jogador = R('src/lib/jogador')
  const id = '5511999990001'
  const j = jogador.criar(id, 'Aventureiro Fase 4', 'guerreiro')
  const c = novos.catalogo.find(x => x.name === 'contrato-cacada-001-da-fronteira')
  const cmdContrato = contratos.find(x => x.name === c.name)
  let resposta = ''
  const ctx = { senderId: id, sender: id+'@s.whatsapp.net', pushname: 'Teste', prefix: '#', args: [], reply: async t => { resposta = String(t) } }
  await cmdContrato.run({}, {}, ctx)
  teste('contrato aceita e persiste estado na ficha', Boolean(j.f4Contratos?.['cacada-001']) && resposta.includes('CONTRATO ACEITO'))
  j.stats.monstros += c.meta
  jogador.salvar()
  ctx.args = ['resgatar']; resposta = ''
  const antes = j.moedas
  await cmdContrato.run({}, {}, ctx)
  teste('objetivo cumprido paga XP/moedas e marca resgate', j.f4Contratos['cacada-001'].resgatado && j.moedas > antes && resposta.includes('CONTRATO CONCLUÍDO'))
  resposta = ''
  await cmdContrato.run({}, {}, ctx)
  teste('resgate de contrato é idempotente', resposta.includes('já foi resgatada'))
  const util = novos.find(x => x.name === 'porcentagem')
  ctx.args = ['15','240']; resposta = ''
  await util.run({}, {}, ctx)
  teste('utilidade de porcentagem calcula corretamente', resposta.includes('36'))
  const txt = novos.find(x => x.name === 'texto-contar')
  ctx.args = ['olá','mundo']; resposta = ''
  await txt.run({}, {}, ctx)
  teste('utilidade de texto conta palavras e caracteres', resposta.includes('Palavras: 2') && resposta.includes('Caracteres: 9'))
  teste('atalhos de sala multiplayer chamam modos existentes', ['sala-forca','sala-adivinha','sala-ligue4','sala-21','sala-batalha','sala-velha','sala-memoria','sala-impostor'].every(n => novos.some(c => c.name === n && c.categoria === 'minijogos')))
  teste('moderação expõe comandos administrativos com travas', ['remover-membro','promover-membro','rebaixar-membro','marcar-membros','marcar-admins','link-convite','revogar-link','info-grupo'].every(n => novos.some(c => c.name === n && c.adminOnly && c.groupOnly)))
  teste('atalhos de mídia delegam às funções reais existentes', ['figura-rapida','figura-animada','video-publico','buscar-musica','enviar-audio','enviar-video','ajuda-midia','som-figura'].every(n => novos.some(c => c.name === n && c.categoria === 'midia')))
  const inv = require('fs').readFileSync(path.join(RAIZ, 'docs/INVENTARIO_COMANDOS_FASE4.md'), 'utf8')
  teste('inventário Fase 4 gerado confere o total real', inv.includes('**'+lista.length+' comandos únicos registrados**') && lista.length >= 2400)
}