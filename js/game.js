let currentTipIdx=0;
function cycleMenuTip(){
  const b=document.getElementById('menu-tip-text');if(!b)return;b.classList.add('fading');
  setTimeout(()=>{currentTipIdx=(currentTipIdx+1)%MENU_TIPS.length;b.innerHTML=MENU_TIPS[currentTipIdx];b.classList.remove('fading')},450);
}
document.getElementById('menu-tip-text').innerHTML=MENU_TIPS[0];
setInterval(()=>{if(document.getElementById('screen-menu').classList.contains('active'))cycleMenuTip()},7500);

function getSpeedFactor(){return settings.combatSpeed==='fast'?.45:1}
function openSettingsScreen(ret){AudioFX.click();settingsReturnScreen=ret||'screen-menu';syncSettingsUI();showScreen('screen-settings')}
function closeSettingsScreen(){AudioFX.click();showScreen(settingsReturnScreen);if(settingsReturnScreen==='screen-combat'&&state.combat)renderCombat()}
function setCfg(k,v){
  settings[k]=v;
  if(k==='soundEnabled')AudioFX.setEnabled(v);
  if(k==='volume')AudioFX.setMasterVolume(v/100);
  if(k==='musicEnabled')MusicPlayer.setEnabled(v);
  if(k==='musicVolume')MusicPlayer.setVolume(v);
  if(k==='musicCategory')MusicPlayer.setCategory(v);
  if(k==='censuraOn')state.censuraOn=v;
  if(k==='particles')rebuildCosmicParticles();
  if(k==='tutorialSpeed')syncTutorialSpeedButtons();
  if(k!=='volume'&&k!=='musicVolume')AudioFX.click();
  syncSettingsUI();
}
function syncSettingsUI(){
  document.getElementById('cfg-music-on').classList.toggle('active-purple',settings.musicEnabled);
  document.getElementById('cfg-music-off').classList.toggle('active',!settings.musicEnabled);
  document.getElementById('cfg-music-volume').value=settings.musicVolume;
  document.getElementById('cfg-mvol-label').textContent=`${settings.musicVolume}%`;
  ['melancolicas','aura','normais'].forEach(c=>document.getElementById(`cfg-mcat-${c}`).classList.toggle('active-purple',settings.musicCategory===c));
  MusicPlayer.refreshUI();
  document.getElementById('cfg-sound-on').classList.toggle('active',settings.soundEnabled);
  document.getElementById('cfg-sound-off').classList.toggle('active',!settings.soundEnabled);
  document.getElementById('cfg-volume').value=settings.volume;
  document.getElementById('cfg-vol-label').textContent=`${settings.volume}%`;
  ['reduced','normal','intense'].forEach(b=>document.getElementById(`cfg-blood-${b}`).classList.toggle('active',settings.bloodLevel===b));
  document.getElementById('cfg-censura-on').classList.toggle('active',settings.censuraOn);
  document.getElementById('cfg-censura-off').classList.toggle('active',!settings.censuraOn);
  ['slow','normal','fast','manual'].forEach(s=>document.getElementById(`cfg-tut-${s}`).classList.toggle('active-purple',settings.tutorialSpeed===s));
  document.getElementById('cfg-shake-on').classList.toggle('active-purple',settings.screenShake);
  document.getElementById('cfg-shake-off').classList.toggle('active-purple',!settings.screenShake);
  ['off','low','high'].forEach(p=>document.getElementById(`cfg-part-${p}`).classList.toggle('active-purple',settings.particles===p));
  document.getElementById('cfg-spd-normal').classList.toggle('active-purple',settings.combatSpeed==='normal');
  document.getElementById('cfg-spd-fast').classList.toggle('active-purple',settings.combatSpeed==='fast');
  document.getElementById('cfg-tip-on').classList.toggle('active-purple',settings.tooltips);
  document.getElementById('cfg-tip-off').classList.toggle('active-purple',!settings.tooltips);
}

const cosmicCanvas=document.getElementById('cosmic-canvas'),cCtx=cosmicCanvas.getContext('2d'),fxCanvas=document.getElementById('fx-canvas'),fCtx=fxCanvas.getContext('2d');
let cosmicParticles=[],fxSlashes=[],fxBurstParticles=[];
function resizeCanvases(){cosmicCanvas.width=fxCanvas.width=window.innerWidth;cosmicCanvas.height=fxCanvas.height=window.innerHeight}
window.addEventListener('resize',resizeCanvases);resizeCanvases();
function rebuildCosmicParticles(){cosmicParticles=[];const count=settings.particles==='off'?0:(settings.particles==='low'?24:68);for(let i=0;i<count;i++)cosmicParticles.push({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,r:Math.random()*2.8+1,vy:-(Math.random()*.55+.15),vx:(Math.random()-.5)*.35,alpha:Math.random()*.65+.25,hue:Math.random()>.2?'#c77dff':'#ff384c'})}
rebuildCosmicParticles();
function spawnSlashFX(x,y,color='#ff384c',count=1){
  let sc=color,bc=color,ba=14,rs=1;
  if(settings.bloodLevel==='reduced'&&(color==='#ff2a44'||color==='#ff384c'||color==='#ff1e38')){sc='#e2e8f0';bc='#cbd5e1';ba=8}
  else if(settings.bloodLevel==='intense'&&color!=='#c77dff'&&color!=='#fde047'){ba=32;rs=1.45}
  for(let i=0;i<count;i++)fxSlashes.push({x:x+(Math.random()-.5)*40,y:y+(Math.random()-.5)*40,angle:(Math.random()*1.4-.7)-.45,len:170+Math.random()*70,life:1,color:sc});
  for(let i=0;i<ba;i++){const a=Math.random()*Math.PI*2,sp=Math.random()*7+2;fxBurstParticles.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp+(settings.bloodLevel==='intense'?1.2:0),r:(Math.random()*3.5+1.5)*rs,life:1,color:bc})}
}
function flashBloodVignette(){if(settings.bloodLevel==='reduced')return;const v=document.getElementById('blood-vignette');v.classList.add('flash');setTimeout(()=>v.classList.remove('flash'),280)}
function spawnOnomatopoeia(text,x,y,color='#ff384c'){const el=document.createElement('div');el.className='onomatopoeia';el.textContent=text;el.style.color=color;el.style.left=Math.max(40,Math.min(window.innerWidth-250,x-60))+'px';el.style.top=Math.max(60,Math.min(window.innerHeight-120,y-40))+'px';document.body.appendChild(el);setTimeout(()=>el.remove(),780)}
function triggerShake(heavy=false){if(!settings.screenShake)return;const s=document.getElementById('stage');s.classList.remove('shake-light','shake-heavy');void s.offsetWidth;s.classList.add(heavy?'shake-heavy':'shake-light')}
function animLoop(){
  cCtx.clearRect(0,0,cosmicCanvas.width,cosmicCanvas.height);const rb=(state&&state.combat&&state.combat.limitBreakActive)?2.4:1;
  for(const p of cosmicParticles){p.y+=p.vy*rb;p.x+=p.vx;if(p.y<-10){p.y=cosmicCanvas.height+10;p.x=Math.random()*cosmicCanvas.width}if(p.x<0)p.x=cosmicCanvas.width;if(p.x>cosmicCanvas.width)p.x=0;cCtx.save();cCtx.globalAlpha=p.alpha;const col=(rb>1&&Math.random()>.4)?'#ff384c':p.hue;cCtx.fillStyle=col;cCtx.shadowColor=col;cCtx.shadowBlur=12;cCtx.beginPath();cCtx.arc(p.x,p.y,p.r,0,Math.PI*2);cCtx.fill();cCtx.restore()}
  fCtx.clearRect(0,0,fxCanvas.width,fxCanvas.height);
  for(let i=fxSlashes.length-1;i>=0;i--){const s=fxSlashes[i];fCtx.save();fCtx.translate(s.x,s.y);fCtx.rotate(s.angle);fCtx.globalAlpha=s.life;fCtx.strokeStyle=s.color;fCtx.shadowColor=s.color;fCtx.shadowBlur=18;fCtx.lineWidth=7*s.life;fCtx.beginPath();fCtx.moveTo(-s.len/2,0);fCtx.lineTo(s.len/2,0);fCtx.stroke();fCtx.strokeStyle='#fff';fCtx.lineWidth=2.5*s.life;fCtx.beginPath();fCtx.moveTo(-s.len*.42,0);fCtx.lineTo(s.len*.42,0);fCtx.stroke();fCtx.restore();s.life-=.065;if(s.life<=0)fxSlashes.splice(i,1)}
  for(let i=fxBurstParticles.length-1;i>=0;i--){const b=fxBurstParticles[i];fCtx.globalAlpha=b.life;fCtx.fillStyle=b.color;fCtx.beginPath();fCtx.arc(b.x,b.y,b.r*b.life,0,Math.PI*2);fCtx.fill();b.x+=b.vx;b.y+=b.vy;b.vx*=.94;b.vy*=.94;if(settings.bloodLevel==='intense')b.vy+=.14;b.life-=.045;if(b.life<=0)fxBurstParticles.splice(i,1)}
  requestAnimationFrame(animLoop);
}

let currentCompTab='cards';
function openCompendium(){AudioFX.click();if(tutorialState.active)cleanupTutorialOverlay();showScreen('screen-compendium');switchCompTab('cards')}
function switchCompTab(tab){AudioFX.click();currentCompTab=tab;['cards','enemies','log'].forEach(t=>document.getElementById(`tab-btn-${t}`).classList.toggle('active',tab===t));renderCompendiumBody()}
function renderCompendiumBody(){
  const body=document.getElementById('comp-body');
  if(currentCompTab==='cards'){
    body.innerHTML=`<h3 style="margin-top:0;color:#fff;letter-spacing:1px;">Tipos de Cartas &amp; O Que Cada Um Faz</h3><div class="types-explain-grid"><div class="type-explain-card" style="border-color:#cbd5e1;"><strong style="color:#fda4af;">${vi('cleaver',16)} Cutelo (Física)</strong>Dano direto, Bloqueio e Sangramento (ignora escudo). Sofre -25% dano durante Exaustão.</div><div class="type-explain-card" style="border-color:#c77dff;"><strong style="color:#e9d5ff;">${vi('aura',16)} Aura Cósmica</strong>Gera Barreira Invisível (absorve dano e reflete tiros). Gastar toda energia só com Aura gera Exaustão.</div><div class="type-explain-card" style="border-color:#dc2626;"><strong style="color:#fecaca;">${vi('fire',16)} Raiva / Secreta</strong>Sacrifica HP por Energia, Força e Tensão para ativar a Quebra de Limitadores (100%).</div><div class="type-explain-card" style="border-color:#34d399;"><strong style="color:#a7f3d0;">${vi('heart',16)} Vida Especial</strong>Surgem no fim do turno (10% ou 5% de chance) para curar o Butcher.</div><div class="type-explain-card" style="border-color:#fde047;"><strong style="color:#fef08a;">${vi('star',16)} Aura Suprema</strong>Classe ultra-rara (1.5% no fim do turno) com buffs absurdos!</div><div class="type-explain-card" style="border-color:#78716c;"><strong style="color:#d6d3d1;">${vi('chain',16)} Status</strong>Debuffs embaralhados por inimigos até serem exauridos.</div></div>`;
    [{key:'Comum',color:'#94a3b8',desc:'Cartas iniciais e fundamentais.'},{key:'Incomum',color:'#38bdf8',desc:'Táticas avançadas de recompensa.'},{key:'Rara',color:'#f59e0b',desc:'Técnicas poderosas de alto impacto.'},{key:'Vital (10%/turno)',color:'#10b981',desc:'10% de chance no fim do turno (cura + reduz Tensão).'},{key:'Vital Rara (5%/turno)',color:'#34d399',desc:'5% de chance no fim do turno (cura sem reduzir Tensão).'},{key:'Aura Suprema (1.5%)',color:'#fde047',desc:'Classe mítica ultra-rara (1.5% no fim do turno)!'},{key:'Secreta / Limit Break',color:'#ff384c',desc:'Liberada ao atingir 100% de Tensão.'},{key:'Status (Debuff)',color:'#78716c',desc:'Debuffs dos inimigos.'}].forEach(r=>{
      const list=Object.values(CARD_DB).filter(c=>c.rarity===r.key);if(!list.length)return;
      const sec=document.createElement('div');sec.className='rarity-section';
      sec.innerHTML=`<div class="rarity-heading" style="color:${r.color};"><span>${r.key}</span><span class="rarity-pill" style="border-color:${r.color};font-size:.7rem;">${list.length} carta(s)</span><span style="font-size:.76rem;color:#94a3b8;font-weight:500;">— ${r.desc}</span></div>`;
      const grid=document.createElement('div');grid.className='comp-cards-grid';list.forEach(t=>grid.appendChild(renderCardElement(makeCardInstance(t.id),false)));sec.appendChild(grid);body.appendChild(sec);
    });
  }else if(currentCompTab==='enemies'){
    body.innerHTML=`<div class="enemies-comp-grid">${ENEMIES_COMPENDIUM.map(e=>`<div class="enemy-comp-box"><div class="e-pic">${getEnemySVG(e.kind)}</div><div><h4>${e.name}</h4><span style="font-size:.72rem;font-weight:800;color:#fda4af;">${e.tier}</span><p>${e.desc}</p></div></div>`).join('')}</div>`;
  }else{
    body.innerHTML=`<div class="changelog-entry"><h4>v1.8 — Interface 100% Vetorial &amp; Estrutura Modular</h4><ul><li>Projeto separado em arquivos organizados (<code>css/</code>, <code>js/art.js</code>, <code>js/data.js</code>, <code>js/audio.js</code>, <code>js/game.js</code>).</li><li>Todo o jogo (cartas com moldura SVG exclusiva, ícones, intents, barras, orbe de energia, mapa, eventos e painéis) redesenhado em arte vetorial SVG sem emojis internos.</li></ul></div><div class="changelog-entry"><h4>v1.7 — Sistema de Trilha Sonora por Pastas</h4><ul><li>Seleção de estilo musical nas Configurações: <strong>Melancólicas</strong> (P1-P3), <strong>Aura</strong> (A1-A5) e <strong>Normais</strong> (N1-N3).</li><li>Reprodução contínua em loop aleatório sem repetir a mesma faixa em sequência.</li></ul></div><div class="changelog-entry"><h4>v1.6 — Polimento de Áudio &amp; Menu Limpo</h4><ul><li>Dicas flutuantes no menu e hover sonoro com compressor.</li></ul></div>`;
  }
}

let state={hp:60,maxHp:60,deck:[],relics:[],baseAlert:false,finnWeakened:false,credits:0,censuraOn:false,currentStep:0,completedNodes:[],runInitialized:false,stats:{cardsPlayed:0,totalDamage:0,enemiesKilled:0,limitBreaks:0,forcedAuraCount:0},combat:null};
let uidCounter=1;
function makeCardInstance(id,upgraded=false){return{uid:uidCounter++,id,upgraded}}
function buildStarterDeck(){return[makeCardInstance('corte_cutelo'),makeCardInstance('corte_cutelo'),makeCardInstance('corte_cutelo'),makeCardInstance('investida_brutal'),makeCardInstance('investida_brutal'),makeCardInstance('atadura_apertada'),makeCardInstance('atadura_apertada'),makeCardInstance('despertar_aura'),makeCardInstance('raiva_contida'),makeCardInstance('olhar_assassino')]}

const INGAME_SCREENS=['screen-chapters','screen-stages','screen-combat','screen-reward','screen-event','screen-boss-end'];
function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));document.getElementById(id).classList.add('active');
  const topbar=document.getElementById('topbar'),hudGroup=document.getElementById('ingame-hud-group');
  if(id==='screen-menu'){topbar.classList.add('hidden');hudGroup.classList.remove('visible')}
  else{topbar.classList.remove('hidden');const showInGame=INGAME_SCREENS.includes(id);hudGroup.classList.toggle('visible',showInGame);if(showInGame){if(!state.runInitialized&&!tutorialState.active)initChapter1Run();updateTopBar()}}
}
function handleTopBack(){
  AudioFX.click();if(tutorialState.active){exitTutorial();return}
  const active=document.querySelector('.screen.active'),id=active?active.id:'screen-menu';
  if(id==='screen-settings'){closeSettingsScreen();return}
  if(id==='screen-compendium'||id==='screen-chapters'||id==='screen-gameover'){showScreen('screen-menu');return}
  if(id==='screen-stages'){showScreen('screen-chapters');return}
  if(id==='screen-combat'||id==='screen-reward'||id==='screen-event'||id==='screen-boss-end'){state.combat=null;renderStagesMap();showScreen('screen-stages');return}
  showScreen('screen-menu');
}
function updateTopBar(){
  document.getElementById('top-hp-val').textContent=`${state.hp}/${state.maxHp}`;document.getElementById('top-deck-val').textContent=`Deck: ${state.deck.length}`;
  document.getElementById('top-alert').style.display=state.baseAlert?'flex':'none';
  const rBar=document.getElementById('top-relics');rBar.innerHTML='';
  if(INGAME_SCREENS.includes(document.querySelector('.screen.active')?.id)){
    state.relics.forEach(rId=>{const r=RELIC_DB[rId],d=document.createElement('div');d.className='relic-badge';d.innerHTML=vi(r.icon,18);d.addEventListener('mouseenter',e=>showTooltip(e,`<div style="display:flex;align-items:center;gap:6px;">${vi(r.icon,16)}<strong>${r.name}</strong></div>${r.desc}`));d.addEventListener('mouseleave',hideTooltip);rBar.appendChild(d)});
  }
}
document.getElementById('top-deck').addEventListener('click',()=>{if(!tutorialState.active&&state.deck.length>0)openDeckModal('Seu Baralho Completo',state.deck)});

function openChapterSelect(){AudioFX.click();if(tutorialState.active)cleanupTutorialOverlay();if(!state.runInitialized||state.currentStep>=5||state.hp<=0)initChapter1Run();showScreen('screen-chapters')}
function selectChapter1(){AudioFX.click();if(!state.runInitialized||state.currentStep>=5||state.hp<=0)initChapter1Run();renderStagesMap();showScreen('screen-stages')}
function resetRunInChapter(){AudioFX.click();initChapter1Run();renderStagesMap()}
function initChapter1Run(){state.hp=60;state.maxHp=60;state.deck=buildStarterDeck();state.relics=[];state.baseAlert=false;state.finnWeakened=false;state.credits=0;state.censuraOn=settings.censuraOn;state.currentStep=0;state.completedNodes=[];state.runInitialized=true;state.stats={cardsPlayed:0,totalDamage:0,enemiesKilled:0,limitBreaks:0,forcedAuraCount:0};state.combat=null;updateTopBar()}

function renderStagesMap(){
  const board=document.getElementById('map-board'),svg=document.getElementById('map-svg-lines');board.querySelectorAll('.map-col').forEach(c=>c.remove());
  MAP_COLS.forEach(colNodes=>{
    const colEl=document.createElement('div');colEl.className='map-col';
    colNodes.forEach(n=>{
      const nodeEl=document.createElement('div');nodeEl.className='map-node';nodeEl.dataset.nodeId=n.id;
      const isDone=state.completedNodes.includes(n.id),isAvail=(n.step===state.currentStep)&&!isDone;
      if(isDone)nodeEl.classList.add('completed');else if(isAvail)nodeEl.classList.add('available');else nodeEl.classList.add('locked');
      nodeEl.innerHTML=`<div class="node-icon">${VICON[n.icon]}</div><div class="node-name">${n.name}</div><div class="node-type">${n.type}</div><div class="node-enemies">${n.enemiesTxt}</div>`;
      if(isAvail)nodeEl.addEventListener('click',()=>enterMapNode(n.id));
      colEl.appendChild(nodeEl);
    });
    board.appendChild(colEl);
  });
  requestAnimationFrame(()=>{
    const rect=board.getBoundingClientRect();svg.innerHTML='';
    [['1','2'],['2','3A'],['2','3B'],['3A','4'],['3B','4'],['4','5']].forEach(([aId,bId])=>{
      const elA=board.querySelector(`[data-node-id="${aId}"]`),elB=board.querySelector(`[data-node-id="${bId}"]`);if(!elA||!elB)return;
      const rA=elA.getBoundingClientRect(),rB=elB.getBoundingClientRect(),line=document.createElementNS('http://www.w3.org/2000/svg','line');
      line.setAttribute('x1',rA.left+rA.width/2-rect.left);line.setAttribute('y1',rA.top+rA.height/2-rect.top);line.setAttribute('x2',rB.left+rB.width/2-rect.left);line.setAttribute('y2',rB.top+rB.height/2-rect.top);
      const act=state.completedNodes.includes(aId);line.setAttribute('stroke',act?'#ef4444':'#3a4252');line.setAttribute('stroke-width',act?'3.5':'2');if(!act)line.setAttribute('stroke-dasharray','7 4');svg.appendChild(line);
    });
  });
  const subs=['Estágio 1/5: Quebre a linha de frente — Escudeiro Tático e Assassino da Névoa.','Estágio 2/5: Cuidado com o Franco-Atirador Laser e impeça o Guarda Covarde de fugir!','Estágio 3/5: Escolha sua rota tática — Depósito ou Interrogatório.','Estágio 4/5: Enfrente o colosso TLL-JITT e o Incendiário Químico!','Estágio 5/5: Acerto de contas final com FINN.'];
  document.getElementById('map-subtitle').textContent=subs[state.currentStep]||'';
}
function enterMapNode(nodeId){AudioFX.click();if(nodeId==='3A')openDepotEvent();else if(nodeId==='3B')openInterrogationEvent();else startCombatNode(nodeId)}

let enemyUid=1;
function createEnemy(kind,customHp=null){
  const uid=enemyUid++;
  if(kind==='patrol')return{uid,kind,name:'Guarda de Patrulha',hp:customHp||22,maxHp:customHp||22,block:0,bleed:0,weak:0,vuln:0,str:0,turnCount:0,intent:{type:'attack',dmg:6,label:`${vi('sword',13)} Cassetete 6`,ranged:false}};
  if(kind==='shooter')return{uid,kind,name:'Guarda Atirador',hp:customHp||20,maxHp:customHp||20,block:0,bleed:0,weak:0,vuln:0,str:0,turnCount:0,intent:{type:'ranged',dmg:7,label:`${vi('gun',13)} Disparo 7`,ranged:true}};
  if(kind==='coward')return{uid,kind,name:'Guarda Covarde',hp:customHp||16,maxHp:customHp||16,block:0,bleed:0,weak:0,vuln:0,str:0,fleeIn:2,turnCount:0,intent:{type:'flee',label:`${vi('flee',13)} Foge em 2 turnos!`}};
  if(kind==='shielder')return{uid,kind,name:'Escudeiro Tático',hp:customHp||26,maxHp:customHp||26,block:0,bleed:0,weak:0,vuln:0,str:0,turnCount:0,intent:{type:'special',sub:'team_shield',blockAll:7,label:`${vi('shield',13)} Falange (+7 Bloq. TODOS)`}};
  if(kind==='assassin')return{uid,kind,name:'Assassino da Névoa',hp:customHp||20,maxHp:customHp||20,block:0,bleed:0,weak:0,vuln:0,str:0,turnCount:0,intent:{type:'special',sub:'weak_strike',dmg:6,weakPlayer:1,label:`${vi('cleaver',13)} Lâmina Oculta (6 + Fraq.)`,ranged:false}};
  if(kind==='sniper')return{uid,kind,name:'Franco-Atirador Laser',hp:customHp||21,maxHp:customHp||21,block:0,bleed:0,weak:0,vuln:0,str:0,turnCount:0,intent:{type:'special',sub:'laser_aim',vulnPlayer:1,gainStr:3,label:`${vi('crosshair',13)} Mira Laser (+Vuln, +3 Força)`}};
  if(kind==='pyro')return{uid,kind,name:'Incendiário Químico',hp:customHp||24,maxHp:customHp||24,block:0,bleed:0,weak:0,vuln:0,str:0,turnCount:0,intent:{type:'special',sub:'chem_fire',dmg:7,tensionPlayer:15,vulnPlayer:1,label:`${vi('fire',13)} Coquetel (7 + Vuln +15% Tens.)`,ranged:true}};
  if(kind==='giant')return{uid,kind,name:'TLL-JITT (Elite)',hp:customHp||64,maxHp:customHp||64,block:0,bleed:0,weak:0,vuln:0,str:0,turnCount:0,intent:{type:'attack',dmg:14,label:`${vi('hammer',13)} Golpe Esmagador 14`,ranged:false}};
  const fHp=state.finnWeakened?78:96,fBlk=state.finnWeakened?0:18;
  return{uid,kind:'finn',name:'FINN (Alvo da Lista)',hp:fHp,maxHp:fHp,block:fBlk,bleed:0,weak:0,vuln:0,str:0,turnCount:0,isBoss:true,intent:{type:'special',sub:'taunt',label:`${vi('taunt',13)} Provocar (+25% Tensão)`}};
}
function rollNextIntent(e,allies){
  e.turnCount++;
  if(e.kind==='patrol')e.intent=(e.turnCount%3===2)?{type:'defend',block:6,label:`${vi('shield',13)} Guarda +6`}:{type:'attack',dmg:6+(e.turnCount%2),label:`${vi('sword',13)} Cassetete ${6+(e.turnCount%2)}`,ranged:false};
  else if(e.kind==='shooter')e.intent=(e.turnCount%3===0)?{type:'defend',block:5,label:`${vi('shield',13)} Recarregar (+5 Bloq.)`}:{type:'ranged',dmg:8,label:`${vi('gun',13)} Disparo 8`,ranged:true};
  else if(e.kind==='coward')e.intent=(e.fleeIn<=1)?{type:'flee',label:`${vi('flee',13)} FUGINDO AGORA!`}:{type:'flee',label:`${vi('flee',13)} Foge em ${e.fleeIn} turno(s)!`};
  else if(e.kind==='shielder')e.intent=(e.turnCount%2===1)?{type:'attack',dmg:8,label:`${vi('shield',13)} Investida 8`,ranged:false}:{type:'special',sub:'team_shield',blockAll:7,label:`${vi('shield',13)} Falange (+7 Bloq. TODOS)`};
  else if(e.kind==='assassin')e.intent=(e.turnCount%2===1)?{type:'defend',block:9,gainStr:2,label:`${vi('aura',13)} Névoa (+9 Bloq, +2 Força)`}:{type:'special',sub:'weak_strike',dmg:7,weakPlayer:1,label:`${vi('cleaver',13)} Lâmina Oculta (7 + Fraq.)`,ranged:false};
  else if(e.kind==='sniper')e.intent=(e.turnCount%2===1)?{type:'ranged',dmg:11,pierceBlock:true,label:`${vi('crosshair',13)} Tiro Perfurante 11 (Ignora Bloq)`,ranged:true}:{type:'special',sub:'laser_aim',vulnPlayer:1,gainStr:3,label:`${vi('crosshair',13)} Mira Laser (+Vuln, +3 Força)`};
  else if(e.kind==='pyro')e.intent=(e.turnCount%2===1)?{type:'special',sub:'chem_bomb',dmg:8,addBrokenWrist:true,label:`${vi('flask',13)} Gás (8 + Pulso Quebrado)`,ranged:true}:{type:'special',sub:'chem_fire',dmg:7,tensionPlayer:15,vulnPlayer:1,label:`${vi('fire',13)} Coquetel (7 + Vuln +15% Tens.)`,ranged:true};
  else if(e.kind==='giant'){const c=e.turnCount%3;if(c===1)e.intent={type:'special',sub:'grab',dmg:7,label:`${vi('chain',13)} Agarrão (7 + Pulso Quebrado)`,ranged:false};else if(c===2)e.intent={type:'defend',block:10,gainStr:2,label:`${vi('shield',13)} Blindagem (+10 Bloq, +2 Força)`};else e.intent={type:'attack',dmg:14,label:`${vi('hammer',13)} Golpe Esmagador 14`,ranged:false}}
  else if(e.kind==='finn'){const al=allies.filter(a=>a.hp>0).length,c=e.turnCount%4;if(c===1&&al<2)e.intent={type:'special',sub:'summon',label:`${vi('megaphone',13)} Chamar Reforço`};else if(c===2)e.intent={type:'ranged',dmg:11,label:`${vi('gun',13)} Tiro Frio 11`,ranged:true};else if(c===3)e.intent={type:'special',sub:'taunt',block:10,label:`${vi('taunt',13)} Provocação (+25% Tens., +10 Bloq)`};else e.intent={type:'attack',dmg:13,label:`${vi('cleaver',13)} Corte Cruel 13`,ranged:false}}
}

function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function hasRelic(id){return state.relics.includes(id)}

function startCombatNode(nodeId){
  let enemies=[];
  if(nodeId==='1')enemies=[createEnemy('shielder'),createEnemy('assassin')];
  else if(nodeId==='2')enemies=[createEnemy('sniper'),createEnemy('shooter'),createEnemy('coward')];
  else if(nodeId==='4'){enemies=[createEnemy('giant'),createEnemy('pyro')];if(state.baseAlert)enemies.push(createEnemy('patrol'))}
  else if(nodeId==='5'){enemies=[createEnemy('finn')];if(state.baseAlert)enemies.push(createEnemy('shooter'))}
  document.getElementById('combat-arena').classList.remove('tutorial-mode');
  const startTension=hasRelic('relogio_quebrado')?20:0;
  state.combat={nodeId,enemies,drawPile:shuffle(state.deck.map(c=>({...c}))),hand:[],discardPile:[],exhaustPile:[],energy:3,maxEnergy:3,tension:startTension,block:0,barrier:0,reflectPower:0,strength:state.finnWeakened&&nodeId==='5'?3:0,weak:0,vuln:0,thornsBleed:0,forceAura:false,exhaustedThisTurn:false,exhaustionNextTurn:false,auraEnergySpent:0,nonAuraEnergySpent:0,nebulousRisk:false,firstAuraUsed:false,limitBreakActive:false,selectedCardUid:null,busy:false,finnTriggered:false};
  showScreen('screen-combat');drawCards(5);renderCombat();
  if(startTension>0)spawnOnomatopoeia('RELÓGIO +20%!',220,260,'#c77dff');
}
function drawCards(count){const cb=state.combat;if(!cb)return;for(let i=0;i<count;i++){if(cb.hand.length>=9)break;if(cb.drawPile.length===0){if(cb.discardPile.length===0)break;cb.drawPile=shuffle(cb.discardPile);cb.discardPile=[]}cb.hand.push(cb.drawPile.pop());AudioFX.draw()}}
function getCardEffectiveCost(cardInst){const cb=state.combat,tpl=CARD_DB[cardInst.id];let cost=tpl.cost;if((tpl.type==='aura'||tpl.type==='supreme')&&hasRelic('fragmento_estelar')&&!cb.firstAuraUsed)cost=Math.max(0,cost-1);if(cb.limitBreakActive)cost=Math.max(0,cost-1);return cost}
function canPlayCard(cardInst){const cb=state.combat;if(!cb||cb.busy)return{ok:false,hpCost:0};const cost=getCardEffectiveCost(cardInst);if(cb.energy>=cost)return{ok:true,hpCost:0};if(cb.forceAura)return{ok:true,hpCost:(cost-cb.energy)*6};return{ok:false,hpCost:0}}
function addTension(amt){const cb=state.combat;if(!cb||amt<=0)return;cb.tension=Math.min(100,cb.tension+amt);if(cb.tension>=100&&!cb.limitBreakActive)activateLimitBreak()}
function activateLimitBreak(){const cb=state.combat;cb.limitBreakActive=true;cb.exhaustedThisTurn=false;cb.exhaustionNextTurn=false;cb.nebulousRisk=false;cb.maxEnergy=3;if(!tutorialState.active)state.stats.limitBreaks++;AudioFX.limitBreak();triggerShake(true);const pz=document.getElementById('player-portrait').getBoundingClientRect();spawnSlashFX(pz.left+pz.width/2,pz.top+pz.height/2,'#ff1e38',3);spawnOnomatopoeia('QUEBRA DE LIMITADORES!!',pz.left+20,pz.top-10,'#ff1e38');cb.hand.push(makeCardInstance('cuther_meater'))}
function toggleForceAura(){const cb=state.combat;if(!cb||cb.busy||tutorialState.active)return;AudioFX.click();cb.forceAura=!cb.forceAura;renderCombat()}
function onCardClick(uid){if(tutorialState.active)return;const cb=state.combat;if(!cb||cb.busy)return;const card=cb.hand.find(c=>c.uid===uid);if(!card)return;const check=canPlayCard(card);if(!check.ok){AudioFX.debuff();spawnOnomatopoeia('SEM ENERGIA!',window.innerWidth/2,window.innerHeight-230,'#94a3b8');return}const tpl=CARD_DB[card.id],alive=cb.enemies.filter(e=>e.hp>0);if(tpl.target==='single'){if(alive.length===1)executeCard(card,alive[0].uid);else if(cb.selectedCardUid===uid)cancelTargeting();else{AudioFX.cardSelect();cb.selectedCardUid=uid;renderCombat()}}else executeCard(card,null)}
function cancelTargeting(){if(state.combat){AudioFX.click();state.combat.selectedCardUid=null;renderCombat()}}
function onEnemyClick(eUid){if(tutorialState.active)return;const cb=state.combat;if(!cb||cb.busy||!cb.selectedCardUid)return;const c=cb.hand.find(x=>x.uid===cb.selectedCardUid),e=cb.enemies.find(x=>x.uid===eUid&&x.hp>0);if(c&&e)executeCard(c,eUid)}
function evaluateExhaustionRisk(){const cb=state.combat;if(!cb||cb.limitBreakActive){if(cb)cb.exhaustionNextTurn=false;return}cb.exhaustionNextTurn=(cb.auraEnergySpent>0&&cb.nonAuraEnergySpent===0&&cb.energy===0)||(cb.nebulousRisk&&cb.energy===0)}
function applyPlayerSelfHpLoss(amt,fromForce=true){state.hp=Math.max(0,state.hp-amt);flashBloodVignette();if(fromForce&&hasRelic('ataduras_ensanguentadas')&&state.combat)state.combat.strength+=3;if(state.hp<=0&&!tutorialState.active){updateTopBar();renderCombat();setTimeout(()=>triggerGameOver(false,'Você forçou seu corpo além do limite e foi consumido pela própria Aura.'),350);return true}return false}
function calcPlayerAttackDamage(baseDmg,cardType,targetEnemy,ignoreMod=false){const cb=state.combat;let dmg=baseDmg+cb.strength;if(cardType==='physical'){dmg-=cb.hand.filter(c=>c.id==='pulso_quebrado').length*2;if(cb.exhaustedThisTurn)dmg=Math.floor(dmg*.75)}if(!ignoreMod&&cb.weak>0)dmg=Math.floor(dmg*.75);dmg=Math.max(0,dmg);if(!ignoreMod&&targetEnemy&&targetEnemy.vuln>0)dmg=Math.floor(dmg*1.5);return dmg}
function dealDamageToEnemy(enemy,rawDmg,ignoreShield=false){
  if(enemy.hp<=0)return{killed:false,actual:0};let rem=rawDmg;if(!ignoreShield&&enemy.block>0){const abs=Math.min(enemy.block,rem);enemy.block-=abs;rem-=abs}
  if(enemy.isBoss){const th=Math.max(1,Math.floor(enemy.maxHp*.15));if(enemy.hp-rem<=th){const d=Math.max(0,enemy.hp-Math.max(1,Math.min(th,enemy.hp-rem)));enemy.hp=Math.max(1,enemy.hp-rem);state.stats.totalDamage+=d;state.combat.finnTriggered=true;return{killed:false,actual:d,bossMercy:true}}}
  const act=Math.min(enemy.hp,rem);enemy.hp-=act;if(!tutorialState.active)state.stats.totalDamage+=act;
  const el=document.querySelector(`[data-enemy-uid="${enemy.uid}"]`);if(el){el.classList.remove('hit-flash');void el.offsetWidth;el.classList.add('hit-flash')}
  if(enemy.hp<=0){if(!tutorialState.active)state.stats.enemiesKilled++;if(hasRelic('lista_vermelha')){state.hp=Math.min(state.maxHp,state.hp+3);AudioFX.heal()}return{killed:true,actual:act}}
  return{killed:false,actual:act};
}
function getEnemyCenter(eUid){const el=document.querySelector(`[data-enemy-uid="${eUid}"]`);if(!el)return{x:window.innerWidth*.65,y:window.innerHeight*.4};const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}}

function executeCard(card,targetUid){
  const cb=state.combat,tpl=CARD_DB[card.id],check=canPlayCard(card);if(!check.ok)return;
  const cost=getCardEffectiveCost(card);cb.selectedCardUid=null;if(!tutorialState.active)state.stats.cardsPlayed++;
  if(cb.energy>=cost){cb.energy-=cost;if(tpl.type==='aura')cb.auraEnergySpent+=cost;else cb.nonAuraEnergySpent+=cost}
  else{const miss=cost-cb.energy,paid=cb.energy;cb.energy=0;if(tpl.type==='aura')cb.auraEnergySpent+=paid;else cb.nonAuraEnergySpent+=paid;if(!tutorialState.active)state.stats.forcedAuraCount++;const pz=document.getElementById('player-portrait').getBoundingClientRect();AudioFX.heavyHit();spawnOnomatopoeia(`FORÇAR -${miss*6} HP!`,pz.left+10,pz.top+30,'#ff384c');if(applyPlayerSelfHpLoss(miss*6,true))return}
  if(tpl.type==='aura')cb.firstAuraUsed=true;if(tpl.causesExhaustRisk)cb.nebulousRisk=true;
  const idx=cb.hand.findIndex(c=>c.uid===card.uid);if(idx!==-1)cb.hand.splice(idx,1);
  const upg=card.upgraded;
  if(tpl.hpLoss&&applyPlayerSelfHpLoss(upg&&tpl.upgHpLoss!==undefined?tpl.upgHpLoss:tpl.hpLoss,true))return;
  if(tpl.healSelf){state.hp=Math.min(state.maxHp,state.hp+tpl.healSelf);AudioFX.heal();const pz=document.getElementById('player-portrait').getBoundingClientRect();spawnOnomatopoeia(`+${tpl.healSelf} HP!`,pz.left+20,pz.top+20,'#34d399')}
  if(tpl.reduceTension)cb.tension=Math.max(0,cb.tension-tpl.reduceTension);
  if(tpl.cureExhaust){cb.exhaustedThisTurn=false;cb.exhaustionNextTurn=false;cb.nebulousRisk=false}
  if(tpl.gainEnergy)cb.energy+=tpl.gainEnergy;
  if(tpl.gainStr)cb.strength+=(upg&&tpl.upgStr?tpl.upgStr:tpl.gainStr);
  if(tpl.block){cb.block+=(upg&&tpl.upgBlock?tpl.upgBlock:tpl.block);AudioFX.shield()}
  if(tpl.thornsBleed)cb.thornsBleed+=(upg&&tpl.upgThornsBleed?tpl.upgThornsBleed:tpl.thornsBleed);
  if(tpl.removeBrokenWrist){const bi=cb.hand.findIndex(c=>c.id==='pulso_quebrado');if(bi!==-1)cb.exhaustPile.push(cb.hand.splice(bi,1)[0])}
  if(tpl.barrier){cb.barrier+=(upg&&tpl.upgBarrier?tpl.upgBarrier:tpl.barrier);cb.reflectPower=Math.max(cb.reflectPower,upg&&tpl.upgReflect?tpl.upgReflect:(tpl.reflect||3));AudioFX.aura();const pz=document.getElementById('player-portrait').getBoundingClientRect();spawnOnomatopoeia(tpl.type==='supreme'?'AURA SUPREMA!!':'VROOOMMM!',pz.left+10,pz.top+10,tpl.type==='supreme'?'#fde047':'#c77dff')}
  if(tpl.doubleBarrier){const mb=upg&&tpl.upgMinBarrier?tpl.upgMinBarrier:tpl.minBarrier;if(cb.barrier>0)cb.barrier*=2;else{cb.barrier=mb;cb.reflectPower=Math.max(cb.reflectPower,3)}AudioFX.aura();const pz=document.getElementById('player-portrait').getBoundingClientRect();spawnOnomatopoeia('ESPELHO CÓSMICO!',pz.left+10,pz.top+20,'#c77dff')}
  if(tpl.vulnAll){cb.enemies.filter(e=>e.hp>0).forEach(e=>e.vuln+=(upg&&tpl.upgVulnAll?tpl.upgVulnAll:tpl.vulnAll));AudioFX.debuff()}
  if(tpl.weakAll){cb.enemies.filter(e=>e.hp>0).forEach(e=>e.weak+=(upg&&tpl.upgWeakAll?tpl.upgWeakAll:tpl.weakAll));AudioFX.debuff()}
  if(tpl.drawIfBarrier&&cb.barrier>0)drawCards(tpl.drawIfBarrier);
  if(tpl.dmg!==undefined||tpl.tensionDmgRatio||tpl.barrierDmgBonus){
    const targets=tpl.target==='all'?cb.enemies.filter(e=>e.hp>0):cb.enemies.filter(e=>e.uid===targetUid&&e.hp>0);
    const hits=tpl.hits||1,onos=['SLACKHS!!','SWINHGG!!','CRACK!!','RIPPP!!'];
    if(tpl.barrierPerEnemy&&targets.length>0){cb.barrier+=(upg&&tpl.upgBarrierPerEnemy?tpl.upgBarrierPerEnemy:tpl.barrierPerEnemy)*targets.length;cb.reflectPower=Math.max(cb.reflectPower,3)}
    targets.forEach(en=>{
      const pos=getEnemyCenter(en.uid);if(tpl.destroyDefenses)en.block=0;
      if(tpl.healIfBleed&&en.bleed>0){state.hp=Math.min(state.maxHp,state.hp+(upg&&tpl.upgHealIfBleed?tpl.upgHealIfBleed:tpl.healIfBleed));AudioFX.heal()}
      for(let h=0;h<hits;h++){
        if(en.hp<=0)break;
        let base=tpl.tensionDmgRatio?Math.floor(cb.tension*(upg&&tpl.upgRatio?tpl.upgRatio:tpl.tensionDmgRatio)):(tpl.barrierDmgBonus?cb.barrier+(upg&&tpl.upgDmg?tpl.upgDmg:tpl.dmg):(upg&&tpl.upgDmg?tpl.upgDmg:tpl.dmg));
        if(tpl.bonusIfBleed&&en.bleed>0)base+=tpl.bonusIfBleed;
        const res=dealDamageToEnemy(en,calcPlayerAttackDamage(base,tpl.type,en,tpl.ignoreShield),tpl.ignoreShield);
        if(res.killed){if(tpl.drawOnKill)drawCards(tpl.drawOnKill);if(tpl.healOnKill){state.hp=Math.min(state.maxHp,state.hp+(upg&&tpl.upgHeal?tpl.upgHeal:tpl.healOnKill));AudioFX.heal();cb.tension=Math.max(0,cb.tension-20)}}
      }
      if(tpl.doubleBleed&&en.hp>0){en.bleed*=2;AudioFX.bleed()}if(tpl.vuln&&en.hp>0)en.vuln+=tpl.vuln;
      let ba=tpl.bleed?(upg&&tpl.upgBleed?tpl.upgBleed:tpl.bleed):0;if(tpl.type==='physical'&&hasRelic('cutelo_cego'))ba+=1;if(ba>0&&en.hp>0)en.bleed+=ba;
      const fc=tpl.type==='supreme'?'#fde047':(tpl.type==='aura'?'#c77dff':'#ff2a44');
      spawnSlashFX(pos.x,pos.y,fc,hits>1||tpl.id==='cuther_meater'||tpl.type==='supreme'?3:1);
      spawnOnomatopoeia(tpl.id==='cuther_meater'?'CUTHER MEATER!!':onos[Math.floor(Math.random()*onos.length)],pos.x,pos.y-25,fc);
    });
    if(tpl.type==='aura'||tpl.type==='supreme')AudioFX.aura();AudioFX.slash();triggerShake(tpl.id==='cuther_meater'||tpl.type==='supreme'||(tpl.dmg||0)>=12);
  }
  if(tpl.weak&&targetUid){const t=cb.enemies.find(e=>e.uid===targetUid&&e.hp>0);if(t){t.weak+=(upg&&tpl.upgWeak?tpl.upgWeak:tpl.weak);AudioFX.debuff();const p=getEnemyCenter(t.uid);spawnOnomatopoeia('INTIMIDADO!',p.x,p.y-20,'#f87171')}}
  if(tpl.draw)drawCards(upg&&tpl.upgDraw?tpl.upgDraw:tpl.draw);if(tpl.tension)addTension(upg&&tpl.upgTension?tpl.upgTension:tpl.tension);
  if(tpl.exhaustSelf)cb.exhaustPile.push(card);else cb.discardPile.push(card);
  evaluateExhaustionRisk();updateTopBar();renderCombat();if(tutorialState.active)return;
  if(cb.finnTriggered){triggerFinnInterrogation();return}
  if(cb.enemies.every(e=>e.hp<=0))setTimeout(()=>onCombatVictory(),500);
}

function rollEndTurnSpecialCards(){
  const cb=state.combat;if(!cb)return;const pz=document.getElementById('player-portrait').getBoundingClientRect();
  if(Math.random()<0.015){cb.hand.push(makeCardInstance(Math.random()<.5?'ascensao_cosmica':'julgamento_estelar'));AudioFX.supremeSpawn();spawnOnomatopoeia('AURA SUPREMA SURGIU!!',pz.left+90,pz.top-10,'#fde047')}
  if(Math.random()<0.05){cb.hand.push(makeCardInstance('elixir_carmesim'));AudioFX.heal();spawnOnomatopoeia('+ELIXIR CARMESIM!',pz.left+60,pz.top+40,'#34d399')}
  if(Math.random()<0.10){cb.hand.push(makeCardInstance('respiro_sangrento'));AudioFX.heal();spawnOnomatopoeia('+RESPIRO SANGRENTO!',pz.left+60,pz.top+80,'#10b981')}
}

async function endPlayerTurn(fromTutorial=false){
  if(tutorialState.active&&!fromTutorial)return;const cb=state.combat;if(!cb||(cb.busy&&!fromTutorial))return;
  AudioFX.click();cb.busy=true;cb.selectedCardUid=null;evaluateExhaustionRisk();cb.exhaustedThisTurn=cb.exhaustionNextTurn;cb.exhaustionNextTurn=false;
  if(cb.weak>0)cb.weak--;if(cb.limitBreakActive){cb.limitBreakActive=false;cb.tension=0}
  while(cb.hand.length>0)cb.discardPile.push(cb.hand.pop());renderCombat();
  const spd=fromTutorial?(settings.tutorialSpeed==='slow'?1.4:1):getSpeedFactor();
  for(const en of cb.enemies){
    if(en.hp<=0)continue;await sleep(360*spd);if(fromTutorial&&!tutorialState.active)return;
    if(en.bleed>0){const bd=en.bleed,pos=getEnemyCenter(en.uid),res=dealDamageToEnemy(en,bd,true);en.bleed=Math.max(0,en.bleed-1);AudioFX.bleed();spawnOnomatopoeia(`SANGRAR -${bd}`,pos.x,pos.y-20,'#ef4444');renderCombat();if(!fromTutorial&&cb.finnTriggered){triggerFinnInterrogation();return}if(!fromTutorial&&res.killed&&cb.enemies.every(e=>e.hp<=0)){setTimeout(()=>onCombatVictory(),400);return}if(en.hp<=0)continue;await sleep(240*spd)}
    en.block=0;const it=en.intent,pos=getEnemyCenter(en.uid);
    if(it.type==='flee'){en.fleeIn--;if(en.fleeIn<=0){en.hp=0;en.fled=true;state.baseAlert=true;AudioFX.alarm();spawnOnomatopoeia('ALARME SOADO!!',pos.x,pos.y-30,'#fbbf24');updateTopBar()}else spawnOnomatopoeia(`FOGE EM ${en.fleeIn}!`,pos.x,pos.y-20,'#fde047')}
    else if(it.type==='defend'){en.block+=it.block;if(it.gainStr)en.str+=it.gainStr;AudioFX.shield();spawnOnomatopoeia(`+${it.block} BLOQ`,pos.x,pos.y-20,'#38bdf8')}
    else if(it.sub==='team_shield'){cb.enemies.filter(a=>a.hp>0).forEach(a=>a.block+=it.blockAll);AudioFX.shield();spawnOnomatopoeia(`FALANGE +${it.blockAll}!`,pos.x,pos.y-20,'#38bdf8')}
    else if(it.sub==='laser_aim'){cb.vuln+=it.vulnPlayer;en.str+=it.gainStr;AudioFX.debuff();spawnOnomatopoeia('MIRA TRAVADA!',pos.x,pos.y-20,'#ff384c')}
    else if(it.type==='attack'||it.type==='ranged'||(it.type==='special'&&it.dmg)){
      let dmg=it.dmg+en.str;if(en.weak>0)dmg=Math.floor(dmg*.75);if(cb.vuln>0)dmg=Math.floor(dmg*1.5);
      if(it.ranged)AudioFX.gunshot();else AudioFX.heavyHit();
      let rem=dmg,bAbs=0;
      if(cb.barrier>0){bAbs=Math.min(cb.barrier,rem);cb.barrier-=bAbs;rem-=bAbs;if(it.ranged&&bAbs>0){const rd=Math.max(1,Math.min(bAbs,cb.reflectPower||3));dealDamageToEnemy(en,rd,false);AudioFX.reflect();spawnSlashFX(pos.x,pos.y,'#c77dff',1);spawnOnomatopoeia(`REFLETIDO -${rd}!`,pos.x,pos.y-30,'#c77dff')}}
      if(!it.pierceBlock&&cb.block>0&&rem>0){const blk=Math.min(cb.block,rem);cb.block-=blk;rem-=blk;if(rem===0)AudioFX.shield()}
      if(cb.thornsBleed>0&&en.hp>0)en.bleed+=cb.thornsBleed;
      const pz=document.getElementById('player-portrait').getBoundingClientRect();
      if(rem>0){state.hp=Math.max(0,state.hp-rem);flashBloodVignette();triggerShake(rem>=10);spawnOnomatopoeia(`-${rem} HP`,pz.left+40,pz.top+40,'#ef4444');addTension(Math.min(20,6+Math.floor(rem/2)))}
      else spawnOnomatopoeia('BLOQUEADO!',pz.left+30,pz.top+30,'#38bdf8');
      if(it.sub==='grab'||it.addBrokenWrist){cb.drawPile.push(makeCardInstance('pulso_quebrado'));cb.drawPile=shuffle(cb.drawPile);AudioFX.debuff();spawnOnomatopoeia('+PULSO QUEBRADO!',pz.left+10,pz.top+80,'#f59e0b')}
      if(it.weakPlayer){cb.weak+=it.weakPlayer;AudioFX.debuff()}if(it.vulnPlayer){cb.vuln+=it.vulnPlayer;AudioFX.debuff()}if(it.tensionPlayer)addTension(it.tensionPlayer);
      if(!fromTutorial&&state.hp<=0){updateTopBar();renderCombat();setTimeout(()=>triggerGameOver(false,`Derrotado por ${en.name}.`),400);return}
      if(!fromTutorial&&cb.finnTriggered){triggerFinnInterrogation();return}
    }else if(it.type==='special'){
      if(it.sub==='taunt'){if(it.block)en.block+=it.block;addTension(25);AudioFX.debuff();spawnOnomatopoeia('"Lembra da garota?!" +25% TENSÃO',pos.x-40,pos.y-30,'#f87171')}
      else if(it.sub==='summon'){cb.enemies.push(createEnemy(Math.random()>.5?'assassin':'patrol'));AudioFX.alarm();spawnOnomatopoeia('REFORÇO!',pos.x,pos.y-30,'#fbbf24')}
    }
    if(en.weak>0)en.weak--;if(en.vuln>0)en.vuln--;rollNextIntent(en,cb.enemies);updateTopBar();renderCombat();
  }
  if(!fromTutorial&&cb.enemies.every(e=>e.hp<=0)){setTimeout(()=>onCombatVictory(),450);return}
  await sleep(280*spd);if(fromTutorial&&!tutorialState.active)return;
  cb.block=0;cb.barrier=Math.floor(cb.barrier*.5);if(cb.barrier===0)cb.reflectPower=0;if(cb.vuln>0)cb.vuln--;
  cb.thornsBleed=0;cb.auraEnergySpent=0;cb.nonAuraEnergySpent=0;cb.nebulousRisk=false;cb.maxEnergy=cb.exhaustedThisTurn?2:3;cb.energy=cb.maxEnergy;cb.busy=false;
  if(!fromTutorial){drawCards(5);rollEndTurnSpecialCards()}
  renderCombat();
}
function sleep(ms){return new Promise(r=>setTimeout(r,ms))}

function renderCombat(){
  const cb=state.combat;if(!cb)return;
  const pz=document.getElementById('player-zone');pz.classList.toggle('limit-break',cb.limitBreakActive);pz.classList.toggle('cosmic-barrier',cb.barrier>0);
  const portrait=document.getElementById('player-portrait'),ring=document.getElementById('barrier-ring');
  portrait.innerHTML=getButcherSVG(cb.limitBreakActive,cb.barrier>0);portrait.appendChild(ring);ring.classList.toggle('active',cb.barrier>0);
  document.getElementById('p-hp-text').textContent=`${state.hp} / ${state.maxHp}`;document.getElementById('p-hp-bar').style.width=`${Math.max(0,(state.hp/state.maxHp)*100)}%`;
  document.getElementById('p-tension-text').textContent=`${cb.tension}%`;document.getElementById('p-tension-bar').style.width=`${cb.tension}%`;
  const pSt=document.getElementById('player-statuses');pSt.innerHTML='';
  if(cb.block>0)pSt.innerHTML+=`<div class="status-chip block">${vi('shield',12)} Bloqueio: ${cb.block}</div>`;
  if(cb.barrier>0)pSt.innerHTML+=`<div class="status-chip barrier">${vi('aura',12)} Barreira: ${cb.barrier} (Refl. ${cb.reflectPower})</div>`;
  if(cb.strength>0)pSt.innerHTML+=`<div class="status-chip strength">${vi('muscle',12)} Força: +${cb.strength}</div>`;
  if(cb.weak>0)pSt.innerHTML+=`<div class="status-chip weak">${vi('weak',12)} Fraqueza: ${cb.weak}</div>`;
  if(cb.vuln>0)pSt.innerHTML+=`<div class="status-chip vuln">${vi('vuln',12)} Vulnerável: ${cb.vuln}</div>`;
  if(cb.thornsBleed>0)pSt.innerHTML+=`<div class="status-chip strength">${vi('blood',12)} Contra-Corte: ${cb.thornsBleed}</div>`;
  if(cb.exhaustedThisTurn)pSt.innerHTML+=`<div class="status-chip exhaust">${vi('exhaust',12)} Exaustão (-1 En, -25% Fís)</div>`;
  if(cb.limitBreakActive)pSt.innerHTML+=`<div class="status-chip rage-mode">${vi('fire',12)} MODO RAIVA PURA (Custos -1)</div>`;

  const orb=document.getElementById('energy-orb'),orbTxt=document.getElementById('energy-orb-txt'),orbCore=document.getElementById('orb-core');
  if(orbTxt)orbTxt.textContent=`${cb.energy}/${cb.maxEnergy}`;orb.classList.toggle('exhausted',cb.exhaustedThisTurn);
  if(orbCore)orbCore.setAttribute('fill',cb.exhaustedThisTurn?'url(#orbExh)':'url(#orbGrad)');
  const bf=document.getElementById('btn-force');bf.innerHTML=`${vi('lightning',14)} Forçar Aura (Custa HP): ${cb.forceAura?'ON':'OFF'}`;bf.classList.toggle('active',cb.forceAura);
  const ew=document.getElementById('exhaust-warning');ew.style.display=cb.exhaustionNextTurn?'inline-flex':'none';ew.innerHTML=`${vi('alert',14)} Risco de Exaustão no próx. turno!`;
  document.getElementById('draw-count').textContent=cb.drawPile.length;document.getElementById('discard-count').textContent=cb.discardPile.length;document.getElementById('deck-count').textContent=state.deck.length;
  document.getElementById('btn-end-turn').disabled=cb.busy;document.getElementById('target-banner').classList.toggle('active',!!cb.selectedCardUid);

  const ez=document.getElementById('enemies-zone');ez.innerHTML='';
  cb.enemies.forEach(e=>{
    const card=document.createElement('div');card.className='enemy-card';card.dataset.enemyUid=e.uid;
    if(e.hp<=0)card.classList.add('dead');else if(cb.selectedCardUid)card.classList.add('targetable');
    const sm=e.hp<=0&&!e.fled&&state.censuraOn,dl=e.fled?'FUGIU!':'EXECUTADO';
    card.innerHTML=`<div class="intent-pill ${e.intent.type}">${e.hp>0?e.intent.label:dl}</div><div class="enemy-portrait">${getEnemySVG(e.kind)}<div class="dead-stamp">${e.fled?'FUGIU':'ABATIDO'}</div><div class="mosaic-overlay ${sm?'active':''}"><span class="mosaic-stamp">CENSURADO</span></div></div><div class="enemy-name">${e.name}</div><div class="bar-row"><div class="bar-label"><span>HP</span><span>${e.hp}/${e.maxHp}</span></div><div class="bar-track"><div class="bar-fill hp" style="width:${(e.hp/e.maxHp)*100}%"></div></div></div><div class="enemy-statuses">${e.block>0?`<span class="mini-tag blk">${vi('shield',11)} ${e.block}</span>`:''}${e.bleed>0?`<span class="mini-tag bleed">${vi('blood',11)} Sangr. ${e.bleed}</span>`:''}${e.weak>0?`<span class="mini-tag weak">${vi('weak',11)} Fraq. ${e.weak}</span>`:''}${e.vuln>0?`<span class="mini-tag vuln">${vi('vuln',11)} Vuln. ${e.vuln}</span>`:''}${e.str>0?`<span class="mini-tag bleed">${vi('muscle',11)} +${e.str}</span>`:''}</div>`;
    if(e.hp>0&&cb.selectedCardUid)card.addEventListener('click',()=>onEnemyClick(e.uid));
    ez.appendChild(card);
  });
  const hz=document.getElementById('hand-zone');hz.innerHTML='';cb.hand.forEach(c=>hz.appendChild(renderCardElement(c,true)));
}

function renderCardElement(cardInst,inHand=false){
  const tpl=CARD_DB[cardInst.id],el=document.createElement('div');
  el.className=`card type-${tpl.type}`;el.dataset.cardUid=cardInst.uid;el.dataset.cardId=cardInst.id;
  let cd=tpl.cost,cc='',isHpForce=false;
  if(inHand&&state.combat){const ec=getCardEffectiveCost(cardInst);cd=ec;if(ec<tpl.cost)cc='discounted';const chk=canPlayCard(cardInst);if(chk.ok&&chk.hpCost>0){cd=`${ec} (-${chk.hpCost} HP)`;cc='hp-force';isHpForce=true}if(!chk.ok)el.classList.add('unplayable');if(state.combat.selectedCardUid===cardInst.uid)el.classList.add('selected')}
  const tl={physical:'Cutelo',aura:'Aura Cósmica',rage:'Raiva / Secreta',vital:'Vida Especial',supreme:'Aura Suprema',status:'Status'}[tpl.type];
  el.innerHTML=`${getCardFrameSVG(tpl.type)}<div class="card-header"><div class="card-cost-wrap ${cc}">${isHpForce?'':getCostBadgeSVG(tpl.type)}<span>${cd}</span></div><div class="card-title ${cardInst.upgraded?'upgraded':''}">${tpl.name}${cardInst.upgraded?' +':''}</div></div><div class="card-art"><svg viewBox="0 0 120 64">${CARD_ART_SVG[cardInst.id]||CARD_ART_SVG.corte_cutelo}</svg></div><div class="card-desc"><div class="card-desc-text">${tpl.desc(cardInst)}</div></div><div class="card-footer"><span class="card-type-tag">${tl}</span></div>`;
  el.addEventListener('mouseenter',e=>{if(inHand)AudioFX.hoverCard();showTooltip(e,buildCardTooltip(tpl,cardInst))});
  el.addEventListener('mouseleave',hideTooltip);
  if(inHand)el.addEventListener('click',()=>{hideTooltip();onCardClick(cardInst.uid)});
  return el;
}

let tutorialState={active:false,sessionId:0,paused:false,stepResolver:null};
function getTutDelay(ms){if(settings.tutorialSpeed==='slow')return ms*1.65;if(settings.tutorialSpeed==='fast')return ms*.52;return ms}
function setTutorialSpeed(s){AudioFX.click();settings.tutorialSpeed=s;syncTutorialSpeedButtons();syncSettingsUI();document.getElementById('tut-mode-label').textContent=s==='manual'?'MODO MANUAL':''}
function syncTutorialSpeedButtons(){['slow','normal','fast','manual'].forEach(s=>{const b=document.getElementById(`vm-spd-${s}`);if(b)b.classList.toggle('active',settings.tutorialSpeed===s)})}

function startVirtualTutorial(){
  AudioFX.click();tutorialState.sessionId++;const sid=tutorialState.sessionId;tutorialState.active=true;tutorialState.paused=false;
  document.getElementById('btn-tut-pause').textContent='Pausar';syncTutorialSpeedButtons();document.getElementById('combat-arena').classList.add('tutorial-mode');
  state.hp=60;state.maxHp=60;state.relics=['relogio_quebrado'];state.baseAlert=false;state.deck=buildStarterDeck();
  const patrol=createEnemy('patrol',20),shooter=createEnemy('shooter',22);
  patrol.intent={type:'attack',dmg:6,label:`${vi('sword',13)} Cassetete 6`,ranged:false};shooter.intent={type:'ranged',dmg:8,label:`${vi('gun',13)} Disparo 8`,ranged:true};
  state.combat={nodeId:'tut',enemies:[patrol,shooter],drawPile:[makeCardInstance('corte_cutelo')],hand:[makeCardInstance('investida_brutal'),makeCardInstance('despertar_aura'),makeCardInstance('corte_cutelo'),makeCardInstance('raiva_contida'),makeCardInstance('atadura_apertada')],discardPile:[],exhaustPile:[],energy:3,maxEnergy:3,tension:45,block:0,barrier:0,reflectPower:0,strength:0,weak:0,vuln:0,thornsBleed:0,forceAura:false,exhaustedThisTurn:false,exhaustionNextTurn:false,auraEnergySpent:0,nonAuraEnergySpent:0,nebulousRisk:false,firstAuraUsed:false,limitBreakActive:false,selectedCardUid:null,busy:false,finnTriggered:false};
  showScreen('screen-combat');document.getElementById('ingame-hud-group').classList.remove('visible');
  ['tutorial-vm-banner','tutorial-arrows-svg','tutorial-callout','vm-cursor'].forEach(id=>document.getElementById(id).classList.add('active'));
  renderCombat();runTutorialScript(sid,patrol.uid,shooter.uid);
}
function exitTutorial(){AudioFX.click();cleanupTutorialOverlay();state.combat=null;state.relics=[];showScreen('screen-menu')}
function cleanupTutorialOverlay(){
  tutorialState.active=false;tutorialState.sessionId++;tutorialState.paused=false;document.getElementById('combat-arena').classList.remove('tutorial-mode');
  if(tutorialState.stepResolver){tutorialState.stepResolver();tutorialState.stepResolver=null}
  ['tutorial-vm-banner','tutorial-arrows-svg','tutorial-callout','vm-cursor'].forEach(id=>document.getElementById(id).classList.remove('active'));clearTutVisuals();
}
function toggleTutorialPause(){AudioFX.click();tutorialState.paused=!tutorialState.paused;document.getElementById('btn-tut-pause').textContent=tutorialState.paused?'Continuar':'Pausar'}
function advanceTutorialStep(){AudioFX.click();tutorialState.paused=false;document.getElementById('btn-tut-pause').textContent='Pausar';if(tutorialState.stepResolver){const r=tutorialState.stepResolver;tutorialState.stepResolver=null;r()}}

async function tutWait(ms,sid){
  const fill=document.getElementById('tut-progress-fill'),isMan=()=>settings.tutorialSpeed==='manual';let el=0;const st=60;
  return new Promise(res=>{
    let done=false;tutorialState.stepResolver=()=>{if(!done){done=true;fill.style.width='100%';res()}};
    const tick=()=>{
      if(done)return;if(!tutorialState.active||tutorialState.sessionId!==sid){done=true;res();return}
      const tot=getTutDelay(ms);
      if(isMan()){document.getElementById('tut-mode-label').textContent='PRÓXIMO PASSO';fill.style.width='100%'}
      else{document.getElementById('tut-mode-label').textContent=tutorialState.paused?'PAUSADO':'';if(!tutorialState.paused)el+=st;fill.style.width=Math.min(100,(el/tot)*100)+'%';if(el>=tot){done=true;tutorialState.stepResolver=null;res();return}}
      setTimeout(tick,st);
    };setTimeout(tick,st);
  });
}
function clearTutVisuals(){document.querySelectorAll('.tut-highlight').forEach(e=>e.classList.remove('tut-highlight'));document.getElementById('tutorial-arrows-svg').querySelectorAll('path').forEach(n=>n.remove())}
function setTutorialCalloutCenter(step,tot,title,html){
  const box=document.getElementById('tutorial-callout');document.getElementById('tut-step-tag').textContent=`SIMULAÇÃO VM • PASSO ${step}/${tot}`;
  document.getElementById('tut-title').textContent=title;document.getElementById('tut-text').innerHTML=html;
  const pz=document.getElementById('player-zone').getBoundingClientRect(),ez=document.querySelector('.enemy-card')?.getBoundingClientRect();
  let x=(pz.right+16),y=pz.top+4;if(ez&&ez.left-pz.right>355)x=pz.right+(ez.left-pz.right-340)/2;else x=Math.max(16,window.innerWidth/2-170);
  box.style.left=Math.min(window.innerWidth-356,Math.max(12,x))+'px';box.style.top=Math.max(106,Math.min(window.innerHeight-260,y))+'px';
}
function pointArrowFromCallout(targetEl,color='#fbbf24'){
  if(!targetEl)return;targetEl.classList.add('tut-highlight');
  const br=document.getElementById('tutorial-callout').getBoundingClientRect(),tr=targetEl.getBoundingClientRect();
  const bCx=br.left+br.width/2,bCy=br.top+br.height/2,tCx=tr.left+tr.width/2,tCy=tr.top+tr.height/2;
  let sx=bCx,sy=bCy,tx=tCx,ty=tCy;if(tCx>br.right){sx=br.right;tx=tr.left-6}else if(tCx<br.left){sx=br.left;tx=tr.right+6}
  if(tCy>br.bottom+30){sy=br.bottom;ty=tr.top-6;sx=bCx;tx=tCx}
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',`M ${sx} ${sy} Q ${(sx+tx)/2} ${sy} ${tx} ${ty}`);path.setAttribute('fill','none');path.setAttribute('stroke',color);path.setAttribute('stroke-width','3.2');path.setAttribute('stroke-dasharray','7 4');
  path.setAttribute('marker-end',color==='#c77dff'?'url(#tut-arrowhead-purple)':(color==='#ff384c'?'url(#tut-arrowhead-red)':'url(#tut-arrowhead)'));
  document.getElementById('tutorial-arrows-svg').appendChild(path);
}
async function moveVMCursorTo(el,clickIt=false,sid){
  if(!el||!tutorialState.active||tutorialState.sessionId!==sid)return;
  const r=el.getBoundingClientRect(),cur=document.getElementById('vm-cursor');
  cur.style.left=(r.left+r.width/2)+'px';cur.style.top=(r.top+r.height/2)+'px';await sleep(settings.tutorialSpeed==='fast'?420:880);
  if(!tutorialState.active||tutorialState.sessionId!==sid)return;if(clickIt){cur.classList.add('clicking');await sleep(160);cur.classList.remove('clicking')}
}

async function runTutorialScript(sid,patrolUid,shooterUid){
  const ok=()=>tutorialState.active&&tutorialState.sessionId===sid,T=8;
  clearTutVisuals();setTutorialCalloutCenter(1,T,'Intenções dos Inimigos & Energia','Acima de cada guarda aparece sua próxima ação (<strong>Ataque</strong> ou <strong>Disparo</strong>). Você inicia cada turno com <strong>3 de Energia</strong>.');
  await sleep(60);pointArrowFromCallout(document.querySelector(`[data-enemy-uid="${patrolUid}"]`),'#fbbf24');pointArrowFromCallout(document.querySelector(`[data-enemy-uid="${shooterUid}"]`),'#fbbf24');await tutWait(5200,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(2,T,'Como funciona a Tensão / Raiva?','A barra <strong>Tensão / Raiva (0%–100%)</strong> sobe quando Butcher <strong>sofre dano</strong>, joga cartas de <strong>Aura/Raiva</strong> ou sofre provocações. Aos <strong>100%</strong>, libera a <strong>Quebra de Limitadores</strong>!');
  await sleep(60);pointArrowFromCallout(document.getElementById('tension-bar-row'),'#ff384c');await tutWait(6200,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(3,T,'Cartas de Cutelo & Sangramento','<strong>Investida Brutal</strong> causa dano físico e aplica <strong>Sangramento</strong>, que fere o inimigo no início do turno dele ignorando escudos!');
  await sleep(60);const cardInv=document.querySelector('[data-card-id="investida_brutal"]');pointArrowFromCallout(cardInv,'#fbbf24');await tutWait(4200,sid);if(!ok())return;
  await moveVMCursorTo(cardInv,true,sid);if(!ok())return;const invInst=state.combat.hand.find(c=>c.id==='investida_brutal');state.combat.selectedCardUid=invInst.uid;renderCombat();await sleep(320);
  await moveVMCursorTo(document.querySelector(`[data-enemy-uid="${shooterUid}"]`),true,sid);if(!ok())return;executeCard(invInst,shooterUid);await tutWait(2800,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(4,T,'Aura Cósmica, Barreira & Exaustão','<strong>Despertar da Aura</strong> cria <strong>Barreira Invisível</strong> (reflete tiros!) e dá +20% Tensão. Gastar toda a Energia só com Aura gera <strong>Exaustão</strong> no próximo turno.');
  await sleep(60);const cardAura=document.querySelector('[data-card-id="despertar_aura"]');pointArrowFromCallout(cardAura,'#c77dff');await tutWait(5400,sid);if(!ok())return;
  await moveVMCursorTo(cardAura,true,sid);if(!ok())return;executeCard(state.combat.hand.find(c=>c.id==='despertar_aura'),null);clearTutVisuals();pointArrowFromCallout(document.getElementById('player-zone'),'#c77dff');await tutWait(2600,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(5,T,'Forçar Aura (Pagar com HP)','Com <strong>0/3 de Energia</strong>, ative <strong>Forçar Aura</strong> para jogar cartas pagando <strong>6 de HP</strong> por energia faltante!');
  await sleep(60);const bf=document.getElementById('btn-force');pointArrowFromCallout(bf,'#ff384c');pointArrowFromCallout(document.querySelector('[data-card-id="corte_cutelo"]'),'#fbbf24');await tutWait(4600,sid);if(!ok())return;
  await moveVMCursorTo(bf,true,sid);if(!ok())return;AudioFX.click();state.combat.forceAura=true;renderCombat();await sleep(350);
  await moveVMCursorTo(document.querySelector('[data-card-id="corte_cutelo"]'),true,sid);if(!ok())return;const cutInst=state.combat.hand.find(c=>c.id==='corte_cutelo');state.combat.selectedCardUid=cutInst.uid;renderCombat();await sleep(300);
  await moveVMCursorTo(document.querySelector(`[data-enemy-uid="${patrolUid}"]`),true,sid);if(!ok())return;executeCard(cutInst,patrolUid);state.combat.forceAura=false;renderCombat();await tutWait(2600,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(6,T,'Turno Inimigo: Sangramento & Reflexão','Ao encerrar o turno, o Sangramento fere o Atirador e a <strong>Barreira Invisível</strong> reflete parte do tiro dele de volta!');
  await sleep(60);const bEnd=document.getElementById('btn-end-turn');pointArrowFromCallout(bEnd,'#fbbf24');await tutWait(4400,sid);if(!ok())return;
  await moveVMCursorTo(bEnd,true,sid);if(!ok())return;await endPlayerTurn(true);if(!ok())return;
  state.combat.hand=[makeCardInstance('raiva_contida'),makeCardInstance('corte_cutelo'),makeCardInstance('atadura_apertada')];state.combat.tension=Math.max(85,state.combat.tension);renderCombat();await tutWait(2400,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(7,T,'100% Tensão: Quebra de Limitadores!','<strong>Raiva Contida</strong> leva a Tensão a <strong>100%</strong>, removendo Exaustão, reduzindo custos em -1 e gerando <strong>CUTHER MEATER</strong>!');
  await sleep(60);const cRage=document.querySelector('[data-card-id="raiva_contida"]');pointArrowFromCallout(cRage,'#ff384c');await tutWait(4800,sid);if(!ok())return;
  await moveVMCursorTo(cRage,true,sid);if(!ok())return;executeCard(state.combat.hand.find(c=>c.id==='raiva_contida'),null);await sleep(900);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(8,T,'Modo Raiva Pura — CUTHER MEATER!','Os olhos do Butcher ficam vermelhos! <strong>CUTHER MEATER</strong> custa 0, ignora escudos e devasta TODOS os inimigos!');
  await sleep(60);const cSec=document.querySelector('[data-card-id="cuther_meater"]');pointArrowFromCallout(cSec,'#ff384c');await tutWait(4500,sid);if(!ok())return;
  await moveVMCursorTo(cSec,true,sid);if(!ok())return;executeCard(state.combat.hand.find(c=>c.id==='cuther_meater'),null);await tutWait(3800,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(8,T,'Simulação Concluída!','Agora você domina todas as mecânicas. Clique em <strong>Sair</strong> para voltar ao menu e iniciar sua invasão!');
  await tutWait(4500,sid);if(ok())exitTutorial();
}

function markNodeDoneAndAdvance(id){if(!state.completedNodes.includes(id))state.completedNodes.push(id);if(id==='1')state.currentStep=1;else if(id==='2')state.currentStep=2;else if(id==='3A'||id==='3B')state.currentStep=3;else if(id==='4')state.currentStep=4;else if(id==='5')state.currentStep=5}
function getUnownedRelic(){const p=Object.keys(RELIC_DB).filter(i=>!state.relics.includes(i));return p.length?p[Math.floor(Math.random()*p.length)]:null}
function onCombatVictory(){
  AudioFX.victory();const nid=state.combat.nodeId;state.combat=null;markNodeDoneAndAdvance(nid);updateTopBar();
  const rb=document.getElementById('reward-relic-box');rb.style.display='none';rb.innerHTML='';
  if(nid==='2'||nid==='4'){const nr=getUnownedRelic();if(nr){state.relics.push(nr);const r=RELIC_DB[nr];AudioFX.supremeSpawn();rb.style.display='block';rb.innerHTML=`<div class="stat-pill" style="display:inline-flex;border-color:var(--aura-bright);padding:8px 16px;">${vi(r.icon,18)} <strong>Relíquia: ${r.name}</strong> — ${r.desc}</div>`;updateTopBar()}}
  document.getElementById('reward-title').innerHTML=`${vi('cleaver',20)} ${nid==='4'?'TLL-JITT EXECUTADO!':'SETOR CONQUISTADO'}`;
  document.getElementById('reward-scene-art').innerHTML=getSceneSVG('victory');
  document.getElementById('reward-desc').textContent='Escolha 1 nova carta para seu baralho:';
  const row=document.getElementById('reward-cards');row.innerHTML='';
  shuffle(REWARD_POOL_IDS).slice(0,3).forEach(id=>{const inst=makeCardInstance(id),ce=renderCardElement(inst,false);ce.addEventListener('click',()=>{AudioFX.click();hideTooltip();state.deck.push(inst);updateTopBar();renderStagesMap();showScreen('screen-stages')});row.appendChild(ce)});
  showScreen('screen-reward');
}
function skipReward(){AudioFX.click();renderStagesMap();showScreen('screen-stages')}

function openDepotEvent(){
  const h=Math.ceil(state.maxHp*.3),u=getUnownedRelic();
  document.getElementById('event-content').innerHTML=`<h2>${vi('wrench',20)} DEPÓSITO TÁTICO</h2><div class="scene-vector-box">${getSceneSVG('depot')}</div><p>Um armazém isolado antes do bloco blindado.</p><div class="choices-grid"><button class="choice-btn" id="opt-rest"><strong>${vi('heart',16)} Descansar</strong><span>Recupera 30% HP (+${h} HP).</span></button><button class="choice-btn" id="opt-sharpen"><strong>${vi('cleaver',16)} Afiar Cutelo</strong><span>Aprimore 1 carta do deck (+).</span></button><button class="choice-btn" id="opt-scavenge"><strong>${vi('box',16)} Vasculhar Caixotes</strong><span>${u?'Ganha 1 Relíquia aleatória.':'+10 HP máximo.'}</span></button></div>`;
  document.getElementById('opt-rest').onclick=()=>{AudioFX.heal();state.hp=Math.min(state.maxHp,state.hp+h);finishEvent('3A')};
  document.getElementById('opt-sharpen').onclick=()=>{AudioFX.slash();openUpgradeModal(()=>finishEvent('3A'))};
  document.getElementById('opt-scavenge').onclick=()=>{AudioFX.supremeSpawn();if(u){state.relics.push(u);const r=RELIC_DB[u];alert(`Relíquia: ${r.name}\n${r.desc}`)}else{state.maxHp+=10;state.hp+=10}finishEvent('3A')};
  showScreen('screen-event');
}
function openInterrogationEvent(){
  document.getElementById('event-content').innerHTML=`<h2>${vi('blood',20)} SALA ESCURA — GUARDA RENDIDO</h2><div class="scene-vector-box">${getSceneSVG('darkroom')}</div><p>Ele conhece os códigos de <strong>FINN</strong>.</p><div class="choices-grid"><button class="choice-btn" id="opt-torture"><strong>${vi('fire',16)} Interrogar à Força</strong><span>Finn perde escudo inicial e HP; você ganha +3 Força contra ele, mas sofre <strong>-6 HP</strong>.</span></button><button class="choice-btn" id="opt-silent"><strong>${vi('cleaver',16)} Executar Silenciosamente</strong><span>+50 Créditos e escolha <strong>1 de 3 cartas</strong>.</span></button></div>`;
  document.getElementById('opt-torture').onclick=()=>{AudioFX.heavyHit();state.finnWeakened=true;state.hp=Math.max(1,state.hp-6);finishEvent('3B')};
  document.getElementById('opt-silent').onclick=()=>{AudioFX.slash();state.credits+=50;markNodeDoneAndAdvance('3B');updateTopBar();document.getElementById('reward-title').innerHTML=`${vi('cleaver',20)} EXECUÇÃO SILENCIOSA`;document.getElementById('reward-scene-art').innerHTML=getSceneSVG('victory');document.getElementById('reward-desc').textContent='Escolha 1 carta:';document.getElementById('reward-relic-box').style.display='none';const row=document.getElementById('reward-cards');row.innerHTML='';shuffle(REWARD_POOL_IDS).slice(0,3).forEach(id=>{const inst=makeCardInstance(id),ce=renderCardElement(inst,false);ce.addEventListener('click',()=>{AudioFX.click();hideTooltip();state.deck.push(inst);updateTopBar();renderStagesMap();showScreen('screen-stages')});row.appendChild(ce)});showScreen('screen-reward')};
  showScreen('screen-event');
}
function finishEvent(id){markNodeDoneAndAdvance(id);updateTopBar();renderStagesMap();showScreen('screen-stages')}

function triggerFinnInterrogation(){
  state.combat.busy=true;AudioFX.heavyHit();
  document.getElementById('boss-end-content').innerHTML=`<div style="width:130px;height:130px;margin:0 auto 14px;border:2px solid #dc2626;overflow:hidden;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);">${getEnemySVG('finn')}</div><h2>FINN ESTÁ ENCURRALADO</h2><p id="finn-dialogue" style="font-style:italic;color:#e2e8f0;font-size:1.05rem;">"Espera... você realmente veio até aqui por causa dela?! Podemos fazer um acordo..."</p><div class="choices-grid" id="finn-choices"><button class="choice-btn" onclick="selectFinnThreat(1)"><strong>${vi('taunt',16)} "Onde está o restante da lista?"</strong><span>Pressionar o cutelo contra ele.</span></button><button class="choice-btn" onclick="selectFinnThreat(2)"><strong>${vi('eye',16)} "Olhe para o que sobrou da sua guarda."</strong><span>Deixar a Aura quebrar a mente dele.</span></button></div>`;
  showScreen('screen-boss-end');
}
function selectFinnThreat(c){AudioFX.click();document.getElementById('finn-dialogue').innerHTML=c===1?`"A-Arquivo central... Setor 9! Eu juro que não fui o único! Abaixa essa lâmina..."`:`"N-não... esses olhos... você não é humano!!"`;document.getElementById('finn-choices').innerHTML=`<button class="execute-btn" onclick="executeFinnFinal()">[ EXECUTAR ]</button>`}
function executeFinnFinal(){AudioFX.execute();triggerShake(true);spawnSlashFX(window.innerWidth/2,window.innerHeight/2,'#ff1e38',4);spawnOnomatopoeia('SLACKHS!!',window.innerWidth/2,window.innerHeight/2-40,'#ff1e38');state.stats.enemiesKilled++;markNodeDoneAndAdvance('5');setTimeout(()=>triggerGameOver(true,'Finn foi riscado definitivamente.'),650)}
function triggerGameOver(vic,sub){
  state.combat=null;const box=document.getElementById('gameover-content');
  if(vic){AudioFX.victory();box.innerHTML=`<div style="width:120px;height:120px;margin:0 auto 10px;border:2px solid #dc2626;overflow:hidden;position:relative;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);">${getEnemySVG('finn')}<div class="mosaic-overlay ${state.censuraOn?'active':''}"><span class="mosaic-stamp">CENSURADO</span></div></div><div class="final-banner">-1 PARA MINHA LISTA</div><p>${sub}</p><div class="summary-grid"><div class="summary-item">${vi('heart',16)} <strong>HP:</strong> ${state.hp}/${state.maxHp}</div><div class="summary-item">${vi('cards',16)} <strong>Deck:</strong> ${state.deck.length}</div><div class="summary-item">${vi('sword',16)} <strong>Dano Total:</strong> ${state.stats.totalDamage}</div><div class="summary-item">${vi('skull',16)} <strong>Abates:</strong> ${state.stats.enemiesKilled}</div><div class="summary-item">${vi('fire',16)} <strong>Limit Breaks:</strong> ${state.stats.limitBreaks}</div><div class="summary-item">${vi('lightning',16)} <strong>Forçar Aura:</strong> ${state.stats.forcedAuraCount}</div></div><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;position:relative;z-index:2;"><button class="btn-primary" onclick="initChapter1Run();renderStagesMap();showScreen('screen-stages');">JOGAR NOVAMENTE</button><button class="btn-menu-sec" onclick="showScreen('screen-menu')">MENU PRINCIPAL</button></div>`}
  else{AudioFX.defeat();box.innerHTML=`<div class="scene-vector-box">${getSceneSVG('victory')}</div><div class="final-banner" style="color:#94a3b8;">FIM DE JOGO</div><p>${sub}</p><div class="summary-grid"><div class="summary-item">${vi('sword',16)} <strong>Dano Total:</strong> ${state.stats.totalDamage}</div><div class="summary-item">${vi('skull',16)} <strong>Abates:</strong> ${state.stats.enemiesKilled}</div><div class="summary-item">${vi('fire',16)} <strong>Limit Breaks:</strong> ${state.stats.limitBreaks}</div><div class="summary-item">${vi('cards',16)} <strong>Cartas Jogadas:</strong> ${state.stats.cardsPlayed}</div></div><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;position:relative;z-index:2;"><button class="btn-primary" onclick="initChapter1Run();renderStagesMap();showScreen('screen-stages');">TENTAR NOVAMENTE</button><button class="btn-menu-sec" onclick="showScreen('screen-menu')">MENU PRINCIPAL</button></div>`}
  showScreen('screen-gameover');
}

function openPileModal(w){if(tutorialState.active)return;const cb=state.combat;if(!cb)return;AudioFX.click();if(w==='draw')openDeckModal('Pilha de Compra',shuffle(cb.drawPile));else if(w==='discard')openDeckModal('Pilha de Descarte',cb.discardPile);else openDeckModal('Baralho Completo',state.deck)}
function openDeckModal(t,cards){document.getElementById('modal-title').textContent=`${t} (${cards.length})`;const b=document.getElementById('modal-body');b.innerHTML='';if(!cards.length)b.innerHTML='<p style="color:var(--text-muted)">Vazio.</p>';else cards.forEach(c=>b.appendChild(renderCardElement(c,false)));document.getElementById('modal-overlay').classList.add('active')}
function openUpgradeModal(onDone){document.getElementById('modal-title').textContent='Aprimorar 1 Carta (+)';const b=document.getElementById('modal-body');b.innerHTML='';const u=state.deck.filter(c=>!c.upgraded&&c.id!=='pulso_quebrado');if(!u.length)b.innerHTML='<p>Todas aprimoradas!</p>';else u.forEach(c=>{const el=renderCardElement(c,false);el.addEventListener('click',()=>{AudioFX.slash();hideTooltip();c.upgraded=true;closeModal();onDone()});b.appendChild(el)});document.getElementById('modal-overlay').classList.add('active')}
function openRulesModal(){AudioFX.click();document.getElementById('modal-title').textContent='Manual Tático — Baura Butcher';document.getElementById('modal-body').innerHTML=`<div style="text-align:left;line-height:1.65;max-width:740px;font-size:.9rem;color:#cbd5e1;"><p><strong style="color:#c77dff;">${vi('aura',15)} Barreira Invisível &amp; Reflexão:</strong> Absorve dano (decai 50%/turno) e reflete ataques à distância.</p><p><strong style="color:#fbbf24;">${vi('exhaust',15)} Exaustão:</strong> Gastar toda Energia só com Aura reduz -1 Energia e -25% dano físico no próximo turno.</p><p><strong style="color:#f87171;">${vi('lightning',15)} Forçar Aura:</strong> Paga energia faltante com 6 HP por ponto.</p><p><strong style="color:#ff384c;">${vi('fire',15)} Quebra de Limitadores (100% Tensão):</strong> Remove Exaustão, custos -1 e gera <strong>CUTHER MEATER</strong>.</p><p><strong style="color:#34d399;">${vi('star',15)} Cartas de Fim de Turno:</strong> 10% Respiro Sangrento, 5% Elixir Carmesim e 1.5% Aura Suprema!</p></div>`;document.getElementById('modal-overlay').classList.add('active')}
function closeModal(){document.getElementById('modal-overlay').classList.remove('active')}

const tooltipEl=document.getElementById('tooltip');
function buildCardTooltip(tpl,inst){
  let ex=[];
  if(tpl.bleed||tpl.thornsBleed||tpl.doubleBleed)ex.push(`<span class="kw-red">Sangramento:</span> Fere no início do turno inimigo ignorando escudo.`);
  if(tpl.barrier||tpl.doubleBarrier||tpl.barrierPerEnemy)ex.push(`<span class="kw">Barreira Invisível:</span> Absorve dano e reflete tiros à distância. Decai 50%/turno.`);
  if(tpl.causesExhaustRisk||tpl.type==='aura')ex.push(`<span class="kw-gold">Exaustão:</span> Gastar toda Energia só com Aura reduz -1 Energia e -25% dano físico no próx. turno.`);
  if(tpl.weak||tpl.weakAll)ex.push(`<span class="kw-gold">Fraqueza:</span> Causa -25% de dano.`);
  if(tpl.vuln||tpl.vulnAll)ex.push(`<span class="kw-gold">Vulnerável:</span> Recebe +50% de dano.`);
  if(tpl.exhaustSelf)ex.push(`<span class="kw">Exaurir:</span> Removida pelo resto do combate.`);
  return `<strong>${tpl.name}${inst.upgraded?' +':''}</strong> <span style="color:#94a3b8;font-size:.72rem;">(${tpl.rarity})</span><br>${tpl.desc(inst)}${ex.length?'<hr style="border-color:#334155;margin:6px 0;">'+ex.join('<br>'):''}`;
}
function showTooltip(e,html){if(!settings.tooltips)return;tooltipEl.innerHTML=html;tooltipEl.style.display='block';moveTooltip(e)}
function moveTooltip(e){let x=e.clientX+14,y=e.clientY+14;if(x+280>window.innerWidth)x=e.clientX-285;if(y+tooltipEl.offsetHeight>window.innerHeight)y=window.innerHeight-tooltipEl.offsetHeight-10;tooltipEl.style.left=x+'px';tooltipEl.style.top=y+'px'}
function hideTooltip(){tooltipEl.style.display='none'}
document.addEventListener('mousemove',e=>{if(tooltipEl.style.display==='block')moveTooltip(e)});

injectStaticVectorIcons();
syncSettingsUI();
requestAnimationFrame(animLoop);