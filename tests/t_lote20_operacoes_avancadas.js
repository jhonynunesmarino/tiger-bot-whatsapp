const path=require('path')
const {teste,secao}=require('./_helpers')
module.exports=async(_handler,R)=>{
 secao('Lote 20 — consulta e edição avançada dos registros existentes')
 const c=require(path.join(R,'src/commands')),M=require(path.join(R,'src/lib/menus')),G=require(path.join(R,'src/lib/grupos')),O=require(path.join(R,'src/lib/operacoes'))
 const specs=[
 ['estoque','extestoque',[['lote','Lotes e rastreabilidade'],['validade','Validade e vencimento'],['garantia','Garantias de produtos'],['devolucao','Devoluções ao fornecedor'],['inventario_ciclico','Contagens cíclicas'],['localizacao','Endereços de armazenagem'],['kits','Kits e composição'],['avaria','Avarias e perdas'],['transferencia','Transferências entre locais'],['reabastecimento','Ordens de reposição']]],
 ['crm','extcrm',[['interacao','Interações'],['proposta','Propostas'],['visita','Visitas'],['indicacao','Indicações'],['consentimento','Consentimentos'],['preferencia','Preferências'],['concorrente','Concorrentes'],['motivo_perda','Motivos de perda'],['posvenda','Pós-venda'],['renovacao','Renovações']]],
 ['marketing','extmarketing',[['calendario','Calendário'],['criativo','Criativos'],['briefing','Briefings'],['parceria','Parcerias'],['influenciador','Influenciadores'],['evento','Eventos promocionais'],['experimento','Experimentos'],['metricas','Métricas'],['reclamacao','Reclamações'],['recompensa','Recompensas']]],
 ['financas','extfinancas',[['centro_custo','Centros de custo'],['adiantamento','Adiantamentos'],['reembolso','Reembolsos'],['nota_fiscal','Notas fiscais'],['comprovante','Comprovantes'],['auditoria','Auditorias'],['divida','Dívidas'],['ativo','Ativos'],['previsao','Previsões'],['fechamento','Fechamentos']]],
 ['logistica','extlogistica',[['coleta','Coletas'],['ocorrencia','Ocorrências'],['devolucao','Logística reversa'],['janela','Janelas'],['documento','Documentos'],['combustivel','Combustíveis'],['pedagio','Pedágios'],['temperatura','Temperaturas'],['embalagem','Embalagens'],['avaria','Avarias']]],
 ['comercio','extcomercio',[['fornecedor','Fornecedores'],['garantia','Garantias'],['troca','Trocas'],['reserva','Reservas'],['orcamento','Orçamentos'],['comissao','Comissões'],['condicao','Condições'],['posvenda','Pós-venda'],['avaliacao','Avaliações'],['retirada','Retiradas']]],
 ['rh','extrh',[['candidato','Candidatos'],['entrevista','Entrevistas'],['admissao','Admissões'],['integracao','Integrações'],['ferias','Férias'],['treinamento','Treinamentos'],['feedback','Feedbacks'],['documento','Documentos'],['desligamento','Desligamentos'],['beneficio','Benefícios']]],
 ['educacao','exteducacao',[['matricula','Matrículas'],['frequencia','Frequências'],['material','Materiais'],['atividade','Atividades'],['recuperacao','Recuperações'],['certificado','Certificados'],['tutoria','Tutorias'],['equipamento','Equipamentos'],['ocorrencia','Ocorrências'],['estagio','Estágios']]],
 ['producao','extproducao',[['ordem_manutencao','Ordens de manutenção'],['setup','Setups'],['parada','Paradas'],['amostra','Amostras'],['lote','Lotes'],['consumo','Consumos'],['refugo','Refugos'],['calibracao','Calibrações'],['turno','Turnos'],['expedicao','Expedições']]],
 ['eventos','exteventos',[['patrocinio','Patrocínios'],['fornecedor','Fornecedores'],['palestrante','Palestrantes'],['sala','Salas'],['equipamento','Equipamentos'],['credencial','Credenciais'],['voluntario','Voluntários'],['incidente','Incidentes'],['pesquisa','Pesquisas'],['prestacao','Prestações']]]
 ]
 const nomes=specs.flatMap(([cat,prefix,tipos])=>tipos.flatMap(([tipo])=>{const b=prefix+tipo.replace(/_/g,'');return [b+'ver',b+'editar']}))
 const canon=c[Symbol.for('garcom.lista')]
 teste('200 comandos canônicos novos, únicos e executáveis',nomes.length===200&&new Set(nomes).size===200&&nomes.every(n=>c[n]&&c[n].name===n&&typeof c[n].run==='function'&&canon.some(x=>x.name===n)))
 teste('nenhuma categoria/menu/atalho novo; 34 categorias originais preservadas',M.CATEGORIAS.length===34&&specs.every(([cat])=>M.MENUS[cat]&&G.CATEGORIAS[cat])&&nomes.every(n=>M.comandosCitados().includes(n)&&specs.some(([cat])=>G.CATEGORIAS[cat][1].includes(n))))
 const gid='120363000000020@g.us',uid='5511999000200'
 let executados=0
 for(const [cat,prefix,tipos] of specs) for(const [tipo] of tipos){
  const base=prefix+tipo.replace(/_/g,'')
  const rotulo=tipos.find(x=>x[0]===tipo)?.[1]||tipo\n  const descricoesEspecificas=c[base+'ver'].description.toLowerCase().includes(rotulo.toLowerCase())&&c[base+'editar'].description.toLowerCase().includes(rotulo.toLowerCase())\n  teste(cat+' '+tipo+': descrições citam o tipo de registro',descricoesEspecificas,c[base+'ver'].description+' | '+c[base+'editar'].description)\n  const created=O.create(cat,gid,uid,tipo,'Registro lote 20 '+tipo,'Detalhes originais')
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
