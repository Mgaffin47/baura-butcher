const META_STORAGE_KEY='baura_butcher_meta_v1';
const CHEAT_STORAGE_KEY='baura_butcher_cheats_v1';

function loadMeta(){
  try{
    const raw=localStorage.getItem(META_STORAGE_KEY);
    if(raw){
      const p=JSON.parse(raw);
      return{
        metaPoints:p.metaPoints||0,runsPlayed:p.runsPlayed||0,wins:p.wins||0,
        unlockedIds:Array.isArray(p.unlockedIds)?p.unlockedIds:[],
        chapterWins:{1:0,2:0,3:0,...(p.chapterWins||{})},
        presetWins:{sangue:0,aura:0,raiva:0,equilibrado:0,...(p.presetWins||{})},
        flawlessBosses:p.flawlessBosses||0,noForceWins:p.noForceWins||0,
        noDamageWins:p.noDamageWins||0,secretWins:p.secretWins||0,
        chapter3Wins:p.chapter3Wins||0,allCardsUnlocked:!!p.allCardsUnlocked,
        achievements:Array.isArray(p.achievements)?p.achievements:[],
        maxChapterReached:p.maxChapterReached||1,
        evolutionUnlocked:p.evolutionUnlocked||{sangue:[],aura:[],raiva:[]},evolutionSpent:Number(p.evolutionSpent||0),preferredSpecialization:p.preferredSpecialization||'sangue'
      };
    }
  }catch(e){}
  return{metaPoints:0,runsPlayed:0,wins:0,unlockedIds:[],chapterWins:{1:0,2:0,3:0},presetWins:{sangue:0,aura:0,raiva:0,equilibrado:0},flawlessBosses:0,noForceWins:0,noDamageWins:0,secretWins:0,chapter3Wins:0,allCardsUnlocked:false,achievements:[],maxChapterReached:1,evolutionUnlocked:{sangue:[],aura:[],raiva:[]},evolutionSpent:0,preferredSpecialization:'sangue'};
}
function saveMeta(m){try{localStorage.setItem(META_STORAGE_KEY,JSON.stringify(m))}catch(e){}}
let metaState=loadMeta();

function defaultCheatState(){
  return{
    admin:false,memorias:false,randomMode:false,allCards:false,godMode:false,eliteMode:false,
    burroAchievement:false,utk:false,aleatorio:false,cardRarityOverrides:null,
    supremo:false,hardMode:false,imortal:false,infinito:false,sangria:false
  };
}
function loadCheats(){
  try{
    const raw=localStorage.getItem(CHEAT_STORAGE_KEY);
    if(raw)return{...defaultCheatState(),...JSON.parse(raw)};
  }catch(e){}
  return defaultCheatState();
}
function saveCheats(){try{localStorage.setItem(CHEAT_STORAGE_KEY,JSON.stringify(cheatState))}catch(e){}}
let cheatState=loadCheats();

function applyStoredCardRarities(){
  Object.values(CARD_DB).forEach(c=>{
    if(cheatState.aleatorio&&cheatState.cardRarityOverrides&&cheatState.cardRarityOverrides[c.id]){
      c.rarity=cheatState.cardRarityOverrides[c.id];
    }else if(ORIG_CARD_RARITIES[c.id]){
      c.rarity=ORIG_CARD_RARITIES[c.id];
    }
  });
}
function applyCheatVisuals(){
  applyStoredCardRarities();
  const logo=document.getElementById('menu-logo-main');
  if(logo)logo.innerHTML=cheatState.utk?'UTK <span>FOREVER</span>':'BAURA <span>BUTCHER</span>';
  document.title=cheatState.utk?'UTK FOREVER — Roguelike Deckbuilder':'BAURA BUTCHER — Roguelike Deckbuilder';
  const supBtn=document.getElementById('btn-preset-supremo');
  if(supBtn)supBtn.style.display=(cheatState.supremo||cheatState.admin)?'inline-flex':'none';
}

function getEffectiveMaxChapter(){return cheatState.admin?3:Number(metaState.maxChapterReached||1)}

function isCardUnlocked(id){
  const c=CARD_DB[id];if(!c)return false;
  if(cheatState.admin||cheatState.allCards)return true;
  if(c.chapterRequired){
    const chapterReached=getEffectiveMaxChapter()>=c.chapterRequired;
    const fragmentsReached=Number(metaState.metaPoints||0)>=(c.fragmentCost||0);
    return chapterReached&&fragmentsReached;
  }
  if(!c.lockedByDefault)return true;
  const u=META_UNLOCKS.find(x=>x.type==='card'&&x.targetId===id);
  return !u||metaState.metaPoints>=u.points||metaState.unlockedIds.includes(u.id);
}
function isRelicUnlocked(id){
  const r=RELIC_DB[id];if(!r)return false;
  if(cheatState.admin)return true;
  if(!r.lockedByDefault)return true;
  const u=META_UNLOCKS.find(x=>x.type==='relic'&&x.targetId===id);
  return !u||metaState.metaPoints>=u.points||metaState.unlockedIds.includes(u.id);
}
function isMemoryUnlocked(memId){
  if(cheatState.admin||cheatState.memorias)return true;
  const m=MEMORY_ARCHIVE.find(x=>x.id===memId);
  return !m||metaState.metaPoints>=m.cost;
}
function isAchievementUnlocked(a){
  if(!a)return false;
  if(a.id==='ate_me_dao_burro')return !!cheatState.burroAchievement;
  if(cheatState.admin)return true;
  return (metaState.achievements||[]).includes(a.id);
}
function getUnlockedRewardPool(){return REWARD_POOL_IDS.filter(id=>isCardUnlocked(id))}
function awardMetaProgress(isVictory){
  const nodesDone=state.completedNodes.length,kills=state.stats.enemiesKilled,elites=state.stats.elitesKilled||0,secrets=state.stats.secretsKilled||0;
  const gained=Math.max(4,nodesDone*2+Math.floor(kills*.5)+elites*5+secrets*15+(isVictory?15:0));
  metaState.metaPoints+=gained;metaState.runsPlayed++;if(isVictory)metaState.wins++;
  const newlyUnlocked=[];
  META_UNLOCKS.forEach(u=>{
    const chOk=!u.chapterRequired||Number(metaState.maxChapterReached||1)>=u.chapterRequired;
    if(chOk&&metaState.metaPoints>=u.points&&!metaState.unlockedIds.includes(u.id)){
      metaState.unlockedIds.push(u.id);
      newlyUnlocked.push(u);
    }
  });
  saveMeta(metaState);
  return{gained,newlyUnlocked};
}
function openResetMetaModal(){
  AudioFX.click();
  document.getElementById('modal-title').innerHTML=`${vi('alert',18)} Resetar Progresso Permanente?`;
  document.getElementById('modal-body').innerHTML=`<div style="text-align:center;max-width:460px;padding:10px;"><p style="color:#fecdd3;line-height:1.5;margin-top:0;">Isso apagará permanentemente todos os seus <strong>Fragmentos de Memória (${metaState.metaPoints})</strong>, memórias de Lia, capítulos liberados, conquistas, cartas e relíquias desbloqueadas.</p><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:16px;"><button class="btn-top" style="padding:10px 18px;" onclick="closeModal()">Cancelar</button><button class="btn-primary" style="padding:10px 20px;font-size:.86rem;" onclick="confirmResetMeta()">CONFIRMAR RESET</button></div></div>`;
  document.getElementById('modal-overlay').classList.add('active');
}
function confirmResetMeta(){
  AudioFX.heavyHit();
  try{localStorage.removeItem(META_STORAGE_KEY)}catch(e){}
  metaState={metaPoints:0,runsPlayed:0,wins:0,unlockedIds:[],chapterWins:{1:0,2:0,3:0},presetWins:{sangue:0,aura:0,raiva:0,equilibrado:0},flawlessBosses:0,noForceWins:0,noDamageWins:0,secretWins:0,chapter3Wins:0,allCardsUnlocked:false,achievements:[],maxChapterReached:1,evolutionUnlocked:{sangue:[],aura:[],raiva:[]},evolutionSpent:0,preferredSpecialization:'sangue'};
  saveMeta(metaState);
  closeModal();
  if(document.getElementById('screen-compendium').classList.contains('active'))renderCompendiumBody();
}

const ACH_VICON={
  first_victory:'trophy',blood_preset:'blood',aura_preset:'aura',rage_preset:'fire',
  balanced_preset:'sword',flawless_boss:'shield',collector:'cards',relentless:'lightning',
  arquivo_central:'database',nexus_origin:'void',sem_ferimentos:'heart',anomalia:'eye',
  trilogia:'crown',ate_me_dao_burro:'skull'
};
function getAchVectorIcon(a,sz=22){return vi(ACH_VICON[a.id]||'trophy',sz)}

// ==========================================
// SISTEMA DE CHEATS (ONLY ADM)
// ==========================================
function getActiveCheatsList(){
  const list=[];
  if(cheatState.admin)list.push('ADMIN');
  if(cheatState.memorias)list.push('MEMORIAS');
  if(cheatState.fragmentos)list.push('FRAGMENTADO');
  if(cheatState.randomMode)list.push('RANDOM MODE');
  if(cheatState.allCards)list.push('CARDS');
  if(cheatState.godMode)list.push('GOD MOD');
  if(cheatState.eliteMode)list.push('ELITE');
  if(cheatState.burroAchievement)list.push('ATE ME DAO BURRO');
  if(cheatState.utk)list.push('UTK');
  if(cheatState.aleatorio)list.push('ALEATORIO');
  if(cheatState.supremo)list.push('SUPREMO');
  if(cheatState.hardMode)list.push('HARD MODE');
  if(cheatState.imortal)list.push('IMORTAL');
  if(cheatState.infinito)list.push('INFINITO');
  if(cheatState.sangria)list.push('SANGRIA');
  return list;
}
function openCheatModal(feedbackHtml=''){
  AudioFX.click();
  const activeList=getActiveCheatsList();
  const badges=activeList.length?activeList.map(c=>`<span class="cheat-badge">${c}</span>`).join(''):'<span style="font-size:.74rem;color:#64748b;">Nenhum cheat ativo</span>';
  document.getElementById('modal-title').innerHTML=`${vi('lock',18)} TERMINAL ONLY ADM`;
  document.getElementById('modal-body').innerHTML=`<div class="cheat-modal-wrap">
    <p style="margin:0;color:#cbd5e1;font-size:.86rem;">Digite um código secreto abaixo para ativar ou use <strong>RESET</strong> para remover todos os cheats.</p>
    <input type="text" id="cheat-code-input" class="cheat-input" placeholder="DIGITE O CÓDIGO..." autocomplete="off">
    <div style="display:flex;gap:10px;justify-content:center;">
      <button class="btn-primary" style="padding:9px 24px;font-size:.85rem;" onclick="submitCheatFromInput()">EXECUTAR CÓDIGO</button>
      <button class="btn-top" onclick="closeModal()">Fechar</button>
    </div>
    <div class="cheat-msg-box" id="cheat-msg-box">${feedbackHtml}</div>
    <div style="font-size:.72rem;color:#94a3b8;font-weight:800;margin-top:4px;">ATIVOS NO MOMENTO:</div>
    <div class="cheat-badges-row">${badges}</div>
  </div>`;
  document.getElementById('modal-overlay').classList.add('active');
  setTimeout(()=>{
    const inp=document.getElementById('cheat-code-input');
    if(inp){
      inp.focus();
      inp.addEventListener('keydown',ev=>{if(ev.key==='Enter')submitCheatFromInput()});
    }
  },40);
}
function submitCheatFromInput(){
  const inp=document.getElementById('cheat-code-input');
  if(!inp)return;
  applyCheatCode(inp.value);
}
function openCheatExternalLink(url,label){
  const win=window.open(url,'_blank','noopener,noreferrer');
  if(!win){
    return `${label}: popup bloqueado pelo navegador — <a href="${url}" target="_blank" rel="noopener noreferrer" style="color:#38bdf8;text-decoration:underline;">Clique aqui para abrir</a>`;
  }
  return `${label} aberto em nova aba!`;
}
function showMgaffinMessage(){
  document.querySelectorAll('.mgaffin-toast').forEach(x=>x.remove());
  const ov=document.createElement('div');
  ov.className='mgaffin-toast';
  ov.innerHTML=`<div class="mgaffin-box"><h2>"yha burro, obrigado por jogar essa bosta"</h2><button class="btn-primary" style="padding:10px 26px;font-size:.88rem;" onclick="this.closest('.mgaffin-toast').remove()">FECHAR</button></div>`;
  document.body.appendChild(ov);
}
function applyCheatCode(raw){
  const code=String(raw||'').trim().toUpperCase().replace(/\s+/g,' ');
  if(!code)return;
  let msg='';
  if(code==='ADMIN'){
    cheatState.admin=true;
    msg='ADMIN ATIVADO! Todos os capítulos, cartas, relíquias, memórias e conquistas padrão desbloqueados.';
    AudioFX.supremeSpawn();
  }else if(code==='MEMORIAS'){
    cheatState.memorias=true;
    msg='MEMORIAS ATIVADO! Todas as memórias de Lia e todas as cutscenes foram desbloqueadas no Compêndio. O progresso original foi preservado.';
    AudioFX.supremeSpawn();
  }else if(code==='FRAGMENTADO'){
    cheatState.fragmentos=(cheatState.fragmentos||0)+3000;
    metaState.metaPoints=Number(metaState.metaPoints||0)+3000;saveMeta(metaState);
    msg='FRAGMENTADO ATIVADO! +3000 Fragmentos de Memória.';
    AudioFX.supremeSpawn();
  }else if(code==='RANDOM MODE'){
    cheatState.randomMode=true;
    if(state.runInitialized)generateRunMap();
    msg='RANDOM MODE ATIVADO! Qualquer inimigo (exceto Boss) pode aparecer em qualquer fase!';
    AudioFX.aura();
  }else if(code==='CARDS'){
    cheatState.allCards=true;
    msg='CARDS ATIVADO! Todas as cartas do jogo foram desbloqueadas.';
    AudioFX.supremeSpawn();
  }else if(code==='GOD MOD'||code==='GOD MODE'){
    cheatState.godMode=true;
    msg='GOD MOD ATIVADO! 100% de chance de receber uma Aura Suprema ao fim de cada turno!';
    AudioFX.supremeSpawn();
  }else if(code==='ELITE'){
    cheatState.eliteMode=true;
    if(state.runInitialized)generateRunMap();
    msg='ELITE ATIVADO! Todas as fases normais agora geram apenas Elites!';
    AudioFX.alarm();
  }else if(code==='ATE ME DAO BURRO'){
    cheatState.burroAchievement=true;
    msg='CONQUISTA OCULTA DESBLOQUEADA: "como chegamos ate aqui dana" (veja na aba Conquistas)!';
    AudioFX.supremeSpawn();
  }else if(code==='UTK'){
    cheatState.utk=true;
    msg='Título do jogo alterado para "UTK FOREVER"!';
    AudioFX.click();
  }else if(code==='TIJO'){
    AudioFX.click();
    msg=openCheatExternalLink('https://www.pornhub.com/','TIJO');
  }else if(code==='BAURA BUTCHER'){
    AudioFX.click();
    msg=openCheatExternalLink('https://bit.ly/4gtbdpO','BAURA BUTCHER');
  }else if(code==='LORE'){
    AudioFX.click();
    msg=openCheatExternalLink('https://bit.ly/4ujoQ0B','LORE');
  }else if(code==='MGAFFIN'){
    AudioFX.heavyHit();
    showMgaffinMessage();
    msg='Mensagem MGAFFIN exibida na tela!';
  }else if(code==='ALEATORIO'){
    const rarities=['Comum','Incomum','Rara'];
    const overrides={};
    Object.keys(ORIG_CARD_RARITIES).forEach(id=>{
      const r=ORIG_CARD_RARITIES[id];
      if(r==='Comum'||r==='Incomum'||r==='Rara'){
        overrides[id]=rarities[Math.floor(Math.random()*rarities.length)];
      }
    });
    cheatState.aleatorio=true;
    cheatState.cardRarityOverrides=overrides;
    msg='ALEATORIO ATIVADO! Raridade de todas as cartas embaralhada aleatoriamente!';
    AudioFX.aura();
  }else if(code==='SUPREMO'){
    cheatState.supremo=true;
    msg='MODO SUPREMO DESBLOQUEADO! Veja o novo preset oculto ao montar seu baralho!';
    AudioFX.supremeSpawn();
  }else if(code==='HARD MODE'){
    cheatState.hardMode=true;
    msg='HARD MODE ATIVADO! Inimigos possuem +20% HP e +1 de Força inicial!';
    AudioFX.alarm();
  }else if(code==='IMORTAL'){
    cheatState.imortal=true;
    if(state.runInitialized){state.maxHp=Math.max(state.maxHp,100);state.hp=state.maxHp;updateTopBar()}
    msg='IMORTAL ATIVADO (Bônus)! HP 100/100 e +15 Bloqueio / +10 Barreira por combate!';
    AudioFX.heal();
  }else if(code==='INFINITO'){
    cheatState.infinito=true;
    if(state.runInitialized){state.credits+=500;updateTopBar()}
    msg='INFINITO ATIVADO (Bônus)! 5 Energia base/turno e +500 Créditos!';
    AudioFX.aura();
  }else if(code==='SANGRIA'){
    cheatState.sangria=true;
    msg='SANGRIA ATIVADO (Bônus)! +3 Sangramento em todo ataque, cap 30 e inimigos iniciam sangrando!';
    AudioFX.bleed();
  }else if(code==='RESET'){
    if(cheatState.fragmentos){metaState.metaPoints=Math.max(0,Number(metaState.metaPoints||0)-cheatState.fragmentos);saveMeta(metaState)}
    cheatState=defaultCheatState();
    if(state.runInitialized){
      state.maxHp=60;state.hp=Math.min(state.hp,60);
      generateRunMap();updateTopBar();
    }
    msg='RESET CONCLUÍDO! Todos os cheats foram removidos e o jogo voltou ao padrão.';
    AudioFX.click();
  }else{
    AudioFX.debuff();
    openCheatModal(`<span style="color:#f87171;">Código desconhecido: "${code}"</span>`);
    return;
  }

  saveCheats();
  applyCheatVisuals();
  if(document.getElementById('screen-compendium').classList.contains('active'))renderCompendiumBody();
  if(document.getElementById('screen-deckbuilder').classList.contains('active'))renderDeckBuilder();
  if(document.getElementById('screen-stages').classList.contains('active'))renderStagesMap();
  openCheatModal(`<span style="color:#34d399;">${msg}</span>`);
}

let currentTipIdx=0;
function cycleMenuTip(){
  const b=document.getElementById('menu-tip-text');if(!b)return;b.classList.add('fading');
  setTimeout(()=>{currentTipIdx=(currentTipIdx+1)%MENU_TIPS.length;b.innerHTML=MENU_TIPS[currentTipIdx];b.classList.remove('fading')},450);
}
document.getElementById('menu-tip-text').innerHTML=MENU_TIPS[0];
setInterval(()=>{if(document.getElementById('screen-menu').classList.contains('active'))cycleMenuTip()},7500);

// ==========================================
// TEMAS VISUAIS, LAYOUTS DO MENU & CONFIGURAÇÕES
// ==========================================
const THEME_IDS=['noir','cover','cyber','nexus','manga','eclipse','toxic','inferno'];
const MENU_LAYOUT_IDS=['classic','cover','terminal','abyss'];
const THEME_PARTICLE_PALETTES={
  noir:['#c77dff','#ff384c','#e9d5ff'],
  cover:['#e879f9','#ff2a44','#c084fc'],
  cyber:['#38bdf8','#7dd3fc','#e0f2fe'],
  nexus:['#c084fc','#f0abfc','#e9d5ff'],
  manga:['#ffffff','#ff1e38','#94a3b8'],
  eclipse:['#fbbf24','#a855f7','#fef08a'],
  toxic:['#34d399','#10b981','#a7f3d0'],
  inferno:['#fb923c','#ff384c','#fde047']
};
function applyTheme(t){
  const valid=THEME_IDS.includes(t)?t:'noir';
  settings.theme=valid;
  THEME_IDS.forEach(k=>document.body.classList.remove(`theme-${k}`));
  document.body.classList.add(`theme-${valid}`);
  if(typeof renderMenuHero==='function')renderMenuHero(valid);
  if(typeof cosmicParticles!=='undefined')rebuildCosmicParticles();
}
function applyMenuLayout(l){
  const valid=MENU_LAYOUT_IDS.includes(l)?l:'cover';
  settings.menuLayout=valid;
  MENU_LAYOUT_IDS.forEach(k=>document.body.classList.remove(`menu-layout-${k}`));
  document.body.classList.add(`menu-layout-${valid}`);
}

function getSpeedFactor(){return settings.combatSpeed==='fast'?.45:1}
function openSettingsScreen(ret){AudioFX.click();settingsReturnScreen=ret||'screen-menu';syncSettingsUI();showScreen('screen-settings')}
function closeSettingsScreen(){AudioFX.click();showScreen(settingsReturnScreen);if(settingsReturnScreen==='screen-combat'&&state.combat)renderCombat()}
function setCfg(k,v){
  settings[k]=v;
  if(k==='theme')applyTheme(v);
  if(k==='menuLayout')applyMenuLayout(v);
  if(k==='heroArt'&&typeof renderMenuHero==='function')renderMenuHero(settings.theme);
  if(k==='soundEnabled')AudioFX.setEnabled(v);
  if(k==='volume')AudioFX.setMasterVolume(v/100);
  if(k==='musicEnabled')MusicPlayer.setEnabled(v);
  if(k==='musicVolume')MusicPlayer.setVolume(v);
  if(k==='musicCategory')MusicPlayer.setCategory(v);
  if(k==='censuraOn')state.censuraOn=v;
  if(k==='particles')rebuildCosmicParticles();
  if(k==='tutorialSpeed')syncTutorialSpeedButtons();
  saveSettings();
  if(k!=='volume'&&k!=='musicVolume')AudioFX.click();
  syncSettingsUI();
}
function syncSettingsUI(){
  MENU_LAYOUT_IDS.forEach(l=>{const el=document.getElementById(`cfg-layout-${l}`);if(el)el.classList.toggle('active-purple',(settings.menuLayout||'cover')===l)});
  THEME_IDS.forEach(t=>{const el=document.getElementById(`cfg-theme-${t}`);if(el)el.classList.toggle('active-purple',(settings.theme||'noir')===t)});
  ['image','vector'].forEach(v=>{const el=document.getElementById(`cfg-hero-${v}`);if(el)el.classList.toggle('active-purple',(settings.heroArt||'vector')===v)});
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

// ==========================================
// CANVAS COSMICO + EFEITOS VISUAIS + TENSAO 100%
// ==========================================
const cosmicCanvas=document.getElementById('cosmic-canvas'),cCtx=cosmicCanvas.getContext('2d'),fxCanvas=document.getElementById('fx-canvas'),fCtx=fxCanvas.getContext('2d');
let cosmicParticles=[],fxSlashes=[],fxBurstParticles=[],fxShockwaves=[],fxSparks=[],fxTensionMotes=[];
function resizeCanvases(){cosmicCanvas.width=fxCanvas.width=window.innerWidth;cosmicCanvas.height=fxCanvas.height=window.innerHeight}
window.addEventListener('resize',resizeCanvases);resizeCanvases();

function rebuildCosmicParticles(){
  cosmicParticles=[];
  const count=settings.particles==='off'?0:(settings.particles==='low'?28:78);
  const pal=THEME_PARTICLE_PALETTES[settings.theme||'noir']||THEME_PARTICLE_PALETTES.noir;
  for(let i=0;i<count;i++){
    cosmicParticles.push({
      x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,
      r:Math.random()*2.8+.9,vy:-(Math.random()*.58+.14),vx:(Math.random()-.5)*.38,
      alpha:Math.random()*.68+.22,phase:Math.random()*Math.PI*2,
      hue:pal[Math.floor(Math.random()*pal.length)]
    });
  }
}
rebuildCosmicParticles();

function spawnImpactRing(x,y,color='#c77dff',maxRadius=72){
  fxShockwaves.push({x,y,r:10,maxR:maxRadius,life:1,color,lw:4});
}
function spawnSlashFX(x,y,color='#ff384c',count=1){
  let sc=color,bc=color,ba=16,rs=1;
  if(settings.bloodLevel==='reduced'&&(color==='#ff2a44'||color==='#ff384c'||color==='#ff1e38')){sc='#e2e8f0';bc='#cbd5e1';ba=8}
  else if(settings.bloodLevel==='intense'&&color!=='#c77dff'&&color!=='#fde047'){ba=36;rs=1.45}
  for(let i=0;i<count;i++)fxSlashes.push({x:x+(Math.random()-.5)*42,y:y+(Math.random()-.5)*42,angle:(Math.random()*1.5-.75)-.45,len:180+Math.random()*75,life:1,color:sc});
  fxShockwaves.push({x,y,r:8,maxR:58+count*18,life:1,color:sc,lw:3.5});
  const sparkCount=8+count*5;
  for(let i=0;i<sparkCount;i++){
    const a=Math.random()*Math.PI*2,sp=Math.random()*11+5;
    fxSparks.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,color:i%3===0?'#ffffff':sc});
  }
  for(let i=0;i<ba;i++){const a=Math.random()*Math.PI*2,sp=Math.random()*7.5+2;fxBurstParticles.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp+(settings.bloodLevel==='intense'?1.2:0),r:(Math.random()*3.6+1.5)*rs,life:1,color:bc})}
}
function flashBloodVignette(){if(settings.bloodLevel==='reduced')return;const v=document.getElementById('blood-vignette');v.classList.add('flash');setTimeout(()=>v.classList.remove('flash'),280)}
function spawnOnomatopoeia(text,x,y,color='#ff384c'){const el=document.createElement('div');el.className='onomatopoeia';el.textContent=text;el.style.color=color;el.style.left=Math.max(40,Math.min(window.innerWidth-260,x-70))+'px';el.style.top=Math.max(60,Math.min(window.innerHeight-120,y-40))+'px';document.body.appendChild(el);setTimeout(()=>el.remove(),780)}
function triggerShake(heavy=false){if(!settings.screenShake)return;const s=document.getElementById('stage');s.classList.remove('shake-light','shake-heavy');void s.offsetWidth;s.classList.add(heavy?'shake-heavy':'shake-light')}

let tensionCalloutTimer=null;
function updateTension100Visuals(){
  const cb=state.combat;
  const inCombat=document.getElementById('screen-combat').classList.contains('active');
  const isMax=!!(cb&&inCombat&&cb.tension>=100);
  const stage=document.getElementById('stage');
  const vig=document.getElementById('tension-max-vignette');
  if(stage)stage.classList.toggle('tension-100-shake',isMax&&settings.screenShake);
  if(vig)vig.classList.toggle('active',isMax);
  if(cb){
    if(isMax&&!cb.wasTension100){
      cb.wasTension100=true;
      triggerTension100Banner();
    }else if(!isMax){
      cb.wasTension100=false;
    }
  }
}
function triggerTension100Banner(){
  const el=document.getElementById('tension-max-callout');
  if(!el)return;
  el.classList.remove('active');
  void el.offsetWidth;
  el.classList.add('active');
  AudioFX.limitBreak();
  const port=document.getElementById('player-portrait');
  if(port){
    const r=port.getBoundingClientRect();
    spawnImpactRing(r.left+r.width/2,r.top+r.height/2,'#c084fc',140);
    spawnImpactRing(r.left+r.width/2,r.top+r.height/2,'#ff2a44',195);
  }
  clearTimeout(tensionCalloutTimer);
  tensionCalloutTimer=setTimeout(()=>el.classList.remove('active'),2250);
}

function animLoop(){
  cCtx.clearRect(0,0,cosmicCanvas.width,cosmicCanvas.height);
  const cb=state&&state.combat;
  const rb=(cb&&(cb.limitBreakActive||cb.tension>=100))?2.5:1;
  const nowSec=performance.now()*0.002;
  for(const p of cosmicParticles){
    p.y+=p.vy*rb;p.x+=p.vx;
    if(p.y<-10){p.y=cosmicCanvas.height+10;p.x=Math.random()*cosmicCanvas.width}
    if(p.x<0)p.x=cosmicCanvas.width;if(p.x>cosmicCanvas.width)p.x=0;
    const twinkle=0.65+0.35*Math.sin(nowSec+p.phase);
    cCtx.save();cCtx.globalAlpha=p.alpha*twinkle;
    const col=(rb>1&&Math.random()>.4)?'#c084fc':p.hue;
    cCtx.fillStyle=col;cCtx.shadowColor=col;cCtx.shadowBlur=14;
    cCtx.beginPath();cCtx.arc(p.x,p.y,p.r,0,Math.PI*2);cCtx.fill();
    if(p.r>2.3){
      cCtx.globalAlpha=p.alpha*0.45*twinkle;
      cCtx.strokeStyle='#ffffff';cCtx.lineWidth=0.8;
      cCtx.beginPath();cCtx.moveTo(p.x-p.r*2,p.y);cCtx.lineTo(p.x+p.r*2,p.y);cCtx.moveTo(p.x,p.y-p.r*2);cCtx.lineTo(p.x,p.y+p.r*2);cCtx.stroke();
    }
    cCtx.restore();
  }

  // Particulas roxas caoticas ao redor do protagonista quando Tensao = 100%
  if(cb&&cb.tension>=100&&document.getElementById('screen-combat').classList.contains('active')){
    const pz=document.getElementById('player-portrait');
    if(pz){
      const r=pz.getBoundingClientRect();
      const cx=r.left+r.width/2,cy=r.top+r.height/2;
      for(let k=0;k<3;k++){
        const ang=Math.random()*Math.PI*2,dist=18+Math.random()*42,sp=1.8+Math.random()*4.2;
        const cols=['#c084fc','#a855f7','#e879f9','#ff2a44'];
        fxTensionMotes.push({
          x:cx+Math.cos(ang)*dist,y:cy+Math.sin(ang)*dist,
          vx:Math.cos(ang)*sp+(Math.random()-.5)*1.2,vy:Math.sin(ang)*sp-0.9,
          r:2+Math.random()*3.8,life:1,color:cols[Math.floor(Math.random()*cols.length)]
        });
      }
    }
  }

  fCtx.clearRect(0,0,fxCanvas.width,fxCanvas.height);
  for(let i=fxTensionMotes.length-1;i>=0;i--){
    const m=fxTensionMotes[i];
    fCtx.save();fCtx.globalAlpha=m.life*0.92;fCtx.fillStyle=m.color;fCtx.shadowColor=m.color;fCtx.shadowBlur=14;
    fCtx.beginPath();fCtx.arc(m.x,m.y,m.r*m.life,0,Math.PI*2);fCtx.fill();fCtx.restore();
    m.x+=m.vx;m.y+=m.vy;m.vx*=0.98;m.vy*=0.98;m.life-=0.032;if(m.life<=0)fxTensionMotes.splice(i,1);
  }
  for(let i=fxShockwaves.length-1;i>=0;i--){
    const w=fxShockwaves[i];
    fCtx.save();fCtx.globalAlpha=w.life*0.75;fCtx.strokeStyle=w.color;fCtx.shadowColor=w.color;fCtx.shadowBlur=16;fCtx.lineWidth=w.lw*w.life;
    fCtx.beginPath();fCtx.arc(w.x,w.y,w.r,0,Math.PI*2);fCtx.stroke();fCtx.restore();
    w.r+=(w.maxR-w.r)*0.16;w.life-=0.055;if(w.life<=0)fxShockwaves.splice(i,1);
  }
  for(let i=fxSlashes.length-1;i>=0;i--){
    const s=fxSlashes[i];fCtx.save();fCtx.translate(s.x,s.y);fCtx.rotate(s.angle);fCtx.globalAlpha=s.life;
    fCtx.strokeStyle=s.color;fCtx.shadowColor=s.color;fCtx.shadowBlur=22;fCtx.lineWidth=8*s.life;
    fCtx.beginPath();fCtx.moveTo(-s.len/2,0);fCtx.lineTo(s.len/2,0);fCtx.stroke();
    fCtx.strokeStyle='#fff';fCtx.lineWidth=2.8*s.life;
    fCtx.beginPath();fCtx.moveTo(-s.len*.44,0);fCtx.lineTo(s.len*.44,0);fCtx.stroke();fCtx.restore();
    s.life-=.062;if(s.life<=0)fxSlashes.splice(i,1);
  }
  for(let i=fxSparks.length-1;i>=0;i--){
    const sp=fxSparks[i];fCtx.save();fCtx.globalAlpha=sp.life;fCtx.strokeStyle=sp.color;fCtx.shadowColor=sp.color;fCtx.shadowBlur=8;fCtx.lineWidth=2*sp.life;
    fCtx.beginPath();fCtx.moveTo(sp.x,sp.y);fCtx.lineTo(sp.x-sp.vx*1.8,sp.y-sp.vy*1.8);fCtx.stroke();fCtx.restore();
    sp.x+=sp.vx;sp.y+=sp.vy;sp.vx*=0.91;sp.vy*=0.91;sp.life-=0.065;if(sp.life<=0)fxSparks.splice(i,1);
  }
  for(let i=fxBurstParticles.length-1;i>=0;i--){
    const b=fxBurstParticles[i];fCtx.globalAlpha=b.life;fCtx.fillStyle=b.color;
    fCtx.beginPath();fCtx.arc(b.x,b.y,b.r*b.life,0,Math.PI*2);fCtx.fill();
    b.x+=b.vx;b.y+=b.vy;b.vx*=.94;b.vy*=.94;if(settings.bloodLevel==='intense')b.vy+=.14;b.life-=.045;if(b.life<=0)fxBurstParticles.splice(i,1);
  }
  requestAnimationFrame(animLoop);
}

let currentCompTab='cards';
let enemyCompendiumChapter=1;
function openCompendium(){AudioFX.click();if(tutorialState.active)cleanupTutorialOverlay();showScreen('screen-compendium');switchCompTab('cards')}
function switchCompTab(tab){AudioFX.click();currentCompTab=tab;['cards','enemies','memories','meta','achievements','log'].forEach(t=>{const el=document.getElementById(`tab-btn-${t}`);if(el)el.classList.toggle('active',tab===t)});renderCompendiumBody()}
function setEnemyCompendiumChapter(ch){AudioFX.click();enemyCompendiumChapter=Math.max(1,Math.min(3,Number(ch)||1));renderCompendiumBody()}

function renderCompendiumBody(){
  const body=document.getElementById('comp-body');
  if(currentCompTab==='cards'){
    body.innerHTML=`<h3 style="margin-top:0;color:#fff;letter-spacing:1px;">Sistema de Energia, Forçar Aura &amp; Raridades</h3><div class="types-explain-grid"><div class="type-explain-card" style="border-color:#fbbf24;"><strong style="color:#fde047;">${vi('lightning',16)} Energia Rigorosa (Máx. 5/Turno)</strong>Nenhuma carta de <strong>custo 0</strong> causa dano. Ganhos de energia são limitados a 5/turno (salvo Limit Break). Recompensas normais: 60% Comum / 30% Incomum / 10% Rara.</div><div class="type-explain-card" style="border-color:#c77dff;"><strong style="color:#e9d5ff;">${vi('aura',16)} Forçar Aura (4 → 6 → 9 HP)</strong>Funciona <strong>apenas em cartas de Aura</strong>! Custa 4, 6 e 9 HP por Energia faltante no turno e reseta no turno seguinte.</div><div class="type-explain-card" style="border-color:#34d399;"><strong style="color:#a7f3d0;">${vi('cleaver',16)} Aprimoramentos (+) &amp; Deck Enxuto</strong>Cartas base são enxutas; evoluções (+) dão saltos decisivos. Pós-combate escolha entre Carta, Aprimorar ou +22 Créditos (recomendado até 14 cartas).</div><div class="type-explain-card" style="border-color:#cbd5e1;"><strong style="color:#fda4af;">${vi('cleaver',16)} Cutelo &amp; Sangramento (Máx. 15)</strong>Execuções em Cadeia (35% HP) dão +1 Carta sempre e +1 Energia (máx. 1x/turno). Sangramento é limitado a 15 acúmulos.</div><div class="type-explain-card" style="border-color:#dc2626;"><strong style="color:#fecaca;">${vi('fire',16)} Raiva &amp; Surto (1x/Turno)</strong>Surto aos 50% (+1 En, +2 Força) é limitado a 1x/turno. Aos 100%, Limit Break dá +1 En e <strong>CUTHER MEATER</strong> (22 dano).</div><div class="type-explain-card" style="border-color:#f59e0b;"><strong style="color:#fde68a;">${vi('alert',16)} Limites &amp; Especiais</strong>Máx. <strong>5x/turno</strong> e <strong>10x/fase</strong> por carta. Vida (5%–10%/turno) e Supremas (1,5%/turno, 1x/turno).</div></div>`;
    [{key:'Comum',color:'#94a3b8',desc:'1 ponto na montagem (máx. 2 cópias; custo 0 máx. 1). Chance base: 60%.'},{key:'Incomum',color:'#38bdf8',desc:'2 pontos na montagem (máx. 1 cópia). Chance: 30% normal / 70% Elite.'},{key:'Rara',color:'#f59e0b',desc:'3 pontos na montagem (máx. 1 cópia). Chance: 10% normal / 30% Elite.'},{key:'Vital (5%–10% Fim de Turno)',color:'#10b981',desc:'5% a 10% de chance por fim de turno (escala com HP perdido).'},{key:'Aura Suprema (1,5% • 1x/Turno)',color:'#fde047',desc:'1,5% de chance por fim de turno (custo 1; máx. 1 uso por turno).'},{key:'Secreta / Limit Break',color:'#ff384c',desc:'Liberada ao atingir 100% de Tensão.'},{key:'Status (Debuff)',color:'#78716c',desc:'Debuffs dos inimigos.'}].forEach(r=>{
      const list=Object.values(CARD_DB).filter(c=>c.rarity===r.key);if(!list.length)return;
      const sec=document.createElement('div');sec.className='rarity-section';
      sec.innerHTML=`<div class="rarity-heading" style="color:${r.color};"><span>${r.key}</span><span class="rarity-pill" style="border-color:${r.color};font-size:.7rem;">${list.length} carta(s)</span><span style="font-size:.76rem;color:#94a3b8;font-weight:500;">— ${r.desc}</span></div>`;
      const grid=document.createElement('div');grid.className='comp-cards-grid';
      list.forEach(t=>{
        const ce=renderCardElement(makeCardInstance(t.id),false);
        if(!isCardUnlocked(t.id)){
          ce.style.opacity='.45';ce.style.filter='grayscale(.8)';
          const u=META_UNLOCKS.find(x=>x.type==='card'&&x.targetId===t.id);
          const reqTxt=t.chapterRequired?`Cap. ${t.chapterRequired} • ${t.fragmentCost} Frag.`:`${u?u.points:0} Frag.`;
          const lk=document.createElement('div');lk.style.cssText='position:absolute;bottom:24px;left:50%;transform:translateX(-50%);background:#000;border:1px solid #f59e0b;color:#fde047;font-size:.56rem;font-weight:900;padding:2px 6px;z-index:6;white-space:nowrap;';
          lk.textContent=`BLOQUEADA (${reqTxt})`;ce.appendChild(lk);
        }
        grid.appendChild(ce);
      });
      sec.appendChild(grid);body.appendChild(sec);
    });
  }else if(currentCompTab==='enemies'){
    body.innerHTML='';
    const visibleEnemies=ENEMIES_COMPENDIUM.filter(e=>(e.chapters||[1]).includes(enemyCompendiumChapter));
    const chapDesc={
      1:'Capítulo 1 — Portão Sul & Cobertura: linhas externas e guarda de Finn.',
      2:'Capítulo 2 — Arquivo Central (Setor 9): parte da guarda do Cap. 1 + Drones Arquivistas, GUARDIÃO-09 e Diretor Vorne.',
      3:'Capítulo 3 — Projeto NEXUS: apenas remanescentes do Cap. 2 + Carcaças NEXUS, MIMIC e O Protótipo.'
    }[enemyCompendiumChapter]||'';
    const filterBar=document.createElement('div');
    filterBar.className='enemy-chapter-filters';
    filterBar.innerHTML=`<div class="comp-tabs">${[1,2,3].map(n=>`<button class="comp-tab ${enemyCompendiumChapter===n?'active':''}" onclick="setEnemyCompendiumChapter(${n})">${vi(n===1?'sword':(n===2?'database':'aura'),14)} Inimigos Capítulo ${n}</button>`).join('')}</div><span style="font-size:.77rem;color:#cbd5e1;font-weight:700;">${chapDesc} (${visibleEnemies.length} tipos)</span>`;
    body.appendChild(filterBar);

    const classOrder=['Comum','Incomum','Apoio','Especialista','Mini Elite','Elite','Secreto','Boss'];
    const classDesc={
      'Comum':'Unidades básicas encontradas logo nas primeiras paragens.',
      'Incomum':'Combatentes agressivos que surgem a partir da 2ª paragem.',
      'Apoio':'Nunca causam dano direto ao jogador: protegem, curam ou fortalecem aliados, ou aplicam debuffs e fogem.',
      'Especialista':'Atiradores, químicos e tropa de choque de alto risco nas paragens médias/finais.',
      'Mini Elite':'Subchefes pesados que guardam atalhos e recompensas.',
      'Elite':'Encontros fixos (Paragem 8) e opcionais (Paragem 9B) que garantem Relíquias Raras.',
      'Secreto':'Anomalias raríssimas (~3,5%) quase no nível de Boss. Concedem recompensas máximas se derrotadas!',
      'Boss':'Encontro fixo final do capítulo (Paragem 10).'
    };
    classOrder.forEach(cls=>{
      const list=visibleEnemies.filter(e=>e.enemyClass===cls);if(!list.length)return;
      const info=ENEMY_CLASS_INFO[cls]||{cls:'cls-comum'};
      const sec=document.createElement('div');sec.className='rarity-section';
      sec.innerHTML=`<div class="rarity-heading"><span class="enemy-class-badge ${info.cls}" style="font-size:.78rem;padding:3px 10px;">${cls}</span><span style="font-size:.78rem;color:#94a3b8;font-weight:500;">— ${classDesc[cls]}</span></div><div class="enemies-comp-grid">${list.map(e=>`<div class="enemy-comp-box"><div class="e-pic">${getEnemySVG(e.kind)}</div><div><span class="enemy-class-badge ${info.cls}">${e.enemyClass}</span><h4>${e.name}</h4><span style="font-size:.72rem;font-weight:800;color:#fda4af;">${e.tier}</span><p>${e.desc}</p></div></div>`).join('')}</div>`;
      body.appendChild(sec);
    });
  }else if(currentCompTab==='achievements'){
    const visibleAch=ACHIEVEMENTS.filter(a=>!a.hidden||isAchievementUnlocked(a));
    const unlockedCount=visibleAch.filter(a=>isAchievementUnlocked(a)).length;
    body.innerHTML=`<div class="meta-stats-row"><div class="meta-pill">${vi('trophy',15)} Conquistas: <span style="color:#fde047;">${unlockedCount}/${visibleAch.length}</span></div><div class="meta-pill">Capítulo mais avançado: <span style="color:#38bdf8;">${getEffectiveMaxChapter()}/3</span></div><div class="meta-pill">Vitórias: Cap.1 (${metaState.chapterWins[1]||0}) • Cap.2 (${metaState.chapterWins[2]||0}) • Cap.3 (${metaState.chapterWins[3]||0})</div></div><div class="achievement-grid">${visibleAch.map(a=>{const ok=isAchievementUnlocked(a);const burroCls=(a.id==='ate_me_dao_burro'&&ok)?'hidden-burro':'';return `<div class="achievement-card ${ok?'unlocked':'locked'} ${burroCls}"><div class="achievement-icon">${ok?getAchVectorIcon(a,24):vi('lock',22)}</div><div><h4>${a.name}</h4><p>${a.desc}</p><span>${ok?'CONQUISTADA':'POR CONQUISTAR'}</span></div></div>`}).join('')}</div>`;
  }else if(currentCompTab==='memories'){
    const vistas=Cutscenes.seen();
    const cuts=Object.entries(Cutscenes.list).map(([id,c])=>vistas[id]?`<div class="memory-card"><h4>${vi('eye',14)} ${c.name}</h4><button class="btn-top" onclick="Cutscenes.play('${id}')">▶ Assistir</button></div>`:`<div class="memory-card locked"><h4>${vi('lock',14)} ??????</h4><p>Bloqueada — assista uma vez na história.</p></div>`).join('');
    const textos=MEMORY_ARCHIVE.map(m=>{const ok=isMemoryUnlocked(m.id);return `<div class="memory-card ${ok?'':'locked'}"><h4>${ok?vi('eye',14):vi('lock',14)} ${m.title}</h4><p>${ok?m.text:`Bloqueada — <strong>${m.cost} Fragmentos de Memória</strong>.`}</p></div>`}).join('');
    body.innerHTML=`<h3 style="margin:0 0 10px;color:#e9d5ff;">Cutscenes</h3><div class="memory-grid">${cuts}</div><h3 style="margin:14px 0 10px;color:#e9d5ff;">Memórias de Lia</h3><div class="memory-grid">${textos}</div>`;
  }else if(currentCompTab==='meta'){
    const nonMemUnlocks=META_UNLOCKS.filter(u=>u.type!=='memory');
    const unlockedCount=nonMemUnlocks.filter(u=>u.type==='card'?isCardUnlocked(u.targetId):isRelicUnlocked(u.targetId)).length;
    const unHtml=nonMemUnlocks.map(u=>{
      const ok=u.type==='card'?isCardUnlocked(u.targetId):isRelicUnlocked(u.targetId);
      const reqStr=u.chapterRequired?`Cap. ${u.chapterRequired} + ${u.points} Frag.`:`${u.points} Frag.`;
      return `<div class="summary-item" style="border-color:${ok?'#10b981':'#334155'};opacity:${ok?1:.62};">${ok?vi('check',15):vi('lock',15)} <span><strong>${u.label}</strong> (${ok?'Desbloqueado':reqStr})</span></div>`;
    }).join('');
    body.innerHTML=`<div class="meta-stats-row"><div style="display:flex;gap:10px;flex-wrap:wrap;"><div class="meta-pill">${vi('star',15)} Fragmentos de Memória: <span style="color:#fde047;">${metaState.metaPoints}</span></div><div class="meta-pill">${vi('skull',15)} Invasões: ${metaState.runsPlayed}</div><div class="meta-pill">${vi('crown',15)} Vitórias: ${metaState.wins}</div></div><button class="btn-top active-censura" onclick="openResetMetaModal()">${vi('trash',14)} Resetar Dados (Memórias &amp; Cartas)</button></div><h3 style="margin:12px 0 10px;color:#fde68a;">Desbloqueios de Arsenal (${unlockedCount}/${nonMemUnlocks.length})</h3><div class="summary-grid" style="margin:0;">${unHtml}</div>`;
  }else{
    const activeCheats=getActiveCheatsList();
    body.innerHTML=`<div class="changelog-entry"><h4>v3.2.0 — Evolução do Butcher • Fase 1</h4><ul><li><strong>Árvore de evolução permanente:</strong> três especializações exclusivas por invasão — Sangue, Aura e Raiva — com cinco habilidades desbloqueáveis em cada árvore.</li><li><strong>Progressão híbrida:</strong> desbloqueios permanentes são preservados entre invasões; melhorias temporárias são escolhidas após cada dois combates vencidos.</li><li><strong>Especialização única:</strong> o jogador seleciona uma árvore para a próxima invasão e não pode misturar árvores durante a mesma partida.</li><li><strong>Consequências da derrota:</strong> melhorias e especialização temporárias são reiniciadas; habilidades permanentes e Fragmentos de Memória são preservados.</li><li><strong>Compatibilidade de gravações:</strong> saves antigos recebem valores padrão para o novo sistema. Os Fragmentos de Memória continuam a contar para os desbloqueios anteriores; a evolução utiliza saldo reservado separado.</li></ul></div><div class="changelog-entry"><h4>v3.1.3 — Abertura Cinematográfica • Volume 1</h4><ul><li><strong>Nova cutscene de abertura:</strong> ao iniciar o jogo, surge um ecrã preto com apenas o botão INICIAR; depois começa uma sequência cinematográfica antes do menu principal.</li><li><strong>Narrativa sem narrador:</strong> contexto apresentado através de cenários animados, frases curtas no ecrã, alertas visuais e ambiente misterioso, sem revelar detalhes importantes da história.</li><li><strong>Transição para o menu:</strong> o título BAURA BUTCHER — VOLUME 1 aparece no final e desaparece num fade suave para revelar o menu.</li></ul></div><div class="changelog-entry"><h4>v3.1.2 — Capa Vol. 1 padrão, Tutorial de Efeitos &amp; Ecrã Inteiro</h4><ul><li><strong>Capa Vol. 1 como padrão:</strong> novo início usa automaticamente a estrutura Capa Vol. 1; as outras estruturas continuam disponíveis nas Configurações.</li><li><strong>Tutorial animado de Efeitos:</strong> nova entrada na Central de Treinamento para aprender buffs, debuffs, sangramento, fraqueza, vulnerabilidade, contaminação, força e bloqueio.</li><li><strong>Atalho de ecrã inteiro:</strong> ícone pequeno e discreto no canto superior direito do menu, com alternância para entrar e sair do modo ecrã inteiro.</li></ul></div><div class="changelog-entry"><h4>v3.0 — Reformulação Visual, Menu Estrutural, Tensão 100% &amp; Drag Corrigido</h4><ul><li><strong>Protagonista &amp; Tema Capa Original:</strong> expressão feroz com olheiras profundas; no tema Rubro usa <em>imagens/BAURA.png</em>; título em vermelho e roxo.</li><li><strong>Tensão 100% Caótica:</strong> mensagem gigante animada, tremor contínuo e partículas roxas emanando do protagonista.</li><li><strong>Estrutura padrão:</strong> Capa Vol. 1 passa a ser o layout inicial do menu, mantendo as restantes opções nas Configurações.</li><li><strong>3 Novos Temas Estruturais de Menu:</strong> Capa Vol. 1, Dossiê Setor 9 e Altar NEXUS nas Configurações.</li><li><strong>Planos de Fundo por Capítulo:</strong> cenários exclusivos para Capítulo 1, 2 e 3 + 26 inimigos redesenhados.</li><li><strong>Deckbuilder Clean &amp; Drag Preciso:</strong> montagem minimalista e intuitiva; removida a seta e corrigido alinhamento 1:1 da carta no cursor.</li></ul></div><div class="log-adm-footer"><span style="font-size:.74rem;color:#64748b;">Versão v3.2.0 • Evolução do Butcher</span><button class="btn-only-adm" onclick="openCheatModal()">ONLY ADM</button></div>`;
  }
}

let state={currentChapter:1,selectedPreset:'custom',hp:60,maxHp:60,deck:[],inventory:[],relics:[],starterDeckBuilt:false,starterRelicPicked:true,baseAlert:false,finnWeakened:false,credits:0,censuraOn:false,currentStep:0,lastCompletedNodeId:null,completedNodes:[],crossedListIds:[],runEncounters:{},runMapCols:[],runObjectivesUsed:0,runInitialized:false,metaAwarded:false,evolutionRun:null,stats:{cardsPlayed:0,totalDamage:0,enemiesKilled:0,elitesKilled:0,secretsKilled:0,chainExecutions:0,limitBreaks:0,forcedAuraCount:0,bossDamageTaken:0,playerDamageTaken:0},combat:null};
let uidCounter=1;
function makeCardInstance(id,upgraded=false){return{uid:uidCounter++,id,upgraded}}
function buildStarterDeck(){return[makeCardInstance('corte_cutelo'),makeCardInstance('corte_cutelo'),makeCardInstance('investida_brutal'),makeCardInstance('investida_brutal'),makeCardInstance('atadura_apertada'),makeCardInstance('despertar_aura'),makeCardInstance('olhar_assassino')]}
function getCardBuild(tpl){if(!tpl)return'sangue';if(tpl.build)return tpl.build;if(tpl.type==='aura'||tpl.type==='supreme')return'aura';if(tpl.type==='rage')return'raiva';return'sangue'}
function getCardDeckPointCost(tpl){if(!tpl)return 1;if(tpl.rarity==='Rara')return 3;if(tpl.rarity==='Incomum')return 2;return 1}
function isDamageCard(id){const t=CARD_DB[id];return !!(t&&(t.dmg!==undefined||t.tensionDmgRatio||t.barrierDmgBonus||t.spendBarrierDmgMult))}
function getChapterListTargets(ch=state.currentChapter){return LIST_TARGETS_BY_CHAPTER[Number(ch)||1]||LIST_TARGETS_BY_CHAPTER[1]}

function getDeckResonance(deckList){
  let s=0,a=0,r=0;
  deckList.forEach(item=>{
    const id=typeof item==='string'?item:item.id;
    const b=getCardBuild(CARD_DB[id]);
    if(b==='sangue')s++;else if(b==='aura')a++;else if(b==='raiva')r++;
  });
  const minDominant=Math.max(3,Math.ceil(deckList.length*0.45));
  if(s>=minDominant&&s>=a+2&&s>=r+2)return{key:'sangue',name:'Estilo Sangue: Instinto Hemorrágico',counts:{s,a,r},desc:'1º ataque físico do turno aplica +1 Sangramento. Execuções em Cadeia dão +1 Força permanente no combate.'};
  if(a>=minDominant&&a>=s&&a>=r+1)return{key:'aura',name:'Estilo Aura: Vórtice Estelar',counts:{s,a,r},desc:'Inicia combates com +3 Barreira. Só sofre Exaustão por Aura se sua Barreira for menor que 8.'};
  if(r>=minDominant&&r>=a+1&&r>=s)return{key:'raiva',name:'Estilo Raiva: Fervor Sanguíneo',counts:{s,a,r},desc:'Inicia combates com +15% Tensão. A 1ª vez no combate que perder HP no seu turno ganha +1 Energia.'};
  return{key:'hibrido',name:'Estilo Híbrido: Versatilidade Brutal',counts:{s,a,r},desc:'Turno 1 de todo combate: compra +1 Carta extra e ganha +4 de Bloqueio.'};
}

function clearDragArtifacts(){
  document.body.classList.remove('is-dragging-card');
  document.querySelectorAll('.drag-card-ghost').forEach(x=>x.remove());
  document.querySelectorAll('.card.dragging-source').forEach(x=>x.classList.remove('dragging-source'));
  document.querySelectorAll('.enemy-card.drag-hover').forEach(x=>x.classList.remove('drag-hover'));
  const arena=document.getElementById('combat-arena');if(arena)arena.classList.remove('drop-ready');
  const pz=document.getElementById('player-zone');if(pz)pz.classList.remove('drop-ready-self');
}

const INGAME_SCREENS=['screen-chapters','screen-stages','screen-combat','screen-reward','screen-event','screen-boss-end'];
function showScreen(id){
  clearDragArtifacts();
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));document.getElementById(id).classList.add('active');
  const topbar=document.getElementById('topbar'),hudGroup=document.getElementById('ingame-hud-group');
  if(id==='screen-menu'||id==='screen-evolution'){
    topbar.classList.add('hidden');hudGroup.classList.remove('visible');
    renderArenaBackground(0);
  }else{
    topbar.classList.remove('hidden');
    const showInGame=INGAME_SCREENS.includes(id);
    hudGroup.classList.toggle('visible',showInGame);
    if(showInGame){
      if(!state.runInitialized&&!tutorialState.active)initChapter1Run(state.currentChapter||1);
      updateTopBar();
    }
    if(id==='screen-stages'||id==='screen-combat'||id==='screen-reward'||id==='screen-event'||id==='screen-boss-end'){
      renderArenaBackground(state.currentChapter||1);
    }else{
      renderArenaBackground(0);
    }
  }
  updateTension100Visuals();
}
function handleTopBack(){
  if(deckTutorialState.active){closeDeckBuilderTutorial();showScreen('screen-chapters');return}
  AudioFX.click();if(tutorialState.active){exitTutorial();return}
  const active=document.querySelector('.screen.active'),id=active?active.id:'screen-menu';
  if(id==='screen-settings'){closeSettingsScreen();return}
  if(id==='screen-compendium'||id==='screen-chapters'||id==='screen-gameover'){showScreen('screen-menu');return}
  if(id==='screen-deckbuilder'){showScreen('screen-chapters');return}
  if(id==='screen-stages'){showScreen('screen-chapters');return}
  if(id==='screen-combat'){openAbandonCombatModal();return}
  if(id==='screen-reward'){skipReward();return}
  if(id==='screen-event'||id==='screen-boss-end'){openAbandonCombatModal();return}
  showScreen('screen-menu');
}
function openAbandonCombatModal(){
  document.getElementById('modal-title').innerHTML=`${vi('alert',18)} Abandonar Invasão?`;
  document.getElementById('modal-body').innerHTML=`<div style="text-align:center;max-width:460px;padding:8px;"><p style="color:#cbd5e1;line-height:1.5;margin-top:0;">Você não pode recuar sem perder a invasão atual.</p><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:16px;"><button class="btn-top" style="padding:10px 18px;" onclick="closeModal()">Continuar</button><button class="btn-primary" style="padding:10px 20px;font-size:.86rem;" onclick="closeModal();state.combat=null;state.runInitialized=false;hideBossBanner();updateTension100Visuals();showScreen('screen-menu')">Desistir da Run</button></div></div>`;
  document.getElementById('modal-overlay').classList.add('active');
}
function hideBossBanner(){
  const b=document.getElementById('boss-phase-banner');if(b){b.classList.remove('active');b.innerHTML=''}
  const o=document.getElementById('combat-objective-bar');if(o){o.className='combat-objective-bar';o.innerHTML=''}
}
function updateTopBar(){
  document.getElementById('top-hp-val').textContent=`${state.hp}/${state.maxHp}`;
  const td=document.getElementById('top-deck');
  document.getElementById('top-deck-val').textContent=`Deck: ${state.deck.length}/14`;
  if(td)td.classList.toggle('over-cap',state.deck.length>RECOMMENDED_MAX_DECK);
  document.getElementById('top-credits-val').textContent=`${state.credits}`;
  const listLabel=Number(state.currentChapter||1)===1?'A Lista':'Registros';
  document.getElementById('top-list-val').textContent=`${listLabel} (${state.crossedListIds.length}/4)`;
  const mc=document.getElementById('map-credits-val');if(mc)mc.textContent=`${state.credits}`;
  const mi=document.getElementById('map-inv-val');if(mi)mi.textContent=`${state.inventory.length}/6`;
  const bm=document.getElementById('btn-map-market');if(bm)bm.classList.toggle('has-funds',state.credits>=30);
  document.getElementById('top-alert').style.display=state.baseAlert?'flex':'none';
  const rBar=document.getElementById('top-relics');rBar.innerHTML='';
  if(INGAME_SCREENS.includes(document.querySelector('.screen.active')?.id)){
    state.relics.forEach(rId=>{const r=RELIC_DB[rId];if(!r)return;const d=document.createElement('div');d.className='relic-badge';if(r.tier==='rara')d.style.borderColor='#f59e0b';d.innerHTML=vi(r.icon,18);d.addEventListener('mouseenter',e=>showTooltip(e,`<div style="display:flex;align-items:center;gap:6px;">${vi(r.icon,16)}<strong>${r.name}</strong></div>${r.desc}`));d.addEventListener('mouseleave',hideTooltip);rBar.appendChild(d)});
  }
}
document.getElementById('top-deck').addEventListener('click',()=>{if(!tutorialState.active&&state.deck.length>0)openDeckModal('Seu Baralho Completo',state.deck)});

function getActiveMapCols(){
  const cols=(state.runMapCols&&state.runMapCols.length)?state.runMapCols:MAP_COLS;const ch=Number(state.currentChapter||1);if(ch===1)return cols;
  const labels=ch===2?{'Portão Sul':'Acesso de Serviço','Doca de Carga':'Recepção de Materiais','Guarita Leste':'Posto de Segurança','Pátio Externo':'Pátio de Carga','Corredor Norte':'Arquivo Norte','Ala de Contenção':'Arquivo Selado','Passarela Leste':'Passarela de Dados','Câmara Química':'Câmara de Conservação','Dutos de Vapor':'Condutas Técnicas','Galeria de Tiro':'Galeria de Segurança','Posto Avançado':'Posto de Auditoria','Corredor da Névoa':'Corredor de Dados','Arsenal Pesado':'Depósito de Evidências','Ala dos Zelotes':'Ala de Segurança','Bloco de Triagem':'Triagem de Registos','Cela Armada':'Cela de Arquivo','Bloco Blindado':'Núcleo de Contenção','Antessala':'Sala de Conselho','Canil Blindado':'Câmara de Custódia','Cobertura Final':'Gabinete de Vorne'}:{'Portão Sul':'Elevador Subterrâneo','Doca de Carga':'Cais de Amostras','Guarita Leste':'Controlo Biométrico','Pátio Externo':'Átrio de Descontaminação','Corredor Norte':'Corredor NEXUS','Ala de Contenção':'Câmara de Testes','Passarela Leste':'Passarela Neural','Câmara Química':'Laboratório de Síntese','Dutos de Vapor':'Condutas Criogénicas','Galeria de Tiro':'Galeria de Observação','Posto Avançado':'Posto de Calibração','Corredor da Névoa':'Corredor de Memórias','Arsenal Pesado':'Arsenal Experimental','Ala dos Zelotes':'Ala de Protótipos','Bloco de Triagem':'Triagem Genética','Cela Armada':'Câmara de Suspensão','Bloco Blindado':'Câmara de Adaptação','Antessala':'Pré-Câmara NEXUS','Canil Blindado':'Câmara de Contenção II','Cobertura Final':'Núcleo NEXUS'};
  return cols.map(col=>col.map(n=>{
    const copy={...n};
    const base=copy.name.replace(/^\d+[A-Z]?\. /,'');
    if(labels[base])copy.name=copy.name.replace(base,labels[base]);
    if(copy.isBossNode){copy.type='BOSS FIXO';copy.enemiesTxt=ch===2?'DIRETOR VORNE (2 Fases)':'O PROTÓTIPO (2 Fases)'}
    if(copy.mandatoryElite){copy.type=ch===2?'ELITE FIXO: GUARDIÃO-09':'ELITE FIXO: MIMIC'}
    if(copy.optionalElite){copy.enemiesTxt=ch===2?'K-9X + Especialista (Relíquia Rara)':'GUARDIÃO-09 + Especialista (Relíquia Rara)'}
    return copy;
  }));
}
function findMapNode(id){for(const col of getActiveMapCols()){const f=col.find(n=>n.id===id);if(f)return f}return null}
function pickFrom(arr){return arr[Math.floor(Math.random()*arr.length)]}
function randInt(min,max){return Math.floor(Math.random()*(max-min+1))+min}

const ALL_NON_BOSS_ENEMIES=['patrol','shooter','brute','archivist_drone','assassin','zealot','lacerator','nexus_husk','coward','shielder','medic','saboteur','sniper','pyro','shock_trooper','warden','executioner','giant','cyborg_hound','guardian09','mimic','reaper_zero','crimson_twin'];
const ALL_ELITE_ENEMIES=['giant','cyborg_hound','guardian09','mimic'];

function getChapterEnemyPools(ch){
  if(ch===2){
    return{
      comuns:['archivist_drone','patrol'],
      incomuns:['lacerator'],
      apoios:['coward','shielder','medic','saboteur'],
      especialistas:['sniper','pyro','shock_trooper'],
      miniElites:['warden','executioner'],
      elite8A:'guardian09',
      elite9B:'cyborg_hound',
      boss:'vorne'
    };
  }
  if(ch===3){
    return{
      comuns:['archivist_drone'],
      incomuns:['nexus_husk','lacerator'],
      apoios:['shielder','saboteur'],
      especialistas:['sniper','shock_trooper'],
      miniElites:['warden'],
      elite8A:'mimic',
      elite9B:'guardian09',
      boss:'prototype'
    };
  }
  return{
    comuns:['patrol','shooter','brute'],
    incomuns:['assassin','zealot','lacerator'],
    apoios:['coward','shielder','medic','saboteur'],
    especialistas:['sniper','pyro','shock_trooper'],
    miniElites:['warden','executioner'],
    elite8A:'giant',
    elite9B:'cyborg_hound',
    boss:'finn'
  };
}

function rollSquadForStep(step,allowSecret=false,chapter=state.currentChapter){
  if(cheatState.eliteMode){
    const cnt=step>=5?2:1;
    const sq=[];for(let i=0;i<cnt;i++)sq.push(pickFrom(ALL_ELITE_ENEMIES));
    return{squad:sq,secret:false};
  }
  if(cheatState.randomMode){
    const cnt=(step>=2&&Math.random()<.45)?3:2;
    const sq=[];for(let i=0;i<cnt;i++)sq.push(pickFrom(ALL_NON_BOSS_ENEMIES));
    return{squad:sq,secret:false};
  }
  if(allowSecret&&Math.random()<0.035){
    const sKind=Math.random()<.5?'reaper_zero':'crimson_twin';
    return{squad:[sKind],secret:true};
  }
  const p=getChapterEnemyPools(Number(chapter||1));
  if(step===0){
    const a=pickFrom(p.comuns);
    const alt=p.comuns.filter(x=>x!==a||Math.random()<.45);
    const b=alt.length?pickFrom(alt):a;
    return{squad:[a,b],secret:false};
  }
  if(step===1){
    const pool=Math.random()<.5?p.comuns:[...p.incomuns,...p.apoios.slice(0,2)];
    return{squad:[pickFrom(p.comuns),pickFrom(pool)],secret:false};
  }
  if(step===2){
    const front=[...p.comuns,...p.incomuns];
    const lead=pickFrom(front),mid=pickFrom(front);
    const sup=(p.apoios.includes('coward')&&Math.random()<.55)?'coward':pickFrom(p.apoios);
    return{squad:[lead,mid,sup],secret:false};
  }
  if(step===4)return{squad:[pickFrom([...p.incomuns,...p.especialistas]),pickFrom([...p.apoios,...p.incomuns])],secret:false};
  if(step===5)return{squad:[pickFrom(p.especialistas),pickFrom([...p.incomuns,...p.apoios])],secret:false};
  if(step===6)return{squad:[pickFrom(p.especialistas),pickFrom(p.incomuns),pickFrom([...p.apoios,...p.comuns])],secret:false};
  if(step===40)return{squad:[pickFrom(p.miniElites),pickFrom([...p.comuns,...p.apoios])],secret:false};
  return{squad:[pickFrom(p.comuns),pickFrom(p.comuns)],secret:false};
}

function generateRunMap(){
  const ch=Number(state.currentChapter||1);
  const pools=getChapterEnemyPools(ch);
  const names0=[['Portão Sul','sword'],['Doca de Carga','cleaver'],['Guarita Leste','sword'],['Pátio Externo','cleaver']];
  const namesC=[['Corredor Norte','sword'],['Ala de Contenção','shield'],['Passarela Leste','crosshair'],['Câmara Química','flask'],['Dutos de Vapor','fire'],['Galeria de Tiro','gun'],['Posto Avançado','crosshair'],['Corredor da Névoa','aura'],['Arsenal Pesado','shield'],['Ala dos Zelotes','fire'],['Bloco de Triagem','alert']];
  const evNames={
    smuggler:{name:'Beco Clandestino',type:'Contrabando',enemiesTxt:'Loja / Remover / +Créd.',icon:'shop'},
    depot:{name:'Depósito Tático',type:'Descanso / Upgrade',enemiesTxt:'Cura / Afiar / Relíquia',icon:'wrench'},
    darkroom:{name:ch===2?'Sala de Auditoria':(ch===3?'Câmara de Memórias':'Sala Escura'),type:'Interrogatório',enemiesTxt:ch===2?'Interrogar arquivista ou +50 Créd.':(ch===3?'Aceder a memórias ou +50 Créd.':'Sabotar Finn ou +50 Créd.'),icon:'blood'},
    infirmary:{name:'Enfermaria',type:'Refúgio / Remoção',enemiesTxt:'Cura / Queimar / Sangue',icon:'heart'},
    antechamber:{name:ch===2?'Sala de Conselho':(ch===3?'Câmara de Calibração':'Antessala'),type:'Preparação Final',enemiesTxt:ch===2?'Preparar confronto com Vorne':(ch===3?'Preparar confronto com o Protótipo':'Descanso / Afiar / Purgar'),icon:'wrench'}
  };
  const encounters={},cols=[];

  const n0=shuffle(names0).slice(0,2).map((pair,i)=>{
    const id=`1${i===0?'A':'B'}`,r=rollSquadForStep(0,false,ch);encounters[id]=r.squad;
    return{id,name:`1${i===0?'A':'B'}. ${pair[0]}`,type:cheatState.eliteMode?'ELITE':(cheatState.randomMode?'RANDOM MODE':'Combate Inicial (Comum)'),icon:pair[1],step:0,next:[]};
  });
  cols.push(n0);

  const ev1=Math.random()<.5?'smuggler':'depot';
  const s1Slots=shuffle(['combat','combat',ev1]);
  const n1=s1Slots.map((kind,i)=>{
    const id=`2${['A','B','C'][i]}`;
    if(kind!=='combat'){const ev=evNames[kind];return{id,name:`2${['A','B','C'][i]}. ${ev.name}`,type:ev.type,enemiesTxt:ev.enemiesTxt,icon:ev.icon,step:1,eventType:kind,next:[]}}
    const pair=pickFrom(namesC),r=rollSquadForStep(1,false,ch);encounters[id]=r.squad;
    return{id,name:`2${['A','B','C'][i]}. ${pair[0]}`,type:cheatState.eliteMode?'ELITE':'Combate',icon:pair[1],step:1,next:[]};
  });
  cols.push(n1);

  const n2=[0,1,2].map(i=>{
    const id=`3${['A','B','C'][i]}`,pair=pickFrom(namesC),r=rollSquadForStep(2,true,ch);encounters[id]=r.squad;
    if(r.secret)return{id,name:`3${['A','B','C'][i]}. Sinal Anômalo ???`,type:'SECRETO • PERIGO EXTREMO',enemiesTxt:'??? (Recompensa Máxima)',icon:'void',step:2,secretEncounter:true,next:[]};
    return{id,name:`3${['A','B','C'][i]}. ${pair[0]}`,type:cheatState.eliteMode?'ELITE':'Combate + Apoio',icon:pair[1],step:2,next:[]};
  });
  cols.push(n2);

  const ev3=shuffle(['depot','darkroom','infirmary','smuggler']).slice(0,2);
  cols.push(ev3.map((ek,i)=>{const ev=evNames[ek];return{id:`4${i===0?'A':'B'}`,name:`4${i===0?'A':'B'}. ${ev.name}`,type:ev.type,enemiesTxt:ev.enemiesTxt,icon:ev.icon,step:3,eventType:ek,next:[]}}));

  const miniSlot=Math.floor(Math.random()*3);
  const n4=[0,1,2].map(i=>{
    const id=`5${['A','B','C'][i]}`;
    if(i===miniSlot&&!cheatState.randomMode&&!cheatState.eliteMode){const r=rollSquadForStep(40,false,ch);encounters[id]=r.squad;return{id,name:`5${['A','B','C'][i]}. Cela Armada`,type:'MINI ELITE',icon:'skull',step:4,miniElite:true,bonusCredits:15,next:[]}}
    const pair=pickFrom(namesC),r=rollSquadForStep(4,true,ch);encounters[id]=r.squad;
    if(r.secret)return{id,name:`5${['A','B','C'][i]}. Sinal Anômalo ???`,type:'SECRETO • PERIGO EXTREMO',enemiesTxt:'??? (Recompensa Máxima)',icon:'void',step:4,secretEncounter:true,next:[]};
    return{id,name:`5${['A','B','C'][i]}. ${pair[0]}`,type:cheatState.eliteMode?'ELITE':'Combate',icon:pair[1],step:4,next:[]};
  });
  cols.push(n4);

  const ev5=pickFrom(['infirmary','depot','smuggler']);
  const s5Slots=shuffle(['combat','combat',ev5]);
  cols.push(s5Slots.map((kind,i)=>{
    const id=`6${['A','B','C'][i]}`;
    if(kind!=='combat'){const ev=evNames[kind];return{id,name:`6${['A','B','C'][i]}. ${ev.name}`,type:ev.type,enemiesTxt:ev.enemiesTxt,icon:ev.icon,step:5,eventType:kind,next:[]}}
    const pair=pickFrom(namesC),r=rollSquadForStep(5,true,ch);encounters[id]=r.squad;
    if(r.secret)return{id,name:`6${['A','B','C'][i]}. Sinal Anômalo ???`,type:'SECRETO • PERIGO EXTREMO',enemiesTxt:'??? (Recompensa Máxima)',icon:'void',step:5,secretEncounter:true,next:[]};
    return{id,name:`6${['A','B','C'][i]}. ${pair[0]}`,type:cheatState.eliteMode?'ELITE':'Combate Avançado',icon:pair[1],step:5,next:[]};
  }));

  cols.push([0,1].map(i=>{
    const id=`7${i===0?'A':'B'}`,pair=pickFrom(namesC),r=rollSquadForStep(6,true,ch);encounters[id]=r.squad;
    if(r.secret)return{id,name:`7${i===0?'A':'B'}. Sinal Anômalo ???`,type:'SECRETO • PERIGO EXTREMO',enemiesTxt:'??? (Recompensa Máxima)',icon:'void',step:6,secretEncounter:true,next:[]};
    return{id,name:`7${i===0?'A':'B'}. ${pair[0]}`,type:cheatState.eliteMode?'ELITE':'Combate Tenso',icon:pair[1],step:6,next:[]};
  }));

  encounters['8A']=cheatState.randomMode?[pickFrom(ALL_NON_BOSS_ENEMIES),pickFrom(ALL_NON_BOSS_ENEMIES)]:[pools.elite8A,pickFrom(pools.especialistas)];
  cols.push([{id:'8A',name:'8. Bloco Blindado',type:cheatState.randomMode?'RANDOM 8A':`ELITE FIXO: ${ENEMY_NAMES[pools.elite8A]}`,icon:'skull',step:7,mandatoryElite:true,next:['9A','9B']}]);

  encounters['9B']=cheatState.randomMode?[pickFrom(ALL_NON_BOSS_ENEMIES),pickFrom(ALL_NON_BOSS_ENEMIES)]:[pools.elite9B,pickFrom(pools.especialistas)];
  cols.push([
    {id:'9A',name:'9A. Antessala',type:evNames.antechamber.type,enemiesTxt:evNames.antechamber.enemiesTxt,icon:'wrench',step:8,eventType:'antechamber',next:['10']},
    {id:'9B',name:'9B. Canil Blindado',type:'ELITE OPCIONAL',enemiesTxt:cheatState.randomMode?'Aleatório (Relíquia Rara)':`${ENEMY_NAMES[pools.elite9B]} + Especialista (Relíquia Rara)`,icon:'star',step:8,optionalElite:true,next:['10']}
  ]);

  cols.push([{id:'10',name:'10. Cobertura Final',type:'BOSS FIXO',enemiesTxt:`${ENEMY_NAMES[pools.boss]} (2 Fases)`,icon:'crown',step:9,isBossNode:true,next:[]}]);

  for(let c=0;c<7;c++){
    const cur=cols[c],nxt=cols[c+1];
    cur.forEach((node,idx)=>{
      if(nxt.length===1){node.next=[nxt[0].id];return}
      const mapped=new Set(),ratioIdx=Math.min(nxt.length-1,Math.floor((idx/Math.max(1,cur.length-1))*(nxt.length-1)+0.5));
      mapped.add(nxt[ratioIdx].id);
      if(ratioIdx+1<nxt.length&&Math.random()<.7)mapped.add(nxt[ratioIdx+1].id);
      if(ratioIdx-1>=0&&Math.random()<.7)mapped.add(nxt[ratioIdx-1].id);
      if(mapped.size===1&&nxt.length>1)mapped.add(nxt[(ratioIdx+1)%nxt.length].id);
      node.next=[...mapped];
    });
    nxt.forEach((target,tIdx)=>{
      if(!cur.some(src=>src.next.includes(target.id))){
        const src=cur[Math.min(cur.length-1,tIdx)];
        if(!src.next.includes(target.id))src.next.push(target.id);
      }
    });
  }
  state.runMapCols=cols;state.runEncounters=encounters;
}

function requestGameFullscreen(){
  const root=document.documentElement;
  if(document.fullscreenElement||document.webkitFullscreenElement)return;
  const req=root.requestFullscreen||root.webkitRequestFullscreen;
  if(req){try{const result=req.call(root);if(result&&result.catch)result.catch(()=>{});}catch(e){}}
}
function openChapterSelect(){
  requestGameFullscreen();
  AudioFX.click();
  if(tutorialState.active)cleanupTutorialOverlay();
  const maxCh=getEffectiveMaxChapter();
  [2,3].forEach(ch=>{
    const el=document.querySelector(`.chap-${ch}`);
    if(el){
      const ok=maxCh>=ch;
      el.classList.toggle('locked',!ok);
      el.classList.toggle('unlocked',ok);
      const status=el.querySelector('.chapter-status');
      if(status)status.textContent=ok?'10 Paragens • Desbloqueado':'CONCLUIR CAPÍTULO ANTERIOR';
      const num=el.querySelector('.chapter-num');
      if(num)num.textContent=`CAPÍTULO 0${ch} • ${ok?'DISPONÍVEL':'BLOQUEADO'}`;
      const lockIco=document.getElementById(`ico-lock-chap${ch}`);
      if(lockIco)lockIco.innerHTML=vi(ok?'check':'lock',15);
    }
  });
  showScreen('screen-chapters');
}
function selectChapter1(){selectChapter(1)}
function selectChapter2(){selectChapter(2)}
function selectChapter3(){selectChapter(3)}
function selectChapter(ch){
  ch=Math.max(1,Math.min(3,Number(ch)||1));
  if(ch>getEffectiveMaxChapter()){
    AudioFX.debuff();spawnOnomatopoeia('CAPÍTULO BLOQUEADO',window.innerWidth/2,120,'#fbbf24');return;
  }
  AudioFX.click();initChapter1Run(ch);
  renderArenaBackground(ch);
  if(!state.starterDeckBuilt){openDeckBuilder();return}
  renderStagesMap();showScreen('screen-stages');
}
function resetRunInChapter(){AudioFX.click();initChapter1Run(state.currentChapter||1);openDeckBuilder()}
function initChapter1Run(chapter=1){
  state.currentChapter=Math.max(1,Math.min(3,Number(chapter)||1));
  evolutionResetRun();
  const startMaxHp=cheatState.imortal?100:60;
  state.hp=startMaxHp;state.maxHp=startMaxHp;state.selectedPreset='custom';state.deck=buildStarterDeck();state.inventory=[];state.relics=[];
  state.starterDeckBuilt=false;state.starterRelicPicked=true;
  dbState.poolIds=[];dbState.deckIds=[];dbState.invIds=[];
  state.baseAlert=false;state.finnWeakened=false;state.credits=cheatState.infinito?500:0;state.censuraOn=settings.censuraOn;
  state.currentStep=0;state.lastCompletedNodeId=null;state.completedNodes=[];state.crossedListIds=[];
  state.runObjectivesUsed=0;generateRunMap();
  state.runInitialized=true;state.metaAwarded=false;
  state.stats={cardsPlayed:0,totalDamage:0,enemiesKilled:0,elitesKilled:0,secretsKilled:0,chainExecutions:0,limitBreaks:0,forcedAuraCount:0,bossDamageTaken:0,playerDamageTaken:0};
  state.combat=null;hideBossBanner();updateTension100Visuals();updateTopBar();
}

// ==========================================
// DECK BUILDER CLEAN (7-9 CARTAS + PRESETS + SUPREMO)
// ==========================================
const DB_MIN_DECK=7,DB_MAX_DECK=9,DB_MAX_BUDGET=13,DB_MAX_INV=2,DB_MAX_INV_BUDGET=3,DB_MAX_ZERO=2,MIN_RUN_DECK=5,RECOMMENDED_MAX_DECK=14;
let dbState={poolIds:[],deckIds:[],invIds:[],target:'deck',filter:'all'};

function rollDeckBuilderPool(){
  const allUnlocked=Object.values(CARD_DB).filter(c=>['Comum','Incomum','Rara'].includes(c.rarity)&&isCardUnlocked(c.id)).map(c=>c.id);
  const nonZeroComuns=shuffle(allUnlocked.filter(id=>CARD_DB[id].rarity==='Comum'&&CARD_DB[id].cost>0));
  const nonZeroOthers=shuffle(allUnlocked.filter(id=>CARD_DB[id].rarity!=='Comum'&&CARD_DB[id].cost>0));
  const zeroCards=shuffle(allUnlocked.filter(id=>CARD_DB[id].cost===0));
  const picked=[];
  nonZeroComuns.slice(0,7).forEach(id=>picked.push(id));
  nonZeroOthers.slice(0,5).forEach(id=>picked.push(id));
  const zeroCap=Math.random()<0.4?2:1;
  zeroCards.slice(0,zeroCap).forEach(id=>picked.push(id));
  while(picked.length<Math.min(14,allUnlocked.length)){
    const rem=shuffle(allUnlocked.filter(id=>!picked.includes(id)&&CARD_DB[id].cost>0));
    if(!rem.length)break;
    picked.push(rem[0]);
  }
  const dmgInPool=picked.filter(id=>isDamageCard(id));
  if(dmgInPool.length<3){
    const dmgAll=shuffle(allUnlocked.filter(id=>isDamageCard(id)&&!picked.includes(id)));
    dmgAll.slice(0,3-dmgInPool.length).forEach((id,i)=>{if(picked.length>=14)picked[picked.length-1-i]=id;else picked.push(id)});
  }
  dbState.poolIds=shuffle(picked);
}

function rerollDeckBuilderPool(){AudioFX.click();rollDeckBuilderPool();randomizeStarterDeck(true);renderDeckBuilder()}
function openDeckBuilder(){
  applyCheatVisuals();
  if(!dbState.poolIds.length)rollDeckBuilderPool();
  if(!dbState.deckIds.length)applyDeckPreset('equilibrado',true);
  showScreen('screen-deckbuilder');renderDeckBuilder();
}
function setDeckBuilderTarget(t){AudioFX.click();dbState.target=t;document.getElementById('db-mode-deck').classList.toggle('active-purple',t==='deck');document.getElementById('db-mode-inv').classList.toggle('active-purple',t==='inv')}
function setDbFilter(f){AudioFX.click();dbState.filter=f;['all','sangue','aura','raiva'].forEach(k=>document.getElementById(`db-filter-${k}`).classList.toggle('active',f===k));renderDeckBuilder()}
function getDbBudget(ids){return ids.reduce((acc,id)=>acc+getCardDeckPointCost(CARD_DB[id]),0)}
function getDbZeroCount(){return [...dbState.deckIds,...dbState.invIds].filter(id=>CARD_DB[id]&&CARD_DB[id].cost===0).length}
function clearCustomDeck(){AudioFX.click();state.selectedPreset='custom';dbState.deckIds=[];dbState.invIds=[];renderDeckBuilder()}

function canAddToBuilder(id,toTarget){
  const tpl=CARD_DB[id];if(!tpl||!isCardUnlocked(id))return{ok:false,reason:'Carta bloqueada'};
  if(!dbState.poolIds.includes(id))return{ok:false,reason:'Fora do pool sorteado'};
  const pt=getCardDeckPointCost(tpl);
  const totalCopies=dbState.deckIds.filter(x=>x===id).length+dbState.invIds.filter(x=>x===id).length;
  const maxTotal=tpl.cost===0?1:(tpl.rarity==='Comum'?2:1);
  if(totalCopies>=maxTotal)return{ok:false,reason:`Máx. ${maxTotal} cópia(s) de ${tpl.name}`};
  if(tpl.cost===0&&getDbZeroCount()>=DB_MAX_ZERO)return{ok:false,reason:`Máx. ${DB_MAX_ZERO} cartas de custo 0`};
  if(toTarget==='deck'){
    if(dbState.deckIds.length>=DB_MAX_DECK)return{ok:false,reason:`Baralho cheio (${DB_MAX_DECK}/${DB_MAX_DECK})`};
    if(!cheatState.aleatorio&&getDbBudget(dbState.deckIds)+pt>DB_MAX_BUDGET)return{ok:false,reason:'Orçamento de 13 pts excedido'};
  }else{
    if(dbState.invIds.length>=DB_MAX_INV)return{ok:false,reason:'Mochila inicial cheia (2/2)'};
    if(!cheatState.aleatorio&&getDbBudget(dbState.invIds)+pt>DB_MAX_INV_BUDGET)return{ok:false,reason:'Orçamento da Mochila (3 pts) excedido'};
  }
  return{ok:true};
}

function addCardToBuilder(id){
  state.selectedPreset='custom';
  const chk=canAddToBuilder(id,dbState.target);
  if(!chk.ok){AudioFX.debuff();spawnOnomatopoeia(chk.reason,window.innerWidth/2,window.innerHeight/2,'#f59e0b');return}
  AudioFX.cardSelect();
  if(dbState.target==='deck')dbState.deckIds.push(id);else dbState.invIds.push(id);
  renderDeckBuilder();
}

function applyDeckPreset(presetKey,silent=false){
  if(presetKey==='supremo'){
    if(!(cheatState.supremo||cheatState.admin))return;
    state.selectedPreset='supremo';
    const supId=SUPREME_CARD_IDS[Math.floor(Math.random()*SUPREME_CARD_IDS.length)];
    const supDeck=['corte_cutelo','investida_brutal','atadura_apertada','despertar_aura','campo_estatico','olhar_assassino',supId];
    const supInv=['postura_inabalavel'];
    supDeck.forEach(id=>{if(!dbState.poolIds.includes(id)&&!SUPREME_CARD_IDS.includes(id))dbState.poolIds.push(id)});
    supInv.forEach(id=>{if(!dbState.poolIds.includes(id))dbState.poolIds.push(id)});
    dbState.deckIds=[...supDeck];
    dbState.invIds=[...supInv];
    if(!silent){AudioFX.supremeSpawn();renderDeckBuilder();spawnOnomatopoeia(`MODO SUPREMO: ${CARD_DB[supId].name.toUpperCase()}!`,window.innerWidth/2,110,'#fde047')}
    return;
  }
  state.selectedPreset=presetKey;
  const p=DECK_PRESETS[presetKey];if(!p)return;
  if(!silent)AudioFX.cardSelect();
  const validDeck=p.deck.filter(id=>isCardUnlocked(id));
  const validInv=p.inv.filter(id=>isCardUnlocked(id));
  [...validDeck,...validInv].forEach(id=>{if(!dbState.poolIds.includes(id))dbState.poolIds.push(id)});
  dbState.deckIds=[...validDeck];
  dbState.invIds=[...validInv];
  if(!silent){renderDeckBuilder();spawnOnomatopoeia(`PRESET: ${p.label.toUpperCase()}`,window.innerWidth/2,110,'#c77dff')}
}

function randomizeStarterDeck(silent=false){
  if(!silent)AudioFX.click();
  state.selectedPreset='custom';
  if(!dbState.poolIds.length)rollDeckBuilderPool();
  dbState.deckIds=[];dbState.invIds=[];
  const targetSize=randInt(DB_MIN_DECK,DB_MAX_DECK);
  const dmgPool=shuffle(dbState.poolIds.filter(id=>isDamageCard(id)));
  if(dmgPool.length&&canAddToBuilder(dmgPool[0],'deck').ok)dbState.deckIds.push(dmgPool[0]);
  const poolShuf=shuffle([...dbState.poolIds,...dbState.poolIds.filter(id=>CARD_DB[id].rarity==='Comum'&&CARD_DB[id].cost>0)]);
  for(const id of poolShuf){
    if(dbState.deckIds.length>=targetSize)break;
    if(canAddToBuilder(id,'deck').ok)dbState.deckIds.push(id);
  }
  while(dbState.deckIds.length<DB_MIN_DECK){
    const c=shuffle(dbState.poolIds).find(id=>canAddToBuilder(id,'deck').ok);
    if(!c)break;dbState.deckIds.push(c);
  }
  const remPool=shuffle(dbState.poolIds);
  for(const id of remPool){
    if(dbState.invIds.length>=DB_MAX_INV)break;
    if(canAddToBuilder(id,'inv').ok)dbState.invIds.push(id);
  }
  if(!silent)renderDeckBuilder();
}

function renderDeckBuilder(){
  applyCheatVisuals();
  const dPts=getDbBudget(dbState.deckIds),iPts=getDbBudget(dbState.invIds),zCnt=getDbZeroCount();
  const hasDmg=dbState.deckIds.some(id=>isDamageCard(id));
  const validLen=dbState.deckIds.length>=DB_MIN_DECK&&dbState.deckIds.length<=DB_MAX_DECK;
  document.getElementById('db-deck-count').innerHTML=`Baralho: <strong style="color:${validLen?'#34d399':'#fbbf24'}">${dbState.deckIds.length}/${DB_MIN_DECK}–${DB_MAX_DECK}</strong>`;
  document.getElementById('db-budget-val').innerHTML=`Pontos: <strong style="color:${(dPts<=DB_MAX_BUDGET||cheatState.aleatorio)?'#e9d5ff':'#ff384c'}">${dPts}/${DB_MAX_BUDGET}</strong>`;
  const zEl=document.getElementById('db-zero-count');if(zEl)zEl.innerHTML=`Custo 0: <strong style="color:${zCnt<=DB_MAX_ZERO?'#38bdf8':'#ff384c'}">${zCnt}/${DB_MAX_ZERO}</strong>`;
  document.getElementById('db-inv-count').innerHTML=`Mochila: <strong>${dbState.invIds.length}/${DB_MAX_INV}</strong> (${iPts}/${DB_MAX_INV_BUDGET} pt)`;

  const res=getDeckResonance(dbState.deckIds);
  document.getElementById('db-resonance-box').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px;"><strong style="color:#e9d5ff;display:inline-flex;align-items:center;gap:5px;">${vi('star',13)} ${res.name}</strong><span style="font-size:.68rem;color:#94a3b8;">S:${res.counts.s} • A:${res.counts.a} • R:${res.counts.r}</span></div><div style="color:#cbd5e1;">${res.desc}</div>`;

  const deckEl=document.getElementById('db-active-deck');deckEl.innerHTML='';
  if(!dbState.deckIds.length)deckEl.innerHTML='<span style="font-size:.75rem;color:#64748b;padding:8px;text-align:center;">Escolha um Preset acima ou selecione de 7 a 9 cartas do pool.</span>';
  dbState.deckIds.forEach((id,idx)=>{
    const tpl=CARD_DB[id],chip=document.createElement('div');
    chip.className=`db-mini-chip type-${tpl.type}`;
    chip.innerHTML=`<div class="db-chip-left"><span>${tpl.name}</span></div><div class="db-chip-right"><span>${tpl.cost}${vi('lightning',11)}</span><span>${getCardDeckPointCost(tpl)}pt</span><span style="color:#f87171;">✕</span></div>`;
    chip.addEventListener('mouseenter',e=>showTooltip(e,buildCardTooltip(tpl,makeCardInstance(id))));
    chip.addEventListener('mouseleave',hideTooltip);
    chip.onclick=()=>{AudioFX.click();hideTooltip();state.selectedPreset='custom';dbState.deckIds.splice(idx,1);renderDeckBuilder()};
    deckEl.appendChild(chip);
  });

  const invEl=document.getElementById('db-inventory-slots');invEl.innerHTML='';
  if(!dbState.invIds.length)invEl.innerHTML='<span style="font-size:.73rem;color:#64748b;padding:6px;text-align:center;">Opcional: até 2 cartas reserva para trocar entre lutas.</span>';
  dbState.invIds.forEach((id,idx)=>{
    const tpl=CARD_DB[id],chip=document.createElement('div');
    chip.className=`db-mini-chip type-${tpl.type}`;
    chip.innerHTML=`<div class="db-chip-left"><span>${tpl.name}</span></div><div class="db-chip-right"><span>${tpl.cost}${vi('lightning',11)}</span><span>${getCardDeckPointCost(tpl)}pt</span><span style="color:#f87171;">✕</span></div>`;
    chip.addEventListener('mouseenter',e=>showTooltip(e,buildCardTooltip(tpl,makeCardInstance(id))));
    chip.addEventListener('mouseleave',hideTooltip);
    chip.onclick=()=>{AudioFX.click();hideTooltip();dbState.invIds.splice(idx,1);renderDeckBuilder()};
    invEl.appendChild(chip);
  });

  const poolEl=document.getElementById('db-card-pool');poolEl.innerHTML='';
  const cards=dbState.poolIds.map(id=>CARD_DB[id]).filter(c=>c&&(dbState.filter==='all'||getCardBuild(c)===dbState.filter));
  cards.forEach(tpl=>{
    const wrap=document.createElement('div');wrap.className='db-pool-item';
    const ce=renderCardElement(makeCardInstance(tpl.id),false);
    const chk=canAddToBuilder(tpl.id,dbState.target);
    if(!chk.ok)ce.style.opacity='.45';
    ce.onclick=()=>{hideTooltip();addCardToBuilder(tpl.id)};
    const used=dbState.deckIds.filter(x=>x===tpl.id).length+dbState.invIds.filter(x=>x===tpl.id).length;
    const maxC=tpl.cost===0?1:(tpl.rarity==='Comum'?2:1);
    const meta=document.createElement('div');meta.className='db-pool-meta';
    meta.textContent=`${getCardDeckPointCost(tpl)} pt • ${used}/${maxC}`;
    wrap.appendChild(ce);wrap.appendChild(meta);poolEl.appendChild(wrap);
  });

  const ready=validLen&&hasDmg;
  document.getElementById('btn-db-confirm').disabled=!ready;
  let hint='Baralho pronto. Você iniciará a invasão sem relíquia inicial.';
  if(!validLen)hint=`Selecione de ${DB_MIN_DECK} a ${DB_MAX_DECK} cartas para continuar.`;
  else if(!hasDmg)hint='Inclua pelo menos 1 carta que cause DANO no Baralho Ativo.';
  const hintEl=document.getElementById('db-hint-msg');
  hintEl.style.color=ready?'#34d399':'#fbbf24';
  hintEl.textContent=hint;
}

function confirmStarterDeck(){
  if(dbState.deckIds.length<DB_MIN_DECK||dbState.deckIds.length>DB_MAX_DECK)return;
  if(!dbState.deckIds.some(id=>isDamageCard(id)))return;
  AudioFX.supremeSpawn();
  state.deck=dbState.deckIds.map(id=>makeCardInstance(id));
  state.inventory=dbState.invIds.map(id=>makeCardInstance(id));
  state.relics=[];state.starterDeckBuilt=true;state.starterRelicPicked=true;
  updateTopBar();renderStagesMap();showScreen('screen-stages');
}

function openInventoryModal(){
  AudioFX.click();
  const res=getDeckResonance(state.deck);
  document.getElementById('modal-title').innerHTML=`${vi('backpack',18)} MOCHILA &amp; BARALHO ATIVO`;
  const body=document.getElementById('modal-body');
  body.innerHTML=`<div class="inv-modal-wrap"><div class="db-resonance-box" style="margin:0;"><strong>${vi('star',14)} ${res.name}</strong> — ${res.desc} <span style="color:#cbd5e1;">(Sangue ${res.counts.s} • Aura ${res.counts.a} • Raiva ${res.counts.r})</span></div><div class="inv-modal-section"><strong>Baralho Ativo (${state.deck.length}/${RECOMMENDED_MAX_DECK} rec. • Mín. ${MIN_RUN_DECK}, ≥1 Dano) — Clique para guardar na Mochila</strong><div class="inv-cards-row" id="inv-modal-deck"></div></div><div class="inv-modal-section"><strong>Mochila Reserva (${state.inventory.length}/6 cartas) — Clique para equipar no Baralho</strong><div class="inv-cards-row" id="inv-modal-bag"></div></div></div>`;

  const dRow=document.getElementById('inv-modal-deck');
  state.deck.forEach((c,idx)=>{
    const ce=renderCardElement(c,false);
    const dmgCount=state.deck.filter(x=>isDamageCard(x.id)).length;
    const isLastDmg=isDamageCard(c.id)&&dmgCount<=1;
    if(state.deck.length<=MIN_RUN_DECK||state.inventory.length>=6||isLastDmg)ce.style.opacity='.6';
    ce.onclick=()=>{
      if(state.deck.length<=MIN_RUN_DECK){AudioFX.debuff();spawnOnomatopoeia(`MÍNIMO ${MIN_RUN_DECK} CARTAS NO DECK!`,window.innerWidth/2,120,'#fbbf24');return}
      if(isLastDmg){AudioFX.debuff();spawnOnomatopoeia('MANTENHA 1+ CARTA DE DANO!',window.innerWidth/2,120,'#fbbf24');return}
      if(state.inventory.length>=6){AudioFX.debuff();spawnOnomatopoeia('MOCHILA CHEIA (6/6)!',window.innerWidth/2,120,'#fbbf24');return}
      AudioFX.cardSelect();hideTooltip();state.inventory.push(state.deck.splice(idx,1)[0]);updateTopBar();openInventoryModal();
    };
    dRow.appendChild(ce);
  });
  const bRow=document.getElementById('inv-modal-bag');
  if(!state.inventory.length)bRow.innerHTML='<span style="color:#64748b;font-size:.82rem;">Nenhuma carta guardada na Mochila.</span>';
  state.inventory.forEach((c,idx)=>{
    const ce=renderCardElement(c,false);
    ce.onclick=()=>{AudioFX.cardSelect();hideTooltip();state.deck.push(state.inventory.splice(idx,1)[0]);updateTopBar();openInventoryModal()};
    bRow.appendChild(ce);
  });
  document.getElementById('modal-overlay').classList.add('active');
}

function getNodeEnemiesLabel(node){
  if(node.enemiesTxt)return node.enemiesTxt;
  const list=state.runEncounters[node.id];if(!list)return'';
  return list.map(k=>ENEMY_NAMES[k]||k).join(' + ');
}
function isNodeReachable(node){
  if(node.step!==state.currentStep)return false;
  if(state.currentStep===0)return true;
  const prev=findMapNode(state.lastCompletedNodeId);
  return !prev||!prev.next||prev.next.includes(node.id);
}

function renderStagesMap(){
  const ch=Number(state.currentChapter||1);
  renderArenaBackground(ch);
  const res=getDeckResonance(state.deck);
  const strip=document.getElementById('map-resonance-strip');
  const warnDeck=state.deck.length>RECOMMENDED_MAX_DECK?` <span style="color:#f59e0b;">(Acima de ${RECOMMENDED_MAX_DECK}!)</span>`:'';
  const activeCheats=getActiveCheatsList();
  const cheatTxt=activeCheats.length?` • <span style="color:#fde047;">Cheats: ${activeCheats.join(', ')}</span>`:'';
  if(strip)strip.innerHTML=`<span>${vi('star',14)} <strong>${res.name}:</strong> ${res.desc}${cheatTxt}</span><span style="color:#fde68a;font-weight:800;">Deck: ${state.deck.length}/${RECOMMENDED_MAX_DECK}${warnDeck} • Mochila: ${state.inventory.length}/6</span>`;
  const board=document.getElementById('map-board'),svg=document.getElementById('map-svg-lines');
  board.classList.remove('chapter-map-1','chapter-map-2','chapter-map-3');
  board.classList.add(`chapter-map-${ch}`);
  const mapHeading=document.querySelector('#screen-stages h2');
  if(mapHeading)mapHeading.innerHTML=`<span id="ico-map-hdr">${vi(ch===3?'aura':(ch===2?'database':'map'),18)}</span> ${ch===1?'CAPÍTULO 1 — ROTA DE INVASÃO':(ch===2?'CAPÍTULO 2 — ARQUIVO CENTRAL / SETOR 9':'CAPÍTULO 3 — PROJETO NEXUS / A ORIGEM')}`;
  board.querySelectorAll('.map-col').forEach(c=>c.remove());
  const mapCols=getActiveMapCols();
  let availEl=null;
  mapCols.forEach(colNodes=>{
    const colEl=document.createElement('div');colEl.className='map-col';
    colNodes.forEach(n=>{
      const nodeEl=document.createElement('div');nodeEl.className='map-node';nodeEl.dataset.nodeId=n.id;
      if(n.optionalElite)nodeEl.classList.add('optional-elite');
      if(n.miniElite)nodeEl.classList.add('mini-elite');
      if(n.secretEncounter)nodeEl.classList.add('secret-node');
      const isDone=state.completedNodes.includes(n.id),isAvail=isNodeReachable(n)&&!isDone;
      if(isDone)nodeEl.classList.add('completed');
      else if(isAvail){nodeEl.classList.add('available');if(!availEl)availEl=nodeEl}
      else if(n.step<=state.currentStep)nodeEl.classList.add('skipped');
      else nodeEl.classList.add('locked');
      nodeEl.innerHTML=`<div class="node-icon">${VICON[n.icon]||VICON.sword}</div><div class="node-name">${n.name}</div><div class="node-type">${n.type}</div><div class="node-enemies">${getNodeEnemiesLabel(n)}</div>`;
      if(isAvail)nodeEl.addEventListener('click',()=>enterMapNode(n.id));
      colEl.appendChild(nodeEl);
    });
    board.appendChild(colEl);
  });
  requestAnimationFrame(()=>{
    const rect=board.getBoundingClientRect();
    svg.setAttribute('width',board.scrollWidth);svg.setAttribute('height',board.scrollHeight);svg.innerHTML='';
    mapCols.flat().forEach(a=>{
      if(!a.next)return;
      const elA=board.querySelector(`[data-node-id="${a.id}"]`);if(!elA)return;
      const rA=elA.getBoundingClientRect();
      a.next.forEach(bId=>{
        const elB=board.querySelector(`[data-node-id="${bId}"]`);if(!elB)return;
        const rB=elB.getBoundingClientRect(),line=document.createElementNS('http://www.w3.org/2000/svg','line');
        line.setAttribute('x1',rA.left-rect.left+board.scrollLeft+rA.width/2);
        line.setAttribute('y1',rA.top-rect.top+board.scrollTop+rA.height/2);
        line.setAttribute('x2',rB.left-rect.left+board.scrollLeft+rB.width/2);
        line.setAttribute('y2',rB.top-rect.top+board.scrollTop+rB.height/2);
        const donePath=state.completedNodes.includes(a.id)&&state.completedNodes.includes(bId);
        const activePath=(a.id===state.lastCompletedNodeId&&isNodeReachable(findMapNode(bId)));
        line.setAttribute('stroke',donePath?'#10b981':(activePath?'#ff384c':'#3a4252'));
        line.setAttribute('stroke-width',(donePath||activePath)?'3':'1.6');
        if(!donePath&&!activePath)line.setAttribute('stroke-dasharray','6 4');
        svg.appendChild(line);
      });
    });
    if(availEl){const targetLeft=Math.max(0,availEl.offsetLeft-board.clientWidth/2+availEl.offsetWidth/2);board.scrollTo({left:targetLeft,behavior:'smooth'})}
  });
  updateTopBar();
  const pools=getChapterEnemyPools(ch);
  const e8=ENEMY_NAMES[pools.elite8A],e9=ENEMY_NAMES[pools.elite9B],bName=ENEMY_NAMES[pools.boss];
  const subs=[
    'Paragem 1/10: Introdução — apenas inimigos Comuns.',
    'Paragem 2/10: Setores aleatórios — primeiras ameaças Incomuns/Apoio.',
    'Paragem 3/10: Primeiro desafio com Apoio e vigilância.',
    'Paragem 4/10: Preparação — evento aleatório antes dos setores médios.',
    'Paragem 5/10: Risco vs Recompensa — combates ou MINI ELITE.',
    'Paragem 6/10: Recuperação ou Especialistas em campo.',
    'Paragem 7/10: Pressão antes do setor de contenção.',
    `Paragem 8/10: ELITE FIXO — ${e8} guarda o acesso ao núcleo!`,
    `Paragem 9/10: Preparação final ou Elite Opcional (${e9}).`,
    `Paragem 10/10: BOSS FIXO — Confronto final contra ${bName}.`
  ];
  document.getElementById('map-subtitle').textContent=subs[state.currentStep]||'';
}
function enterMapNode(nodeId){
  AudioFX.click();const n=findMapNode(nodeId);if(!n)return;
  if(n.eventType==='smuggler')openSmugglerEvent(nodeId);
  else if(n.eventType==='depot')openDepotEvent(nodeId);
  else if(n.eventType==='darkroom')openInterrogationEvent(nodeId);
  else if(n.eventType==='infirmary')openInfirmaryEvent(nodeId);
  else if(n.eventType==='antechamber')openAntechamberEvent(nodeId);
  else startCombatNode(nodeId);
}

// ==========================================
// INIMIGOS (8 CLASSES + HARD MODE)
// ==========================================
let enemyUid=1;
function createEnemy(kind,customHp=null){
  const uid=enemyUid++;
  let e=null;
  if(kind==='patrol'){const hp=customHp||randInt(18,20);e={uid,kind,enemyClass:'Comum',name:'Guarda de Patrulha',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'attack',icon:'sword',prefix:'Cassetete ',dmg:6,ranged:false}}}
  else if(kind==='shooter'){const hp=customHp||randInt(16,18);e={uid,kind,enemyClass:'Comum',name:'Guarda Atirador',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,chargingShot:false,hitThisTurn:false,turnCount:0,intent:{type:'ranged',icon:'gun',prefix:'Disparo ',dmg:7,ranged:true}}}
  else if(kind==='brute'){const hp=customHp||randInt(23,25);e={uid,kind,enemyClass:'Comum',name:'Brutamontes do Portão',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'defend',block:6,label:`${vi('shield',13)} Erguer Clava (+6 Bloq.)`}}}
  else if(kind==='assassin'){const hp=customHp||randInt(17,20);e={uid,kind,enemyClass:'Incomum',name:'Assassino da Névoa',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'special',sub:'weak_strike',icon:'cleaver',prefix:'Lâmina ',dmg:7,suffix:' + Fraq.',weakPlayer:1,ranged:false}}}
  else if(kind==='zealot'){const hp=customHp||randInt(19,22);e={uid,kind,enemyClass:'Incomum',name:'Zelote Frenético',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'attack',icon:'cleaver',prefix:'Corte Frenético ',dmg:7,ranged:false}}}
  else if(kind==='lacerator'){const hp=customHp||randInt(19,22);e={uid,kind,enemyClass:'Incomum',name:'Retalhador Sombrio',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,serrated:true,hitThisTurn:false,turnCount:0,intent:{type:'attack',icon:'cleaver',prefix:'Perfurante ',dmg:7,suffix:' (1/2 Bloq)',pierceHalf:true,ranged:false}}}
  else if(kind==='coward'){const hp=customHp||randInt(14,16);e={uid,kind,enemyClass:'Apoio',isSupport:true,name:'Guarda Covarde',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,fleeIn:2,turnCount:0,intent:{type:'flee',label:`${vi('flee',13)} Foge em 2 turnos!`}}}
  else if(kind==='shielder'){const hp=customHp||randInt(22,25);e={uid,kind,enemyClass:'Apoio',isSupport:true,name:'Escudeiro Tático',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'support',sub:'team_shield',blockAll:7,label:`${vi('shield',13)} Falange (+7 Bloq. TODOS)`}}}
  else if(kind==='medic'){const hp=customHp||randInt(17,19);e={uid,kind,enemyClass:'Apoio',isSupport:true,name:'Médico de Campo',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,fleeIn:2,turnCount:0,intent:{type:'support',sub:'medic_heal',healAmt:8,label:`${vi('medic',13)} Triagem (+8 HP Aliado)`}}}
  else if(kind==='saboteur'){const hp=customHp||randInt(16,18);e={uid,kind,enemyClass:'Apoio',isSupport:true,name:'Sabotador de Rádio',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'support',sub:'sabotage_jam',weakPlayer:1,vulnPlayer:1,tensionPlayer:10,label:`${vi('alert',13)} Interferência (Fraq+Vuln)`}}}
  else if(kind==='sniper'){const hp=customHp||randInt(18,21);e={uid,kind,enemyClass:'Especialista',name:'Franco-Atirador Laser',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'special',sub:'laser_aim',vulnPlayer:1,gainStr:2,label:`${vi('crosshair',13)} Mira (+Vuln, +2 Força)`}}}
  else if(kind==='pyro'){const hp=customHp||randInt(20,23);e={uid,kind,enemyClass:'Especialista',name:'Incendiário Químico',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'special',sub:'chem_fire',icon:'fire',prefix:'Coquetel ',dmg:7,suffix:' (+Vuln)',tensionPlayer:15,vulnPlayer:1,ranged:true}}}
  else if(kind==='shock_trooper'){const hp=customHp||randInt(21,24);e={uid,kind,enemyClass:'Especialista',name:'Soldado de Choque',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'special',sub:'shock_arc',icon:'bolt',prefix:'Arco Elétrico ',dmg:6,suffix:' (-6 Barr.)',drainBarrier:6,ranged:true}}}
  else if(kind==='warden'){const hp=customHp||randInt(45,50);e={uid,kind,enemyClass:'Mini Elite',name:'Carcereiro Blindado',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'special',sub:'warden_chain',icon:'chain',prefix:'Correntes ',dmg:9,suffix:' (+Fraq.)',weakPlayer:1,ranged:false}}}
  else if(kind==='executioner'){const hp=customHp||randInt(45,49);e={uid,kind,enemyClass:'Mini Elite',name:'Carrasco do Subsolo',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'special',sub:'exec_hook',icon:'cleaver',prefix:'Gancho ',dmg:8,suffix:' (+Pulso)',addBrokenWrist:true,ranged:false}}}
  else if(kind==='giant'){const hp=customHp||randInt(55,60);e={uid,kind,enemyClass:'Elite',name:'TLL-JITT',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,phase2:false,hitThisTurn:false,turnCount:0,intent:{type:'special',sub:'grab',icon:'chain',prefix:'Agarrão ',dmg:7,suffix:' (+Pulso)',ranged:false}}}
  else if(kind==='cyborg_hound'){const hp=customHp||randInt(48,52);e={uid,kind,enemyClass:'Elite',name:'Cão-Cibernético K-9X',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'attack',icon:'cleaver',prefix:'Mordida 2x ',dmg:6,hits:2,ranged:false}}}
  else if(kind==='vorne'){
    const baseHp=145,hp=customHp||(state.finnWeakened?Math.floor(baseHp*.8):baseHp);
    e={uid,kind,enemyClass:'Boss',name:'DIRETOR VORNE',hp,maxHp:hp,block:state.finnWeakened?0:20,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,isBoss:true,phase2:false,intent:{type:'special',sub:'vorne_orders',block:8,label:`${vi('shield',13)} Ordem de Contenção (+8 Bloq.)`}};
  }
  else if(kind==='prototype'){
    const baseHp=175,hp=customHp||(state.finnWeakened?Math.floor(baseHp*.8):baseHp);
    e={uid,kind,enemyClass:'Boss',name:'O PROTÓTIPO',hp,maxHp:hp,block:state.finnWeakened?0:24,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,isBoss:true,phase2:false,intent:{type:'special',sub:'nexus_charge',label:`${vi('aura',13)} Carregar Núcleo NEXUS`}};
  }
  else if(kind==='guardian09'){const hp=customHp||68;e={uid,kind,enemyClass:'Elite',name:'GUARDIÃO-09',hp,maxHp:hp,block:12,bleed:0,weak:0,vuln:0,str:1,hitThisTurn:false,turnCount:0,phase2:false,intent:{type:'special',sub:'guardian_scan',vulnPlayer:1,label:`${vi('crosshair',13)} Varredura de Ameaça (+1 Vuln.)`}}}
  else if(kind==='mimic'){const hp=customHp||72;e={uid,kind,enemyClass:'Elite',name:'MIMIC',hp,maxHp:hp,block:8,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,phase2:false,intent:{type:'special',sub:'mimic_copy',block:8,label:`${vi('aura',13)} Leitura de Padrão (+8 Bloq.)`}}}
  else if(kind==='archivist_drone'){const hp=customHp||18;e={uid,kind,enemyClass:'Comum',name:'Drone Arquivista',hp,maxHp:hp,block:0,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'ranged',icon:'crosshair',prefix:'Pulso de Dados ',dmg:7,ranged:true}}}
  else if(kind==='nexus_husk'){const hp=customHp||22;e={uid,kind,enemyClass:'Incomum',name:'Carcaça NEXUS',hp,maxHp:hp,block:4,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,intent:{type:'attack',icon:'aura',prefix:'Garra Instável ',dmg:8,hits:2,ranged:false}}}
  else if(kind==='reaper_zero')e={uid,kind,enemyClass:'Secreto',isSecret:true,name:'Sujeito-0: Ceifador',hp:customHp||84,maxHp:customHp||84,block:12,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,phase2:false,intent:{type:'special',sub:'reaper_scythe',icon:'cleaver',prefix:'Foice do Vazio ',dmg:12,suffix:' (1/2 Bloq)',pierceHalf:true,ranged:false}};
  else if(kind==='crimson_twin')e={uid,kind,enemyClass:'Secreto',isSecret:true,name:'Sombra do Setor 9',hp:customHp||78,maxHp:customHp||78,block:8,bleed:0,weak:0,vuln:0,str:0,hitThisTurn:false,turnCount:0,phase2:false,intent:{type:'ranged',icon:'aura',prefix:'Estilhaço ',dmg:10,suffix:' (+15% Tens)',tensionPlayer:15,ranged:true}};
  else{
    const fRaw=randInt(100,105);
    const fHp=state.finnWeakened?Math.floor(fRaw*0.8):fRaw,fBlk=state.finnWeakened?0:16;
    e={uid,kind:'finn',enemyClass:'Boss',name:'FINN (Alvo da Lista)',hp:fHp,maxHp:fHp,block:fBlk,bleed:0,weak:0,vuln:0,str:0,finnCharging:false,hitThisTurn:false,turnCount:0,isBoss:true,phase2:false,intent:{type:'special',sub:'taunt',label:`${vi('taunt',13)} Provocar (+25% Tensão)`}};
  }
  if(cheatState.hardMode&&!customHp){
    e.maxHp=Math.ceil(e.maxHp*1.2);e.hp=e.maxHp;e.str=(e.str||0)+1;if(e.isBoss)e.block+=5;
  }
  return e;
}

function rollNextIntent(e,allies){
  e.turnCount++;
  const otherAllies=allies.filter(a=>a.hp>0&&a.uid!==e.uid);
  if(e.kind==='patrol')e.intent=(e.turnCount%3===2)?{type:'defend',block:6,label:`${vi('shield',13)} Guarda +6`}:{type:'attack',icon:'sword',prefix:'Cassetete ',dmg:6+(e.turnCount%2),ranged:false};
  else if(e.kind==='shooter'){
    if(e.chargingShot){e.chargingShot=false;e.intent={type:'ranged',icon:'crosshair',prefix:'Disparo Carregado ',dmg:11,ranged:true}}
    else if(e.turnCount%4===2){e.chargingShot=true;e.intent={type:'defend',block:5,label:`${vi('crosshair',13)} Carregando (+5 Bloq.)`}}
    else e.intent=(e.turnCount%3===0)?{type:'defend',block:5,label:`${vi('shield',13)} Recarregar (+5 Bloq.)`}:{type:'ranged',icon:'gun',prefix:'Disparo ',dmg:8,ranged:true};
  }
  else if(e.kind==='brute')e.intent=(e.turnCount%2===1)?{type:'attack',icon:'hammer',prefix:'Pancada Bruta ',dmg:10,ranged:false}:{type:'defend',block:6,label:`${vi('shield',13)} Erguer Clava (+6 Bloq.)`};
  else if(e.kind==='assassin')e.intent=(e.turnCount%2===1)?{type:'defend',block:9,gainStr:2,label:`${vi('aura',13)} Névoa (+9 Bloq, +2 For)`}:{type:'special',sub:'weak_strike',icon:'cleaver',prefix:'Lâmina ',dmg:7,suffix:' + Fraq.',weakPlayer:1,ranged:false};
  else if(e.kind==='zealot')e.intent=(e.turnCount%2===1)?{type:'attack',icon:'sword',prefix:'Investida Cega ',dmg:9,ranged:false}:{type:'attack',icon:'cleaver',prefix:'Corte Frenético ',dmg:7,ranged:false};
  else if(e.kind==='lacerator')e.intent=(e.turnCount%2===1)?{type:'defend',block:7,gainStr:1,label:`${vi('cleaver',13)} Afiar Serrilha (+7 Bloq, +1 For)`}:{type:'attack',icon:'cleaver',prefix:'Perfurante ',dmg:7,suffix:' (1/2 Bloq)',pierceHalf:true,ranged:false};
  else if(e.kind==='coward')e.intent=(e.fleeIn<=1)?{type:'flee',label:`${vi('flee',13)} FUGINDO AGORA!`}:{type:'flee',label:`${vi('flee',13)} Foge em ${e.fleeIn} turno(s)!`};
  else if(e.kind==='shielder'){
    if(otherAllies.length===0)e.intent={type:'support',sub:'shield_solo',block:10,tensionPlayer:15,label:`${vi('shield',13)} Cobertura (+10 Bloq, +15% Tens)`};
    else e.intent=(e.turnCount%2===1)?{type:'support',sub:'team_rally',blockAll:4,strAll:2,label:`${vi('shield',13)} Formação (+4 Bloq, +2 For TODOS)`}:{type:'support',sub:'team_shield',blockAll:7,label:`${vi('shield',13)} Falange (+7 Bloq. TODOS)`};
  }
  else if(e.kind==='medic'){
    if(otherAllies.length===0)e.intent=(e.fleeIn<=1)?{type:'flee',label:`${vi('flee',13)} RECUANDO AGORA!`}:{type:'flee',label:`${vi('flee',13)} Sem aliados: foge em ${e.fleeIn}t`};
    else e.intent=(e.turnCount%2===1)?{type:'support',sub:'medic_stim',strAlly:3,blockAlly:4,label:`${vi('medic',13)} Estimulante (+3 For, +4 Bloq)`}:{type:'support',sub:'medic_heal',healAmt:8,label:`${vi('medic',13)} Triagem (+8 HP + Limpa Sangr.)`};
  }
  else if(e.kind==='saboteur'){
    e.intent=(e.turnCount%2===1)?{type:'support',sub:'sabotage_pulse',block:6,addBrokenWrist:true,label:`${vi('alert',13)} Pulso Malicioso (+6 Bloq, +Debuff)`}:{type:'support',sub:'sabotage_jam',weakPlayer:1,vulnPlayer:1,tensionPlayer:12,label:`${vi('alert',13)} Interferência (Fraq+Vuln)`};
  }
  else if(e.kind==='sniper')e.intent=(e.turnCount%2===1)?{type:'ranged',icon:'crosshair',prefix:'Perfurante ',dmg:9,suffix:' (Ign. Bloq)',pierceBlock:true,ranged:true}:{type:'special',sub:'laser_aim',vulnPlayer:1,gainStr:2,label:`${vi('crosshair',13)} Mira (+Vuln, +2 Força)`};
  else if(e.kind==='pyro'){
    e.intent=(e.turnCount%2===1)?{type:'special',sub:'chem_contam',icon:'flask',prefix:'Nuvem Tóxica ',dmg:7,suffix:' (+Contam. 2t)',applyContamination:2,ranged:true}:{type:'special',sub:'chem_fire',icon:'fire',prefix:'Coquetel ',dmg:7,suffix:' (+Vuln)',tensionPlayer:15,vulnPlayer:1,ranged:true};
  }
  else if(e.kind==='shock_trooper')e.intent=(e.turnCount%2===1)?{type:'special',sub:'shock_baton',icon:'bolt',prefix:'Taser ',dmg:8,suffix:' (Fraq. se ferir)',weakOnHpDmg:1,ranged:false}:{type:'special',sub:'shock_arc',icon:'bolt',prefix:'Arco Elétrico ',dmg:6,suffix:' (-6 Barr.)',drainBarrier:6,ranged:true};
  else if(e.kind==='warden'){const c=e.turnCount%3;if(c===1)e.intent={type:'defend',block:10,gainStr:2,label:`${vi('shield',13)} Blindagem (+10 Bloq, +2 For)`};else if(c===2)e.intent={type:'attack',icon:'hammer',prefix:'Sentença ',dmg:14,ranged:false};else e.intent={type:'special',sub:'warden_chain',icon:'chain',prefix:'Correntes ',dmg:9,suffix:' (+Fraq.)',weakPlayer:1,ranged:false}}
  else if(e.kind==='executioner'){
    const c=e.turnCount%3;
    if(c===1)e.intent={type:'special',sub:'exec_intimidate',block:6,vulnPlayer:2,label:`${vi('taunt',13)} Intimidar (+6 Bloq, +2 Vuln)`};
    else if(c===2){const d=(state.hp<state.maxHp*0.6)?16:11;e.intent={type:'attack',icon:'cleaver',prefix:'Sede de Execução ',dmg:d,ranged:false}}
    else e.intent={type:'special',sub:'exec_hook',icon:'cleaver',prefix:'Gancho ',dmg:8,suffix:' (+Pulso)',addBrokenWrist:true,ranged:false};
  }
  else if(e.kind==='giant'){
    if(e.phase2&&e.turnCount%3===0)e.intent={type:'special',sub:'giant_quake',icon:'hammer',prefix:'Impacto Sísmico ',dmg:17,suffix:' (+Fraq.)',weakPlayer:1,ranged:false};
    else{
      const c=e.turnCount%3;
      if(c===1)e.intent={type:'defend',block:10,gainStr:2,label:`${vi('shield',13)} Blindagem (+10 Bloq, +2 Força)`};
      else if(c===2)e.intent={type:'attack',icon:'hammer',prefix:'Esmagar ',dmg:14,ranged:false};
      else e.intent={type:'special',sub:'grab',icon:'chain',prefix:'Agarrão ',dmg:7,suffix:' (+Pulso)',ranged:false};
    }
  }
  else if(e.kind==='cyborg_hound'){
    const c=e.turnCount%3;
    if(c===1)e.intent={type:'defend',block:8,gainStr:3,label:`${vi('fire',13)} Modo Caça (+8 Bloq, +3 For)`};
    else if(c===2)e.intent={type:'special',sub:'hound_leap',icon:'cleaver',prefix:'Salto ',dmg:13,suffix:' (+Vuln)',vulnPlayer:1,ranged:false};
    else e.intent={type:'attack',icon:'cleaver',prefix:'Mordida 2x ',dmg:6,hits:2,ranged:false};
  }
  else if(e.kind==='guardian09'){const c=e.turnCount%3;if(c===1)e.intent={type:'special',sub:'guardian_scan',vulnPlayer:1,label:`${vi('crosshair',13)} Varredura (+Vuln.)`};else if(c===2)e.intent={type:'attack',icon:'hammer',prefix:'Martelo de Contenção ',dmg:14,ranged:false};else e.intent={type:'special',sub:'vorne_lockdown',block:14,weakPlayer:1,label:`${vi('shield',13)} Protocolo de Bloqueio (+14 Bloq.)`}}
  else if(e.kind==='mimic'){const c=e.turnCount%3;if(c===1)e.intent={type:'attack',icon:'cleaver',prefix:'Cópia do Cutelo ',dmg:8,hits:2,ranged:false};else if(c===2)e.intent={type:'special',sub:'mimic_copy',block:10,gainStr:2,label:`${vi('aura',13)} Adaptar (+10 Bloq., +2 For.)`};else e.intent={type:'ranged',icon:'aura',prefix:'Estilhaço Copiado ',dmg:13,drainBarrier:5,ranged:true}}
  else if(e.kind==='archivist_drone')e.intent=(e.turnCount%2)?{type:'ranged',icon:'crosshair',prefix:'Pulso de Dados ',dmg:8,ranged:true}:{type:'special',sub:'guardian_scan',vulnPlayer:1,label:`${vi('database',13)} Marcar Alvo (+Vuln.)`};
  else if(e.kind==='nexus_husk')e.intent=(e.turnCount%2)?{type:'attack',icon:'aura',prefix:'Garra Instável ',dmg:8,hits:2,ranged:false}:{type:'special',sub:'nexus_regen',block:7,label:`${vi('heart',13)} Regeneração (+7 Bloq.)`};
  else if(e.kind==='reaper_zero'){
    const c=e.turnCount%3;
    if(c===1)e.intent={type:'attack',icon:'cleaver',prefix:'Eco Espectral 2x ',dmg:6,hits:2,suffix:' (+Vuln)',vulnPlayer:1,ranged:false};
    else if(c===2)e.intent={type:'special',sub:'reaper_harvest',block:10,weakPlayer:1,tensionPlayer:25,label:`${vi('void',13)} Colheita (+10 Bloq, Fraq, +25% Tens)`};
    else e.intent={type:'special',sub:'reaper_scythe',icon:'cleaver',prefix:'Foice do Vazio ',dmg:12,suffix:' (1/2 Bloq)',pierceHalf:true,ranged:false};
  }
  else if(e.kind==='crimson_twin'){
    const c=e.turnCount%3;
    if(c===1)e.intent={type:'defend',block:12,gainStr:2,label:`${vi('aura',13)} Espelho Distorcido (+12 Bloq, +2 For)`};
    else if(c===2)e.intent={type:'attack',icon:'aura',prefix:'Ruptura de Aura ',dmg:14,drainBarrier:6,ranged:false};
    else e.intent={type:'ranged',icon:'aura',prefix:'Estilhaço ',dmg:10,suffix:' (+15% Tens)',tensionPlayer:15,ranged:true};
  }
  else if(e.kind==='vorne'){
    const c=e.turnCount%4;
    if(e.phase2){
      if(c===1)e.intent={type:'attack',icon:'hammer',prefix:'Execução Administrativa ',dmg:17,ranged:false};
      else if(c===2)e.intent={type:'special',sub:'vorne_lockdown',block:12,weakPlayer:1,label:`${vi('shield',13)} Bloqueio Total (+12 Bloq., Fraq.)`};
      else if(c===3)e.intent={type:'ranged',icon:'crosshair',prefix:'Rajada de Supressão ',dmg:13,suffix:' (Ign. Bloq)',pierceBlock:true,ranged:true};
      else e.intent={type:'attack',icon:'cleaver',prefix:'Golpe de Bastão ',dmg:12,hits:2,ranged:false};
    }else{
      if(c===1)e.intent={type:'special',sub:'vorne_orders',block:8,label:`${vi('shield',13)} Ordem de Contenção (+8 Bloq.)`};
      else if(c===2)e.intent={type:'ranged',icon:'crosshair',prefix:'Tiro de Precisão ',dmg:10,ranged:true};
      else if(c===3)e.intent={type:'special',sub:'vorne_suppress',weakPlayer:1,tensionPlayer:10,label:`${vi('alert',13)} Ordem de Supressão (Fraq., +10% Tens.)`};
      else e.intent={type:'attack',icon:'hammer',prefix:'Bastão de Comando ',dmg:12,ranged:false};
    }
  }
  else if(e.kind==='prototype'){
    const c=e.turnCount%4;
    if(e.phase2){
      if(c===1)e.intent={type:'special',sub:'nexus_overload',icon:'bolt',prefix:'Sobrecarga NEXUS ',dmg:8,hits:3,drainBarrier:8,ranged:true};
      else if(c===2)e.intent={type:'special',sub:'nexus_fracture',vulnPlayer:2,tensionPlayer:15,label:`${vi('aura',13)} Fratura de Memória (+2 Vuln., +15% Tens.)`};
      else if(c===3)e.intent={type:'attack',icon:'cleaver',prefix:'Lâminas Adaptativas ',dmg:14,hits:2,ranged:false};
      else e.intent={type:'special',sub:'nexus_regen',block:14,label:`${vi('heart',13)} Regeneração Sintética (+14 Bloq.)`};
    }else{
      if(c===1)e.intent={type:'special',sub:'nexus_charge',label:`${vi('aura',13)} Carregar Núcleo NEXUS`};
      else if(c===2)e.intent={type:'special',sub:'nexus_pulse',icon:'bolt',prefix:'Pulso de Contenção ',dmg:8,drainBarrier:6,ranged:true};
      else if(c===3)e.intent={type:'attack',icon:'cleaver',prefix:'Golpe Assimétrico ',dmg:13,hits:2,ranged:false};
      else e.intent={type:'special',sub:'nexus_fracture',vulnPlayer:1,tensionPlayer:10,label:`${vi('aura',13)} Distorção de Aura (+Vuln., +10% Tens.)`};
    }
  }
  else if(e.kind==='finn'){
    const al=allies.filter(a=>a.hp>0).length;
    if(e.phase2){
      if(e.finnCharging){e.finnCharging=false;e.intent={type:'special',sub:'finn_exec',icon:'cleaver',prefix:'Execução Fria ',dmg:18,suffix:' (+2 Vuln)',vulnPlayer:2,ranged:false}}
      else{
        const c=e.turnCount%3;
        if(c===1&&al<2)e.intent={type:'special',sub:'summon_p2',label:`${vi('megaphone',13)} Chamar Zelote`};
        else if(c===2){e.finnCharging=true;e.intent={type:'defend',block:6,label:`${vi('crosshair',13)} Mirando Ponto Vital (+6 Bloq)`}}
        else e.intent={type:'ranged',icon:'gun',prefix:'Rajada Fria ',dmg:13,ranged:true};
      }
    }else{
      const c=e.turnCount%4;
      if(c===1&&al<2)e.intent={type:'special',sub:'summon',label:`${vi('megaphone',13)} Chamar Reforço`};
      else if(c===2)e.intent={type:'ranged',icon:'gun',prefix:'Tiro Frio ',dmg:11,ranged:true};
      else if(c===3)e.intent={type:'special',sub:'taunt',block:10,label:`${vi('taunt',13)} Provocar (+25% Tens, +10 Bloq)`};
      else e.intent={type:'attack',icon:'cleaver',prefix:'Corte Cruel ',dmg:13,ranged:false};
    }
  }
}

function calcEnemyIntentDamage(en){
  const cb=state.combat;if(!en||en.intent.dmg===undefined)return 0;
  let dmg=en.intent.dmg+(en.str||0);if(en.weak>0)dmg=Math.floor(dmg*.75);if(cb&&cb.vuln>0)dmg=Math.floor(dmg*1.5);
  return Math.max(0,dmg);
}
function getEnemyIntentHTML(en){
  const it=en.intent;if(it.dmg===undefined)return it.label;
  const real=calcEnemyIntentDamage(en),col=real>it.dmg?'#ff384c':(real<it.dmg?'#86efac':'#fff');
  const hitsTxt=(it.hits&&it.hits>1)?` <span style="color:#fde047;">x${it.hits}</span>`:'';
  return `${vi(it.icon||'sword',13)} ${it.prefix||''}<strong style="color:${col};font-size:.78rem;">${real}</strong>${hitsTxt}${it.suffix||''}`;
}
function isEnemyMarkedForExecution(en){
  if(!en||en.hp<=0||en.isBoss||en.isSecret)return false;
  const pct=hasRelic('lanca_sangrenta')?.45:.35;
  return en.hp<=Math.max(6,Math.ceil(en.maxHp*pct));
}
function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function hasRelic(id){return state.relics.includes(id)}
function getBaseMaxEnergy(){
  if(cheatState.infinito)return 5;
  return Math.max(1,3+(hasRelic('furia_cega')?1:0)-(hasRelic('coracao_do_vazio')?1:0));
}
function getHandLimit(){return hasRelic('coracao_do_vazio')?10:9}
function getTurnDrawAmount(){return hasRelic('coracao_do_vazio')?6:5}

function gainPlayerEnergy(amt,isLimitBreak=false){
  const cb=state.combat;if(!cb||amt<=0)return;
  const cap=cheatState.infinito?9:5;
  if(isLimitBreak)cb.energy+=amt;
  else cb.energy=Math.max(cb.energy,Math.min(cap,cb.energy+amt));
}

function getRemainingStageCardsCount(cb=state.combat){
  if(!cb)return 0;
  return [...cb.hand,...cb.drawPile,...cb.discardPile].filter(c=>CARD_DB[c.id]&&!CARD_DB[c.id].isDebuff).length;
}
function checkOutOfOptionsDefeat(){
  const cb=state.combat;if(!cb||tutorialState.active||cb.finnTriggered)return false;
  if(cb.enemies.every(e=>e.hp<=0))return false;
  if(getRemainingStageCardsCount(cb)===0){triggerOutOfOptionsDefeat();return true}
  return false;
}
function triggerOutOfOptionsDefeat(){
  const cb=state.combat;if(!cb)return;
  cb.busy=true;renderCombat();
  AudioFX.alarm();setTimeout(()=>AudioFX.heavyHit(),220);triggerShake(true);
  const ov=document.getElementById('out-of-options-overlay');
  ov.classList.add('active');
  setTimeout(()=>{ov.classList.remove('active');triggerGameOver(false,'Você ficou sem opções e foi MOLESTAD... (Todas as suas cartas da fase se esgotaram!)')},2400);
}

function enforceDamageCardRule(){
  const cb=state.combat;if(!cb||tutorialState.active)return;
  if(cb.hand.some(c=>isDamageCard(c.id))){cb.turnsWithoutDamageCard=0;return}
  cb.turnsWithoutDamageCard++;
  if(cb.turnsWithoutDamageCard>2){
    let pulled=null;
    let dIdx=cb.drawPile.findIndex(c=>isDamageCard(c.id));
    if(dIdx!==-1)pulled=cb.drawPile.splice(dIdx,1)[0];
    else{let sIdx=cb.discardPile.findIndex(c=>isDamageCard(c.id));if(sIdx!==-1)pulled=cb.discardPile.splice(sIdx,1)[0]}
    if(!pulled&&getRemainingStageCardsCount(cb)>0)pulled=makeCardInstance('corte_cutelo');
    if(pulled){
      if(cb.hand.length>=getHandLimit()){
        const nonDmgIdx=cb.hand.findIndex(c=>!isDamageCard(c.id));
        if(nonDmgIdx!==-1)cb.drawPile.unshift(cb.hand.splice(nonDmgIdx,1)[0]);
      }
      cb.hand.push(pulled);cb.turnsWithoutDamageCard=0;
      const pz=document.getElementById('player-portrait').getBoundingClientRect();
      AudioFX.draw();spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#f87171',70);
      spawnOnomatopoeia(`FOCO OFENSIVO! +${CARD_DB[pulled.id].name}`,pz.left+10,pz.top+10,'#f87171');
    }
  }
}

function startCombatNode(nodeId){
  const ch=Number(state.currentChapter||1);
  renderArenaBackground(ch);
  const node=findMapNode(nodeId);
  let enemies=[];
  if(node&&node.isBossNode){
    enemies=[createEnemy(ch===2?'vorne':(ch===3?'prototype':'finn'))];
    if(state.baseAlert)enemies.push(createEnemy(ch===3?'archivist_drone':'shooter'));
  }else{
    const squad=state.runEncounters[nodeId]||['patrol','shooter'];
    enemies=squad.map(k=>createEnemy(k));
    if(node&&(node.mandatoryElite||node.optionalElite)&&state.baseAlert)enemies.push(createEnemy(ch===3?'archivist_drone':'patrol'));
  }
  if(cheatState.sangria)enemies.forEach(en=>{en.bleed=Math.min(30,en.bleed+3)});
  hideBossBanner();
  if(node&&node.secretEncounter){
    const ban=document.getElementById('boss-phase-banner');
    if(ban){ban.innerHTML=`${vi('void',16)} <span>ANOMALIA DETECTADA — INIMIGO SECRETO! Derrote-o para obter Recompensas Máximas!</span>`;ban.classList.add('active')}
    AudioFX.limitBreak();
  }

  let combatMod=null;
  if(!node?.isBossNode&&!node?.secretEncounter&&node?.step>=1&&state.runObjectivesUsed<3&&Math.random()<0.48){
    combatMod={...pickFrom(COMBAT_MODIFIERS),completed:false,failed:false};
    state.runObjectivesUsed++;
  }

  document.getElementById('combat-arena').classList.remove('tutorial-mode');
  const res=getDeckResonance(state.deck);
  const evoTree=state.evolutionRun?.specialization||'sangue';
  const startTension=(hasRelic('relogio_quebrado')?30:0)+(res.key==='raiva'?15:0)+(evoTree==='raiva'&&evolutionPermanent('raiva','raiva_instinto')?5:0)+(evolutionRunBonus('run_rage_heat')?12:0)+(evolutionRunBonus('run_mix_rage')?6:0);
  let startBarrier=(hasRelic('nucleo_nebular')?6:0)+(res.key==='aura'?3:0)+(cheatState.imortal?10:0)+(evoTree==='aura'&&evolutionPermanent('aura','aura_nucleo')?2:0)+(evoTree==='aura'&&evolutionPermanent('aura','aura_barreira')?3:0)+(evolutionRunBonus('run_aura_shell')?5:0)+(evolutionRunBonus('run_mix_aura')?3:0);
  if(combatMod&&combatMod.id==='heavy_mist')startBarrier=Math.floor(startBarrier*0.75);
  const startBlock=((res.key==='hibrido'&&!hasRelic('corpo_etero'))?4:0)+(cheatState.imortal&&!hasRelic('corpo_etero')?15:0);
  const baseMaxEn=getBaseMaxEnergy();

  state.combat={
    nodeId,enemies,drawPile:shuffle(state.deck.map(c=>({...c}))),hand:[],discardPile:[],exhaustPile:[],
    energy:baseMaxEn,maxEnergy:baseMaxEn,tension:Math.min(100,startTension),wasTension100:false,block:startBlock,barrier:startBarrier,
    reflectPower:startBarrier?3:0,strength:state.finnWeakened&&node&&node.isBossNode?2:0,tempStrThisTurn:0,
    weak:0,vuln:0,contamination:0,thornsBleed:0,forceAura:false,forceAuraUses:0,forcedAuraThisTurn:false,usedForceAuraAnyTime:false,
    bandagesUsedThisTurn:false,sedeHealedThisTurn:false,firstPhysicalUsed:false,raivaBonusEnergyUsed:false,
    chainEnergyUsedThisTurn:false,surgeUsedThisTurn:false,supremeUsedThisTurn:false,cardPlaysThisTurn:{},cardPlaysThisCombat:{},turnsWithoutDamageCard:0,
    turnNumber:1,firstEnemyKilledTurn:null,combatMod,
    auraPlayedThisTurn:0,auraCostDiscountThisTurn:0,enemyDamageTaken:0,tookDmgThisEnemyTurn:false,
    exhaustedThisTurn:false,exhaustionNextTurn:false,auraEnergySpent:0,nonAuraEnergySpent:0,
    nebulousRisk:false,firstAuraUsed:false,limitBreakActive:false,selectedCardUid:null,busy:false,finnTriggered:false,
    resonance:res
  };
  if(evoTree==='sangue'&&evolutionPermanent('sangue','sangue_carnificina'))state.combat.strength+=1;
  if(evoTree==='raiva'&&evolutionPermanent('raiva','raiva_limite'))state.combat.energy=Math.min(state.combat.maxEnergy+1,state.combat.energy+1);
  showScreen('screen-combat');
  const turn1Draw=getTurnDrawAmount()+(hasRelic('coracao_do_vazio')?1:0)+(res.key==='hibrido'?1:0);
  drawCards(turn1Draw,false);
  enforceDamageCardRule();
  renderCombat();
  if(startTension>0)spawnOnomatopoeia(`TENSÃO +${startTension}%!`,220,260,'#c77dff');
}

function drawCards(count,fromEffect=true){
  const cb=state.combat;if(!cb)return;
  const lim=getHandLimit();let drawn=0;
  for(let i=0;i<count;i++){
    if(cb.hand.length>=lim)break;
    if(cb.drawPile.length===0){
      if(cb.discardPile.length===0)break;
      cb.drawPile=shuffle(cb.discardPile);cb.discardPile=[];
    }
    const nextCard=cb.drawPile.pop();
    if((cb.cardPlaysThisCombat[nextCard.id]||0)>=10){cb.exhaustPile.push(nextCard);i--;continue}
    cb.hand.push(nextCard);drawn++;AudioFX.draw();
  }
  if(cb.hand.some(c=>isDamageCard(c.id)))cb.turnsWithoutDamageCard=0;
  if(fromEffect&&drawn>0&&cb.resonance&&cb.resonance.key==='aura')gainPlayerBarrier(2,3);
}

function getCardEffectiveCost(cardInst){
  const cb=state.combat,tpl=CARD_DB[cardInst.id];let cost=tpl.cost;
  if((tpl.type==='aura'||tpl.type==='supreme')&&hasRelic('fragmento_estelar')&&!cb.firstAuraUsed)cost=Math.max(0,cost-1);
  if(tpl.type==='aura'&&!cb.firstAuraUsed&&state.evolutionRun?.specialization==='aura'&&(evolutionPermanent('aura','aura_reserva')||evolutionRunBonus('run_aura_flow')))cost=Math.max(0,cost-1);
  if(tpl.type==='aura'&&cb.auraCostDiscountThisTurn>0)cost=Math.max(0,cost-cb.auraCostDiscountThisTurn);
  if(tpl.discountOnDebuff&&(cb.weak>0||cb.hand.some(c=>c.id==='pulso_quebrado')))cost=Math.max(0,cost-1);
  if(isDamageCard(cardInst.id))cost=Math.max(1,cost);
  return cost;
}

function getForceAuraRate(cb=state.combat){
  if(hasRelic('pacto_vampirico'))return 5;
  const u=(cb&&cb.forceAuraUses)||0;
  if(u===0)return 4;
  if(u===1)return 6;
  return 9;
}

function canPlayCard(cardInst){
  const cb=state.combat;if(!cb||cb.busy)return{ok:false,hpCost:0};
  const tpl=CARD_DB[cardInst.id];
  if(!tutorialState.active){
    if(tpl.type==='supreme'&&cb.supremeUsedThisTurn&&!cheatState.godMode)return{ok:false,hpCost:0,limitReason:'Suprema: máx. 1x/turno!'};
    if((cb.cardPlaysThisCombat[cardInst.id]||0)>=10)return{ok:false,hpCost:0,limitReason:'Carta selada (10/10 nesta fase)!'};
    if((cb.cardPlaysThisTurn[cardInst.id]||0)>=5)return{ok:false,hpCost:0,limitReason:'Limite de 5x/turno atingido!'};
  }
  const cost=getCardEffectiveCost(cardInst);
  if(cb.energy>=cost)return{ok:true,hpCost:0};
  if(cb.forceAura){
    if(tpl.type!=='aura')return{ok:false,hpCost:0,limitReason:'Forçar Aura só funciona em cartas de Aura!'};
    return{ok:true,hpCost:(cost-cb.energy)*getForceAuraRate(cb)};
  }
  return{ok:false,hpCost:0};
}

function rollTurnEndSpecialCards(){
  const cb=state.combat;if(!cb||tutorialState.active)return;
  const pz=document.getElementById('player-portrait').getBoundingClientRect();
  const handLim=getHandLimit();
  const supChance=cheatState.godMode?1.0:0.015;
  if(cb.hand.length<handLim&&Math.random()<supChance){
    const supId=SUPREME_CARD_IDS[Math.floor(Math.random()*SUPREME_CARD_IDS.length)];
    cb.hand.push(makeCardInstance(supId));
    AudioFX.supremeSpawn();
    spawnSlashFX(pz.left+pz.width/2,pz.top+pz.height/2,'#fde047',2);
    spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#fde047',105);
    spawnOnomatopoeia(cheatState.godMode?`GOD MOD (100%)! +${CARD_DB[supId].name}`:`SUPREMA (1,5%)! +${CARD_DB[supId].name}`,pz.left+10,pz.top+20,'#fde047');
  }
  const missingRatio=Math.max(0,Math.min(1,1-(state.hp/state.maxHp)));
  const vitalChance=0.05+0.05*missingRatio;
  if(cb.hand.length<handLim&&Math.random()<vitalChance){
    const vitId=(cb.tension>=70&&state.hp>state.maxHp*0.45)?'elixir_carmesim':'respiro_sangrento';
    cb.hand.push(makeCardInstance(vitId));
    AudioFX.heal();
    spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#34d399',85);
    spawnOnomatopoeia(`VIDA (${Math.round(vitalChance*100)}%)! +${CARD_DB[vitId].name}`,pz.left+10,pz.top+60,'#34d399');
  }
}

function addTension(amt){
  const cb=state.combat;if(!cb||amt<=0)return;
  const before=cb.tension;cb.tension=Math.min(100,cb.tension+amt);
  if(before<50&&cb.tension>=50&&!state.evolutionRun?.thresholdTriggered){
    const tree=state.evolutionRun?.specialization;
    if(tree==='raiva'&&(evolutionPermanent('raiva','raiva_adrenalina')||evolutionRunBonus('run_rage_power'))){cb.strength+=evolutionRunBonus('run_rage_power')?2:1;state.evolutionRun.thresholdTriggered=true;spawnOnomatopoeia('ADRENALINA! +FOR',window.innerWidth/2,120,'#f59e0b');}
  }
  updateTension100Visuals();
}

function releaseTension(){
  const cb=state.combat;if(!cb||(cb.busy&&!tutorialState.active))return;
  if(cb.tension>=100){cb.tension=0;activateLimitBreak();renderCombat();return}
  if(hasRelic('furia_cega')||cb.surgeUsedThisTurn)return;
  if(cb.tension>=50){
    cb.tension-=50;cb.surgeUsedThisTurn=true;gainPlayerEnergy(1,false);cb.strength+=2;
    cb.exhaustedThisTurn=false;cb.exhaustionNextTurn=false;cb.nebulousRisk=false;cb.maxEnergy=getBaseMaxEnergy();
    AudioFX.aura();triggerShake(false);
    const pz=document.getElementById('player-portrait').getBoundingClientRect();
    spawnSlashFX(pz.left+pz.width/2,pz.top+pz.height/2,'#f59e0b',2);
    spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#fde047',96);
    spawnOnomatopoeia('SURTO 50%! +1 EN / +2 FOR',pz.left+10,pz.top-10,'#fde047');
    renderCombat();
  }
}
function activateLimitBreak(){
  const cb=state.combat;cb.limitBreakActive=true;gainPlayerEnergy(1,true);
  cb.exhaustedThisTurn=false;cb.exhaustionNextTurn=false;cb.nebulousRisk=false;cb.maxEnergy=getBaseMaxEnergy();
  if(!tutorialState.active)state.stats.limitBreaks++;
  AudioFX.limitBreak();triggerShake(true);
  const pz=document.getElementById('player-portrait').getBoundingClientRect();
  spawnSlashFX(pz.left+pz.width/2,pz.top+pz.height/2,'#ff1e38',3);
  spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#ff1e38',125);
  spawnOnomatopoeia('QUEBRA DE LIMITADORES! +1 EN',pz.left+20,pz.top-10,'#ff1e38');
  cb.hand.push(makeCardInstance('cuther_meater'));
}
function toggleForceAura(){const cb=state.combat;if(!cb||cb.busy||tutorialState.active)return;AudioFX.click();cb.forceAura=!cb.forceAura;renderCombat()}
function onCardClick(uid){
  if(tutorialState.active)return;const cb=state.combat;if(!cb||cb.busy)return;
  const card=cb.hand.find(c=>c.uid===uid);if(!card)return;
  const check=canPlayCard(card);
  if(!check.ok){AudioFX.debuff();spawnOnomatopoeia(check.limitReason||'SEM ENERGIA!',window.innerWidth/2,window.innerHeight-230,'#94a3b8');return}
  const tpl=CARD_DB[card.id],alive=cb.enemies.filter(e=>e.hp>0);
  if(tpl.target==='single'){
    if(alive.length===1)executeCard(card,alive[0].uid);
    else if(cb.selectedCardUid===uid)cancelTargeting();
    else{AudioFX.cardSelect();cb.selectedCardUid=uid;renderCombat()}
  }else executeCard(card,null);
}
function cancelTargeting(){if(state.combat){AudioFX.click();state.combat.selectedCardUid=null;renderCombat()}}
function onEnemyClick(eUid){if(tutorialState.active)return;const cb=state.combat;if(!cb||cb.busy||!cb.selectedCardUid)return;const c=cb.hand.find(x=>x.uid===cb.selectedCardUid),e=cb.enemies.find(x=>x.uid===eUid&&x.hp>0);if(c&&e)executeCard(c,eUid)}
function evaluateExhaustionRisk(){
  const cb=state.combat;if(!cb||cb.limitBreakActive){if(cb)cb.exhaustionNextTurn=false;return}
  const auraProtected=cb.resonance&&cb.resonance.key==='aura'&&cb.barrier>=8;
  cb.exhaustionNextTurn=((cb.auraEnergySpent>0&&cb.nonAuraEnergySpent===0&&cb.energy===0&&!auraProtected)||(cb.nebulousRisk&&cb.energy===0));
}

function applyPlayerSelfHpLoss(amt,fromForce=true){
  const cb=state.combat;
  state.hp=Math.max(0,state.hp-amt);flashBloodVignette();
  if(cb&&cb.resonance&&cb.resonance.key==='raiva'&&!cb.raivaBonusEnergyUsed&&state.hp>0){
    cb.raivaBonusEnergyUsed=true;gainPlayerEnergy(1,false);
    const pz=document.getElementById('player-portrait').getBoundingClientRect();
    spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#fbbf24',82);
    spawnOnomatopoeia('FERVOR +1 ENERGIA!',pz.left+10,pz.top+10,'#fbbf24');
  }
  if(fromForce&&hasRelic('ataduras_ensanguentadas')&&cb&&!cb.bandagesUsedThisTurn&&state.hp>0){
    cb.strength+=2;if(!hasRelic('corpo_etero'))cb.block+=3;cb.bandagesUsedThisTurn=true;
    const pz=document.getElementById('player-portrait').getBoundingClientRect();
    spawnOnomatopoeia('+2 FOR / +3 BLOQ',pz.left+10,pz.top-12,'#f87171');
  }
  if(state.hp<=0&&!tutorialState.active){updateTopBar();renderCombat();setTimeout(()=>triggerGameOver(false,'Você forçou seu corpo além do limite e foi consumido pela própria Aura.'),350);return true}
  return false;
}
function calcPlayerAttackDamage(baseDmg,cardType,targetEnemy,ignoreMod=false){
  const cb=state.combat;let dmg=baseDmg+cb.strength+(cb.tempStrThisTurn||0);
  if(hasRelic('adrenalina_letal')&&cb.tension>=50)dmg+=4;
  if(hasRelic('furia_cega'))dmg+=3;
  const evoTree=state.evolutionRun?.specialization;
  if(evoTree==='sangue'&&targetEnemy&&targetEnemy.bleed>0&&evolutionPermanent('sangue','sangue_instinto'))dmg+=1;
  if(evoTree==='misto'&&targetEnemy&&targetEnemy.bleed>0)dmg+=(evolutionPermanent('misto','misto_sangue')?1:0)+(evolutionRunBonus('run_mix_blood')?1:0);
  if(evoTree==='sangue'&&targetEnemy&&targetEnemy.bleed>0&&evolutionRunBonus('run_blood_edge'))dmg+=2;
  if(evoTree==='sangue'&&targetEnemy&&targetEnemy.hp<=targetEnemy.maxHp*.30&&evolutionPermanent('sangue','sangue_execucao'))dmg+=2;
  if(evoTree==='raiva'&&state.combat.tension>=50&&evolutionPermanent('raiva','raiva_fervor'))dmg+=1;
  if(evoTree==='raiva'&&state.combat.tension>=75&&evolutionPermanent('raiva','raiva_absoluta'))dmg+=2;
  if(evoTree==='raiva'&&state.combat.tension>=75&&evolutionRunBonus('run_rage_overload'))dmg+=2;
  if(cardType==='physical'&&hasRelic('cutelo_cego'))dmg-=1;
  if(cardType==='physical'&&hasRelic('lamina_sanguessuga')&&targetEnemy&&targetEnemy.bleed>0)dmg+=2;
  if(cardType==='physical')dmg-=cb.hand.filter(c=>c.id==='pulso_quebrado').length*2;
  if(!ignoreMod&&cb.weak>0)dmg=Math.floor(dmg*.75);
  dmg=Math.max(0,dmg);
  if(!ignoreMod&&targetEnemy&&targetEnemy.vuln>0)dmg=Math.floor(dmg*1.5);
  return dmg;
}
function applyBleedToEnemy(enemy,amount){
  if(!enemy||enemy.hp<=0||amount<=0)return;
  if(state.evolutionRun?.specialization==='sangue'){if(evolutionPermanent('sangue','sangue_hemorragia'))amount+=1;if(evolutionRunBonus('run_blood_vein'))amount+=1;}
  const maxBleed=cheatState.sangria?30:15;
  const capped=Math.max(0,Math.min(maxBleed,enemy.bleed+amount)-enemy.bleed);
  enemy.bleed=Math.min(maxBleed,enemy.bleed+amount);
  if(hasRelic('lanca_sangrenta')&&capped>0){
    const pos=getEnemyCenter(enemy.uid);
    dealDamageToEnemy(enemy,capped,true,false);
    spawnImpactRing(pos.x,pos.y,'#ff384c',60);
    spawnOnomatopoeia(`HEMORRAGIA -${capped}!`,pos.x,pos.y-35,'#ff384c');
  }
}
function gainPlayerBarrier(amt,reflectVal=3){
  const cb=state.combat;if(!cb||amt<=0)return;
  let finalAmt=hasRelic('lanca_sangrenta')?Math.max(1,Math.floor(amt*.6)):amt;
  if(cb.combatMod&&cb.combatMod.id==='heavy_mist')finalAmt=Math.max(1,Math.floor(finalAmt*.85));
  cb.barrier+=finalAmt;
  if(hasRelic('corpo_etero'))cb.barrier=Math.min(30,cb.barrier);
  cb.reflectPower=Math.max(cb.reflectPower,reflectVal+((state.evolutionRun?.specialization==='aura'&&evolutionPermanent('aura','aura_reflexo'))?1:0)+(evolutionRunBonus('run_aura_mirror')?2:0));
}
function activateBossPhase2(en){
  if(!en||en.phase2)return;
  en.phase2=true;
  const ban=document.getElementById('boss-phase-banner');
  if(en.kind==='finn'){
    en.str+=2;en.block+=8;en.finnCharging=true;
    en.intent={type:'defend',block:6,label:`${vi('crosshair',13)} Mirando Ponto Vital (+6 Bloq)`};
    if(ban){ban.innerHTML=`${vi('crown',16)} <span>FASE 2 — FINN: <em>"Ela gritou o seu nome antes de fecharmos o Setor 9!"</em> (+2 Força, +8 Bloq.)</span>`;ban.classList.add('active')}
  }else if(en.kind==='vorne'){
    en.str+=2;en.block+=10;en.intent={type:'attack',icon:'hammer',prefix:'Execução Administrativa ',dmg:17,ranged:false};
    if(ban){ban.innerHTML=`${vi('crown',16)} <span>FASE 2 — ${en.name}: <em>"O arquivo será selado convosco lá dentro."</em> (+2 Força, +10 Bloq.)</span>`;ban.classList.add('active')}
  }else if(en.kind==='prototype'){
    en.str+=3;en.block+=12;en.intent={type:'special',sub:'nexus_overload',icon:'bolt',prefix:'Sobrecarga NEXUS ',dmg:8,hits:3,drainBarrier:8,ranged:true};
    if(ban){ban.innerHTML=`${vi('crown',16)} <span>FASE 2 — ${en.name}: <em>"ADAPTAÇÃO COMPLETA. AMEAÇA A ELIMINAR."</em> (+3 Força, +12 Bloq.)</span>`;ban.classList.add('active')}
  }else if(en.kind==='guardian09'){
    en.str+=3;en.block+=14;en.intent={type:'attack',icon:'hammer',prefix:'Sentença de Contenção ',dmg:19,ranged:false};
    if(ban){ban.innerHTML=`${vi('skull',16)} <span>GUARDIÃO-09 — PROTOCOLO DE EXTERMÍNIO ATIVADO!</span>`;ban.classList.add('active')}
  }else if(en.kind==='mimic'){
    en.str+=3;en.block+=12;en.intent={type:'attack',icon:'aura',prefix:'Imitação Perfeita ',dmg:11,hits:3,ranged:false};
    if(ban){ban.innerHTML=`${vi('void',16)} <span>MIMIC — ADAPTAÇÃO TOTAL!</span>`;ban.classList.add('active')}
  }else if(en.kind==='giant'){
    en.str+=2;en.block+=6;
    en.intent={type:'special',sub:'giant_quake',icon:'hammer',prefix:'Impacto Sísmico ',dmg:17,suffix:' (+Fraq.)',weakPlayer:1,ranged:false};
    if(ban){ban.innerHTML=`${vi('skull',16)} <span>TLL-JITT (50% HP): Blindagem rompida — <strong>IMPACTO SÍSMICO</strong> desbloqueado!</span>`;ban.classList.add('active')}
  }else if(en.isSecret){
    en.str+=3;en.block+=10;
    if(ban){ban.innerHTML=`${vi('void',16)} <span>FASE 2 — ${en.name.toUpperCase()} ENFURECIDO (+3 Força, +10 Bloqueio)!</span>`;ban.classList.add('active')}
  }
  AudioFX.limitBreak();triggerShake(true);
  const pos=getEnemyCenter(en.uid);
  spawnSlashFX(pos.x,pos.y,'#ff1e38',3);
  spawnImpactRing(pos.x,pos.y,'#ff1e38',110);
  spawnOnomatopoeia(`FASE 2: ${en.name}!`,pos.x-40,pos.y-45,'#ff384c');
}
function dealDamageToEnemy(enemy,rawDmg,ignoreShield=false,isDirectAttack=true,cardType='physical'){
  if(enemy.hp<=0)return{killed:false,actual:0};
  if(isDirectAttack)enemy.hitThisTurn=true;
  let rem=rawDmg;if(!ignoreShield&&enemy.block>0){const abs=Math.min(enemy.block,rem);enemy.block-=abs;rem-=abs}
  if(enemy.kind==='finn'&&enemy.isBoss){
    const th=Math.max(1,Math.floor(enemy.maxHp*.15));
    if(enemy.hp-rem<=th){
      const d=Math.max(0,enemy.hp-Math.max(1,Math.min(th,enemy.hp-rem)));
      enemy.hp=Math.max(1,enemy.hp-rem);state.stats.totalDamage+=d;state.combat.finnTriggered=true;
      return{killed:false,actual:d,bossMercy:true};
    }
  }
  const act=Math.min(enemy.hp,rem);enemy.hp-=act;if(!tutorialState.active)state.stats.totalDamage+=act;
  const el=document.querySelector(`[data-enemy-uid="${enemy.uid}"]`);if(el){el.classList.remove('hit-flash');void el.offsetWidth;el.classList.add('hit-flash')}
  if(enemy.serrated&&isDirectAttack&&cardType==='physical'&&enemy.hp>0&&act>0){
    enemy.str+=1;const pos=getEnemyCenter(enemy.uid);spawnOnomatopoeia('SERRILHADO +1 FOR!',pos.x,pos.y-35,'#f87171');
  }
  if((enemy.isBoss||enemy.isSecret||['giant','guardian09','mimic'].includes(enemy.kind))&&!enemy.phase2&&enemy.hp>0&&enemy.hp<=Math.floor(enemy.maxHp*.5))activateBossPhase2(enemy);
  if(enemy.hp<=0){
    if(!tutorialState.active){
      state.stats.enemiesKilled++;
      if(state.evolutionRun?.specialization==='sangue'&&!state.evolutionRun.firstKillHealed&&(evolutionPermanent('sangue','sangue_colheita')||evolutionRunBonus('run_blood_harvest'))){state.evolutionRun.firstKillHealed=true;state.hp=Math.min(state.maxHp,state.hp+(evolutionRunBonus('run_blood_harvest')?5:3));}
      if(enemy.isSecret)state.stats.secretsKilled=(state.stats.secretsKilled||0)+1;
      if(state.combat&&state.combat.firstEnemyKilledTurn===null)state.combat.firstEnemyKilledTurn=state.combat.turnNumber;
    }
    if(state.combat&&state.combat.forcedAuraThisTurn&&hasRelic('pacto_vampirico')){
      state.hp=Math.min(state.maxHp,state.hp+5);gainPlayerEnergy(1,false);AudioFX.heal();
      const pz=document.getElementById('player-portrait').getBoundingClientRect();
      spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#34d399',84);
      spawnOnomatopoeia('+5 HP / +1 EN (PACTO)',pz.left+10,pz.top+15,'#34d399');
    }
    return{killed:true,actual:act};
  }
  return{killed:false,actual:act};
}
function getEnemyCenter(eUid){const el=document.querySelector(`[data-enemy-uid="${eUid}"]`);if(!el)return{x:window.innerWidth*.65,y:window.innerHeight*.4};const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}}

function sealCardIdForRestOfCombat(cardId){
  const cb=state.combat;if(!cb)return;
  for(let i=cb.hand.length-1;i>=0;i--)if(cb.hand[i].id===cardId)cb.exhaustPile.push(cb.hand.splice(i,1)[0]);
  for(let i=cb.drawPile.length-1;i>=0;i--)if(cb.drawPile[i].id===cardId)cb.exhaustPile.push(cb.drawPile.splice(i,1)[0]);
  for(let i=cb.discardPile.length-1;i>=0;i--)if(cb.discardPile[i].id===cardId)cb.exhaustPile.push(cb.discardPile.splice(i,1)[0]);
}

function executeCard(card,targetUid){
  const cb=state.combat,tpl=CARD_DB[card.id],check=canPlayCard(card);if(!check.ok)return;
  const cost=getCardEffectiveCost(card);cb.selectedCardUid=null;
  if(!tutorialState.active){
    state.stats.cardsPlayed++;
    cb.cardPlaysThisTurn[card.id]=(cb.cardPlaysThisTurn[card.id]||0)+1;
    cb.cardPlaysThisCombat[card.id]=(cb.cardPlaysThisCombat[card.id]||0)+1;
    if(tpl.type==='supreme')cb.supremeUsedThisTurn=true;
  }
  if(cb.energy>=cost){cb.energy-=cost;if(tpl.type==='aura')cb.auraEnergySpent+=cost;else cb.nonAuraEnergySpent+=cost}
  else{
    const rate=getForceAuraRate(cb),miss=cost-cb.energy,paid=cb.energy,hpLost=miss*rate;
    cb.energy=0;if(tpl.type==='aura')cb.auraEnergySpent+=paid;else cb.nonAuraEnergySpent+=paid;
    cb.forceAuraUses=(cb.forceAuraUses||0)+1;cb.forcedAuraThisTurn=true;cb.usedForceAuraAnyTime=true;
    if(!tutorialState.active)state.stats.forcedAuraCount++;
    const pz=document.getElementById('player-portrait').getBoundingClientRect();
    AudioFX.heavyHit();spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#ff384c',80);
    spawnOnomatopoeia(`FORÇAR -${hpLost} HP!`,pz.left+10,pz.top+30,'#ff384c');
    if(applyPlayerSelfHpLoss(hpLost,true))return;
  }
  if(tpl.type==='aura'){
    cb.firstAuraUsed=true;cb.auraPlayedThisTurn++;
    if(hasRelic('fragmento_estelar')&&cb.auraPlayedThisTurn===2&&!hasRelic('corpo_etero')){cb.block+=4;AudioFX.shield()}
  }
  if(tpl.causesExhaustRisk)cb.nebulousRisk=true;
  const idx=cb.hand.findIndex(c=>c.uid===card.uid);if(idx!==-1)cb.hand.splice(idx,1);
  const upg=card.upgraded;
  if(tpl.hpLoss&&applyPlayerSelfHpLoss(upg&&tpl.upgHpLoss!==undefined?tpl.upgHpLoss:tpl.hpLoss,true))return;
  const healSelfVal=(upg&&tpl.upgHealSelf!==undefined)?tpl.upgHealSelf:(tpl.healSelf||0);
  if(healSelfVal>0){
    state.hp=Math.min(state.maxHp,state.hp+healSelfVal);AudioFX.heal();
    const pz=document.getElementById('player-portrait').getBoundingClientRect();
    spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#34d399',82);
    spawnOnomatopoeia(`+${healSelfVal} HP!`,pz.left+20,pz.top+20,'#34d399');
  }
  if(tpl.reduceTension)cb.tension=Math.max(0,cb.tension-tpl.reduceTension);
  if(tpl.cureExhaust){cb.exhaustedThisTurn=false;cb.exhaustionNextTurn=false;cb.nebulousRisk=false}
  const enGain=(upg&&tpl.upgGainEnergy!==undefined)?tpl.upgGainEnergy:(tpl.gainEnergy||0);
  if(enGain>0)gainPlayerEnergy(enGain,false);
  if(tpl.gainStr)cb.strength+=(upg&&tpl.upgStr?tpl.upgStr:tpl.gainStr);
  if(tpl.ecstasyBurst&&cb.tension>=50){
    cb.tempStrThisTurn+=(upg?5:3);
    if(upg)gainPlayerEnergy(1,false);
    drawCards(2,true);AudioFX.aura();
    const pz=document.getElementById('player-portrait').getBoundingClientRect();
    spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#fde047',90);
    spawnOnomatopoeia(`ÊXTASE! +${upg?5:3} FOR${upg?' / +1 EN':''}`,pz.left+5,pz.top+10,'#fde047');
  }
  if(tpl.adrenalinePulse){
    if(cb.tension>=50){
      gainPlayerEnergy(2,false);cb.tempStrThisTurn+=(upg?5:3);AudioFX.aura();
      const pz=document.getElementById('player-portrait').getBoundingClientRect();
      spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#fde047',90);
      spawnOnomatopoeia(`PULSO +2 EN / +${upg?5:3} FOR`,pz.left+5,pz.top+10,'#fde047');
    }else addTension(upg&&tpl.upgTension?tpl.upgTension:25);
  }
  if(tpl.block){
    if(hasRelic('corpo_etero')){const pz=document.getElementById('player-portrait').getBoundingClientRect();spawnOnomatopoeia('ETÉREO: 0 BLOQ!',pz.left+10,pz.top+40,'#c77dff')}
    else{
      let blkVal=(upg&&tpl.upgBlock?tpl.upgBlock:tpl.block);
      if(hasRelic('adrenalina_letal'))blkVal=Math.max(0,blkVal-2);
      cb.block+=blkVal;AudioFX.shield();
      const pz=document.getElementById('player-portrait').getBoundingClientRect();
      spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#38bdf8',78);
    }
  }
  if(tpl.thornsBleed)cb.thornsBleed+=(upg&&tpl.upgThornsBleed?tpl.upgThornsBleed:tpl.thornsBleed);
  if(tpl.removeBrokenWrist){
    const bi=cb.hand.findIndex(c=>c.id==='pulso_quebrado');
    if(bi!==-1){cb.exhaustPile.push(cb.hand.splice(bi,1)[0]);if(upg&&tpl.upgDrawOnRemove)drawCards(tpl.upgDrawOnRemove,true)}
  }

  const hadBarrierBefore=cb.barrier>0;
  const baseBar=(upg&&tpl.upgBarrier!==undefined)?tpl.upgBarrier:(tpl.barrier||0);
  if(baseBar>0){
    let bGain=baseBar;
    if(tpl.bonusBarrierNoBlock&&cb.block===0)bGain+=(upg&&tpl.upgBonusBarrierNoBlock?tpl.upgBonusBarrierNoBlock:tpl.bonusBarrierNoBlock);
    if(tpl.bonusBarrierIfBarrier&&hadBarrierBefore)bGain+=(upg&&tpl.upgBonusBarrierIfBarrier?tpl.upgBonusBarrierIfBarrier:tpl.bonusBarrierIfBarrier);
    gainPlayerBarrier(bGain,upg&&tpl.upgReflect?tpl.upgReflect:(tpl.reflect||3));
    if(hadBarrierBefore&&upg&&tpl.upgDrawIfAlreadyBarrier)drawCards(tpl.upgDrawIfAlreadyBarrier,true);
    AudioFX.aura();const pz=document.getElementById('player-portrait').getBoundingClientRect();
    spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,tpl.type==='supreme'?'#fde047':'#c77dff',98);
    spawnOnomatopoeia(tpl.type==='supreme'?'AURA SUPREMA!!':'VROOOMMM!',pz.left+10,pz.top+10,tpl.type==='supreme'?'#fde047':'#c77dff');
  }
  if(tpl.convertBlockToBarrier&&cb.block>0){
    const conv=cb.block;cb.block=0;gainPlayerBarrier(conv,upg&&tpl.upgReflect?tpl.upgReflect:(tpl.reflect||5));
    const pz=document.getElementById('player-portrait').getBoundingClientRect();
    spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#e9d5ff',96);
    spawnOnomatopoeia(`SINGULARIDADE +${conv} BAR!`,pz.left+5,pz.top+40,'#e9d5ff');
  }
  if(tpl.doubleBarrier){
    const mb=upg&&tpl.upgMinBarrier?tpl.upgMinBarrier:tpl.minBarrier;
    const maxG=upg&&tpl.upgMaxDoubleGain?tpl.upgMaxDoubleGain:(tpl.maxDoubleGain||12);
    if(cb.barrier>0)gainPlayerBarrier(Math.min(maxG,cb.barrier),3);else gainPlayerBarrier(mb,3);
    AudioFX.aura();const pz=document.getElementById('player-portrait').getBoundingClientRect();
    spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#c77dff',92);
    spawnOnomatopoeia('ESPELHO CÓSMICO!',pz.left+10,pz.top+20,'#c77dff');
  }
  const discAura=(upg&&tpl.upgReduceAuraHandCost!==undefined)?tpl.upgReduceAuraHandCost:(tpl.reduceAuraHandCost||0);
  if(discAura>0){cb.auraCostDiscountThisTurn=(cb.auraCostDiscountThisTurn||0)+discAura;AudioFX.aura()}
  if(tpl.vulnAll){cb.enemies.filter(e=>e.hp>0).forEach(e=>e.vuln+=(upg&&tpl.upgVulnAll?tpl.upgVulnAll:tpl.vulnAll));AudioFX.debuff()}
  if(tpl.weakAll){cb.enemies.filter(e=>e.hp>0).forEach(e=>e.weak+=(upg&&tpl.upgWeakAll?tpl.upgWeakAll:tpl.weakAll));AudioFX.debuff()}
  if(tpl.barrierPerEnemy){
    const aliveCnt=cb.enemies.filter(e=>e.hp>0).length;
    if(aliveCnt>0){gainPlayerBarrier((upg&&tpl.upgBarrierPerEnemy?tpl.upgBarrierPerEnemy:tpl.barrierPerEnemy)*aliveCnt,upg&&tpl.upgReflect?tpl.upgReflect:(tpl.reflect||3));AudioFX.aura()}
  }

  let implosionDmg=null;
  if(tpl.spendBarrierDmgMult){
    const spent=cb.barrier;cb.barrier=0;cb.reflectPower=0;
    const mult=upg&&tpl.upgSpendBarrierDmgMult?tpl.upgSpendBarrierDmgMult:tpl.spendBarrierDmgMult;
    const minD=(upg&&tpl.upgMinDmg)?tpl.upgMinDmg:(tpl.minDmg||5);
    implosionDmg=Math.max(minD,Math.floor(spent*mult));
  }
  let burstHits=null;
  if(tpl.tensionBurstHits){const spend=Math.min(45,cb.tension);cb.tension-=spend;burstHits=1+Math.floor(spend/15)}

  let preTensionForDmg=cb.tension;
  if(tpl.spendTension)cb.tension=Math.max(0,cb.tension-tpl.spendTension);

  if(tpl.dmg!==undefined||tpl.tensionDmgRatio||tpl.barrierDmgBonus||implosionDmg!==null){
    const targets=tpl.target==='all'?cb.enemies.filter(e=>e.hp>0):cb.enemies.filter(e=>e.uid===targetUid&&e.hp>0);
    const hits=burstHits!==null?burstHits:(tpl.hits||1),onos=['SLACKHS!!','SWINHGG!!','CRACK!!','RIPPP!!'];
    const applySangueRes=(tpl.type==='physical'&&cb.resonance&&cb.resonance.key==='sangue'&&!cb.firstPhysicalUsed);
    if(applySangueRes)cb.firstPhysicalUsed=true;

    targets.forEach(en=>{
      const pos=getEnemyCenter(en.uid),wasMarked=isEnemyMarkedForExecution(en);
      const startedNoBlock=en.block===0;
      const bleedReq=(upg&&tpl.upgRefundIfBleedHigh)?tpl.upgRefundIfBleedHigh:(tpl.refundIfBleedHigh||999);
      const startedHighBleed=(tpl.refundIfBleedHigh&&en.bleed>=bleedReq);
      if(tpl.destroyDefenses)en.block=0;
      if(tpl.healIfBleed&&en.bleed>0&&(!tpl.healOncePerTurn||!cb.sedeHealedThisTurn)){
        cb.sedeHealedThisTurn=true;state.hp=Math.min(state.maxHp,state.hp+(upg&&tpl.upgHealIfBleed?tpl.upgHealIfBleed:tpl.healIfBleed));AudioFX.heal();
      }
      if(tpl.healPerBleed&&en.bleed>0){
        const perB=(upg&&tpl.upgHealPerBleed)?tpl.upgHealPerBleed:tpl.healPerBleed;
        const maxH=(upg&&tpl.upgMaxHealPerBleed)?tpl.upgMaxHealPerBleed:(tpl.maxHealPerBleed||8);
        const hg=Math.min(maxH,en.bleed*perB);state.hp=Math.min(state.maxHp,state.hp+hg);AudioFX.heal();
      }
      let killedHere=false;
      for(let h=0;h<hits;h++){
        if(en.hp<=0)break;
        let base=0;
        if(implosionDmg!==null)base=implosionDmg;
        else if(tpl.tensionDmgRatio)base=Math.floor(preTensionForDmg*(upg&&tpl.upgRatio?tpl.upgRatio:tpl.tensionDmgRatio));
        else if(tpl.barrierDmgBonus)base=cb.barrier+(upg&&tpl.upgDmg?tpl.upgDmg:tpl.dmg);
        else base=(upg&&tpl.upgDmg?tpl.upgDmg:tpl.dmg);
        if(tpl.consumeBleedMult&&h===0&&en.bleed>0){
          const mult=upg&&tpl.upgConsumeBleedMult?tpl.upgConsumeBleedMult:tpl.consumeBleedMult;
          base+=Math.floor(en.bleed*mult);en.bleed=0;
        }
        if(tpl.bonusIfBleed&&en.bleed>0)base+=(upg&&tpl.upgBonusIfBleed?tpl.upgBonusIfBleed:tpl.bonusIfBleed);
        const res=dealDamageToEnemy(en,calcPlayerAttackDamage(base,tpl.type,en,tpl.ignoreShield),tpl.ignoreShield,true,tpl.type);
        if(res.killed){
          killedHere=true;
          if(tpl.drawOnKill)drawCards(upg&&tpl.upgDrawOnKill?tpl.upgDrawOnKill:tpl.drawOnKill,true);
          if(tpl.healOnKill){state.hp=Math.min(state.maxHp,state.hp+(upg&&tpl.upgHeal?tpl.upgHeal:tpl.healOnKill));AudioFX.heal();cb.tension=Math.max(0,cb.tension-20)}
        }
      }
      if(startedHighBleed||killedHere){
        if(tpl.refundIfBleedHigh){
          state.hp=Math.min(state.maxHp,state.hp+(upg?6:4));AudioFX.heal();
          drawCards(1,true);
          if(upg)gainPlayerEnergy(1,false);
        }
      }
      if(killedHere&&wasMarked&&tpl.type==='physical'){
        let msg='EXECUÇÃO! +1 CARTA';
        if(!cb.chainEnergyUsedThisTurn){cb.chainEnergyUsedThisTurn=true;gainPlayerEnergy(1,false);msg='EXECUÇÃO! +1 EN / +1 CARTA'}
        drawCards(1,true);if(!tutorialState.active)state.stats.chainExecutions++;
        if(cb.resonance&&cb.resonance.key==='sangue')cb.strength+=1;
        if(hasRelic('sede_rubra')){
          state.hp=Math.min(state.maxHp,state.hp+4);AudioFX.heal();
          cb.enemies.filter(o=>o.hp>0).forEach(o=>applyBleedToEnemy(o,2));
        }
        AudioFX.execute();spawnImpactRing(pos.x,pos.y,'#fde047',96);
        spawnOnomatopoeia(msg,pos.x,pos.y-50,'#fde047');
      }
      if(tpl.doubleBleed&&en.hp>0){
        const maxDB=upg&&tpl.upgMaxDoubleBleed?tpl.upgMaxDoubleBleed:(tpl.maxDoubleBleed||10);
        applyBleedToEnemy(en,Math.min(maxDB,en.bleed));AudioFX.bleed();
      }
      const vAdd=(upg&&tpl.upgVuln!==undefined)?tpl.upgVuln:(tpl.vuln||0);
      if(vAdd>0&&en.hp>0)en.vuln+=vAdd;
      let ba=tpl.bleed?(upg&&tpl.upgBleed?tpl.upgBleed:tpl.bleed):0;
      if(tpl.bleedIfNoBlock&&startedNoBlock)ba+=(upg&&tpl.upgBleedIfNoBlock?tpl.upgBleedIfNoBlock:tpl.bleedIfNoBlock);
      if(tpl.type==='physical'&&hasRelic('cutelo_cego'))ba+=2;
      if(applySangueRes)ba+=1;
      if(cheatState.sangria)ba+=3;
      if(ba>0&&en.hp>0)applyBleedToEnemy(en,ba);
      const fc=tpl.type==='supreme'?'#fde047':(tpl.type==='aura'?'#c77dff':'#ff2a44');
      spawnSlashFX(pos.x,pos.y,fc,hits>1||tpl.id==='cuther_meater'||tpl.type==='supreme'||implosionDmg!==null?3:1);
      if(!(killedHere&&wasMarked&&tpl.type==='physical'))spawnOnomatopoeia(tpl.id==='cuther_meater'?'CUTHER MEATER!!':onos[Math.floor(Math.random()*onos.length)],pos.x,pos.y-25,fc);
    });
    if(tpl.type==='aura'||tpl.type==='supreme')AudioFX.aura();AudioFX.slash();triggerShake(tpl.id==='cuther_meater'||tpl.type==='supreme'||(tpl.dmg||0)>=12||implosionDmg!==null);
  }else if((tpl.vuln||(upg&&tpl.upgVuln))&&targetUid){
    const t=cb.enemies.find(e=>e.uid===targetUid&&e.hp>0);
    if(t){t.vuln+=(upg&&tpl.upgVuln?tpl.upgVuln:tpl.vuln);AudioFX.debuff()}
  }
  if(tpl.weak&&targetUid){const t=cb.enemies.find(e=>e.uid===targetUid&&e.hp>0);if(t){t.weak+=(upg&&tpl.upgWeak?tpl.upgWeak:tpl.weak);AudioFX.debuff();const p=getEnemyCenter(t.uid);spawnOnomatopoeia('INTIMIDADO!',p.x,p.y-20,'#f87171')}}
  const drw=(upg&&tpl.upgDraw!==undefined)?tpl.upgDraw:(tpl.draw||0);
  if(drw>0)drawCards(drw,true);
  if(tpl.tension)addTension(upg&&tpl.upgTension?tpl.upgTension:tpl.tension);
  const htDraw=(upg&&tpl.upgDrawIfHighTension)?tpl.upgDrawIfHighTension:(tpl.drawIfHighTension||0);
  if(htDraw>0&&cb.tension>=50)drawCards(htDraw,true);

  const reachedPhaseCap=!tutorialState.active&&(cb.cardPlaysThisCombat[card.id]||0)>=10;
  if(tpl.exhaustSelf||reachedPhaseCap){
    cb.exhaustPile.push(card);
    if(reachedPhaseCap){sealCardIdForRestOfCombat(card.id);spawnOnomatopoeia(`${tpl.name} SELADA (10/10)!`,window.innerWidth/2,window.innerHeight/2,'#f59e0b')}
  }else cb.discardPile.push(card);

  evaluateExhaustionRisk();updateTopBar();renderCombat();if(tutorialState.active)return;
  if(cb.finnTriggered&&Number(state.currentChapter||1)===1){triggerFinnInterrogation();return}
  if(cb.enemies.every(e=>e.hp<=0)){setTimeout(()=>onCombatVictory(),420);return}
  checkOutOfOptionsDefeat();
}

async function endPlayerTurn(fromTutorial=false){
  if(tutorialState.active&&!fromTutorial)return;const cb=state.combat;if(!cb||(cb.busy&&!fromTutorial))return;
  clearDragArtifacts();
  AudioFX.click();cb.busy=true;cb.selectedCardUid=null;evaluateExhaustionRisk();cb.exhaustedThisTurn=cb.exhaustionNextTurn;cb.exhaustionNextTurn=false;
  if(cb.weak>0)cb.weak--;if(cb.limitBreakActive)cb.limitBreakActive=false;
  while(cb.hand.length>0)cb.discardPile.push(cb.hand.pop());renderCombat();
  const spd=fromTutorial?(settings.tutorialSpeed==='slow'?1.4:1):getSpeedFactor();
  const vulnToTick=cb.vuln>0?1:0;
  cb.tookDmgThisEnemyTurn=false;

  if(cb.contamination>0){
    await sleep(160*spd);if(fromTutorial&&!tutorialState.active)return;
    let cDmg=3;
    if(cb.barrier>0){const ab=Math.min(cb.barrier,cDmg);cb.barrier-=ab;cDmg-=ab;if(ab>0&&state.evolutionRun?.specialization==='aura'&&!state.evolutionRun.firstBarrierTriggered&&evolutionPermanent('aura','aura_singularidade')){cb.strength+=1;state.evolutionRun.firstBarrierTriggered=true;spawnOnomatopoeia('SINGULARIDADE +1 FOR',window.innerWidth/2,145,'#a78bfa')}}
    if(cb.block>0&&cDmg>0){const ab=Math.min(cb.block,cDmg);cb.block-=ab;cDmg-=ab}
    if(cDmg>0){state.hp=Math.max(0,state.hp-cDmg);state.stats.playerDamageTaken=(state.stats.playerDamageTaken||0)+cDmg;flashBloodVignette()}
    cb.contamination--;
    const pz=document.getElementById('player-portrait').getBoundingClientRect();
    AudioFX.bleed();spawnOnomatopoeia(cDmg>0?`CONTAMINAÇÃO -${cDmg}`:'CONTAMINAÇÃO BLOQ.',pz.left+15,pz.top+30,'#fb923c');
    if(!fromTutorial&&state.hp<=0){updateTopBar();renderCombat();setTimeout(()=>triggerGameOver(false,'Sucumbiu à Contaminação Química.'),360);return}
  }

  for(const en of cb.enemies){
    if(en.hp<=0)continue;
    if(en.bleed>0){
      await sleep(180*spd);if(fromTutorial&&!tutorialState.active)return;
      const bd=en.bleed,pos=getEnemyCenter(en.uid),res=dealDamageToEnemy(en,bd,true,false);
      if(!hasRelic('lamina_sanguessuga')&&!cheatState.sangria)en.bleed=Math.max(0,en.bleed-1);
      AudioFX.bleed();spawnImpactRing(pos.x,pos.y,'#ef4444',58);
      spawnOnomatopoeia(`SANGRAR -${bd}`,pos.x,pos.y-20,'#ef4444');renderCombat();
      if(!fromTutorial&&cb.finnTriggered&&Number(state.currentChapter||1)===1){triggerFinnInterrogation();return}
      if(!fromTutorial&&res.killed&&cb.enemies.every(e=>e.hp<=0)){setTimeout(()=>onCombatVictory(),360);return}
    }
  }
  cb.enemies.forEach(e=>{if(e.hp>0)e.block=0});
  renderCombat();

  for(const en of cb.enemies){
    if(en.hp<=0)continue;await sleep(230*spd);if(fromTutorial&&!tutorialState.active)return;
    const it=en.intent,pos=getEnemyCenter(en.uid);window.animEnemyAct?.(en.uid,it.ranged?'ranged':it.type);
    if(en.kind==='zealot'&&!en.hitThisTurn){en.str+=2;AudioFX.alarm();spawnOnomatopoeia('FRENESI! +2 FORÇA',pos.x,pos.y-42,'#ff384c')}

    if(it.type==='flee'){
      en.fleeIn--;
      if(en.fleeIn<=0){
        en.hp=0;en.fled=true;
        if(en.kind==='coward'){state.baseAlert=true;AudioFX.alarm();spawnOnomatopoeia('ALARME SOADO!!',pos.x,pos.y-30,'#fbbf24');updateTopBar()}
        else{AudioFX.click();spawnOnomatopoeia('RECUOU!',pos.x,pos.y-30,'#94a3b8')}
      }else spawnOnomatopoeia(`FOGE EM ${en.fleeIn}!`,pos.x,pos.y-20,'#fde047');
    }
    else if(it.type==='defend'){en.block+=it.block;if(it.gainStr)en.str+=it.gainStr;AudioFX.shield();spawnImpactRing(pos.x,pos.y,'#38bdf8',64);spawnOnomatopoeia(`+${it.block} BLOQ`,pos.x,pos.y-20,'#38bdf8')}
    else if(it.type==='support'){
      if(it.sub==='team_shield'){cb.enemies.filter(a=>a.hp>0).forEach(a=>a.block+=it.blockAll);AudioFX.shield();spawnImpactRing(pos.x,pos.y,'#38bdf8',80);spawnOnomatopoeia(`FALANGE +${it.blockAll}!`,pos.x,pos.y-20,'#38bdf8')}
      else if(it.sub==='team_rally'){cb.enemies.filter(a=>a.hp>0).forEach(a=>{a.block+=it.blockAll;a.str+=it.strAll});AudioFX.shield();spawnImpactRing(pos.x,pos.y,'#34d399',80);spawnOnomatopoeia(`FORMAÇÃO +${it.blockAll}B/+${it.strAll}F!`,pos.x,pos.y-20,'#34d399')}
      else if(it.sub==='shield_solo'){en.block+=it.block;addTension(it.tensionPlayer||15);AudioFX.shield();spawnOnomatopoeia(`+${it.block} BLOQ / +15% TENS`,pos.x,pos.y-20,'#38bdf8')}
      else if(it.sub==='medic_heal'){
        const allies=cb.enemies.filter(a=>a.hp>0&&a.uid!==en.uid).sort((a,b)=>(a.hp/a.maxHp)-(b.hp/b.maxHp));
        const tgt=allies[0]||en;
        tgt.hp=Math.min(tgt.maxHp,tgt.hp+it.healAmt);
        cb.enemies.filter(a=>a.hp>0).forEach(a=>a.bleed=Math.max(0,a.bleed-2));
        AudioFX.heal();const tPos=getEnemyCenter(tgt.uid);spawnImpactRing(tPos.x,tPos.y,'#34d399',68);spawnOnomatopoeia(`CURA +${it.healAmt}!`,tPos.x,tPos.y-20,'#34d399');
      }
      else if(it.sub==='medic_stim'){
        const allies=cb.enemies.filter(a=>a.hp>0&&a.uid!==en.uid).sort((a,b)=>b.hp-a.hp);
        const tgt=allies[0]||en;
        tgt.str+=it.strAlly;tgt.block+=it.blockAlly;AudioFX.aura();const tPos=getEnemyCenter(tgt.uid);spawnOnomatopoeia(`+${it.strAlly} FOR / +${it.blockAlly} BLOQ`,tPos.x,tPos.y-20,'#34d399');
      }
      else if(it.sub==='sabotage_jam'){
        if(it.weakPlayer)cb.weak+=it.weakPlayer;if(it.vulnPlayer)cb.vuln+=it.vulnPlayer;if(it.tensionPlayer)addTension(it.tensionPlayer);
        AudioFX.debuff();spawnOnomatopoeia('INTERFERÊNCIA!',pos.x,pos.y-25,'#34d399');
      }
      else if(it.sub==='sabotage_pulse'){
        en.block+=it.block;cb.drawPile.push(makeCardInstance('pulso_quebrado'));cb.drawPile=shuffle(cb.drawPile);
        AudioFX.debuff();spawnOnomatopoeia('+PULSO QUEBRADO!',pos.x,pos.y-25,'#f59e0b');
      }
    }
    else if(it.sub==='laser_aim'){cb.vuln+=it.vulnPlayer;en.str+=it.gainStr;AudioFX.debuff();spawnOnomatopoeia('MIRA TRAVADA!',pos.x,pos.y-20,'#ff384c')}
    else if(it.type==='attack'||it.type==='ranged'||(it.type==='special'&&it.dmg!==undefined)){
      const hits=it.hits||1;
      let totalUnblockedHpDmg=0;
      for(let h=0;h<hits;h++){
        if(en.hp<=0)break;
        let dmg=calcEnemyIntentDamage(en);
        if(it.ranged)AudioFX.gunshot();else AudioFX.heavyHit();
        if(it.drainBarrier&&cb.barrier>0){const dr=Math.min(cb.barrier,it.drainBarrier);cb.barrier-=dr;spawnOnomatopoeia(`DRENOU -${dr} BAR!`,pos.x,pos.y-42,'#38bdf8')}
        let rem=dmg,bAbs=0;
        if(cb.barrier>0){
          bAbs=Math.min(cb.barrier,rem);cb.barrier-=bAbs;rem-=bAbs;
          if(rem===0&&bAbs>0&&hasRelic('nucleo_nebular'))addTension(10);
          const canReflect=it.ranged||hasRelic('espelho_cosmico');
          if(canReflect&&bAbs>0){
            const baseRef=(cb.reflectPower||3)+(hasRelic('corpo_etero')?4:0);
            const mult=hasRelic('espelho_cosmico')?2:1;
            let rd=Math.max(1,Math.min(bAbs,baseRef)*mult);
            if(hasRelic('espelho_cosmico')){rd=Math.min(8,rd);en.block=Math.max(0,en.block-2)}
            dealDamageToEnemy(en,rd,false,false,'aura');AudioFX.reflect();spawnSlashFX(pos.x,pos.y,'#c77dff',1);spawnOnomatopoeia(`REFLETIDO -${rd}!`,pos.x,pos.y-30,'#c77dff');
          }
        }
        if(!it.pierceBlock&&cb.block>0&&rem>0){
          const effBlock=it.pierceHalf?Math.floor(cb.block*0.5):cb.block;
          const blk=Math.min(effBlock,rem);
          cb.block=Math.max(0,cb.block-blk);rem-=blk;if(rem===0)AudioFX.shield();
        }
        if(cb.thornsBleed>0&&en.hp>0)applyBleedToEnemy(en,cb.thornsBleed);
        const pz=document.getElementById('player-portrait').getBoundingClientRect();
        if(rem>0){
          state.hp=Math.max(0,state.hp-rem);
          state.stats.playerDamageTaken=(state.stats.playerDamageTaken||0)+rem;
          cb.enemyDamageTaken+=rem;
          if(en.isBoss)state.stats.bossDamageTaken=(state.stats.bossDamageTaken||0)+rem;
          cb.tookDmgThisEnemyTurn=true;totalUnblockedHpDmg+=rem;
          flashBloodVignette();triggerShake(rem>=10);
          spawnSlashFX(pz.left+pz.width/2,pz.top+pz.height/2,'#ef4444',1);
          spawnOnomatopoeia(`-${rem} HP`,pz.left+40,pz.top+40,'#ef4444');addTension(Math.min(20,6+Math.floor(rem/2)));
        }else{
          spawnImpactRing(pz.left+pz.width/2,pz.top+pz.height/2,'#38bdf8',64);
          spawnOnomatopoeia('BLOQUEADO!',pz.left+30,pz.top+30,'#38bdf8');
        }
        if(!fromTutorial&&state.hp<=0){updateTopBar();renderCombat();setTimeout(()=>triggerGameOver(false,`Derrotado por ${en.name}.`),360);return}
        if(!fromTutorial&&cb.finnTriggered&&Number(state.currentChapter||1)===1){triggerFinnInterrogation();return}
        if(hits>1&&h<hits-1)await sleep(140*spd);
      }
      const pz=document.getElementById('player-portrait').getBoundingClientRect();
      if(it.sub==='grab'||it.addBrokenWrist){cb.drawPile.push(makeCardInstance('pulso_quebrado'));cb.drawPile=shuffle(cb.drawPile);AudioFX.debuff();spawnOnomatopoeia('+PULSO QUEBRADO!',pz.left+10,pz.top+80,'#f59e0b')}
      if(it.applyContamination){cb.contamination=Math.max(cb.contamination,it.applyContamination);AudioFX.debuff();spawnOnomatopoeia('+CONTAMINAÇÃO 2T!',pz.left+10,pz.top+80,'#fb923c')}
      if(it.weakOnHpDmg&&totalUnblockedHpDmg>0){cb.weak+=it.weakOnHpDmg;AudioFX.debuff()}
      if(it.weakPlayer){cb.weak+=it.weakPlayer;AudioFX.debuff()}
      if(it.vulnPlayer){cb.vuln+=it.vulnPlayer;AudioFX.debuff()}
      if(it.tensionPlayer)addTension(it.tensionPlayer);
    }else if(it.type==='special'){
      if(it.block)en.block+=it.block;
      if(it.weakPlayer){cb.weak+=it.weakPlayer;AudioFX.debuff()}
      if(it.vulnPlayer){cb.vuln+=it.vulnPlayer;AudioFX.debuff()}
      if(it.tensionPlayer)addTension(it.tensionPlayer);
      if(it.sub==='taunt'){addTension(25);AudioFX.debuff();spawnOnomatopoeia('"Lembra da garota?!" +25% TENSÃO',pos.x-40,pos.y-30,'#f87171')}
      else if(it.sub==='summon'){cb.enemies.push(createEnemy(Math.random()>.5?'assassin':'patrol'));AudioFX.alarm();spawnOnomatopoeia('REFORÇO!',pos.x,pos.y-30,'#fbbf24')}
      else if(it.sub==='summon_p2'){cb.enemies.push(createEnemy('zealot'));AudioFX.alarm();spawnOnomatopoeia('ZELOTE CONVOCADO!',pos.x,pos.y-30,'#ff384c')}
      else if(it.sub==='reaper_harvest'){AudioFX.debuff();spawnOnomatopoeia('COLHEITA MENTAL!',pos.x,pos.y-30,'#c77dff')}
      else if(it.sub==='exec_intimidate'){AudioFX.debuff();spawnOnomatopoeia('+2 VULNERÁVEL!',pos.x,pos.y-30,'#f97316')}
      else if(it.sub==='vorne_orders'){AudioFX.shield();spawnOnomatopoeia('CONTENÇÃO!',pos.x,pos.y-30,'#38bdf8')}
      else if(it.sub==='vorne_suppress'){AudioFX.debuff();spawnOnomatopoeia('SUPRESSÃO!',pos.x,pos.y-30,'#f97316')}
      else if(it.sub==='vorne_lockdown'){AudioFX.debuff();spawnOnomatopoeia('LOCKDOWN!',pos.x,pos.y-30,'#f97316')}
      else if(it.sub==='nexus_charge'){en.str+=3;en.block+=6;AudioFX.aura();spawnImpactRing(pos.x,pos.y,'#c77dff',78);spawnOnomatopoeia('NÚCLEO +3 FOR / +6 BLOQ!',pos.x,pos.y-30,'#c77dff')}
      else if(it.sub==='nexus_regen'){AudioFX.shield();spawnImpactRing(pos.x,pos.y,'#34d399',72);spawnOnomatopoeia('REGENERAÇÃO!',pos.x,pos.y-30,'#34d399')}
      else if(it.sub==='nexus_fracture'){AudioFX.debuff();spawnOnomatopoeia('MEMÓRIA FRATURADA!',pos.x,pos.y-30,'#c77dff')}
      else if(it.sub==='guardian_scan'){AudioFX.debuff();spawnOnomatopoeia('ALVO ANALISADO!',pos.x,pos.y-30,'#38bdf8')}
      else if(it.sub==='mimic_copy'){if(it.gainStr)en.str+=it.gainStr;AudioFX.aura();spawnOnomatopoeia('PADRÃO COPIADO!',pos.x,pos.y-30,'#c084fc')}
    }
    if(en.weak>0)en.weak--;if(en.vuln>0)en.vuln--;rollNextIntent(en,cb.enemies);updateTopBar();renderCombat();
  }
  if(!fromTutorial&&cb.enemies.every(e=>e.hp<=0)){setTimeout(()=>onCombatVictory(),380);return}
  await sleep(200*spd);if(fromTutorial&&!tutorialState.active)return;
  cb.block=cheatState.imortal&&!hasRelic('corpo_etero')?15:0;
  if(!hasRelic('corpo_etero')){
    if(hasRelic('nucleo_nebular'))cb.barrier=Math.floor(cb.barrier*.75);
    else cb.barrier=Math.floor(cb.barrier*.5);
  }
  if(cheatState.imortal)cb.barrier=Math.max(cb.barrier,10);
  if(cb.barrier===0)cb.reflectPower=0;
  cb.vuln=Math.max(0,cb.vuln-vulnToTick);
  cb.thornsBleed=0;cb.auraEnergySpent=0;cb.nonAuraEnergySpent=0;cb.nebulousRisk=false;cb.firstAuraUsed=false;
  cb.forceAuraUses=0;
  cb.bandagesUsedThisTurn=false;cb.forcedAuraThisTurn=false;cb.sedeHealedThisTurn=false;cb.firstPhysicalUsed=false;
  cb.chainEnergyUsedThisTurn=false;cb.surgeUsedThisTurn=false;cb.supremeUsedThisTurn=false;cb.cardPlaysThisTurn={};
  cb.auraPlayedThisTurn=0;cb.auraCostDiscountThisTurn=0;cb.tempStrThisTurn=0;cb.turnNumber=(cb.turnNumber||1)+1;
  if(hasRelic('relogio_quebrado')){
    if(!cb.tookDmgThisEnemyTurn)addTension(10);
    else cb.tempStrThisTurn+=2;
  }
  if(!fromTutorial&&hasRelic('furia_cega')&&cb.tension>=75&&state.hp>1){
    state.hp=Math.max(1,state.hp-2);flashBloodVignette();
    const pz=document.getElementById('player-portrait').getBoundingClientRect();
    spawnOnomatopoeia('FÚRIA CEGA -2 HP',pz.left+10,pz.top+30,'#ff384c');
  }
  cb.enemies.forEach(e=>{if(e.hp>0)e.hitThisTurn=false});
  const baseMaxEn=getBaseMaxEnergy();
  cb.maxEnergy=cb.exhaustedThisTurn?Math.max(1,baseMaxEn-1):baseMaxEn;cb.energy=cb.maxEnergy;cb.busy=false;
  if(!fromTutorial){
    drawCards(getTurnDrawAmount(),false);
    rollTurnEndSpecialCards();
    if(checkOutOfOptionsDefeat())return;
    enforceDamageCardRule();
  }
  renderCombat();
}
function sleep(ms){return new Promise(r=>setTimeout(r,ms))}

function updateObjectiveStatus(cb){
  const bar=document.getElementById('combat-objective-bar');
  if(!bar)return;
  if(!cb||!cb.combatMod){bar.className='combat-objective-bar';bar.innerHTML='';return}
  const m=cb.combatMod;
  let stateCls='active';
  if(m.id==='no_force'&&cb.usedForceAuraAnyTime)stateCls='active failed';
  else if(m.id==='fast_kill'&&cb.firstEnemyKilledTurn!==null&&cb.firstEnemyKilledTurn<=3)stateCls='active done';
  else if(m.id==='fast_kill'&&cb.turnNumber>3&&cb.firstEnemyKilledTurn===null)stateCls='active failed';
  else if(m.id==='survive_3'&&cb.turnNumber>=3&&state.hp>=state.maxHp*0.5)stateCls='active done';
  bar.className=`combat-objective-bar ${stateCls}`;
  bar.innerHTML=`${vi('star',14)} <span>${m.text}</span> <span style="opacity:.75;">(Turno ${cb.turnNumber||1})</span>`;
}

function renderCombat(){
  clearDragArtifacts();
  const cb=state.combat;if(!cb)return;
  updateObjectiveStatus(cb);
  updateTension100Visuals();
  const pz=document.getElementById('player-zone');pz.classList.toggle('limit-break',cb.limitBreakActive);pz.classList.toggle('cosmic-barrier',cb.barrier>0);
  const portrait=document.getElementById('player-portrait'),ring=document.getElementById('barrier-ring');
  portrait.innerHTML=getButcherSVG(cb.limitBreakActive||cb.tension>=100,cb.barrier>0);portrait.appendChild(ring);ring.classList.toggle('active',cb.barrier>0);
  document.getElementById('p-hp-text').textContent=`${state.hp} / ${state.maxHp}`;document.getElementById('p-hp-bar').style.width=`${Math.max(0,(state.hp/state.maxHp)*100)}%`;
  document.getElementById('p-tension-text').textContent=`${cb.tension}%`;document.getElementById('p-tension-bar').style.width=`${cb.tension}%`;

  const relBtn=document.getElementById('btn-release-tension');
  if(relBtn){
    relBtn.className='btn-tension-release';
    if(cb.tension>=100){relBtn.disabled=cb.busy&&!tutorialState.active;relBtn.classList.add('ready-100');relBtn.innerHTML=`${vi('fire',13)} LIMIT BREAK (+1 EN + CUTHER)`}
    else if(cb.tension>=50&&!hasRelic('furia_cega')&&!cb.surgeUsedThisTurn){relBtn.disabled=cb.busy&&!tutorialState.active;relBtn.classList.add('ready-50');relBtn.innerHTML=`${vi('lightning',13)} SURTO 50% (+1 En, +2 For)`}
    else if(cb.surgeUsedThisTurn){relBtn.disabled=true;relBtn.textContent=`Surto usado neste turno (${cb.tension}%)`}
    else if(hasRelic('furia_cega')){relBtn.disabled=true;relBtn.textContent=`Fúria Cega: só aos 100% (${cb.tension}%)`}
    else{relBtn.disabled=true;relBtn.textContent=`Tensão < 50% (${cb.tension}%)`}
  }

  const pSt=document.getElementById('player-statuses');pSt.innerHTML='';
  if(cb.resonance)pSt.innerHTML+=`<div class="status-chip res-chip" title="${cb.resonance.desc}">${vi('star',11)} ${cb.resonance.name.split(':')[0]}</div>`;
  if(cheatState.hardMode)pSt.innerHTML+=`<div class="status-chip rage-mode">${vi('skull',11)} HARD MODE</div>`;
  if(cb.block>0)pSt.innerHTML+=`<div class="status-chip block">${vi('shield',12)} Bloqueio: ${cb.block}</div>`;
  const effRefl=Math.min(hasRelic('espelho_cosmico')?8:99,((cb.reflectPower||3)+(hasRelic('corpo_etero')?4:0))*(hasRelic('espelho_cosmico')?2:1));
  if(cb.barrier>0)pSt.innerHTML+=`<div class="status-chip barrier">${vi('aura',12)} Barreira: ${cb.barrier}${hasRelic('corpo_etero')?'/30':''} (Refl. ${effRefl})</div>`;
  const totStr=cb.strength+(cb.tempStrThisTurn||0);
  if(totStr>0)pSt.innerHTML+=`<div class="status-chip strength">${vi('muscle',12)} Força: +${totStr}</div>`;
  if(cb.weak>0)pSt.innerHTML+=`<div class="status-chip weak">${vi('weak',12)} Fraqueza: ${cb.weak}</div>`;
  if(cb.vuln>0)pSt.innerHTML+=`<div class="status-chip vuln">${vi('vuln',12)} Vulnerável: ${cb.vuln}</div>`;
  if(cb.contamination>0)pSt.innerHTML+=`<div class="status-chip contam">${vi('flask',12)} Contam.: ${cb.contamination}t</div>`;
  if(cb.thornsBleed>0)pSt.innerHTML+=`<div class="status-chip strength">${vi('blood',12)} Contra-Corte: ${cb.thornsBleed}</div>`;
  if(cb.exhaustedThisTurn)pSt.innerHTML+=`<div class="status-chip exhaust">${vi('exhaust',12)} Exaustão (-1 En)</div>`;
  if(cb.limitBreakActive)pSt.innerHTML+=`<div class="status-chip rage-mode">${vi('fire',12)} MODO RAIVA PURA</div>`;

  const orb=document.getElementById('energy-orb'),orbTxt=document.getElementById('energy-orb-txt'),orbCore=document.getElementById('orb-core');
  if(orbTxt)orbTxt.textContent=`${cb.energy}/${cb.maxEnergy}`;orb.classList.toggle('exhausted',cb.exhaustedThisTurn);
  if(orbCore)orbCore.setAttribute('fill',cb.exhaustedThisTurn?'url(#orbExh)':'url(#orbGrad)');
  const bf=document.getElementById('btn-force'),fRate=getForceAuraRate(cb);
  bf.innerHTML=`${vi('lightning',14)} Forçar Aura (${fRate} HP/En): ${cb.forceAura?'ON':'OFF'}`;bf.classList.toggle('active',cb.forceAura);
  const ew=document.getElementById('exhaust-warning');ew.style.display=cb.exhaustionNextTurn?'inline-flex':'none';ew.innerHTML=`${vi('alert',14)} Risco de Exaustão (-1 En)!`;
  const remEl=document.getElementById('combat-remaining-count');
  if(remEl)remEl.textContent=getRemainingStageCardsCount(cb);
  document.getElementById('draw-count').textContent=cb.drawPile.length;document.getElementById('discard-count').textContent=cb.discardPile.length;document.getElementById('deck-count').textContent=state.deck.length;
  document.getElementById('btn-end-turn').disabled=cb.busy;document.getElementById('target-banner').classList.toggle('active',!!cb.selectedCardUid);

  const ez=document.getElementById('enemies-zone');ez.innerHTML='';
  cb.enemies.forEach(e=>{
    const card=document.createElement('div');card.className='enemy-card';card.dataset.enemyUid=e.uid;
    const marked=isEnemyMarkedForExecution(e);
    if(e.hp<=0)card.classList.add('dead');else{if(cb.selectedCardUid)card.classList.add('targetable');if(marked)card.classList.add('marked-execute');if(e.phase2)card.classList.add('phase2');if(e.isSecret)card.classList.add('secret-boss')}
    const sm=e.hp<=0&&!e.fled&&state.censuraOn,dl=e.fled?'FUGIU!':'EXECUTADO';
    const clsInfo=ENEMY_CLASS_INFO[e.enemyClass]||{cls:'cls-comum'};
    const zealotTag=(e.kind==='zealot'&&e.hp>0)?`<span class="mini-tag ${e.hitThisTurn?'zealot-safe':'zealot-warn'}">${e.hitThisTurn?vi('check',11)+' Contido':vi('fire',11)+' +2 For se ileso!'}</span>`:'';
    const serTag=(e.serrated&&e.hp>0)?`<span class="mini-tag bleed">${vi('cleaver',11)} Serrilhado</span>`:'';
    card.innerHTML=`${marked?`<div class="exec-mark-tag">${vi('cleaver',11)} EXECUÇÃO (+1 EN / +1 CARTA)</div>`:''}<div class="intent-pill ${e.intent.type}">${e.hp>0?getEnemyIntentHTML(e):dl}</div><div class="enemy-portrait">${getEnemySVG(e.kind)}<div class="dead-stamp">${e.fled?'FUGIU':'ABATIDO'}</div><div class="mosaic-overlay ${sm?'active':''}"><span class="mosaic-stamp">CENSURADO</span></div></div><span class="enemy-class-badge ${clsInfo.cls}">${e.enemyClass}</span><div class="enemy-name">${e.name}</div><div class="bar-row"><div class="bar-label"><span>HP</span><span>${e.hp}/${e.maxHp}</span></div><div class="bar-track"><div class="bar-fill hp" style="width:${(e.hp/e.maxHp)*100}%"></div></div></div><div class="enemy-statuses">${zealotTag}${serTag}${e.block>0?`<span class="mini-tag blk">${vi('shield',11)} ${e.block}</span>`:''}${e.bleed>0?`<span class="mini-tag bleed">${vi('blood',11)} Sangr. ${e.bleed}</span>`:''}${e.weak>0?`<span class="mini-tag weak">${vi('weak',11)} Fraq. ${e.weak}</span>`:''}${e.vuln>0?`<span class="mini-tag vuln">${vi('vuln',11)} Vuln. ${e.vuln}</span>`:''}${e.str>0?`<span class="mini-tag bleed">${vi('muscle',11)} +${e.str}</span>`:''}</div>`;
    if(e.hp>0&&cb.selectedCardUid)card.addEventListener('click',()=>onEnemyClick(e.uid));
    ez.appendChild(card);
  });
  const hz=document.getElementById('hand-zone');hz.innerHTML='';cb.hand.forEach(c=>hz.appendChild(renderCardElement(c,true)));
}

// ==========================================
// DRAG & DROP PRECISO (SEM SETA, NA PONTA DO CURSOR)
// ==========================================
function setupCardDragAndClick(el,cardInst){
  el.addEventListener('dragstart',ev=>ev.preventDefault());

  el.addEventListener('pointerdown',e=>{
    if(tutorialState.active||!state.combat||state.combat.busy)return;
    if(e.pointerType==='mouse'&&e.button!==0)return;
    e.preventDefault();

    const activePid=e.pointerId;
    const startX=e.clientX,startY=e.clientY;
    const cardW=el.offsetWidth||150;
    let dragging=false,ghost=null,hoveredEnemyUid=null;
    const arena=document.getElementById('combat-arena');
    const playerZone=document.getElementById('player-zone');
    const handZone=document.getElementById('hand-zone');
    const tpl=CARD_DB[cardInst.id];

    const positionGhost=(cx,cy)=>{
      if(!ghost)return;
      const gx=cx-cardW*0.5;
      const gy=cy-22;
      ghost.style.transform=`translate3d(${gx}px, ${gy}px, 0) scale(1.04) rotate(-2deg)`;
    };

    let held=false;
    const holdTimer=e.pointerType==='mouse'?null:setTimeout(()=>{
      if(dragging)return;
      held=true;showTooltip({clientX:startX,clientY:startY},buildCardTooltip(tpl,cardInst));
      tooltipEl.style.left=Math.max(8,Math.min(window.innerWidth-tooltipEl.offsetWidth-8,startX-tooltipEl.offsetWidth/2))+'px';
      tooltipEl.style.top=Math.max(8,startY-tooltipEl.offsetHeight-60)+'px';
    },420);

    const onMove=ev=>{
      if(ev.pointerId!==activePid)return;
      const dx=ev.clientX-startX,dy=ev.clientY-startY;

      if(!dragging){
        if(Math.hypot(dx,dy)<8)return;
        clearTimeout(holdTimer);if(held){held=false;hideTooltip()}
        const chk=canPlayCard(cardInst);
        if(!chk.ok)return;
        clearDragArtifacts();
        dragging=true;
        hideTooltip();
        AudioFX.cardSelect();
        document.body.classList.add('is-dragging-card');
        try{el.setPointerCapture(activePid)}catch(_){}
        el.classList.add('dragging-source');
        ghost=el.cloneNode(true);
        ghost.className=`card type-${tpl.type} drag-card-ghost`;
        ghost.style.position='fixed';
        ghost.style.left='0px';
        ghost.style.top='0px';
        ghost.style.margin='0';
        ghost.style.width=cardW+'px';
        ghost.style.height=(el.offsetHeight||194)+'px';
        document.body.appendChild(ghost);
      }

      positionGhost(ev.clientX,ev.clientY);

      const hzTop=handZone.getBoundingClientRect().top;
      const isAboveHand=ev.clientY<hzTop-8;
      document.querySelectorAll('.enemy-card.drag-hover').forEach(x=>x.classList.remove('drag-hover'));
      hoveredEnemyUid=null;

      if(tpl.target==='single'){
        arena.classList.remove('drop-ready');
        playerZone.classList.remove('drop-ready-self');
        const enemyEls=document.querySelectorAll('.enemy-card:not(.dead)');
        enemyEls.forEach(enEl=>{
          const r=enEl.getBoundingClientRect(),pad=22;
          if(ev.clientX>=r.left-pad&&ev.clientX<=r.right+pad&&ev.clientY>=r.top-pad&&ev.clientY<=r.bottom+pad){
            hoveredEnemyUid=Number(enEl.dataset.enemyUid);
            enEl.classList.add('drag-hover');
          }
        });
        if(!hoveredEnemyUid&&isAboveHand&&enemyEls.length===1){
          hoveredEnemyUid=Number(enemyEls[0].dataset.enemyUid);
          enemyEls[0].classList.add('drag-hover');
        }
      }else if(tpl.target==='all'){
        playerZone.classList.remove('drop-ready-self');
        arena.classList.toggle('drop-ready',isAboveHand);
        if(isAboveHand)document.querySelectorAll('.enemy-card:not(.dead)').forEach(enEl=>enEl.classList.add('drag-hover'));
      }else{
        arena.classList.toggle('drop-ready',isAboveHand);
        playerZone.classList.toggle('drop-ready-self',isAboveHand);
      }
    };

    const onKeyDown=ev=>{if(ev.key==='Escape')cleanup()};
    const onContext=ev=>{if(held)ev.preventDefault();if(dragging){ev.preventDefault();cleanup()}};

    const cleanup=()=>{
      clearTimeout(holdTimer);
      window.removeEventListener('pointermove',onMove);
      window.removeEventListener('pointerup',onUp);
      window.removeEventListener('pointercancel',onUp);
      window.removeEventListener('blur',cleanup);
      window.removeEventListener('contextmenu',onContext);
      window.removeEventListener('keydown',onKeyDown);
      try{if(el.hasPointerCapture&&el.hasPointerCapture(activePid))el.releasePointerCapture(activePid)}catch(_){}
      if(ghost){ghost.remove();ghost=null}
      clearDragArtifacts();
    };

    const onUp=ev=>{
      if(ev.pointerId!==activePid)return;
      if(ev.type==='pointercancel'){cleanup();if(held)hideTooltip();return}
      if(held){cleanup();hideTooltip();return}
      const wasDragging=dragging,dropTargetUid=hoveredEnemyUid;
      const hzTop=handZone.getBoundingClientRect().top;
      const droppedAboveHand=ev.clientY<hzTop-8;
      cleanup();
      if(!wasDragging){hideTooltip();onCardClick(cardInst.uid);return}
      if(tpl.target==='single'){if(dropTargetUid)executeCard(cardInst,dropTargetUid)}
      else{if(droppedAboveHand)executeCard(cardInst,null)}
    };

    window.addEventListener('pointermove',onMove);
    window.addEventListener('pointerup',onUp);
    window.addEventListener('pointercancel',onUp);
    window.addEventListener('blur',cleanup);
    window.addEventListener('contextmenu',onContext);
    window.addEventListener('keydown',onKeyDown);
  });
}

// Resumo da carta em ícones (usado na mão). O texto completo aparece ao tocar e segurar.
function getCardChipsHTML(tpl,inst){
  const up=inst.upgraded,v=(k,u)=>(up&&tpl[u]!==undefined)?tpl[u]:(tpl[k]||0),chips=[];
  const add=(icon,val,label,cls)=>{if(val)chips.push(`<span class="chip ${cls}">${vi(icon,13)}<b>${val}</b><small>${label}</small></span>`)};
  const dmg=v('dmg','upgDmg');
  if(dmg){const real=state.combat?calcPlayerAttackDamage(dmg,tpl.type,null):dmg;add('cleaver',tpl.hits>1?`${real}×${tpl.hits}`:real,tpl.target==='all'?'a todos':'dano','c-dmg')}
  add('blood',v('bleed','upgBleed'),'sangra','c-dmg');
  add('shield',v('block','upgBlock'),'bloqueio','c-def');
  add('aura',v('barrier','upgBarrier'),'barreira','c-aura');
  add('heart',v('healSelf','upgHealSelf'),'cura','c-heal');
  add('cards',v('draw','upgDraw'),'cartas','c-def');
  add('lightning',v('gainEnergy','upgGainEnergy'),'energia','c-gold');
  add('muscle',v('gainStr','upgStr'),'força','c-gold');
  add('weak',v('weak','upgWeak'),'fraqueza','c-aura');
  add('vuln',v('vuln','upgVuln'),'vulner.','c-aura');
  add('fire',v('tension','upgTension'),'tensão','c-rage');
  add('heart',v('hpLoss','upgHpLoss')?'-'+v('hpLoss','upgHpLoss'):0,'vida','c-dmg');
  if(!chips.length)return null;
  const known=['id','rarity','name','type','cost','target','desc','dmg','hits','bleed','block','barrier','reflect','healSelf','draw','gainEnergy','gainStr','weak','vuln','tension','hpLoss','exhaustSelf'];
  const upgKnown=['upgDmg','upgBleed','upgBlock','upgBarrier','upgReflect','upgHealSelf','upgDraw','upgGainEnergy','upgStr','upgWeak','upgVuln','upgTension','upgHpLoss'];
  const extra=Object.keys(tpl).some(k=>k.startsWith('upg')?(up&&!upgKnown.includes(k)):!known.includes(k));
  return `<div class="card-chips">${chips.join('')}</div>${extra?'<div class="chip-more">+ efeito</div>':''}`;
}

function renderCardElement(cardInst,inHand=false){
  const tpl=CARD_DB[cardInst.id],el=document.createElement('div');
  el.className=`card type-${tpl.type}`;el.dataset.cardUid=cardInst.uid;el.dataset.cardId=cardInst.id;
  let cd=tpl.cost,cc='',isHpForce=false,usageHtml='';
  if(inHand&&state.combat){
    const ec=getCardEffectiveCost(cardInst);cd=ec;if(ec<tpl.cost)cc='discounted';
    const chk=canPlayCard(cardInst);
    if(chk.ok&&chk.hpCost>0){cd=`${ec} (-${chk.hpCost} HP)`;cc='hp-force';isHpForce=true}
    if(!chk.ok)el.classList.add('unplayable');
    if(state.combat.selectedCardUid===cardInst.uid)el.classList.add('selected');
    if(!tutorialState.active){
      const tUse=state.combat.cardPlaysThisTurn[cardInst.id]||0;
      const fUse=state.combat.cardPlaysThisCombat[cardInst.id]||0;
      const cls=(tUse>=5||fUse>=10)?'maxed':(fUse>=7||tUse>=4?'warn':'');
      usageHtml=`<span class="card-usage-pill ${cls}">${tUse}/5 • ${fUse}/10</span>`;
    }
  }
  const tl={physical:'Cutelo',aura:'Aura',rage:'Raiva',vital:'Vida',supreme:'Suprema',status:'Status'}[tpl.type];
  el.dataset.rar=String(tpl.rarity||'Comum').toLowerCase();el.innerHTML=`${getCardFrameSVG(tpl.type)}<div class="card-header"><div class="card-cost-wrap ${cc}">${isHpForce?'':getCostBadgeSVG(tpl.type)}<span>${cd}</span></div><div class="card-title ${cardInst.upgraded?'upgraded':''}">${tpl.name}${cardInst.upgraded?' +':''}</div></div><div class="card-art"><svg viewBox="0 0 120 64">${CARD_ART_SVG[cardInst.id]||CARD_ART_SVG.corte_cutelo}</svg></div><div class="card-desc"><div class="card-desc-text">${(()=>{const ch=!tutorialState.active&&getCardChipsHTML(tpl,cardInst);return ch?(inHand?ch:`<div class="v-chips">${ch}</div><div class="v-full">${tpl.desc(cardInst)}</div>`):tpl.desc(cardInst)})()}</div></div><div class="card-footer"><span class="card-type-tag">${tl}</span>${usageHtml}</div>`;
  el.addEventListener('mouseenter',e=>{
    if(document.body.classList.contains('is-dragging-card'))return;
    if(inHand)AudioFX.hoverCard();
    showTooltip(e,buildCardTooltip(tpl,cardInst));
  });
  el.addEventListener('mouseleave',hideTooltip);
  if(inHand)setupCardDragAndClick(el,cardInst);
  else{
    // tocar e segurar mostra o texto completo sem escolher a carta
    let timer=null,held=false,sx=0,sy=0;
    el.addEventListener('pointerdown',e=>{
      if(e.pointerType==='mouse')return;held=false;sx=e.clientX;sy=e.clientY;
      timer=setTimeout(()=>{held=true;showTooltip({clientX:sx,clientY:sy},buildCardTooltip(tpl,cardInst));
        tooltipEl.style.left=Math.max(8,Math.min(window.innerWidth-tooltipEl.offsetWidth-8,sx-tooltipEl.offsetWidth/2))+'px';
        tooltipEl.style.top=Math.max(8,sy-tooltipEl.offsetHeight-50)+'px'},420);
    });
    el.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-sx,e.clientY-sy)>10)clearTimeout(timer)});
    ['pointerup','pointercancel'].forEach(t=>el.addEventListener(t,()=>{clearTimeout(timer);if(held)setTimeout(hideTooltip,50)}));
    el.addEventListener('contextmenu',e=>e.preventDefault());
    el.addEventListener('click',e=>{if(held){held=false;e.stopImmediatePropagation();e.preventDefault()}},true);
  }
  return el;
}

let tutorialState={active:false,sessionId:0,paused:false,stepResolver:null};
function getTutDelay(ms){if(settings.tutorialSpeed==='slow')return ms*1.65;if(settings.tutorialSpeed==='fast')return ms*.52;return ms}
function setTutorialSpeed(s){AudioFX.click();settings.tutorialSpeed=s;syncTutorialSpeedButtons();syncSettingsUI();saveSettings();document.getElementById('tut-mode-label').textContent=s==='manual'?'MODO MANUAL':''}
function syncTutorialSpeedButtons(){['slow','normal','fast','manual'].forEach(s=>{[document.getElementById(`vm-spd-${s}`),document.getElementById(`db-vm-spd-${s}`)].forEach(b=>{if(b)b.classList.toggle('active',settings.tutorialSpeed===s)})})}

function openTutorialChooser(){
  AudioFX.click();const el=document.getElementById('tutorial-chooser');if(el){el.classList.add('active');el.setAttribute('aria-hidden','false')}
}
function closeTutorialChooser(){const el=document.getElementById('tutorial-chooser');if(el){el.classList.remove('active');el.setAttribute('aria-hidden','true')}}
function chooseGameTutorial(){closeTutorialChooser();startVirtualTutorial()}
function chooseDeckTutorial(){closeTutorialChooser();openDeckBuilder();startDeckBuilderTutorial('screen-menu')}
function startVirtualTutorial(){
  requestGameFullscreen();
  AudioFX.click();tutorialState.sessionId++;const sid=tutorialState.sessionId;tutorialState.active=true;tutorialState.paused=false;
  renderArenaBackground(1);
  hideBossBanner();document.getElementById('btn-tut-pause').textContent='Pausar';syncTutorialSpeedButtons();document.getElementById('combat-arena').classList.add('tutorial-mode');
  state.hp=60;state.maxHp=60;state.relics=['relogio_quebrado'];state.baseAlert=false;state.deck=buildStarterDeck();
  const patrol=createEnemy('patrol',18),shooter=createEnemy('shooter',18);
  state.combat={nodeId:'tut',enemies:[patrol,shooter],drawPile:[makeCardInstance('corte_cutelo')],hand:[makeCardInstance('investida_brutal'),makeCardInstance('despertar_aura'),makeCardInstance('campo_estatico'),makeCardInstance('raiva_contida'),makeCardInstance('atadura_apertada')],discardPile:[],exhaustPile:[],energy:3,maxEnergy:3,tension:45,wasTension100:false,block:0,barrier:0,reflectPower:0,strength:0,tempStrThisTurn:0,weak:0,vuln:0,contamination:0,thornsBleed:0,forceAura:false,forceAuraUses:0,forcedAuraThisTurn:false,usedForceAuraAnyTime:false,bandagesUsedThisTurn:false,sedeHealedThisTurn:false,firstPhysicalUsed:false,raivaBonusEnergyUsed:false,chainEnergyUsedThisTurn:false,surgeUsedThisTurn:false,supremeUsedThisTurn:false,cardPlaysThisTurn:{},cardPlaysThisCombat:{},turnsWithoutDamageCard:0,turnNumber:1,firstEnemyKilledTurn:null,combatMod:null,auraPlayedThisTurn:0,auraCostDiscountThisTurn:0,enemyDamageTaken:0,tookDmgThisEnemyTurn:false,exhaustedThisTurn:false,exhaustionNextTurn:false,auraEnergySpent:0,nonAuraEnergySpent:0,nebulousRisk:false,firstAuraUsed:false,limitBreakActive:false,selectedCardUid:null,busy:false,finnTriggered:false,resonance:null};
  showScreen('screen-combat');document.getElementById('ingame-hud-group').classList.remove('visible');
  ['tutorial-vm-banner','tutorial-arrows-svg','tutorial-callout','vm-cursor'].forEach(id=>document.getElementById(id).classList.add('active'));
  renderCombat();runTutorialScript(sid,patrol.uid,shooter.uid);
}
function exitTutorial(){AudioFX.click();cleanupTutorialOverlay();hideBossBanner();state.combat=null;state.relics=[];updateTension100Visuals();showScreen('screen-menu')}
function cleanupTutorialOverlay(){
  tutorialState.active=false;tutorialState.sessionId++;tutorialState.paused=false;document.getElementById('combat-arena').classList.remove('tutorial-mode');
  if(tutorialState.stepResolver){tutorialState.stepResolver();tutorialState.stepResolver=null}
  ['tutorial-vm-banner','tutorial-arrows-svg','tutorial-callout','vm-cursor'].forEach(id=>document.getElementById(id).classList.remove('active'));clearTutVisuals();
}
function toggleGameFullscreen(){
  const root=document.documentElement;
  const active=!!(document.fullscreenElement||document.webkitFullscreenElement);
  const exit=document.exitFullscreen||document.webkitExitFullscreen;
  const req=root.requestFullscreen||root.webkitRequestFullscreen;
  try{if(active){if(exit)exit.call(document)}else if(req){const r=req.call(root);if(r&&r.catch)r.catch(()=>{})}}catch(e){}
  setTimeout(syncFullscreenButton,120);
}
function syncFullscreenButton(){
  const b=document.getElementById('menu-fullscreen-btn');if(!b)return;
  const active=!!(document.fullscreenElement||document.webkitFullscreenElement);
  b.classList.toggle('is-fullscreen',active);b.title=active?'Sair do ecrã inteiro':'Ecrã inteiro';b.setAttribute('aria-label',b.title);
}
document.addEventListener('fullscreenchange',syncFullscreenButton);document.addEventListener('webkitfullscreenchange',syncFullscreenButton);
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
  box.classList.add('active');
  const fixo=deckTutorialState.active;box.classList.toggle('dock',fixo);document.body.classList.toggle('tut-deck',fixo);
  if(fixo){
    const r=document.documentElement.style,banner=document.getElementById('deck-vm-banner');
    r.setProperty('--tut-topo',banner.offsetHeight+16+'px');r.setProperty('--tut-base',box.offsetHeight+24+'px');
    box.style.left=box.style.top='';return;
  }
  const player=document.getElementById('player-zone'),pz=player?player.getBoundingClientRect():null,ez=document.querySelector('.enemy-card')?.getBoundingClientRect();
  let x=pz?(pz.right+16):Math.max(16,window.innerWidth/2-172),y=pz?pz.top+4:Math.max(112,window.innerHeight*.22);
  if(pz&&ez&&ez.left-pz.right>355)x=pz.right+(ez.left-pz.right-340)/2;else if(!pz)y=Math.max(112,window.innerHeight*.22);
  box.style.left=Math.min(window.innerWidth-356,Math.max(12,x))+'px';box.style.top=Math.max(106,Math.min(window.innerHeight-260,y))+'px';
}
function pointArrowFromCallout(targetEl,color='#fbbf24'){
  const callout=document.getElementById('tutorial-callout');
  const svg=document.getElementById('tutorial-arrows-svg');
  if(!targetEl||!callout||!svg||!targetEl.isConnected)return;
  const br=callout.getBoundingClientRect(),tr=targetEl.getBoundingClientRect();
  if(br.width<2||br.height<2||tr.width<2||tr.height<2)return;
  targetEl.classList.add('tut-highlight');

  // Use the nearest facing edges of both rectangles. This avoids the old
  // vertical-branch heuristic, which could send the arrow toward the top
  // when the callout/target moved after a responsive reflow.
  const bc={x:br.left+br.width/2,y:br.top+br.height/2};
  const tc={x:tr.left+tr.width/2,y:tr.top+tr.height/2};
  const dx=tc.x-bc.x,dy=tc.y-bc.y;
  if(Math.abs(dx)+Math.abs(dy)<1)return;
  const bx=Math.abs(dx)/(br.width/2),by=Math.abs(dy)/(br.height/2);
  const tx=Math.abs(dx)/(tr.width/2),ty=Math.abs(dy)/(tr.height/2);
  const bScale=1/Math.max(bx,by,0.0001),tScale=1/Math.max(tx,ty,0.0001);
  const sx=bc.x+dx*bScale,sy=bc.y+dy*bScale;
  const ex=tc.x-dx*tScale,ey=tc.y-dy*tScale;
  const vx=ex-sx,vy=ey-sy;
  const bend=Math.min(34,Math.hypot(vx,vy)*.12);
  const norm=Math.hypot(vx,vy)||1,px=-vy/norm,py=vx/norm;
  const cx=(sx+ex)/2+px*bend,cy=(sy+ey)/2+py*bend;

  svg.setAttribute('viewBox',`0 0 ${Math.max(1,window.innerWidth)} ${Math.max(1,window.innerHeight)}`);
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',`M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`);
  path.setAttribute('fill','none');path.setAttribute('stroke',color);path.setAttribute('stroke-width','3.2');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-dasharray','7 4');
  path.setAttribute('marker-end',color==='#c77dff'?'url(#tut-arrowhead-purple)':(color==='#ff384c'?'url(#tut-arrowhead-red)':'url(#tut-arrowhead)'));
  svg.appendChild(path);
}
async function moveVMCursorTo(el,clickIt=false,sid){
  if(!el||!tutorialState.active||tutorialState.sessionId!==sid)return;
  const r=el.getBoundingClientRect(),cur=document.getElementById('vm-cursor');
  cur.style.left=(r.left+r.width/2)+'px';cur.style.top=(r.top+r.height/2)+'px';await sleep(settings.tutorialSpeed==='fast'?420:880);
  if(!tutorialState.active||tutorialState.sessionId!==sid)return;if(clickIt){cur.classList.add('clicking');await sleep(160);cur.classList.remove('clicking')}
}

async function runTutorialScript(sid,patrolUid,shooterUid){
  const ok=()=>tutorialState.active&&tutorialState.sessionId===sid,T=12;
  clearTutVisuals();setTutorialCalloutCenter(1,T,'Energia Rigorosa & Dano Real','Você tem <strong>3 de Energia</strong> por turno e <strong>nenhuma carta de custo 0 causa dano</strong>. Planeje cada gasto!');
  await sleep(60);pointArrowFromCallout(document.querySelector(`[data-enemy-uid="${patrolUid}"]`),'#fbbf24');pointArrowFromCallout(document.querySelector(`[data-enemy-uid="${shooterUid}"]`),'#fbbf24');await tutWait(5200,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(2,T,'Tensão (50% 1x/Turno vs 100%)','Libere o Surto aos <strong>50%</strong> (1x/turno: +1 En, +2 Força) ou segure até <strong>100%</strong> para ganhar +1 En e gerar <strong>CUTHER MEATER</strong>!');
  await sleep(60);pointArrowFromCallout(document.getElementById('tension-bar-row'),'#ff384c');await tutWait(5800,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(3,T,'Cutelo, Sangramento & Execuções','<strong>Investida Brutal</strong> aplica Sangramento. Você pode clicar OU <strong>arrastar a carta</strong> direto no alvo!');
  await sleep(60);const cardInv=document.querySelector('[data-card-id="investida_brutal"]');pointArrowFromCallout(cardInv,'#fbbf24');await tutWait(4200,sid);if(!ok())return;
  await moveVMCursorTo(cardInv,true,sid);if(!ok())return;const invInst=state.combat.hand.find(c=>c.id==='investida_brutal');state.combat.selectedCardUid=invInst.uid;renderCombat();await sleep(320);
  await moveVMCursorTo(document.querySelector(`[data-enemy-uid="${shooterUid}"]`),true,sid);if(!ok())return;executeCard(invInst,shooterUid);await tutWait(2800,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(4,T,'Aura Cósmica, Barreira & Exaustão','<strong>Despertar da Aura</strong> cria <strong>Barreira Invisível</strong> (reflete tiros!) e dá +15% Tensão. Gastar toda Energia só com Aura reduz -1 En no próximo turno.');
  await sleep(60);const cardAura=document.querySelector('[data-card-id="despertar_aura"]');pointArrowFromCallout(cardAura,'#c77dff');await tutWait(5200,sid);if(!ok())return;
  await moveVMCursorTo(cardAura,true,sid);if(!ok())return;executeCard(state.combat.hand.find(c=>c.id==='despertar_aura'),null);clearTutVisuals();pointArrowFromCallout(document.getElementById('player-zone'),'#c77dff');await tutWait(2600,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(5,T,'Forçar Aura (Apenas Cartas de Aura!)','Com <strong>0/3 de Energia</strong>, <strong>Forçar Aura</strong> permite pagar energia com HP (4 → 6 → 9 HP/En, resetando no turno seguinte) <strong>apenas em cartas de Aura</strong>!');
  await sleep(60);const bf=document.getElementById('btn-force');pointArrowFromCallout(bf,'#ff384c');pointArrowFromCallout(document.querySelector('[data-card-id="campo_estatico"]'),'#c77dff');await tutWait(4800,sid);if(!ok())return;
  await moveVMCursorTo(bf,true,sid);if(!ok())return;AudioFX.click();state.combat.forceAura=true;renderCombat();await sleep(350);
  await moveVMCursorTo(document.querySelector('[data-card-id="campo_estatico"]'),true,sid);if(!ok())return;executeCard(state.combat.hand.find(c=>c.id==='campo_estatico'),null);state.combat.forceAura=false;renderCombat();await tutWait(2600,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(6,T,'Turno Inimigo: Sangramento & Reflexão','Ao encerrar o turno, o Sangramento fere o Atirador e a <strong>Barreira Invisível</strong> reflete parte do tiro dele de volta!');
  await sleep(60);const bEnd=document.getElementById('btn-end-turn');pointArrowFromCallout(bEnd,'#fbbf24');await tutWait(4200,sid);if(!ok())return;
  await moveVMCursorTo(bEnd,true,sid);if(!ok())return;await endPlayerTurn(true);if(!ok())return;
  state.combat.hand=[makeCardInstance('raiva_contida'),makeCardInstance('corte_cutelo'),makeCardInstance('atadura_apertada')];state.combat.tension=Math.max(85,state.combat.tension);renderCombat();await tutWait(2400,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(7,T,'100% Tensão: Ativar Limit Break!','<strong>Raiva Contida</strong> (custo 0, sem dano) leva a Tensão a <strong>100%</strong>. Agora liberamos o <strong>LIMIT BREAK</strong> para ganhar +1 En e <strong>CUTHER MEATER</strong>!');
  await sleep(60);const cRage=document.querySelector('[data-card-id="raiva_contida"]');pointArrowFromCallout(cRage,'#ff384c');await tutWait(4400,sid);if(!ok())return;
  await moveVMCursorTo(cRage,true,sid);if(!ok())return;executeCard(state.combat.hand.find(c=>c.id==='raiva_contida'),null);await sleep(600);if(!ok())return;
  clearTutVisuals();const btnRel=document.getElementById('btn-release-tension');pointArrowFromCallout(btnRel,'#ff384c');await tutWait(2200,sid);if(!ok())return;
  await moveVMCursorTo(btnRel,true,sid);if(!ok())return;releaseTension();await sleep(800);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(8,T,'Modo Raiva Pura — CUTHER MEATER!','<strong>CUTHER MEATER</strong> custa 1 Energia, ignora escudos e causa 22 de dano destruindo defesas em TODOS os inimigos!');
  await sleep(60);const cSec=document.querySelector('[data-card-id="cuther_meater"]');pointArrowFromCallout(cSec,'#ff384c');await tutWait(4500,sid);if(!ok())return;
  await moveVMCursorTo(cSec,true,sid);if(!ok())return;executeCard(state.combat.hand.find(c=>c.id==='cuther_meater'),null);await tutWait(3800,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(9,T,'Sua sobrevivência é o primeiro recurso','Seus <strong>PV</strong> persistem entre os combates. Bloqueio protege durante a batalha, mas não substitui vida: evite receber dano desnecessário e aproveite curas e recompensas quando aparecerem.');
  await sleep(60);pointArrowFromCallout(document.getElementById('player-zone'),'#ff384c');await tutWait(5200,sid);if(!ok())return;

  await tutorialVoltar(sid,T,ok);if(!ok())return;
  clearTutVisuals();setTutorialCalloutCenter(10,T,'Leia a mão e planeje o turno','No início do turno você compra cartas e recupera sua Energia. A mão é limitada: cartas usadas seguem seus efeitos e podem ir para descarte ou exaustão. Confira custo, alvo e texto antes de gastar seus pontos.');
  await sleep(60);pointArrowFromCallout(document.getElementById('hand-zone')||document.querySelector('.hand-area')||document.querySelector('.player-hand'),'#fbbf24');await tutWait(5200,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(11,T,'A invasão acontece em etapas','Fora do combate, avance pelo <strong>mapa</strong> escolhendo os nós disponíveis. Cada encontro pode trazer combate, evento, recompensa ou outro desafio. Observe o caminho antes de escolher o próximo passo.');
  await sleep(60);pointArrowFromCallout(document.getElementById('combat-objective-bar')||document.getElementById('top-list'),'#c77dff');await tutWait(5200,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(12,T,'Recompensas e preparação','Depois de vencer, examine as <strong>recompensas</strong> antes de seguir. Cartas, relíquias e recursos mudam sua estratégia; escolha melhorias que combinem com seu baralho e lembre-se de que sobreviver vale mais do que montar uma combinação arriscada.');
  await sleep(60);pointArrowFromCallout(document.getElementById('top-deck')||document.getElementById('top-credits'),'#c77dff');await tutWait(6000,sid);if(!ok())return;

  clearTutVisuals();setTutorialCalloutCenter(12,T,'Simulação Concluída!','Agora você conhece os fundamentos do combate e da progressão. Clique em <strong>Sair</strong> para voltar ao menu e iniciar sua invasão!');
  await tutWait(4200,sid);if(ok())exitTutorial();
}

function markNodeDoneAndAdvance(id){
  if(!state.completedNodes.includes(id))state.completedNodes.push(id);
  state.lastCompletedNodeId=id;
  const node=findMapNode(id);
  state.currentStep=node?node.step+1:state.currentStep+1;
}
function unlockListTargetByStep(step){
  const t=getChapterListTargets().find(x=>x.step===step);
  if(t&&!state.crossedListIds.includes(t.id))state.crossedListIds.push(t.id);
  return t||null;
}
function pickThreeBuildRelics(rareOnly=false){
  const unowned=Object.values(RELIC_DB).filter(r=>isRelicUnlocked(r.id)&&!state.relics.includes(r.id));
  if(!unowned.length)return[];
  let pool=rareOnly?unowned.filter(r=>r.tier==='rara'):unowned;
  if(!pool.length)pool=unowned;
  const picks=[];
  if(rareOnly){
    shuffle(pool).slice(0,3).forEach(r=>picks.push(r));
    while(picks.length<3){const rem=unowned.filter(r=>!picks.includes(r));if(!rem.length)break;picks.push(rem[Math.floor(Math.random()*rem.length)])}
    return picks;
  }
  const commons=shuffle(pool.filter(r=>r.tier!=='rara'));
  const rares=shuffle(pool.filter(r=>r.tier==='rara'));
  commons.slice(0,2).forEach(r=>picks.push(r));
  if(rares.length)picks.push(rares[0]);
  while(picks.length<3){
    const rem=unowned.filter(r=>!picks.includes(r));if(!rem.length)break;
    picks.push(rem[Math.floor(Math.random()*rem.length)]);
  }
  return shuffle(picks);
}

function pickWeightedRewardCards(poolIds,count=3,mode='normal'){
  const avail=[...poolIds];
  const picked=[];
  let zeroCount=0;

  for(let i=0;i<count&&avail.length>0;i++){
    const allowList=avail.filter(id=>!(zeroCount>=1&&CARD_DB[id]&&CARD_DB[id].cost===0));
    const list=allowList.length?allowList:avail;

    let desiredRarity='Comum';
    const roll=Math.random();
    if(mode==='secret')desiredRarity='Rara';
    else if(mode==='elite')desiredRarity=(roll<0.70)?'Incomum':'Rara';
    else{
      if(roll<0.60)desiredRarity='Comum';
      else if(roll<0.90)desiredRarity='Incomum';
      else desiredRarity='Rara';
    }

    let tierList=list.filter(id=>CARD_DB[id]&&CARD_DB[id].rarity===desiredRarity);
    if(!tierList.length)tierList=list;

    const weights=tierList.map(id=>(CARD_DB[id]&&CARD_DB[id].cost===0)?0.35:1);
    const total=weights.reduce((a,b)=>a+b,0);
    let r=Math.random()*total,chosen=tierList[0];
    for(let j=0;j<tierList.length;j++){r-=weights[j];if(r<=0){chosen=tierList[j];break}}
    picked.push(chosen);
    if(CARD_DB[chosen]&&CARD_DB[chosen].cost===0)zeroCount++;
    avail.splice(avail.indexOf(chosen),1);
  }
  return picked;
}

let rewardState={mainPicked:false,relicPicked:false,hasRelic:false,dest:'deck'};
function setRewardDestination(d){
  if(d==='inv'&&state.inventory.length>=6){AudioFX.debuff();spawnOnomatopoeia('MOCHILA CHEIA!',window.innerWidth/2,120,'#fbbf24');return}
  AudioFX.click();rewardState.dest=d;
  document.getElementById('rew-dest-deck').classList.toggle('active-purple',d==='deck');
  document.getElementById('rew-dest-inv').classList.toggle('active-purple',d==='inv');
}
function addPickedRewardCard(inst){
  if(rewardState.dest==='inv'&&state.inventory.length<6)state.inventory.push(inst);
  else state.deck.push(inst);
}
function lockRewardMainSection(msg){
  rewardState.mainPicked=true;
  const row=document.getElementById('reward-cards');
  Array.from(row.children).forEach(ch=>{if(!ch.classList.contains('picked-card'))ch.classList.add('dimmed-card')});
  const bU=document.getElementById('btn-rew-upgrade'),bC=document.getElementById('btn-rew-credits');
  if(bU)bU.disabled=true;if(bC)bC.disabled=true;
  if(msg)document.getElementById('reward-desc').textContent=msg;
}
function tryFinishReward(){
  if(rewardState.mainPicked&&(!rewardState.hasRelic||rewardState.relicPicked)){
    setTimeout(()=>{
      const continueRun=()=>{renderStagesMap();showScreen('screen-stages')};
      if(!evolutionOfferRunChoice(continueRun))continueRun();
    },260);
  }
}
function chooseRewardUpgrade(){
  if(rewardState.mainPicked)return;
  AudioFX.click();
  openUpgradeModal(()=>{
    lockRewardMainSection('Carta aprimorada! Baralho mantido enxuto.');
    updateTopBar();
    tryFinishReward();
  });
}
function chooseRewardCredits(){
  if(rewardState.mainPicked)return;
  AudioFX.click();
  state.credits+=22;updateTopBar();
  lockRewardMainSection('+22 Créditos coletados! Baralho mantido enxuto.');
  tryFinishReward();
}

function onCombatVictory(){
  AudioFX.victory();
  const ch=Number(state.currentChapter||1);
  const cb=state.combat;
  const nid=cb.nodeId,node=findMapNode(nid);
  const hadSecret=cb.enemies.some(e=>e.isSecret);
  const isSecret=!!((node&&node.secretEncounter)||hadSecret);
  const isElite=!!(node&&(node.optionalElite||node.mandatoryElite));
  const isMiniElite=!!(node&&node.miniElite);
  if(node&&node.isBossNode&&ch>1){
    unlockListTargetByStep(9);
    markNodeDoneAndAdvance(nid);state.combat=null;hideBossBanner();updateTension100Visuals();
    const ending=ch===2?'DIRETOR VORNE foi abatido. Nos arquivos finais consta que Lia estabiliza o núcleo e foi transferida para o Projeto NEXUS.':'O PROTÓTIPO foi destruído. Uma transmissão de rádio interceptada confirma que Lia continua viva no Setor Zero!';
    setTimeout(()=>triggerGameOver(true,ending),250);
    return;
  }
  if(isElite)state.stats.elitesKilled++;

  let objMsg='';
  if(cb.combatMod){
    const m=cb.combatMod;
    if(m.id==='no_force'&&!cb.usedForceAuraAnyTime){state.credits+=25;objMsg='Objetivo concluído: Sem Forçar Aura (+25 Créd.)!'}
    else if(m.id==='fast_kill'&&cb.firstEnemyKilledTurn!==null&&cb.firstEnemyKilledTurn<=3){state.credits+=20;objMsg='Objetivo concluído: Abate até o Turno 3 (+20 Créd.)!'}
    else if(m.id==='survive_3'&&cb.turnNumber>=3&&state.hp>=state.maxHp*0.5){state.hp=Math.min(state.maxHp,state.hp+10);objMsg='Objetivo concluído: +10 HP pós-combate!'}
    else if(m.id==='heavy_mist'){state.credits+=15;objMsg='Modificador superado: Neblina Densa (+15 Créd.)!'}
  }

  state.combat=null;hideBossBanner();updateTension100Visuals();
  evolutionAfterCombatVictory();
  const stepDone=node?node.step:0;
  let credGain=(node&&node.optionalElite)?55:(isElite?42:(isMiniElite?34:18+stepDone*2))+(node&&node.bonusCredits?node.bonusCredits:0);
  if(isSecret){credGain+=85;state.hp=Math.min(state.maxHp,state.hp+15)}
  state.credits+=credGain;
  markNodeDoneAndAdvance(nid);
  const loreObj=unlockListTargetByStep(stepDone);
  updateTopBar();

  const loreBox=document.getElementById('reward-lore-box');
  if(isSecret){loreBox.style.display='block';loreBox.innerHTML=`<strong>${vi('void',14)} ANOMALIA DERROTADA! (+15 HP • +15 Fragmentos de Memória)</strong>Você sobreviveu a um encontro Secreto quase no nível de um Boss e saqueou tecnologia rara!`;}
  else if(loreObj){loreBox.style.display='block';loreBox.innerHTML=`<strong>${vi('scroll',14)} Registro Atualizado: ${loreObj.name}</strong><details><summary style="cursor:pointer;font-weight:800">Ler história</summary>${loreObj.clue}</details>${objMsg?`<br><span style="color:#34d399;font-weight:800;">${vi('check',12)} ${objMsg}</span>`:''}`}
  else if(objMsg){loreBox.style.display='block';loreBox.innerHTML=`<strong style="color:#34d399;">${vi('star',14)} Bônus Tático</strong>${objMsg}`}
  else loreBox.style.display='none';

  const offerRelic=isSecret||isElite||isMiniElite||stepDone===2||stepDone===6;
  const rareOnly=!!(isSecret||(node&&node.optionalElite));
  const relicChoices=offerRelic?pickThreeBuildRelics(rareOnly):[];
  rewardState={mainPicked:false,relicPicked:false,hasRelic:relicChoices.length>0,dest:'deck'};
  document.getElementById('reward-dest-toggle').style.display='flex';
  document.getElementById('rew-deck-count').textContent=`${state.deck.length}/${RECOMMENDED_MAX_DECK}`;
  document.getElementById('rew-inv-count').textContent=`${state.inventory.length}/6`;
  const bU=document.getElementById('btn-rew-upgrade'),bC=document.getElementById('btn-rew-credits');
  if(bU)bU.disabled=false;if(bC)bC.disabled=false;
  setRewardDestination('deck');

  const rWrap=document.getElementById('reward-relic-choices-wrap'),rGrid=document.getElementById('reward-relic-choices'),rLbl=document.getElementById('reward-relic-label');
  rGrid.innerHTML='';
  if(relicChoices.length>0){
    rWrap.style.display='block';
    rLbl.textContent=isSecret?'RECOMPENSA SECRETA — Escolha 1 Relíquia Rara:':(rareOnly?'RECOMPENSA DE ELITE OPCIONAL — Escolha 1 Relíquia Rara:':'Escolha 1 Relíquia de Build:');
    relicChoices.forEach(r=>{
      const btn=document.createElement('button');btn.className=`choice-btn ${r.tier==='rara'?'rare-choice':''}`;
      btn.innerHTML=`<div><span class="build-pill ${r.build}">Build ${r.build}</span>${r.tier==='rara'?'<span class="build-pill rara">RARA</span>':''}</div><strong>${vi(r.icon,16)} ${r.name}</strong><span>${r.desc}</span>`;
      btn.onclick=()=>{
        if(rewardState.relicPicked)return;
        AudioFX.supremeSpawn();state.relics.push(r.id);rewardState.relicPicked=true;updateTopBar();
        Array.from(rGrid.children).forEach(chEl=>chEl.classList.add(chEl===btn?'picked':'dimmed'));
        tryFinishReward();
      };
      rGrid.appendChild(btn);
    });
  }else rWrap.style.display='none';

  const eliteWinName=ch===2?'GUARDIÃO-09 DESTRUÍDO!':(ch===3?'MIMIC NEUTRALIZADO!':'TLL-JITT EXECUTADO!');
  const titleTxt=isSecret?'INIMIGO SECRETO ABATIDO!':(node&&node.mandatoryElite?eliteWinName:(node&&node.optionalElite?'ELITE OPCIONAL ABATIDO!':(isMiniElite?'MINI ELITE DERROTADO!':'SETOR CONQUISTADO')));
  document.getElementById('reward-title').innerHTML=`${vi(isSecret?'void':'cleaver',20)} ${titleTxt} (+${credGain} Créd.)`;
  document.getElementById('reward-scene-art').innerHTML=getSceneSVG(isSecret?'secret':(ch===3?'nexus':'victory'));
  document.getElementById('reward-desc').textContent=isSecret?'Escolha 1 (rara):':'Escolha 1:';
  const row=document.getElementById('reward-cards');row.innerHTML='';
  const unlockedPool=getUnlockedRewardPool();
  const rMode=isSecret?'secret':((isElite||isMiniElite)?'elite':'normal');
  pickWeightedRewardCards(unlockedPool,3,rMode).forEach(id=>{
    const inst=makeCardInstance(id,isSecret),ce=renderCardElement(inst,false),tpl=CARD_DB[id],b=getCardBuild(tpl);
    const pill=document.createElement('div');pill.className=`build-pill ${b}`;pill.textContent=`Build ${b}`;pill.style.cssText='position:absolute;top:-11px;left:50%;transform:translateX(-50%);z-index:5;';
    ce.appendChild(pill);
    ce.addEventListener('click',()=>{
      if(rewardState.mainPicked)return;
      AudioFX.click();hideTooltip();addPickedRewardCard(inst);ce.classList.add('picked-card');
      lockRewardMainSection('Carta adicionada!');updateTopBar();tryFinishReward();
    });
    row.appendChild(ce);
  });
  showScreen('screen-reward');
}
function skipReward(){AudioFX.click();const done=()=>{renderStagesMap();showScreen('screen-stages')};if(!evolutionOfferRunChoice(done))done()}

function openListModal(){
  AudioFX.click();
  const ch=Number(state.currentChapter||1);
  const title=ch===1?'A LISTA DE VINGANÇA':(ch===2?'REGISTROS — SETOR 9':'ARQUIVOS — PROJETO NEXUS');
  document.getElementById('modal-title').innerHTML=`${vi('scroll',18)} ${title}`;
  const html=getChapterListTargets(ch).map(t=>{
    const done=state.crossedListIds.includes(t.id);
    return `<div class="list-entry ${done?'crossed':''}"><div class="list-entry-head"><span class="list-name">${t.name}</span><span style="font-size:.72rem;color:${done?'#f87171':'#94a3b8'};">${done?'CONCLUÍDO':'EM ABERTO'} • ${t.role}</span></div><div class="list-lore">${done?t.clue:'[ Registro ainda selado — Avance pelo setor para descobrir o rastro de Lia. ]'}</div></div>`;
  }).join('');
  document.getElementById('modal-body').innerHTML=`<div class="list-parchment">${html}</div>`;
  document.getElementById('modal-overlay').classList.add('active');
}

function openBlackMarket(){
  AudioFX.click();
  document.getElementById('modal-title').innerHTML=`${vi('shop',18)} MERCADO NEGRO — Créditos: <span style="color:#fde047;">${state.credits}</span>`;
  const unownedRelics=Object.values(RELIC_DB).filter(r=>isRelicUnlocked(r.id)&&!state.relics.includes(r.id));
  const b=document.getElementById('modal-body');
  b.innerHTML=`<div style="width:100%;max-width:740px;text-align:center;"><p style="color:#b5bece;margin-top:0;">Use os Créditos saqueados dos guardas para lapidar seu baralho ou equipar sua Mochila.</p><div class="choices-grid">
    <button class="choice-btn" id="bm-heal"><strong>${vi('heart',16)} Curativo Clandestino (30 Créd.)</strong><span>Recupera <strong>+15 HP</strong> imediatamente (${state.hp}/${state.maxHp}).</span></button>
    <button class="choice-btn" id="bm-remove"><strong>${vi('trash',16)} Queimar Carta (35 Créd.)</strong><span>Remove permanentemente 1 carta fraca do baralho.</span></button>
    <button class="choice-btn" id="bm-upgrade"><strong>${vi('cleaver',16)} Afiar Carta + (45 Créd.)</strong><span>Aprimora 1 carta do baralho ou mochila (+).</span></button>
    <button class="choice-btn" id="bm-buycard"><strong>${vi('cards',16)} Contrabando (50 Créd.)</strong><span>Escolha 1 entre 3 cartas (60/30/10%) para o Baralho ou Mochila.</span></button>
    ${unownedRelics.length?`<button class="choice-btn" id="bm-relic"><strong>${vi('star',16)} Relíquia Clandestina (70 Créd.)</strong><span>Escolha 1 entre <strong>3 opções</strong> de Relíquias não possuídas.</span></button>`:''}
  </div></div>`;
  document.getElementById('bm-heal').onclick=()=>{
    if(state.credits<30){AudioFX.debuff();return}if(state.hp>=state.maxHp){alert('Sua vida já está cheia!');return}
    AudioFX.heal();state.credits-=30;state.hp=Math.min(state.maxHp,state.hp+15);updateTopBar();openBlackMarket();
  };
  document.getElementById('bm-remove').onclick=()=>{
    if(state.credits<35){AudioFX.debuff();return}if(state.deck.length<=MIN_RUN_DECK){alert(`Baralho mínimo atingido (${MIN_RUN_DECK} cartas)!`);return}
    AudioFX.click();openRemoveCardModal(()=>{state.credits-=35;updateTopBar();openBlackMarket()});
  };
  document.getElementById('bm-upgrade').onclick=()=>{
    if(state.credits<45){AudioFX.debuff();return}
    AudioFX.slash();openUpgradeModal(()=>{state.credits-=45;updateTopBar();openBlackMarket()});
  };
  document.getElementById('bm-buycard').onclick=()=>{
    if(state.credits<50){AudioFX.debuff();return}
    AudioFX.click();state.credits-=50;updateTopBar();
    let dest='deck';
    document.getElementById('modal-title').innerHTML=`${vi('cards',18)} Escolha 1 Carta Contrabandeada`;
    const body=document.getElementById('modal-body');
    body.innerHTML=`<div style="width:100%;text-align:center;"><div class="reward-dest-row"><span style="font-size:.78rem;color:#cbd5e1;font-weight:800;">Enviar para:</span><button class="seg-btn active-purple" id="bm-d-deck">Baralho</button><button class="seg-btn" id="bm-d-inv">Mochila (${state.inventory.length}/6)</button></div><div class="inv-cards-row" id="bm-cards-row" style="justify-content:center;"></div></div>`;
    document.getElementById('bm-d-deck').onclick=()=>{dest='deck';document.getElementById('bm-d-deck').classList.add('active-purple');document.getElementById('bm-d-inv').classList.remove('active-purple')};
    document.getElementById('bm-d-inv').onclick=()=>{if(state.inventory.length>=6)return;dest='inv';document.getElementById('bm-d-inv').classList.add('active-purple');document.getElementById('bm-d-deck').classList.remove('active-purple')};
    const row=document.getElementById('bm-cards-row');
    pickWeightedRewardCards(getUnlockedRewardPool(),3,'normal').forEach(id=>{
      const inst=makeCardInstance(id),ce=renderCardElement(inst,false);
      ce.addEventListener('click',()=>{AudioFX.click();hideTooltip();if(dest==='inv'&&state.inventory.length<6)state.inventory.push(inst);else state.deck.push(inst);updateTopBar();openBlackMarket()});
      row.appendChild(ce);
    });
  };
  const bmRelic=document.getElementById('bm-relic');
  if(bmRelic)bmRelic.onclick=()=>{
    if(state.credits<70){AudioFX.debuff();return}
    AudioFX.click();state.credits-=70;updateTopBar();
    document.getElementById('modal-title').innerHTML=`${vi('star',18)} Escolha 1 de 3 Relíquias Clandestinas`;
    const body=document.getElementById('modal-body');
    body.innerHTML=`<div class="choices-grid" id="bm-relic-grid" style="width:100%;"></div>`;
    const grid=document.getElementById('bm-relic-grid');
    shuffle(unownedRelics).slice(0,3).forEach(r=>{
      const btn=document.createElement('button');btn.className=`choice-btn ${r.tier==='rara'?'rare-choice':''}`;
      btn.innerHTML=`<div><span class="build-pill ${r.build}">Build ${r.build}</span>${r.tier==='rara'?'<span class="build-pill rara">RARA</span>':''}</div><strong>${vi(r.icon,16)} ${r.name}</strong><span>${r.desc}</span>`;
      btn.onclick=()=>{AudioFX.supremeSpawn();state.relics.push(r.id);updateTopBar();openBlackMarket()};
      grid.appendChild(btn);
    });
  };
  document.getElementById('modal-overlay').classList.add('active');
}

function openSmugglerEvent(nodeId){
  document.getElementById('event-content').innerHTML=`<h2>${vi('shop',20)} BECO CLANDESTINO</h2><div class="scene-vector-box">${getSceneSVG('depot')}</div><p>Um contrabandista esconde caixotes longe das câmeras. Escolha uma vantagem antes de seguir:</p><div class="choices-grid"><button class="choice-btn" id="opt-burn"><strong>${vi('trash',16)} Queimar Peso Morto</strong><span>Remova gratuitamente <strong>1 carta</strong> do seu baralho.</span></button><button class="choice-btn" id="opt-loot"><strong>${vi('coin',16)} Saquear Maleta (+35 Créd.)</strong><span>Recebe <strong>+35 Créditos</strong> para o Mercado Negro.</span></button><button class="choice-btn" id="opt-market-go"><strong>${vi('shop',16)} Negociar Agora</strong><span>Recebe +15 Créditos e abre o Mercado Negro antes de avançar.</span></button></div>`;
  document.getElementById('opt-burn').onclick=()=>{if(state.deck.length<=MIN_RUN_DECK){alert('Baralho mínimo atingido!');return}AudioFX.slash();openRemoveCardModal(()=>finishEvent(nodeId))};
  document.getElementById('opt-loot').onclick=()=>{AudioFX.click();state.credits+=35;finishEvent(nodeId)};
  document.getElementById('opt-market-go').onclick=()=>{AudioFX.click();state.credits+=15;finishEvent(nodeId);openBlackMarket()};
  showScreen('screen-event');
}
function openDepotEvent(nodeId){
  const h=Math.ceil(state.maxHp*.3),unowned=Object.keys(RELIC_DB).filter(i=>isRelicUnlocked(i)&&!state.relics.includes(i));
  const u=unowned.length?unowned[Math.floor(Math.random()*unowned.length)]:null;
  document.getElementById('event-content').innerHTML=`<h2>${vi('wrench',20)} DEPÓSITO TÁTICO</h2><div class="scene-vector-box">${getSceneSVG('depot')}</div><p>Um armazém isolado antes dos setores blindados.</p><div class="choices-grid"><button class="choice-btn" id="opt-rest"><strong>${vi('heart',16)} Descansar</strong><span>Recupera 30% HP (+${h} HP).</span></button><button class="choice-btn" id="opt-sharpen"><strong>${vi('cleaver',16)} Afiar Cutelo (+)</strong><span>Aprimore 1 carta (+).</span></button><button class="choice-btn" id="opt-scavenge"><strong>${vi('box',16)} Vasculhar Caixotes</strong><span>${u?'Ganha 1 Relíquia aleatória.':'+10 HP máximo.'}</span></button></div>`;
  document.getElementById('opt-rest').onclick=()=>{AudioFX.heal();state.hp=Math.min(state.maxHp,state.hp+h);finishEvent(nodeId)};
  document.getElementById('opt-sharpen').onclick=()=>{AudioFX.slash();openUpgradeModal(()=>finishEvent(nodeId))};
  document.getElementById('opt-scavenge').onclick=()=>{AudioFX.supremeSpawn();if(u){state.relics.push(u);const r=RELIC_DB[u];alert(`Relíquia: ${r.name}\n${r.desc}`)}else{state.maxHp+=10;state.hp+=10}finishEvent(nodeId)};
  showScreen('screen-event');
}
function openInterrogationEvent(nodeId){
  const ch=Number(state.currentChapter||1),boss=ch===2?'DIRETOR VORNE':(ch===3?'O PROTÓTIPO':'FINN');
  document.getElementById('event-content').innerHTML=`<h2>${vi('blood',20)} ${ch===2?'SALA DE AUDITORIA':(ch===3?'CÂMARA DE MEMÓRIAS':'SALA ESCURA')} — GUARDA RENDIDO</h2><div class="scene-vector-box">${getSceneSVG('darkroom')}</div><p>Ele conhece os protocolos de <strong>${boss}</strong>.</p><div class="choices-grid"><button class="choice-btn" id="opt-torture"><strong>${vi('fire',16)} Interrogar à Força</strong><span>${boss} perde escudo inicial e 20% HP; você ganha <strong>+2 Força</strong> contra ele, mas sofre <strong>-6 HP</strong>.</span></button><button class="choice-btn" id="opt-silent"><strong>${vi('cleaver',16)} Executar Silenciosamente</strong><span><strong>+50 Créditos</strong> e escolha <strong>1 de 3 cartas</strong>.</span></button></div>`;
  document.getElementById('opt-torture').onclick=()=>{AudioFX.heavyHit();state.finnWeakened=true;state.hp=Math.max(1,state.hp-6);finishEvent(nodeId)};
  document.getElementById('opt-silent').onclick=()=>{
    AudioFX.slash();state.credits+=50;markNodeDoneAndAdvance(nodeId);updateTopBar();
    rewardState={mainPicked:false,relicPicked:true,hasRelic:false,dest:'deck'};
    document.getElementById('reward-dest-toggle').style.display='flex';
    document.getElementById('rew-deck-count').textContent=`${state.deck.length}/${RECOMMENDED_MAX_DECK}`;
    document.getElementById('rew-inv-count').textContent=`${state.inventory.length}/6`;
    const bU=document.getElementById('btn-rew-upgrade'),bC=document.getElementById('btn-rew-credits');
    if(bU)bU.disabled=false;if(bC)bC.disabled=false;
    setRewardDestination('deck');
    document.getElementById('reward-lore-box').style.display='none';
    document.getElementById('reward-relic-choices-wrap').style.display='none';
    document.getElementById('reward-title').innerHTML=`${vi('cleaver',20)} EXECUÇÃO SILENCIOSA (+50 Créditos)`;
    document.getElementById('reward-scene-art').innerHTML=getSceneSVG(ch===3?'nexus':'victory');
    document.getElementById('reward-desc').textContent='Escolha 1 carta, Aprimore ou pegue +22 Créditos:';
    const row=document.getElementById('reward-cards');row.innerHTML='';
    pickWeightedRewardCards(getUnlockedRewardPool(),3,'normal').forEach(id=>{
      const inst=makeCardInstance(id),ce=renderCardElement(inst,false);
      ce.addEventListener('click',()=>{AudioFX.click();hideTooltip();addPickedRewardCard(inst);updateTopBar();renderStagesMap();showScreen('screen-stages')});
      row.appendChild(ce);
    });
    showScreen('screen-reward');
  };
  showScreen('screen-event');
}
function openInfirmaryEvent(nodeId){
  const h=Math.ceil(state.maxHp*.35),unowned=Object.keys(RELIC_DB).filter(i=>isRelicUnlocked(i)&&!state.relics.includes(i));
  const rares=unowned.filter(i=>RELIC_DB[i].tier==='rara'),pickRelic=rares.length?rares[Math.floor(Math.random()*rares.length)]:(unowned.length?unowned[Math.floor(Math.random()*unowned.length)]:null);
  document.getElementById('event-content').innerHTML=`<h2>${vi('heart',20)} ENFERMARIA ABANDONADA</h2><div class="scene-vector-box">${getSceneSVG('depot')}</div><p>Frascos de soro e bisturis ainda esterilizados. Escolha seu procedimento:</p><div class="choices-grid"><button class="choice-btn" id="opt-inf-heal"><strong>${vi('heart',16)} Sutura de Emergência</strong><span>Recupera 35% HP (+${h} HP).</span></button><button class="choice-btn" id="opt-inf-rem"><strong>${vi('trash',16)} Cauterizar Baralho</strong><span>Remova <strong>1 carta</strong> indesejada do baralho.</span></button><button class="choice-btn rare-choice" id="opt-inf-blood"><strong>${vi('blood',16)} Transfusão Sombria</strong><span>${pickRelic?'Perca <strong>8 HP Máximo</strong> para obter <strong>1 Relíquia</strong>!':'Ganha +25 Créditos.'}</span></button></div>`;
  document.getElementById('opt-inf-heal').onclick=()=>{AudioFX.heal();state.hp=Math.min(state.maxHp,state.hp+h);finishEvent(nodeId)};
  document.getElementById('opt-inf-rem').onclick=()=>{if(state.deck.length<=MIN_RUN_DECK){alert('Baralho mínimo atingido!');return}AudioFX.slash();openRemoveCardModal(()=>finishEvent(nodeId))};
  document.getElementById('opt-inf-blood').onclick=()=>{
    if(pickRelic){AudioFX.supremeSpawn();state.maxHp=Math.max(20,state.maxHp-8);state.hp=Math.min(state.hp,state.maxHp);state.relics.push(pickRelic);const r=RELIC_DB[pickRelic];alert(`Relíquia: ${r.name}\n${r.desc}`)}
    else state.credits+=25;
    finishEvent(nodeId);
  };
  showScreen('screen-event');
}
function openAntechamberEvent(nodeId){
  const ch=Number(state.currentChapter||1);
  const boss=ch===2?'DIRETOR VORNE':(ch===3?'O PROTÓTIPO':'FINN');
  const h=Math.ceil(state.maxHp*.35);
  document.getElementById('event-content').innerHTML=`<h2>${vi('wrench',20)} ${ch===2?'SALA DE CONSELHO':(ch===3?'CÂMARA DE CALIBRAÇÃO':'ANTESSALA DA COBERTURA')}</h2><div class="scene-vector-box">${getSceneSVG(ch===3?'nexus':'darkroom')}</div><p>Logo atrás da porta dupla está <strong>${boss}</strong>. Prepare seu último fôlego:</p><div class="choices-grid"><button class="choice-btn" id="opt-ant-heal"><strong>${vi('heart',16)} Respirar Fundo</strong><span>Recupera 35% HP (+${h} HP) e +15 Créditos.</span></button><button class="choice-btn" id="opt-ant-upg"><strong>${vi('cleaver',16)} Afiar Carta (+)</strong><span>Aprimore 1 carta antes do chefe.</span></button><button class="choice-btn" id="opt-ant-rem"><strong>${vi('trash',16)} Purgar Baralho</strong><span>Remova 1 carta fraca para acelerar suas compras.</span></button></div>`;
  document.getElementById('opt-ant-heal').onclick=()=>{AudioFX.heal();state.hp=Math.min(state.maxHp,state.hp+h);state.credits+=15;finishEvent(nodeId)};
  document.getElementById('opt-ant-upg').onclick=()=>{AudioFX.slash();openUpgradeModal(()=>finishEvent(nodeId))};
  document.getElementById('opt-ant-rem').onclick=()=>{if(state.deck.length<=MIN_RUN_DECK){alert('Baralho mínimo atingido!');return}AudioFX.slash();openRemoveCardModal(()=>finishEvent(nodeId))};
  showScreen('screen-event');
}
function finishEvent(id){markNodeDoneAndAdvance(id);updateTopBar();renderStagesMap();showScreen('screen-stages')}

function triggerFinnInterrogation(){
  state.combat.busy=true;hideBossBanner();updateTension100Visuals();AudioFX.heavyHit();
  document.getElementById('boss-end-content').innerHTML=`<div style="width:130px;height:130px;margin:0 auto 14px;border:2px solid #dc2626;overflow:hidden;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);">${getEnemySVG('finn')}</div><h2>FINN ESTÁ ENCURRALADO</h2><p id="finn-dialogue" style="font-style:italic;color:#e2e8f0;font-size:1.05rem;">"Espera... você realmente veio até aqui por causa dela?! Podemos fazer um acordo..."</p><div class="choices-grid" id="finn-choices"><button class="choice-btn" onclick="selectFinnThreat(1)"><strong>${vi('taunt',16)} "Onde está o restante da lista?"</strong><span>Pressionar o cutelo contra ele.</span></button><button class="choice-btn" onclick="selectFinnThreat(2)"><strong>${vi('eye',16)} "Olhe para o que sobrou da sua guarda."</strong><span>Deixar a Aura quebrar a mente dele.</span></button></div>`;
  showScreen('screen-boss-end');
}
function selectFinnThreat(c){AudioFX.click();document.getElementById('finn-dialogue').innerHTML=c===1?`"A-Arquivo central... Setor 9! Eu juro que não fui o único! Abaixa essa lâmina..."`:`"N-não... esses olhos... você não é humano!!"`;document.getElementById('finn-choices').innerHTML=`<button class="execute-btn" onclick="executeFinnFinal()">[ EXECUTAR ]</button>`}
function executeFinnFinal(){
  AudioFX.execute();triggerShake(true);spawnSlashFX(window.innerWidth/2,window.innerHeight/2,'#ff1e38',4);spawnImpactRing(window.innerWidth/2,window.innerHeight/2,'#ff1e38',150);spawnOnomatopoeia('SLACKHS!!',window.innerWidth/2,window.innerHeight/2-40,'#ff1e38');
  state.stats.enemiesKilled++;markNodeDoneAndAdvance('10');unlockListTargetByStep(9);updateTopBar();
  setTimeout(()=>triggerGameOver(true,'Finn foi riscado definitivamente.'),650);
}

function triggerGameOver(vic,sub){
  state.combat=null;hideBossBanner();updateTension100Visuals();
  const ch=Number(state.currentChapter||1);
  if(vic&&!state.metaAwarded){
    metaState.chapterWins[ch]=(metaState.chapterWins[ch]||0)+1;
    metaState.maxChapterReached=Math.max(metaState.maxChapterReached||1,Math.min(3,ch+1));
    const preset=state.selectedPreset;
    if(preset&&metaState.presetWins[preset]!==undefined)metaState.presetWins[preset]++;
    if((state.stats.bossDamageTaken||0)===0)metaState.flawlessBosses=(metaState.flawlessBosses||0)+1;
    if((state.stats.playerDamageTaken||0)===0)metaState.noDamageWins=(metaState.noDamageWins||0)+1;
    if(ch===3)metaState.chapter3Wins=(metaState.chapter3Wins||0)+1;
    if((state.stats.secretsKilled||0)>0)metaState.secretWins=(metaState.secretWins||0)+1;
    if((state.stats.forcedAuraCount||0)===0)metaState.noForceWins=(metaState.noForceWins||0)+1;
  }

  if(!vic){evolutionResetRun();}
  let metaRes={gained:0,newlyUnlocked:[]};
  if(!state.metaAwarded){state.metaAwarded=true;metaRes=awardMetaProgress(vic)}

  let newAchievements=[];
  if(vic){
    metaState.allCardsUnlocked=Object.values(CARD_DB).every(c=>isCardUnlocked(c.id));
    const prevSet=new Set(metaState.achievements||[]);
    const earned=ACHIEVEMENTS.filter(a=>!a.hidden&&a.check(metaState)).map(a=>a.id);
    newAchievements=ACHIEVEMENTS.filter(a=>earned.includes(a.id)&&!prevSet.has(a.id));
    metaState.achievements=[...new Set([...(metaState.achievements||[]),...earned])];
    saveMeta(metaState);
  }

  const achHtml=newAchievements.length?newAchievements.map(a=>`<div class="meta-unlock-item" style="color:#fde047;">${getAchVectorIcon(a,15)} <strong>CONQUISTA DESBLOQUEADA:</strong> ${a.name} — ${a.desc}</div>`).join(''):'';
  const metaHtml=`<div class="meta-unlock-box"><h4>${vi('star',16)} PROGRESSÃO PERSISTENTE (+${metaRes.gained} Fragmentos • Total: ${metaState.metaPoints})</h4>${achHtml}${metaRes.newlyUnlocked.length?metaRes.newlyUnlocked.map(u=>`<div class="meta-unlock-item">${vi('check',13)} <strong>DESBLOQUEADO:</strong> ${u.label}</div>`).join(''):`<div class="meta-unlock-item" style="color:#cbd5e1;">Continue invadindo para liberar novas cartas, relíquias, conquistas e memórias de Lia (veja no Compêndio).</div>`}</div>`;

  const box=document.getElementById('gameover-content');
  const finalLore=getChapterListTargets(ch).find(x=>x.step===9);
  const bossSvg=ch===2?'vorne':(ch===3?'prototype':'finn');

  if(vic){
    AudioFX.victory();
    const nextBtn=ch<3?`<button class="btn-primary" onclick="selectChapter(${ch+1});">AVANÇAR AO CAPÍTULO ${ch+1}</button>`:`<button class="btn-primary" onclick="initChapter1Run(3);openDeckBuilder();">REPETIR CAPÍTULO 3</button>`;
    const loreHeading=ch===1?'Confissão Final de Finn':(ch===2?'Últimas Palavras de Vorne':'Transmissão Interceptada — Projeto NEXUS');
    box.innerHTML=`<div style="width:120px;height:120px;margin:0 auto 10px;border:2px solid #dc2626;overflow:hidden;position:relative;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);">${getEnemySVG(bossSvg)}<div class="mosaic-overlay ${state.censuraOn?'active':''}"><span class="mosaic-stamp">CENSURADO</span></div></div><div class="final-banner">${ch===1?'-1 PARA MINHA LISTA':`CAPÍTULO ${ch} CONCLUÍDO`}</div><p>${sub}</p>${finalLore?`<div class="lore-reveal-box"><strong>${vi('scroll',14)} ${loreHeading}</strong>${finalLore.clue}</div>`:''}${metaHtml}<div class="summary-grid"><div class="summary-item">${vi('heart',16)} <strong>HP:</strong> ${state.hp}/${state.maxHp}</div><div class="summary-item">${vi('cards',16)} <strong>Deck:</strong> ${state.deck.length} cartas</div><div class="summary-item">${vi('sword',16)} <strong>Dano Total:</strong> ${state.stats.totalDamage}</div><div class="summary-item">${vi('cleaver',16)} <strong>Execuções em Cadeia:</strong> ${state.stats.chainExecutions}</div><div class="summary-item">${vi('fire',16)} <strong>Limit Breaks:</strong> ${state.stats.limitBreaks}</div><div class="summary-item">${vi('scroll',16)} <strong>Registros:</strong> ${state.crossedListIds.length}/4</div></div><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;position:relative;z-index:2;">${nextBtn}<button class="btn-menu-sec" onclick="openCompendium();switchCompTab('achievements');">CONQUISTAS</button><button class="btn-menu-sec" onclick="showScreen('screen-menu')">MENU PRINCIPAL</button></div>`;
  }else{
    AudioFX.defeat();
    box.innerHTML=`<div class="scene-vector-box">${getSceneSVG(ch===3?'nexus':'victory')}</div><div class="final-banner" style="color:#94a3b8;">FIM DE JOGO</div><p>${sub}</p><div class="meta-unlock-box" style="border-color:#ef444455;"><strong style="color:#fca5a5;">ADAPTAÇÕES TEMPORÁRIAS PERDIDAS</strong><p style="margin:6px 0 0;color:#cbd5e1;font-size:.8rem;">A evolução permanente foi preservada. A especialização e as melhorias desta invasão foram reiniciadas.</p></div>${metaHtml}<div class="summary-grid"><div class="summary-item">${vi('sword',16)} <strong>Dano Total:</strong> ${state.stats.totalDamage}</div><div class="summary-item">${vi('skull',16)} <strong>Abates:</strong> ${state.stats.enemiesKilled}</div><div class="summary-item">${vi('cleaver',16)} <strong>Execuções:</strong> ${state.stats.chainExecutions}</div><div class="summary-item">${vi('scroll',16)} <strong>Paragens:</strong> ${state.completedNodes.length}/10</div></div><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;position:relative;z-index:2;"><button class="btn-primary" onclick="initChapter1Run(state.currentChapter||1);openDeckBuilder();">RECOMEÇAR</button><button class="btn-menu-sec" onclick="openCompendium();switchCompTab('meta');">VER MEMÓRIAS</button><button class="btn-menu-sec" onclick="showScreen('screen-menu')">MENU PRINCIPAL</button></div>`;
  }
  showScreen('screen-gameover');
}

function openPileModal(w){if(tutorialState.active)return;const cb=state.combat;if(!cb)return;AudioFX.click();if(w==='draw')openDeckModal('Pilha de Compra',shuffle(cb.drawPile));else if(w==='discard')openDeckModal('Pilha de Descarte',cb.discardPile);else openDeckModal('Baralho Completo',state.deck)}
function openDeckModal(t,cards){document.getElementById('modal-title').textContent=`${t} (${cards.length})`;const b=document.getElementById('modal-body');b.innerHTML='';if(!cards.length)b.innerHTML='<p style="color:var(--text-muted)">Vazio.</p>';else cards.forEach(c=>b.appendChild(renderCardElement(c,false)));document.getElementById('modal-overlay').classList.add('active')}
function openUpgradeModal(onDone){document.getElementById('modal-title').textContent='Aprimorar 1 Carta (+)';const b=document.getElementById('modal-body');b.innerHTML='';const allCards=[...state.deck,...state.inventory];const u=allCards.filter(c=>!c.upgraded&&c.id!=='pulso_quebrado');if(!u.length)b.innerHTML='<p>Todas aprimoradas!</p>';else u.forEach(c=>{const el=renderCardElement(c,false);el.addEventListener('click',()=>{AudioFX.slash();hideTooltip();c.upgraded=true;closeModal();onDone()});b.appendChild(el)});document.getElementById('modal-overlay').classList.add('active')}
function openRemoveCardModal(onDone){
  document.getElementById('modal-title').textContent='Remover 1 Carta do Baralho (Mín. 1 de Dano)';
  const b=document.getElementById('modal-body');b.innerHTML='';
  const dmgCount=state.deck.filter(c=>isDamageCard(c.id)).length;
  state.deck.forEach((c,idx)=>{
    const el=renderCardElement(c,false);
    const isLastDmg=isDamageCard(c.id)&&dmgCount<=1;
    if(isLastDmg)el.style.opacity='.45';
    el.addEventListener('click',()=>{
      if(isLastDmg){AudioFX.debuff();spawnOnomatopoeia('MANTENHA 1+ CARTA DE DANO!',window.innerWidth/2,120,'#fbbf24');return}
      AudioFX.slash();hideTooltip();state.deck.splice(idx,1);closeModal();onDone();
    });
    b.appendChild(el);
  });
  document.getElementById('modal-overlay').classList.add('active');
}
function openRulesModal(){AudioFX.click();document.getElementById('modal-title').textContent='Manual Tático — Baura Butcher';document.getElementById('modal-body').innerHTML=`<div style="text-align:left;line-height:1.65;max-width:740px;font-size:.9rem;color:#cbd5e1;"><p><strong style="color:#fde047;">${vi('lightning',15)} Energia Rigorosa &amp; Forçar Aura:</strong> Nenhuma carta de custo 0 causa dano; ganhos de Energia são limitados a 5/turno (salvo Limit Break). <em>Forçar Aura</em> funciona apenas em cartas de Aura (4 → 6 → 9 HP/En no turno, resetando a cada turno).</p><p><strong style="color:#34d399;">${vi('cleaver',15)} Aprimoramentos (+) &amp; Baralho Enxuto:</strong> Comece escolhendo um Preset (7–9 cartas), sem relíquia inicial. Pós-combate escolha entre Carta (60/30/10%), Aprimorar (+) ou +22 Créditos para evitar passar de 14 cartas.</p><p><strong style="color:#c77dff;">${vi('skull',15)} 8 Classes de Inimigos &amp; 3 Capítulos:</strong> Comum, Incomum, <strong>Apoio</strong> (não causa dano direto), Especialista, <strong>Mini Elite</strong>, <strong>Elite</strong> (Paragem 8), <strong>Secreto</strong> (~3,5%) e <strong>Boss</strong> (Paragem 10). Conclua um capítulo para liberar o próximo!</p><p><strong style="color:#f87171;">${vi('alert',15)} Limites &amp; Controles:</strong> Máx. 5x/turno e 10x/fase por carta. Clique ou <strong>arraste a carta</strong> direto no alvo!</p></div>`;document.getElementById('modal-overlay').classList.add('active')}
function closeModal(){document.getElementById('modal-overlay').classList.remove('active')}

const tooltipEl=document.getElementById('tooltip');
function buildCardTooltip(tpl,inst){
  let ex=[];
  if(tpl.bleed||tpl.thornsBleed||tpl.doubleBleed||tpl.consumeBleedMult||tpl.bleedIfNoBlock)ex.push(`<span class="kw-red">Sangramento:</span> Fere no início do turno inimigo ignorando escudo (máx. 15).`);
  if(tpl.barrier||tpl.doubleBarrier||tpl.barrierPerEnemy||tpl.spendBarrierDmgMult||tpl.convertBlockToBarrier)ex.push(`<span class="kw">Barreira Invisível:</span> Absorve dano e reflete tiros à distância. Decai 50%/turno.`);
  if(tpl.causesExhaustRisk||tpl.type==='aura')ex.push(`<span class="kw-gold">Exaustão:</span> Gastar toda Energia só com Aura reduz -1 Energia no próx. turno.`);
  if(tpl.weak||tpl.weakAll)ex.push(`<span class="kw-gold">Fraqueza:</span> Causa -25% de dano.`);
  if(tpl.vuln||tpl.vulnAll)ex.push(`<span class="kw-gold">Vulnerável:</span> Recebe +50% de dano.`);
  if(tpl.type==='supreme')ex.push(`<span class="kw-gold">Suprema:</span> Limite máximo de 1 uso por turno.`);
  if(tpl.exhaustSelf)ex.push(`<span class="kw">Exaurir:</span> Removida pelo resto do combate.`);
  return `<strong>${tpl.name}${inst.upgraded?' +':''}</strong> <span style="color:#94a3b8;font-size:.72rem;">(${tpl.rarity})</span><br>${tpl.desc(inst)}${ex.length?'<hr style="border-color:#334155;margin:6px 0;">'+ex.join('<br>'):''}`;
}
function showTooltip(e,html){if(!settings.tooltips||document.body.classList.contains('is-dragging-card'))return;tooltipEl.innerHTML=html;tooltipEl.style.display='block';moveTooltip(e)}
function moveTooltip(e){let x=e.clientX+14,y=e.clientY+14;if(x+280>window.innerWidth)x=e.clientX-285;if(y+tooltipEl.offsetHeight>window.innerHeight)y=window.innerHeight-tooltipEl.offsetHeight-10;tooltipEl.style.left=x+'px';tooltipEl.style.top=y+'px'}
function hideTooltip(){tooltipEl.style.display='none'}
document.addEventListener('mousemove',e=>{if(tooltipEl.style.display==='block')moveTooltip(e)});

applyMenuLayout(settings.menuLayout||'cover');
applyTheme(settings.theme||'noir');
applyCheatVisuals();
injectStaticVectorIcons();
syncSettingsUI();
requestAnimationFrame(animLoop);

// TUTORIAL DO DECKBUILDER — simulação pela Máquina Virtual.
let deckTutorialReturnScreen='screen-menu';
let deckTutorialState={active:false,paused:false,session:0,resolver:null,snapshot:null,index:0};
const deckBuilderTutorialSteps=[
 {title:'Conheça a bancada',text:'Seu baralho e a mochila ficam à esquerda. As cartas disponíveis, à direita.',target:'.db-main'},
 {title:'Comece por um estilo (opcional)',text:'Os estilos montam um baralho pronto. Depois você pode trocar carta por carta.',target:'.db-presets',action:()=>applyDeckPreset('sangue',true)},
 {title:'Respeite os limites do baralho',text:'Leve de 7 a 9 cartas, até 13 pontos, no máximo 2 de custo 0 e pelo menos 1 de dano.',target:'.db-status-bar'},
 {title:'Baralho ou Mochila?',text:'A mochila guarda até 2 cartas (3 pontos) fora do baralho ativo.',target:'.db-target-switch',action:()=>setDeckBuilderTarget('inv'),after:()=>setDeckBuilderTarget('deck')},
 {title:'Filtre as famílias',text:'Filtre por Sangue, Aura ou Raiva.',target:'.db-filter-bar',action:()=>setDbFilter('aura'),after:()=>setDbFilter('all')},
 {title:'Leia antes de adicionar',text:'Toque numa carta para adicionar. Passe o mouse para ver os detalhes.',target:'#db-card-pool',action:()=>{setDeckBuilderTarget('deck');const id=dbState.poolIds.find(x=>canAddToBuilder(x,'deck').ok);if(id)addCardToBuilder(id)}},
 {title:'Revise sua montagem',text:'Toque numa carta equipada para remover.',target:'.db-left-col'},
 {title:'Confirme apenas quando estiver válido',text:'Tudo certo? Confirme para entrar no mapa. Este treino não altera seu baralho.',target:'#btn-db-confirm'}
];
function startDeckBuilderTutorial(returnScreen=null){
 AudioFX.click();const wasActive=document.getElementById('screen-deckbuilder').classList.contains('active');
 if(wasActive){deckTutorialReturnScreen=returnScreen||'screen-deckbuilder'}else{deckTutorialReturnScreen=returnScreen||document.querySelector('.screen.active')?.id||'screen-menu';openDeckBuilder()}
 deckTutorialState.snapshot={deckIds:[...dbState.deckIds],invIds:[...dbState.invIds],target:dbState.target,filter:dbState.filter,preset:state.selectedPreset};
 deckTutorialState.active=true;deckTutorialState.paused=false;deckTutorialState.session++;deckTutorialState.index=0;
 document.getElementById('deck-vm-banner').classList.add('active');document.getElementById('tutorial-arrows-svg').classList.add('active');document.getElementById('vm-cursor').classList.add('active');
 document.getElementById('db-vm-pause').textContent='Pausar';syncTutorialSpeedButtons();runDeckBuilderTutorial(deckTutorialState.session);
}
function deckTutorialWait(ms,sid,manualGate=false){return new Promise(resolve=>{let elapsed=0,done=false;const finish=()=>{if(done)return;done=true;deckTutorialState.resolver=null;resolve()};if(settings.tutorialSpeed==='manual'&&!manualGate){finish();return}deckTutorialState.resolver=finish;const tick=()=>{if(done)return;if(!deckTutorialState.active||deckTutorialState.session!==sid){finish();return}if(!deckTutorialState.paused&&settings.tutorialSpeed!=='manual'){const factor=settings.tutorialSpeed==='slow'?1.65:settings.tutorialSpeed==='fast'?.52:1;elapsed+=70/factor;if(elapsed>=ms){finish();return}}setTimeout(tick,70)};tick()})}
function advanceDeckTutorialStep(){if(deckTutorialState.resolver){const r=deckTutorialState.resolver;deckTutorialState.resolver=null;r()}}
function toggleDeckTutorialPause(){deckTutorialState.paused=!deckTutorialState.paused;document.getElementById('db-vm-pause').textContent=deckTutorialState.paused?'Continuar':'Pausar'}
async function moveDeckVMCursor(el,sid){if(!el||!deckTutorialState.active||deckTutorialState.session!==sid)return;const r=el.getBoundingClientRect(),c=document.getElementById('vm-cursor');c.style.left=(r.left+r.width/2)+'px';c.style.top=(r.top+r.height/2)+'px';await deckTutorialWait(settings.tutorialSpeed==='fast'?450:850,sid);if(!deckTutorialState.active)return;c.classList.add('clicking');await deckTutorialWait(150,sid);c.classList.remove('clicking')}
async function runDeckBuilderTutorial(sid){
 const ok=()=>deckTutorialState.active&&deckTutorialState.session===sid;
 for(let i=0;i<deckBuilderTutorialSteps.length;i++){
  if(!ok())return;deckTutorialState.index=i;const st=deckBuilderTutorialSteps[i];clearTutVisuals();
  setTutorialCalloutCenter(i+1,deckBuilderTutorialSteps.length,st.title,st.text);
  const target=document.querySelector(st.target);if(target){target.classList.add('db-tut-focus');target.scrollIntoView({block:'nearest'});await moveDeckVMCursor(target,sid)}
  if(!ok())return;if(st.action){st.action();renderDeckBuilder();await deckTutorialWait(900,sid)}
  await deckTutorialWait(3200,sid,true);if(!ok())return;
  if(st.after){st.after();renderDeckBuilder()}
  document.querySelectorAll('.db-tut-focus').forEach(e=>e.classList.remove('db-tut-focus'));
 }
 closeDeckBuilderTutorial();
}
function closeDeckBuilderTutorial(){
 document.body.classList.remove('tut-deck');document.getElementById('tutorial-callout')?.classList.remove('dock');
 const snap=deckTutorialState.snapshot;deckTutorialState.active=false;deckTutorialState.session++;deckTutorialState.paused=false;if(deckTutorialState.resolver){const r=deckTutorialState.resolver;deckTutorialState.resolver=null;r()}
 if(snap){dbState.deckIds=[...snap.deckIds];dbState.invIds=[...snap.invIds];dbState.target=snap.target;dbState.filter=snap.filter;state.selectedPreset=snap.preset;renderDeckBuilder()}
 document.getElementById('deck-vm-banner')?.classList.remove('active');document.getElementById('tutorial-arrows-svg')?.classList.remove('active');document.getElementById('vm-cursor')?.classList.remove('active');document.getElementById('tutorial-callout')?.classList.remove('active');clearTutVisuals();
 if(deckTutorialReturnScreen&&deckTutorialReturnScreen!=='screen-deckbuilder')showScreen(deckTutorialReturnScreen);
}
