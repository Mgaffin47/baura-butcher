// Animações: só efeitos visuais, não mexe nas regras do jogo
(()=>{
const live=new Map(); // efeitos ativos, reaplicados quando o combate é redesenhado
const find=k=>k==='p'?document.getElementById('player-portrait'):document.querySelector(`.enemy-card[data-enemy-uid="${k}"]`);
function paint(k){const f=live.get(k),el=find(k);if(!f||!el)return;const t=performance.now()-f.t0;
  if(t>f.ms){live.delete(k);el.classList.remove(f.cls);return}
  el.style.setProperty('--d',-t+'ms');el.classList.add(f.cls)}
function fx(k,cls,ms){const el=find(k),old=live.get(k);if(settings.anim==='none')return;if(el&&old){el.classList.remove(old.cls);void el.offsetWidth}
  live.set(k,{cls,ms,t0:performance.now()});paint(k);
  setTimeout(()=>{const f=live.get(k);if(f&&performance.now()-f.t0>=f.ms){live.delete(k);find(k)?.classList.remove(f.cls)}},ms+30)}

window.animEnemyAct=(uid,type)=>fx(uid,['attack','ranged'].includes(type)?(type==='ranged'?'an-shoot':'an-lunge'):type==='flee'?'an-flee':'an-cast',520);

let prev=null,seen=new Set();
const render=renderCombat;
renderCombat=function(){
  render.apply(this,arguments);
  const cb=state.combat;if(!cb)return;
  if(!prev||prev.cb!==cb){prev={cb,hp:state.hp,guard:cb.block+cb.barrier,en:new Map()};seen=new Set();live.clear()}
  cb.enemies.forEach((e,i)=>{const o=prev.en.get(e.uid),el=find(e.uid);if(!el)return;
    el.style.setProperty('--i',i);el.style.setProperty('--idle',-(performance.now()%3200)-i*700+'ms');
    if(!o)fx(e.uid,'an-enter',600+i*90);
    else if(e.hp<=0&&o.hp>0)fx(e.uid,e.fled?'an-flee':'an-die',900);
    else if(e.hp<o.hp)fx(e.uid,'an-hit',450);
    else if(e.hp>o.hp)fx(e.uid,'an-heal',700);
    else if(e.block>o.block)fx(e.uid,'an-guard',600);
    paint(e.uid);prev.en.set(e.uid,{hp:e.hp,block:e.block})});
  const guard=cb.block+cb.barrier;
  if(state.hp<prev.hp)fx('p','an-hurt',500);else if(state.hp>prev.hp)fx('p','an-heal',700);else if(guard>prev.guard)fx('p','an-guard',600);
  prev.hp=state.hp;prev.guard=guard;paint('p');
  let n=0;document.querySelectorAll('#hand-zone .card').forEach(c=>{const id=c.dataset.cardUid;
    if(!seen.has(id)){c.style.setProperty('--d',n++*80+'ms');c.classList.add('an-deal');c.addEventListener('animationend',()=>c.classList.remove('an-deal'),{once:true})}});
  seen=new Set(cb.hand.map(c=>String(c.uid)));
};

// carta jogada voa até o alvo e o Butcher ataca ou conjura
const exec=executeCard;
executeCard=function(card,targetUid){
  const tpl=CARD_DB[card.id],el=document.querySelector(`#hand-zone .card[data-card-uid="${card.uid}"]`);
  if(canPlayCard(card).ok){
    if(el&&(settings.anim||'all')==='all'){const r=el.getBoundingClientRect(),g=el.cloneNode(true),to=(tpl.dmg?find(targetUid)||document.getElementById('enemies-zone'):find('p')).getBoundingClientRect();
      Object.assign(g.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',margin:0,zIndex:9999,pointerEvents:'none'});
      document.body.appendChild(g);
      g.animate([{translate:'0 0',scale:1,opacity:1},{translate:`${to.left+to.width/2-r.left-r.width/2}px ${to.top+to.height/2-r.top-r.height/2}px`,scale:.25,rotate:'18deg',opacity:0}],{duration:380,easing:'cubic-bezier(.5,0,.8,.4)'}).onfinish=()=>g.remove()}
    fx('p',tpl.dmg?'an-strike':'an-cast',480);
  }
  return exec.apply(this,arguments);
};
const rel=releaseTension;
releaseTension=function(){const b=state.combat?.tension;const r=rel.apply(this,arguments);if(state.combat&&state.combat.tension<b)fx('p','an-burst',800);return r};

// entrada das telas (menu, mapa, recompensa etc.)
const show=showScreen;
showScreen=function(id){const r=show.apply(this,arguments),s=document.getElementById(id);
  if(s&&id!=='screen-menu'){s.classList.remove('an-screen');void s.offsetWidth;s.classList.add('an-screen');
    s.querySelectorAll('.blade-btn,.chapter-card,.map-node,.reward-cards-row>*,.choices-grid>*').forEach((e,i)=>e.style.setProperty('--i',i))}
  return r};
})();
