// =============================================
// EVOLUÇÃO DO BUTCHER — FASE 1
// Especialização única por invasão + progressão híbrida.
// =============================================
const EVOLUTION_TREES={
  sangue:{name:'SANGUE',title:'Predador Hemorrágico',color:'#ef4444',desc:'Agressão, hemorragia e execução.',nodes:[
    {id:'sangue_instinto',name:'Instinto Predador',cost:8,desc:'+1 dano contra inimigos que tenham Sangramento.',effect:'Dano +1 contra alvos com Sangramento.'},
    {id:'sangue_hemorragia',name:'Hemorragia Profunda',cost:16,requires:'sangue_instinto',desc:'Os efeitos de Sangramento aplicados pelo Butcher recebem +1 acúmulo.',effect:'+1 acúmulo de Sangramento aplicado.'},
    {id:'sangue_carnificina',name:'Carnificina',cost:28,requires:'sangue_hemorragia',desc:'Ao iniciar um combate, recebe +1 Força no primeiro turno.',effect:'+1 Força no primeiro turno.'},
    {id:'sangue_colheita',name:'Colheita Carmesim',cost:42,requires:'sangue_carnificina',desc:'A primeira eliminação de cada combate recupera 3 HP.',effect:'Primeiro abate recupera 3 HP.'},
    {id:'sangue_execucao',name:'Execução Brutal',cost:60,requires:'sangue_colheita',desc:'+2 dano contra inimigos abaixo de 30% de vida.',effect:'+2 dano contra inimigos quase derrotados.'}
  ]},
  aura:{name:'AURA',title:'Soberano Cósmico',color:'#8b5cf6',desc:'Defesa, reflexão e domínio energético.',nodes:[
    {id:'aura_nucleo',name:'Núcleo Estelar',cost:8,desc:'Inicia cada combate com +2 Barreira.',effect:'+2 Barreira ao iniciar combate.'},
    {id:'aura_reflexo',name:'Reflexão Cósmica',cost:16,requires:'aura_nucleo',desc:'Aumenta em 1 o poder de reflexão da Barreira.',effect:'+1 poder de reflexão.'},
    {id:'aura_reserva',name:'Reserva Astral',cost:28,requires:'aura_reflexo',desc:'A primeira carta de Aura de cada combate custa 1 Energia a menos (mínimo 0).',effect:'Primeira carta de Aura custa -1 Energia.'},
    {id:'aura_barreira',name:'Barreira Absoluta',cost:42,requires:'aura_reserva',desc:'Quando inicia um combate, recebe +3 Barreira adicional.',effect:'+3 Barreira adicional.'},
    {id:'aura_singularidade',name:'Singularidade',cost:60,requires:'aura_barreira',desc:'A primeira vez que a Barreira absorve dano em cada combate, ganha +1 Força.',effect:'Primeira absorção de dano concede +1 Força.'}
  ]},
  raiva:{name:'RAIVA',title:'Fúria Descontrolada',color:'#f59e0b',desc:'Risco, tensão e poder explosivo.',nodes:[
    {id:'raiva_instinto',name:'Instinto Violento',cost:8,desc:'Inicia cada combate com +5 Tensão.',effect:'+5 Tensão ao iniciar combate.'},
    {id:'raiva_adrenalina',name:'Adrenalina',cost:16,requires:'raiva_instinto',desc:'A primeira vez que atingir 50% de Tensão em cada combate, recebe +1 Força.',effect:'+1 Força ao atingir 50% de Tensão.'},
    {id:'raiva_fervor',name:'Fervor Crescente',cost:28,requires:'raiva_adrenalina',desc:'Com Tensão igual ou superior a 50%, causa +1 dano.',effect:'+1 dano com Tensão ≥50%.'},
    {id:'raiva_limite',name:'Limite Quebrado',cost:42,requires:'raiva_fervor',desc:'Inicia combates com +1 Energia no primeiro turno.',effect:'+1 Energia no primeiro turno.'},
    {id:'raiva_absoluta',name:'Fúria Absoluta',cost:60,requires:'raiva_limite',desc:'Com Tensão igual ou superior a 75%, causa +2 dano adicional.',effect:'+2 dano com Tensão ≥75%.'}
  ]}
};
const EVOLUTION_RUN_UPGRADES={
  sangue:[
    {id:'run_blood_edge',name:'Fio Carmesim',desc:'+2 dano contra inimigos com Sangramento.'},
    {id:'run_blood_vein',name:'Veias Abertas',desc:'Aplica +1 Sangramento adicional.'},
    {id:'run_blood_harvest',name:'Colheita Voraz',desc:'O primeiro inimigo eliminado em cada combate recupera 5 HP.'}
  ],
  aura:[
    {id:'run_aura_shell',name:'Casca Astral',desc:'+5 Barreira ao iniciar cada combate.'},
    {id:'run_aura_mirror',name:'Espelho Cósmico',desc:'+2 poder de reflexão.'},
    {id:'run_aura_flow',name:'Fluxo Estável',desc:'A primeira carta de Aura de cada combate custa 1 Energia a menos.'}
  ],
  raiva:[
    {id:'run_rage_heat',name:'Calor de Batalha',desc:'+12 Tensão ao iniciar cada combate.'},
    {id:'run_rage_power',name:'Força Brutal',desc:'+2 Força quando a Tensão chega a 50%.'},
    {id:'run_rage_overload',name:'Sobrecarga',desc:'+2 dano com Tensão ≥75%.'}
  ]
};
function evolutionEnsureMeta(){
  if(!metaState.evolutionUnlocked||typeof metaState.evolutionUnlocked!=='object')metaState.evolutionUnlocked={};
  if(!Number.isFinite(Number(metaState.evolutionSpent)))metaState.evolutionSpent=0;
  Object.keys(EVOLUTION_TREES).forEach(k=>{if(!Array.isArray(metaState.evolutionUnlocked[k]))metaState.evolutionUnlocked[k]=[]});
  if(!EVOLUTION_TREES[metaState.preferredSpecialization])metaState.preferredSpecialization='sangue';
}
function evolutionHas(id){evolutionEnsureMeta();return Object.values(metaState.evolutionUnlocked).some(a=>a.includes(id))}
function evolutionNode(tree,id){return EVOLUTION_TREES[tree]?.nodes.find(n=>n.id===id)||null}
function evolutionUnlock(tree,id){
  evolutionEnsureMeta();const node=evolutionNode(tree,id);if(!node)return false;
  if(metaState.evolutionUnlocked[tree].includes(id))return true;
  if(![].concat(node.requires||[]).every(r=>metaState.evolutionUnlocked[tree].includes(r)))return false;
  if((Number(metaState.metaPoints||0)-Number(metaState.evolutionSpent||0))<node.cost)return false;
  metaState.evolutionSpent=Number(metaState.evolutionSpent||0)+node.cost;metaState.evolutionUnlocked[tree].push(id);saveMeta(metaState);renderEvolutionScreen();return true;
}
function evolutionSelectTree(tree){
  if(!EVOLUTION_TREES[tree])return;
  evolutionEnsureMeta();metaState.preferredSpecialization=tree;saveMeta(metaState);renderEvolutionScreen();
  const note=document.getElementById('evolution-selection-note');if(note)note.textContent=`${EVOLUTION_TREES[tree].name} selecionado para a próxima invasão.`;
}
function openEvolutionScreen(){AudioFX.click();evolutionEnsureMeta();renderEvolutionScreen();showScreen('screen-evolution')}
function renderEvolutionScreen(){
  const host=document.getElementById('evolution-content');if(!host)return;evolutionEnsureMeta();
  const selected=metaState.preferredSpecialization;
  const tabs=Object.entries(EVOLUTION_TREES).map(([key,t])=>`<button class="evo-tab ${selected===key?'active':''}" style="--evo-color:${t.color}" onclick="evolutionSelectTree('${key}')"><strong>${t.name}</strong><small>${t.title}</small></button>`).join('');
  const tree=EVOLUTION_TREES[selected],unlocked=metaState.evolutionUnlocked[selected]||[],available=Math.max(0,Number(metaState.metaPoints||0)-Number(metaState.evolutionSpent||0));
  const nodes=tree.nodes.map((n,i)=>{const own=unlocked.includes(n.id),req=!n.requires||unlocked.includes(n.requires),can=req&&available>=n.cost;return `<article class="evo-node ${own?'unlocked':''} ${!own&&!req?'locked':''}" style="--evo-color:${tree.color}"><div class="evo-node-top"><span class="evo-index">${String(i+1).padStart(2,'0')}</span><span class="evo-cost">${own?'DESBLOQUEADA':`${n.cost} FRAG.`}</span></div><h3>${n.name}</h3><p>${n.desc}</p><div class="evo-effect">${n.effect}</div><button ${own||!can?'disabled':''} onclick="evolutionUnlock('${selected}','${n.id}')">${own?'ADQUIRIDA':(!req?'REQUISITO ANTERIOR':(!can?'FRAGMENTOS INSUFICIENTES':'DESBLOQUEAR'))}</button></article>`}).join('');
  host.innerHTML=`<div class="evo-head"><div><div class="evo-kicker">BAURA INDUSTRIES // PROGRAMA DE ADAPTAÇÃO</div><h1>EVOLUÇÃO DO <span>BUTCHER</span></h1><p>Escolhe uma única especialização para cada invasão. Os desbloqueios permanentes nunca são perdidos.</p></div><div class="evo-fragments"><small>FRAGMENTOS DISPONÍVEIS</small><strong>${metaState.metaPoints||0}</strong></div></div><div class="evo-tabs">${tabs}</div><div class="evo-tree-heading"><div><span style="color:${tree.color}">${tree.name} // ESPECIALIZAÇÃO</span><h2>${tree.title}</h2><p>${tree.desc}</p></div><div class="evo-progress">${unlocked.length}/${tree.nodes.length}<small>DESBLOQUEIOS</small></div></div><div class="evo-tree-grid">${nodes}</div><div class="evo-footer"><span id="evolution-selection-note">${tree.name} é a especialização selecionada para a próxima invasão.</span><button class="btn-top" onclick="showScreen('screen-menu')">VOLTAR AO MENU</button></div>`;
}
function evolutionRunHas(id){return !!(state.evolutionRun&&Array.isArray(state.evolutionRun.upgrades)&&state.evolutionRun.upgrades.includes(id))}
function evolutionPermanent(tree,id){evolutionEnsureMeta();return (metaState.evolutionUnlocked[tree]||[]).includes(id)&&state.evolutionRun?.specialization===tree}
function evolutionRunBonus(id){return evolutionRunHas(id)}
function evolutionResetRun(){evolutionEnsureMeta();state.evolutionRun={specialization:metaState.preferredSpecialization,upgrades:[],victories:0,firstKillHealed:false,firstAuraUsed:false,thresholdTriggered:false,firstBarrierTriggered:false};}
function evolutionAfterCombatVictory(){
  if(!state.evolutionRun) evolutionResetRun();
  state.evolutionRun.victories=(state.evolutionRun.victories||0)+1;
  if(state.evolutionRun.victories%2===0){state.evolutionRun.pendingChoice=true;}
}
function evolutionOfferRunChoice(onDone){
  const run=state.evolutionRun;if(!run?.pendingChoice)return false;
  run.pendingChoice=false;const tree=run.specialization||'sangue';const options=shuffle(EVOLUTION_RUN_UPGRADES[tree].filter(x=>!run.upgrades.includes(x.id))).slice(0,3);
  if(!options.length){onDone?.();return true;}
  const body=document.getElementById('modal-body');document.getElementById('modal-title').textContent=`EVOLUÇÃO TEMPORÁRIA // ${EVOLUTION_TREES[tree].name}`;
  body.innerHTML=`<p style="color:#cbd5e1;text-align:center;margin:0 0 12px">A adaptação do Butcher evoluiu. Escolhe uma melhoria para esta invasão. Todas as melhorias temporárias são perdidas quando morres.</p><div class="evo-run-choices">${options.map(o=>`<button class="evo-run-choice" onclick="evolutionChooseRunUpgrade('${o.id}')"><strong>${o.name}</strong><span>${o.desc}</span><small>ATÉ AO FIM DA INVASÃO</small></button>`).join('')}</div>`;
  window.__evolutionRunDone=onDone;document.getElementById('modal-overlay').classList.add('active');return true;
}
function evolutionChooseRunUpgrade(id){
  const run=state.evolutionRun;if(!run)return;const tree=run.specialization;const opt=EVOLUTION_RUN_UPGRADES[tree]?.find(x=>x.id===id);if(!opt)return;
  if(!run.upgrades.includes(id))run.upgrades.push(id);AudioFX.supremeSpawn();closeModal();updateTopBar();
  const done=window.__evolutionRunDone;window.__evolutionRunDone=null;if(typeof done==='function')done();
}
