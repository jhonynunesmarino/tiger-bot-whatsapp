// Registro leve do Lote 41. A lógica pesada é carregada somente no primeiro uso.
let implementation
const get=()=>implementation||(implementation=require('../../lib/fun/lote41'))
const lazy=name=>async(...args)=>get().find(command=>command.name===name).run(...args)
const commands=[
 {name:'memoriapalavras',categoria:'minijogos',description:'Memorize uma sequência aleatória de símbolos e reproduza na ordem exata.',run:lazy('memoriapalavras')},
 {name:'cofrinhometa',categoria:'rpg',description:'Crie uma meta de fichas e mova saldo entre carteira e poupança recreativa.',run:lazy('cofrinhometa')},
 {name:'historiaemgrupo',categoria:'brincadeiras',groupOnly:true,description:'Escreva uma história em grupo, com contribuições curtas e ordem preservada.',run:lazy('historiaemgrupo')},
 {name:'torneioflash',categoria:'grupo',groupOnly:true,description:'Organize torneio relâmpago com inscrições, confrontos e avanço de vencedores.',run:lazy('torneioflash')},
 {name:'iaaventura',categoria:'utilidades',description:'Cria aventura interativa original e usa IA configurada para conduzir a narrativa.',run:lazy('iaaventura')}
]
Object.defineProperty(commands,'_estado',{get:()=>get()._estado})
module.exports=commands
