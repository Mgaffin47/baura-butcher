// Energia em losangos, atalhos de teclado e aviso de perigo
(()=>{
const render=renderCombat;
renderCombat=function(){render.apply(this,arguments);const cb=state.combat;if(!cb)return;
 const txt=document.getElementById('energy-orb-txt'),box=document.getElementById('energy-orb');
 if(txt&&box){const [n,max]=(txt.textContent.match(/\d+/g)||[0,0]).map(Number);let p=box.querySelector('.pips');
  if(!p){p=document.createElement('div');p.className='pips';box.append(p)}
  p.innerHTML=Array.from({length:Math.min(10,Math.max(n,max||0))},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}
 document.querySelectorAll('#hand-zone .card').forEach((c,i)=>{if(i<9&&!c.querySelector('.tecla'))c.insertAdjacentHTML('beforeend',`<b class="tecla">${i+1}</b>`)});
 document.body.classList.toggle('perigo',state.hp/state.maxHp<=.3)};
const show=showScreen;showScreen=function(id){if(id!=='screen-combat')document.body.classList.remove('perigo');return show.apply(this,arguments)};
addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||!document.querySelector('#screen-combat.active')||document.querySelector('#modal-overlay.active,#tooltip-lock'))return;
 const m=document.getElementById('modal-overlay');if(m&&getComputedStyle(m).display!=='none'&&getComputedStyle(m).opacity!=='0'&&getComputedStyle(m).visibility!=='hidden')return;
 if(/^[1-9]$/.test(e.key))document.querySelectorAll('#hand-zone .card')[e.key-1]?.click();
 else if(e.key.toLowerCase()==='e')document.querySelector('#screen-combat .btn-end-turn:not(:disabled)')?.click()});
})();
