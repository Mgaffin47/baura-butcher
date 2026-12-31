async function tutorialVoltar(sid,T,ok){
 clearTutVisuals();setTutorialCalloutCenter(9,T,'Voltar ação','Jogou sem querer uma carta que <strong>não causa dano</strong>? Toque em <strong>Voltar ação</strong> na barra de cima. São <strong>3 usos por run</strong>, antes de encerrar o turno.');
 const d=document.createElement('div');d.id='demo-voltar';d.innerHTML='<i class="dc">Carta de defesa</i><b>↶ Voltar ação</b><small>Mão → mesa → mão</small>';document.body.append(d);
 const b=document.getElementById('btn-desfazer');b.hidden=false;b.classList.add('chama');pointArrowFromCallout(b,'#38bdf8');
 await tutWait(6500,sid);d.remove();b.classList.remove('chama');
}
(()=>{
const sair=exitTutorial;exitTutorial=function(){document.getElementById('demo-voltar')?.remove();return sair.apply(this,arguments)};
// objetivo secundário: aviso grande com som
let visto=null,estado='';
function aviso(t,texto,cls){document.getElementById('aviso-obj')?.remove();const d=document.createElement('div');d.id='aviso-obj';d.className=cls;d.innerHTML=`<small>${t}</small><strong>★ ${texto}</strong>`;document.body.append(d);setTimeout(()=>d.remove(),3200)}
const obj=updateObjectiveStatus;updateObjectiveStatus=function(cb){obj.apply(this,arguments);
 if(!cb?.combatMod||tutorialState.active)return;const c=document.getElementById('combat-objective-bar').className,e=c.includes('failed')?'failed':c.includes('done')?'done':'';
 if(visto!==cb){visto=cb;estado=e;aviso('Objetivo secundário',cb.combatMod.text,'novo');AudioFX.supremeSpawn()}
 else if(e&&e!==estado){estado=e;aviso(e==='done'?'Objetivo cumprido':'Objetivo falhado',cb.combatMod.text,e);e==='done'?AudioFX.heal():AudioFX.debuff()}};
document.querySelector('[onclick="openEvolutionScreen()"]')?.classList.add('evo-destaque');
})();
