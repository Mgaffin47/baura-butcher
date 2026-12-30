// Retrato na batalha: ilustração ou desenho vetorial (o do combate, diferente do menu)
(()=>{const vetor=getButcherSVG;
getButcherSVG=(rage=false,bar=false)=>settings.battleArt!=='image'?vetor(rage,bar):`<svg viewBox="${innerHeight<800?'170 290 600 560':'30 270 780 911'}" preserveAspectRatio="xMidYMax meet" style="width:100%;height:100%;${rage?'filter:sepia(.4) saturate(2.5) hue-rotate(-40deg)':''}"><image href="${HERO_SRC}" width="832" height="1181"/></svg>`;
const g=document.querySelector('#screen-settings .settings-group');if(!g)return;const d=document.createElement('div');d.className='settings-group';
d.innerHTML='<h3>Butcher na batalha</h3><button class="seg-btn" data-art="image">Ilustração</button> <button class="seg-btn" data-art="vector">Desenho vetorial</button>';g.before(d);
const mark=()=>d.querySelectorAll('button').forEach(b=>b.classList.toggle('active-purple',b.dataset.art===(settings.battleArt||'vector')));
d.onclick=e=>{const k=e.target.dataset.art;if(!k)return;settings.battleArt=k;saveSettings();mark();if(state.combat)renderCombat()};mark()})();
(()=>{const old=renderMenuHero;renderMenuHero=t=>{if(settings.heroArt!=='image')return old(t);const h=document.getElementById('menu-butcher-hero');if(h)h.innerHTML=`<img src="${HERO_SRC}" alt="Baura Butcher" class="menu-hero-png">`};renderMenuHero(settings.theme)})();
