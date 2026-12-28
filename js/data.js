const MENU_TIPS=[
  `${vi('aura',15)}<span>A <strong>Barreira Invisível</strong> absorve dano antes do HP e <strong>reflete dano</strong> contra inimigos armados.</span>`,
  `${vi('star',15)}<span>Ao encerrar o turno, há <strong>10% / 5% de chance</strong> de receber cartas de <strong>Vida</strong> e <strong>1.5%</strong> de invocar uma <strong>Aura Suprema</strong>.</span>`,
  `${vi('fire',15)}<span>Sua barra de <strong>Tensão / Raiva</strong> sobe ao sofrer dano ou usar cartas de risco. Aos <strong>100%</strong>, libera a Quebra de Limitadores!</span>`,
  `${vi('exhaust',15)}<span>Gastar toda a Energia apenas com cartas de Aura ativa a <strong>Exaustão</strong> no próximo turno (-1 Energia, -25% dano físico).</span>`,
  `${vi('lightning',15)}<span>Sem Energia? Ative <strong>Forçar Aura</strong> para jogar qualquer carta pagando <strong>6 de HP</strong> por energia faltante.</span>`,
  `${vi('blood',15)}<span>O <strong>Sangramento</strong> fere o inimigo no início do turno dele e <strong>ignora completamente</strong> escudos físicos.</span>`,
  `${vi('alert',15)}<span>No Estágio 2, elimine o <strong>Guarda Covarde</strong> antes que ele fuja ou a base inteira entrará em alerta!</span>`
];

const CARD_DB={
  corte_cutelo:{id:'corte_cutelo',rarity:'Comum',name:'Corte de Cutelo',type:'physical',cost:1,target:'single',dmg:6,upgDmg:9,desc:c=>`Causa <strong>${c.upgraded?9:6}</strong> de dano físico.`},
  investida_brutal:{id:'investida_brutal',rarity:'Comum',name:'Investida Brutal',type:'physical',cost:1,target:'single',dmg:5,bleed:2,upgDmg:7,upgBleed:3,desc:c=>`Causa <strong>${c.upgraded?7:5}</strong> de dano e aplica <strong>${c.upgraded?3:2}</strong> de Sangramento.`},
  atadura_apertada:{id:'atadura_apertada',rarity:'Comum',name:'Atadura Apertada',type:'physical',cost:1,target:'self',block:5,upgBlock:8,removeBrokenWrist:true,desc:c=>`Ganha <strong>${c.upgraded?8:5}</strong> de Bloqueio e remove 1 <em>Pulso Quebrado</em> da mão.`},
  despertar_aura:{id:'despertar_aura',rarity:'Comum',name:'Despertar da Aura',type:'aura',cost:2,target:'self',barrier:12,reflect:4,tension:20,upgBarrier:16,upgReflect:6,upgTension:25,desc:c=>`Ganha <strong>${c.upgraded?16:12}</strong> de Barreira Invisível (reflete ${c.upgraded?6:4}) e <strong>+${c.upgraded?25:20}%</strong> Tensão.`},
  raiva_contida:{id:'raiva_contida',rarity:'Comum',name:'Raiva Contida',type:'rage',cost:0,target:'self',hpLoss:4,gainEnergy:2,tension:25,upgHpLoss:2,upgTension:30,desc:c=>`Perca <strong>${c.upgraded?2:4}</strong> HP. Ganha <strong>+2</strong> Energia e <strong>+${c.upgraded?30:25}%</strong> Tensão.`},
  olhar_assassino:{id:'olhar_assassino',rarity:'Comum',name:'Olhar Assassino',type:'rage',cost:1,target:'single',weak:2,tension:15,upgWeak:3,upgTension:20,desc:c=>`Aplica <strong>${c.upgraded?3:2}</strong> Fraqueza no alvo e ganha <strong>+${c.upgraded?20:15}%</strong> Tensão.`},
  golpe_dilacerante:{id:'golpe_dilacerante',rarity:'Comum',name:'Golpe Dilacerante',type:'physical',cost:0,target:'single',dmg:4,bleed:2,upgDmg:6,upgBleed:3,desc:c=>`Causa <strong>${c.upgraded?6:4}</strong> de dano e aplica <strong>${c.upgraded?3:2}</strong> de Sangramento.`},
  pulso_gravitacional:{id:'pulso_gravitacional',rarity:'Comum',name:'Pulso Gravitacional',type:'aura',cost:0,target:'self',barrier:5,reflect:3,tension:10,exhaustSelf:true,upgBarrier:8,desc:c=>`Ganha <strong>${c.upgraded?8:5}</strong> de Barreira (reflete 3) e +10% Tensão. <em>Exaurir</em>.`},
  aparar_sombrio:{id:'aparar_sombrio',rarity:'Comum',name:'Aparar Sombrio',type:'physical',cost:1,target:'self',block:7,thornsBleed:2,upgBlock:10,upgThornsBleed:3,desc:c=>`Ganha <strong>${c.upgraded?10:7}</strong> de Bloqueio. Atacantes sofrem <strong>${c.upgraded?3:2}</strong> Sangramento.`},
  corte_nebular:{id:'corte_nebular',rarity:'Incomum',name:'Corte Nebular',type:'aura',cost:2,target:'all',dmg:12,upgDmg:16,causesExhaustRisk:true,desc:c=>`Causa <strong>${c.upgraded?16:12}</strong> de dano a TODOS. Aumenta risco de <em>Exaustão</em>.`},
  lamina_espelhada:{id:'lamina_espelhada',rarity:'Incomum',name:'Lâmina Espelhada',type:'aura',cost:1,target:'self',doubleBarrier:true,minBarrier:5,upgMinBarrier:8,desc:c=>`Dobra sua Barreira Invisível atual (ou ganha <strong>${c.upgraded?8:5}</strong> se 0).`},
  estilhaco_cosmico:{id:'estilhaco_cosmico',rarity:'Incomum',name:'Estilhaço Cósmico',type:'aura',cost:1,target:'single',dmg:7,barrier:5,reflect:3,upgDmg:10,upgBarrier:7,desc:c=>`Causa <strong>${c.upgraded?10:7}</strong> de dano e ganha <strong>${c.upgraded?7:5}</strong> Barreira (reflete 3).`},
  distorcao_espacial:{id:'distorcao_espacial',rarity:'Incomum',name:'Distorção Espacial',type:'aura',cost:1,target:'self',draw:2,tension:15,upgDraw:3,desc:c=>`Compra <strong>${c.upgraded?3:2}</strong> cartas e ganha <strong>+15%</strong> Tensão.`},
  arremesso_cutelo:{id:'arremesso_cutelo',rarity:'Incomum',name:'Arremesso de Cutelo',type:'physical',cost:1,target:'single',dmg:8,drawOnKill:2,upgDmg:11,desc:c=>`Causa <strong>${c.upgraded?11:8}</strong> de dano. Se abater o alvo, compra 2 cartas.`},
  postura_inabalavel:{id:'postura_inabalavel',rarity:'Incomum',name:'Postura Inabalável',type:'physical',cost:1,target:'self',block:8,gainStr:2,upgBlock:11,upgStr:3,desc:c=>`Ganha <strong>${c.upgraded?11:8}</strong> de Bloqueio e <strong>+${c.upgraded?3:2}</strong> Força no combate.`},
  impeto_sombrio:{id:'impeto_sombrio',rarity:'Incomum',name:'Ímpeto Sombrio',type:'rage',cost:0,target:'self',gainEnergy:1,draw:1,tension:15,exhaustSelf:true,upgDraw:2,desc:c=>`Ganha +1 Energia, compra <strong>${c.upgraded?2:1}</strong> carta e +15% Tensão. <em>Exaurir</em>.`},
  corte_orbital:{id:'corte_orbital',rarity:'Incomum',name:'Corte Orbital',type:'aura',cost:1,target:'all',dmg:6,barrierPerEnemy:3,upgDmg:9,upgBarrierPerEnemy:4,desc:c=>`Causa <strong>${c.upgraded?9:6}</strong> dano a TODOS e +<strong>${c.upgraded?4:3}</strong> Barreira por inimigo.`},
  sede_de_sangue:{id:'sede_de_sangue',rarity:'Incomum',name:'Sede de Sangue',type:'physical',cost:1,target:'single',dmg:6,healIfBleed:4,upgDmg:9,upgHealIfBleed:6,desc:c=>`Causa <strong>${c.upgraded?9:6}</strong> dano. Se alvo tiver Sangramento, cura <strong>${c.upgraded?6:4}</strong> HP.`},
  estalo_cosmico:{id:'estalo_cosmico',rarity:'Incomum',name:'Estalo Cósmico',type:'aura',cost:0,target:'self',gainEnergy:1,tension:10,drawIfBarrier:1,exhaustSelf:true,upgTension:15,desc:c=>`+1 Energia e +${c.upgraded?15:10}% Tensão. Se tiver Barreira, compra 1. <em>Exaurir</em>.`},
  manto_nebuloso:{id:'manto_nebuloso',rarity:'Incomum',name:'Manto Nebuloso',type:'aura',cost:1,target:'all',barrier:8,reflect:5,weakAll:1,upgBarrier:11,upgWeakAll:2,desc:c=>`Ganha <strong>${c.upgraded?11:8}</strong> Barreira (reflete 5) e aplica <strong>${c.upgraded?2:1}</strong> Fraqueza em TODOS.`},
  laceracao_dupla:{id:'laceracao_dupla',rarity:'Incomum',name:'Laceração Dupla',type:'physical',cost:1,target:'single',dmg:4,hits:2,bleed:3,upgDmg:6,upgBleed:4,desc:c=>`Golpeia 2x causando <strong>${c.upgraded?6:4}</strong> de dano e aplica <strong>${c.upgraded?4:3}</strong> Sangramento.`},
  guarda_de_aco:{id:'guarda_de_aco',rarity:'Incomum',name:'Guarda de Aço',type:'physical',cost:2,target:'single',block:14,dmg:8,upgBlock:18,upgDmg:11,desc:c=>`Ganha <strong>${c.upgraded?18:14}</strong> de Bloqueio e causa <strong>${c.upgraded?11:8}</strong> de dano.`},
  pressao_abismo:{id:'pressao_abismo',rarity:'Rara',name:'Pressão do Abismo',type:'aura',cost:2,target:'all',barrier:10,reflect:5,vulnAll:2,upgBarrier:14,upgVulnAll:3,desc:c=>`Ganha <strong>${c.upgraded?14:10}</strong> Barreira (reflete 5) e <strong>${c.upgraded?3:2}</strong> Vulnerável em TODOS.`},
  trinchar_carne:{id:'trinchar_carne',rarity:'Rara',name:'Trinchar Carne',type:'physical',cost:2,target:'single',dmg:11,bleed:4,bonusIfBleed:6,upgDmg:14,upgBleed:5,desc:c=>`Causa <strong>${c.upgraded?14:11}</strong> dano e <strong>${c.upgraded?5:4}</strong> Sangramento. +6 se já sangrando.`},
  frenesi_sangue:{id:'frenesi_sangue',rarity:'Rara',name:'Frenesi de Sangue',type:'physical',cost:2,target:'single',dmg:5,hits:3,upgDmg:7,desc:c=>`Golpeia 3x causando <strong>${c.upgraded?7:5}</strong> de dano físico cada.`},
  sacrificio_carmesim:{id:'sacrificio_carmesim',rarity:'Rara',name:'Sacrifício Carmesim',type:'rage',cost:1,target:'self',hpLoss:6,gainStr:4,tension:25,upgHpLoss:4,upgStr:5,desc:c=>`Perca <strong>${c.upgraded?4:6}</strong> HP. Ganha <strong>+${c.upgraded?5:4}</strong> Força e +25% Tensão.`},
  execucao_fria:{id:'execucao_fria',rarity:'Rara',name:'Execução Fria',type:'rage',cost:2,target:'single',dmg:16,healOnKill:6,upgDmg:22,upgHeal:9,desc:c=>`Causa <strong>${c.upgraded?22:16}</strong> dano. Se abater, cura <strong>${c.upgraded?9:6}</strong> HP e -20% Tensão.`},
  sede_vinganca:{id:'sede_vinganca',rarity:'Rara',name:'Sede de Vingança',type:'rage',cost:1,target:'single',tensionDmgRatio:.4,upgRatio:.55,tension:10,desc:c=>`Dano igual a <strong>${c.upgraded?'55%':'40%'}</strong> da Tensão atual e +10% Tensão.`},
  hemorragia_critica:{id:'hemorragia_critica',rarity:'Rara',name:'Hemorragia Crítica',type:'physical',cost:2,target:'single',dmg:7,doubleBleed:true,upgDmg:11,desc:c=>`Causa <strong>${c.upgraded?11:7}</strong> de dano e <strong>DOBRA</strong> o Sangramento atual do alvo.`},
  furia_incontrolavel:{id:'furia_incontrolavel',rarity:'Rara',name:'Fúria Incontrolável',type:'rage',cost:1,target:'self',hpLoss:5,tension:35,draw:1,upgHpLoss:3,upgTension:45,desc:c=>`Perca <strong>${c.upgraded?3:5}</strong> HP, ganhe <strong>+${c.upgraded?45:35}%</strong> Tensão e compre 1 carta.`},
  eco_do_vazio:{id:'eco_do_vazio',rarity:'Rara',name:'Eco do Vazio',type:'aura',cost:2,target:'single',dmg:6,barrierDmgBonus:true,upgDmg:10,desc:c=>`Causa dano igual à sua <strong>Barreira atual + ${c.upgraded?10:6}</strong> a um inimigo.`},
  ritual_de_vinganca:{id:'ritual_de_vinganca',rarity:'Rara',name:'Ritual de Vingança',type:'rage',cost:2,target:'single',hpLoss:8,dmg:22,vuln:3,upgHpLoss:6,upgDmg:28,desc:c=>`Perca <strong>${c.upgraded?6:8}</strong> HP. Causa <strong>${c.upgraded?28:22}</strong> de dano e aplica 3 Vulnerável.`},
  respiro_sangrento:{id:'respiro_sangrento',rarity:'Vital (10%/turno)',name:'Respiro Sangrento',type:'vital',cost:0,target:'self',healSelf:8,reduceTension:15,exhaustSelf:true,desc:()=>`<strong>[10% / Turno]</strong> Cura <strong>8 HP</strong> e reduz <strong>15%</strong> de Tensão. <em>Exaurir</em>.`},
  elixir_carmesim:{id:'elixir_carmesim',rarity:'Vital Rara (5%/turno)',name:'Elixir Carmesim',type:'vital',cost:0,target:'self',healSelf:6,exhaustSelf:true,desc:()=>`<strong>[5% / Turno]</strong> Cura <strong>6 HP</strong> sem diminuir sua Tensão. <em>Exaurir</em>.`},
  ascensao_cosmica:{id:'ascensao_cosmica',rarity:'Aura Suprema (1.5%)',name:'Ascensão Cósmica',type:'supreme',cost:0,target:'self',barrier:25,reflect:10,gainStr:5,gainEnergy:2,draw:2,cureExhaust:true,exhaustSelf:true,desc:()=>`<strong>[SUPREMA]</strong> +25 Barreira (reflete 10), +5 Força, +2 Energia, remove Exaustão e compra 2. <em>Exaurir</em>.`},
  julgamento_estelar:{id:'julgamento_estelar',rarity:'Aura Suprema (1.5%)',name:'Julgamento Estelar',type:'supreme',cost:0,target:'all',barrier:15,reflect:8,gainStr:4,gainEnergy:2,vulnAll:3,bleed:5,dmg:14,exhaustSelf:true,desc:()=>`<strong>[SUPREMA]</strong> 14 dano, 3 Vuln e 5 Sangramento em TODOS, +15 Barreira, +4 Força e +2 Energia. <em>Exaurir</em>.`},
  cuther_meater:{id:'cuther_meater',rarity:'Secreta / Limit Break',name:'CUTHER MEATER',type:'rage',cost:0,target:'all',dmg:30,ignoreShield:true,destroyDefenses:true,bleed:5,exhaustSelf:true,desc:()=>`<strong>[SECRETA]</strong> <strong>30</strong> dano ignorando escudo, destrói defesas e aplica <strong>5</strong> Sangramento em TODOS. <em>Exaurir</em>.`},
  pulso_quebrado:{id:'pulso_quebrado',rarity:'Status (Debuff)',name:'Pulso Quebrado',type:'status',cost:1,target:'self',exhaustSelf:true,isDebuff:true,desc:()=>`Na mão: ataques físicos causam <strong>-2</strong> de dano. Custa 1 para Exaurir.`}
};

const REWARD_POOL_IDS=['corte_nebular','lamina_espelhada','estilhaco_cosmico','pressao_abismo','distorcao_espacial','pulso_gravitacional','trinchar_carne','arremesso_cutelo','aparar_sombrio','golpe_dilacerante','frenesi_sangue','postura_inabalavel','sacrificio_carmesim','execucao_fria','impeto_sombrio','sede_vinganca','corte_orbital','sede_de_sangue','hemorragia_critica','estalo_cosmico','manto_nebuloso','furia_incontrolavel','laceracao_dupla','eco_do_vazio','ritual_de_vinganca','guarda_de_aco'];

const RELIC_DB={
  relogio_quebrado:{id:'relogio_quebrado',name:'Relógio Quebrado',icon:'clock',desc:'Inicia combate com +20% de Tensão.'},
  ataduras_ensanguentadas:{id:'ataduras_ensanguentadas',name:'Ataduras Ensanguentadas',icon:'bandage',desc:'Perder HP por Forçar Aura ou Sacrifício dá +3 Força.'},
  fragmento_estelar:{id:'fragmento_estelar',name:'Fragmento Estelar',icon:'star',desc:'1ª carta de Aura por combate custa 1 a menos.'},
  cutelo_cego:{id:'cutelo_cego',name:'Cutelo Cego',icon:'cleaver',desc:'Ataques físicos aplicam +1 Sangramento.'},
  lista_vermelha:{id:'lista_vermelha',name:'Lista Vermelha',icon:'scroll',desc:'Ao abater um inimigo, cura 3 de HP.'}
};

const ENEMIES_COMPENDIUM=[
  {kind:'patrol',name:'Guarda de Patrulha',tier:'Comum • 22 HP',desc:'Alterna golpes de cassetete (6-7 dano) e guarda (+6 Bloqueio).'},
  {kind:'shooter',name:'Guarda Atirador',tier:'Comum • 20 HP',desc:'Ataca à distância (7-8 dano). Sofre reflexão da Barreira Invisível.'},
  {kind:'coward',name:'Guarda Covarde',tier:'Alarme • 16 HP',desc:'Foge em 2 turnos. Se escapar, ativa "Base em Alerta" (+1 inimigo nos próximos setores).'},
  {kind:'shielder',name:'Escudeiro Tático',tier:'Comum • 26 HP',desc:'Falange dá +7 de Bloqueio para TODOS os aliados e ataca (8 dano).'},
  {kind:'assassin',name:'Assassino da Névoa',tier:'Comum • 20 HP',desc:'Ganha +9 Bloqueio/+2 Força e aplica Fraqueza no Butcher (-25% dano).'},
  {kind:'sniper',name:'Franco-Atirador Laser',tier:'Especialista • 21 HP',desc:'Mira Laser (+Vuln e +3 Força) e Tiro Perfurante (11 dano à distância que IGNORA Bloqueio físico!).'},
  {kind:'pyro',name:'Incendiário Químico',tier:'Especialista • 24 HP',desc:'Coquetel (+Vuln e +15% Tensão) e Gás Corrosivo (embaralha Pulso Quebrado).'},
  {kind:'giant',name:'TLL-JITT (Guarda Gigante)',tier:'ELITE • 64 HP',desc:'Golpe Esmagador (14 dano), Blindagem (+10 Bloq/+2 Força) e Agarrão (Pulso Quebrado).'},
  {kind:'finn',name:'FINN (Alvo da Lista)',tier:'BOSS FINAL • 96 HP',desc:'Inicia com 18 Bloqueio, provoca (+25% Tensão), atira e chama reforços. Aos 15% HP entra no Interrogatório final.'}
];

const MAP_COLS=[
  [{id:'1',name:'1. Corredor Externo',type:'Combate Inicial',enemiesTxt:'Escudeiro + Assassino',icon:'sword',step:0}],
  [{id:'2',name:'2. Ala de Segurança',type:'Combate + Alarme',enemiesTxt:'Sniper + Atirador + Covarde',icon:'alert',step:1}],
  [{id:'3A',name:'3A. Depósito Tático',type:'Descanso / Upgrade',enemiesTxt:'Cura / Afiar / Relíquia',icon:'wrench',step:2},{id:'3B',name:'3B. Sala Escura',type:'Interrogatório',enemiesTxt:'Sabotar Finn ou Executar',icon:'blood',step:2}],
  [{id:'4',name:'4. Bloco Blindado',type:'ELITE',enemiesTxt:'TLL-JITT + Incendiário',icon:'skull',step:3}],
  [{id:'5',name:'5. Cobertura Final',type:'BOSS DO PRÓLOGO',enemiesTxt:'FINN (Alvo da Lista)',icon:'crown',step:4}]
];