const MENU_TIPS=[
  `${vi('lightning',15)}<span><strong>Energia Rigorosa:</strong> nenhuma carta de custo <strong>0</strong> causa dano. Ganhos de energia limitam-se a <strong>5/turno</strong> (salvo Limit Break).</span>`,
  `${vi('aura',15)}<span><strong>Forçar Aura Estratégico:</strong> funciona <strong>apenas em cartas de Aura</strong>, custando <strong>4 → 6 → 9 HP/En</strong> e resetando a cada turno.</span>`,
  `${vi('cleaver',15)}<span><strong>Aprimoramentos (+) &amp; Baralho Enxuto:</strong> pós-combate você escolhe entre <strong>Nova Carta</strong>, <strong>Aprimorar (+)</strong> ou <strong>+22 Créditos</strong> (recomendado até 14 cartas).</span>`,
  `${vi('cards',15)}<span><strong>Presets (7–9 Cartas) &amp; Sem Relíquia Inicial:</strong> escolha um Preset pronto ou monte seu deck. Relíquias são conquistadas ao longo da invasão!</span>`,
  `${vi('skull',15)}<span><strong>8 Classes de Inimigos:</strong> Comum, Incomum, Apoio (sem dano direto), Especialista, Mini Elite (Carcereiro), Elite, <strong>Secreto</strong> e Boss!</span>`,
  `${vi('void',15)}<span><strong>Encontros Secretos (~3,5%):</strong> raramente um <em>Sinal Anômalo ???</em> surge no mapa com inimigos quase no nível de Boss e recompensas máximas!</span>`,
  `${vi('fire',15)}<span><strong>Tensão (1x/Turno):</strong> libere o Surto aos <strong>50%</strong> (1x/turno: +1 En, +2 Força) ou segure até <strong>100%</strong> para gerar <strong>CUTHER MEATER</strong>!</span>`
];

const CARD_DB={
  // COMUNS (1 pt na montagem) — Nenhuma carta de custo 0 causa dano!
  corte_cutelo:{id:'corte_cutelo',rarity:'Comum',name:'Corte de Cutelo',type:'physical',cost:1,target:'single',dmg:5,upgDmg:9,desc:c=>`Causa <strong>${c.upgraded?9:5}</strong> de dano físico.`},
  investida_brutal:{id:'investida_brutal',rarity:'Comum',name:'Investida Brutal',type:'physical',cost:1,target:'single',dmg:4,bleed:1,upgDmg:7,upgBleed:3,desc:c=>`Causa <strong>${c.upgraded?7:4}</strong> de dano e aplica <strong>${c.upgraded?3:1}</strong> de Sangramento.`},
  atadura_apertada:{id:'atadura_apertada',rarity:'Comum',name:'Atadura Apertada',type:'physical',cost:1,target:'self',block:4,upgBlock:9,removeBrokenWrist:true,upgDrawOnRemove:1,desc:c=>`Ganha <strong>${c.upgraded?9:4}</strong> de Bloqueio e remove 1 <em>Pulso Quebrado</em>${c.upgraded?' (compra 1 se remover)':''}.`},
  despertar_aura:{id:'despertar_aura',rarity:'Comum',name:'Despertar da Aura',type:'aura',cost:2,target:'self',barrier:9,reflect:3,tension:15,upgBarrier:15,upgReflect:6,upgTension:25,desc:c=>`Ganha <strong>${c.upgraded?15:9}</strong> de Barreira Invisível (reflete ${c.upgraded?6:3}) e <strong>+${c.upgraded?25:15}%</strong> Tensão.`},
  raiva_contida:{id:'raiva_contida',rarity:'Comum',name:'Raiva Contida',type:'rage',cost:0,target:'self',hpLoss:6,gainEnergy:1,upgGainEnergy:2,tension:15,exhaustSelf:true,upgHpLoss:3,upgTension:25,desc:c=>`Perca <strong>${c.upgraded?3:6}</strong> HP. Ganha <strong>+${c.upgraded?2:1}</strong> Energia e <strong>+${c.upgraded?25:15}%</strong> Tensão. <em>Exaurir</em>.`},
  olhar_assassino:{id:'olhar_assassino',rarity:'Comum',name:'Olhar Assassino',type:'rage',cost:1,target:'single',weak:1,tension:15,upgWeak:2,upgVuln:1,upgTension:25,desc:c=>`Aplica <strong>${c.upgraded?2:1}</strong> Fraqueza${c.upgraded?' e <strong>1</strong> Vulnerável':''} no alvo e ganha <strong>+${c.upgraded?25:15}%</strong> Tensão.`},
  golpe_dilacerante:{id:'golpe_dilacerante',rarity:'Comum',name:'Golpe Dilacerante',type:'physical',cost:1,target:'single',dmg:5,bleed:2,upgDmg:8,upgBleed:4,desc:c=>`Causa <strong>${c.upgraded?8:5}</strong> de dano e aplica <strong>${c.upgraded?4:2}</strong> de Sangramento.`},
  pulso_gravitacional:{id:'pulso_gravitacional',rarity:'Comum',name:'Pulso Gravitacional',type:'aura',cost:0,target:'self',barrier:3,reflect:2,tension:10,exhaustSelf:true,upgBarrier:7,upgReflect:4,upgTension:15,desc:c=>`Ganha <strong>${c.upgraded?7:3}</strong> de Barreira (reflete ${c.upgraded?4:2}) e +${c.upgraded?15:10}% Tensão. <em>Exaurir</em>.`},
  aparar_sombrio:{id:'aparar_sombrio',rarity:'Comum',name:'Aparar Sombrio',type:'physical',cost:1,target:'self',block:5,thornsBleed:1,upgBlock:9,upgThornsBleed:3,desc:c=>`Ganha <strong>${c.upgraded?9:5}</strong> de Bloqueio. Atacantes sofrem <strong>${c.upgraded?3:1}</strong> Sangramento.`},
  campo_estatico:{id:'campo_estatico',rarity:'Comum',name:'Campo Estático',type:'aura',cost:1,target:'self',barrier:4,reflect:3,upgBarrier:7,upgReflect:5,bonusBarrierIfBarrier:3,upgBonusBarrierIfBarrier:5,upgDrawIfAlreadyBarrier:1,desc:c=>`+<strong>${c.upgraded?7:4}</strong> Barreira (reflete ${c.upgraded?5:3}). Se já tinha Barreira, +<strong>${c.upgraded?5:3}</strong> extra${c.upgraded?' e compra 1':''}.`},
  corte_cirurgico:{id:'corte_cirurgico',rarity:'Comum',name:'Corte Cirúrgico',type:'physical',cost:1,target:'single',dmg:4,upgDmg:7,bleedIfNoBlock:2,upgBleedIfNoBlock:4,desc:c=>`Causa <strong>${c.upgraded?7:4}</strong> dano. Se o alvo estiver sem Bloqueio, aplica <strong>${c.upgraded?4:2}</strong> Sangramento.`},
  muralha_cosmica:{id:'muralha_cosmica',rarity:'Comum',name:'Muralha Cósmica',type:'aura',cost:1,target:'self',barrier:5,reflect:2,upgBarrier:9,upgReflect:4,bonusBarrierNoBlock:2,upgBonusBarrierNoBlock:4,desc:c=>`+<strong>${c.upgraded?9:5}</strong> Barreira (reflete ${c.upgraded?4:2}). Se tiver 0 Bloqueio físico, +<strong>${c.upgraded?4:2}</strong> Barreira.`},
  frenesi_contido:{id:'frenesi_contido',rarity:'Comum',name:'Frenesi Contido',type:'rage',cost:1,target:'self',block:4,tension:20,upgBlock:8,upgTension:30,upgDrawIfHighTension:1,desc:c=>`+<strong>${c.upgraded?8:4}</strong> Bloqueio e +<strong>${c.upgraded?30:20}%</strong> Tensão.${c.upgraded?' Se Tensão &ge; 50%, compra 1.':''}`},

  // INCOMUNS (2 pts na montagem)
  estilhaco_cosmico:{id:'estilhaco_cosmico',rarity:'Incomum',name:'Estilhaço Cósmico',type:'aura',cost:1,target:'single',dmg:5,barrier:4,reflect:2,upgDmg:9,upgBarrier:7,upgReflect:4,desc:c=>`Causa <strong>${c.upgraded?9:5}</strong> de dano e ganha <strong>${c.upgraded?7:4}</strong> Barreira (reflete ${c.upgraded?4:2}).`},
  distorcao_espacial:{id:'distorcao_espacial',rarity:'Incomum',name:'Distorção Espacial',type:'aura',cost:1,target:'self',draw:2,tension:10,upgDraw:3,upgTension:20,upgBarrier:4,reflect:3,desc:c=>`Compra <strong>${c.upgraded?3:2}</strong> cartas e ganha <strong>+${c.upgraded?20:10}%</strong> Tensão${c.upgraded?' (+4 Barreira)':''}.`},
  arremesso_cutelo:{id:'arremesso_cutelo',rarity:'Incomum',name:'Arremesso de Cutelo',type:'physical',cost:1,target:'single',dmg:6,drawOnKill:1,upgDmg:10,upgDrawOnKill:2,desc:c=>`Causa <strong>${c.upgraded?10:6}</strong> de dano. Se abater o alvo, compra <strong>${c.upgraded?2:1}</strong> carta(s).`},
  postura_inabalavel:{id:'postura_inabalavel',rarity:'Incomum',name:'Postura Inabalável',type:'physical',cost:1,target:'self',block:5,gainStr:1,upgBlock:10,upgStr:2,desc:c=>`Ganha <strong>${c.upgraded?10:5}</strong> de Bloqueio e <strong>+${c.upgraded?2:1}</strong> Força no combate.`},
  impeto_sombrio:{id:'impeto_sombrio',rarity:'Incomum',name:'Ímpeto Sombrio',type:'rage',cost:0,target:'self',hpLoss:3,gainEnergy:1,tension:10,exhaustSelf:true,upgHpLoss:1,upgDraw:1,upgTension:15,desc:c=>`Perca <strong>${c.upgraded?1:3}</strong> HP. +1 Energia${c.upgraded?', compra <strong>1</strong> carta':''} e +${c.upgraded?15:10}% Tensão. <em>Exaurir</em>.`},
  corte_orbital:{id:'corte_orbital',rarity:'Incomum',name:'Corte Orbital',type:'aura',cost:2,target:'all',dmg:5,barrierPerEnemy:2,upgDmg:9,upgBarrierPerEnemy:3,desc:c=>`Causa <strong>${c.upgraded?9:5}</strong> dano a TODOS e +<strong>${c.upgraded?3:2}</strong> Barreira por inimigo.`},
  sede_de_sangue:{id:'sede_de_sangue',rarity:'Incomum',name:'Sede de Sangue',type:'physical',cost:1,target:'single',dmg:5,healIfBleed:3,healOncePerTurn:true,upgDmg:9,upgHealIfBleed:6,desc:c=>`Causa <strong>${c.upgraded?9:5}</strong> dano. Se alvo sangrar, cura <strong>${c.upgraded?6:3}</strong> HP (1x/turno).`},
  estalo_cosmico:{id:'estalo_cosmico',rarity:'Incomum',name:'Estalo Cósmico',type:'aura',cost:0,target:'self',barrier:5,reflect:2,tension:10,exhaustSelf:true,upgBarrier:8,upgReflect:4,upgGainEnergy:1,upgTension:15,desc:c=>`+<strong>${c.upgraded?8:5}</strong> Barreira${c.upgraded?', <strong>+1 Energia</strong>':''} e +${c.upgraded?15:10}% Tensão. <em>Exaurir</em>.`},
  laceracao_dupla:{id:'laceracao_dupla',rarity:'Incomum',name:'Laceração Dupla',type:'physical',cost:2,target:'single',dmg:4,hits:2,bleed:2,upgDmg:6,upgBleed:4,desc:c=>`Golpeia 2x causando <strong>${c.upgraded?6:4}</strong> de dano e aplica <strong>${c.upgraded?4:2}</strong> Sangramento.`},
  guarda_de_aco:{id:'guarda_de_aco',rarity:'Incomum',name:'Guarda de Aço',type:'physical',cost:2,target:'single',block:10,dmg:7,upgBlock:16,upgDmg:11,desc:c=>`Ganha <strong>${c.upgraded?16:10}</strong> de Bloqueio e causa <strong>${c.upgraded?11:7}</strong> de dano.`},
  chuva_laminas:{id:'chuva_laminas',rarity:'Incomum',name:'Chuva de Lâminas',type:'physical',cost:2,target:'all',dmg:4,bleed:2,upgDmg:7,upgBleed:4,desc:c=>`Causa <strong>${c.upgraded?7:4}</strong> dano e aplica <strong>${c.upgraded?4:2}</strong> Sangramento em TODOS.`},
  pulso_adrenalina:{id:'pulso_adrenalina',rarity:'Incomum',name:'Pulso de Adrenalina',type:'rage',cost:1,target:'self',adrenalinePulse:true,exhaustSelf:true,upgTension:40,desc:c=>`Com &ge;50% Tensão: +<strong>2</strong> Energia e +<strong>${c.upgraded?5:3}</strong> Força (turno). Senão: +${c.upgraded?40:25}% Tensão. <em>Exaurir</em>.`},
  prisma_astral:{id:'prisma_astral',rarity:'Incomum',name:'Prisma Astral',type:'aura',cost:1,target:'single',barrier:4,reflect:3,vuln:1,upgBarrier:8,upgReflect:5,upgVuln:2,upgReduceAuraHandCost:1,desc:c=>`+<strong>${c.upgraded?8:4}</strong> Barreira, aplica <strong>${c.upgraded?2:1}</strong> Vuln.${c.upgraded?' e reduz custo de Aura em 1 (mín. 1 se causar dano)':''}.`},
  onda_de_choque:{id:'onda_de_choque',rarity:'Incomum',name:'Onda de Choque',type:'rage',cost:2,target:'all',hpLoss:4,dmg:7,weakAll:1,tension:15,upgHpLoss:2,upgDmg:12,upgWeakAll:2,upgTension:25,desc:c=>`Perca <strong>${c.upgraded?2:4}</strong> HP. Causa <strong>${c.upgraded?12:7}</strong> dano, ${c.upgraded?2:1} Fraqueza em TODOS e +${c.upgraded?25:15}% Tensão.`},

  // INCOMUNS BLOQUEADAS
  corte_nebular:{id:'corte_nebular',rarity:'Incomum',name:'Corte Nebular',type:'aura',cost:2,target:'all',dmg:10,upgDmg:16,causesExhaustRisk:true,lockedByDefault:true,desc:c=>`Causa <strong>${c.upgraded?16:10}</strong> de dano a TODOS. Aumenta risco de <em>Exaustão</em>.`},
  lamina_espelhada:{id:'lamina_espelhada',rarity:'Incomum',name:'Lâmina Espelhada',type:'aura',cost:1,target:'self',doubleBarrier:true,maxDoubleGain:12,upgMaxDoubleGain:22,minBarrier:4,upgMinBarrier:8,lockedByDefault:true,desc:c=>`Dobra Barreira atual (máx. <strong>+${c.upgraded?22:12}</strong>), ou ganha <strong>${c.upgraded?8:4}</strong> se 0.`},
  manto_nebuloso:{id:'manto_nebuloso',rarity:'Incomum',name:'Manto Nebuloso',type:'aura',cost:2,target:'all',barrier:7,reflect:4,weakAll:1,upgBarrier:11,upgReflect:6,upgWeakAll:2,lockedByDefault:true,desc:c=>`Ganha <strong>${c.upgraded?11:7}</strong> Barreira (reflete ${c.upgraded?6:4}) e aplica <strong>${c.upgraded?2:1}</strong> Fraqueza em TODOS.`},
  ruptura_arterial:{id:'ruptura_arterial',rarity:'Incomum',name:'Ruptura Arterial',type:'physical',cost:1,target:'single',dmg:4,upgDmg:7,consumeBleedMult:2,upgConsumeBleedMult:3,lockedByDefault:true,desc:c=>`Causa <strong>${c.upgraded?7:4}</strong> dano. <strong>Consome</strong> Sangramento do alvo e causa <strong>${c.upgraded?'3x':'2x'}</strong> extra!`},
  implosao_cosmica:{id:'implosao_cosmica',rarity:'Incomum',name:'Implosão Cósmica',type:'aura',cost:2,target:'all',spendBarrierDmgMult:1.25,upgSpendBarrierDmgMult:1.75,minDmg:5,upgMinDmg:8,lockedByDefault:true,desc:c=>`Gasta <strong>TODA</strong> sua Barreira e causa <strong>${c.upgraded?'1.75x':'1.25x'}</strong> dela (mín. ${c.upgraded?8:5}) a TODOS!`},
  drenar_sangue:{id:'drenar_sangue',rarity:'Incomum',name:'Drenar Sangue',type:'physical',cost:1,target:'single',dmg:5,upgDmg:9,refundIfBleedHigh:5,upgRefundIfBleedHigh:4,lockedByDefault:true,desc:c=>`Causa <strong>${c.upgraded?9:5}</strong> dano. Se alvo tiver &ge;${c.upgraded?4:5} Sangramento ou morrer: cura ${c.upgraded?6:4} HP, compra 1${c.upgraded?' e +1 Energia':''}.`},
  pacto_de_ferro:{id:'pacto_de_ferro',rarity:'Incomum',name:'Pacto de Ferro',type:'physical',cost:2,target:'self',block:8,gainStr:1,upgBlock:14,upgStr:3,discountOnDebuff:true,lockedByDefault:true,desc:c=>`+<strong>${c.upgraded?14:8}</strong> Bloqueio e +<strong>${c.upgraded?3:1}</strong> Força. Custa 1 a menos se estiver Fraco/Pulso Quebrado.`},

  // RARAS (3 pts na montagem)
  pressao_abismo:{id:'pressao_abismo',rarity:'Rara',name:'Pressão do Abismo',type:'aura',cost:2,target:'all',barrier:8,reflect:4,vulnAll:1,upgBarrier:14,upgReflect:6,upgVulnAll:3,desc:c=>`Ganha <strong>${c.upgraded?14:8}</strong> Barreira (reflete ${c.upgraded?6:4}) e <strong>${c.upgraded?3:1}</strong> Vulnerável em TODOS.`},
  sede_vinganca:{id:'sede_vinganca',rarity:'Rara',name:'Sede de Vingança',type:'rage',cost:1,target:'single',tensionDmgRatio:.35,upgRatio:.55,spendTension:15,desc:c=>`Gasta 15% Tensão e causa dano igual a <strong>${c.upgraded?'55%':'35%'}</strong> da Tensão que tinha.`},

  // RARAS BLOQUEADAS
  trinchar_carne:{id:'trinchar_carne',rarity:'Rara',name:'Trinchar Carne',type:'physical',cost:2,target:'single',dmg:9,bleed:3,bonusIfBleed:4,upgDmg:14,upgBleed:5,upgBonusIfBleed:7,lockedByDefault:true,desc:c=>`Causa <strong>${c.upgraded?14:9}</strong> dano e <strong>${c.upgraded?5:3}</strong> Sangramento. +${c.upgraded?7:4} se já sangrando.`},
  frenesi_sangue:{id:'frenesi_sangue',rarity:'Rara',name:'Frenesi de Sangue',type:'physical',cost:2,target:'single',dmg:4,hits:3,upgDmg:7,lockedByDefault:true,desc:c=>`Golpeia 3x causando <strong>${c.upgraded?7:4}</strong> de dano físico cada.`},
  sacrificio_carmesim:{id:'sacrificio_carmesim',rarity:'Rara',name:'Sacrifício Carmesim',type:'rage',cost:1,target:'self',hpLoss:6,gainStr:3,tension:20,upgHpLoss:4,upgStr:5,upgTension:30,lockedByDefault:true,desc:c=>`Perca <strong>${c.upgraded?4:6}</strong> HP. Ganha <strong>+${c.upgraded?5:3}</strong> Força e +${c.upgraded?30:20}% Tensão.`},
  furia_incontrolavel:{id:'furia_incontrolavel',rarity:'Rara',name:'Fúria Incontrolável',type:'rage',cost:1,target:'self',hpLoss:5,tension:30,draw:1,upgHpLoss:3,upgTension:45,upgDraw:2,lockedByDefault:true,desc:c=>`Perca <strong>${c.upgraded?3:5}</strong> HP, ganhe <strong>+${c.upgraded?45:30}%</strong> Tensão e compre <strong>${c.upgraded?2:1}</strong> carta(s).`},
  execucao_fria:{id:'execucao_fria',rarity:'Rara',name:'Execução Fria',type:'rage',cost:2,target:'single',dmg:13,healOnKill:5,upgDmg:21,upgHeal:9,lockedByDefault:true,desc:c=>`Causa <strong>${c.upgraded?21:13}</strong> dano. Se abater, cura <strong>${c.upgraded?9:5}</strong> HP e -20% Tensão.`},
  hemorragia_critica:{id:'hemorragia_critica',rarity:'Rara',name:'Hemorragia Crítica',type:'physical',cost:2,target:'single',dmg:6,doubleBleed:true,maxDoubleBleed:10,upgDmg:10,upgMaxDoubleBleed:18,lockedByDefault:true,desc:c=>`Causa <strong>${c.upgraded?10:6}</strong> dano e <strong>DOBRA</strong> Sangramento (máx. +${c.upgraded?18:10}).`},
  eco_do_vazio:{id:'eco_do_vazio',rarity:'Rara',name:'Eco do Vazio',type:'aura',cost:2,target:'single',dmg:4,barrierDmgBonus:true,upgDmg:10,lockedByDefault:true,desc:c=>`Causa dano igual à sua <strong>Barreira atual + ${c.upgraded?10:4}</strong> a um inimigo.`},
  ritual_de_vinganca:{id:'ritual_de_vinganca',rarity:'Rara',name:'Ritual de Vingança',type:'rage',cost:2,target:'single',hpLoss:8,dmg:18,vuln:2,upgHpLoss:5,upgDmg:27,upgVuln:3,lockedByDefault:true,desc:c=>`Perca <strong>${c.upgraded?5:8}</strong> HP. Causa <strong>${c.upgraded?27:18}</strong> de dano e aplica ${c.upgraded?3:2} Vulnerável.`},
  banquete_carmesim:{id:'banquete_carmesim',rarity:'Rara',name:'Banquete Carmesim',type:'physical',cost:1,target:'single',dmg:6,upgDmg:10,healPerBleed:1,upgHealPerBleed:2,maxHealPerBleed:8,upgMaxHealPerBleed:14,exhaustSelf:true,lockedByDefault:true,desc:c=>`Causa <strong>${c.upgraded?10:6}</strong> dano. Cura <strong>${c.upgraded?2:1} HP</strong> por Sangramento no alvo (máx. ${c.upgraded?14:8}). <em>Exaurir</em>.`},
  sifao_astral:{id:'sifao_astral',rarity:'Rara',name:'Sifão Astral',type:'aura',cost:2,target:'self',barrierPerEnemy:3,reflect:4,upgBarrierPerEnemy:5,upgReflect:5,reduceAuraHandCost:1,upgDraw:1,lockedByDefault:true,desc:c=>`+<strong>${c.upgraded?5:3}</strong> Barreira por inimigo vivo. Auras na mão custam <strong>-1</strong> no turno (mín. 1 p/ dano)${c.upgraded?' e compra 1':''}.`},
  explosao_frenetica:{id:'explosao_frenetica',rarity:'Rara',name:'Explosão Frenética',type:'rage',cost:2,target:'single',dmg:5,upgDmg:8,tensionBurstHits:true,lockedByDefault:true,desc:c=>`Gasta até 45% Tensão: golpeia <strong>1x + 1x a cada 15%</strong> (<strong>${c.upgraded?8:5}</strong> dano/golpe).`},
  extase_letal:{id:'extase_letal',rarity:'Rara',name:'Êxtase Letal',type:'rage',cost:1,target:'self',hpLoss:5,upgHpLoss:3,ecstasyBurst:true,exhaustSelf:true,lockedByDefault:true,desc:c=>`Perca <strong>${c.upgraded?3:5}</strong> HP. Se Tensão &ge; 50%: +${c.upgraded?5:3} Força (turno)${c.upgraded?', +1 Energia':''} e compra 2. <em>Exaurir</em>.`},
  singularidade:{id:'singularidade',rarity:'Rara',name:'Singularidade',type:'aura',cost:2,target:'self',barrier:10,reflect:5,upgBarrier:15,upgReflect:7,upgDraw:1,convertBlockToBarrier:true,exhaustSelf:true,lockedByDefault:true,desc:c=>`+<strong>${c.upgraded?15:10}</strong> Barreira e converte Bloqueio físico em Barreira${c.upgraded?' (+ compra 1)':''}. <em>Exaurir</em>.`},

  // ESPECIAIS / VIDA / SUPREMAS / SECRETAS / STATUS
  respiro_sangrento:{id:'respiro_sangrento',rarity:'Vital (5%–10% Fim de Turno)',name:'Respiro Sangrento',type:'vital',cost:0,target:'self',healSelf:7,reduceTension:15,exhaustSelf:true,desc:()=>`<strong>[VIDA]</strong> 5%–10% chance ao fim do turno. Cura <strong>7 HP</strong> e reduz <strong>15%</strong> Tensão. <em>Exaurir</em>.`},
  elixir_carmesim:{id:'elixir_carmesim',rarity:'Vital (5%–10% Fim de Turno)',name:'Elixir Carmesim',type:'vital',cost:0,target:'self',healSelf:5,exhaustSelf:true,desc:()=>`<strong>[VIDA]</strong> 5%–10% chance ao fim do turno. Cura <strong>5 HP</strong> sem reduzir Tensão. <em>Exaurir</em>.`},
  ascensao_cosmica:{id:'ascensao_cosmica',rarity:'Aura Suprema (1,5% • 1x/Turno)',name:'Ascensão Cósmica',type:'supreme',cost:1,target:'self',barrier:22,reflect:8,gainStr:4,gainEnergy:2,draw:2,cureExhaust:true,exhaustSelf:true,desc:()=>`<strong>[SUPREMA • 1x/Turno]</strong> +22 Barreira (reflete 8), +4 Força, +2 Energia, limpa Exaustão e compra 2. <em>Exaurir</em>.`},
  julgamento_estelar:{id:'julgamento_estelar',rarity:'Aura Suprema (1,5% • 1x/Turno)',name:'Julgamento Estelar',type:'supreme',cost:1,target:'all',barrier:12,reflect:7,gainStr:3,vulnAll:2,bleed:4,dmg:14,exhaustSelf:true,desc:()=>`<strong>[SUPREMA • 1x/Turno]</strong> 14 dano, 2 Vuln e 4 Sangramento em TODOS, +12 Barreira e +3 Força. <em>Exaurir</em>.`},
  colapso_estelar:{id:'colapso_estelar',rarity:'Aura Suprema (1,5% • 1x/Turno)',name:'Colapso Estelar',type:'supreme',cost:1,target:'all',dmg:16,ignoreShield:true,weakAll:2,vulnAll:2,barrier:10,reflect:7,exhaustSelf:true,desc:()=>`<strong>[SUPREMA • 1x/Turno]</strong> 16 dano (ignora escudo), 2 Fraqueza e 2 Vuln em TODOS, +10 Barreira. <em>Exaurir</em>.`},
  cuther_meater:{id:'cuther_meater',rarity:'Secreta / Limit Break',name:'CUTHER MEATER',type:'rage',cost:1,target:'all',dmg:22,ignoreShield:true,destroyDefenses:true,bleed:4,exhaustSelf:true,desc:()=>`<strong>[SECRETA]</strong> <strong>22</strong> dano ignorando escudo, destrói defesas e aplica <strong>4</strong> Sangramento em TODOS. <em>Exaurir</em>.`},
  pulso_quebrado:{id:'pulso_quebrado',rarity:'Status (Debuff)',name:'Pulso Quebrado',type:'status',cost:1,target:'self',exhaustSelf:true,isDebuff:true,desc:()=>`Na mão: ataques físicos causam <strong>-2</strong> de dano. Custa 1 para Exaurir.`},

  // EXPANSÃO — 10 CARTAS DOS TRÊS CAPÍTULOS
  sutura_de_guerra:{id:'sutura_de_guerra',rarity:'Incomum',name:'Sutura de Guerra',type:'physical',build:'sangue',cost:1,target:'self',block:7,healSelf:3,upgBlock:11,upgHealSelf:5,exhaustSelf:true,lockedByDefault:true,fragmentCost:12,chapterRequired:1,desc:c=>`Ganha <strong>${c.upgraded?11:7}</strong> Bloqueio e cura <strong>${c.upgraded?5:3}</strong> HP. <em>Exaurir</em>.`},
  talho_persistente:{id:'talho_persistente',rarity:'Incomum',name:'Talho Persistente',type:'physical',build:'sangue',cost:2,target:'single',dmg:7,bleed:3,upgDmg:11,upgBleed:5,lockedByDefault:true,fragmentCost:16,chapterRequired:1,desc:c=>`Causa <strong>${c.upgraded?11:7}</strong> dano e aplica <strong>${c.upgraded?5:3}</strong> Sangramento.`},
  pulso_de_cacador:{id:'pulso_de_cacador',rarity:'Incomum',name:'Pulso de Caçador',type:'rage',build:'sangue',cost:1,target:'single',dmg:5,healOnKill:4,upgDmg:8,upgHeal:7,lockedByDefault:true,fragmentCost:20,chapterRequired:1,desc:c=>`Causa <strong>${c.upgraded?8:5}</strong> dano. Se abater o alvo, cura <strong>${c.upgraded?7:4}</strong> HP.`},
  prisma_defensivo:{id:'prisma_defensivo',rarity:'Incomum',name:'Prisma Defensivo',type:'aura',build:'aura',cost:1,target:'self',barrier:6,reflect:3,upgBarrier:10,upgReflect:5,lockedByDefault:true,fragmentCost:24,chapterRequired:2,desc:c=>`Ganha <strong>${c.upgraded?10:6}</strong> Barreira e reflete <strong>${c.upgraded?5:3}</strong> dano.`},
  corte_de_fase:{id:'corte_de_fase',rarity:'Incomum',name:'Corte de Fase',type:'aura',build:'aura',cost:2,target:'single',dmg:8,upgDmg:13,barrier:4,upgBarrier:7,lockedByDefault:true,fragmentCost:28,chapterRequired:2,desc:c=>`Causa <strong>${c.upgraded?13:8}</strong> dano e ganha <strong>${c.upgraded?7:4}</strong> Barreira.`},
  sobrecarga_azul:{id:'sobrecarga_azul',rarity:'Rara',name:'Sobrecarga Azul',type:'aura',build:'aura',cost:1,target:'self',barrier:10,reflect:4,gainEnergy:1,upgBarrier:15,upgReflect:6,upgGainEnergy:2,exhaustSelf:true,lockedByDefault:true,fragmentCost:34,chapterRequired:2,desc:c=>`Ganha <strong>${c.upgraded?15:10}</strong> Barreira (reflete ${c.upgraded?6:4}) e +${c.upgraded?2:1} Energia. <em>Exaurir</em>.`},
  ruptura_nexus:{id:'ruptura_nexus',rarity:'Rara',name:'Ruptura NEXUS',type:'physical',build:'sangue',cost:2,target:'all',dmg:7,bleed:2,ignoreShield:true,upgDmg:10,upgBleed:4,lockedByDefault:true,fragmentCost:38,chapterRequired:3,desc:c=>`Causa <strong>${c.upgraded?10:7}</strong> dano (<strong>ignora Bloq.</strong>) e aplica <strong>${c.upgraded?4:2}</strong> Sangramento a TODOS.`},
  eclipse_interno:{id:'eclipse_interno',rarity:'Rara',name:'Eclipse Interno',type:'aura',build:'aura',cost:2,target:'all',dmg:7,barrier:6,reflect:3,upgDmg:10,upgBarrier:10,upgReflect:5,lockedByDefault:true,fragmentCost:42,chapterRequired:3,desc:c=>`Causa <strong>${c.upgraded?10:7}</strong> dano a TODOS e ganha <strong>${c.upgraded?10:6}</strong> Barreira.`},
  ultima_advertencia:{id:'ultima_advertencia',rarity:'Rara',name:'Última Advertência',type:'rage',build:'raiva',cost:1,target:'self',hpLoss:4,tension:25,gainStr:2,upgHpLoss:2,upgTension:35,upgStr:3,upgDraw:1,lockedByDefault:true,fragmentCost:46,chapterRequired:3,desc:c=>`Perca <strong>${c.upgraded?2:4}</strong> HP, ganhe ${c.upgraded?35:25}% Tensão e +${c.upgraded?3:2} Força${c.upgraded?' e compre 1':''}.`},
  protocolo_zero:{id:'protocolo_zero',rarity:'Rara',name:'Protocolo Zero',type:'rage',build:'raiva',cost:2,target:'single',dmg:10,vuln:2,weak:1,upgDmg:15,upgVuln:3,upgWeak:2,lockedByDefault:true,fragmentCost:50,chapterRequired:3,desc:c=>`Causa <strong>${c.upgraded?15:10}</strong> dano, aplica ${c.upgraded?3:2} Vulnerável e ${c.upgraded?2:1} Fraqueza.`}
};

// Guarda raridades originais para o cheat ALEATORIO e restauracao no RESET
const ORIG_CARD_RARITIES={};
Object.values(CARD_DB).forEach(c=>{ORIG_CARD_RARITIES[c.id]=c.rarity});

const SUPREME_CARD_IDS=['ascensao_cosmica','julgamento_estelar','colapso_estelar'];

const REWARD_POOL_IDS=[
  'campo_estatico','corte_nebular','lamina_espelhada','estilhaco_cosmico','pressao_abismo','distorcao_espacial',
  'pulso_gravitacional','trinchar_carne','arremesso_cutelo','aparar_sombrio','golpe_dilacerante','frenesi_sangue',
  'postura_inabalavel','sacrificio_carmesim','execucao_fria','impeto_sombrio','sede_vinganca','corte_orbital',
  'sede_de_sangue','hemorragia_critica','estalo_cosmico','manto_nebuloso','furia_incontrolavel','laceracao_dupla',
  'eco_do_vazio','ritual_de_vinganca','guarda_de_aco','chuva_laminas','ruptura_arterial','implosao_cosmica',
  'pulso_adrenalina','banquete_carmesim','sifao_astral','explosao_frenetica',
  'corte_cirurgico','muralha_cosmica','frenesi_contido','prisma_astral','onda_de_choque',
  'sutura_de_guerra','talho_persistente','pulso_de_cacador','prisma_defensivo','corte_de_fase','sobrecarga_azul','ruptura_nexus','eclipse_interno','ultima_advertencia','protocolo_zero',
  'drenar_sangue','pacto_de_ferro','extase_letal','singularidade'
];

const DECK_PRESETS={
  sangue:{
    label:'Açougueiro (Sangue)',
    deck:['corte_cutelo','corte_cutelo','investida_brutal','investida_brutal','golpe_dilacerante','atadura_apertada','sede_de_sangue'],
    inv:['corte_cirurgico']
  },
  aura:{
    label:'Véu Estelar (Aura)',
    deck:['despertar_aura','campo_estatico','muralha_cosmica','estilhaco_cosmico','corte_cutelo','corte_cutelo','distorcao_espacial'],
    inv:['pulso_gravitacional']
  },
  raiva:{
    label:'Fúria Rubra (Raiva)',
    deck:['raiva_contida','olhar_assassino','frenesi_contido','corte_cutelo','investida_brutal','atadura_apertada','sede_vinganca'],
    inv:['onda_de_choque']
  },
  equilibrado:{
    label:'Equilibrado (Híbrido)',
    deck:['corte_cutelo','investida_brutal','atadura_apertada','despertar_aura','campo_estatico','olhar_assassino','estilhaco_cosmico'],
    inv:['postura_inabalavel']
  }
};

const RELIC_DB={
  lamina_sanguessuga:{id:'lamina_sanguessuga',build:'sangue',tier:'comum',name:'Lâmina Sanguessuga',icon:'blood',desc:'Sangramento NÃO diminui (máx. 15) e ataques de Cutelo causam +2 dano em alvos sangrando.'},
  cutelo_cego:{id:'cutelo_cego',build:'sangue',tier:'comum',name:'Cutelo Cego',icon:'cleaver',desc:'[TROCA] Ataques físicos aplicam +2 Sangramento, mas causam -1 de dano direto.'},
  sede_rubra:{id:'sede_rubra',build:'sangue',tier:'comum',name:'Sede Rubra',icon:'heart',desc:'Execuções em Cadeia curam +4 HP e aplicam 2 Sangramento em todos os outros inimigos.'},
  nucleo_nebular:{id:'nucleo_nebular',build:'aura',tier:'comum',name:'Núcleo Nebular',icon:'aura',desc:'Inicia combates com +6 Barreira (decai só 25%). Absorver um ataque inteiro dá +10% Tensão.'},
  fragmento_estelar:{id:'fragmento_estelar',build:'aura',tier:'comum',name:'Fragmento Estelar',icon:'star',desc:'A 1ª carta de Aura por turno custa -1 Energia (mín. 1 se causar dano); jogar 2+ Auras dá +4 Bloqueio.'},
  espelho_cosmico:{id:'espelho_cosmico',build:'aura',tier:'comum',name:'Espelho Cósmico',icon:'mirror',desc:'Barreira reflete o DOBRO (máx. 8 por ataque, também corpo a corpo) e destrói 2 Bloqueio do atacante.'},
  relogio_quebrado:{id:'relogio_quebrado',build:'raiva',tier:'comum',name:'Relógio Quebrado',icon:'clock',desc:'Inicia com +30% Tensão. Fim do turno sem sofrer dano de inimigos dá +10% Tensão (se sofrer, +2 Força próx. turno).'},
  ataduras_ensanguentadas:{id:'ataduras_ensanguentadas',build:'raiva',tier:'comum',name:'Ataduras Ensanguentadas',icon:'bandage',desc:'Perder HP no seu turno (Forçar Aura/Raiva) dá +2 Força permanente e +3 Bloqueio (1x/turno).'},
  adrenalina_letal:{id:'adrenalina_letal',build:'raiva',tier:'comum',name:'Adrenalina Letal',icon:'fire',desc:'[TROCA] Com 50%+ Tensão, ataques causam +4 de dano, mas cartas de Bloqueio dão -2 Bloqueio.'},

  pacto_vampirico:{id:'pacto_vampirico',build:'sangue',tier:'rara',name:'Pacto Vampírico',icon:'blood',desc:'[MUDA REGRA] Forçar Aura custa 5 HP fixo. Abater após Forçar Aura no turno cura +5 HP e dá +1 Energia!'},
  corpo_etero:{id:'corpo_etero',build:'aura',tier:'rara',name:'Coração Etéreo',icon:'aura',desc:'[MUDA REGRA] Sua Barreira NUNCA decai (+4 Reflexão, máx. 30 Barreira), mas você NÃO pode ganhar Bloqueio físico.'},
  lanca_sangrenta:{id:'lanca_sangrenta',build:'sangue',tier:'rara',lockedByDefault:true,name:'Lâmina Hemorrágica',icon:'cleaver',desc:'[MUDA REGRA] Sangramento causa dano imediato ao aplicar e Execução sobe para 45% HP; Aura dá 60% de Barreira.'},
  furia_cega:{id:'furia_cega',build:'raiva',tier:'rara',lockedByDefault:true,name:'Fúria Cega',icon:'fire',desc:'[MUDA REGRA] +1 Energia máx. e +3 dano, mas não libera Tensão aos 50% e sofre 2 HP por turno com 75%+ Tensão.'},
  coracao_do_vazio:{id:'coracao_do_vazio',build:'aura',tier:'rara',lockedByDefault:true,name:'Coração do Vazio',icon:'void',desc:'[MUDA REGRA] Energia máxima cai para 2, MAS compra 6 cartas/turno (limite 10 na mão) e +1 carta no Turno 1!'}
};

const LIST_TARGETS_BY_CHAPTER={
  1:[
    {id:'list_1',step:0,name:'1. VANCE & GUARDA DO PORTÃO',role:'Primeira Linha — Paragem 1',clue:'Entre os destroços do portão, você encontra o crachá rasgado dela. Os guardas riram antes de cair: "Ela correu para a Ala Leste quando os alarmes tocaram."'},
    {id:'list_2',step:2,name:'2. KADE & A VIGILÂNCIA',role:'Vigilância — Paragem 3',clue:'Na câmera quebrada da ala, uma gravação curta: ela tentou travar a porta da passarela antes de ser arrastada para dentro do Bloco Blindado.'},
    {id:'list_3',step:7,name:'3. TLL-JITT, O CARCEREIRO',role:'Bloco Blindado — Paragem 8',clue:'No bolso do colosso há um bilhete manchado de óleo com a assinatura de FINN: "Tranque a garota no Setor 9. Sem testemunhas na cobertura."'},
    {id:'list_4',step:9,name:'4. FINN, O MANDANTE',role:'Cobertura Final — Paragem 10',clue:'Finn caiu de joelhos. Antes do último corte, ele confessou: ela foi levada para o Arquivo Central no Setor 9... e ainda há outros nomes acima dele.'}
  ],
  2:[
    {id:'list_2_1',step:0,name:'1. PROTOCOLO DE INCINERAÇÃO',role:'Acesso de Serviço — Paragem 1',clue:'Os Drones Arquivistas tentavam destruir as fichas médicas do Setor 9. Entre as cinzas ainda quentes surge o código de transferência de Lia: Subnível B.'},
    {id:'list_2_2',step:2,name:'2. REGISTO DO TERMINAL LESTE',role:'Arquivo de Dados — Paragem 3',clue:'Um log recuperado revela que Lia travou as portas com um cartão médico de emergência antes de ser arrastada às pressas para a ala de contenção.'},
    {id:'list_2_3',step:7,name:'3. GUARDIÃO-09, A CONTENÇÃO',role:'Núcleo de Contenção — Paragem 8',clue:'A caixa-preta da unidade confirma: "Amostra feminina transferida com vida para o Projeto NEXUS. Ordem direta do Diretor Vorne."'},
    {id:'list_2_4',step:9,name:'4. DIRETOR VORNE',role:'Gabinete de Vorne — Paragem 10',clue:'Vorne tombou atrás da mesa blindada: "Você acha que ela é uma vítima comum? O sangue dela estabiliza o núcleo... nós já a levamos para a Origem!"'}
  ],
  3:[
    {id:'list_3_1',step:0,name:'1. CÂMARA DE SÍNTESE',role:'Elevador Subterrâneo — Paragem 1',clue:'Nos tanques rachados há anotações sobre o primeiro catalisador de Aura Cósmica — o mesmo que envolve seu cutelo desde a noite em que apagaram sua ficha.'},
    {id:'list_3_2',step:2,name:'2. ARQUIVO DE COBAIAS',role:'Corredor de Memórias — Paragem 3',clue:'Fitas magnéticas mostram Lia invadindo os registros médicos antes da troca de turno: ela não fugiu — ela voltou para descobrir o que fizeram com você.'},
    {id:'list_3_3',step:7,name:'3. MIMIC — REFLEXO DA LÂMINA',role:'Câmara de Adaptação — Paragem 8',clue:'Ao abater a entidade que imitava seus golpes, o visor da câmara alerta: "Transferência prioritária concluída — Comboio rumo à Instalação Externa (Setor Zero)."'},
    {id:'list_3_4',step:9,name:'4. O PROTÓTIPO & TRANSMISSÃO',role:'Núcleo NEXUS — Paragem 10',clue:'Com o núcleo destruído, o rádio capta a voz de Lia, ofegante mas viva: "Se estiver me ouvindo... não pare agora. Me levaram para o Setor Zero!"'}
  ]
};
const THE_LIST_TARGETS=LIST_TARGETS_BY_CHAPTER[1];

const ENEMY_CLASS_INFO={
  'Comum':{cls:'cls-comum',order:1},
  'Incomum':{cls:'cls-incomum',order:2},
  'Apoio':{cls:'cls-apoio',order:3},
  'Especialista':{cls:'cls-especialista',order:4},
  'Mini Elite':{cls:'cls-mini-elite',order:5},
  'Elite':{cls:'cls-elite',order:6},
  'Secreto':{cls:'cls-secreto',order:7},
  'Boss':{cls:'cls-boss',order:8}
};

const ENEMY_NAMES={
  patrol:'Patrulha',shooter:'Atirador',brute:'Brutamontes',
  assassin:'Assassino',zealot:'Zelote',lacerator:'Retalhador',
  coward:'Covarde',shielder:'Escudeiro',medic:'Médico',saboteur:'Sabotador',
  sniper:'Sniper Laser',pyro:'Incendiário',shock_trooper:'Choque',
  warden:'Carcereiro',executioner:'Carrasco',
  giant:'TLL-JITT',cyborg_hound:'K-9X',guardian09:'GUARDIÃO-09',mimic:'MIMIC',archivist_drone:'Drone Arquivista',nexus_husk:'Carcaça NEXUS',
  reaper_zero:'Sujeito-0',crimson_twin:'Sombra Setor 9',
  vorne:'DIRETOR VORNE',prototype:'O PROTÓTIPO',finn:'FINN'
};

const ENEMIES_COMPENDIUM=[
  {kind:'patrol',enemyClass:'Comum',name:'Guarda de Patrulha',tier:'Comum • 18–20 HP',desc:'Alterna golpes de cassetete (6-7 dano) e guarda (+6 Bloqueio). Pressione antes que suba o escudo.',chapters:[1,2]},
  {kind:'shooter',enemyClass:'Comum',name:'Guarda Atirador',tier:'Comum • 16–18 HP',desc:'Ataca à distância (7-8 dano) e ocasionalmente anuncia um Disparo Carregado (11 dano) no turno seguinte.',chapters:[1]},
  {kind:'brute',enemyClass:'Comum',name:'Brutamontes do Portão',tier:'Comum • 23–25 HP',desc:'Pesado e lento: ergue a clava (+6 Bloq.) e depois desfere um golpe esmagador (10 dano).',chapters:[1]},
  {kind:'archivist_drone',enemyClass:'Comum',name:'Drone Arquivista',tier:'Comum • 18 HP',desc:'Unidade automática de vigilância documental. Alterna pulsos de dados à distância com marcação do alvo, aplicando Vulnerável.',chapters:[2,3]},

  {kind:'assassin',enemyClass:'Incomum',name:'Assassino da Névoa',tier:'Incomum • 17–20 HP',desc:'Ganha +9 Bloqueio/+2 Força na névoa e aplica Fraqueza no Butcher (-25% dano).',chapters:[1]},
  {kind:'zealot',enemyClass:'Incomum',name:'Zelote Frenético',tier:'Incomum • 19–22 HP',desc:'Se terminar o turno sem sofrer ataque direto seu, ganha +2 Força! Ataques diretos interrompem o frenesi.',chapters:[1]},
  {kind:'lacerator',enemyClass:'Incomum',name:'Retalhador Sombrio',tier:'Incomum • 19–22 HP',desc:'Lâmina Serrilhada (+1 Força ao sofrer ataque físico) e Corte Perfurante que ignora metade do seu Bloqueio!',chapters:[1,2,3]},
  {kind:'nexus_husk',enemyClass:'Incomum',name:'Carcaça NEXUS',tier:'Incomum • 22 HP',desc:'Restos de um ensaio biológico. Ataca duas vezes com garras instáveis e regenera a estrutura para ganhar Bloqueio.',chapters:[3]},

  {kind:'coward',enemyClass:'Apoio',name:'Guarda Covarde',tier:'Apoio • 14–16 HP',desc:'Não causa dano direto. Foge em 2 turnos; se escapar, ativa "Base em Alerta" (+1 inimigo em Elites e Boss).',chapters:[1,2]},
  {kind:'shielder',enemyClass:'Apoio',name:'Escudeiro Tático',tier:'Apoio • 22–25 HP',desc:'Não causa dano direto. Protege TODO o esquadrão (+7 Bloqueio) e fortalece aliados (+4 Bloq, +2 Força).',chapters:[1,2,3]},
  {kind:'medic',enemyClass:'Apoio',name:'Médico de Campo',tier:'Apoio • 17–19 HP',desc:'Não causa dano direto. Cura +8 HP do aliado mais ferido e limpa Sangramento, ou injeta +3 Força. Foge se ficar sozinho.',chapters:[1,2]},
  {kind:'saboteur',enemyClass:'Apoio',name:'Sabotador de Rádio',tier:'Apoio • 16–18 HP',desc:'Não causa dano direto. Aplica Fraqueza/Vulnerável, eleva sua Tensão e embaralha Pulso Quebrado no seu deck.',chapters:[1,2,3]},

  {kind:'sniper',enemyClass:'Especialista',name:'Franco-Atirador Laser',tier:'Especialista • 18–21 HP',desc:'Mira Laser (+Vuln e +2 Força) e Tiro Perfurante (9 dano à distância que IGNORA Bloqueio físico!).',chapters:[1,2,3]},
  {kind:'pyro',enemyClass:'Especialista',name:'Incendiário Químico',tier:'Especialista • 20–23 HP',desc:'Coquetel (+Vuln e +15% Tensão) e Nuvem Tóxica que aplica 2 turnos de Contaminação (3 dano/turno).',chapters:[1,2]},
  {kind:'shock_trooper',enemyClass:'Especialista',name:'Soldado de Choque',tier:'Especialista • 21–24 HP',desc:'Arco Elétrico drena até 6 da sua Barreira Cósmica; Bastão Taser causa 8 dano + 1 Fraqueza se ferir sua vida.',chapters:[1,2,3]},

  {kind:'warden',enemyClass:'Mini Elite',name:'Carcereiro Blindado',tier:'Mini Elite • 45–50 HP',desc:'Alterna Blindagem (+10 Bloq/+2 For), Correntes (9 dano + Fraq.) e Sentença (14 dano).',chapters:[1,2,3]},
  {kind:'executioner',enemyClass:'Mini Elite',name:'Carrasco do Subsolo',tier:'Mini Elite • 45–49 HP',desc:'Gancho (8 dano + Pulso Quebrado), Intimidação (2 Vuln + 6 Bloq.) e Sede de Execução (16 dano se HP < 60%).',chapters:[1,2]},

  {kind:'giant',enemyClass:'Elite',name:'TLL-JITT',tier:'Elite Fixo (Cap. 1 • Paragem 8) • 55–60 HP',desc:'Agarrão (7 dano + Pulso Quebrado), Blindagem (+10 Bloq/+2 For) e Esmagar (14 dano). Aos 50% HP libera Impacto Sísmico!',chapters:[1]},
  {kind:'cyborg_hound',enemyClass:'Elite',name:'Cão-Cibernético K-9X',tier:'Elite Opcional (Paragem 9B) • 48–52 HP',desc:'Mordida Dupla (6x2), Modo Caça (+3 Força/+8 Bloq) e Salto Predatório (13 dano + 1 Vuln).',chapters:[1,2]},
  {kind:'guardian09',enemyClass:'Elite',name:'GUARDIÃO-09',tier:'Elite do Arquivo (Cap. 2/3) • 68 HP',desc:'Unidade de contenção do Setor 9. Analisa o alvo, aplica Vulnerável, desfere marteladas de 14 dano e ativa lockdown. Fase 2: +3 Força e Sentença (19 dano).',chapters:[2,3]},
  {kind:'mimic',enemyClass:'Elite',name:'MIMIC',tier:'Elite NEXUS (Cap. 3 • Paragem 8) • 72 HP',desc:'Imita padrões de combate: copia ataques duplos, adapta-se com Bloqueio/Força e drena Barreira. Fase 2: executa três impactos consecutivos.',chapters:[3]},

  {kind:'reaper_zero',enemyClass:'Secreto',name:'Sujeito-0: O Ceifador Pálido',tier:'SECRETO (~3,5%) • 84 HP',desc:'Quase nível Boss! Inicia com 12 Bloq, ganha +3 Força aos 50% HP e ignora 50% de Bloqueio. Recompensa máxima ao derrotar!',chapters:[1,2,3]},
  {kind:'crimson_twin',enemyClass:'Secreto',name:'A Sombra do Setor 9',tier:'SECRETO (~3,5%) • 78 HP',desc:'Experimento instável de Aura! Cria +12 Bloq/+2 Força e ataca drenando Barreira ou lançando estilhaços. Recompensa máxima!',chapters:[1,2,3]},

  {kind:'finn',enemyClass:'Boss',name:'FINN (Alvo da Lista)',tier:'Boss Fixo (Cap. 1 • Paragem 10) • 100–105 HP',desc:'Inicia com 16 Bloqueio. Aos 50% HP entra na Fase 2 (+2 Força, +8 Bloq. e Execução Fria anunciada). Aos 15% HP entra no Interrogatório.',chapters:[1]},
  {kind:'vorne',enemyClass:'Boss',name:'DIRETOR VORNE',tier:'Boss Fixo (Cap. 2 • Paragem 10) • 145 HP',desc:'Inicia com 20 Bloqueio. Combina Ordens de Supressão, Tiros de Precisão e Lockdown. Na Fase 2 (+2 For, +10 Bloq) dispara rajadas perfurantes e golpes duplos.',chapters:[2]},
  {kind:'prototype',enemyClass:'Boss',name:'O PROTÓTIPO',tier:'Boss Fixo (Cap. 3 • Paragem 10) • 175 HP',desc:'Inicia com 24 Bloqueio. Carrega o Núcleo NEXUS (+3 For), fratura sua mente com Vulnerável e drena Barreira. Na Fase 2 libera Sobrecarga 3x e Lâminas Adaptativas.',chapters:[3]}
];

const COMBAT_MODIFIERS=[
  {id:'no_force',type:'objective',text:'OBJETIVO: Vença sem usar Forçar Aura (+25 Créditos)'},
  {id:'fast_kill',type:'objective',text:'OBJETIVO: Abata o 1º inimigo até o Turno 3 (+20 Créditos)'},
  {id:'survive_3',type:'objective',text:'OBJETIVO: Sobreviva até o Turno 3 mantendo &ge;50% HP (+10 HP pós-luta)'},
  {id:'heavy_mist',type:'modifier',text:'SALA — Neblina Densa: Barreira inicial reduzida em 25% (+15 Créditos ao vencer)'}
];

const MAP_COLS=[
  [
    {id:'1A',name:'1A. Portão Sul',type:'Combate Inicial',icon:'sword',step:0,enemiesTxt:'Patrulha + Atirador',next:['2A','2B']},
    {id:'1B',name:'1B. Doca de Carga',type:'Flanco Sombrio',icon:'cleaver',step:0,enemiesTxt:'Brutamontes + Patrulha',next:['2A','2B']}
  ]
];

const MEMORY_ARCHIVE=[
  {id:'mem_1',cost:20,title:'Memória I — O Crachá de Lia',text:'Antes da invasão, Lia trabalhava nos arquivos médicos do complexo. Ela descobriu a lista de experimentos e tentou copiar os dados antes do turno da noite.'},
  {id:'mem_2',cost:75,title:'Memória II — A Noite do Alarme',text:'Quando os alarmes dispararam no Portão Sul, Lia não correu para fora — voltou para apagar seu rastro no Terminal Leste. Foi ali que os guardas de Finn a cercaram.'},
  {id:'mem_3',cost:160,title:'Memória III — Projeto Véu Violeta',text:'A Aura Cósmica que rasga o ar ao redor do seu cutelo não nasceu de raiva comum: foi o mesmo catalisador que o Setor 9 testou em você antes de apagarem sua ficha.'},
  {id:'mem_4',cost:270,title:'Memória IV — O Bilhete do Setor 9',text:'Finn era apenas o cão de guarda da superfície. As ordens vinham de baixo do elevador blindado: "Silenciem a arquivista até a auditoria."'},
  {id:'mem_5',cost:400,title:'Memória V — A Última Promessa',text:'"Se eu não sair antes da troca de turno, não tente me resgatar de mãos vazias." Por isso o Butcher nunca mais soltou o cutelo.'}
];

const META_UNLOCKS=[
  {id:'u_card_corte_neb',type:'card',targetId:'corte_nebular',points:12,label:'Incomum: Corte Nebular (Aura)'},
  {id:'u_card_sutura',type:'card',targetId:'sutura_de_guerra',points:12,chapterRequired:1,label:'Cap. 1 • Incomum: Sutura de Guerra (Sangue)'},
  {id:'u_card_talho',type:'card',targetId:'talho_persistente',points:16,chapterRequired:1,label:'Cap. 1 • Incomum: Talho Persistente (Sangue)'},
  {id:'u_mem_1',type:'memory',targetId:'mem_1',points:20,label:'Memória I: O Crachá de Lia'},
  {id:'u_card_cacador',type:'card',targetId:'pulso_de_cacador',points:20,chapterRequired:1,label:'Cap. 1 • Incomum: Pulso de Caçador (Sangue)'},
  {id:'u_card_prisma_def',type:'card',targetId:'prisma_defensivo',points:24,chapterRequired:2,label:'Cap. 2 • Incomum: Prisma Defensivo (Aura)'},
  {id:'u_card_corte_fase',type:'card',targetId:'corte_de_fase',points:28,chapterRequired:2,label:'Cap. 2 • Incomum: Corte de Fase (Aura)'},
  {id:'u_card_lamina_esp',type:'card',targetId:'lamina_espelhada',points:32,label:'Incomum: Lâmina Espelhada (Aura)'},
  {id:'u_card_sobrecarga',type:'card',targetId:'sobrecarga_azul',points:34,chapterRequired:2,label:'Cap. 2 • Rara: Sobrecarga Azul (Aura)'},
  {id:'u_card_ruptura_nex',type:'card',targetId:'ruptura_nexus',points:38,chapterRequired:3,label:'Cap. 3 • Rara: Ruptura NEXUS (Sangue)'},
  {id:'u_card_eclipse',type:'card',targetId:'eclipse_interno',points:42,chapterRequired:3,label:'Cap. 3 • Rara: Eclipse Interno (Aura)'},
  {id:'u_card_drenar',type:'card',targetId:'drenar_sangue',points:45,label:'Incomum: Drenar Sangue (Sangue)'},
  {id:'u_card_ultima_adv',type:'card',targetId:'ultima_advertencia',points:46,chapterRequired:3,label:'Cap. 3 • Rara: Última Advertência (Raiva)'},
  {id:'u_card_proto_zero',type:'card',targetId:'protocolo_zero',points:50,chapterRequired:3,label:'Cap. 3 • Rara: Protocolo Zero (Raiva)'},
  {id:'u_card_manto',type:'card',targetId:'manto_nebuloso',points:60,label:'Incomum: Manto Nebuloso (Aura)'},
  {id:'u_mem_2',type:'memory',targetId:'mem_2',points:75,label:'Memória II: A Noite do Alarme'},
  {id:'u_card_ruptura',type:'card',targetId:'ruptura_arterial',points:90,label:'Incomum: Ruptura Arterial (Sangue)'},
  {id:'u_card_implosao',type:'card',targetId:'implosao_cosmica',points:105,label:'Incomum: Implosão Cósmica (Aura)'},
  {id:'u_card_pacto',type:'card',targetId:'pacto_de_ferro',points:120,label:'Incomum: Pacto de Ferro (Sangue)'},
  {id:'u_relic_lanca',type:'relic',targetId:'lanca_sangrenta',points:140,label:'Relíquia Rara: Lâmina Hemorrágica'},
  {id:'u_mem_3',type:'memory',targetId:'mem_3',points:160,label:'Memória III: Projeto Véu Violeta'},
  {id:'u_card_trinchar',type:'card',targetId:'trinchar_carne',points:175,label:'Rara: Trinchar Carne (Sangue)'},
  {id:'u_card_frenesi_s',type:'card',targetId:'frenesi_sangue',points:190,label:'Rara: Frenesi de Sangue (Sangue)'},
  {id:'u_card_sacrificio',type:'card',targetId:'sacrificio_carmesim',points:205,label:'Rara: Sacrifício Carmesim (Raiva)'},
  {id:'u_card_furia_inc',type:'card',targetId:'furia_incontrolavel',points:220,label:'Rara: Fúria Incontrolável (Raiva)'},
  {id:'u_card_banquete',type:'card',targetId:'banquete_carmesim',points:235,label:'Rara: Banquete Carmesim (Sangue)'},
  {id:'u_card_hemorragia',type:'card',targetId:'hemorragia_critica',points:250,label:'Rara: Hemorragia Crítica (Sangue)'},
  {id:'u_mem_4',type:'memory',targetId:'mem_4',points:270,label:'Memória IV: O Bilhete do Setor 9'},
  {id:'u_card_sifao',type:'card',targetId:'sifao_astral',points:285,label:'Rara: Sifão Astral (Aura)'},
  {id:'u_card_eco',type:'card',targetId:'eco_do_vazio',points:300,label:'Rara: Eco do Vazio (Aura)'},
  {id:'u_card_execucao',type:'card',targetId:'execucao_fria',points:315,label:'Rara: Execução Fria (Raiva)'},
  {id:'u_relic_furia',type:'relic',targetId:'furia_cega',points:330,label:'Relíquia Rara: Fúria Cega'},
  {id:'u_card_explosao',type:'card',targetId:'explosao_frenetica',points:345,label:'Rara: Explosão Frenética (Raiva)'},
  {id:'u_card_extase',type:'card',targetId:'extase_letal',points:360,label:'Rara: Êxtase Letal (Raiva)'},
  {id:'u_card_singular',type:'card',targetId:'singularidade',points:372,label:'Rara: Singularidade (Aura)'},
  {id:'u_relic_vazio',type:'relic',targetId:'coracao_do_vazio',points:384,label:'Relíquia Rara: Coração do Vazio'},
  {id:'u_card_ritual',type:'card',targetId:'ritual_de_vinganca',points:392,label:'Rara: Ritual de Vingança (Raiva)'},
  {id:'u_mem_5',type:'memory',targetId:'mem_5',points:400,label:'Memória V: A Última Promessa'}
];

const ACHIEVEMENTS=[
  {id:'first_victory',name:'Primeiro Corte',desc:'Concluir o Capítulo 1 pela primeira vez.',icon:'🏆',check:m=>m.chapterWins[1]>=1},
  {id:'blood_preset',name:'Açougueiro',desc:'Vencer uma run com o preset Sangue.',icon:'🩸',check:m=>m.presetWins.sangue>=1},
  {id:'aura_preset',name:'Véu Estelar',desc:'Vencer uma run com o preset Aura.',icon:'✦',check:m=>m.presetWins.aura>=1},
  {id:'rage_preset',name:'Fúria Incontrolável',desc:'Vencer uma run com o preset Raiva.',icon:'🔥',check:m=>m.presetWins.raiva>=1},
  {id:'balanced_preset',name:'Equilíbrio Perfeito',desc:'Vencer uma run com o preset Equilibrado.',icon:'⚔️',check:m=>m.presetWins.equilibrado>=1},
  {id:'flawless_boss',name:'Sem um Arranhão',desc:'Derrotar um Boss sem sofrer dano direto dele.',icon:'🛡️',check:m=>m.flawlessBosses>=1},
  {id:'collector',name:'Colecionador',desc:'Desbloquear todas as cartas disponíveis nos 3 capítulos.',icon:'🃏',check:m=>m.allCardsUnlocked===true},
  {id:'relentless',name:'Implacável',desc:'Vencer uma run sem utilizar Forçar Aura.',icon:'⚡',check:m=>m.noForceWins>=1},
  {id:'arquivo_central',name:'A Verdade no Arquivo',desc:'Concluir o Capítulo 2 e descobrir a transferência de Lia.',icon:'💾',check:m=>m.chapterWins[2]>=1},
  {id:'nexus_origin',name:'Origem Desvendada',desc:'Concluir o Capítulo 3 e interceptar a transmissão de Lia.',icon:'🌌',check:m=>m.chapter3Wins>=1},
  {id:'sem_ferimentos',name:'Intocável',desc:'Concluir um capítulo sem sofrer dano de inimigos durante a run.',icon:'❤️',check:m=>m.noDamageWins>=1},
  {id:'anomalia',name:'Caçador de Anomalias',desc:'Derrotar pelo menos um inimigo secreto e vencer a run.',icon:'👁️',check:m=>m.secretWins>=1},
  {id:'trilogia',name:'Até ao Fim',desc:'Concluir os três capítulos pelo menos uma vez.',icon:'👑',check:m=>m.chapterWins[1]>=1&&m.chapterWins[2]>=1&&m.chapterWins[3]>=1},
  {id:'ate_me_dao_burro',hidden:true,name:'como chegamos ate aqui dana',desc:'Conquista oculta desbloqueada via código secreto ONLY ADM.',icon:'🐴',check:()=>false}
];