// Palco da batalha: herói de pé, mão em leque
(()=>{
const hz=document.getElementById('hand-zone');
const fan=()=>{const cards=[...hz.children],n=cards.length;if(!n)return;
  const w=cards[0].offsetWidth,avail=hz.clientWidth-(innerWidth<701?56:16);
  const gap=n>1?Math.min(-14,(avail-n*w)/(n-1)):0;
  cards.forEach((c,i)=>{const d=i-(n-1)/2;c.style.setProperty('--r',d*4+'deg');c.style.setProperty('--y',d*d*5+'px');c.style.marginLeft=i?gap+'px':'0'})};
const render=renderCombat;
renderCombat=function(){render.apply(this,arguments);if(!state.combat)return;
  if(settings.battleArt!=='vector'&&typeof HERO_SRC!=='undefined'){
    const p=document.getElementById('player-portrait'),ring=document.getElementById('barrier-ring');
    p.innerHTML=`<svg class="hero-stand" viewBox="13 192 587 688" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Butcher"><image href="${HERO_SRC}" width="620" height="880"/></svg>`;p.appendChild(ring)}
  fan()};
addEventListener('resize',()=>state.combat&&fan());
})();
