// Ilustrações dos eventos, escolhas visuais e figura de cada passo do tutorial
(()=>{
const R='#d92638',A='#c084fc',S='#8b93a3',D='#1b1e26',K='#050608',W='#e6e8ec';
const p=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const art=(glow,body)=>`<svg viewBox="0 0 400 160" style="display:block;width:100%;height:auto;max-height:24vh" aria-hidden="true">${p('M0 0H400V160H0Z','#0b0c10')}<circle cx="200" cy="60" r="120" fill="${glow}" opacity=".16"/>${p('M0 132H400V160H0Z',D)}${body}${p('M0 0L90 0L0 70ZM400 160L310 160L400 90Z',K)}</svg>`;
const crate=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${p('M0 0H60V46H0Z','#4a3626',`stroke="${K}" stroke-width="4"`)}${p('M4 4L56 42M56 4L4 42','none',`stroke="${K}" stroke-width="4"`)}</g>`;
const cleaver=(t)=>`<g transform="${t}">${p('M0 0H70L78 10V44H0Z',S,`stroke="${K}" stroke-width="4"`)}${p('M0 34H78V44H0Z',W)}<circle cx="64" cy="12" r="5" fill="${K}"/>${p('M-44 6H0V20H-44Z','#3a2418',`stroke="${K}" stroke-width="4"`)}</g>`;
const SC={
 smuggler:art('#f59e0b',crate(40,86,1)+crate(90,100,.7)+crate(52,56,.65)+p('M250 132L262 70Q262 34 285 32Q310 34 310 70L330 132Z',K,`stroke="${S}" stroke-width="2"`)+p('M270 60Q286 44 302 60L296 76H276Z','#000')+p('M276 62h9v4h-9zM291 62h9v4h-9z','#fbbf24')),
 depot:art('#38bdf8',p('M30 40H180M30 80H180','none',`stroke="${S}" stroke-width="6"`)+crate(45,3,.75)+crate(110,44,.75)+p('M38 20V132M172 20V132','none',`stroke="${S}" stroke-width="5"`)+cleaver('translate(270 70) rotate(18)')+p('M250 132a42 24 0 0 1 84 0Z',S)+p('M322 112l26-14M326 118l30-2M318 106l12-24','none','stroke="#fde047" stroke-width="3"')),
 infirmary:art('#34d399',p('M70 100H240V116H70ZM78 116V132M232 116V132M70 70V100',S,`stroke="${S}" stroke-width="6"`)+p('M90 88H220L232 100H90Z',W)+p('M140 90q20 12 46 2l-8 12h-30z','#8a0010')+p('M290 24V132M290 24H270','none',`stroke="${S}" stroke-width="4"`)+p('M256 26H284V64L270 74L256 64Z',R,'opacity=".85"')+p('M270 74Q268 100 220 94','none',`stroke="${R}" stroke-width="2"`)+p('M335 30h16v16h16v16h-16v16h-16V62h-16V46h16z',R)),
 darkroom:art(R,p('M200 0V26','none',`stroke="${S}" stroke-width="3"`)+p('M180 42L220 42L210 24H190Z',S)+p('M184 42L120 132H280L216 42Z','#fde68a','opacity=".14"')+p('M170 80H230V132H222V104H178V132H170Z','#4a3626')+p('M184 106L180 78Q186 66 200 68Q218 72 214 108Z',K)+'<circle cx="204" cy="62" r="13" fill="#050608"/>'+p('M180 88L218 94M180 96L216 102','none','stroke="#a98b5c" stroke-width="3"')+cleaver('translate(316 96) rotate(-70) scale(.7)')),
 antechamber:art(A,p('M130 12H270V132H130Z',S)+p('M140 22H196V132H140ZM204 22H260V132H204Z',D)+p('M196 22H204V132H196Z','#f0abfc')+p('M196 132L150 160H250L204 132Z',A,'opacity=".45"')+p('M170 70h16v10h-16zM214 70h16v10h-16z',R)),
 victory:art(R,p('M110 132Q140 112 190 124Q250 108 300 132Z','#6d000d')+cleaver('translate(196 70) rotate(58)')+p('M60 132l14-30 8 18 12-24 10 36zM300 132l18-34 6 20 14-16 6 30z',K)),
 secret:art(A,p('M110 80Q200 14 290 80Q200 146 110 80Z',K,`stroke="${A}" stroke-width="5"`)+`<circle cx="200" cy="80" r="30" fill="${A}"/>`+p('M200 52Q212 80 200 108Q188 80 200 52Z',K)),
 nexus:art(A,[70,52,34,16].map((r,i)=>`<circle cx="200" cy="72" r="${r}" fill="none" stroke="${i%2?R:A}" stroke-width="5" stroke-dasharray="${r} ${r/3}"/>`).join('')+p('M186 132L192 96Q200 84 208 96L214 132Z',K))};
getSceneSVG=k=>SC[k]||SC.depot;

const h=f=>Math.ceil(state.maxHp*f),g=t=>['g',t],c=t=>['c',t];
const OPT={'opt-burn':['trash-can',[g('−1 carta do baralho')]],'opt-loot':['coins',[g('+35 créditos')]],'opt-market-go':['shop',[g('+15 créditos'),g('mercado')]],
 'opt-rest':['night-sleep',()=>[g(`+${h(.3)} HP`)]],'opt-sharpen':['anvil-impact',[g('1 carta +')]],'opt-scavenge':['locked-chest',[g('relíquia')]],
 'opt-torture':['fist',[g('chefe −20% HP'),g('+2 força'),c('−6 HP')]],'opt-silent':['silenced',[g('+50 créditos'),g('1 carta')]],
 'opt-inf-heal':['medical-drip',()=>[g(`+${h(.35)} HP`)]],'opt-inf-rem':['trash-can',[g('−1 carta do baralho')]],'opt-inf-blood':['bleeding-wound',[g('relíquia rara'),c('−8 HP máx.')]],
 'opt-ant-heal':['meditation',()=>[g(`+${h(.35)} HP`),g('+15 créditos')]],'opt-ant-upg':['anvil-impact',[g('1 carta +')]],'opt-ant-rem':['trash-can',[g('−1 carta')]]};
const wrap=(fn,scene)=>{const o=window[fn];window[fn]=function(){o.apply(this,arguments);const box=document.querySelector('#event-content .scene-vector-box');if(box&&scene)box.innerHTML=SC[scene];
 document.querySelectorAll('#event-content .choice-btn').forEach(b=>{const d=OPT[b.id];if(!d)return;const t=b.querySelector('strong');t.querySelectorAll('svg').forEach(s=>s.remove());
  b.classList.add('visual');b.insertAdjacentHTML('afterbegin',gi(d[0]));const tags=typeof d[1]==='function'?d[1]():d[1];
  b.querySelector('span').innerHTML=tags.map(([k,x])=>`<em class="${k}">${x}</em>`).join('')})}};
wrap('openSmugglerEvent','smuggler');wrap('openDepotEvent','depot');wrap('openInfirmaryEvent','infirmary');wrap('openInterrogationEvent');wrap('openAntechamberEvent','antechamber');

const box=document.getElementById('tutorial-callout'),txt=document.getElementById('tut-title');
if(box&&txt){const fig=document.createElement('div');fig.className='tut-fig';box.prepend(fig);
 const up=()=>{const s=(txt.textContent+document.getElementById('tut-text').textContent).toLowerCase();
  const k=[[/energia/,'lightning-arc'],[/tensão/,'enrage'],[/barreira|bloque|defes/,'energy-shield'],[/inimigo|intenç/,'broken-skull'],[/carta|baralho/,'card-draw']].find(x=>x[0].test(txt.textContent.toLowerCase()))||[0,/dano|atac/.test(s)?'meat-cleaver':'card-draw'];fig.innerHTML=gi(k[1])};
 new MutationObserver(up).observe(txt,{childList:true,characterData:true,subtree:true});up()}
})();
