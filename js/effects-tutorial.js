// Guia de efeitos: um ícone, um número e uma frase
const EFFECTS_TUTORIAL=[
 ['Sangramento','drop','#ff4d5a','Dano por turno','Ignora bloqueio e cai 1 por turno. Máx. 15.'],
 ['Fraqueza','despair','#a9adb8','−25% de dano','Quem está fraco bate menos.'],
 ['Vulnerável','cracked-shield','#ff8fb1','+50% de dano','O alvo sofre mais em cada golpe.'],
 ['Contaminação','poison-gas','#a3d94a','3 de dano','Fere você no fim do turno.'],
 ['Força','muscle-up','#fb923c','+1 por golpe','Cada ponto aumenta o dano.'],
 ['Bloqueio','checked-shield','#38bdf8','Absorve dano','Some depois do turno inimigo.'],
 ['Barreira','shield-echoes','#c084fc','Reflete tiros','Cai pela metade a cada turno.'],
 ['Tensão','overdrive','#f5b021','50% e 100%','50%: +1 energia e +2 força. 100%: CUTHER MEATER.']
];
function closeEffectsTutorial(){document.getElementById('guia-fx')?.remove()}
function openEffectsTutorial(){
 const c=document.getElementById('tutorial-chooser');if(c){c.classList.remove('active');c.setAttribute('aria-hidden','true')}
 closeEffectsTutorial();const d=document.createElement('div');d.id='guia-fx';
 d.innerHTML=`<div class="gf"><header><h2>Efeitos de combate</h2><button class="btn-top">Fechar</button></header><div class="gf-grid">${EFFECTS_TUTORIAL.map(([n,i,c,v,t])=>`<article style="--c:${c}">${gi(i)}<h3>${n}</h3><b>${v}</b><p>${t}</p></article>`).join('')}</div></div>`;
 document.body.append(d);d.querySelector('button').onclick=closeEffectsTutorial;
}
addEventListener('keydown',e=>{if(e.key==='Escape')closeEffectsTutorial()});
