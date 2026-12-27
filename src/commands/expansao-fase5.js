// Fase 5 FINAL: 567 comandos funcionais e únicos, distribuídos por RPG, economia,
// grupos, jogos de perguntas e utilidades locais. Sem aliases ou comandos de texto genérico.
const jogador = require('../lib/jogador')
const economiaRpg = require('../lib/rpg/economia')
const personagem = require('../lib/rpg/personagem')
const { obter, num } = require('./rpg/_comum')
const grupos = require('../lib/grupos')
const socialGrupo = require('../lib/social-grupo')
const { limitar } = require('../lib/limite')
const { criarStore } = require('../lib/store')

const comandos = []
const adicionar = (c) => comandos.push({ oculto: true, ...c })

// ---------------------------------------------------------------------------
// 300 ordens RPG persistentes: caça, chefes, masmorras, ofícios, comércio,
// exploração e progressão. Cada ordem guarda marco inicial e paga uma única vez.
const trilhas = [
  { id:'cacada', titulo:'Caçada', stat:'monstros', base:8, passo:2, xp:65, moedas:90, desc:'vitórias contra monstros' },
  { id:'chefes', titulo:'Caçador de chefes', stat:'chefes', base:1, passo:1, xp:150, moedas:220, desc:'chefes derrotados' },
  { id:'masmorras', titulo:'Expedição', stat:'masmorras', base:1, passo:1, xp:190, moedas:280, desc:'masmorras concluídas' },
  { id:'oficio', titulo:'Ofício', stat:'trabalhos', base:4, passo:2, xp:75, moedas:120, desc:'jornadas de trabalho concluídas' },
  { id:'comercio', titulo:'Comércio', stat:'moedasGanhas', base:700, passo:250, xp:95, moedas:150, desc:'moedas obtidas em atividades' },
  { id:'arena', titulo:'Arena', stat:'duelosV', base:1, passo:2, xp:120, moedas:180, desc:'duelos vencidos' }
]
const nomesOrdem = ['do-vigia','da-lua','do-ferreiro','das-cinzas','do-mercador','da-aurora','do-exilado','da-coroa','do-rio','da-tormenta']
const lerProgresso = (j, t, estado) => {
  const atual = t.stat === 'nivel' ? Number(j.nivel || 1) : Number(j.stats?.[t.stat] || 0)
  return t.stat === 'nivel' ? atual : Math.max(0, atual - Number(estado.inicio || 0))
}
for (const t of trilhas) for (let i=1;i<=50;i++) {
  const n = String(i).padStart(3,'0')
  const meta = t.base + (i-1)*t.passo
  const id = t.id+'-'+n
  const name = 'f5-ordem-'+t.id+'-'+n+'-'+nomesOrdem[(i-1)%nomesOrdem.length]
  const xp = t.xp + i*7
  const moedas = t.moedas + i*11
  adicionar({
    name, categoria:'fase5-rpg',
    description:'Ordem RPG '+t.titulo+' '+i+': objetivo persistente e recompensa única.',
    run: async (_sock,_msg,ctx) => {
      const j = await obter(ctx); if (!j) return
      j.f5Ordens ||= {}
      const e = j.f5Ordens[id]
      const acao = String(ctx.args?.[0] || 'status').toLowerCase()
      if (!e || acao === 'iniciar' || acao === 'aceitar') {
        if (e && !e.resgatado) return ctx.reply('📜 '+t.titulo+' '+i+' — '+Math.min(lerProgresso(j,t,e),meta)+'/'+meta+' '+t.desc+'. Use status ou resgatar.')
        if (e?.resgatado) return ctx.reply('Esta ordem já foi concluída nesta ficha; não há novo pagamento.')
        if (t.stat === 'nivel' && j.nivel >= meta) return ctx.reply('Seu nível já alcançou este marco. Escolha outra ordem de jornada.')
        const inicio = t.stat === 'nivel' ? 0 : Number(j.stats?.[t.stat] || 0)
        j.f5Ordens[id] = { inicio, iniciadaEm:Date.now(), resgatado:false }
        jogador.salvar()
        return ctx.reply('🧭 ORDEM ACEITA — '+t.titulo+' '+i+'\nObjetivo: '+meta+' '+t.desc+'.\nRecompensa: '+num(xp)+' XP e '+num(moedas)+' moedas.\nAcompanhe com '+(ctx.prefix||'#')+name+' status.')
      }
      if (acao === 'status' || acao === 'progresso') {
        const p = lerProgresso(j,t,e)
        return ctx.reply('📜 '+t.titulo+' '+i+'\nProgresso: '+Math.min(p,meta)+'/'+meta+' '+t.desc+'.\n'+(e.resgatado?'Recompensa resgatada.':p>=meta?'Objetivo concluído. Use resgatar.':'Faltam '+(meta-p)+'.'))
      }
      if (acao === 'resgatar' || acao === 'coletar') {
        if (e.resgatado) return ctx.reply('⛔ Esta recompensa já foi resgatada.')
        const p = lerProgresso(j,t,e)
        if (p < meta) return ctx.reply('Objetivo ainda não concluído: '+Math.min(p,meta)+'/'+meta+'.')
        e.resgatado = true; e.resgatadoEm = Date.now()
        economiaRpg.ganharMoedas(j,moedas)
        const subiu = personagem.ganharXp(j,xp)
        jogador.salvar()
        return ctx.reply('🏆 ORDEM CONCLUÍDA — '+t.titulo+' '+i+'\n+'+num(xp)+' XP · +'+num(moedas)+' moedas'+(subiu?'\n🎉 Nível '+j.nivel+' alcançado!':''))
      }
      return ctx.reply('Use: '+(ctx.prefix||'#')+name+' [iniciar|status|resgatar]')
    }
  })
}

// ---------------------------------------------------------------------------
// 72 calculadoras comerciais por setor × 9 operações. Fórmulas explícitas,
// validação de entradas e aviso de que impostos/encargos dependem do caso real.
const setores = ['comida','artesanato','roupas','digital','eletronicos','servicos','eventos','entregas']
const operacoes = [
  ['markup','Preço com markup','custo percentual',([c,p])=>({texto:'Preço sugerido por markup: '+fmt(c*(1+p/100)),extra:'Markup aplicado: '+fmt(p)+'%.'})],
  ['margem','Preço por margem desejada','custo margem',([c,p])=>p>0&&p<100?({texto:'Preço para margem bruta desejada: '+fmt(c/(1-p/100)),extra:'Margem alvo: '+fmt(p)+'%.'}):null],
  ['desconto','Preço após desconto','preco percentual',([v,p])=>({texto:'Preço final: '+fmt(v*(1-p/100)),extra:'Desconto: '+fmt(v*p/100)+'.'})],
  ['comissao','Comissão sobre venda','venda percentual',([v,p])=>({texto:'Comissão: '+fmt(v*p/100),extra:'Valor da venda: '+fmt(v)+'.'})],
  ['imposto','Estimativa de imposto','base percentual',([v,p])=>({texto:'Imposto estimado: '+fmt(v*p/100)+' · Total com imposto: '+fmt(v*(1+p/100)),extra:'Confira a alíquota aplicável com sua contabilidade.'})],
  ['lucro','Lucro e margem bruta','venda custo',([v,c])=>({texto:'Resultado bruto: '+fmt(v-c),extra:'Margem bruta: '+(v>0?fmt((v-c)/v*100)+'%':'—')+'.'})],
  ['equilibrio','Ponto de equilíbrio','custos_fixos preco variavel',([f,p,v])=>p>v?({texto:'Ponto de equilíbrio: '+fmt(Math.ceil(f/(p-v)))+' unidades',extra:'Contribuição por unidade: '+fmt(p-v)+'.'}):null],
  ['parcelas','Parcelamento sem juros','total parcelas',([v,n])=>n>0&&Number.isInteger(n)?({texto:'Cada parcela sem juros: '+fmt(v/n),extra:'Não inclui taxas ou juros do meio de pagamento.'}):null],
  ['variacao','Variação percentual','valor_anterior valor_atual',([a,b])=>a!==0?({texto:'Variação: '+fmt((b-a)/Math.abs(a)*100)+'%',extra:'Diferença absoluta: '+fmt(b-a)+'.'}):null]
]
function fmt(v){return Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})}
function numeros(ctx){return (ctx.args||[]).map(x=>Number(String(x).replace(',','.')))}
for(const setor of setores) for(const [slug,titulo,uso,calcular] of operacoes){
  const name='eco-'+setor+'-'+slug
  adicionar({name,categoria:'economia',description:titulo+' para '+setor+'. Uso: #'+name+' '+uso+'.',run:async(_s,_m,ctx)=>{
    const n=numeros(ctx),necessarios=uso.split(' ').length
    if(n.length!==necessarios||!n.every(Number.isFinite))return ctx.reply('Uso: '+(ctx.prefix||'#')+name+' '+uso+'. Informe números válidos.')
    const r=calcular(n)
    if(!r)return ctx.reply('Não é possível calcular com esses valores. Verifique denominador, percentual e quantidade.')
    return ctx.reply('🧮 '+titulo+' — '+setor+'\n'+r.texto+'\n'+r.extra+'\n_Cálculo estimativo; valide regras fiscais e taxas aplicáveis._')
  }})
}

// ---------------------------------------------------------------------------
// 60 perfis operacionais de grupo (12 comunidades × 5 ações reais).
const perfis = [
 ['estudo','Grupo de estudos','Respeite o foco de estudo. Cite fontes, não publique respostas de provas em andamento e mantenha dúvidas no tema.','Olá {nome}! Bem-vindo ao grupo de estudos {grupo}. Consulte as regras e compartilhe sua dúvida com contexto.','Qual matéria devemos revisar primeiro?',['Matemática','Português','Ciências','História']],
 ['escola','Comunidade escolar','Proteja dados de alunos. Não publique notas, documentos pessoais ou fotos sem autorização. Use linguagem respeitosa.','Olá {nome}! Bem-vindo à comunidade escolar. Não compartilhe dados pessoais.','Qual atividade escolar deve ser organizada?',['Feira de ciências','Leitura','Esportes','Reforço']],
 ['rpg','Guilda de RPG','Combine regras antes das sessões. Não estrague histórias, respeite turnos e mantenha acordos de campanha.','Saudações, {nome}! Prepare sua ficha e confira as regras da campanha.','Qual aventura jogaremos?',['Exploração','Masmorra','Mistério','Chefe']],
 ['jogos','Comunidade gamer','Sem trapaças, assédio ou divulgação de contas. Combine horários e respeite jogadores iniciantes.','GG, {nome}! Leia as regras e marque sua disponibilidade para jogar.','Qual jogo entra no próximo encontro?',['Estratégia','Corrida','Cartas','Quiz']],
 ['trabalho','Equipe de trabalho','Use o grupo para assuntos de trabalho. Não envie credenciais, dados de clientes ou informações confidenciais.','Olá {nome}. Use este grupo para alinhamentos objetivos e registre decisões.','Qual pauta precisa de alinhamento?',['Prioridades','Prazos','Bloqueios','Entregas']],
 ['vendas','Rede de vendas','Informe preço, condições e limitações com clareza. Proibido spam, ofertas falsas ou promessas enganosas.','Bem-vindo, {nome}! Publique ofertas com preço e condições completos.','Que tipo de produto interessa ao grupo?',['Artesanato','Alimentos','Serviços','Tecnologia']],
 ['leitura','Clube de leitura','Respeite opiniões diferentes e avise sobre spoilers. Não compartilhe livros protegidos sem autorização.','Olá {nome}! Diga o que está lendo e respeite os avisos de spoiler.','Qual gênero escolhemos para o próximo mês?',['Fantasia','Mistério','História','Romance']],
 ['suporte','Grupo de suporte','Descreva o problema sem expor senhas, tokens ou dados pessoais. Ajude sem ridicularizar iniciantes.','Olá {nome}. Explique o problema e remova informações sensíveis dos registros.','Qual tema de suporte está mais urgente?',['Acesso','Instalação','Rede','Conta']],
 ['familia','Grupo familiar','Evite expor documentos, endereços e dados de crianças. Confirme informações importantes antes de repassar.','Oi {nome}! Que bom ter você por aqui. Compartilhe apenas o necessário.','O que precisamos combinar?',['Encontro','Aniversário','Viagem','Avisos']],
 ['eventos','Organização de eventos','Confirme horários, local, acessibilidade e responsabilidades. Não publique contatos sem consentimento.','Olá {nome}! Consulte as informações do evento e confirme sua participação.','Qual etapa do evento vem primeiro?',['Local','Convites','Programação','Acessibilidade']],
 ['esportes','Equipe esportiva','Respeite participantes e arbitragem. Informe mudanças de horário e cuidados de segurança.','Bem-vindo, {nome}! Informe sua disponibilidade para os treinos.','Qual atividade organizamos?',['Treino','Amistoso','Torneio','Alongamento']],
 ['tecnologia','Comunidade de tecnologia','Não publique chaves, tokens ou dados privados. Prefira exemplos mínimos e fontes verificáveis.','Olá {nome}! Compartilhe projetos e dúvidas sem incluir segredos.','Qual tema técnico deve ser discutido?',['JavaScript','Linux','Redes','Segurança']]
]
for(const [slug,titulo,regras,welcome,poll,values] of perfis){
  const base='grupo-'+slug
  adicionar({name:base+'-aplicar',categoria:'fase5-grupo',groupOnly:true,adminOnly:true,description:'Aplica regras e boas-vindas do perfil '+titulo+'.',run:async(_s,_m,ctx)=>{
    const g=socialGrupo.grupo(ctx.from);g.regras=regras;g.mensagem=welcome;g.boasVindas=true;socialGrupo.db.salvar()
    return ctx.reply('✅ Perfil '+titulo+' aplicado. Regras salvas e boas-vindas ativadas.')
  }})
  adicionar({name:base+'-regras',categoria:'fase5-grupo',groupOnly:true,description:'Mostra as regras recomendadas para '+titulo+'.',run:async(_s,_m,ctx)=>ctx.reply('📜 REGRAS — '+titulo+'\n'+regras)})
  adicionar({name:base+'-boasvindas',categoria:'fase5-grupo',groupOnly:true,adminOnly:true,description:'Ativa boas-vindas com mensagem do perfil '+titulo+'.',run:async(_s,_m,ctx)=>{
    const g=socialGrupo.grupo(ctx.from);g.mensagem=welcome;g.boasVindas=true;socialGrupo.db.salvar();return ctx.reply('👋 Boas-vindas ativadas para '+titulo+'.')
  }})
  adicionar({name:base+'-pausar',categoria:'fase5-grupo',groupOnly:true,adminOnly:true,description:'Pausa boas-vindas do perfil '+titulo+'.',run:async(_s,_m,ctx)=>{
    const g=socialGrupo.grupo(ctx.from);g.boasVindas=false;socialGrupo.db.salvar();return ctx.reply('⏸️ Boas-vindas pausadas.')
  }})
  adicionar({name:base+'-enquete',categoria:'fase5-grupo',groupOnly:true,adminOnly:true,description:'Cria enquete pronta para '+titulo+'.',run:async(sock,_m,ctx)=>{
    if(!limitar(ctx.from+':f5-poll',30000))return ctx.reply('⏳ Aguarde antes de criar outra enquete.')
    await sock.sendMessage(ctx.from,{poll:{name:poll,values,selectableCount:1}})
  }})
}

// ---------------------------------------------------------------------------
// 60 quizzes temáticos com estado persistente, resposta e placar por chat.
const quizDb=criarStore('quiz-fase5',{salas:{}})
const quizQuestoes=[
 ['ciencia','Qual é a unidade SI de força?',['Newton','Joule','Watt','Pascal'],0,'A força é medida em newtons.'],
 ['astronomia','Qual planeta é conhecido pelos anéis mais visíveis?',['Marte','Saturno','Mercúrio','Vênus'],1,'Saturno tem um sistema de anéis muito destacado.'],
 ['geografia','Qual é o maior oceano da Terra?',['Atlântico','Índico','Pacífico','Ártico'],2,'O Pacífico é o maior oceano.'],
 ['historia','Em que ano terminou a Segunda Guerra Mundial?',['1939','1942','1945','1950'],2,'A guerra terminou em 1945.'],
 ['matematica','Quanto é 12 × 12?',['124','144','132','154'],1,'12 vezes 12 é 144.'],
 ['portugues','Qual palavra é um substantivo?',['Correr','Azul','Cidade','Rapidamente'],2,'Cidade nomeia um lugar.'],
 ['ingles','Qual é o passado de “go”?',['Goed','Went','Gone','Going'],1,'O passado simples é went.'],
 ['programacao','Qual estrutura repete enquanto uma condição for verdadeira?',['if','while','switch','return'],1,'while executa enquanto a condição for verdadeira.'],
 ['javascript','Qual método cria um novo array transformando cada elemento?',['map','push','pop','join'],0,'Array.map transforma elementos e retorna outro array.'],
 ['python','Qual palavra inicia uma definição de função em Python?',['func','def','function','lambda'],1,'A palavra-chave é def.'],
 ['redes','Qual protocolo traduz nomes de domínio em endereços IP?',['DNS','FTP','SMTP','SSH'],0,'DNS resolve nomes para registros de rede.'],
 ['seguranca','Qual prática reduz o impacto de uma senha vazada?',['Reutilizar senha','MFA','Desativar atualizações','Compartilhar código'],1,'Autenticação multifator adiciona uma camada.'],
 ['privacidade','Qual dado deve ser removido antes de publicar um log?',['Versão do app','Token de acesso','Código HTTP','Tempo de resposta'],1,'Tokens podem permitir acesso a contas e serviços.'],
 ['linux','Qual comando lista arquivos no diretório atual?',['pwd','ls','cd','mkdir'],1,'ls lista entradas do diretório.'],
 ['git','Qual comando mostra o estado da árvore de trabalho?',['git status','git push','git tag','git clone'],0,'git status mostra alterações e branch atual.'],
 ['biologia','Qual organela está associada à produção de ATP na respiração celular?',['Ribossomo','Mitocôndria','Lisossomo','Núcleo'],1,'Mitocôndrias participam da respiração celular.'],
 ['quimica','Qual é o símbolo químico do ouro?',['Ag','Au','Fe','O'],1,'O símbolo do ouro é Au.'],
 ['fisica','Qual é a unidade SI de corrente elétrica?',['Volt','Ohm','Ampere','Watt'],2,'Corrente elétrica é medida em ampères.'],
 ['ecologia','Qual processo retira CO₂ da atmosfera usando luz?',['Fotossíntese','Fermentação','Combustão','Erosão'],0,'A fotossíntese fixa carbono.'],
 ['clima','Qual gás é o principal componente do efeito estufa antropogênico?',['Oxigênio','Dióxido de carbono','Hélio','Neônio'],1,'O CO₂ é um importante gás de efeito estufa emitido por atividades humanas.'],
 ['literatura','Quem escreveu “Dom Casmurro”?',['Machado de Assis','José de Alencar','Clarice Lispector','Lima Barreto'],0,'Dom Casmurro é de Machado de Assis.'],
 ['arte','Qual técnica usa pequenas peças para formar uma imagem?',['Mosaico','Gravura','Aquarela','Afresco'],0,'Mosaicos são compostos por peças menores.'],
 ['musica','Quantas notas há na escala diatônica natural?',['5','6','7','8'],2,'A escala diatônica natural possui sete notas.'],
 ['cinema','Como se chama o roteiro visual desenhado antes da filmagem?',['Storyboard','Making of','Dublagem','Montagem'],0,'Storyboard organiza cenas em quadros.'],
 ['fotografia','Qual ajuste controla o tempo de exposição do sensor?',['ISO','Obturador','Balanço de branco','Foco'],1,'A velocidade do obturador determina o tempo de exposição.'],
 ['culinaria','Qual ingrediente faz o pão crescer pela fermentação tradicional?',['Fermento biológico','Sal','Óleo','Vinagre'],0,'Leveduras produzem gás na massa.'],
 ['matematica-basica','Quanto é 15% de 200?',['15','20','30','45'],2,'0,15 × 200 = 30.'],
 ['estatistica','Qual medida é o valor central após ordenar os dados?',['Média','Mediana','Amplitude','Moda'],1,'A mediana divide os dados ordenados ao meio.'],
 ['financas','Juros simples incidem sobre qual base?',['Capital inicial','Juros acumulados','Saldo aleatório','Inflação futura'],0,'Juros simples usam o capital inicial como base.'],
 ['empreendedorismo','O que é ponto de equilíbrio?',['Receita igual aos custos','Lucro máximo','Preço mínimo legal','Capital social'],0,'No equilíbrio, resultado é zero antes de lucro ou prejuízo.'],
 ['marketing','Qual métrica mede a proporção de visitantes que concluem uma ação?',['Conversão','Impressões','Alcance bruto','Frequência'],0,'Taxa de conversão relaciona ações e visitantes.'],
 ['acessibilidade','Para que serve texto alternativo em imagens?',['Decorar a página','Descrever conteúdo a leitores de tela','Aumentar o arquivo','Substituir título'],1,'O texto alternativo comunica o conteúdo visual.'],
 ['cidadania','Qual é uma atitude responsável ao receber uma notícia duvidosa?',['Repassar rápido','Verificar fonte e contexto','Editar o título','Apagar a autoria'],1,'Checar fonte, data e contexto evita desinformação.'],
 ['astronomia-basica','Qual estrela está no centro do Sistema Solar?',['Sirius','Sol','Polaris','Vega'],1,'O Sol é a estrela central do Sistema Solar.'],
 ['geometria','Quantos graus tem a soma dos ângulos internos de um triângulo?',['90','180','270','360'],1,'A soma é 180 graus na geometria euclidiana.'],
 ['idiomas','Qual idioma tem “gracias” como forma comum de agradecimento?',['Francês','Espanhol','Alemão','Italiano'],1,'Gracias é espanhol.'],
 ['educacao','Qual método exige tentar lembrar sem consultar o material?',['Recuperação ativa','Leitura passiva','Cópia literal','Marcação de texto'],0,'Recuperação ativa fortalece a lembrança.'],
 ['saude-digital','Qual hábito ajuda a reduzir fadiga visual em telas?',['Pausas regulares','Brilho máximo constante','Ler no escuro','Nunca piscar'],0,'Pausas e mudança de foco ajudam no conforto visual.'],
 ['seguranca-web','O que indica HTTPS no navegador?',['Site infalível','Conexão criptografada com o servidor apresentado','Ausência de golpes','Arquivo sem vírus'],1,'HTTPS protege o transporte, mas não garante que o site seja confiável.'],
 ['banco-dados','Qual propriedade ACID representa atomicidade?',['Tudo ou nada','Acesso público','Cópia automática','Índice único'],0,'Atomicidade garante que a transação ocorra inteira ou não ocorra.'],
 ['apis','Qual código HTTP indica recurso não encontrado?',['200','301','404','500'],2,'404 indica que o recurso não foi encontrado.'],
 ['html','Qual elemento HTML representa um link?',['a','div','span','section'],0,'O elemento a cria hyperlinks.'],
 ['css','Qual propriedade CSS define o espaço interno?',['margin','padding','border','outline'],1,'padding é o espaçamento interno.'],
 ['redacao','Qual parte apresenta a ideia central defendida?',['Tese','Bibliografia','Legenda','Apêndice'],0,'A tese apresenta o ponto central do texto argumentativo.'],
 ['historia-brasil','Em que ano foi proclamada a República no Brasil?',['1822','1888','1889','1930'],2,'A proclamação ocorreu em 1889.'],
 ['geografia-brasil','Qual é o maior estado brasileiro em área?',['Amazonas','Pará','Mato Grosso','Minas Gerais'],0,'O Amazonas é o maior estado em extensão territorial.'],
 ['esportes','Quantos jogadores de cada equipe ficam em campo no futebol?',['9','10','11','12'],2,'Cada equipe inicia com onze jogadores.'],
 ['jogos','No xadrez, qual peça se move em “L”?',['Bispo','Cavalo','Torre','Rainha'],1,'O cavalo se move em L.'],
 ['rpg','Em RPG de mesa, o que normalmente representa um d20?',['Dado de vinte faces','Carta especial','Tabuleiro','Ficha de personagem'],0,'d20 é um dado de vinte faces.'],
 ['logica','Se todos A são B e X é A, o que se conclui?',['X é B','X não é B','Todo B é X','Nada'],0,'É uma inferência válida por inclusão de conjuntos.'],
 ['astronomia-fisica','Qual fenômeno mantém planetas em órbita ao redor do Sol?',['Gravidade','Magnetismo','Atrito','Pressão sonora'],0,'A gravidade fornece a aceleração centrípeta orbital.'],
 ['matematica-avancada','Qual é a raiz quadrada principal de 169?',['11','12','13','14'],2,'13 × 13 = 169.'],
 ['quimica-basica','Qual é a fórmula química da água?',['CO₂','H₂O','O₂','NaCl'],1,'A molécula de água contém dois hidrogênios e um oxigênio.'],
 ['biologia-basica','Qual molécula armazena informação genética na maioria dos seres vivos?',['DNA','ATP','Glicose','Colágeno'],0,'O DNA armazena informação hereditária.'],
 ['economia','O que é inflação?',['Queda geral de preços','Aumento persistente do nível geral de preços','Aumento de produção','Taxa de câmbio fixa'],1,'Inflação é aumento persistente do nível geral de preços.'],
 ['contabilidade','Ativo representa, em termos gerais:',['Recursos controlados','Somente dívidas','Somente impostos','Despesas futuras'],0,'Ativos são recursos controlados pela entidade.'],
 ['empreendedorismo-digital','O que valida melhor a demanda por um produto?',['Elogios isolados','Teste com clientes e comportamento observado','Número de seguidores','Palpite do criador'],1,'Experimentos com usuários e dados de uso validam demanda.'],
 ['comunicacao','Qual prática melhora uma reunião?',['Pauta e decisões registradas','Sem objetivo','Falar todos ao mesmo tempo','Não definir responsáveis'],0,'Pauta e registro aumentam clareza e acompanhamento.'],
 ['seguranca-contas','Qual opção é mais segura para recuperar conta?',['Código compartilhado','Canal oficial e MFA','Link de desconhecido','Enviar senha por chat'],1,'Use canais oficiais e autenticação multifator.'],
 ['dados','Qual formato é estruturado em pares chave-valor?',['JSON','JPEG','MP3','MP4'],0,'JSON representa objetos com pares chave-valor.'],
 ['energia','Qual unidade mede energia elétrica consumida em residências?',['kWh','Volt','Ampere','Ohm'],0,'O consumo residencial é faturado em quilowatt-hora.']
]
const norm = (v) => String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/\s+/g,' ')
const salaQuiz = (chat) => quizDb.data.salas[chat] || (quizDb.data.salas[chat]={pontos:{},ativa:null})
for(const [tema,pergunta,opcoes,resposta,explicacao] of quizQuestoes){
  const name='quiz-f5-'+tema
  adicionar({name,categoria:'minijogos',description:'Quiz multiplayer: '+tema+'. Abre pergunta e registra pontuação no chat.',run:async(_s,_m,ctx)=>{
    const sala=salaQuiz(ctx.from)
    sala.ativa={tema,pergunta,opcoes,resposta,explicacao,criadaEm:Date.now()}
    quizDb.salvar()
    return ctx.reply('🧠 QUIZ — '+tema+'\n'+pergunta+'\n'+opcoes.map((o,i)=>(i+1)+') '+o).join('\n')+'\n\nResponda com #quiz-responder número ou alternativa.')
  }})
}
adicionar({name:'quiz-responder',categoria:'minijogos',description:'Responde à pergunta ativa no chat: #quiz-responder 1.',run:async(_s,_m,ctx)=>{
  const sala=quizDb.data.salas[ctx.from],q=sala?.ativa
  if(!q)return ctx.reply('Não há pergunta ativa. Inicie com #quiz-f5-tema.')
  if(Date.now()-q.criadaEm>15*60*1000){sala.ativa=null;quizDb.salvar();return ctx.reply('⏰ A pergunta expirou. Abra outra rodada.')}
  const resposta=norm((ctx.args||[]).join(' '))
  const idx=Number(resposta)-1
  const correto=(Number.isInteger(idx)&&idx>=0&&idx<q.opcoes.length)?idx===q.resposta:norm(q.opcoes[q.resposta])===resposta
  if(!correto)return ctx.reply('❌ Ainda não. Tente outra alternativa antes do fim da rodada.')
  const id=String(ctx.senderId||'desconhecido'),p=sala.pontos
  p[id]=(p[id]||0)+1;sala.ativa=null;quizDb.salvar()
  return ctx.reply('🏆 Resposta correta! '+q.explicacao+'\nPonto para '+(ctx.pushname||id)+'. Use #quiz-placar.')
}})
adicionar({name:'quiz-placar',categoria:'minijogos',description:'Mostra o placar persistente dos quizzes deste chat.',run:async(_s,_m,ctx)=>{
  const p=quizDb.data.salas[ctx.from]?.pontos||{},top=Object.entries(p).sort((a,b)=>b[1]-a[1]).slice(0,10)
  return ctx.reply(top.length?'🏆 PLACAR DO QUIZ\n'+top.map((x,i)=>(i+1)+'. '+x[0]+' — '+x[1]+' ponto(s)').join('\n'):'Ainda não há pontos neste chat.')
}})

// ---------------------------------------------------------------------------
// 72 utilidades offline (12 áreas × 6 operações) com cálculos e validação.
const utilidades = {
 matematica: [
  ['media','Média aritmética',(a)=>a.length>=1&&a.every(Number.isFinite)?'Média: '+fmt(a.reduce((x,y)=>x+y,0)/a.length):null],
  ['media-ponderada','Média ponderada',(a)=>a.length===4&&a.every(Number.isFinite)&&a[1]+a[3]!==0?'Média ponderada: '+fmt((a[0]*a[1]+a[2]*a[3])/(a[1]+a[3])):null],
  ['aumento','Percentual de aumento',(a)=>a.length===2&&a[0]!==0?'Aumento: '+fmt((a[1]-a[0])/Math.abs(a[0])*100)+'%':null],
  ['reducao','Percentual de redução',(a)=>a.length===2&&a[0]!==0?'Redução: '+fmt((a[0]-a[1])/Math.abs(a[0])*100)+'%':null],
  ['mdc','Máximo divisor comum',(a)=>a.length===2&&a.every(Number.isInteger)?'MDC: '+mdc(Math.abs(a[0]),Math.abs(a[1])):null],
  ['mmc','Mínimo múltiplo comum',(a)=>a.length===2&&a.every(Number.isInteger)?'MMC: '+(a[0]&&a[1]?Math.abs(a[0]*a[1])/mdc(Math.abs(a[0]),Math.abs(a[1])):0):null]
 ],
 tempo: [
  ['minutos-horas','Minutos para horas',(a)=>a.length===1?'Horas: '+fmt(a[0]/60):null],
  ['horas-minutos','Horas para minutos',(a)=>a.length===1?'Minutos: '+fmt(a[0]*60):null],
  ['dias-semanas','Dias para semanas',(a)=>a.length===1?'Semanas: '+fmt(a[0]/7):null],
  ['semanas-dias','Semanas para dias',(a)=>a.length===1?'Dias: '+fmt(a[0]*7):null],
  ['segundos-horas','Segundos para horas',(a)=>a.length===1?'Horas: '+fmt(a[0]/3600):null],
  ['horas-segundos','Horas para segundos',(a)=>a.length===1?'Segundos: '+fmt(a[0]*3600):null]
 ],
 datas: [
  ['somar-dias','Somar dias a uma data',(a,ctx)=>{const d=parseDate(ctx.args?.[0]),n=Number(ctx.args?.[1]);if(!d||!Number.isInteger(n))return null;d.setUTCDate(d.getUTCDate()+n);return 'Data: '+iso(d)}],
  ['subtrair-dias','Subtrair dias de uma data',(a,ctx)=>{const d=parseDate(ctx.args?.[0]),n=Number(ctx.args?.[1]);if(!d||!Number.isInteger(n))return null;d.setUTCDate(d.getUTCDate()-n);return 'Data: '+iso(d)}],
  ['diferenca-dias','Diferença entre datas',(a,ctx)=>{const x=parseDate(ctx.args?.[0]),y=parseDate(ctx.args?.[1]);return x&&y?'Diferença: '+Math.round(Math.abs(y-x)/86400000)+' dia(s)':null}],
  ['dia-semana','Dia da semana',(a,ctx)=>{const d=parseDate(ctx.args?.[0]);return d?'Dia: '+['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'][d.getUTCDay()]:null}],
  ['dias-uteis','Dias úteis entre datas',(a,ctx)=>{const x=parseDate(ctx.args?.[0]),y=parseDate(ctx.args?.[1]);if(!x||!y)return null;let n=0;for(let d=new Date(Math.min(x,y));d<=Math.max(x,y);d.setUTCDate(d.getUTCDate()+1))if(d.getUTCDay()!==0&&d.getUTCDay()!==6)n++;return 'Dias úteis (sem feriados): '+n}],
  ['formatar-data','Data em formato brasileiro',(a,ctx)=>{const d=parseDate(ctx.args?.[0]);return d?'Data: '+d.toLocaleDateString('pt-BR',{timeZone:'UTC'}):null}]
 ],
 armazenamento: [
  ['bytes-kb','Bytes para KiB',(a)=>a.length===1?'KiB: '+fmt(a[0]/1024):null],
  ['bytes-mb','Bytes para MiB',(a)=>a.length===1?'MiB: '+fmt(a[0]/1048576):null],
  ['bytes-gb','Bytes para GiB',(a)=>a.length===1?'GiB: '+fmt(a[0]/1073741824):null],
  ['mb-gb','MiB para GiB',(a)=>a.length===1?'GiB: '+fmt(a[0]/1024):null],
  ['gb-mb','GiB para MiB',(a)=>a.length===1?'MiB: '+fmt(a[0]*1024):null],
  ['transferencia','Tempo de transferência',(a)=>a.length===2&&a[1]>0?'Tempo aproximado: '+fmt(a[0]*8/a[1])+' segundo(s) (MB a Mbps)':null]
 ],
 texto: [
  ['slug','Gerar slug',(a,ctx)=>ctx.text?'Slug: '+norm(ctx.text).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''):null],
  ['linhas-unicas','Remover linhas duplicadas',(a,ctx)=>{const l=String(ctx.text||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);return l.length?'Linhas únicas:\n'+[...new Set(l)].join('\n'):null}],
  ['inverter','Inverter texto',(a,ctx)=>ctx.text?'Texto: '+[...ctx.text].reverse().join(''):null],
  ['palavras','Contar palavras',(a,ctx)=>ctx.text?'Palavras: '+(ctx.text.match(/[\p{L}\p{N}]+/gu)||[]).length:null],
  ['caracteres','Contar caracteres',(a,ctx)=>ctx.text?'Caracteres: '+[...ctx.text].length:null],
  ['sem-acentos','Remover acentos',(a,ctx)=>ctx.text?'Texto: '+ctx.text.normalize('NFD').replace(/[\u0300-\u036f]/g,''):null]
 ],
 geometria: [
  ['area-retangulo','Área do retângulo',(a)=>a.length===2&&a.every(x=>x>=0)?'Área: '+fmt(a[0]*a[1]):null],
  ['perimetro-retangulo','Perímetro do retângulo',(a)=>a.length===2&&a.every(x=>x>=0)?'Perímetro: '+fmt(2*(a[0]+a[1])):null],
  ['area-triangulo','Área do triângulo',(a)=>a.length===2&&a.every(x=>x>=0)?'Área: '+fmt(a[0]*a[1]/2):null],
  ['circunferencia','Comprimento da circunferência',(a)=>a.length===1&&a[0]>=0?'Comprimento: '+fmt(2*Math.PI*a[0]):null],
  ['volume-caixa','Volume de paralelepípedo',(a)=>a.length===3&&a.every(x=>x>=0)?'Volume: '+fmt(a[0]*a[1]*a[2]):null],
  ['volume-cilindro','Volume do cilindro',(a)=>a.length===2&&a.every(x=>x>=0)?'Volume: '+fmt(Math.PI*a[0]*a[0]*a[1]):null]
 ],
 fisica: [
  ['velocidade','Velocidade média',(a)=>a.length===2&&a[1]>0?'Velocidade: '+fmt(a[0]/a[1])+' unidade(s)/tempo':null],
  ['distancia','Distância',(a)=>a.length===2?'Distância: '+fmt(a[0]*a[1]):null],
  ['tempo','Tempo de percurso',(a)=>a.length===2&&a[1]>0?'Tempo: '+fmt(a[0]/a[1]):null],
  ['densidade','Densidade',(a)=>a.length===2&&a[1]>0?'Densidade: '+fmt(a[0]/a[1]):null],
  ['massa','Massa a partir de densidade e volume',(a)=>a.length===2?'Massa: '+fmt(a[0]*a[1]):null],
  ['forca','Força resultante (F=m×a)',(a)=>a.length===2?'Força: '+fmt(a[0]*a[1])+' N':null]
 ],
 culinaria: [
  ['escalar-receita','Escalar ingrediente por porções',(a)=>a.length===3&&a[2]>0?'Quantidade ajustada: '+fmt(a[0]*a[2]/a[1]):null],
  ['porcoes','Calcular porções possíveis',(a)=>a.length===2&&a[1]>0?'Porções: '+fmt(a[0]/a[1]):null],
  ['proporcao','Escalar proporção',(a)=>a.length===3&&a[1]!==0?'Quantidade equivalente: '+fmt(a[0]*a[2]/a[1]):null],
  ['celsius-fahrenheit','Celsius para Fahrenheit',(a)=>a.length===1?'Temperatura: '+fmt(a[0]*9/5+32)+' °F':null],
  ['fahrenheit-celsius','Fahrenheit para Celsius',(a)=>a.length===1?'Temperatura: '+fmt((a[0]-32)*5/9)+' °C':null],
  ['ajuste-forno','Ajustar temperatura do forno',(a)=>a.length===1?'Referência com redução de 10 °C: '+fmt(a[0]-10)+' °C':null]
 ],
 viagem: [
  ['custo-combustivel','Custo de combustível',(a)=>a.length===2?'Custo: '+fmt(a[0]*a[1]):null],
  ['consumo','Consumo médio km/l',(a)=>a.length===2&&a[1]>0?'Consumo: '+fmt(a[0]/a[1])+' km/l':null],
  ['tempo-viagem','Tempo estimado de viagem',(a)=>a.length===2&&a[1]>0?'Tempo: '+fmt(a[0]/a[1])+' hora(s)':null],
  ['velocidade-media','Velocidade média de viagem',(a)=>a.length===2&&a[1]>0?'Velocidade média: '+fmt(a[0]/a[1])+' km/h':null],
  ['litros','Litros necessários',(a)=>a.length===2&&a[1]>0?'Combustível necessário: '+fmt(a[0]/a[1])+' litro(s)':null],
  ['distancia-tanque','Autonomia estimada',(a)=>a.length===2?'Autonomia: '+fmt(a[0]*a[1])+' km':null]
 ],
 eletricidade: [
  ['custo-kwh','Custo de energia',(a)=>a.length===2?'Custo estimado: '+fmt(a[0]*a[1]):null],
  ['energia','Energia consumida em kWh',(a)=>a.length===2?'Energia: '+fmt(a[0]*a[1]/1000)+' kWh':null],
  ['corrente','Corrente elétrica (I=P/V)',(a)=>a.length===2&&a[1]!==0?'Corrente: '+fmt(a[0]/a[1])+' A':null],
  ['tensao','Tensão elétrica (V=P/I)',(a)=>a.length===2&&a[1]!==0?'Tensão: '+fmt(a[0]/a[1])+' V':null],
  ['potencia','Potência elétrica (P=V×I)',(a)=>a.length===2?'Potência: '+fmt(a[0]*a[1])+' W':null],
  ['horas-uso','Horas de uso por energia',(a)=>a.length===2&&a[1]>0?'Tempo: '+fmt(a[0]/a[1])+' h':null]
 ],
 bases: [
  ['decimal-binario','Decimal para binário',(a)=>a.length===1&&Number.isSafeInteger(a[0])&&a[0]>=0?'Binário: '+a[0].toString(2):null],
  ['binario-decimal','Binário para decimal',(a,ctx)=>/^[01]+$/.test(ctx.args?.[0]||'')?'Decimal: '+parseInt(ctx.args[0],2):null],
  ['decimal-hex','Decimal para hexadecimal',(a)=>a.length===1&&Number.isSafeInteger(a[0])&&a[0]>=0?'Hexadecimal: '+a[0].toString(16).toUpperCase():null],
  ['hex-decimal','Hexadecimal para decimal',(a,ctx)=>/^[0-9a-f]+$/i.test(ctx.args?.[0]||'')?'Decimal: '+parseInt(ctx.args[0],16):null],
  ['bits-bytes','Bits para bytes',(a)=>a.length===1?'Bytes: '+fmt(a[0]/8):null],
  ['bytes-bits','Bytes para bits',(a)=>a.length===1?'Bits: '+fmt(a[0]*8):null]
 ],
 escola: [
  ['media-notas','Média de notas',(a)=>a.length>=1&&a.every(x=>x>=0&&x<=10)?'Média: '+fmt(a.reduce((x,y)=>x+y,0)/a.length):null],
  ['media-ponderada','Média ponderada de notas',(a)=>a.length===4&&a.every(x=>x>=0&&x<=10)&&a[1]+a[3]!==0?'Média ponderada: '+fmt((a[0]*a[1]+a[2]*a[3])/(a[1]+a[3])):null],
  ['nota-final','Nota necessária na avaliação final',(a)=>a.length===3&&a[2]>0?'Nota necessária: '+fmt((a[2]*a[1]-a[0]*(a[1]-1))):null],
  ['percentual-acerto','Percentual de acertos',(a)=>a.length===2&&a[1]>0?'Acertos: '+fmt(a[0]/a[1]*100)+'%':null],
  ['razao','Razão entre valores',(a)=>a.length===2&&a[1]!==0?'Razão: '+fmt(a[0]/a[1]):null],
  ['regra-tres','Regra de três direta',(a)=>a.length===3&&a[0]!==0?'Resultado: '+fmt(a[1]*a[2]/a[0]):null]
 ]
}
function mdc(a,b){while(b){const r=a%b;a=b;b=r}return a}
function parseDate(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(s||'')))return null;const d=new Date(String(s)+'T00:00:00Z');return Number.isNaN(d.getTime())||iso(d)!==s?null:d}
function iso(d){return d.toISOString().slice(0,10)}
for(const [area,ops] of Object.entries(utilidades))for(const [slug,titulo,fn] of ops){
  const name='util-'+area+'-'+slug
  adicionar({name,categoria:'utilidades',description:titulo+'. Consulte os argumentos esperados na resposta de uso.',run:async(_s,_m,ctx)=>{
    const a=numeros(ctx),r=fn(a,ctx)
    if(r===null||r===undefined)return ctx.reply('Não foi possível calcular. Verifique os argumentos e informe números/datas válidos.\nExemplo: '+(ctx.prefix||'#')+name+' '+(area==='datas'?'2026-12-27 5':'10 20'))
    return ctx.reply('🧰 '+titulo+'\n'+r)
  }})
}

// Registra categorias e verifica o total do próprio pacote.
for(const c of comandos){
  const cat=c.categoria||'geral'
  if(!grupos.CATEGORIAS[cat])grupos.CATEGORIAS[cat]=['🧭 '+cat.replace(/-/g,' '),[]]
  if(!grupos.CATEGORIAS[cat][1].includes(c.name))grupos.CATEGORIAS[cat][1].push(c.name)
  grupos.CATEGORIA_DE.set(c.name,cat)
}
if(comandos.length!==567)throw new Error('Pacote Fase 5 deveria ter 567 comandos; encontrou '+comandos.length)
module.exports=comandos
module.exports.catalogo={trilhas,perfis,quizQuestoes,setores,operacoes,utilidades}
