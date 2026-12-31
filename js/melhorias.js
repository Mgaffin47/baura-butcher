(()=>{
const MAX=3;let foto=null;
const vidaInimigos=()=>JSON.stringify((state.combat?.enemies||[]).map(e=>[e.hp,e.block]));
const btn=document.createElement('button');btn.id='btn-desfazer';btn.type='button';
btn.className='stat-pill';btn.hidden=true;document.getElementById('top-list').after(btn);
function atualizar(){const r=MAX-(state.undoUsed||0);btn.innerHTML=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3"><path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/></svg> Voltar ação ${r}/${MAX}`;btn.disabled=!foto||r<=0||foto.combate!==state.combat||tutorialState.active}
const jogar=executeCard;
executeCard=function(card,uid){
 let nova=null;
 if(!tutorialState.active&&!isDamageCard(card.id)&&canPlayCard(card).ok){
  try{nova={dados:structuredClone({combat:state.combat,deck:state.deck,inventory:state.inventory,relics:state.relics,stats:state.stats,hp:state.hp}),inimigos:vidaInimigos()}}catch(e){console.warn('Voltar ação:',e)}
 }
 foto=null;const r=jogar.apply(this,arguments);
 if(nova&&vidaInimigos()===nova.inimigos&&state.hp>0){nova.combate=state.combat;foto=nova}
 atualizar();return r};
btn.onclick=()=>{if(btn.disabled)return;Object.assign(state,foto.dados);state.undoUsed=(state.undoUsed||0)+1;foto=null;renderCombat();atualizar()};
const fim=endPlayerTurn;endPlayerTurn=function(){foto=null;atualizar();return fim.apply(this,arguments)};
const run=initChapter1Run;initChapter1Run=function(){foto=null;const r=run.apply(this,arguments);state.undoUsed=0;atualizar();return r};
const desenhar=renderCombat;renderCombat=function(){const r=desenhar.apply(this,arguments);atualizar();return r};
new MutationObserver(()=>document.querySelectorAll('.choice-btn:not([data-visto])').forEach(b=>{b.dataset.visto=1;const m=b.textContent.match(/\((\d+) Créd/),t=state.credits??0;if(m&&t<+m[1]){b.classList.add('caro');b.dataset.falta=`Faltam ${m[1]-t} créditos`}})).observe(document.body,{childList:true,subtree:true});
atualizar();
})();
(()=>{
const tela=document.getElementById('screen-combat');
const por=(el,p)=>{for(const k in p)el.style.setProperty(k,p[k],'important')};
function posicionar(){
 const ativa=tela.classList.contains('active'),id=x=>document.getElementById(x);
 id('btn-desfazer').hidden=!ativa;if(!ativa)return;
 const fim=id('btn-end-turn'),g=id('guide'),f=id('btn-force'),h=id('player-portrait');
 if(fim&&g){const r=fim.getBoundingClientRect();por(g,{right:Math.max(8,innerWidth-r.right)+'px',bottom:innerHeight-r.top+8+'px'})}
 if(f&&h){if(f.parentNode!==tela)tela.append(f);const r=h.getBoundingClientRect();por(f,{position:'fixed',left:r.left+r.width/2+'px',top:Math.max(tutorialState.active?110:60,r.top-58)+'px',bottom:'auto',transform:'translateX(-50%)'})}
}
addEventListener('resize',posicionar);setInterval(posicionar,250);
})();
