// Ataques exclusivos, sangue e opção de quantidade de animações
(()=>{
const lvl=()=>settings.anim||'all';
const apply=()=>{document.body.dataset.anim=lvl();document.body.dataset.blood=settings.bloodLevel};
const box=el=>{const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}};
function bit(x,y,w,h,css,frames,ms,delay=0){const d=document.createElement('i');d.className='fx';
  d.style.cssText=`left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px;${css}`;document.body.appendChild(d);
  d.animate(frames,{duration:ms,delay,fill:'both',easing:'ease-out'}).onfinish=()=>d.remove()}
const K={ // a=origem, b=alvo, c=cor
 shot(a,b,c,n){const dx=b.x-a.x,dy=b.y-a.y,g=Math.atan2(dy,dx);for(let i=0;i<n;i++)bit(a.x,a.y+(i%3-1)*14,46,5,`background:${c};box-shadow:0 0 12px ${c};rotate:${g}rad`,[{translate:'0 0'},{translate:`${dx}px ${dy}px`}],230,i*75)},
 beam(a,b,c){const dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy);bit((a.x+b.x)/2,(a.y+b.y)/2,L,16,`background:linear-gradient(transparent,${c},#fff,${c},transparent);rotate:${Math.atan2(dy,dx)}rad`,[{scale:'1 0'},{scale:'1 1.8',offset:.3},{scale:'1 0'}],520)},
 slash(a,b,c,n){for(let i=0;i<n;i++)bit(b.x,b.y+(i-(n-1)/2)*26,230,7,`background:linear-gradient(90deg,transparent,${c},#fff,transparent);rotate:${i%2?38:-38}deg`,[{scale:'0 1',opacity:1},{scale:'1.2 1.6',offset:.45},{scale:'1.4 0',opacity:0}],330,i*100)},
 ring(a,b,c,n){for(let i=0;i<n;i++)bit(b.x,b.y,70,70,`border:6px solid ${c};border-radius:50%;box-shadow:0 0 22px ${c}`,[{scale:.2,opacity:1},{scale:3.4,opacity:0}],520,i*130)},
 bite(a,b,c){for(const s of[-1,1])bit(b.x,b.y+s*75,130,44,`background:${c};clip-path:polygon(0 0,100% 0,88% 100%,70% 25%,50% 100%,30% 25%,12% 100%);scale:1 ${-s}`,[{translate:'0 0',opacity:1},{translate:`0 ${-s*62}px`,offset:.55},{translate:`0 ${-s*62}px`,opacity:0}],440)},
 rise(a,b,c,n){for(let i=0;i<n*3;i++){const x=b.x+Math.random()*150-75;bit(x,b.y+40,11,11,`background:${c};border-radius:50%;box-shadow:0 0 14px ${c}`,[{translate:'0 0',opacity:1},{translate:`0 ${-90-Math.random()*90}px`,opacity:0}],700,i*35)}},
 drop(a,b,c){bit(b.x,b.y-90,120,150,`background:linear-gradient(transparent,${c});clip-path:polygon(30% 0,70% 0,100% 70%,50% 100%,0 70%)`,[{translate:'0 -260px'},{translate:'0 40px',offset:.6},{translate:'0 40px',opacity:0}],480);K.ring(a,b,c,2)}
};
const run=(spec,a,b)=>spec&&lvl()==='all'&&K[spec[0]](a,b,spec[1],spec[2]||1);
const EN={shooter:['shot','#fbbf24',3],brute:['drop','#94a3b8'],archivist_drone:['beam','#38bdf8'],assassin:['slash','#a855f7',3],zealot:['slash','#ff384c',4],lacerator:['slash','#f43f5e',3],nexus_husk:['rise','#c084fc',4],shielder:['ring','#38bdf8',2],medic:['rise','#34d399',4],saboteur:['ring','#a3e635',3],sniper:['beam','#ff384c'],pyro:['rise','#fb923c',7],shock_trooper:['beam','#fde047'],executioner:['drop','#dc2626'],giant:['drop','#a16207'],cyborg_hound:['bite','#e2e8f0'],guardian09:['ring','#22d3ee',4],mimic:['bite','#c084fc'],reaper_zero:['slash','#e879f9',5],crimson_twin:['slash','#dc2626',2],finn:['shot','#f97316',6],vorne:['beam','#f59e0b'],prototype:['rise','#a855f7',9]};
const CARD={pulso_gravitacional:['ring','#818cf8',4],muralha_cosmica:['ring','#38bdf8',4],arremesso_cutelo:['shot','#e2e8f0',1],corte_orbital:['slash','#c084fc',4],chuva_laminas:['slash','#cbd5e1',7],onda_de_choque:['ring','#fbbf24',4],implosao_cosmica:['ring','#a855f7',5],drenar_sangue:['bite','#991b1b'],singularidade:['ring','#f0abfc',7],julgamento_estelar:['beam','#fde047'],colapso_estelar:['drop','#fb923c'],cuther_meater:['slash','#ff1f3d',8],execucao_fria:['drop','#93c5fd'],trinchar_carne:['slash','#b30015',5],corte_cutelo:['slash','#fff'],investida_brutal:['shot','#ff6a76',4],golpe_dilacerante:['slash','#dc2626',3],corte_cirurgico:['slash','#e2e8f0'],pressao_abismo:['drop','#7c3aed'],campo_estatico:['ring','#60a5fa',3],atadura_apertada:['rise','#f1f5f9',3],sede_sangue:['bite','#dc2626'],impeto_sombrio:['rise','#ff384c',5],estilhaco_cosmico:['shot','#c084fc',6],aparar_sombrio:['ring','#e2e8f0',2]};
const enemyEl=u=>document.querySelector(`.enemy-card[data-enemy-uid="${u}"]`),hero=()=>document.getElementById('player-portrait');
const act=window.animEnemyAct;
window.animEnemyAct=(u,type)=>{if(lvl()==='none')return;act(u,type);const e=state.combat.enemies.find(e=>e.uid===u),el=enemyEl(u);if(!e||!el||type==='flee')return;
  const self=['defend','support'].includes(type);run(EN[e.kind],box(el),box(self?el:hero()))};
const exec=executeCard;
executeCard=function(card,uid){
  if(canPlayCard(card).ok){const t=CARD_DB[card.id],el=t.dmg?enemyEl(uid)||document.getElementById('enemies-zone'):hero();
    run(CARD[card.id]||({aura:['ring','#c77dff',3],rage:['rise','#ff9a3d',6],supreme:['slash','#ffe28a',6],vital:['rise','#34d399',4]})[t.type],box(hero()),box(el))}
  return exec.apply(this,arguments)};
function gore(el){
  const L=settings.bloodLevel,n={reduced:8,normal:40,intense:90}[L]||40,p=el.querySelector('.enemy-portrait'),r=(p||el).getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  for(let i=0;i<n;i++){const g=Math.random()*6.28,d=40+Math.random()*(L==='intense'?300:180),s=5+Math.random()*16,dx=Math.cos(g)*d,dy=Math.sin(g)*d*.7;
    bit(x,y,s,s*1.3,`background:${i%3?'#b30015':'#6d000d'};border-radius:50% 50% 45% 45%`,[{translate:'0 0'},{translate:`${dx}px ${dy-50}px`,offset:.4},{translate:`${dx*1.15}px ${dy+150}px`,opacity:0}],650+Math.random()*500)}
  if(L==='reduced'||!p)return;
  // corpo partido em dois pelo corte
  ['polygon(0 0,100% 0,100% 30%,0 72%)','polygon(0 72%,100% 30%,100% 100%,0 100%)'].forEach((clip,i)=>{const h=p.cloneNode(true),s=i?1:-1;
    Object.assign(h.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',margin:0,clipPath:clip,zIndex:9990,pointerEvents:'none',background:'none',border:0});
    document.body.appendChild(h);h.animate([{translate:'0 0',opacity:1},{translate:`${s*8}px ${s*6}px`,offset:.25,opacity:1},{translate:`${s*70}px ${i?90:-30}px`,rotate:`${s*18}deg`,opacity:0}],{duration:1100,fill:'both'}).onfinish=()=>h.remove()});
  bit(x,y,r.width*1.5,8,'background:#fff;box-shadow:0 0 18px #ff1f3d;rotate:-28deg',[{scale:'0 1'},{scale:'1 1',offset:.3},{scale:'1 0',opacity:0}],350);
  for(let i=0;i<(L==='intense'?14:5);i++){const s=30+Math.random()*90;bit(Math.random()*innerWidth,Math.random()*innerHeight*.7,s,s,'background:radial-gradient(circle,#8a0010 45%,#8a001000 72%);border-radius:45% 55% 60% 40%',[{scale:.2,opacity:.85},{scale:1,opacity:.8,offset:.15},{translate:'0 40px',scale:'.9 1.5',opacity:0}],1500,i*25)}
}
const dead=new Set();let fight;
const render=renderCombat;
renderCombat=function(){render.apply(this,arguments);apply();const cb=state.combat;if(!cb)return;if(cb!==fight){fight=cb;dead.clear()}
  cb.enemies.forEach(e=>{if(e.hp<=0&&!e.fled&&!dead.has(e.uid)){dead.add(e.uid);const el=enemyEl(e.uid);if(el)gore(el)}})};
// opções nas configurações
const g=document.querySelector('#screen-settings .settings-group'),d=document.createElement('div');d.className='settings-group';
d.innerHTML='<h3>Animações</h3><div class="segmented-btns"><button class="seg-btn" data-a="all">Todas</button><button class="seg-btn" data-a="some">Algumas</button><button class="seg-btn" data-a="none">Sem animações</button></div>';g.before(d);
const mark=()=>{d.querySelectorAll('button').forEach(b=>b.classList.toggle('active-purple',b.dataset.a===lvl()));apply()};
d.onclick=e=>{const a=e.target.dataset.a;if(a){settings.anim=a;saveSettings();mark()}};mark();
})();
