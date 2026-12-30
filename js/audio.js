const SETTINGS_STORAGE_KEY='baura_butcher_settings_v1';

const defaultSettings={
  theme:'noir',
  menuLayout:'cover',heroArt:'vector',
  soundEnabled:true,volume:80,musicEnabled:true,musicVolume:60,musicCategory:'normais',
  bloodLevel:'normal',censuraOn:false,tutorialSpeed:'slow',screenShake:true,particles:'high',combatSpeed:'normal',tooltips:true
};

function loadSettings(){
  try{
    const raw=localStorage.getItem(SETTINGS_STORAGE_KEY);
    if(raw)return{...defaultSettings,...JSON.parse(raw)};
  }catch(e){}
  return{...defaultSettings};
}
function saveSettings(){
  try{localStorage.setItem(SETTINGS_STORAGE_KEY,JSON.stringify(settings))}catch(e){}
}

const settings=loadSettings();
let settingsReturnScreen='screen-menu';

const MUSIC_FOLDERS={melancolicas:'musicas/melancolicas/',aura:'musicas/aura/',normais:'musicas/normais/'};
const MUSIC_LIBRARY={melancolicas:['P1.mp3','P2.mp3','P3.mp3'],aura:['A1.mp3','A2.mp3','A3.mp3','A4.mp3','A5.mp3'],normais:['N1.mp3','N2.mp3','N3.mp3']};

const MusicPlayer=(()=>{
  const audio=new Audio();audio.preload='auto';
  // enquanto uma cutscene roda, a música do jogo fica parada
  let held=false;const realPlay=audio.play.bind(audio);audio.play=()=>held?Promise.resolve():realPlay();
  let currentCategory=settings.musicCategory,currentTrack=null,startedByUser=false,errorCountInRow=0;
  const customTracks={melancolicas:[],aura:[],normais:[]};
  function getTracksForCategory(cat){if(customTracks[cat]&&customTracks[cat].length>0)return customTracks[cat];const base=MUSIC_FOLDERS[cat]||'';return(MUSIC_LIBRARY[cat]||[]).map(file=>({name:file,url:base+encodeURIComponent(file)}))}
  function pickRandomTrack(cat){const list=getTracksForCategory(cat);if(!list.length)return null;if(list.length===1)return list[0];const pool=currentTrack?list.filter(t=>t.url!==currentTrack.url):list;return pool[Math.floor(Math.random()*pool.length)]}
  function applyVolume(){audio.volume=settings.musicEnabled?Math.max(0,Math.min(1,settings.musicVolume/100)):0}
  function updateStatusUI(msgOverride=null){
    const lbl=document.getElementById('cfg-music-now');if(!lbl)return;if(msgOverride){lbl.textContent=msgOverride;return}
    const list=getTracksForCategory(settings.musicCategory);
    if(!settings.musicEnabled)lbl.textContent='Música desativada';else if(!list.length)lbl.textContent=`Nenhuma faixa em ${MUSIC_FOLDERS[settings.musicCategory]}`;else if(currentTrack)lbl.textContent=`Tocando: ${currentTrack.name}`;else lbl.textContent='Aguardando interação para iniciar...';
  }
  function playTrack(track){if(!track){audio.pause();currentTrack=null;updateStatusUI();return}currentTrack=track;audio.src=track.url;applyVolume();if(settings.musicEnabled&&startedByUser){const p=audio.play();if(p&&p.catch)p.catch(()=>{})}updateStatusUI()}
  function playRandomFromCurrent(){if(!settings.musicEnabled){audio.pause();updateStatusUI();return}const list=getTracksForCategory(settings.musicCategory);if(!list.length){audio.pause();currentTrack=null;updateStatusUI();return}playTrack(pickRandomTrack(settings.musicCategory))}
  audio.addEventListener('ended',()=>{errorCountInRow=0;playRandomFromCurrent()});
  audio.addEventListener('error',()=>{const list=getTracksForCategory(settings.musicCategory),failedName=currentTrack?currentTrack.name:'arquivo';errorCountInRow++;if(errorCountInRow<list.length)playRandomFromCurrent();else updateStatusUI(`Erro ao carregar "${failedName}" em ${MUSIC_FOLDERS[settings.musicCategory]}`)});
  function unlock(){if(!startedByUser){startedByUser=true;if(settings.musicEnabled){if(!currentTrack||currentCategory!==settings.musicCategory){currentCategory=settings.musicCategory;playRandomFromCurrent()}else if(audio.paused){applyVolume();const p=audio.play();if(p&&p.catch)p.catch(()=>{})}}}}
  window.addEventListener('pointerdown',unlock,{passive:true});window.addEventListener('keydown',unlock,{passive:true});
  return{
    setCategory(cat){settings.musicCategory=cat;currentCategory=cat;errorCountInRow=0;if(startedByUser&&settings.musicEnabled)playRandomFromCurrent();else{currentTrack=pickRandomTrack(cat);updateStatusUI()}},
    setEnabled(val){settings.musicEnabled=val;applyVolume();if(!val){audio.pause();updateStatusUI()}else if(startedByUser){if(!currentTrack)playRandomFromCurrent();else{const p=audio.play();if(p&&p.catch)p.catch(()=>{});updateStatusUI()}}else updateStatusUI()},
    setVolume(val){settings.musicVolume=val;applyVolume()},nextTrack(){errorCountInRow=0;startedByUser=true;playRandomFromCurrent()},
    loadFilesForCategory(cat,fileList){const files=Array.from(fileList).filter(f=>/\.(mp3|ogg|wav|m4a|flac|aac|webm)$/i.test(f.name)||f.type.startsWith('audio/'));if(!files.length)return 0;customTracks[cat].forEach(t=>{if(t.isBlob)URL.revokeObjectURL(t.url)});customTracks[cat]=files.map(f=>({name:f.name,url:URL.createObjectURL(f),isBlob:true}));if(cat===settings.musicCategory){errorCountInRow=0;startedByUser=true;playRandomFromCurrent()}return files.length},
    hold(v){held=v;if(v)audio.pause();else if(startedByUser&&settings.musicEnabled){if(!currentTrack)playRandomFromCurrent();else{applyVolume();const p=audio.play();if(p&&p.catch)p.catch(()=>{})}}},
    refreshUI:updateStatusUI
  };
})();
function handleLocalMusicFolder(input){if(!input.files||!input.files.length)return;const count=MusicPlayer.loadFilesForCategory(settings.musicCategory,input.files);if(count===0)alert('Nenhum arquivo de áudio (.mp3, .ogg, .wav, .m4a) encontrado nessa pasta.');input.value=''}

const AudioFX=(()=>{
  let ctx=null,mg=null,comp=null,en=settings.soundEnabled,mv=(settings.volume/100)*1.8,lh=0;
  function ensure(){if(!en)return null;if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(AC){ctx=new AC();mg=ctx.createGain();comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.knee.value=20;comp.ratio.value=6;mg.gain.value=mv;mg.connect(comp);comp.connect(ctx.destination)}}if(ctx&&ctx.state==='suspended')ctx.resume();return ctx}
  window.addEventListener('pointerdown',()=>ensure(),{once:true});
  function nb(d){const c=ensure(),s=Math.floor(c.sampleRate*d),b=c.createBuffer(1,s,c.sampleRate),dt=b.getChannelData(0);for(let i=0;i<s;i++)dt[i]=Math.random()*2-1;return b}
  function canH(){const n=performance.now();if(n-lh<60)return false;lh=n;return true}
  function tone(type,f1,f2,dur,vol,delay=0){const c=ensure();if(!c)return;const t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);if(f2!==f1)o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(mg);o.start(t);o.stop(t+dur+.01)}
  function chord(type,freqs,dur,vol,step){freqs.forEach((f,i)=>tone(type,f,f,dur,vol,i*step))}
  return{
    setEnabled(v){en=v},isEnabled(){return en},setMasterVolume(v){mv=Math.max(0,Math.min(2,v*1.8));if(mg&&ctx)mg.gain.setValueAtTime(mv,ctx.currentTime)},
    hoverCard(){if(!canH())return;const c=ensure();if(!c||c.state!=='running')return;const t=c.currentTime,s=c.createBufferSource();s.buffer=nb(.11);const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=1.4;f.frequency.setValueAtTime(650,t);f.frequency.exponentialRampToValueAtTime(2200,t+.09);const g=c.createGain();g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.14,t+.025);g.gain.exponentialRampToValueAtTime(.001,t+.11);s.connect(f);f.connect(g);g.connect(mg);s.start()},
    hoverBtn(){if(!canH())return;const c=ensure();if(!c||c.state!=='running')return;tone('sine',420,700,.055,.1)},
    click(){tone('triangle',540,210,.06,.22)},cardSelect(){tone('triangle',340,880,.09,.22)},
    draw(){const c=ensure();if(!c)return;const s=c.createBufferSource();s.buffer=nb(.09);const f=c.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(1600,c.currentTime);f.frequency.exponentialRampToValueAtTime(3600,c.currentTime+.08);const g=c.createGain();g.gain.setValueAtTime(.25,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.09);s.connect(f);f.connect(g);g.connect(mg);s.start()},
    slash(){tone('sawtooth',1250,140,.16,.32);const c=ensure();if(!c)return;const n=c.createBufferSource();n.buffer=nb(.14);const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=1400;const g=c.createGain();g.gain.setValueAtTime(.34,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.14);n.connect(f);f.connect(g);g.connect(mg);n.start()},
    heavyHit(){tone('sine',150,34,.28,.55)},
    gunshot(){const c=ensure();if(!c)return;const n=c.createBufferSource();n.buffer=nb(.18);const f=c.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(1900,c.currentTime);f.frequency.exponentialRampToValueAtTime(280,c.currentTime+.18);const g=c.createGain();g.gain.setValueAtTime(.46,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.18);n.connect(f);f.connect(g);g.connect(mg);n.start()},
    aura(){[220,330,440,659].forEach((fr,i)=>tone(i%2===0?'sine':'triangle',fr,fr*1.12,.42,.15))},
    reflect(){tone('sine',880,1200,.16,.24,0);tone('sine',1320,1750,.16,.24,.04)},heal(){chord('sine',[440,554,659,880],.24,.18,.055)},
    bleed(){const c=ensure();if(!c)return;const n=c.createBufferSource();n.buffer=nb(.12);const f=c.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(900,c.currentTime);f.frequency.exponentialRampToValueAtTime(320,c.currentTime+.12);const g=c.createGain();g.gain.setValueAtTime(.28,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.12);n.connect(f);f.connect(g);g.connect(mg);n.start()},
    debuff(){tone('sawtooth',240,95,.22,.2)},shield(){tone('triangle',420,760,.18,.26)},limitBreak(){[110,165,220,311].forEach(f=>tone('sawtooth',f*.7,f*1.5,.5,.2))},
    supremeSpawn(){chord('triangle',[523,659,784,1046,1318],.36,.2,.06)},alarm(){tone('square',720,480,.15,.16,0);tone('square',720,480,.15,.16,.18)},
    victory(){chord('triangle',[261,329,392,523],.44,.22,.09)},defeat(){chord('sawtooth',[220,196,164,130],.4,.18,.14)},execute(){this.slash();setTimeout(()=>this.heavyHit(),70)}
  };
})();
document.addEventListener('mouseover',e=>{const btn=e.target.closest('#screen-menu button');if(btn&&(!e.relatedTarget||!btn.contains(e.relatedTarget)))AudioFX.hoverBtn()});