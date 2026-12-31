(()=>{
// [linha, coluna, nome, bónus, valor, ícone, requer (índice)]
const NOVOS={
 sangue:[['Couro Curtido','blk',2],['Fome de Caça','ten',3],['Gosto de Ferro','heal',1],['Cicatrizes','blk',3],['Açougue Livre','cred',3],['Última Gota','low',3]],
 aura:[['Véu Fino','bar',1],['Calma Astral','blk',2],['Eco Estelar','bar',2],['Respiração Fria','heal',1],['Pó de Estrela','cred',3],['Órbita Serena','low',2]],
 raiva:[['Sangue Quente','ten',3],['Pele Grossa','blk',2],['Punhos Calejados','blk',2],['Segundo Fôlego','heal',2],['Cobrança','cred',3],['Ferida Aberta','low',2]]};
const TXT={blk:v=>`+${v} de Bloqueio ao iniciar o combate.`,bar:v=>`+${v} de Barreira ao iniciar o combate.`,ten:v=>`+${v} de Tensão ao iniciar o combate.`,heal:v=>`Recupera ${v} HP após cada vitória.`,cred:v=>`+${v} créditos após cada vitória.`,low:v=>`Após vencer com menos de metade da vida, recupera ${v} HP.`};
const ICO={blk:'energy-shield',bar:'energy-shield',ten:'enrage',heal:'medical-drip',cred:'coins',low:'bleeding-wound'};
const BASE={sangue:['bleeding-wound','meat-cleaver','fist','medical-drip','broken-skull'],aura:['energy-shield','meditation','lightning-arc','energy-shield','card-draw'],raiva:['enrage','fist','anvil-impact','lightning-arc','broken-skull']};
// posição na árvore: antigos = coluna central; novos = laterais
const POS_BASE=[[50,7],[50,29],[50,51],[50,73],[50,93]],POS=[[14,29],[86,29],[14,51],[86,51],[14,73],[86,73]],REQ=[0,0,'n0','n1','n2','n3'];
for(const k in NOVOS){const nodes=EVOLUTION_TREES[k].nodes;nodes.forEach((n,i)=>{n.pos=POS_BASE[i];n.ico=BASE[k][i]});
 NOVOS[k].forEach(([name,t,v],i)=>nodes.push({id:`${k}_x${i}`,name,bonus:[t,v],desc:TXT[t](v),cost:[10,10,18,18,30,30][i],requires:typeof REQ[i]==='number'?nodes[0].id:`${k}_x${REQ[i].slice(1)}`,pos:POS[i],ico:ICO[t]}))}
const soma=t=>{const k=state.evolutionRun?.specialization;if(!k)return 0;return EVOLUTION_TREES[k].nodes.filter(n=>n.bonus?.[0]===t&&evolutionPermanent(k,n.id)).reduce((s,n)=>s+n.bonus[1],0)};
const iniciar=startCombatNode;startCombatNode=function(){const antes=state.combat,r=iniciar.apply(this,arguments),c=state.combat;
 if(c&&c!==antes){c.block+=soma('blk');c.barrier=(c.barrier||0)+soma('bar');c.tension=Math.min(100,(c.tension||0)+soma('ten'));renderCombat()}return r};
const vitoria=evolutionAfterCombatVictory;evolutionAfterCombatVictory=function(){vitoria.apply(this,arguments);
 const cura=soma('heal')+(state.hp<state.maxHp/2?soma('low'):0);state.hp=Math.min(state.maxHp,state.hp+cura);state.credits=(state.credits||0)+soma('cred');updateTopBar()};
// MISTO: ramo curto para quem não quer escolher um estilo. Um pouco de cada.
EVOLUTION_TREES.misto={name:'MISTO',title:'Sem caminho fixo',color:'#2dd4bf',desc:'Uma pequena vantagem de cada estilo.',nodes:[
 {id:'misto_base',name:'Sobrevivente',cost:10,bonus:['blk',2],desc:'+2 de Bloqueio ao iniciar o combate.'},
 {id:'misto_sangue',name:'Lâmina Suja',cost:14,requires:'misto_base',desc:'Sangue: +1 de dano contra inimigos com Sangramento.'},
 {id:'misto_aura',name:'Eco da Aura',cost:14,requires:'misto_base',bonus:['bar',2],desc:'Aura: +2 de Barreira ao iniciar o combate.'},
 {id:'misto_raiva',name:'Pavio Curto',cost:14,requires:'misto_base',bonus:['ten',5],desc:'Raiva: +5 de Tensão ao iniciar o combate.'},
 {id:'misto_uniao',name:'Três em Um',cost:26,requires:['misto_sangue','misto_aura','misto_raiva'],bonus:['heal',2],desc:'Recupera 2 HP após cada vitória.'}
]};
EVOLUTION_RUN_UPGRADES.misto=[
 {id:'run_mix_blood',name:'Corte Oportuno',desc:'+1 de dano contra inimigos com Sangramento.'},
 {id:'run_mix_aura',name:'Véu Improvisado',desc:'+3 de Barreira ao iniciar cada combate.'},
 {id:'run_mix_rage',name:'Sangue Fervendo',desc:'+6 de Tensão ao iniciar cada combate.'}
];
const ORDEM=['misto','sangue','aura','raiva'],requisitos=n=>[].concat(n.requires||[]);
const ICONES={"misto":["triple-yin","dripping-blade","energy-arrow","angry-eyes","yin-yang"],"sangue": ["beast-eye", "bleeding-wound", "meat-cleaver", "bleeding-heart", "decapitation", "leather-vest", "wolf-howl", "dripping-knife", "stitched-wound", "meat-hook", "heart-drop"], "aura": ["planet-core", "shield-reflect", "crystal-cluster", "magic-shield", "black-hole-bolas", "eclipse", "meditation", "echo-ripples", "lotus", "sparkles", "orbit"], "raiva": ["enrage", "heart-beats", "fire-silhouette", "breaking-chain", "burning-skull", "fire-dash", "armor-vest", "mailed-fist", "energy-breath", "receive-money", "ragged-wound"]};
for(const k in ICONES)EVOLUTION_TREES[k].nodes.forEach((n,i)=>n.ico=ICONES[k][i]);
const CRISTA={misto:'vortex',sangue:'blood',aura:'aura',raiva:'flame'};
// posição de cada nó (%): tronco no meio, dois ramos nas laterais
const LUGAR=[[50,9],[50,31],[50,52],[50,73],[50,92],[17,28],[83,28],[17,50],[83,50],[17,72],[83,72]];
const RESUMO={blk:v=>`+${v} Bloqueio`,bar:v=>`+${v} Barreira`,ten:v=>`+${v} Tensão`,heal:v=>`+${v} HP por vitória`,cred:v=>`+${v} créditos por vitória`,low:v=>`+${v} HP se ferido`};
const LUGAR_MISTO=[[50,10],[20,37],[50,45],[80,37],[50,70]];
let sel=null;
renderEvolutionScreen=function(){
 const host=document.getElementById('evolution-content');if(!host)return;evolutionEnsureMeta();
 const saldo=Math.max(0,(+metaState.metaPoints||0)-(+metaState.evolutionSpent||0)),usa=metaState.preferredSpecialization;
 if(!sel)sel=[usa,0];
 const tem=(k,n)=>metaState.evolutionUnlocked[k].includes(n.id),pode=(k,n)=>requisitos(n).every(r=>metaState.evolutionUnlocked[k].includes(r));
 const arvores=ORDEM.map(k=>{const t=EVOLUTION_TREES[k],pos=k==='misto'?LUGAR_MISTO:LUGAR,ns=t.nodes,qtd=ns.filter(n=>tem(k,n)).length;
  const linhas=ns.map((n,i)=>requisitos(n).map(r=>{const p=ns.findIndex(x=>x.id===r),[x1,y1]=pos[p],[x2,y2]=pos[i];
   const d=x1===x2?`M${x1} ${y1}V${y2}`:requisitos(n).length>1?`M${x1} ${y1}V${y2}H${x2}`:`M${x1} ${y1}H${x2}V${y2}`;
   return `<path class="${tem(k,n)?'on':tem(k,ns[p])?'prox':''}" d="${d}" vector-effect="non-scaling-stroke"/>`}).join('')).join('');
  return `<section class="arv ${k} ${usa===k?'ativa':''}" style="--c:${t.color}">
   <div class="arv-marca">${gi(CRISTA[k])}</div>
   <header><h2>${t.name}</h2><span>${t.title}</span><i class="arv-barra"><b style="width:${qtd/ns.length*100}%"></b></i></header>
   <div class="arv-mapa"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${linhas}</svg>${ns.map((n,i)=>`<button class="arv-no ${tem(k,n)?'own':pode(k,n)?'can':'shut'} ${i===0||i===4?'grande':''} ${sel[0]===k&&sel[1]===i?'sel':''}" style="left:${pos[i][0]}%;top:${pos[i][1]}%" data-n="${k}:${i}" aria-label="${n.name}" title="${n.name}">${gi(n.ico)}${tem(k,n)?'':`<em>${n.cost}</em>`}</button>`).join('')}</div>
   <button class="arv-usar" data-usar="${k}">${usa===k?'Em uso na próxima invasão':'Usar este caminho'}</button></section>`}).join('');
 const [k,i]=sel,t=EVOLUTION_TREES[k],n=t.nodes[i],own=tem(k,n),ok=pode(k,n)&&saldo>=n.cost;
 const soma={};EVOLUTION_TREES[usa].nodes.forEach(x=>{if(x.bonus&&tem(usa,x))soma[x.bonus[0]]=(soma[x.bonus[0]]||0)+x.bonus[1]});
 const marcos=EVOLUTION_TREES[usa].nodes.filter(x=>!x.bonus&&tem(usa,x)).map(x=>x.name);
 const ativos=[...marcos,...Object.entries(soma).map(([b,v])=>RESUMO[b](v))];
 host.innerHTML=`<div class="arvore">
  <header class="arvore-topo"><button class="btn-top" data-sair>Voltar</button><h1>Evolução do Butcher</h1><b>${gi('crystal-shine')} ${saldo}<small>fragmentos</small></b></header>
  <div class="arvore-colunas">${arvores}</div>
  <aside class="arv-ficha" style="--c:${t.color}">
   <img src="${HERO_SRC}" alt="">
   <div class="arv-ficha-ico">${gi(n.ico)}</div>
   <h3>${n.name}</h3><p>${n.desc}</p>
   <button class="arv-liberar" data-buy ${own||!ok?'disabled':''}>${own?'Adquirida':!pode(k,n)?(requisitos(n).length>1?'Libere os três estilos':'Libere a anterior'):saldo<n.cost?`Faltam ${n.cost-saldo} fragmentos`:`Liberar por ${n.cost}`}</button>
   <div class="arv-ativos">${ativos.length?ativos.map(x=>`<span>${x}</span>`).join(''):'<span>Nenhum bônus ativo</span>'}</div>
  </aside></div>`;
 host.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const[a,x]=b.dataset.n.split(':');sel=[a,+x];renderEvolutionScreen()});
 host.querySelectorAll('[data-usar]').forEach(b=>b.onclick=()=>evolutionSelectTree(b.dataset.usar));
 host.querySelector('[data-buy]').onclick=()=>evolutionUnlock(k,n.id);
 host.querySelector('[data-sair]').onclick=()=>showScreen('screen-menu');
};
})();
