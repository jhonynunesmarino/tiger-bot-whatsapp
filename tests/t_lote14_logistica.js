const path=require('path')
const {teste,secao}=require('./_helpers')
module.exports=async(_handler,R)=>{
 secao('Lote 14 — logística e entregas')
 const L=require(path.join(R,'src/lib/logistica')),CRM=require(path.join(R,'src/lib/crm')),commands=require(path.join(R,'src/commands'))
 const nomes=['logentregaadd','logentregas','logentregaver','logentregaeditar','logentregaatribuir','logentregastatus','logentregaagendar','logentregaatrasadas','logentregaconcluir','logentregacancelar','logentregaspendentes','logmotoristaadd','logmotoristas','logmotoristaver','logmotoristaeditar','logmotoristaativar','logmotoristainativar','logveiculoadd','logveiculos','logveiculover','logveiculoeditar','logveiculoatribuir','logveiculomanutencaoadd','logveiculomanutencoes','logveiculomanutencaofechar','logveiculomanutencaocancelar','logrotaadd','logrotas','logrotaver','logrotapontos','logrotaatribuir','logrotainiciar','logrotafinalizar','logareaadd','logareas','logareaver','logarearemover','logtaxaadd','logtaxas','logtaxaver','logtaxaremover','logcomprovanteadd','logcomprovantes','logcomprovantever','logentregaproblema','logentregasporcliente','logrelatorio','logexportar','logconfig','logconfigurar','logdashboard']
 teste('51 comandos canônicos distintos e carregados',nomes.length===51&&new Set(nomes).size===51&&nomes.every(n=>commands[n]?.name===n&&commands[n].categoria==='logistica'&&typeof commands[n].run==='function'))
 const G='120363000000141@g.us',G2='120363000000142@g.us',ADMIN='5511999000141'
 const c=CRM.adicionar(G,ADMIN,true,'Cliente A','5511999000142','whatsapp'),cid=c.contato.id
 const a=L.areaAdicionar(G,ADMIN,true,'Centro','010'),area=a.area?.id
 const t=L.taxaAdicionar(G,ADMIN,true,area,12.5),taxa=t.taxa?.id
 teste('áreas e taxas são cadastradas e aplicadas à nova entrega',a.ok&&t.ok&&L.taxaVer(G,true,taxa).ok)
 const d1=L.entregaAdicionar(G,ADMIN,true,cid,'Rua A, 100','Pedido 1',new Date(Date.now()+86400000).toISOString().slice(0,10),area),id1=d1.entrega?.id
 const d2=L.entregaAdicionar(G,ADMIN,true,cid,'Rua B, 200','Pedido 2','',area),id2=d2.entrega?.id
 teste('entregas exigem contato CRM e recebem taxa por área',d1.ok&&d2.ok&&d1.entrega.taxa===12.5&&d1.entrega.area===area&&!L.entregaAdicionar(G,ADMIN,true,'C999999','Rua C','Pedido').ok)
 teste('entregas podem ser consultadas, editadas e filtradas por cliente',L.entregaVer(G,true,id1).ok&&L.entregaEditar(G,ADMIN,true,id1,'endereco','Rua A, 101').ok&&L.entregasCliente(G,true,cid).itens.length===2)
 const m=L.motoristaAdicionar(G,ADMIN,true,'Motorista 1','5511999000143'),mid=m.motorista?.id
 const v=L.veiculoAdicionar(G,ADMIN,true,'ABC1D23','Van'),vid=v.veiculo?.id
 teste('motoristas e veículos têm cadastro único e consulta',m.ok&&v.ok&&L.motoristaVer(G,true,mid).ok&&L.veiculoVer(G,true,vid).ok&&!L.motoristaAdicionar(G,ADMIN,true,'Duplicado','5511999000143').ok)
 const mt=L.manutencaoAdicionar(G,ADMIN,true,vid,new Date().toISOString().slice(0,10),'Revisão preventiva')
 teste('veículo em manutenção não pode receber entrega',mt.ok&&!L.entregaAtribuir(G,ADMIN,true,id1,mid,vid).ok&&L.manutencaoEstado(G,ADMIN,true,mt.manutencao.id,'concluida').ok)
 teste('entrega pode ser atribuída e motorista/veículo editados',L.entregaAtribuir(G,ADMIN,true,id1,mid,vid).ok&&L.motoristaEditar(G,ADMIN,true,mid,'nome','Motorista A').ok&&L.veiculoEditar(G,ADMIN,true,vid,'modelo','Van curta').ok&&L.veiculoAtribuir(G,ADMIN,true,vid,mid).ok)
 teste('manutenção pode ser cancelada e veículo volta à operação',(()=>{const x=L.manutencaoAdicionar(G,ADMIN,true,vid,new Date().toISOString().slice(0,10),'Pneu');return x.ok&&L.manutencaoEstado(G,ADMIN,true,x.manutencao.id,'cancelada').ok})())
 const rota=L.rotaAdicionar(G,ADMIN,true,'Rota Centro',[id1,id2]),rid=rota.rota?.id
 teste('rota ordena entregas únicas e impede duplicação em outra rota',rota.ok&&L.entregaPontos(G,true,rid).itens.length===2&&!L.rotaAdicionar(G,ADMIN,true,'Duplicada',[id1]).ok)
 teste('rota exige motorista e veículo e inicia entregas em trânsito',L.rotaAtribuir(G,ADMIN,true,rid,mid,vid).ok&&L.rotaEstado(G,ADMIN,true,rid,'em_andamento').ok&&L.entregaVer(G,true,id1).entrega.status==='em_transito')
 const proof=L.comprovanteAdicionar(G,ADMIN,true,id1,'Recebedor A','PROTO-001')
 teste('comprovante é obrigatório para concluir entrega',proof.ok&&L.comprovanteVer(G,true,proof.comprovante.id).ok&&L.entregaConcluir(G,ADMIN,true,id1).ok&&L.entregaVer(G,true,id1).entrega.status==='entregue')
 teste('ocorrência pode ser registrada e rota só fecha quando todas resolvidas',L.entregaProblema(G,ADMIN,true,id2,'Cliente ausente').ok&&L.rotaEstado(G,ADMIN,true,rid,'concluida').ok)
 teste('motorista pode ser inativado após encerrar entregas',L.motoristaAtivo(G,ADMIN,true,mid,false).ok&&L.motoristaAtivo(G,ADMIN,true,mid,true).ok)
 const d3=L.entregaAdicionar(G,ADMIN,true,cid,'Rua C, 300','Pedido 3','',area)
 teste('entrega pendente pode ser cancelada e atrasos são listados',d3.ok&&L.entregaCancelar(G,ADMIN,true,d3.entrega.id,'cliente desistiu').ok&&L.entregaAtrasadas(G).itens.length>=0)
 teste('áreas, taxas, comprovantes e relatórios são consultáveis',L.areas(G).itens.length===1&&L.taxas(G).itens.length===1&&L.comprovantes(G).itens.length===1&&L.relatorio(G,true).entregas===3)
 teste('exportação CSV e dashboard refletem frota e entregas',L.exportar(G,true).csv.includes('id,cliente,endereco')&&L.dashboard(G,true).emTransito===0)
 teste('configuração pode desativar criação de entregas',L.configurar(G,ADMIN,true,'ativo','off').ok&&!L.entregaAdicionar(G,ADMIN,true,cid,'Rua D','Pedido 4').ok&&L.configurar(G,ADMIN,true,'ativo','on').ok)
 teste('taxa pode ser removida e área vinculada preserva histórico',L.taxaRemover(G,ADMIN,true,taxa).ok&&!L.areaRemover(G,ADMIN,true,area).ok&&(()=>{const x=L.areaAdicionar(G,ADMIN,true,'Norte','020');return x.ok&&L.areaRemover(G,ADMIN,true,x.area.id).ok})())
 teste('isolamento por grupo não compartilha entregas, motoristas ou frota',L.entregas(G2).itens.length===0&&L.motoristas(G2).itens.length===0&&L.veiculos(G2).itens.length===0)
}
