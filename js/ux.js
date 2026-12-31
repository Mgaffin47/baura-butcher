// Clareza: o que vai acontecer, o que fazer agora e um deck pronto em um toque
(()=>{
const el=(tag,cls,parent)=>{const e=document.createElement(tag);e.className=cls;parent.appendChild(e);return e};
const incoming=cb=>{let block=cb.block+cb.barrier,hp=0;cb.enemies.forEach(e=>{const it=e.intent;if(e.hp<=0||!it||it.dmg===undefined||!['attack','ranged','special'].includes(it.type))return;
  for(let h=0;h<(it.hits||1);h++){let d=calcEnemyIntentDamage(e);if(!it.pierceBlock){const b=Math.min(block,d);block-=b;d-=b}hp+=d}});return hp};
const screen=document.getElementById('screen-combat'),guide=document.createElement('div');guide.id='guide';
screen.insertBefore(guide,screen.querySelector('.combat-hud-bar'));
const KIND={physical:'Ataque',aura:'Aura',rage:'Fúria',vital:'Cura',supreme:'Especial'};
const render=renderCombat;
renderCombat=function(){render.apply(this,arguments);const cb=state.combat;if(!cb)return;
  let can=0;cb.hand.forEach(c=>{const card=document.querySelector(`#hand-zone .card[data-card-uid="${c.uid}"]`);if(!card)return;
    const t=CARD_DB[c.id],ok=canPlayCard(c).ok;can+=ok;card.classList.add(ok?'can':'cannot');
    const tag=card.querySelector('.card-type-tag');if(tag)tag.textContent=t.dmg?'Ataque':(t.block||t.barrier)?'Defesa':KIND[t.type]||'Efeito'});
  const dmg=incoming(cb);
  const tip=cb.busy?'Vez dos inimigos…':cb.selectedCardUid?'Agora toque no inimigo':!can?'Sem jogadas: encerre o turno':'Arraste uma carta até o inimigo. Defesa: toque nela';
  guide.innerHTML=`<b class="${dmg?'bad':'good'}">${dmg?`Se encerrar agora: −${dmg} de vida`:'Você está protegido neste turno'}</b><span>${tip}</span>`;
  document.getElementById('btn-end-turn').classList.toggle('pulse',!can&&!cb.busy);
  document.getElementById('btn-force').hidden=!(cb.forceAura||tutorialState.active||cb.hand.some(c=>CARD_DB[c.id].type==='aura'&&getCardEffectiveCost(c)>cb.energy));
  document.getElementById('btn-release-tension').hidden=!(tutorialState.active||cb.tension>=50);
};
// enquanto segura uma carta de ataque, cada inimigo mostra o dano que receberia
const clear=()=>document.querySelectorAll('.preview').forEach(p=>p.remove());
document.getElementById('hand-zone').addEventListener('pointerdown',ev=>{clear();const card=ev.target.closest('.card'),cb=state.combat;if(!card||!cb)return;
  const c=cb.hand.find(c=>String(c.uid)===card.dataset.cardUid);if(!c||!canPlayCard(c).ok)return;const t=CARD_DB[c.id],base=(c.upgraded&&t.upgDmg)||t.dmg;if(!base)return;
  cb.enemies.forEach(e=>{const box=document.querySelector(`.enemy-card[data-enemy-uid="${e.uid}"]`);if(!box||e.hp<=0)return;
    const hit=Math.max(0,calcPlayerAttackDamage(base,t.type,e)*(t.hits||1)-e.block);el('div','preview',box).textContent=hit>=e.hp?'Mata!':'−'+hit})},true);
addEventListener('pointerup',()=>setTimeout(clear,30));addEventListener('pointercancel',clear);
// montagem do baralho: escolher um estilo e jogar
const head=document.querySelector('#screen-deckbuilder .db-main'),easy=document.createElement('div');easy.id='easy';
easy.innerHTML='<b>Escolha como lutar e toque em “Confirmar”</b>'+[['sangue','Sangue','Corta e faz sangrar. O mais fácil'],['aura','Aura','Cria barreira e se protege'],['raiva','Raiva','Troca vida por golpes fortes']].map(([k,n,t])=>`<button data-k="${k}"><strong>${n}</strong><small>${t}</small></button>`).join('')+'<button data-k="more"><strong>Montar eu mesmo</strong><small>Ver e trocar todas as cartas</small></button>';
head.before(easy);const shell=head.closest('.deckbuilder-shell');shell.classList.add('simple');
easy.onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;
  if(k==='more'){shell.classList.toggle('simple');return}
  applyDeckPreset(k);easy.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k))};
const tut=startDeckBuilderTutorial;startDeckBuilderTutorial=function(){shell.classList.remove('simple');return tut.apply(this,arguments)};
})();

// A legenda nunca fica presa ao mudar de ecrã ou abrir janela
(()=>{const s=showScreen;showScreen=function(){hideTooltip();return s.apply(this,arguments)};addEventListener('click',()=>hideTooltip(),true)})();
