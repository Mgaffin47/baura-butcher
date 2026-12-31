// Sons extras (sintetizados) e conquistas novas
(()=>{
let ctx,out,ruido;const last={};
function ac(){if(!settings.soundEnabled)return null;if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ctx=new A();out=ctx.createDynamicsCompressor();out.connect(ctx.destination);ruido=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(ctx.state==='suspended')ctx.resume();return ctx}
// nota: [onda|'n' (ruído), freqInicial, freqFinal, duração, volume, atraso]
const S={
 ok:[['triangle',520,780,.07,.2],['sine',1040,1040,.08,.12,.05]], voltar:[['triangle',500,230,.1,.2]], fechar:[['n',2500,400,.12,.2],['sine',300,150,.09,.12]],
 aba:[['n',3000,5000,.05,.2],['sine',880,880,.04,.1,.02]], alternar:[['square',300,300,.03,.1],['square',600,600,.03,.1,.04]], slider:[['sine',700,740,.03,.09]],
 abrir:[['n',400,2600,.18,.2],['triangle',260,520,.16,.12]], tela:[['n',200,1800,.32,.18],['sine',130,200,.3,.1]],
 mapa:[['sine',90,60,.16,.4],['triangle',390,390,.2,.14,.08],['triangle',520,520,.25,.12,.18]], capitulo:[['sawtooth',98,98,.5,.12],['triangle',196,294,.6,.18,.1],['sine',60,40,.6,.35]],
 combate:[['sawtooth',70,140,.45,.2],['n',150,900,.4,.25],['sine',110,45,.3,.45,.3]], turno:[['triangle',392,392,.09,.18],['triangle',294,294,.14,.18,.1]], seuturno:[['triangle',440,440,.08,.18],['triangle',659,659,.16,.18,.09]],
 dor:[['sawtooth',180,60,.2,.3],['n',900,200,.14,.3]], golpe:[['sine',200,55,.13,.4],['n',1800,500,.07,.25]], morte:[['sawtooth',300,35,.5,.25],['n',1200,100,.45,.3],['sine',80,30,.4,.45,.12]],
 bloqueio:[['square',880,620,.07,.14],['triangle',1760,1500,.14,.12,.01]], quebra:[['n',5000,900,.22,.35],['square',420,90,.18,.15]], energia:[['sine',300,1200,.18,.18]],
 semenergia:[['square',130,110,.1,.18],['square',130,95,.14,.18,.11]], carta:[['n',900,4200,.1,.3],['triangle',220,440,.07,.14,.04]], comprar:[['sine',1320,1320,.07,.18],['sine',1760,1760,.18,.16,.07],['n',7000,9000,.06,.15]],
 moeda:[['square',988,988,.05,.1],['square',1319,1319,.18,.1,.06]], melhoria:[['triangle',330,990,.25,.2],['sine',1320,1980,.3,.12,.14]], remover:[['n',3500,200,.35,.3],['sawtooth',200,70,.3,.14]],
 reliquia:[['sine',523,523,.5,.16],['sine',784,784,.55,.14,.1],['sine',1175,1175,.7,.12,.2]], premio:[['triangle',523,523,.1,.2],['triangle',659,659,.1,.2,.09],['triangle',988,988,.3,.2,.18]],
 arvore:[['sine',220,880,.35,.2],['triangle',660,660,.3,.16,.2],['n',3000,8000,.3,.12,.15]], conquista:[['sine',1175,1175,.25,.3],['sine',1568,1568,.3,.3,.11],['sine',2349,2349,.8,.22,.22],['triangle',587,587,.6,.15,.11],['n',7000,9000,.4,.07,.22]],
 passar:[['sine',600,900,.04,.07]]
};
function play(k){const c=ac(),now=performance.now();if(!c||!S[k]||now-(last[k]||0)<60)return;last[k]=now;const vary=.96+Math.random()*.08,vol=(settings.volume/100)*1.2;
 for(const[w,a,b,d,v,dl=0]of S[k]){const t=c.currentTime+dl,g=c.createGain();let s,p;if(w==='n'){s=c.createBufferSource();s.buffer=ruido;const f=c.createBiquadFilter();f.type='bandpass';p=f.frequency;s.connect(f);f.connect(g)}else{s=c.createOscillator();s.type=w;p=s.frequency;s.connect(g)}
  p.setValueAtTime(a*vary,t);p.exponentialRampToValueAtTime(b*vary,t+d);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v*vol+.001,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);g.connect(out);s.start(t);s.stop(t+d+.02)}}
window.SonsExtras={play};
// cliques: o som muda conforme o botão
let alvo=null;
document.addEventListener('click',e=>{alvo=e.target;setTimeout(()=>alvo=null)},true);
const clickAntigo=AudioFX.click;
AudioFX.click=()=>{const b=alvo?.closest?.('button,[onclick]');if(!b)return clickAntigo();const t=(b.textContent+' '+b.id+' '+b.className+' '+(b.getAttribute('onclick')||'')).toLowerCase();
 play(/fechar|close|✕|×/.test(t)?'fechar':/voltar|cancel|back|menu/.test(t)?'voltar':/tab|aba|filter/.test(t)?'aba':/toggle|fullscreen|theme/.test(t)?'alternar':'ok')};
document.addEventListener('input',e=>{if(e.target.type==='range')play('slider')});
document.addEventListener('change',e=>{if(e.target.matches('select,input[type=checkbox]'))play('alternar')});
// ações do jogo
const liga=(nome,som)=>{const f=window[nome];if(typeof f==='function')window[nome]=function(){const r=f.apply(this,arguments);play(som);return r}};
Object.entries({showScreen:'tela',enterMapNode:'mapa',selectChapter:'capitulo',startCombatNode:'combate',endPlayerTurn:'turno',openBlackMarket:'abrir',openSmugglerEvent:'abrir',openDepotEvent:'abrir',openInterrogationEvent:'abrir',openInfirmaryEvent:'abrir',openAntechamberEvent:'abrir',openPileModal:'abrir',openDeckModal:'abrir',openInventoryModal:'abrir',openRulesModal:'abrir',openUpgradeModal:'abrir',openRemoveCardModal:'abrir',closeModal:'fechar',addPickedRewardCard:'premio',chooseRewardUpgrade:'melhoria',chooseRewardCredits:'moeda',confirmStarterDeck:'premio',evolutionChooseRunUpgrade:'melhoria',evolutionSelectTree:'aba'}).forEach(([n,s])=>liga(n,s));
// combate: compara o estado antes e depois
let antes=null,comb=null;
const foto=()=>{const c=state.combat;return c&&{hp:state.hp,bl:c.block||0,en:c.energy,mao:c.hand?.length||0,ini:(c.enemies||[]).map(e=>[e.hp,e.block||0])}};
function ver(){const n=foto();if(!n){antes=null;return}if(antes&&comb===state.combat){const a=antes;
 if(n.hp<a.hp)play('dor');if(n.bl>a.bl)play('bloqueio');else if(n.bl<a.bl&&!n.bl)play('quebra');if(n.en>a.en){play('energia');if(n.mao>a.mao)setTimeout(()=>play('seuturno'),150)}else if(n.mao<a.mao)play('carta');
 n.ini.forEach(([hp,bl],i)=>{const o=a.ini[i];if(!o)return;if(hp<=0&&o[0]>0)play('morte');else if(hp<o[0])play('golpe');else if(bl<o[1])play('quebra')})}antes=n;comb=state.combat}
const render=window.renderCombat;window.renderCombat=function(){const r=render.apply(this,arguments);ver();return r};
document.addEventListener('click',e=>{const el=e.target.closest?.('.card');if(el&&/disabled|unplayable|locked/.test(el.className))play('semenergia')},true);
// conquistas
const completa=k=>EVOLUTION_TREES[k].nodes.every(n=>(metaState.evolutionUnlocked?.[k]||[]).includes(n.id));
const novas=[
 {id:'arvore_butcher',name:'Butcher Completo',desc:'Conclua toda a árvore de habilidades do Butcher (todos os ramos).',icon:'🌳',check:()=>Object.keys(EVOLUTION_TREES).every(completa)},
 {id:'ramo_mestre',name:'Mestre de um Caminho',desc:'Desbloqueie todas as habilidades de um ramo (Sangue, Aura ou Raiva).',icon:'🎯',check:()=>['sangue','aura','raiva'].some(completa)},
 {id:'veterano',name:'Veterano do Açougue',desc:'Jogue 10 runs.',icon:'🎖️',check:m=>m.runsPlayed>=10},
 {id:'carniceiro',name:'Carniceiro Incansável',desc:'Vença 5 runs.',icon:'🔪',check:m=>m.wins>=5}];
ACHIEVEMENTS.push(...novas);
// troféus estilo console: cada um aparece só uma vez
const ICO={
first_victory:'M4 20 15 9l3-6 3 3-6 3M4 16l4 4',
blood_preset:'M12 3C9 9 6 12 6 15a6 6 0 0012 0c0-3-3-6-6-12zM9 15a3 3 0 003 3',
aura_preset:'M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z',
rage_preset:'M12 22c-4 0-7-3-7-7 0-5 5-6 5-13 4 3 3 6 4 8 1 0 2-1 2-3 2 2 3 5 3 8 0 4-3 7-7 7z',
balanced_preset:'M12 3v18M5 7h14M5 7l-3 7h6zM19 7l-3 7h6zM8 21h8',
flawless_boss:'M12 2l8 3v6c0 6-4 9-8 11-4-2-8-5-8-11V5zM8 12l3 3 5-6',
collector:'M8 6h10v15H8zM8 8L4 9l3 11M13 10l3 4-3 4-3-4z',
relentless:'M13 2L4 14h7l-1 8 10-13h-7z',
arquivo_central:'M4 4h13l3 3v13H4zM8 4v5h7V4M8 20v-6h8v6',
nexus_origin:'M12 12a2 2 0 112 2c-3 0-5-2-4-5 2-4 9-3 9 3 0 5-5 9-10 7-6-2-7-10-2-13',
sem_ferimentos:'M12 21S3 15 3 8.5A4.5 4.5 0 0112 6a4.500 4.500 0 019 2.500C21 15 12 21 12 21z',
anomalia:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 100-6',
trilogia:'M3 7l5 5 4-8 4 8 5-5-2 12H5zM5 22h14',
ate_me_dao_burro:'M8 10L5 2l5 6h4l5-6-3 8v7a4 4 0 01-8 0zM10 13h.1M14 13h.1M11 18h2',
arvore_butcher:'M12 22v-9M12 13L5 8M12 15l7-7M12 13V5M5 4a2 2 0 100 4 2 2 0 100-4M12 1a2 2 0 100 4 2 2 0 100-4M19 4a2 2 0 100 4 2 2 0 100-4',
ramo_mestre:'M12 3a9 9 0 100 18 9 9 0 100-18M12 8a4 4 0 100 8 4 4 0 100-8M12 12l9-9',
veterano:'M8 2l4 8 4-8M12 10a6 6 0 100 12 6 6 0 100-12M12 13v6',
carniceiro:'M3 5h14v10H8l-1-3H3zM17 7l5 9-2 2-4-6M13 8h.1'};
const COR={bronze:'#d08b5b',prata:'#cfd6e0',ouro:'#f5c542',platina:'#9fd8ff'};
const NIVEL={arvore_butcher:'platina',trilogia:'ouro',collector:'ouro',ramo_mestre:'ouro',sem_ferimentos:'ouro',ate_me_dao_burro:'ouro',nexus_origin:'prata',flawless_boss:'prata',veterano:'prata',carniceiro:'prata',anomalia:'prata',relentless:'prata'};
const css=document.createElement('style');
css.textContent=`.trofeu{position:fixed;top:20px;right:20px;z-index:99999;display:flex;align-items:center;height:72px;width:72px;overflow:hidden;border-radius:36px;background:rgba(28,30,36,.96);color:#fff;font-family:system-ui,sans-serif;box-shadow:0 8px 28px #0009;pointer-events:none;animation:trofeu 5.5s cubic-bezier(.2,.8,.2,1) forwards}
.trofeu i{flex:none;width:52px;height:52px;margin:10px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--c);animation:brilho 1s .5s 2}
.trofeu div{flex:none;width:250px;white-space:nowrap;line-height:1.35}.trofeu small{display:block;color:var(--c);font-size:12px}.trofeu b{font-size:15px}
@keyframes trofeu{0%{opacity:0;transform:translateX(60px) scale(.4);width:72px}8%{opacity:1;transform:none;width:72px}18%,82%{width:340px;opacity:1}92%{width:72px;opacity:1;transform:none}100%{width:72px;opacity:0;transform:translateX(60px) scale(.4)}}
@keyframes brilho{50%{box-shadow:0 0 18px var(--c)}}`;
document.head.appendChild(css);
const CHAVE='baura_trofeus_v1';
const todas=()=>[...(metaState.achievements||[]),...(cheatState.burroAchievement?['ate_me_dao_burro']:[])];
let vistos;try{vistos=JSON.parse(localStorage.getItem(CHAVE))}catch(e){}
if(!Array.isArray(vistos))vistos=todas();
const guardar=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(vistos))}catch(e){}};guardar();
let ocupado=false;
function mostrar(){if(ocupado||document.hidden)return;const id=todas().find(i=>!vistos.includes(i)),a=id&&ACHIEVEMENTS.find(x=>x.id===id);if(!a)return;
 ocupado=true;vistos.push(id);guardar();const n=NIVEL[id]||'bronze',d=document.createElement('section');d.className='trofeu';d.style.setProperty('--c',COR[n]);
 d.innerHTML=`<i><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="${COR[n]}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${ICO[id]||ICO.first_victory}"/></svg></i><div><small>🏆 Troféu de ${n} obtido</small><b>${a.name}</b></div>`;
 document.body.appendChild(d);play('conquista');setTimeout(()=>{d.remove();ocupado=false},5600)}
setInterval(mostrar,700);
function conferir(){const tem=metaState.achievements||(metaState.achievements=[]);const ganhas=novas.filter(a=>!tem.includes(a.id)&&a.check(metaState));if(!ganhas.length)return;tem.push(...ganhas.map(a=>a.id));saveMeta(metaState)}
// resetar dados: apaga progresso, cutscenes, memórias, códigos e troféus
window.confirmResetMeta=()=>{zerando=true;[META_STORAGE_KEY,CHEAT_STORAGE_KEY,'baura_cutscenes_v1',CHAVE,'baura_stats_v1','baura_run_v1_1','baura_run_v1_2','baura_run_v1_3'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});location.reload()};
const comprar=window.evolutionUnlock;window.evolutionUnlock=function(t,id){const n=(metaState.evolutionUnlocked?.[t]||[]).length,r=comprar.apply(this,arguments);play(!r?'semenergia':metaState.evolutionUnlocked[t].length>n?'arvore':'ok');conferir();return r};
['showScreen','triggerGameOver','onCombatVictory'].forEach(n=>{const f=window[n];window[n]=function(){const r=f.apply(this,arguments);setTimeout(conferir,300);return r}});
setTimeout(conferir,1500);
let zerando=false;
// som ao passar o mouse: só no compêndio e na árvore de habilidades
document.addEventListener('mouseover',e=>{const b=e.target.closest?.('button,[onclick]');if(b&&b.closest('#screen-compendium,#screen-evolution')&&!b.closest('.card')&&!b.contains(e.relatedTarget))play('passar')});
// cheat
const cheat=window.applyCheatCode;window.applyCheatCode=function(raw){
 if(String(raw||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toUpperCase().replace(/\s+/g,' ')!=='ATE QUE PONTO')return cheat.apply(this,arguments);
 metaState.achievements=ACHIEVEMENTS.filter(a=>!a.hidden).map(a=>a.id);cheatState.burroAchievement=true;saveCheats();saveMeta(metaState);vistos=[];guardar();
 openCheatModal('TODAS AS CONQUISTAS DESBLOQUEADAS!')};
// cor e desenho por dificuldade também no compêndio
window.getAchVectorIcon=(a,sz=22)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="${COR[NIVEL[a.id]||'bronze']}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${ICO[a.id]||ICO.first_victory}"/></svg>`;
// estatísticas do jogador
const ST='baura_stats_v1';let st={};try{st=JSON.parse(localStorage.getItem(ST))||{}}catch(e){}
const soma=(k,v)=>{st[k]=(st[k]||0)+v};
let run=null,base={},cred=0;
function medir(){if(!state.stats||tutorialState.active){run=null;return}
 if(state.stats!==run){run=state.stats;base={...run};cred=state.credits||0;return}
 for(const k in run){if(run[k]>(base[k]||0))soma(k,run[k]-(base[k]||0));base[k]=run[k]}
 const c=state.credits||0;if(c<cred)soma('gasto',cred-c);cred=c}
const gravar=()=>{if(!zerando)try{localStorage.setItem(ST,JSON.stringify(st))}catch(e){}};
const tempo=()=>{const t=st.tempo||0;return `${Math.floor(t/3600)}h ${String(Math.floor(t/60)%60).padStart(2,'0')}min ${String(t%60).padStart(2,'0')}s`};
setInterval(()=>{if(document.hidden)return;soma('tempo',1);medir();gravar();document.querySelectorAll('.tempo-jogo').forEach(e=>e.textContent=tempo())},1000);
const venceu=window.onCombatVictory;window.onCombatVictory=function(){medir();if(!tutorialState.active){soma('combates',1);soma('chefes',(state.combat?.enemies||[]).filter(e=>e.enemyClass==='Boss').length)}gravar();return venceu.apply(this,arguments)};
const fim=window.triggerGameOver;window.triggerGameOver=function(v){medir();if(!v&&!state.metaAwarded&&!tutorialState.active)soma('derrotas',1);gravar();return fim.apply(this,arguments)};
// aba Status
const aba=document.createElement('button'),ref=document.getElementById('tab-btn-achievements');
aba.id='tab-btn-status';aba.className=ref.className.replace('active','');aba.textContent='Status';aba.onclick=()=>switchCompTab('status');ref.after(aba);
const troca=window.switchCompTab;window.switchCompTab=function(t){aba.classList.toggle('active',t==='status');return troca.apply(this,arguments)};
const desenha=window.renderCompendiumBody;window.renderCompendiumBody=function(){const body=document.getElementById('comp-body');
 if(currentCompTab!=='status'){const r=desenha.apply(this,arguments);
  if(currentCompTab==='achievements')body.querySelectorAll('.achievement-grid>*').forEach((el,i)=>{const a=ACHIEVEMENTS.filter(x=>!x.hidden||isAchievementUnlocked(x))[i];if(a){const n=NIVEL[a.id]||'bronze';el.style.borderColor=COR[n];el.title='Troféu de '+n}});
  return r}
 const n=k=>st[k]||0,num=v=>Number(v).toLocaleString('pt-BR');
 const tem=ACHIEVEMENTS.filter(isAchievementUnlocked),total=ACHIEVEMENTS.filter(x=>!x.hidden||isAchievementUnlocked(x)).length;
 const taxa=metaState.runsPlayed?Math.round(metaState.wins/metaState.runsPlayed*100):0,trof=total?Math.round(tem.length/total*100):0;
 const mortos=n('enemiesKilled'),posto=mortos>=500?'Lenda do Açougue':mortos>=200?'Carniceiro':mortos>=50?'Açougueiro':'Aprendiz';
 const ic=(id,cor,t=26)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="${cor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${ICO[id]}"/></svg>`;
 const anel=(p,cor,rotulo)=>`<div class="anel"><div style="background:conic-gradient(${cor} ${p*3.6}deg,#262b3a 0)"><b>${p}%</b></div><span>${rotulo}</span></div>`;
 const destaque=(id,cor,v,r)=>`<div class="dest" style="--c:${cor}">${ic(id,cor,34)}<b>${num(v)}</b><span>${r}</span></div>`;
 const grupo=(titulo,cor,linhas)=>{const max=Math.max(1,...linhas.map(l=>l[1]));return `<div class="grupo" style="--c:${cor}"><h4>${titulo}</h4>${linhas.map(([r,v])=>`<p><span>${r}</span><b>${num(v)}</b><i><em style="width:${v/max*100}%"></em></i></p>`).join('')}</div>`};
 body.innerHTML=`<style>.stx{display:flex;flex-wrap:wrap;gap:16px;color:#e8eaf2}.stx>aside{flex:1 1 260px;max-width:340px;border:1px solid #dc2626;background:radial-gradient(circle at 50% 35%,#4c1d95aa,#12101c 70%);text-align:center;padding:12px}
.stx aside img{width:100%;max-height:360px;object-fit:contain;filter:drop-shadow(0 0 18px #7c3aed)}.stx h3{margin:6px 0 0;font-size:30px;letter-spacing:6px}.stx .posto{color:#f87171;font-weight:700;text-transform:uppercase}
.stx .relogio{margin-top:12px;padding:10px;background:#0008;border-top:2px solid #dc2626}.stx .relogio b{display:block;font-size:26px}
.stx>main{flex:3 1 480px;display:flex;flex-direction:column;gap:14px}.stx .fila{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.stx .dest,.stx .grupo,.stx .topo{background:#131726;border:1px solid #2c3348;padding:14px}.stx .dest{border-top:3px solid var(--c);display:flex;flex-direction:column;align-items:center;background:linear-gradient(color-mix(in srgb,var(--c) 18%,#131726),#131726)}
.stx .dest b{font-size:36px;line-height:1.3}.stx .topo{display:flex;flex-wrap:wrap;justify-content:space-around;align-items:center;gap:16px}
.stx .anel{text-align:center}.stx .anel div{width:100px;height:100px;border-radius:50%;display:grid;place-items:center;margin:0 auto 6px}.stx .anel b{width:76px;height:76px;border-radius:50%;background:#131726;display:grid;place-items:center;font-size:22px}
.stx .tacas{display:flex;gap:18px;text-align:center}.stx .tacas b{display:block;font-size:22px}.stx h4{margin:0 0 8px;color:var(--c);text-transform:uppercase;letter-spacing:2px}
.stx p{display:grid;grid-template-columns:1fr auto;margin:10px 0}.stx p i{grid-column:1/-1;height:6px;background:#262b3a;margin-top:4px}.stx p em{display:block;height:100%;background:var(--c)}</style>
<div class="stx"><aside><img src="imagens/BAURA.png" alt="Butcher"><h3>BUTCHER</h3><div class="posto">${posto}</div><div class="relogio">Tempo de jogo<b class="tempo-jogo">${tempo()}</b></div></aside>
<main><div class="fila">${destaque('carniceiro','#ef4444',mortos,'Inimigos mortos')}${destaque('trilogia','#f5c542',n('chefes'),'Chefes mortos')}${destaque('first_victory','#38bdf8',metaState.wins,'Vitórias')}${destaque('ate_me_dao_burro','#a78bfa',n('derrotas'),'Derrotas')}</div>
<div class="topo">${anel(taxa,'#22c55e','Taxa de vitória')}${anel(trof,'#f5c542',`Conquistas ${tem.length}/${total}`)}<div class="tacas">${Object.entries(COR).map(([k,c])=>`<div>${ic('veterano',c,40)}<b style="color:${c}">${tem.filter(x=>(NIVEL[x.id]||'bronze')===k).length}</b>${k}</div>`).join('')}</div></div>
<div class="fila" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${grupo('Combate','#ef4444',[['Dano causado',n('totalDamage')],['Dano sofrido',n('playerDamageTaken')],['Cartas jogadas',n('cardsPlayed')],['Vezes que forçou a Aura',n('forcedAuraCount')],['Limit Breaks',n('limitBreaks')]])}${grupo('Jornada','#38bdf8',[['Runs concluídas',metaState.runsPlayed],['Combates vencidos',n('combates')],['Elites mortas',n('elitesKilled')],['Inimigos secretos',n('secretsKilled')]])}${grupo('Gastos','#f5c542',[['Créditos gastos',n('gasto')],['Fragmentos na árvore',metaState.evolutionSpent||0]])}</div></main></div>`};
})();
