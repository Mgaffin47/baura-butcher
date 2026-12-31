// Logo desenhado, mapa de Evolução, ícones por palavra-chave
(()=>{
const G={B:'M0 0H44L58 14V38L48 49L60 60V86L46 100H0ZM20 18V40H36V18ZM20 58V82H38V58Z',A:'M14 0H46L60 100H40L38 80H22L20 100H0ZM27 20L24 62H36L33 20Z',U:'M0 0H20V80H40V0H60V86L46 100H14L0 86Z',R:'M0 0H46L60 14V46L48 56L62 100H40L30 62H20V100H0ZM20 18V44H39V18Z',T:'M0 0H60V24L52 20H40V100H20V20H8L0 24Z',C:'M14 0H46L60 14V34H40V19H20V81H40V66H60V86L46 100H14L0 86V14Z',H:'M0 0H20V40H40V0H60V100H40V60H20V100H0Z',E:'M0 0H58V19H20V40H48V59H20V81H58V100H0Z'};
const word=(w,x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s}) skewX(-9)">${[...w].map((l,i)=>`<path transform="translate(${i*66})" d="${G[l]}" fill="${f}" fill-rule="evenodd" stroke="#000" stroke-width="7" paint-order="stroke"/>`).join('')}</g>`;
const logo=id=>`<svg class="logo-arte" viewBox="0 0 500 290" role="img" aria-label="BAURA BUTCHER"><defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="500" height="290"><rect width="500" height="290" fill="#fff"/><path d="M0 188L500 92" stroke="#000" stroke-width="0"/></mask></defs><g mask="url(#${id})">${word('BAURA',34,8,1.35,'#ff2a44')}${word('BUTCHER',34,160,.95,'#c084fc')}<path fill="#ff2a44" d="M62 255h9v20q-4 9-9 0zM250 255h6v11q-3 6-6 0zM391 255h8v27q-4 8-8 0z"/></g></svg>`;
const h=document.getElementById('menu-logo-main');if(h)h.innerHTML=logo('corte-menu');
const t=document.querySelector('.intro-title-mark h1');if(t)t.innerHTML=logo('corte-intro');

const IC={sangue:['drop','bloody-sword','heart-drop','meat-cleaver','hearts','decapitation'],aura:['star-swirl','energy-shield','shield-reflect','crystal-shine','magic-shield','black-hole-bolas'],raiva:['enrage','fire-dash','lightning-arc','fire-silhouette','breaking-chain','punch-blast']};
let pick=0,last='';
renderEvolutionScreen=function(){const host=document.getElementById('evolution-content');if(!host)return;evolutionEnsureMeta();
  const sel=metaState.preferredSpecialization,T=EVOLUTION_TREES[sel],un=metaState.evolutionUnlocked[sel]||[],have=Math.max(0,(+metaState.metaPoints||0)-(+metaState.evolutionSpent||0));
  if(last!==sel){last=sel;pick=Math.min(un.length,T.nodes.length-1)}
  const n=T.nodes[pick],own=un.includes(n.id),req=!n.requires||un.includes(n.requires),can=req&&have>=n.cost;
  host.innerHTML=`<div class="ev" style="--c:${T.color}"><header><h1>Evolução</h1><b class="ev-frag" title="Fragmentos disponíveis">${gi('crystal-shine')}${have}</b></header>
  <nav>${Object.entries(EVOLUTION_TREES).map(([k,v])=>`<button class="ev-crest ${k===sel?'on':''}" style="--c:${v.color}" onclick="evolutionSelectTree('${k}')">${gi(IC[k][0])}<span>${v.name}</span></button>`).join('')}</nav>
  <ol>${T.nodes.map((x,i)=>{const o=un.includes(x.id),r=!x.requires||un.includes(x.requires);return `<li class="${o?'own':r?'open':'shut'}"><button class="${i===pick?'on':''}" data-i="${i}" aria-label="${x.name}">${gi(IC[sel][i+1])}</button><small>${o?gi('check-mark'):r?gi('crystal-shine')+x.cost:gi('padlock')}</small></li>`}).join('')}</ol>
  <section><div><h3>${n.name}</h3><p>${n.effect}</p></div><button class="ev-buy" ${own||!can?'disabled':''} onclick="evolutionUnlock('${sel}','${n.id}')">${own?'Adquirida':!req?'Bloqueada':gi('crystal-shine')+n.cost+' Desbloquear'}</button></section>
  <span id="evolution-selection-note"></span><button class="btn-top" onclick="showScreen('screen-menu')">Voltar</button></div>`;
  host.querySelectorAll('li button').forEach(b=>b.onclick=()=>{pick=+b.dataset.i;renderEvolutionScreen()})};

// compêndio: textos longos recolhidos, abrem ao tocar
document.getElementById('screen-compendium')?.addEventListener('click',e=>e.target.closest('p')?.classList.toggle('aberto'));
})();
