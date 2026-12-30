const EFFECTS_TUTORIAL=[
 {name:'Sangramento',kind:'Debuff • Inimigo',symbol:'🩸',tags:['DANO CONTÍNUO','IGNORA BLOQUEIO'],desc:'O inimigo sofre dano no início do turno dele. O valor acumulado é aplicado como dano e, normalmente, o sangramento diminui em 1 depois de ferir.',meta:'Aplicado por cartas e efeitos de corte. Limite normal: 15 acúmulos.'},
 {name:'Fraqueza',kind:'Debuff • Personagem ou inimigo',symbol:'⬇',tags:['ATAQUE REDUZIDO','DURAÇÃO EM TURNOS'],desc:'Reduz o dano causado pela unidade afetada enquanto o efeito estiver ativo. Alguns inimigos aplicam Fraqueza ao jogador; cartas e habilidades também podem enfraquecer inimigos.',meta:'O contador indica quantos turnos restam. Reaplicações podem aumentar a duração.'},
 {name:'Vulnerabilidade',kind:'Debuff • Personagem ou inimigo',symbol:'◈',tags:['RECEBE MAIS DANO','DURAÇÃO EM TURNOS'],desc:'A unidade vulnerável fica mais exposta e recebe dano aumentado. Verifica este estado antes de trocares golpes ou usares uma carta de alto dano.',meta:'Pode ser aplicada por inimigos, cartas e habilidades especiais.'},
 {name:'Contaminação',kind:'Debuff • Jogador',symbol:'☣',tags:['DANO NO FIM DO TURNO','EFEITO TEMPORÁRIO'],desc:'A contaminação causa dano ao jogador no fim do turno, de acordo com o contador ativo. É perigosa porque pode atravessar um turno mesmo que escolhas defender-te.',meta:'Alguns ataques químicos aplicam 2 turnos de contaminação.'},
 {name:'Força',kind:'Buff • Inimigo',symbol:'✚',tags:['ATAQUE AUMENTADO','BÓNUS DE ATRIBUTO'],desc:'Aumenta o poder dos ataques da unidade. Alguns inimigos ganham Força ao preparar uma habilidade ou ao entrar numa fase mais perigosa.',meta:'Observa o indicador de Força junto à barra de estado do inimigo.'},
 {name:'Bloqueio',kind:'Buff • Personagem ou inimigo',symbol:'⬡',tags:['ABSORVE DANO','PROTEÇÃO TEMPORÁRIA'],desc:'O Bloqueio absorve dano recebido antes de a vida ser reduzida. Não é vida extra permanente: pode desaparecer ao sofrer ataques ou quando regras especiais o removem.',meta:'Cartas defensivas e intenções de guarda podem conceder Bloqueio.'},
 {name:'Sangramento aplicado por ti',kind:'Efeito ofensivo • Carta',symbol:'⚔',tags:['ACUMULA NO ALVO','SINERGIA COM CARTAS'],desc:'As cartas com Sangramento adicionam acúmulos ao inimigo. Outras cartas podem causar dano adicional, curar ou consumir o Sangramento para obter efeitos.',meta:'Aproveita as sinergias antes de o contador diminuir.'},
 {name:'Como ler os estados',kind:'Dica de combate',symbol:'◎',tags:['ÍCONES SOBRE A UNIDADE','CONTADORES VISÍVEIS'],desc:'Os pequenos ícones e números junto da unidade mostram os estados ativos. Confere-os antes de atacar: Fraqueza reduz pressão ofensiva, Vulnerabilidade aumenta o risco e Bloqueio protege contra dano.',meta:'Os valores podem variar com cartas, relíquias, inimigos e regras especiais.'}
];
let effectsTutorialIndex=0;
function openEffectsTutorial(){
 const chooser=document.getElementById('tutorial-chooser');if(chooser){chooser.classList.remove('active');chooser.setAttribute('aria-hidden','true')}
 const overlay=document.getElementById('effects-tutorial-overlay');if(!overlay)return;
 effectsTutorialIndex=0;overlay.classList.add('active');overlay.setAttribute('aria-hidden','false');renderEffectsTutorial();
}
function closeEffectsTutorial(){const o=document.getElementById('effects-tutorial-overlay');if(o){o.classList.remove('active');o.setAttribute('aria-hidden','true')} }
function renderEffectsTutorial(){
 const e=EFFECTS_TUTORIAL[effectsTutorialIndex];if(!e)return;
 const title=document.getElementById('fx-tut-title'),symbol=document.getElementById('fx-tut-symbol');
 title.textContent=e.name;symbol.textContent=e.symbol;symbol.className='fx-tut-symbol '+(e.kind.startsWith('Buff')?'buff':'debuff');
 document.getElementById('fx-tut-tags').innerHTML=e.tags.map(t=>`<span>${t}</span>`).join('');
 document.getElementById('fx-tut-desc').textContent=e.desc;document.getElementById('fx-tut-meta').textContent=e.kind+' — '+e.meta;
 document.getElementById('fx-tut-count').textContent=String(effectsTutorialIndex+1).padStart(2,'0')+' / '+String(EFFECTS_TUTORIAL.length).padStart(2,'0');
 const next=document.querySelector('.fx-tut-next');next.textContent=effectsTutorialIndex===EFFECTS_TUTORIAL.length-1?'Recomeçar ↻':'Próximo efeito →';
 symbol.style.animation='none';void symbol.offsetWidth;symbol.style.animation='fxPulse 1.8s ease-in-out infinite';
}
function nextEffectsTutorial(){effectsTutorialIndex=(effectsTutorialIndex+1)%EFFECTS_TUTORIAL.length;renderEffectsTutorial()}
function prevEffectsTutorial(){effectsTutorialIndex=(effectsTutorialIndex-1+EFFECTS_TUTORIAL.length)%EFFECTS_TUTORIAL.length;renderEffectsTutorial()}
document.addEventListener('keydown',e=>{if(!document.getElementById('effects-tutorial-overlay')?.classList.contains('active'))return;if(e.key==='Escape')closeEffectsTutorial();if(e.key==='ArrowRight')nextEffectsTutorial();if(e.key==='ArrowLeft')prevEffectsTutorial()});
