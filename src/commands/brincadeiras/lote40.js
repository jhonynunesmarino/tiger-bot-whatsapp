// Registro leve do Lote 40. A lógica pesada é carregada somente no primeiro uso.
let implementation
const get=()=>implementation||(implementation=require('../../lib/fun/lote40'))
const lazy=name=>async(...args)=>get().find(command=>command.name===name).run(...args)
const commands=[
 {name:'codigoquatro',categoria:'minijogos',description:'Quebra-código com quatro dígitos únicos e pistas de posição.',run:lazy('codigoquatro')},
 {name:'trilhaheroi',categoria:'rpg',description:'Aventura narrativa ramificada com vida, itens e escolhas.',run:lazy('trilhaheroi')},
 {name:'cofreduelo',categoria:'rpg',description:'Cassino recreativo de fichas separadas do RPG, com aposta e histórico.',run:lazy('cofreduelo')},
 {name:'figurinhainfo',categoria:'utilidades',description:'Identifica mídia respondida e indica conversor adequado sem baixar o arquivo.',run:lazy('figurinhainfo')},
 {name:'animepersona',categoria:'perfil',description:'Gera avatar de anime original com elemento, talento e atributos sorteados.',run:lazy('animepersona')},
 {name:'licencalink',categoria:'utilidades',description:'Valida estrutura HTTPS e lembra que autorização não é verificada automaticamente.',run:lazy('licencalink')},
 {name:'iajogocriativo',categoria:'utilidades',description:'Cria uma proposta de minijogo original para o grupo e usa IA configurada quando disponível.',run:lazy('iajogocriativo')},
 {name:'turnosgrupo',categoria:'grupo',groupOnly:true,description:'Fila de fala isolada por grupo, com entrada, saída, chamada e limpeza.',run:lazy('turnosgrupo')},
 {name:'tribunalgrupo',categoria:'brincadeiras',groupOnly:true,description:'Julgamento fictício com votação individual e veredito por maioria.',run:lazy('tribunalgrupo')},
 {name:'donodiagnostico',categoria:'geral',ownerOnly:true,description:'Diagnóstico operacional sem exibir tokens, chaves ou segredos.',run:lazy('donodiagnostico')},
 {name:'emojiunicode',categoria:'utilidades',description:'Inspeciona grafemas e pontos de código Unicode de um emoji ou sequência.',run:lazy('emojiunicode')}
]
Object.defineProperty(commands,'_estado',{get:()=>get()._estado})
module.exports=commands
