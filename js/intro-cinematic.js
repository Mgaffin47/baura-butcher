/* Música das cutscenes: começa com a cena e para na hora em que ela acaba.
   Para as próximas: CutsceneMusic.start('C2') e CutsceneMusic.stop() */
const CutsceneMusic=(()=>{
 const FOLDERS=['musicas/cutscenes/','musicas cutscenes/','musicas/cutsenes/','musicas cutsenes/','musicas ctsenes/','musicas/ctsenes/'];
 let audio=null;
 return{
  start(name){this.stop(false);MusicPlayer.hold(true);if(!settings.musicEnabled)return;
   let i=0;const a=audio=new Audio();a.volume=Math.max(0,Math.min(1,settings.musicVolume/100));
   const next=()=>{if(audio!==a||i>=FOLDERS.length){if(audio===a)console.warn('Música da cutscene não encontrada: '+name+'.mp3');return}a.src=encodeURI(FOLDERS[i++]+name+'.mp3');a.play().catch(()=>{})};
   a.addEventListener('error',next);next()},
  stop(resume=true){if(audio){const a=audio;audio=null;a.pause();a.removeAttribute('src');a.load()}if(resume)MusicPlayer.hold(false)}
 };
})();

/* Cenários desenhados em SVG */
function paintScenes(root){
 const S=id=>root.querySelector(`[data-scene="${id}"]`);
 let seed=9;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const svg=body=>`<svg class="art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
 const glow='<filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>';
 // 1) cidade em três planos
 const layer=(base,minH,maxH,w,fill,lit,cls)=>{let o=`<g class="${cls}">`;for(let x=-80;x<1700;){const bw=w*(.6+rnd()*.8),h=minH+rnd()*(maxH-minH),y=base-h;
   o+=`<rect x="${x}" y="${y}" width="${bw}" height="${h+200}" fill="${fill}"/><rect x="${x}" y="${y}" width="${bw}" height="3" fill="#8b3a46" opacity=".6"/>`;
   if(rnd()>.6)o+=`<path d="M${x+bw/2} ${y}v-${30+rnd()*60}" stroke="${fill}" stroke-width="4"/><circle class="blink" cx="${x+bw/2}" cy="${y-60}" r="3" fill="#ff5166"/>`;
   for(let wy=y+18;wy<base-20;wy+=26)for(let wx=x+10;wx<x+bw-14;wx+=20)if(rnd()<lit)o+=`<rect x="${wx}" y="${wy}" width="8" height="13" fill="${rnd()<.75?'#ffc27a':'#ff6b78'}" opacity="${.3+rnd()*.6}"/>`;
   x+=bw+6}return o+'</g>'};
 S('city').innerHTML=svg(`<defs>${glow}<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a18"/><stop offset=".55" stop-color="#3a1830"/><stop offset="1" stop-color="#a5453f"/></linearGradient></defs>
  <rect width="1600" height="900" fill="url(#sky)"/><circle cx="1150" cy="240" r="130" fill="#ffd9c2" opacity=".35" filter="url(#gl)"/><circle cx="1150" cy="240" r="105" fill="#f6d5c4"/><circle cx="1112" cy="214" r="22" fill="#d9b1a6"/><circle cx="1185" cy="272" r="32" fill="#e0bcae"/>
  ${layer(720,140,380,80,'#2b1a33',.12,'far')}${layer(820,110,420,110,'#171022',.18,'mid')}${layer(930,90,330,170,'#07060d',.1,'near')}`);
 // 2) corredor em perspetiva
 let c='';for(let i=0;i<7;i++){const k=Math.pow(.72,i),w=1900*k,h=1150*k,x=800-w/2,y=450-h*.52;
   c+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#3d4254" stroke-width="${26*k}"/><rect x="${x+9*k}" y="${y+9*k}" width="${w-18*k}" height="${h-18*k}" fill="none" stroke="#8b93ab" stroke-width="${3*k}" opacity=".5"/>
   <rect class="lamp" style="animation-delay:-${i*.7}s" x="${800-190*k}" y="${y+14*k}" width="${380*k}" height="${18*k}" rx="${8*k}" fill="#ffe9d2"/>`}
 S('facility').innerHTML=svg(`<defs>${glow}<radialGradient id="hall"><stop offset="0" stop-color="#4a4458"/><stop offset="1" stop-color="#05070d"/></radialGradient></defs><rect width="1600" height="900" fill="url(#hall)"/>
  ${[-800,-450,-150,150,450,800].map(x=>`<path d="M800 420L${800+x*1.7} 900" stroke="#5b6078" stroke-width="3" opacity=".5"/>`).join('')}${c}
  <rect x="716" y="352" width="168" height="176" fill="#10131d" stroke="#aab0c4" stroke-width="4"/><path d="M800 352v176" stroke="#05060a" stroke-width="5"/><rect x="756" y="366" width="88" height="20" fill="#2a0d13"/><text x="800" y="381" text-anchor="middle" font-size="14" font-weight="900" letter-spacing="3" fill="#ff6675">SETOR 09</text>
  <circle class="blink" cx="902" cy="440" r="7" fill="#ff3048"/>`);
 // 3) sala de controlo
 let cells='';for(let y=0;y<3;y++)for(let x=0;x<6;x++){const bad=rnd()<.6;cells+=`<g${bad?' class="blink" style="animation-delay:-'+rnd().toFixed(2)+'s"':''}><rect x="${488+x*106}" y="${292+y*72}" width="92" height="58" rx="5" fill="${bad?'#8d1428':'#14323a'}" stroke="${bad?'#ff5d70':'#4fd1c5'}"/><text x="${534+x*106}" y="${327+y*72}" text-anchor="middle" font-size="15" font-family="monospace" fill="#f5e9ec">${bad?'OFF':'S-0'+(x+y*6)%10}</text></g>`}
 S('breach').innerHTML=svg(`<defs>${glow}<radialGradient id="red"><stop offset="0" stop-color="#5a1726"/><stop offset="1" stop-color="#05040a"/></radialGradient></defs><rect width="1600" height="900" fill="url(#red)"/>
  <g class="siren"><path d="M800 -40L120 900H520Z" fill="#ff2741" opacity=".16"/><path d="M800 -40L1080 900H1480Z" fill="#ff2741" opacity=".16"/></g>
  <g class="console"><rect x="440" y="150" width="720" height="460" rx="14" fill="#0b0b13" stroke="#c0455a" stroke-width="4"/><text x="480" y="205" font-size="22" letter-spacing="6" fill="#ff8a95">BAURA INDUSTRIES // SISTEMA CENTRAL</text><path d="M470 232H1130" stroke="#74303b" stroke-width="2"/>
  <text class="blink" x="800" y="272" text-anchor="middle" font-size="30" font-weight="900" letter-spacing="10" fill="#ff5468">⚠ FALHA DE CONTENÇÃO</text>${cells}<text x="1125" y="585" text-anchor="end" font-size="16" font-family="monospace" fill="#9c7580">ERR_09 // SIGNAL LOST</text></g>
  <path d="M0 900V690L250 650H600L640 700H960L1000 650H1350L1600 690V900Z" fill="#06050a"/><path d="M250 650H600L640 700H960L1000 650H1350" fill="none" stroke="#ff4a60" stroke-width="3" opacity=".5"/>`);
 // 4) presença desconhecida
 S('unknown').innerHTML=svg(`<defs>${glow}<linearGradient id="door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b5e"/><stop offset="1" stop-color="#4a0f1d"/></linearGradient></defs><rect width="1600" height="900" fill="#07050b"/>
  <path d="M0 0L560 170V740L0 900Z" fill="#120d17"/><path d="M1600 0L1040 170V740L1600 900Z" fill="#120d17"/><path d="M560 740L0 900H1600L1040 740Z" fill="#1a0e16"/>
  <rect x="610" y="190" width="380" height="550" fill="url(#door)" filter="url(#gl)" opacity=".8"/><rect x="620" y="200" width="360" height="540" fill="url(#door)"/><path d="M620 740L380 900H1220L980 740Z" fill="#ff4a55" opacity=".18"/>
  <g class="figure"><path d="M742 330q10-62 60-62t58 62l-6 42q62 20 80 74l30 170-42 10-28-118-8 130 26 252h-68l-36-200-10-2-34 202h-68l24-254-8-128-30 120-40-12 30-168q18-54 80-76Z" fill="#050307"/>
  <path d="M672 618l-36 8-30 150 66 12 22-160Z" fill="#0b0810" stroke="#ff8b7a" stroke-width="3"/><path class="blink" d="M770 322l24 7M812 329l24-7" stroke="#ff2440" stroke-width="7" stroke-linecap="round"/></g>
  <ellipse cx="800" cy="892" rx="300" ry="26" fill="#000" opacity=".6"/>`);
 // 5) título com a ilustração do Butcher
 const t=S('title');t.insertAdjacentHTML('afterbegin',svg('<defs><radialGradient id="halo"><stop offset="0" stop-color="#7a2b8f"/><stop offset=".55" stop-color="#2a0f2c"/><stop offset="1" stop-color="#030207"/></radialGradient></defs><rect width="1600" height="900" fill="url(#halo)"/><path class="slash" d="M-100 760L1700 90" stroke="#fff" stroke-width="7" fill="none"/>'));
 if(typeof HERO_SRC!=='undefined')t.insertAdjacentHTML('beforeend',`<img class="intro-hero" alt="" src="${HERO_SRC}">`);
 root.insertAdjacentHTML('beforeend','<canvas class="intro-fx"></canvas><div class="bar top"></div><div class="bar bottom"></div>');
}


/* ===== Leitor de cutscenes ===== */
const Cutscenes=(()=>{
 const KEY='baura_cutscenes_v1';
 const seen=()=>{try{const saved=JSON.parse(localStorage.getItem(KEY))||{};if(typeof cheatState!=='undefined'&&(cheatState.memorias||cheatState.admin))return Object.fromEntries(Object.keys(LIST).map(id=>[id,true]));return saved}catch(e){return{}}};
 const mark=id=>{try{localStorage.setItem(KEY,JSON.stringify({...seen(),[id]:true}))}catch(e){}};
 const first=document.getElementById('opening-cinematic'),template=first.cloneNode(true);first.remove();
 const svg=b=>`<svg class="art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${b}</svg>`;
 const bg=(a,b)=>`<defs><radialGradient id="c1-${a.slice(1)}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs><rect width="1600" height="900" fill="url(#c1-${a.slice(1)})"/>`;
 const shape=(x,y,s,c,extra='')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="-190" r="46"/><path d="M-30-145h60q48 14 56 70l20 150-34 6-24-105-4 120 22 214h-44l-22-175-22 175h-44l22-214-4-120-24 105-34-6 20-150q8-56 56-70Z"/>${extra}</g>`;
 function chapter1(root){
  const names=['COBAIA 017','COBAIA 018','COBAIA 019','COBAIA 020 — ████','COBAIA 021','COBAIA 022','COBAIA 023'];
  const art={
   archive:bg('#173a44','#03070c')+Array.from({length:8},(_,i)=>`<rect x="${40+i*200}" y="90" width="150" height="640" fill="#0a161d" stroke="#1f4b57" stroke-width="3"/>`+[0,1,2,3,4,5].map(j=>`<path d="M${55+i*200} ${160+j*95}h120" stroke="#2b6674" stroke-width="5"/>`).join('')).join('')+
     `<rect x="560" y="170" width="520" height="380" rx="12" fill="#061015" stroke="#6ee7e0" stroke-width="4"/><text x="590" y="220" font-size="24" letter-spacing="6" fill="#6ee7e0">LISTA // SETOR 09</text>`+names.map((n,i)=>`<text class="row" style="animation-delay:${.6+i*.55}s" x="590" y="${275+i*38}" font-size="24" font-family="monospace" fill="${i===3?'#ff6b78':'#bfeeea'}">${n}</text>`).join('')+
     shape(470,720,1.25,'#02050a','<path d="M-40-215q40-55 82 0l14 80-30-18-70 8Z"/>')+'<path d="M0 700H1600V900H0Z" fill="#03070a"/>',
   promise:bg('#2b1c3f','#05040a')+`<g class="phone"><rect x="610" y="100" width="380" height="640" rx="44" fill="#0c0b14" stroke="#b9a7d9" stroke-width="5"/><text x="800" y="175" text-anchor="middle" font-size="34" font-weight="900" fill="#fff">Lia</text><text x="800" y="208" text-anchor="middle" font-size="20" fill="#9d92b5">22:47</text>
     <g class="row" style="animation-delay:.8s"><rect x="645" y="260" width="310" height="112" rx="20" fill="#3a2a56"/><text x="668" y="300" font-size="24" fill="#f3eefc">Se eu não sair antes</text><text x="668" y="338" font-size="24" fill="#f3eefc">da troca de turno…</text></g>
     <g class="row" style="animation-delay:3s"><rect x="645" y="392" width="310" height="112" rx="20" fill="#3a2a56"/><text x="668" y="432" font-size="24" fill="#f3eefc">não venha me buscar</text><text x="668" y="470" font-size="24" fill="#f3eefc">de mãos vazias.</text></g></g>`,
   taken:bg('#6b1622','#08030a')+`<g class="siren"><path d="M800-40L100 900H500Z" fill="#ff2741" opacity=".18"/><path d="M800-40L1100 900H1500Z" fill="#ff2741" opacity=".18"/></g><rect x="660" y="220" width="280" height="520" fill="#ff9a8a" opacity=".55"/>`+
     shape(800,620,1.05,'#180409','<path d="M-40-215q40-55 82 0l14 80-30-18-70 8Z"/>')+`<g class="left">${shape(520,640,1.45,'#040103','<path d="M40-60l190-150" stroke="#040103" stroke-width="22"/>')}</g><g class="right">${shape(1080,640,1.45,'#040103','<path d="M-40-60l-190-150" stroke="#040103" stroke-width="22"/>')}</g>`,
   blade:bg('#3b1456','#040207')+`<path d="M0 640H1600V900H0Z" fill="#160d14"/><path d="M0 640H1600" stroke="#6d3b4d" stroke-width="5"/>
     <g class="aura" fill="none" stroke="#c56bff" stroke-width="7"><path d="M360 560C560 300 1080 340 1250 500S940 760 640 670"/><path d="M430 640C560 430 1010 400 1180 560" opacity=".6"/></g>
     <path d="M520 470H1010Q1050 470 1050 510V640H520Z" fill="#c9ced8" stroke="#f5f7fb" stroke-width="5"/><path d="M540 610H1045" stroke="#8b92a3" stroke-width="10"/><circle cx="995" cy="520" r="20" fill="#20131c"/><rect x="340" y="490" width="185" height="62" rx="24" fill="#5a3324" stroke="#2a150d" stroke-width="6"/>
     <path class="shine" d="M560 640L760 470" stroke="#fff" stroke-width="30" opacity=".7"/>`
  };
  const scenes=Object.entries(art).map(([id,b])=>`<div class="intro-scene c1-${id}" data-scene="${id}">${svg(b)}</div>`).join('');
  root.innerHTML=`${scenes}<div class="intro-scene intro-title-scene" data-scene="title"><div class="intro-title-mark"><div class="vol">CAPÍTULO 1</div><h1>A LISTA DE <span>VINGANÇA</span></h1><div class="tag">Um corte para cada nome na lista.</div></div></div>
   <div class="intro-caption"><span class="eyebrow"></span><div class="line"></div><div class="line"></div></div><div class="intro-grain"></div><div class="intro-progress"></div>`;
  const t=root.querySelector('.intro-title-scene');
  t.insertAdjacentHTML('afterbegin',svg('<rect width="1600" height="900" fill="#0b0308"/><path class="slash" d="M-100 760L1700 90" stroke="#fff" stroke-width="7" fill="none"/>'));
  t.insertAdjacentHTML('beforeend',`<img class="intro-hero" alt="" src="${HERO_SRC}">`);
  root.insertAdjacentHTML('beforeend','<canvas class="intro-fx"></canvas><div class="bar top"></div><div class="bar bottom"></div>');
 }
 function finnScene(root){
  const tower=Array.from({length:14},(_,i)=>`<rect x="${i*120-20}" y="${560+(i*67)%170}" width="104" height="400" fill="#0b0912"/>`+[0,1,2,3].map(j=>`<rect x="${i*120+(j%2)*40}" y="${600+(i*67)%170+j*48}" width="10" height="16" fill="#ffc27a" opacity=".45"/>`).join('')).join('');
  const roof='<path d="M0 700H1600V900H0Z" fill="#100b12"/><path d="M0 700H1600" stroke="#7b3b4a" stroke-width="6"/>';
  const blade='<path d="M-46-30l-190 130" stroke="#030205" stroke-width="26"/><path d="M-228 90l-92 28 34 76 96-52Z" fill="#c9ced8" stroke="#fff" stroke-width="4"/>';
  const art={
   roof:bg('#9a4466','#0a0816')+'<circle cx="330" cy="200" r="90" fill="#f2d3c6"/>'+tower+roof+
     `<g fill="#030205"><g class="stand">${shape(1080,540,1.3,'#030205',blade)}</g><path d="M560 560q50-30 92 6l26 90-40 8 60 52-20 26-108-58-34 56-92 4-6-30 72-14 6-80Z"/><circle cx="600" cy="515" r="40"/></g>`,
   confession:bg('#5c1420','#07030a')+'<path d="M360 900Q420 560 640 520L700 440Q680 220 800 200T900 440L960 520Q1180 560 1240 900Z" fill="#0c0509"/><path class="blink" d="M745 330l36 10M820 340l36-10" stroke="#ffd2cc" stroke-width="8" stroke-linecap="round"/><path d="M766 405q34-22 68 0" stroke="#7b2b33" stroke-width="7" fill="none"/>'+
     '<g class="shadow"><path d="M1600 40L1120 360l70 120 80-50 330-190Z" fill="#020103" opacity=".85"/></g>',
   convoy:bg('#173346','#03060b')+'<path d="M0 320H1600" stroke="#24546a" stroke-width="4"/>'+tower.replace(/#0b0912/g,'#0a141c')+
     '<path class="route" d="M180 300H700L820 640H1180V800" fill="none" stroke="#6ee7e0" stroke-width="9" stroke-dasharray="26 18"/><circle cx="180" cy="300" r="20" fill="#ff5468"/><rect x="1060" y="790" width="240" height="70" rx="10" fill="#0d2b33" stroke="#6ee7e0" stroke-width="4"/><text x="1180" y="836" text-anchor="middle" font-size="32" font-weight="900" letter-spacing="4" fill="#bff6f2">SETOR 9</text>'+
     '<g class="truck"><path d="M0 250h120l34 32v34H0Z" fill="#e8eef5"/><circle cx="34" cy="318" r="16" fill="#111"/><circle cx="118" cy="318" r="16" fill="#111"/></g>',
   list:bg('#2a1630','#050308')+'<g transform="rotate(-3 800 420)"><rect x="520" y="70" width="560" height="700" fill="#e9e0cf"/><text x="800" y="150" text-anchor="middle" font-size="42" font-weight="900" letter-spacing="8" fill="#2a1d1d">A LISTA</text>'+
     ['VANCE','KADE','TLL-JITT','FINN'].map((n,i)=>`<text x="590" y="${250+i*75}" font-size="40" font-family="monospace" fill="#2a1d1d">${n}</text><path class="strike" style="animation-delay:${.4+i*.45}s" d="M575 ${237+i*75}h${n.length*25+30}" stroke="#c4162e" stroke-width="10"/>`).join('')+
     '<g class="row" style="animation-delay:3.2s"><rect x="590" y="530" width="420" height="52" fill="#17101a"/><text x="800" y="640" text-anchor="middle" font-size="34" font-weight="900" fill="#c4162e">QUEM DEU A ORDEM?</text></g></g>'
  };
  root.innerHTML=Object.entries(art).map(([id,b])=>`<div class="intro-scene f-${id}" data-scene="${id}">${svg(b)}</div>`).join('')+`<div class="intro-scene intro-title-scene" data-scene="title"><div class="intro-title-mark"><div class="vol">A SEGUIR — CAPÍTULO 2</div><h1>ARQUIVO <span>CENTRAL</span></h1><div class="tag">A lista ainda não acabou.</div></div></div>
   <div class="intro-caption"><span class="eyebrow"></span><div class="line"></div><div class="line"></div></div><div class="intro-grain"></div><div class="intro-progress"></div>`;
  const t=root.querySelector('.intro-title-scene');
  t.insertAdjacentHTML('afterbegin',svg('<rect width="1600" height="900" fill="#05080f"/><path class="slash" d="M-100 760L1700 90" stroke="#fff" stroke-width="7" fill="none"/>'));
  t.insertAdjacentHTML('beforeend',`<img class="intro-hero" alt="" src="${HERO_SRC}">`);
  root.insertAdjacentHTML('beforeend','<canvas class="intro-fx"></canvas><div class="bar top"></div><div class="bar bottom"></div>');
 }
 const LIST={
  opening:{name:'Abertura — Volume 1',music:'C1',length:38000,build:r=>{r.innerHTML=template.innerHTML;r.querySelector('.intro-start').remove();paintScenes(r)},
   steps:[[0,'city','REGISTO // SETOR 09','Nem sempre o perigo vem de fora.'],[3900,null,'ARQUIVO DE CONTENÇÃO','Durante muito tempo, tudo parecia estar sob controlo.'],[8000,'facility','INSTALAÇÃO // SUBNÍVEL','Até que algo começou a mudar.'],[11900,null,'SISTEMA DE COMUNICAÇÃO','As transmissões começaram a falhar.'],[16000,'breach','ALERTA DE SEGURANÇA','Múltiplos sectores sem resposta.'],[19500,null,'PROTOCOLO DE EMERGÊNCIA','Sinal perdido. Acesso remoto indisponível.'],[23000,'unknown','ÚLTIMO REGISTO RECEBIDO','As instalações ficaram em silêncio.'],[27000,null,'FIM DA TRANSMISSÃO','E agora, ninguém sabe o que está lá dentro.'],[31000,'title']]},
  cap1:{name:'Capítulo 1 — A Lista de Vingança',music:'C2',length:35000,build:chapter1,
   steps:[[0,'archive','ARQUIVO MÉDICO // TURNO DA NOITE','Lia encontrou uma lista que não devia existir.'],[4000,null,'','Cada linha era uma pessoa usada como cobaia.'],[8000,'promise','ÚLTIMA MENSAGEM','Ela ia copiar tudo antes de o turno mudar.'],[15000,'taken','PORTÃO SUL // ALARME','Ela não fugiu. Voltou para apagar o próprio rasto.'],[19000,null,'','Foi aí que os homens de Finn a cercaram.'],[23000,'blade','TROCA DE TURNO','O turno mudou. Lia não saiu.'],[26500,null,'','O Butcher não vai de mãos vazias.'],[29500,'title']]},
  finn:{name:'Capítulo 1 — A Queda de Finn',music:'C3',length:36000,build:finnScene,
   steps:[[0,'roof','COBERTURA // DEPOIS DA LUTA','Finn era o último nome da superfície.'],[4500,null,'','Pensava que a torre o protegia.'],[9000,'confession','CONFISSÃO','“Ela está viva... levaram-na para o Arquivo Central.”'],[13500,null,'','“Eu só cumpria ordens. Há nomes acima do meu.”'],[18000,'convoy','REGISTO DE TRANSFERÊNCIA','Lia saiu daqui viva. Destino: Setor 9.'],[23000,'list','A LISTA','Quatro nomes riscados.'],[26500,null,'','Falta quem deu a ordem.'],[30000,'title']]}
 };

 /* ===== Cenas dos capítulos (textos tirados da história do jogo) ===== */
 const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const floor=c=>`<path d="M0 690H1600V900H0Z" fill="#06050a"/><path d="M0 690H1600" stroke="${c}" stroke-width="5"/>`+R(13,i=>`<path d="M800 690L${-700+i*250} 900" stroke="${c}" stroke-width="2" opacity=".35"/>`);
 const BACK={
  block:bg('#4a2a1c','#07040a')+R(9,i=>`<rect x="${i*190-20}" y="60" width="120" height="640" fill="#141017" stroke="#5d4037" stroke-width="4"/>`+R(5,j=>`<circle cx="${i*190+40}" cy="${120+j*130}" r="9" fill="#8d6e63"/>`))+'<path class="blink" d="M0 70H1600" stroke="#ff8a3d" stroke-width="14"/>'+floor('#8d5a3b'),
  shaft:bg('#123a48','#02060a')+R(8,i=>{const k=Math.pow(.74,i),w=1700*k,h=1000*k;return `<rect class="ring" x="${800-w/2}" y="${450-h/2}" width="${w}" height="${h}" fill="none" stroke="#2f7f8f" stroke-width="${22*k}" opacity="${.9-i*.07}"/>`})+'<rect x="740" y="405" width="120" height="90" fill="#8ff5ee" opacity=".55"/>',
  files:bg('#2a1d52','#04030a')+R(10,i=>`<rect x="${i*170-30}" y="40" width="140" height="660" fill="#100c1f" stroke="#57468f" stroke-width="3"/>`+R(9,j=>`<rect x="${i*170-15}" y="${70+j*68}" width="110" height="44" fill="#1d1638"/><rect class="${(i+j)%7?'':'blink'}" x="${i*170+70}" y="${86+j*68}" width="16" height="8" fill="#b58cff"/>`))+floor('#7e57c2'),
  office:bg('#54202a','#08040a')+R(7,i=>`<rect x="${60+i*220}" y="60" width="180" height="460" fill="#1a1430" stroke="#6d3b4d" stroke-width="6"/>`+R(6,j=>`<rect x="${90+i*220+(j%3)*40}" y="${250+((i+j)*53)%240}" width="12" height="18" fill="#ffc27a" opacity=".6"/>`))+floor('#8b3a46')+'<path d="M180 620H760L800 720H140Z" fill="#1b1016" stroke="#c0455a" stroke-width="4"/>',
  lab:bg('#1c4a3a','#020806')+R(6,i=>`<g><rect x="${70+i*260}" y="120" width="160" height="540" rx="76" fill="#0d2b22" stroke="#6ee7b7" stroke-width="5"/><rect class="liquid" x="${80+i*260}" y="260" width="140" height="390" rx="66" fill="#8b5cf6" opacity=".35"/><circle class="bubble" style="animation-delay:-${i*.6}s" cx="${150+i*260}" cy="580" r="12" fill="#d8b4fe"/></g>`)+floor('#34d399'),
  core:bg('#5a2a8a','#050209')+'<g class="core" fill="none" stroke="#d8b4fe"><circle cx="800" cy="380" r="260" stroke-width="10" stroke-dasharray="90 40"/><circle cx="800" cy="380" r="190" stroke-width="6" stroke-dasharray="30 20"/></g><circle class="heart" cx="800" cy="380" r="100" fill="#f3e8ff"/>'+floor('#a855f7'),
  broken:bg('#3a1430','#040207')+'<g fill="none" stroke="#7c5b95" stroke-width="10" opacity=".7"><path d="M540 380A260 260 0 0 1 720 130"/><path d="M900 135A260 260 0 0 1 1055 420"/><path d="M990 560A260 260 0 0 1 690 625"/></g>'+R(16,i=>`<path d="M${120+i*91} ${520+(i*67)%180}l${30+i%4*12} -${20+i%3*14} 18 40z" fill="#3b2a4d"/>`)+floor('#6b3f7d'),
  radio:bg('#14353f','#02060a')+'<rect x="420" y="150" width="760" height="440" rx="30" fill="#081218" stroke="#6ee7e0" stroke-width="6"/><g stroke="#8ff5ee" stroke-width="9" stroke-linecap="round">'+R(33,i=>`<path class="wave" style="animation-delay:-${(i*.13)%1}s" d="M${480+i*20} ${330-(30+(i*53)%110)/2}v${30+(i*53)%110}"/>`)+'</g><text x="800" y="540" text-anchor="middle" font-size="30" letter-spacing="8" font-family="monospace" fill="#6ee7e0">SINAL // SETOR ZERO</text>'
 };
 const CUTSCENE_CHARACTER_IMAGES={
  prototype:'imagens/cutscenes/personagens/NEXUS.png',
  vorne:'imagens/cutscenes/personagens/DIRETOR.png'
 };
 const scenes=(list,title)=>root=>{
  root.innerHTML=list.map(([id,back,foe,extra])=>{
   const characterImage=foe&&CUTSCENE_CHARACTER_IMAGES[foe];
   const characterMarkup=foe?`<div class="cin-foe ${extra||''}">${characterImage
    ?`<img class="cin-cutscene-character" alt="${foe==='prototype'?'O Protótipo':'Diretor Vorne'}" src="${characterImage}">`
    :getEnemySVG(foe)}</div>`:'';
   return `<div class="intro-scene x-scene" data-scene="${id}">${svg(BACK[back])}${characterMarkup}${extra==='duel'?`<img class="cin-mirror" alt="" src="${HERO_SRC}">`:''}${extra==='hero'?`<img class="cin-walk" alt="" src="${HERO_SRC}">`:''}</div>`;
  }).join('')+
  `<div class="intro-scene intro-title-scene" data-scene="title"><div class="intro-title-mark"><div class="vol">${title[0]}</div><h1>${title[1]} <span>${title[2]}</span></h1><div class="tag">${title[3]||''}</div></div></div>
   <div class="intro-caption"><span class="eyebrow"></span><div class="line"></div><div class="line"></div></div><div class="intro-grain"></div><div class="intro-progress"></div>`;
  const t=root.querySelector('.intro-title-scene');
  t.insertAdjacentHTML('afterbegin',svg('<rect width="1600" height="900" fill="#08040c"/><path class="slash" d="M-100 760L1700 90" stroke="#fff" stroke-width="7" fill="none"/>'));
  if(title[4]){
   const portraits={giant:['TLL.png','TLL2.png'],guardian09:['GUARD09.png','GUARD09-2.png'],mimic:['MIMIC.png','MIMI2.png']};
   const options=portraits[title[4]]||[];
   if(options.length){const chosen=options[Math.floor(Math.random()*options.length)];t.insertAdjacentHTML('beforeend',`<div class="cin-foe card"><img class="cin-elite-portrait" alt="${title[1]} ${title[2]}" src="imagens/cutscenes/elites/${chosen}"></div>`)}
  }else t.insertAdjacentHTML('beforeend',`<img class="intro-hero" alt="" src="${HERO_SRC}">`);
  root.insertAdjacentHTML('beforeend','<canvas class="intro-fx"></canvas><div class="bar top"></div><div class="bar bottom"></div>');
 };
 const cut=(name,music,length,list,title,steps)=>({name,music,length,build:scenes(list,title),steps});
 Object.assign(LIST,{
  tll:cut('TLL-JITT, o Carcereiro','CT1',11000,[['a','block'],['b','block','giant','rise']],['BLOCO BLINDADO','TLL-','JITT','O Carcereiro','giant'],
   [[0,'a','PASSARELA','Ela tentou travar a porta antes de ser arrastada.'],[3600,'b','BLOCO BLINDADO','O Carcereiro está à espera.'],[7600,'title']]),
  cap2:cut('Capítulo 2 — Arquivo Central','C4',24000,[['a','shaft'],['b','shaft','','hero'],['c','files']],['CAPÍTULO 2','ARQUIVO CENTRAL —','SETOR 9','Desça ao subsolo corporativo.'],
   [[0,'a','CONFISSÃO DE FINN','Lia foi levada para o Arquivo Central, no Setor 9.'],[6500,'b','SUBSOLO CORPORATIVO','O caminho agora é para baixo.'],[13000,'c','ARQUIVO CENTRAL','Aqui estão guardados os arquivos do Projeto Véu Violeta.'],[19500,'title']]),
  guardiao:cut('Guardião-09, a Contenção','CT2',11000,[['a','files'],['b','files','guardian09','rise']],['NÚCLEO DE CONTENÇÃO','GUARDIÃO','09','A Contenção','guardian09'],
   [[0,'a','NÚCLEO DE CONTENÇÃO','Os arquivos têm um protetor.'],[3600,'b','UNIDADE ATIVADA','Ninguém passa pela contenção.'],[7600,'title']]),
  vorne:cut('A Queda do Diretor Vorne','C5',30000,[['a','office','vorne','fall'],['b','office','vorne','close'],['c','core']],['A SEGUIR — CAPÍTULO 3','PROJETO NEXUS —','A ORIGEM','Ela ainda não está aqui.'],
   [[0,'a','GABINETE DE VORNE','Vorne tombou atrás da mesa blindada.'],[7000,'b','DIRETOR VORNE','“Você acha que ela é uma vítima comum?”'],[14000,'c','DIRETOR VORNE','“O sangue dela estabiliza o núcleo...”'],[19500,null,'DIRETOR VORNE','“...nós já a levamos para a Origem!”'],[25000,'title']]),
  cap3:cut('Capítulo 3 — A Origem','C6',22000,[['a','lab'],['b','lab','','hero'],['c','radio']],['CAPÍTULO 3','PROJETO NEXUS —','A ORIGEM','O laboratório original da Aura.'],
   [[0,'a','PROJETO NEXUS','O laboratório original da Aura.'],[6000,'b','ELEVADOR SUBTERRÂNEO','O sangue dela estabiliza o núcleo. Levaram-na para a Origem.'],[12000,'c','OBJETIVO','Interceptar a transmissão que revela onde Lia está.'],[17500,'title']]),
  mimic:cut('MIMIC — Reflexo da Lâmina','CT3',11000,[['a','lab'],['b','lab','mimic','rise']],['CÂMARA DE ADAPTAÇÃO','REFLEXO DA','LÂMINA','MIMIC','mimic'],
   [[0,'a','CÂMARA DE ADAPTAÇÃO','Algo aqui aprende a cada golpe.'],[3600,'b','MIMIC','Ele imita a sua lâmina.'],[7600,'title']]),
  prototipo:cut('Final — A Transmissão','C7',34000,[['a','core','prototype','fall'],['b','broken'],['c','radio'],['d','radio']],['FIM DO CAPÍTULO 3','SETOR','ZERO','Lia continua viva.'],
   [[0,'a','NÚCLEO NEXUS','O Protótipo foi destruído.'],[6500,'b','','Com o núcleo destruído, o rádio capta um sinal.'],[13000,'c','VOZ DE LIA','“Se estiver me ouvindo... não pare agora.”'],[21000,'d','VOZ DE LIA','“Me levaram para o Setor Zero!”'],[28500,'title']])
 });
 let playing=false;
 function play(id){
  if(playing)return Promise.resolve();playing=true;const cut=LIST[id];
  return new Promise(done=>{
   const root=document.createElement('div');root.id='opening-cinematic';root.className='cut-'+id;document.body.appendChild(root);cut.build(root);
   let timers=[],raf=0,over=false;const later=(f,ms)=>timers.push(setTimeout(f,ms));
   const skip=document.createElement('button');skip.className='intro-skip';skip.type='button';skip.textContent='Pular ⏭';root.appendChild(skip);
   const finish=()=>{if(over)return;over=true;timers.forEach(clearTimeout);cancelAnimationFrame(raf);CutsceneMusic.stop();mark(id);root.classList.add('is-hidden');setTimeout(()=>{root.remove();playing=false;done()},900)};
   skip.onclick=finish;
   void root.offsetWidth;root.classList.add('started');CutsceneMusic.start(cut.music);
   const cap=root.querySelector('.intro-caption'),lines=cap.querySelectorAll('.line'),bar=root.querySelector('.intro-progress');
   cut.steps.forEach(([at,scene,kicker,text])=>later(()=>{
    if(scene){root.querySelectorAll('.intro-scene').forEach(s=>s.classList.toggle('active',s.dataset.scene===scene));if(scene==='title')root.querySelector('.intro-title-mark').classList.add('show')}
    bar.style.width=Math.min(100,(at+4000)/cut.length*100)+'%';cap.classList.remove('show');
    if(text)later(()=>{cap.querySelector('.eyebrow').textContent=kicker;lines[0].textContent=text;lines[1].textContent='';cap.classList.add('show')},450)},at));
   later(finish,cut.length);
   const c=root.querySelector('.intro-fx'),g=c.getContext('2d'),P=[...Array(150)].map(()=>({x:Math.random(),y:Math.random(),v:.3+Math.random(),r:.5+Math.random()*2}));let last=performance.now();
   const loop=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;const W=c.width=c.clientWidth,H=c.height=c.clientHeight,s=root.querySelector('.intro-scene.active')?.dataset.scene,rain=s==='city',up=['title','breach','taken','blade'].includes(s);
    for(const p of P){
     if(rain){p.y+=dt*p.v*1.4;p.x-=dt*p.v*.18;g.strokeStyle=`rgba(190,200,235,${.12+p.v*.14})`;g.beginPath();g.moveTo(p.x*W,p.y*H);g.lineTo(p.x*W+3,p.y*H-12-p.v*14);g.stroke()}
     else{p.y+=dt*(up?-.09:.025)*p.v;g.fillStyle=up?`rgba(255,${80+p.r*50|0},120,${.2+p.v*.3})`:`rgba(230,220,210,${.08+p.v*.14})`;g.beginPath();g.arc(p.x*W,p.y*H,p.r,0,7);g.fill()}
     if(p.y>1.05)p.y=-.05;if(p.y<-.05)p.y=1.05;if(p.x<0)p.x=1}
    raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
  });
 }
 /* Abertura: só na primeira vez. O toque em INICIAR libera o som no navegador. */
 if(!seen().opening){
  const gate=document.createElement('div');gate.id='opening-cinematic';gate.innerHTML='<button class="intro-start" type="button">INICIAR</button>';document.body.appendChild(gate);
  gate.querySelector('button').onclick=()=>{play('opening');gate.remove()};
 }
 /* Capítulo 1: toca ao começar uma partida nova (não ao CONTINUAR) */
 const open=selectChapter;selectChapter=function(ch){
  const args=arguments,saved=localStorage.getItem('baura_run_v1_1');
  if(Number(ch)===1&&!saved&&!seen().cap1)return void play('cap1').then(()=>open.apply(this,args));
  const id='cap'+Number(ch);
  if(Number(ch)>1&&LIST[id]&&!seen()[id]&&getEffectiveMaxChapter()>=Number(ch)&&!localStorage.getItem('baura_run_v1_'+Number(ch)))return void play(id).then(()=>open.apply(this,args));
  return open.apply(this,args)};
 /* Cena curta antes do primeiro combate contra cada elite */
 const ELITE={giant:['tll',1],guardian09:['guardiao',2],mimic:['mimic',3]};
 const fight=startCombatNode;startCombatNode=function(nodeId){
  const args=arguments,squad=state.runEncounters[nodeId]||[],ch=Number(state.currentChapter);
  const k=Object.keys(ELITE).find(k=>squad.includes(k)&&ELITE[k][1]===ch&&!seen()[ELITE[k][0]]);
  if(k&&!tutorialState.active)return void play(ELITE[k][0]).then(()=>fight.apply(this,args));
  return fight.apply(this,args)};
  /* Depois de derrotar o Finn (só na primeira vez) */
 const over=triggerGameOver;triggerGameOver=function(vic){const r=over.apply(this,arguments);
  const id={1:'finn',2:'vorne',3:'prototipo'}[Number(state.currentChapter)];if(vic&&id&&!seen()[id])play(id);return r};
 return{play,list:LIST,seen};
})();

/* Tela cheia: os navegadores só deixam depois do primeiro toque ou clique */
(()=>{const full=()=>{const d=document.documentElement,f=d.requestFullscreen||d.webkitRequestFullscreen;
  if(f&&!document.fullscreenElement){try{const p=f.call(d);if(p&&p.catch)p.catch(()=>{})}catch(e){}}};
 addEventListener('click',full,{once:true,capture:true})})();
