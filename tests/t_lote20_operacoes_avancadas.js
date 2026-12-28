const path=require('path')
const {teste,secao}=require('./_helpers')
module.exports=async(_handler,R)=>{
 secao('Lote 20 — consulta e edição avançada dos registros existentes')
 const c=require(path.join(R,'src/commands')),M=require(path.join(R,'src/lib/menus')),G=require(path.join(R,'src/lib/grupos')),O=require(path.join(R,'src/lib/operacoes'))
 const specs=[
 ['estoque','extestoque',[['lote'],['validade'],['garantia'],['devolucao'],['inventario_ciclico'],['localizacao'],['kits'],['avaria'],['transferencia'],['reabastecimento']]],
 ['crm','extcrm',[['interacao'],['proposta'],['visita'],['indicacao'],['consentimento'],['preferencia'],['concorrente'],['motivo_perda'],['posvenda'],['renovacao']]],
 ['marketing','extmarketing',[['calendario'],['criativo'],['briefing'],['parceria'],['influenciador'],['evento'],['experimento'],['metricas'],['reclamacao'],['recompensa']]],
 ['financas','extfinancas',[['centro_custo'],['adiantamento'],['reembolso'],['nota_fiscal'],['comprovante'],['auditoria'],['divida'],['ativo'],['previsao'],['fechamento']]],
 ['logistica','extlogistica',[['coleta'],['ocorrencia'],['devolucao'],['janela'],['documento'],['combustivel'],['pedagio'],['temperatura'],['embalagem'],['avaria']]],
 ['comercio','extcomercio',[['fornecedor'],['garantia'],['troca'],['reserva'],['orcamento'],['comissao'],['condicao'],['posvenda'],['avaliacao'],['retirada']]],
 ['rh','extrh',[['candidato'],['entrevista'],['admissao'],['integracao'],['ferias'],['treinamento'],['feedback'],['documento'],['desligamento'],['beneficio']]],
 ['educacao','exteducacao',[['matricula'],['frequencia'],['material'],['atividade'],['recuperacao'],['certificado'],['tutoria'],['equipamento'],['ocorrencia'],['estagio']]],
 ['producao','extproducao',[['ordem_manutencao'],['setup'],['parada'],['amostra'],['lote'],['consumo'],['refugo'],['calibracao'],['turno'],['expedicao']]],
 ['eventos','exteventos',[['patrocinio'],['fornecedor'],['palestrante'],['sala'],['equipamento'],['credencial'],['voluntario'],['incidente'],['pesquisa'],['prestacao']]]
 ]
 const nomes=specs.flatMap(([cat,prefix,tipos])=>tipos.flatMap(([tipo])=>{const base=prefix+tipo.replace(/_/g,'');return [base+'ver',base+'editar']}))
 const canon=c[Symbol.for('garcom.lista')]
 teste('200 comandos canônicos novos, únicos e executáveis',nomes.length===200&&new Set(nomes).size===200&&nomes.every(n=>c[n]&&c[n].name===n&&typeof c[n].run==='function'&&canon.some(x=>x.name===n)))
 teste('nenhuma categoria/menu/atalho novo; categorias originais preservadas',M.CATEGORIAS.length===11&&specs.every(([cat])=>M.MENUS[cat]&&G.CATEGORIAS[cat])&&nomes.every(n=>M.comandosCitados().includes(n)&&specs.some(([cat])=>G.CATEGORIAS[cat][1].includes(n))))
 const gid='120363000000020@g.us',uid='5511999000200'
 let executados=0
 for(const [cat,prefix,tipos] of specs) for(const [tipo] of tipos){
  const base=prefix+tipo.replace(/_/g,'')
  const descricaoVer=String(c[base+'ver']?.description||'').toLowerCase()
  const descricaoEditar=String(c[base+'editar']?.description||'').toLowerCase()
  const especificas=!descricaoVer.includes('consulta detalhes e histórico básico')&&!descricaoEditar.includes('edita título, detalhes, prioridade')&&descricaoVer.includes('#'+base+'ver')&&descricaoEditar.includes('#'+base+'editar')
  teste(cat+' '+tipo+': descrições específicas identificam o comando e o registro',especificas,descricaoVer+' | '+descricaoEditar)
  const created=O.create(cat,gid,uid,tipo,'Registro lote 20 '+tipo,'Detalhes originais')
  if(!created.ok){teste(cat+' '+tipo+': registro de teste criado',false,created.erro);continue}
  const replies=[]
  const ctx={isGroup:true,from:gid,senderId:uid,isAdmin:false,isDono:false,prefix:'#',args:[created.item.id],reply:async t=>{replies.push(String(t));return true}}
  await c[base+'ver'].run(null,null,ctx)
  const viewOk=replies.length===1&&replies[0].includes(created.item.id)&&replies[0].includes('Detalhes originais')
  ctx.args=[created.item.id,'title','Título revisado lote 20']
  await c[base+'editar'].run(null,null,ctx)
  const after=O.get(cat,gid,created.item.id)
  const editOk=replies.length===2&&replies[1].includes('atualizado')&&after.ok&&after.item.title==='Título revisado lote 20'
  executados+=Number(viewOk)+Number(editOk)
  teste(cat+' '+tipo+': consulta e edição respeitam autoria e persistência',viewOk&&editOk,replies.join(' | '))
 }
 teste('200 handlers executaram operações reais (consulta + edição)',executados===200,'Handlers concluídos: '+executados+'/200')
}
