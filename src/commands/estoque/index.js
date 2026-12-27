// 50 comandos canônicos de estoque: catálogo, saldos, compras e inventários.
const E = require('../../lib/estoque')
const cmd = (name, description, run) => ({
    name, categoria: 'estoque', description, groupOnly: true,
    run: async (_sock, _msg, ctx) => {
        if (!ctx.isGroup) return ctx.reply('Use o estoque dentro de um grupo.')
        return run(ctx)
    }
})
const gid=c=>c.from, uid=c=>String(c.senderId||''), admin=c=>Boolean(c.isAdmin||c.isDono), args=c=>(c.args||[]).map(x=>String(x))
const resposta=(c,r,fn)=>c.reply(r.ok?fn(r):'❌ '+r.erro)
const lista=(c,r,titulo,fn=x=>JSON.stringify(x))=>c.reply(r.ok?titulo+'\n'+(r.itens.length?r.itens.map(fn).join('\n'):'Nenhum registro.'):'❌ '+r.erro)
module.exports = [
    cmd('produtoadd','Cadastra produto: #produtoadd SKU nome categoria preço custo saldo [mínimo] [local] [validade].',async c=>{const a=args(c);return resposta(c,E.produtoAdicionar(gid(c),uid(c),admin(c),{sku:a[0],nome:a[1],categoria:a[2],preco:a[3],custo:a[4],estoque:a[5],minimo:a[6],local:a[7],validade:a[8]}),x=>'Produto '+x.produto.sku+' cadastrado. ID '+x.produto.id+'.')}),
    cmd('produtos','Lista produtos ativos e seus saldos.',async c=>lista(c,E.produtos(gid(c)),'📦 *PRODUTOS*',p=>p.sku+' · '+p.nome+' · '+p.estoque+' '+p.unidade)),
    cmd('produtover','Mostra produto por SKU ou ID.',async c=>resposta(c,E.produtoVer(gid(c),args(c)[0]),x=>{const p=x.produto;return p.sku+' · '+p.nome+'\nSaldo: '+p.estoque+' · reservado: '+p.reservado+'\nPreço: '+p.preco+' · custo: '+p.custo+'\nCategoria: '+p.categoria+' · local: '+p.local+'\nValidade: '+(p.validade||'—')})),
    cmd('produtobuscar','Busca produtos por SKU, nome, categoria ou fornecedor.',async c=>lista(c,E.produtoBuscar(gid(c),args(c).join(' ')),'🔎 *BUSCA DE PRODUTOS*',p=>p.sku+' · '+p.nome)),
    cmd('produtoeditar','Edita produto: #produtoeditar <sku> <campo> <valor>.',async c=>{const a=args(c);return resposta(c,E.produtoEditar(gid(c),uid(c),admin(c),a[0],{[a[1]]:a.slice(2).join(' ')}),x=>'Produto atualizado: '+x.produto.sku+'.')}),
    cmd('produtoremover','Inativa produto sem saldo, reserva ou pendência.',async c=>resposta(c,E.produtoRemover(gid(c),uid(c),admin(c),args(c)[0]),x=>'Produto '+x.produto.sku+' inativado.')),
    cmd('produtopreco','Altera preço de venda: #produtopreco <sku> <valor>.',async c=>resposta(c,E.preco(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Preço atualizado: '+x.produto.preco+'.')),
    cmd('produtocategoria','Move produto para categoria cadastrada.',async c=>resposta(c,E.categoria(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Categoria do produto atualizada.')),
    cmd('produtocategoriaadd','Cria categoria de produtos (admin).',async c=>resposta(c,E.categoriaAdicionar(gid(c),uid(c),admin(c),args(c).join(' ')),x=>'Categorias: '+x.itens.join(', '))),
    cmd('produtocategoriaremover','Remove categoria sem produtos ativos.',async c=>resposta(c,E.categoriaRemover(gid(c),uid(c),admin(c),args(c).join(' ')),x=>'Categoria removida.')),
    cmd('estoqueentrada','Registra entrada: #estoqueentrada <sku> <quantidade> [motivo].',async c=>{const a=args(c);return resposta(c,E.entrada(gid(c),uid(c),admin(c),a[0],a[1],a.slice(2).join(' ')),x=>'Entrada registrada. Saldo: '+x.produto.estoque+'.')}),
    cmd('estoquesaida','Registra saída respeitando saldo disponível e reservas.',async c=>{const a=args(c);return resposta(c,E.saida(gid(c),uid(c),admin(c),a[0],a[1],a.slice(2).join(' ')),x=>'Saída registrada. Saldo: '+x.produto.estoque+'.')}),
    cmd('estoqueajustar','Define saldo contado manualmente: #estoqueajustar <sku> <saldo> [motivo].',async c=>{const a=args(c);return resposta(c,E.ajustar(gid(c),uid(c),admin(c),a[0],a[1],a.slice(2).join(' ')),x=>'Ajuste registrado. Variação: '+x.delta+'. Saldo: '+x.produto.estoque+'.')}),
    cmd('estoqueposicao','Mostra saldo, reservado, disponível e local por produto.',async c=>lista(c,E.posicao(gid(c)),'📦 *POSIÇÃO DE ESTOQUE*',p=>p.sku+' · '+p.nome+' · total '+p.estoque+' / reservado '+p.reservado+' / livre '+p.disponivel+' · '+p.local)),
    cmd('estoquemovimentos','Consulta movimentações de um SKU ou do grupo.',async c=>{if(!admin(c))return c.reply('❌ Somente administrador.');return lista(c,E.movimentos(gid(c),args(c)[0]),'📜 *MOVIMENTAÇÕES*',m=>m.id+' · '+m.tipo+' · '+m.sku+' · '+m.quantidade+' · '+new Date(m.em).toLocaleString('pt-BR'))}),
    cmd('estoqueminimo','Define limite mínimo de reposição: #estoqueminimo <sku> <quantidade>.',async c=>resposta(c,E.minimo(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Mínimo de reposição atualizado.')),
    cmd('estoquealertas','Lista produtos abaixo do limite de alerta configurado.',async c=>lista(c,E.alertas(gid(c)),'⚠️ *ALERTAS DE ESTOQUE*',p=>p.sku+' · '+p.nome+' · disponível '+(p.estoque-p.reservado)+' / alerta '+p.alerta)),
    cmd('estoquereservar','Reserva saldo: #estoquereservar <sku> <quantidade> [motivo].',async c=>{const a=args(c);return resposta(c,E.reservar(gid(c),uid(c),admin(c),a[0],a[1],a.slice(2).join(' ')),x=>'Reserva '+x.reserva.id+' criada para '+x.reserva.sku+'.')}),
    cmd('estoqueliberar','Libera reserva de saldo: #estoqueliberar <id>.',async c=>resposta(c,E.liberar(gid(c),uid(c),admin(c),args(c)[0]),x=>'Reserva liberada. Disponível: '+(x.produto.estoque-x.produto.reservado)+'.')),
    cmd('estoquereservas','Lista reservas ativas de estoque.',async c=>{if(!admin(c))return c.reply('❌ Somente administrador.');return lista(c,E.reservas(gid(c)),'🔒 *RESERVAS DE ESTOQUE*',r=>r.id+' · '+r.sku+' · '+r.quantidade+' · '+r.motivo)}),
    cmd('estoquetransferir','Transfere todo o saldo disponível: #estoquetransferir <sku> <local> <quantidade>.',async c=>{const a=args(c);return resposta(c,E.transferir(gid(c),uid(c),admin(c),a[0],a[1],a[2]),x=>'Saldo transferido de '+x.origem+' para '+x.destino+'.')}),
    cmd('estoqueinventario','Resumo físico do inventário por SKU.',async c=>resposta(c,E.inventario(gid(c)),x=>'📦 Produtos: '+x.total+' · unidades em saldo: '+x.quantidade)),
    cmd('estoquecontageminiciar','Abre contagem física de estoque (admin).',async c=>resposta(c,E.contagemIniciar(gid(c),uid(c),admin(c)),x=>'Contagem '+x.contagem.id+' aberta com '+Object.keys(x.contagem.itens).length+' produtos.')),
    cmd('estoquecontagemregistrar','Registra contagem: #estoquecontagemregistrar <sku> <quantidade>.',async c=>resposta(c,E.contagemRegistrar(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Contagem física registrada: '+x.item.contado+'.')),
    cmd('estoquecontagemfechar','Fecha contagem e aplica diferenças (admin).',async c=>resposta(c,E.contagemFechar(gid(c),uid(c),admin(c)),x=>'Contagem fechada. Produtos ajustados: '+x.ajustados+'.')),
    cmd('estoquelocalizacoes','Lista locais de armazenamento.',async c=>lista(c,E.locais(gid(c)),'📍 *LOCAIS*',x=>x)),
    cmd('estoquelocaladd','Cadastra local: #estoquelocaladd <nome>.',async c=>resposta(c,E.localAdicionar(gid(c),uid(c),admin(c),args(c).join(' ')),x=>'Locais: '+x.itens.join(', '))),
    cmd('estoquelocalremover','Remove local sem produtos ativos vinculados.',async c=>resposta(c,E.localRemover(gid(c),uid(c),admin(c),args(c).join(' ')),x=>'Local removido.')),
    cmd('estoquefornecedores','Lista fornecedores cadastrados.',async c=>lista(c,E.fornecedores(gid(c)),'🚚 *FORNECEDORES*',x=>x)),
    cmd('estoquefornecedoradd','Cadastra fornecedor: #estoquefornecedoradd <nome>.',async c=>resposta(c,E.fornecedorAdicionar(gid(c),uid(c),admin(c),args(c).join(' ')),x=>'Fornecedores: '+x.itens.join(', '))),
    cmd('estoquefornecedorremover','Remove fornecedor sem produtos vinculados.',async c=>resposta(c,E.fornecedorRemover(gid(c),uid(c),admin(c),args(c).join(' ')),x=>'Fornecedor removido.')),
    cmd('estoquecompraabrir','Abre pedido: #estoquecompraabrir <fornecedor> <sku> <quantidade>.',async c=>{const a=args(c);return resposta(c,E.compraAbrir(gid(c),uid(c),admin(c),a[0],a[1],a[2]),x=>'Pedido '+x.compra.id+' aberto.')}),
    cmd('estoquecompras','Lista pedidos de compra e seus estados.',async c=>{if(!admin(c))return c.reply('❌ Somente administrador.');return lista(c,E.compras(gid(c)),'🧾 *COMPRAS*',x=>x.id+' · '+x.fornecedor+' · '+x.sku+' · '+x.quantidade+' · '+x.estado)}),
    cmd('estoquecomprareceber','Recebe pedido aberto e atualiza saldo automaticamente.',async c=>resposta(c,E.compraReceber(gid(c),uid(c),admin(c),args(c)[0]),x=>'Compra recebida. Novo saldo: '+x.produto.estoque+'.')),
    cmd('estoquecompracancelar','Cancela pedido ainda não recebido.',async c=>resposta(c,E.compraCancelar(gid(c),uid(c),admin(c),args(c)[0]),x=>'Pedido cancelado.')),
    cmd('estoquevalidade','Lista produtos que vencem nos próximos dias: #estoquevalidade [dias].',async c=>lista(c,E.validade(gid(c),args(c)[0]||30),'⏳ *PRÓXIMOS VENCIMENTOS*',p=>p.sku+' · '+p.nome+' · '+p.validade)),
    cmd('estoquepereciveis','Lista produtos com controle de validade.',async c=>lista(c,E.pereciveis(gid(c)),'🥫 *PERECÍVEIS*',p=>p.sku+' · '+p.nome+' · '+p.validade)),
    cmd('estoqueperda','Registra perda/quebra: #estoqueperda <sku> <quantidade> [motivo].',async c=>{const a=args(c);return resposta(c,E.perda(gid(c),uid(c),admin(c),a[0],a[1],a.slice(2).join(' ')),x=>'Perda registrada. Saldo: '+x.produto.estoque+'.')}),
    cmd('estoquealertaadd','Define alerta específico: #estoquealertaadd <sku> <limite>.',async c=>resposta(c,E.alertaAdicionar(gid(c),uid(c),admin(c),args(c)[0],args(c)[1]),x=>'Alerta configurado em '+x.produto.alerta+'.')),
    cmd('estoquealertaremover','Remove alerta específico de um SKU.',async c=>resposta(c,E.alertaRemover(gid(c),uid(c),admin(c),args(c)[0]),x=>'Alerta específico removido.')),
    cmd('estoquecustos','Lista custos e valor imobilizado (somente admin).',async c=>{if(!admin(c))return c.reply('❌ Somente administrador.');return lista(c,E.custos(gid(c)),'💰 *CUSTOS*',p=>p.sku+' · '+p.nome+' · '+p.custo+' × '+p.estoque+' = '+p.valorCusto)}),
    cmd('estoqueprecos','Lista preços de venda cadastrados.',async c=>lista(c,E.precos(gid(c)),'🏷️ *PREÇOS*',p=>p.sku+' · '+p.nome+' · '+p.preco)),
    cmd('estoquebuscar','Busca SKU, nome, categoria ou fornecedor.',async c=>lista(c,E.produtoBuscar(gid(c),args(c).join(' ')),'🔎 *BUSCA DE ESTOQUE*',p=>p.sku+' · '+p.nome+' · '+p.estoque)),
    cmd('estoquerelatorio','Relatório de movimentos: #estoquerelatorio [de] [até].',async c=>{const a=args(c);if(!admin(c))return c.reply('❌ Somente administrador.');return resposta(c,E.relatorio(gid(c),a[0],a[1]),x=>'Movimentos: '+x.totalMovimentos+' · entradas: '+x.entradas+' · saídas/perdas: '+x.saidas)}),
    cmd('estoqueexportar','Exporta posição atual em CSV (admin).',async c=>{if(!admin(c))return c.reply('❌ Somente administrador.');return resposta(c,E.exportar(gid(c)),x=>'CSV ('+x.total+' produtos)\n'+x.csv.slice(0,3000))}),
    cmd('estoqueconfig','Consulta configuração de estoque.',async c=>resposta(c,E.configuracao(gid(c)),x=>'⚙️ '+JSON.stringify(x.config))),
    cmd('estoqueconfigurar','Configura ativo, alerta padrão ou moeda: #estoqueconfigurar <chave> <valor>.',async c=>{const a=args(c);return resposta(c,E.configurar(gid(c),uid(c),admin(c),a[0],a.slice(1).join(' ')),x=>'Configuração atualizada.')}),
    cmd('estoquecategorias','Lista categorias de produtos.',async c=>lista(c,E.categorias(gid(c)),'📚 *CATEGORIAS*',x=>x)),
    cmd('estoquebalanco','Calcula unidades, custo total e valor de venda do estoque.',async c=>{if(!admin(c))return c.reply('❌ Somente administrador.');return resposta(c,E.balanco(gid(c)),x=>'📊 Produtos: '+x.itens+' · unidades: '+x.unidades+' · custo: '+x.custo.toFixed(2)+' · venda: '+x.venda.toFixed(2))}),
    cmd('estoquedashboard','Painel: produtos, ruptura, alertas e valores totais.',async c=>{if(!admin(c))return c.reply('❌ Somente administrador.');return resposta(c,E.dashboard(gid(c)),x=>'📈 Produtos: '+x.produtos+' · baixo estoque: '+x.baixoEstoque+' · sem estoque: '+x.semEstoque+' · reservado: '+x.reservado+' · custo: '+x.valorCusto.toFixed(2)+' · venda: '+x.valorVenda.toFixed(2))})
]
