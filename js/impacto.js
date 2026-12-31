// Atmosfera, faíscas, cortes de transição, reflexo nas cartas e golpes
(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const lvl=()=>calm.matches?'none':(settings.anim||'all');
const cv=document.body.appendChild(Object.assign(document.createElement('canvas'),{id:'juice'})),c=cv.getContext('2d');
const wipe=document.body.appendChild(Object.assign(document.createElement('div'),{id:'wipe'}));
const size=()=>{cv.width=innerWidth;cv.height=innerHeight};size();addEventListener('resize',size);
const R=Math.random;
const amb=Array.from({length:55},(_,i)=>({x:R()*innerWidth,y:R()*innerHeight,s:1+R()*3,v:.2+R()*.7,p:R()*7,k:i%3}));
let sparks=[];
(function loop(t){requestAnimationFrame(loop);c.clearRect(0,0,cv.width,cv.height);if(lvl()==='none')return;
  if(lvl()==='all')for(const a of amb){a.y-=a.v;a.x+=Math.sin(t/900+a.p)*.3;if(a.y<-9){a.y=cv.height+9;a.x=R()*cv.width}
    c.globalAlpha=.25+.3*Math.abs(Math.sin(t/600+a.p));c.fillStyle=['#ff384c','#c77dff','#9aa0ab'][a.k];c.fillRect(a.x,a.y,a.s,a.s*(a.k?1:2.5))}
  c.globalAlpha=1;c.lineWidth=2.5;
  sparks=sparks.filter(s=>(s.l-=.045)>0);
  for(const s of sparks){s.x+=s.vx;s.y+=s.vy;s.vy+=.35;c.strokeStyle=s.l>.6?'#fff':'#ff384c';c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x-s.vx*2*s.l,s.y-s.vy*2*s.l);c.stroke()}
})(0);
addEventListener('pointerdown',e=>{if(lvl()!=='none'&&e.target.closest('button,.card'))for(let i=0;i<14;i++){const g=R()*6.28,v=3+R()*7;sparks.push({x:e.clientX,y:e.clientY,vx:Math.cos(g)*v,vy:Math.sin(g)*v,l:1})}});
addEventListener('pointermove',e=>{const k=e.target.closest?.('.card');if(!k||lvl()==='none')return;
  if(!k.querySelector('.glare'))k.appendChild(Object.assign(document.createElement('span'),{className:'glare'}));
  const r=k.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  k.style.setProperty('--mx',x*100+'%');k.style.setProperty('--my',y*100+'%');k.style.setProperty('--rz',(x-.5)*7+'deg')});
const show=showScreen;
showScreen=function(id){const was=document.querySelector('.screen.active')?.id;show.apply(this,arguments);
  if(was!==id&&lvl()==='all')wipe.animate([{translate:'0 0'},{translate:'100% 0'}],{duration:420,easing:'ease-in'})};
// golpe nos inimigos: onomatopeia de mangá e tremor
const hp=new Map();const render=renderCombat;
renderCombat=function(){render.apply(this,arguments);const cb=state.combat;if(!cb)return;
  for(const e of cb.enemies){const old=hp.get(e);hp.set(e,e.hp);if(old===undefined||e.hp>=old||lvl()==='none')continue;
    const el=document.querySelector(`.enemy-card[data-enemy-uid="${e.uid}"]`);if(!el)continue;
    const r=el.getBoundingClientRect(),big=old-e.hp>=12||e.hp<=0,w=document.body.appendChild(document.createElement('b'));
    w.className='onoma';w.textContent=e.hp<=0?'CHACINA':big?'KRAAK':['SHK','THUD','SLASH'][R()*3|0];
    w.style.left=r.left+R()*r.width*.4+'px';w.style.top=r.top+R()*50+'px';
    w.animate([{scale:2.4,rotate:'-14deg',opacity:0},{scale:1,rotate:'-8deg',opacity:1,offset:.18},{scale:1.05,rotate:'-8deg',opacity:1,offset:.75},{translate:'0 -30px',rotate:'-8deg',opacity:0}],{duration:700}).onfinish=()=>w.remove();
    if(big&&lvl()==='all')document.getElementById('screen-combat').animate([0,-12,10,-7,4,0].map(x=>({translate:`${x}px ${-x/2}px`})),{duration:300})}};
// menu navegável por setas
addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(!d||!document.querySelector('#screen-menu.active'))return;
  const b=[...document.querySelectorAll('#screen-menu .blade-btn')],i=b.indexOf(document.activeElement);e.preventDefault();b[i<0?0:(i+d+b.length)%b.length].focus()});
})();
