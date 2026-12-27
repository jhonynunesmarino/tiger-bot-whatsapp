const path=require('path')
const {teste,secao}=require('./_helpers')
module.exports=async(_handler,R)=>{
 secao('Lote 15 — produção e qualidade')
 const P=require(path.join(R,'src/lib/producao')),E=require(path.join(R,'src/lib/estoque')),commands=require(path.join(R,'src/commands'))
 const nomes=['prdfichaadd','prdfichas','prdfichaver','prdfichaeditar','prdficharemover','prdmaterialadd','prdmateriais','prdmaterialremover','prdordemadd','prdordens','prdordemver','prdordemeditar','prdordematribuir','prdordeminiciar','prdordempausar','prdordemretomar','prdordemconcluir','prdordemcancelar','prdordemperda','prdordemconsumo','prdordemproducao','prdordemhistorico','prdplanejar','prdplanejamento','prdprioridade','prdetapas','prdetapaadd','prdetaparemover','prdetapaavancar','prdetapavoltar','prdloteadd','prdlotes','prdlotever','prdlotequarentena','prdloteaprovar','prdloteinvalidar','prdqualidadeadd','prdqualidade','prdqualidadever','prdqualidadeaprovar','prdqualidadereprovar','prdqualidadereabrir','prdmaquinaadd','prdmaquinas','prdmaquinaver','prdmaquinamanutencao','prdmaquinamanutencoes','prdmaquinamanutencaofechar','prdrelatorio','prdexportar','prddashboard']
 teste('51 comandos canônicos distintos e carregados',nomes.length===51&&new Set(nomes).size===51&&nomes.every(n=>commands[n]?.name===n&&commands[n].categoria==='producao'&&typeof commands[n].run==='function'))
 const G='120363000000151@g.us',G2='120363000000152@g.us',ADMIN='5511999000151'
 const mat1=E.produtoAdicionar(G,ADMIN,true,{sku:'MAT001',nome:'Farinha',categoria:'geral',estoque:100,custo:2,preco:3})
 const mat2=E.produtoAdicionar(G,ADMIN,true,{sku:'MAT002',nome:'Açúcar',categoria:'geral',estoque:100,custo:2,preco:3})
 const mat3=E.produtoAdicionar(G,ADMIN,true,{sku:'MAT003',nome:'Embalagem',categoria:'geral',estoque:100,custo:1,preco:2})
 const prod=E.produtoAdicionar(G,ADMIN,true,{sku:'PROD001',nome:'Biscoito',categoria:'geral',estoque:0,custo:5,preco:10})
 teste('estoque fornece matérias-primas e produto final',mat1.ok&&mat2.ok&&mat3.ok&&prod.ok)
 const f=P.fichaAdicionar(G,ADMIN,true,'PROD001','Biscoito tradicional',[{sku:'MAT001',quantidade:2},{sku:'MAT002',quantidade:1}]),fid=f.ficha?.id
 teste('ficha técnica valida SKU final e componentes',f.ok&&P.fichaVer(G,true,fid).ok&&P.fichas(G).itens.length===1&&P.materiais(G,true,fid).itens.length===2)
 teste('planejamento calcula consumo sem reservar estoque',P.planejar(G,true,fid,5).materiais[0].necessario===10&&E.produtoVer(G,'MAT001').produto.reservado===0)
 const o=P.ordemAdicionar(G,ADMIN,true,fid,5,'alta'),oid=o.ordem?.id
 teste('ordem reserva matérias-primas e impede reserva excessiva',o.ok&&E.produtoVer(G,'MAT001').produto.reservado===10&&!P.ordemAdicionar(G,ADMIN,true,fid,100).ok&&E.produtoVer(G,'MAT001').produto.reservado===10)
 const maq=P.maquinaAdicionar(G,ADMIN,true,'Forno','FORNO-01'),mid=maq.maquina?.id
 teste('máquinas podem ser cadastradas e consultadas',maq.ok&&P.maquinaVer(G,true,mid).ok&&P.maquinas(G).itens.length===1)
 teste('ordem aceita prioridade, responsável e máquina',P.ordemEditar(G,ADMIN,true,oid,'urgente').ok&&P.ordemAtribuir(G,ADMIN,true,oid,'operador-1',mid).ok&&P.ordensPrioridade(G).itens[0].id===oid)
 teste('ordem percorre início, pausa e retomada',P.ordemEstado(G,ADMIN,true,oid,'em_andamento').ok&&P.ordemEstado(G,ADMIN,true,oid,'pausada').ok&&P.ordemEstado(G,ADMIN,true,oid,'retomada').ok)
 teste('produção parcial e perda respeitam quantidade planejada',P.ordemProducao(G,ADMIN,true,oid,4).ok&&P.ordemPerda(G,ADMIN,true,oid,1,'quebra').ok&&P.ordemConsumo(G,true,oid).itens[0].consumido===10)
 const done=P.ordemConcluir(G,ADMIN,true,oid),lotId=done.lote?.id
 teste('conclusão consome materiais reservados e cria lote em quarentena',done.ok&&done.lote.status==='quarentena'&&E.produtoVer(G,'MAT001').produto.estoque===90&&E.produtoVer(G,'MAT001').produto.reservado===0&&P.ordemVer(G,true,oid).ordem.status==='aguardando_qualidade')
 const qa=P.qualidadeAdicionar(G,ADMIN,true,lotId,'Peso e aparência','Amostra dentro da especificação'),qaid=qa.qualidade?.id
 teste('lote exige inspeção e qualidade aprovada antes da liberação',qa.ok&&P.qualidadeVer(G,true,qaid).ok&&P.qualidadeEstado(G,ADMIN,true,qaid,'aprovada').ok&&P.loteAprovar(G,ADMIN,true,lotId).ok&&E.produtoVer(G,'PROD001').produto.estoque===4&&P.ordemVer(G,true,oid).ordem.status==='concluida')
 const manual=P.loteAdicionar(G,ADMIN,true,'PROD001',2,'Lote externo'),manualId=manual.lote?.id
 teste('lote externo pode ser colocado em quarentena e inspecionado',manual.ok&&P.loteQuarentena(G,ADMIN,true,manualId,'inspeção de rotina').ok&&P.loteVer(G,true,manualId).ok)
 const qa2=P.qualidadeAdicionar(G,ADMIN,true,manualId,'Integridade da embalagem','Primeira inspeção')
 teste('inspeção reprovada pode ser reaberta e aprovada',qa2.ok&&P.qualidadeEstado(G,ADMIN,true,qa2.qualidade.id,'reprovada').ok&&P.qualidadeEstado(G,ADMIN,true,qa2.qualidade.id,'pendente').ok&&P.qualidadeEstado(G,ADMIN,true,qa2.qualidade.id,'aprovada').ok&&P.loteAprovar(G,ADMIN,true,manualId).ok&&E.produtoVer(G,'PROD001').produto.estoque===6)
 const invalid=P.loteAdicionar(G,ADMIN,true,'PROD001',1,'Lote com defeito')
 teste('lote pode ser invalidado antes de entrar no estoque',invalid.ok&&P.loteInvalidar(G,ADMIN,true,invalid.lote.id,'não conforme').ok&&!P.loteAprovar(G,ADMIN,true,invalid.lote.id).ok)
 const o2=P.ordemAdicionar(G,ADMIN,true,fid,2,'normal'),oid2=o2.ordem?.id
 teste('máquina com ordem ativa não pode entrar em manutenção',o2.ok&&P.ordemAtribuir(G,ADMIN,true,oid2,'operador-2',mid).ok&&!P.maquinaManutencao(G,ADMIN,true,mid,'preventiva').ok)
 teste('cancelamento libera reservas e permite manutenção da máquina',P.ordemEstado(G,ADMIN,true,oid2,'cancelada').ok&&E.produtoVer(G,'MAT001').produto.reservado===0&&(()=>{const m=P.maquinaManutencao(G,ADMIN,true,mid,'preventiva');return m.ok&&P.maquinas(G).itens[0].ativa===false&&P.maquinaManutencaoFechar(G,ADMIN,true,m.manutencao.id).ok&&P.maquinas(G).itens[0].ativa})())
 const o3=P.ordemAdicionar(G,ADMIN,true,fid,1,'baixa'),oid3=o3.ordem?.id
 teste('etapas personalizadas e avanço/retorno de ordem funcionam',P.etapaAdicionar(G,ADMIN,true,'rotulagem').ok&&P.ordemAtribuir(G,ADMIN,true,oid3,'operador-3',mid).ok&&P.etapaMover(G,ADMIN,true,oid3,1).ok&&P.etapaMover(G,ADMIN,true,oid3,-1).ok&&P.etapaRemover(G,ADMIN,true,'rotulagem').ok)
 teste('fila de planejamento e histórico são consultáveis',P.ordens(G,'planejada').itens.some(x=>x.id===oid3)&&P.ordemVer(G,true,oid3).ordem.historico.length>=2&&P.ordensPrioridade(G).itens.length===3)
 teste('ficha permite edição após encerrar ordens e gerencia componentes',P.ordemEstado(G,ADMIN,true,oid3,'cancelada').ok&&P.fichaEditar(G,ADMIN,true,fid,'Biscoito premium').ok&&P.materialAdicionar(G,ADMIN,true,fid,'MAT003',1).ok&&P.materialRemover(G,ADMIN,true,fid,'MAT003').ok&&!P.fichaRemover(G,ADMIN,true,fid).ok)
 teste('relatório, lotes, qualidade, exportação e dashboard consolidam produção',P.lotes(G).itens.length===3&&P.qualidades(G).itens.length===2&&P.relatorio(G,true).ordens===3&&P.exportar(G,true).csv.includes('id,ficha,sku')&&P.dashboard(G,true).inspecoesPendentes===0)
 teste('configuração desativa novas ordens sem apagar histórico',P.configurar(G,ADMIN,true,'off').ok&&!P.ordemAdicionar(G,ADMIN,true,fid,1).ok&&P.configurar(G,ADMIN,true,'on').ok)
 teste('isolamento por grupo não compartilha fichas, ordens, lotes ou máquinas',P.fichas(G2).itens.length===0&&P.ordens(G2).itens.length===0&&P.lotes(G2).itens.length===0&&P.maquinas(G2).itens.length===0)
}
