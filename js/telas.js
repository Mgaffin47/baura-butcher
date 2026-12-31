// Medidores no mapa, carimbos de fim e notas recolhíveis
(()=>{
const pips=(n,max)=>`<span class="medidor" title="${n}/${max}">${Array.from({length:Math.max(n,max)},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
const map=renderStagesMap;
renderStagesMap=function(){map.apply(this,arguments);const s=document.getElementById('map-resonance-strip');if(!s)return;
 const r=getDeckResonance(state.deck);
 s.innerHTML=`<span title="${r.desc}"><strong>${r.name}</strong></span><span>Baralho${pips(state.deck.length,RECOMMENDED_MAX_DECK)}</span><span>Mochila${pips(state.inventory.length,6)}</span>`};
const stamp=(id,text,win)=>{const h=document.getElementById(id);if(h&&!h.querySelector('.carimbo'))h.insertAdjacentHTML('afterbegin',`<b class="carimbo ${win?'win':''}">${text}</b>`)};
const over=triggerGameOver;
triggerGameOver=function(vic){over.apply(this,arguments);stamp('gameover-content',vic?'Eliminado':'Abatido',vic)};
const be=document.getElementById('boss-end-content');
if(be)new MutationObserver(()=>stamp('boss-end-content','Alvo riscado',true)).observe(be,{childList:true});
addEventListener('click',e=>e.target.closest?.('.et-notes')?.classList.toggle('aberto'));
})();
(()=>{const r=renderDeckBuilder;renderDeckBuilder=function(){r.apply(this,arguments);
 const grids=document.querySelectorAll('#screen-deckbuilder .db-slots-grid'),lists=[dbState.deckIds,dbState.invIds];
 grids.forEach((g,n)=>{const chips=[...g.children];if(!lists[n]?.length)return;chips.forEach((chip,i)=>{const id=lists[n][i];if(!id)return;
  chip.title=CARD_DB[id].name+' (tocar para remover)';chip.className='mini';chip.removeAttribute('style');chip.replaceChildren(renderCardElement(makeCardInstance(id),false))})})}})();
