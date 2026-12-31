// Progresso guardado: só se perde ao desistir, morrer ou reiniciar a run
(()=>{
const KEY=ch=>'baura_run_v1_'+ch;
const load=ch=>{try{return JSON.parse(localStorage.getItem(KEY(ch)))}catch(e){return null}};
const drop=ch=>{try{localStorage.removeItem(KEY(ch))}catch(e){}};
const save=()=>{if(tutorialState.active||!state.runInitialized||!state.starterDeckBuilt||state.hp<=0||state.metaAwarded)return;
  try{localStorage.setItem(KEY(state.currentChapter),JSON.stringify({state:{...state,combat:null},db:dbState}))}catch(e){}};
const after=(fn,extra)=>function(){const r=fn.apply(this,arguments);extra.apply(this,arguments);return r};
renderStagesMap=after(renderStagesMap,save);
onCombatVictory=after(onCombatVictory,save);
const over=triggerGameOver;triggerGameOver=function(){drop(state.currentChapter);return over.apply(this,arguments)};
const init=initChapter1Run;initChapter1Run=function(ch=1){drop(ch);return init.apply(this,arguments)};
const select=selectChapter;selectChapter=function(ch){
  const s=load(ch);if(!s)return select.apply(this,arguments);
  AudioFX.click();Object.assign(state,s.state,{combat:null});if(!state.evolutionRun)state.evolutionRun={specialization:metaState.preferredSpecialization||'sangue',upgrades:[],victories:0,firstKillHealed:false,firstAuraUsed:false,thresholdTriggered:false,firstBarrierTriggered:false};Object.assign(dbState,s.db);
  renderArenaBackground(ch);hideBossBanner();updateTopBar();renderStagesMap();showScreen('screen-stages')};
openChapterSelect=after(openChapterSelect,()=>{[1,2,3].forEach(ch=>{const b=document.querySelector(`.chap-${ch} button`);if(b){b.dataset.txt=b.dataset.txt||b.textContent;b.textContent=load(ch)?'CONTINUAR':b.dataset.txt}})});
openAbandonCombatModal=function(){
  const $=id=>document.getElementById(id);
  $('modal-title').textContent='Pausa';
  $('modal-body').innerHTML='<div id="pause-box"><button data-a="stay" class="go">Continuar</button><button data-a="menu">Voltar aos capítulos<small>O progresso fica guardado</small></button><button data-a="quit" class="danger">Desistir<small>Recomeça o capítulo</small></button></div>';
  $('modal-overlay').classList.add('active');
  $('pause-box').onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;closeModal();
    if(a==='stay')return;
    if(a==='menu')save();else drop(state.currentChapter);
    state.combat=null;hideBossBanner();updateTension100Visuals();if(a==='menu')openChapterSelect();else showScreen('screen-menu')};
};
})();
