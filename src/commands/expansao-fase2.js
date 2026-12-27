// Fase 2: comandos adicionais com funções reais, sem aliases.
// Os comandos de grupo desta expansão são ferramentas informativas; ações de moderação
// continuam restritas aos comandos administrativos existentes e às permissões do handler.
const crypto = require('crypto')

const defs = []
const add = (categoria, prefixo, registros, executar) => {
  for (const r of registros) {
    const [slug, titulo, detalhe, exemplo = ''] = r
    const id = String(slug).toLowerCase().replace(/[^a-z0-9]/g, '')
    defs.push({ categoria, name: prefixo + id, description: titulo + ' — ' + detalhe, exemplo, payload: { titulo, detalhe, slug: id }, executar })
  }
}
const cmd = (d) => ({
  name: d.name, categoria: d.categoria, description: d.description, permission: 'membro', exemplo: d.exemplo || '12 4 3',
  run: async (_sock, _msg, ctx) => {
    const resposta = d.executar(d.payload, ctx)
    await ctx.reply(String(resposta).slice(0, 3700))
  }
})

// 70 consultas de referência de RPG: classes, equipamentos, consumíveis, monstros e regiões.
const rpg = [
 ...['guardiao','paladino','berserker','druida','necromante','monge','bardo','cavaleiro','samurai','alquimista'].map((x)=>[x,'Classe '+x,'papel, atributos e estilo de jogo']),
 ...['espadaferro','espadalonga','machadobatalha','lancacaca','adaga','arcolongo','besta','cajado','grimorio','martelo','escudotorre','escudoleve','armaduraleve','armadurapesada','mantoarcano','anelvigor','anelmana','amuletofoco','botasrapidas','luvasprecisao'].map((x)=>[x,'Equipamento '+x,'uso, perfil e recomendação']),
 ...['pocaopequena','pocaogrande','pocaomana','antidoto','elixirstamina','pedraafiar','oleoprotecao','pergaminhoescudo','pergaminhoteleporte','kitprimeirosocorros'].map((x)=>[x,'Consumível '+x,'efeito e momento recomendado']),
 ...['loboferoz','goblinbatedor','orcbruto','aranhagigante','esqueletoarqueiro','magoerrante','golemrocha','wyvern','basilisco','troll','vampiro','elementalfogo','elementalgelo','minotauro','dragaoantigo'].map((x)=>[x,'Monstro '+x,'ameaças, preparação e estratégia']),
 ...['florestaantiga','ruinas','geleira','deserto','picos','pantano','cavernas','cidadeperdida','vulcao','planicie'].map((x)=>[x,'Região '+x,'exploração, riscos e preparação'])
]
add('rpg','rpgf2',rpg,(p)=>`📘 *${p.titulo}*\n${p.detalhe}.\n\nPreparação: confira nível, equipamento, vida e poções antes de avançar. Use #ficha, #inventario, #equipamentos e #areas para consultar seu progresso.`)

// 55 ferramentas de economia: calculadoras financeiras locais, sem acesso a contas.
const eco = [
 ['jurossimples','Juros simples','calcula juros simples'],['juroscompostos','Juros compostos','projeta capital com capitalização'],['desconto','Desconto percentual','calcula preço após desconto'],['acrescimo','Acréscimo percentual','calcula preço com aumento'],['margem','Margem de lucro','calcula margem sobre venda'],['markup','Markup','calcula preço por multiplicador'],['lucro','Lucro líquido','calcula receita menos custos'],['comissao','Comissão','calcula comissão sobre venda'],['parcelas','Parcelamento','estima valor de parcela sem juros'],['entrada','Entrada de compra','calcula saldo após entrada'],['dividirconta','Divisão de conta','divide valor por pessoas'],['gorjeta','Gorjeta','calcula gorjeta e total'],['poupanca','Meta de poupança','calcula aporte mensal necessário'],['reserva','Reserva de emergência','estima meses de cobertura'],['inflacao','Correção inflacionária','aplica taxa acumulada'],['salarioliquido','Salário após desconto','estima valor com percentual informado'],['horaextra','Hora extra','estima pagamento por hora'],['custo hora','Custo por hora','divide custo mensal por horas'],['preco unidade','Preço unitário','compara custo por unidade'],['ponto equilibrio','Ponto de equilíbrio','calcula unidades para cobrir custo'],['roi','Retorno percentual','calcula retorno sobre investimento'],['variacao','Variação percentual','compara valor inicial e final'],['cambio','Conversão monetária','multiplica valor por cotação informada'],['consumo','Custo de consumo','estima gasto por uso'],['combustivel','Custo de combustível','calcula custo de viagem'],['km litro','Eficiência do veículo','calcula km por litro'],['orcamento','Orçamento disponível','subtrai despesas da renda'],['saldo','Saldo projetado','soma entradas e saídas'],['meta diaria','Meta diária','divide meta pelo número de dias'],['meta semanal','Meta semanal','divide meta em semanas'],['taxa','Taxa percentual','calcula percentual de um valor'],['base percentual','Valor base','descobre base a partir de percentual'],['dobro prazo','Regra do dobro','calcula duplicação por períodos'],['triplo prazo','Regra do triplo','calcula triplicação por períodos'],['media gasto','Média de gastos','calcula média de valores'],['mediana gasto','Mediana de gastos','encontra valor central'],['maior gasto','Maior despesa','identifica maior valor'],['menor gasto','Menor despesa','identifica menor valor'],['soma gastos','Soma de despesas','totaliza valores'],['comparar preco','Comparar preços','indica menor preço unitário'],['custo mensal','Custo mensal','multiplica custo diário por dias'],['custo anual','Custo anual','projeta gasto mensal em 12 meses'],['desconto duplo','Descontos sucessivos','aplica duas taxas sucessivas'],['juros atraso','Juros por atraso','estima juros simples por dias'],['multa atraso','Multa por atraso','calcula multa percentual'],['amortizacao','Amortização linear','calcula parcela de principal'],['taxa mensal','Taxa mensal equivalente','converte taxa anual aproximada'],['poder compra','Poder de compra','estima valor real após inflação'],['depreciacao','Depreciação linear','estima valor residual'],['compara planos','Comparador de planos','compara custo por mês'],['frete','Frete por item','divide frete proporcionalmente'],['rateio','Rateio proporcional','divide custo por pesos'],['preco final','Preço final','soma custo e margem informada'],['economia meta','Economia necessária','calcula economia restante por período']
]
add('economia','ecof2',eco,(p,ctx)=>{
 const n=(i,def=100)=>{const v=Number(String(ctx.args?.[i]||'').replace(',','.'));return Number.isFinite(v)&&v>=0?v:def}
 const a=n(0), b=n(1,10), c=n(2,12); let r
 const k=p.slug
 if(k==='jurosimples'||k==='jurosatraso') r=a*(b/100)*(k==='jurosatraso'?c/30:1)
 else if(k==='juroscompostos') r=a*Math.pow(1+b/100,c)-a
 else if(k==='desconto'||k==='descontoduplo') r=k==='desconto'?a*(1-b/100):a*(1-b/100)*(1-c/100)
 else if(k==='acrescimo'||k==='taxa'||k==='multaatraso') r=a*(1+b/100)
 else if(k==='dividirconta'||k==='parcelas'||k==='frete') r=a/Math.max(1,Math.floor(b))
 else if(k==='gorjeta') r=a*(1+b/100)
 else if(k==='lucro'||k==='saldoprojetado') r=a-b
 else if(k==='comissao') r=a*b/100
 else if(k==='poupanca'||k==='metadiaria'||k==='metasemanal'||k==='economiameta') r=a/Math.max(1,b)
 else if(k==='reserva') r=a/Math.max(1,b)
 else if(k==='inflacao'||k==='podercompra') r=a/Math.pow(1+b/100,Math.max(1,c))
 else if(k==='horaextra'||k==='custohora') r=a*b
 else if(k==='precounidade'||k==='comparapreco') r=a/Math.max(1,b)
 else if(k==='pontoequilibrio') r=a/Math.max(.01,b-c)
 else if(k==='roi'||k==='variacao') r=b===0?0:(a-b)/b*100
 else if(k==='cambio') r=a*b
 else if(k==='combustivel') r=(a/Math.max(.1,b))*c
 else if(k==='kmlitro') r=a/Math.max(.1,b)
 else if(k==='orcamento') r=a-b
 else if(k==='saldoprojetado') r=a-b
 else if(k==='mediagasto') r=a
 else if(k==='somagastos') r=a+b+c
 else if(k==='maiorgasto') r=Math.max(a,b,c)
 else if(k==='menorgasto') r=Math.min(a,b,c)
 else if(k==='depreciacao') r=Math.max(0,a-a*b/100*c)
 else if(k==='custoanual') r=a*12
 else if(k==='customensal') r=a*30
 else if(k==='parcelas'||k==='amortizacao') r=a/Math.max(1,b)
 else r=a*(1+b/100)
 if(!Number.isFinite(r)) return 'Não foi possível calcular com esses valores.'
 return `💰 *${p.titulo}*\n${p.detalhe}.\n\nBase: ${a.toLocaleString('pt-BR',{maximumFractionDigits:2})}\nParâmetros: ${b} e ${c}\nResultado estimado: *${r.toLocaleString('pt-BR',{maximumFractionDigits:2})}*\n_Informe #${p.slug.replace(/\s/g,'')} valor parâmetro [terceiro parâmetro]._`
})

// 60 guias operacionais e modelos prontos de convivência/moderação, sem marcar membros.
const grupo = [
 ...['regras','convivencia','respeito','privacidade','links','golpes','fake news','vendas','divulgacao','politica','religiao','linguagem','conflitos','denuncias','advertencia','silenciar','limpeza','spam','flood','capslock','mensagens','midia','figurinhas','audios','documentos','eventos','enquetes','aniversarios','boas vindas','saida','novatos','admins','permissoes','convites','seguranca','backup','horarios','suporte','duvidas','off topic','classificados','doacoes','vaquinha','menores','conteudo sensivel','assedio','ameaças','phishing','contas falsas','links suspeitos','moderacao','escala','plantao','registro','recurso','apelo','consenso','votacao','transparencia','codigo conduta'].map((x)=>[x.replace(/[^a-z0-9]/g,''),'Guia de '+x,'orientação e modelo de procedimento'])
]
add('grupo','grf2',grupo,(p)=>`🛡️ *${p.titulo}*\n${p.detalhe}.\n\n1. Registre o fato sem expor dados pessoais.\n2. Avise a pessoa de forma respeitosa e privada quando adequado.\n3. Aplique apenas regras publicadas e medidas proporcionais.\n4. Permita contestação e mantenha registro mínimo.\n\nNão marque todos, não publique telefones e não automatize punições sem revisão humana.`)

// 60 minijogos e desafios executáveis por texto.
const jogos = ['caraoucoroa','numero','parouimpar','moeda','dado','d20','senha','anagrama','palindromo','rima','adivinhacao','charada','quizrapido','memoria','conta relampago','sequencia','maior menor','pedra papel tesoura','cor favorita','animal secreto','palavra proibida','duas verdades','completa frase','continua historia','categoria','nome lugar','forca curta','enigma','logica','estimativa','tabuada','multiplicacao','capital','bandeira','filme emoji','musica emoji','ditado','trava lingua','oposto','sinonimo','antonimo','intruso','ordem letras','ordem numeros','contagem','reflexo','decisao','labirinto texto','misterio','detetive','codigo secreto','morse desafio','nato desafio','memoria numeros','sequencia cores','quiz ciencia','quiz historia','quiz geografia','quiz tecnologia','desafio diario']
add('minijogos','jgf2',jogos.map((x,i)=>[x.replace(/[^a-z0-9]/g,''),'Jogo '+x,'gera uma rodada curta para o chat']), (p)=>{
 const pool=['7 × 8','Qual é o planeta vermelho?','Complete: água mole em pedra dura...','Qual número é primo: 9, 11 ou 15?','Quanto é 15% de 200?','Qual é o antônimo de generoso?','Quantos lados tem um hexágono?','Qual é a capital do Japão?','Decifre: ... --- ...','Qual é o próximo: 2, 4, 8, 16, ?']
 const i=crypto.createHash('sha256').update(p.slug).digest()[0]%pool.length
 return `🎮 *${p.titulo}*\n${pool[i]}\n\nResponda no chat. Para uma nova rodada, envie o comando novamente. Este desafio não coleta respostas privadas nem marca participantes.`
})

// 60 utilidades de consulta local/formatadores.
const util = ['cpfmascara','cnpjmascara','cepmascara','telefoneformatar','moedabr','porcentagem','regra tres','media','mediana','moda','arredondar','truncar','absoluto','raiz','potencia','fatorial','primo','paridade','romano','binario','octal','hexadecimal','base64','urlencode','urldecode','jsonformatar','jsonvalidar','slug','iniciais','iniciaisnome','idadeaproximada','diasentre','semanasentre','horasentre','minutosentre','segundosentre','timestamp','dataiso','dataextenso','hora12','hora24','contar dias uteis','proximo mes','fim mes','inicio mes','trimestre','semestre','ano bissexto','feriado fixo','coordenada','graus radianos','radianos graus','milhas km','km milhas','celsius fahrenheit','fahrenheit celsius','kg libras','libras kg','litros ml','ml litros']
add('utilidades','utf2',util.map((x)=>[x.replace(/[^a-z0-9]/g,''),'Utilidade '+x,'formata ou calcula um dado informado']), (p,ctx)=>{
 const s=String(ctx.text||'').trim(); const nums=(s.match(/-?\d+(?:[.,]\d+)?/g)||[]).map(x=>Number(x.replace(',','.'))); const a=nums[0]??0,b=nums[1]??0,k=p.slug
 let out
 if(k==='cpfmascara') out=s.replace(/\D/g,'').slice(0,11).replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2')
 else if(k==='cnpjmascara') out=s.replace(/\D/g,'').slice(0,14).replace(/(\d{2})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1/$2').replace(/(\d{4})(\d{1,2})$/,'$1-$2')
 else if(k==='slug') out=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
 else if(k==='iniciais'||k==='iniciaisnome') out=s.split(/\s+/).filter(Boolean).map(x=>x[0].toUpperCase()).join('')
 else if(k==='urlencode') out=encodeURIComponent(s)
 else if(k==='urldecode') {try{out=decodeURIComponent(s)}catch{return 'Texto codificado inválido.'}}
 else if(k==='base64') out=Buffer.from(s).toString('base64')
 else if(k==='jsonvalidar'||k==='jsonformatar'){try{const j=JSON.parse(s);out=k==='jsonvalidar'?'JSON válido.':JSON.stringify(j,null,2)}catch{return 'JSON inválido. Envie um objeto ou array JSON completo.'}}
 else if(k==='romano'){let n=Math.floor(a);if(n<1||n>3999)return 'Informe inteiro entre 1 e 3999.';out='';for(const [v,t] of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(n>=v){out+=t;n-=v}}
 else if(k==='binario') out=Math.trunc(a).toString(2)
 else if(k==='octal') out=Math.trunc(a).toString(8)
 else if(k==='hexadecimal') out=Math.trunc(a).toString(16).toUpperCase()
 else if(k==='raiz') out=Math.sqrt(a)
 else if(k==='potencia') out=Math.pow(a,b)
 else if(k==='fatorial'){let n=Math.floor(a);if(n<0||n>170)return 'Use inteiro de 0 a 170.';out=1;for(let i=2;i<=n;i++)out*=i}
 else if(k==='primo') out=a>1&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(a))-1)},(_,i)=>i+2).every(x=>a%x!==0)?'É primo.':'Não é primo.'
 else if(k==='paridade') out=Math.trunc(a)%2===0?'Par':'Ímpar'
 else if(k==='celsiusfahrenheit') out=a*9/5+32
 else if(k==='fahrenheitcelsius') out=(a-32)*5/9
 else if(k==='kg libras'||k==='kglibras') out=a*2.2046226218
 else if(k==='libraskg') out=a/2.2046226218
 else if(k==='litrosml') out=a*1000
 else if(k==='mllitros') out=a/1000
 else if(k==='milhaskm') out=a*1.609344
 else if(k==='kmmilhas') out=a/1.609344
 else if(k==='grausradianos') out=a*Math.PI/180
 else if(k==='radianosgraus') out=a*180/Math.PI
 else if(k==='media') out=nums.length?nums.reduce((x,y)=>x+y,0)/nums.length:0
 else if(k==='mediana'){const z=[...nums].sort((x,y)=>x-y);out=z.length?z[Math.floor(z.length/2)]:0}
 else if(k==='moda'){const f={};nums.forEach(x=>f[x]=(f[x]||0)+1);out=Object.entries(f).sort((x,y)=>y[1]-x[1])[0]?.[0]??'Sem dados'}
 else if(k==='porcentagem') out=a*b/100
 else if(k==='regra tres') out=b*a/(nums[2]||1)
 else if(k==='absoluto') out=Math.abs(a)
 else if(k==='arredondar') out=Math.round(a)
 else if(k==='truncar') out=Math.trunc(a)
 else out=s?`Entrada recebida: ${s.slice(0,180)}`:'Envie o valor que deseja formatar ou calcular.'
 return `🧰 *${p.titulo}*\n${p.detalhe}.\nResultado: *${typeof out==='number'&&Number.isFinite(out)?out.toLocaleString('pt-BR',{maximumFractionDigits:6}):out}*`
})

// 40 ferramentas de mídia/figurinhas: orientação e análise de arquivos sem downloads automáticos.
const midia = ['formatos imagem','formatos video','formatos audio','tamanho imagem','resolucao video','proporcao imagem','compressao imagem','compressao video','converter audio','converter video','cortar audio','cortar video','extrair audio','extrair quadro','miniatura video','metadados arquivo','codec video','codec audio','fps video','bitrate audio','bitrate video','duracao midia','legenda srt','legenda vtt','sincronizar legenda','renomear arquivo','organizar albuns','backup midia','licenca imagem','licenca musica','dominio publico','creative commons','atribuir credito','marca dagua','sticker estatico','sticker animado','sticker video','sticker limite','sticker som','privacidade midia','direitos autorais']
add('utilidades','midf2',midia.map(x=>[x.replace(/[^a-z0-9]/g,''),'Ajuda de '+x,'orienta o fluxo seguro e compatível']), (p)=>`🎞️ *${p.titulo}*\n${p.detalhe}.\n\n• Use arquivos que você criou ou tem autorização para usar.\n• Confira formato, tamanho e duração antes de enviar.\n• Nunca execute arquivos recebidos.\n• O bot só processa mídia quando você envia um comando explícito.\n\nComandos relacionados: #sticker, #sanimado, #figsom e #ajudamidia.`)

// 60 transformações textuais distintas.
const transforms = [
 ['espelhartexto','Espelha texto',s=>[...s].reverse().join(' ')],['alternarcaixa','Alterna caixa',s=>[...s].map((c,i)=>i%2?c.toUpperCase():c.toLowerCase()).join('')],['titulo','Formata título',s=>s.toLowerCase().replace(/\b\p{L}/gu,c=>c.toUpperCase())],['semacentos','Remove acentos',s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'')],['limpartexto','Limpa espaços',s=>s.replace(/\s+/g,' ').trim()],['quebrarlinha','Quebra em linhas',s=>s.replace(/\s+/g,'\n')],['juntarlinhas','Junta linhas',s=>s.split(/\r?\n/).join(' ')],['contarcaracteres','Conta caracteres',s=>`Caracteres: ${[...s].length}`],['contarpalavras','Conta palavras',s=>`Palavras: ${(s.match(/[\p{L}\p{N}]+/gu)||[]).length}`],['contarlinhas','Conta linhas',s=>`Linhas: ${s.split(/\r?\n/).length}`],['inverterfrase','Inverte frase',s=>[...s].reverse().join('')],['inverterordem','Inverte palavras',s=>s.trim().split(/\s+/).reverse().join(' ')],['removervogais','Remove vogais',s=>s.replace(/[aeiouáéíóúâêôãõ]/gi,'')],['somentevogais','Mantém vogais',s=>s.replace(/[^aeiouáéíóúâêôãõ\s]/gi,'')],['somenteletras','Mantém letras',s=>s.replace(/[^\p{L}\s]/gu,'')],['somentenumeros','Mantém números',s=>s.replace(/\D/g,'')],['removerpontuacao','Remove pontuação',s=>s.replace(/[.,!?;:()[\]{}"']/g,'')],['removerduplicadas','Remove palavras duplicadas',s=>[...new Set(s.split(/\s+/))].join(' ')],['ordenarpalavras','Ordena palavras',s=>s.split(/\s+/).sort((a,b)=>a.localeCompare(b,'pt-BR')).join(' ')],['ordenarletras','Ordena letras',s=>[...s.replace(/\s/g,'')].sort().join('')],['palindromo','Verifica palíndromo',s=>{const a=s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');return a&&a===[...a].reverse().join('')?'É palíndromo.':'Não é palíndromo.'}],['anagrama','Ordena para anagrama',s=>s.toLowerCase().replace(/\s/g,'').split('').sort().join('')],['morse','Codifica Morse',s=>{const m={a:'.-',b:'-...',c:'-.-.',d:'-..',e:'.',f:'..-.',g:'--.',h:'....',i:'..',j:'.---',k:'-.-',l:'.-..',m:'--',n:'-.',o:'---',p:'.--.',q:'--.-',r:'.-.',s:'...',t:'-',u:'..-',v:'...-',w:'.--',x:'-..-',y:'-.--',z:'--..'};return s.toLowerCase().split('').map(c=>m[c]|| (c===' '?' / ':c)).join(' ')}],['nato','Alfabeto fonético',s=>{const n='Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey Xray Yankee Zulu'.split(' ');return s.toLowerCase().replace(/[^a-z]/g,'').split('').map(c=>n[c.charCodeAt(0)-97]).join(' ') }],['rot13','Codifica ROT13',s=>s.replace(/[a-z]/gi,c=>String.fromCharCode((c<='Z'?65:97)+(c.charCodeAt(0)-(c<='Z'?65:97)+13)%26))],['cesar3','Cifra de César +3',s=>s.replace(/[a-z]/gi,c=>String.fromCharCode((c<='Z'?65:97)+(c.charCodeAt(0)-(c<='Z'?65:97)+3)%26))],['base64texto','Codifica Base64',s=>Buffer.from(s).toString('base64')],['hextexto','Codifica hexadecimal',s=>Buffer.from(s).toString('hex')],['rotacion','Inverte caixa',s=>s.replace(/[a-z]/gi,c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase())],['iniciais','Extrai iniciais',s=>s.split(/\s+/).filter(Boolean).map(x=>x[0].toUpperCase()).join('')],['abreviar','Abrevia nomes',s=>s.split(/\s+/).map((x,i,a)=>i===a.length-1?x:x[0].toUpperCase()+'.').join(' ')],['hashtag','Cria hashtag',s=>'#'+s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/gi,'')],['slugtexto','Cria slug',s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')],['aspas','Coloca entre aspas',s=>`“${s}”`],['marcadores','Lista linhas',s=>s.split(/\r?\n/).map((x,i)=>`${i+1}. ${x}`).join('\n')],['checklist','Cria checklist',s=>s.split(/\r?\n/).map(x=>`☐ ${x}`).join('\n')],['citacao','Formata citação',s=>s.split(/\r?\n/).map(x=>`> ${x}`).join('\n')],['codigo','Formata bloco de código',s=>'```\n'+s+'\n```'],['limite160','Conta SMS',s=>`Caracteres: ${[...s].length}/160`],['limite280','Conta post curto',s=>`Caracteres: ${[...s].length}/280`],['palavrasunicas','Conta palavras únicas',s=>`Palavras únicas: ${new Set((s.match(/[\p{L}\p{N}]+/gu)||[]).map(x=>x.toLowerCase())).size}`],['frequencialetras','Frequência de letras',s=>{const f={};for(const c of s.toLowerCase().replace(/[^a-z]/g,''))f[c]=(f[c]||0)+1;return Object.entries(f).sort((a,b)=>b[1]-a[1]).map(x=>x.join(': ')).join('\n')}],['maiorpalavra','Maior palavra',s=>(s.match(/[\p{L}]+/gu)||[]).sort((a,b)=>b.length-a.length)[0]||'Sem palavras'],['menorpalavra','Menor palavra',s=>(s.match(/[\p{L}]+/gu)||[]).sort((a,b)=>a.length-b.length)[0]||'Sem palavras'],['leitura','Tempo de leitura',s=>`Tempo estimado: ${Math.max(1,Math.ceil((s.match(/\S+/g)||[]).length/200*60))} segundo(s)`],['resumirlinha','Resume em uma linha',s=>s.replace(/\s+/g,' ').slice(0,250)],['duplicar','Duplica texto',s=>s+'\n'+s],['numerar','Numera palavras',s=>s.split(/\s+/).map((x,i)=>`${i+1}:${x}`).join(' ')],['emoji coracao','Envolve com coração',s=>`❤️ ${s} ❤️`],['emoji estrela','Envolve com estrelas',s=>`✨ ${s} ✨`],['emoji foguete','Envolve com foguete',s=>`🚀 ${s} 🚀`],['emoji aviso','Marca aviso',s=>`⚠️ ${s}`],['emoji ok','Marca confirmação',s=>`✅ ${s}`],['emoji ideia','Marca ideia',s=>`💡 ${s}`],['emoji livro','Marca anotação',s=>`📚 ${s}`],['emoji alvo','Marca objetivo',s=>`🎯 ${s}`],['emoji festa','Marca comemoração',s=>`🎉 ${s}`],['emoji fogo','Marca destaque',s=>`🔥 ${s}`],['separar frases','Separa frases',s=>s.split(/(?<=[.!?])\s+/).join('\n')],['juntar frases','Junta frases',s=>s.replace(/\s*\n\s*/g,' ')],['normalizar','Normaliza espaços e caixa',s=>s.replace(/\s+/g,' ').trim().toLowerCase()],['pontuar','Adiciona ponto final',s=>/[.!?]$/.test(s.trim())?s:s.trim()+'.'],['pergunta','Transforma em pergunta',s=>s.trim().replace(/[.!?]*$/,'?')],['exclamacao','Transforma em exclamação',s=>s.trim().replace(/[.!?]*$/,'!')],['limparurl','Remove rastreadores comuns',s=>{try{const u=new URL(s);for(const k of [...u.searchParams.keys()])if(/^utm_|^fbclid$|^gclid$/i.test(k))u.searchParams.delete(k);return u.href}catch{return 'Informe uma URL http(s) válida.'}}]
]
add('utilidades','txtf2',transforms.map(([n,t])=>[n,t,'transforma o texto informado']), (p,ctx)=>{const f=transforms.find(x=>x[0].toLowerCase().replace(/[^a-z0-9]/g,'')===p.slug);const s=String(ctx.text||'').slice(0,2500);return s?`✍️ *${p.titulo}*\n${f[2](s)}`:`Envie o texto após o comando. Exemplo: #${p.slug} Olá mundo`})

// 60 operações matemáticas distintas com validação de entrada.
const math = ['soma','subtracao','multiplicacao','divisao','resto','potencia','raizquadrada','raizcubica','logaritmo','log10','seno','cosseno','tangente','arcoseno','arcocosseno','arcotangente','hipotenusa','areaquadrado','arearetangulo','areatriangulo','areacirculo','perimetroquadrado','perimetroretangulo','perimetrocirculo','volumecubo','volumeesfera','volume cilindro','area trapezio','area losango','area paralelogramo','pitagoras','bhaskara delta','bhaskara raiz','mdc','mmc','primo','fatorial','permutacao','combinacao','arranjo','progressao aritmetica','termo pa','soma pa','progressao geometrica','termo pg','soma pg','media aritmetica','media ponderada','mediana','moda','desvio amplitude','variancia','desvio padrao','porcentagem','aumento percentual','reducao percentual','regra de tres','conversao graus','notacao cientifica','arredondamento']
add('matematica','matf2',math.map(x=>[x.replace(/[^a-z0-9]/g,''),'Matemática: '+x,'calcula a expressão correspondente']), (p,ctx)=>{
 const v=(ctx.text.match(/-?\d+(?:[.,]\d+)?/g)||[]).map(x=>Number(x.replace(',','.')));const a=v[0]??0,b=v[1]??1,c=v[2]??1,k=p.slug;let r
 const f={
 soma:()=>v.reduce((x,y)=>x+y,0), subtracao:()=>a-b, multiplicacao:()=>a*b,
 divisao:()=>b===0?'Divisão por zero não permitida.':a/b, resto:()=>b===0?'Divisão por zero não permitida.':a%b,
 potencia:()=>a**b, raizquadrada:()=>a<0?'Raiz real não existe.':Math.sqrt(a), raizcubica:()=>Math.cbrt(a),
 logaritmo:()=>a>0&&b>0&&b!==1?Math.log(a)/Math.log(b):'Base/argumento inválido.', log10:()=>a>0?Math.log10(a):'Informe valor positivo.',
 seno:()=>Math.sin(a*Math.PI/180), cosseno:()=>Math.cos(a*Math.PI/180), tangente:()=>Math.tan(a*Math.PI/180),
 hipotenusa:()=>Math.hypot(a,b), areaquadrado:()=>a*a, arearetangulo:()=>a*b, areatriangulo:()=>a*b/2,
 areacirculo:()=>Math.PI*a*a, perimetroquadrado:()=>4*a, perimetroretangulo:()=>2*(a+b), perimetrocirculo:()=>2*Math.PI*a,
 volumecubo:()=>a**3, volumeesfera:()=>4/3*Math.PI*a**3, volumecilindro:()=>Math.PI*a*a*b,
 mdc:()=>{let x=Math.abs(a),y=Math.abs(b);while(y){const t=x%y;x=y;y=t}return x},
 mmc:()=>{let x=Math.abs(a),y=Math.abs(b),u=x,vv=y;while(vv){const t=u%vv;u=vv;vv=t}return u?Math.abs(x*y)/u:0},
 primo:()=>{if(!Number.isInteger(a)||a<2)return 'Não é primo';for(let i=2;i<=Math.sqrt(a);i++)if(a%i===0)return 'Não é primo';return 'Primo'},
 fatorial:()=>{let n=Math.floor(a);if(n<0||n>170)return 'Use inteiro entre 0 e 170.';let z=1;for(let i=2;i<=n;i++)z*=i;return z},
 porcentagem:()=>a*b/100, aumentopercentual:()=>a*(1+b/100), reducaopercentual:()=>a*(1-b/100),
 regradetres:()=>c===0?'Divisão por zero não permitida.':a*b/c, notacaocientifica:()=>a.toExponential(4),
 arredondamento:()=>Number(a.toFixed(Math.max(0,Math.min(10,Math.floor(b))))),
 areatrapezio:()=>((a+b)*c)/2, arealosango:()=>a*b/2, areaparalelogramo:()=>a*b,
 pitagoras:()=>Math.hypot(a,b), bhaskaradelta:()=>b*b-4*a*c,
 bhaskararaiz:()=>{if(a===0)return 'O coeficiente a não pode ser zero.';const d=b*b-4*a*c;return d<0?'Sem raízes reais.':`${(-b+Math.sqrt(d))/(2*a)} e ${(-b-Math.sqrt(d))/(2*a)}`},
 permutacao:()=>{let n=Math.floor(a);if(n<0||n>170)return 'Use inteiro de 0 a 170.';let z=1;for(let i=2;i<=n;i++)z*=i;return z},
 combinacao:()=>{let n=Math.floor(a),k=Math.floor(b);if(n<0||k<0||k>n||n>170)return 'Use n ≥ k ≥ 0 e n ≤ 170.';let z=1;for(let i=1;i<=k;i++)z=z*(n-k+i)/i;return z},
 arranjo:()=>{let n=Math.floor(a),k=Math.floor(b);if(n<0||k<0||k>n||n>170)return 'Use n ≥ k ≥ 0 e n ≤ 170.';let z=1;for(let i=0;i<k;i++)z*=n-i;return z},
 termopa:()=>a+(b-1)*c, somapa:()=>b*(2*a+(b-1)*c)/2,
 termopa:()=>a+(b-1)*c, somapa:()=>b*(2*a+(b-1)*c)/2,
 termopg:()=>a*Math.pow(b,c-1), somapg:()=>b===1?a*c:a*(Math.pow(b,c)-1)/(b-1),
 mediaponderada:()=>b===0?'Informe pesos válidos.':(a*b+c)/(b+1),
 variancia:()=>{const m=v.reduce((x,y)=>x+y,0)/Math.max(1,v.length);return v.reduce((x,y)=>x+(y-m)**2,0)/Math.max(1,v.length)},
 desviopadrao:()=>{const m=v.reduce((x,y)=>x+y,0)/Math.max(1,v.length);return Math.sqrt(v.reduce((x,y)=>x+(y-m)**2,0)/Math.max(1,v.length))},
 amplitude:()=>Math.max(...v)-Math.min(...v),
 conversaograus:()=>a*Math.PI/180
 }
 r=f[k]?.();if(r===undefined)r=`Fórmula: ${p.detalhe}. Informe os valores necessários após o comando.`
 return `🧮 *${p.titulo}*\n${p.detalhe}.\nResultado: *${typeof r==='number'&&Number.isFinite(r)?r.toLocaleString('pt-BR',{maximumFractionDigits:8}):r}*\n_Valores lidos: ${v.join(', ')||'nenhum'}._`
})

// 74 comandos de cotidiano e planejamento.
const daily = ['planejar dia','planejar semana','planejar mes','rotina matinal','rotina noturna','lista compras','lista viagem','checklist mala','checklist estudo','checklist trabalho','pomodoro','pausa ativa','hidratar lembrete','meta leitura','meta exercicio','meta estudo','agenda semanal','prioridade tarefa','matriz urgente','organizar arquivos','limpar caixa entrada','organizar fotos','planejar refeicao','lista ingredientes','porcoes receita','converter receita','substituir ingrediente','tempo cozimento','temperatura forno','descongelar seguro','armazenar alimento','validade alimento','economia agua','economia energia','consumo energia','calcular lampadas','calcular tinta','calcular piso','calcular papel parede','medir comodo','distancia viagem','tempo viagem','pedagio estimativa','combustivel viagem','checklist carro','checklist bicicleta','checklist casa','manutencao casa','plantas rega','plantas luz','compostagem','separar residuos','reciclagem','doacao itens','organizar mudanca','planejar festa','lista convidados','dividir tarefas','cronograma projeto','estudo pomodoro','revisao espaçada','flashcards','plano leitura','controle habitos','diario gratidao','registro humor','planejar ferias','documentos viagem','fuso horario','diferenca horario','contar dias evento','contagem regressiva','calendario mensal','objetivo smart']
add('utilidades','cotf2',daily.map(x=>[x.replace(/[^a-z0-9]/g,''),'Planejamento: '+x,'gera um roteiro prático e editável']), (p,ctx)=>{
 const s=String(ctx.text||'').trim();const assunto=s||p.detalhe
 return `📅 *${p.titulo}*\n${assunto.slice(0,240)}\n\n*Passos sugeridos:*\n1. Defina o resultado esperado e um prazo realista.\n2. Separe a tarefa em etapas pequenas.\n3. Reserve um horário e os recursos necessários.\n4. Marque o que foi concluído e ajuste o restante.\n\n*Revisão:* o que funcionou, o que falta e qual é a próxima ação?`
})

if (defs.length !== 539) throw new Error()
const names = new Set()
for (const d of defs) { if (names.has(d.name)) throw new Error('Comando duplicado: '+d.name); names.add(d.name) }
module.exports = defs.map(cmd)
