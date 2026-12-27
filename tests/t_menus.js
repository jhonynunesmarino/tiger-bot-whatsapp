const { teste, secao, criarSock, msgDe } = require('./_helpers')
const path = require('path'), fs = require('fs')
module.exports = async (handler, RAIZ) => {
 const limite=require(path.join(RAIZ,'src/lib/limite')),menus=require(path.join(RAIZ,'src/lib/menus')),commands=require(path.join(RAIZ,'src/commands'))
 const cfgPath=path.join(RAIZ,'configurações','configurações.json')
 const cmd=async(t,opts={},sockOpts={})=>{limite._limpar();const s=criarSock([],sockOpts);await handler(s,msgDe(t,opts));return s}
 const txt=s=>s.enviados.map(e=>[e.text,e.caption,e.footer].filter(Boolean).join('\n')).join('\n')
 secao('Menus')
 const faltando=menus.comandosCitados().filter(c=>!commands[c]);teste('todo comando citado nos menus existe',faltando.length===0,faltando.join(','))
 const repetidos=[];for(const [pagina,menu] of Object.entries(menus.MENUS)){const itens=[...(menu.itens||[]),...(menu.grupos||[]).flatMap(([,xs])=>xs)],nomes=itens.map(([c])=>c.trim().toLowerCase()).filter(c=>!c.startsWith('menu ')),dup=nomes.filter((c,i)=>nomes.indexOf(c)!==i);if(dup.length)repetidos.push(pagina+':'+[...new Set(dup)].join(','))}
 teste('nenhuma função repetida na mesma página de menu',repetidos.length===0,repetidos.join('; '))
 {const t=txt(await cmd('#menu'));teste('menu principal apresenta categorias', ['RPG','Dados','Minijogos','Diversão','Rankings','Meu perfil','Ajuda'].every(o=>t.includes(o)),t)}
 for(const [q,re] of [['#menu',/MENU PRINCIPAL/],['#menu 1',/DIVERSÃO/],['#menu 3',/RPG/],['#menu rpg',/RPG/],['#menurpg',/RPG/],['#menu 4',/DADOS/i],['#menu 2',/MINIJOGOS/i],['#jogos',/MINIJOGOS/i],['#menu diversao',/DIVERSÃO/],['#brincadeiras',/DIVERSÃO/],['#menu 5',/RANK/i],['#menurank',/RANK/i],['#menu 6',/PERFIL/i],['#menuperfil',/PERFIL/i],['#menu 10',/AJUDA/i],['#menu 8',/ADMINISTRA/i],['#menu 7',/MÍDIA/i],['#ajuda',/AJUDA/i],['#menudados',/DADOS/i],['#dados',/DADOS/i]]){const s=await cmd(q);teste(q+' abre o menu certo',re.test(txt(s)),txt(s).slice(0,120))}
 for(let n=1;n<=7;n++){const s=await cmd('#'+n);teste('#'+n+' abre submenu',txt(s).length>20)}
 const suporte=await cmd('#menu atendimento');teste('#menu atendimento abre Atendimento',/ATENDIMENTO/.test(txt(suporte)),txt(suporte).slice(0,120))
 const atalho12=await cmd('#12');teste('#12 abre Atendimento',/ATENDIMENTO/.test(txt(atalho12)),txt(atalho12).slice(0,120))
 const atalho13=await cmd('#13');teste('#13 abre Agendamentos',/AGENDA|AGENDAMENTOS/.test(txt(atalho13)),txt(atalho13).slice(0,120))
 const atalho14=await cmd('#14');teste('#14 abre Estoque',/ESTOQUE/.test(txt(atalho14)),txt(atalho14).slice(0,120))
 const atalho15=await cmd('#15');teste('#15 abre CRM',/CRM/.test(txt(atalho15)),txt(atalho15).slice(0,120))
 const atalho16=await cmd('#16');teste('#16 abre Marketing',/MARKETING/.test(txt(atalho16)),txt(atalho16).slice(0,120))
 const atalho17=await cmd('#17');teste('#17 abre Finanças',/FINANÇAS/.test(txt(atalho17)),txt(atalho17).slice(0,120))
 const atalho18=await cmd('#18');teste('#18 abre Logística',/LOGÍSTICA/.test(txt(atalho18)),txt(atalho18).slice(0,120))
 const atalho23=await cmd('#23');teste('#23 abre EDUCAÇÃO',/EDUCAÇÃO/.test(txt(atalho23)),txt(atalho23).slice(0,120))
 const atalho27=await cmd('#27');teste('#27 abre QUALIDADE',/QUALIDADE/.test(txt(atalho27)),txt(atalho27).slice(0,120))
 const atalho31=await cmd('#31');teste('#31 abre SUSTENTABILIDADE',/SUSTENTABILIDADE/.test(txt(atalho31)),txt(atalho31).slice(0,120))
 const atalho30=await cmd('#30');teste('#30 abre IMOBILIÁRIO',/IMOBILIÁRIO/.test(txt(atalho30)),txt(atalho30).slice(0,120))
 const atalho29=await cmd('#29');teste('#29 abre AGRICULTURA',/AGRICULTURA/.test(txt(atalho29)),txt(atalho29).slice(0,120))
 const atalho28=await cmd('#28');teste('#28 abre COMÉRCIO',/COMÉRCIO/.test(txt(atalho28)),txt(atalho28).slice(0,120))
 const atalho26=await cmd('#26');teste('#26 abre EVENTOS',/EVENTOS/.test(txt(atalho26)),txt(atalho26).slice(0,120))
 const atalho25=await cmd('#25');teste('#25 abre JURÍDICO',/JURÍDICO/.test(txt(atalho25)),txt(atalho25).slice(0,120))
 const atalho24=await cmd('#24');teste('#24 abre PRODUÇÃO',/PRODUÇÃO/.test(txt(atalho24)),txt(atalho24).slice(0,120))
 const atalho22=await cmd('#22');teste('#22 abre RECURSOS HUMANOS',/RECURSOS HUMANOS/.test(txt(atalho22)),txt(atalho22).slice(0,120))
 const atalho20=await cmd('#20');teste('#20 abre SUPORTE DE TI',/SUPORTE DE TI/.test(txt(atalho20)),txt(atalho20).slice(0,120))
 const atalho19=await cmd('#19');teste('#19 abre VOTAÇÕES',/VOTAÇÕES/.test(txt(atalho19)),txt(atalho19).slice(0,120))
 teste('#menu 99 orienta',txt(await cmd('#menu 99')).length>10);teste('#menu <script> não quebra',txt(await cmd('#menu <script>')).length>0)
 teste('#comandos lista categorias',/rpg/i.test(txt(await cmd('#comandos'))));teste('#comandos não lista comando oculto',!/#d4\b/.test(txt(await cmd('#comandos'))))
 secao('Menus — botões e fallback')
 let s=await cmd('#menu');teste('menu renderiza texto ou botões',s.enviados.length>0)
 s=await cmd('#menu',{}, {falhaBotoes:true});teste('fallback em texto quando botões falham',/MENU PRINCIPAL/.test(txt(s))&&s.enviados.length>=1,txt(s).slice(0,100))
 s=await cmd('#verdadeoudesafio',{grupo:true},{falhaBotoes:true});teste('verdade ou desafio sem botões continua funcionando',txt(s).length>20)
 s=await cmd('#criar',{}, {falhaBotoes:true});teste('#criar sem botões mostra classes',/Guerreiro/.test(txt(s)))
 const cfg=require(cfgPath);try{cfg.botoes=false;s=await cmd('#menu');teste('config botoes:false usa texto',/MENU PRINCIPAL/.test(txt(s))&&!s.enviados.some(e=>e.buttons||e.interactiveButtons))}finally{cfg.botoes=true}
}
