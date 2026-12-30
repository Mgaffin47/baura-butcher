// Ilustrações vetoriais únicas para cada um dos 26 inimigos (sem molde compartilhado)
let _ei=0;
getEnemySVG=kind=>{
  const u='en'+(++_ei);
  const P=(d,f,o=1)=>`<path d="${d}" fill="${f}"${o<1?` opacity="${o}"`:''}/>`;
  const K=(d,s,w=1.8,o=1,cap='round')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="round"${o<1?` opacity="${o}"`:''}/>`;
  const R=(x,y,w,h,f,rx=0,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx?` rx="${rx}"`:''} fill="${f}"${o<1?` opacity="${o}"`:''}/>`;
  const C=(x,y,r,f,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o<1?` opacity="${o}"`:''}/>`;
  const E=(x,y,rx,ry,f,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${o<1?` opacity="${o}"`:''}/>`;
  const G=(x1,y1,x2,y2,stops,id)=>`<linearGradient id="${u}${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([p,c,o])=>`<stop offset="${p}" stop-color="${c}"${o!==undefined?` stop-opacity="${o}"`:''}/>`).join('')}</linearGradient>`;
  const RG=(cx,cy,r,stops,id)=>`<radialGradient id="${u}${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([p,c,o])=>`<stop offset="${p}" stop-color="${c}"${o!==undefined?` stop-opacity="${o}"`:''}/>`).join('')}</radialGradient>`;
  const defs=s=>`<defs>${s}</defs>`;

  const EN={
    /* 1. GUARDA DE PATRULHA — Policial de choque troncudo com viseira azul e cassetete elétrico */
    patrol:()=>
      defs(
        RG('46%','46%','52%',[['0%','#38bdf8',.28],['100%','#0b1628',0]],'bg')+
        G(0,0,1,1,[['0%','#3f5878'],['100%','#162235']],'arm')+
        G(0,0,1,0,[['0%','#0284c7'],['55%','#7dd3fc'],['100%','#0369a1']],'vis')
      )+
      C(52,58,52,`url(#${u}bg)`)+
      P('M10 120L16 82L34 72L78 72L92 84L96 120Z',`url(#${u}arm)`)+
      P('M56 72H78L92 84L96 120H56Z','#0a1220',.42)+
      // ombro assimétrico e ombreira
      P('M8 92L24 72L40 76L28 98Z','#527196')+
      P('M12 88L24 75L34 78L24 89Z','#a9d2ff',.28)+
      P('M76 74L92 84L98 106L84 102Z','#2b3f59')+
      // colete balístico tático + rádio
      P('M28 78H80L76 120H32Z','#1d2738')+
      P('M32 82H76V98H32Z','#2a384f')+
      R(36,102,16,12,'#101724',1)+R(56,102,16,12,'#101724',1)+
      R(46,85,18,7,'#0d1420',1)+K('M49 88.5H61','#38bdf8',1.6)+
      P('M34 86l4 -2.5 4 2.5v5l-4 3-4-3Z','#7dd3fc')+
      // rádio no ombro
      R(23,68,7,12,'#111827',1)+K('M26.5 68V54','#94a3b8',1.6)+C(26.5,54,1.6,'#38bdf8')+
      // pescoço blindado
      R(44,61,22,13,'#17202e')+
      // capacete tático arredondado
      P('M30 47C30 22 42 14 55 14C69 14 80 22 80 47L76 63L55 70L34 63Z','#31445c')+
      P('M55 14C69 14 80 22 80 47L76 63L55 70Z','#09111f',.36)+
      P('M35 30C38 20 46 16 54 16L48 31Z','#b8dcff',.25)+
      P('M29 36Q55 24 81 36L80 41Q55 29 30 41Z','#162133')+
      // fone lateral
      R(26,35,6,15,'#202b3d',2)+R(78,35,6,15,'#111827',2)+
      // viseira ampla de policarbonato com reflexo
      P('M35 37H75L72 52H38Z','#08101c')+
      P('M37 39H73L70 50H40Z',`url(#${u}vis)`)+
      P('M41 39H52L46 50H39Z','#e0f2fe',.58)+
      P('M56 39H60L55 50H52Z','#e0f2fe',.26)+
      // máscara de queixo + respirador
      P('M38 53H72L66 67H44Z','#161f2e')+
      R(46,56,18,2.5,'#475569')+R(48,61,14,2.5,'#475569')+
      // braço erguendo bastão de choque vertical à direita
      P('M80 86L96 76L106 94L90 108Z','#2d415c')+
      R(96,20,8,64,'#182230',2)+
      R(96,20,3,64,'#64748b',1,.55)+
      R(94,68,12,5,'#38bdf8',1)+
      R(94,20,12,4,'#7dd3fc',1)+
      K('M94 18L98 9L102 18','#7dd3fc',2)+
      C(98,17,9,'#38bdf8',.25)+
      K('M92 27L87 23M108 25L114 20M91 14L86 11','#bae6fd',1.5,.9)+
      R(94,79,11,10,'#0f172a',2),

    /* 2. GUARDA ATIRADOR — Perfil 3/4 mirando rifle pesado com monóculo laranja e laser */
    shooter:()=>
      defs(
        RG('64%','44%','48%',[['0%','#f97316',.28],['100%','#1a0d08',0]],'bg')+
        G(0,0,1,1,[['0%','#635641'],['100%','#28211a']],'jkt')
      )+
      C(68,52,50,`url(#${u}bg)`)+
      // ombro esquerdo curvado e tronco em posição de mira
      P('M6 120L12 80L34 66L72 68L82 120Z',`url(#${u}jkt)`)+
      P('M52 68L72 68L82 120H52Z','#0d0a08',.38)+
      // bandoleira diagonal com cartuchos laranjas
      P('M18 76L28 70L68 120H55Z','#1c1714')+
      R(28,80,7,4,'#fb923c',1)+R(35,88,7,4,'#f97316',1)+R(42,96,7,4,'#fb923c',1)+R(49,104,7,4,'#ea580c',1)+
      // gola alta e lenço
      P('M32 60Q50 56 68 62L64 78L34 76Z','#292524')+
      K('M36 66Q50 63 64 67','#57534e',1.8)+
      // cabeça em 3/4 inclinada sobre a coronha
      P('M36 33C38 19 66 19 69 34L66 59L51 66L37 56Z','#d2ab90')+
      P('M52 24C62 24 68 29 69 34L66 59L51 66Z','#000',.22)+
      // bandana/máscara cobrindo boca
      P('M36 46Q52 44 68 48L66 60L51 67L37 56Z','#1f1b18')+
      K('M40 53Q52 51 64 54','#57534e',1.4)+
      // boné tático virado com aba para a direita
      P('M32 34L36 17L66 16L74 28L89 32L70 36Z','#3a332a')+
      P('M36 17L66 16L68 22L35 24Z','#9c8f78',.32)+
      P('M32 34L89 32L70 37Z','#120f0c',.5)+
      R(46,20,10,6,'#f97316',1)+
      // headset lateral
      C(35,38,6,'#1f1b18')+C(35,38,3,'#57534e')+
      // olho esquerdo humano + monóculo cibernético direito
      P('M43 38H52L50 42H44Z','#0f0d0c')+C(48,39.8,1,'#f8fafc')+
      C(61,39,6.5,'#1c120d')+C(61,39,4.8,'#ea580c')+C(61,39,2.2,'#fef08a')+C(59.5,37.5,1.1,'#fff')+
      // linha de laser horizontal
      K('M68 39L120 39','#ff6b1a',1.4,.9)+
      `<line x1="68" y1="39" x2="120" y2="39" stroke="#fde047" stroke-width=".7" stroke-dasharray="5 3"/>`+
      // rifle bullpup pesado atravessando o peito para a direita
      P('M12 79L44 74L48 92L10 98Z','#262321')+
      R(42,72,58,13,'#3f434a',1)+
      R(42,72,58,3.5,'#94a3b8',1,.5)+
      R(100,75,18,6,'#1e293b')+
      R(114,72,5,12,'#52525b',1)+
      // mira óptica + carregador + empunhadura
      R(56,64,22,8,'#18181b',1)+R(75,65,3,6,'#f97316')+
      P('M62 85H72L68 107H58Z','#18181b')+
      P('M46 85H53L50 100H44Z','#27272a')+
      // mãos no rifle
      R(52,79,10,9,'#292524',2)+R(80,80,11,9,'#292524',2),

    /* 3. BRUTAMONTES DO PORTÃO — Silhueta gigantesca trapezoidal com clava cravejada e faixas de obra */
    brute:()=>
      defs(
        RG('50%','52%','55%',[['0%','#ef4444',.26],['100%','#14080a',0]],'bg')+
        G(0,0,1,1,[['0%','#475061'],['100%','#1a1f28']],'steel')
      )+
      C(58,64,54,`url(#${u}bg)`)+
      // tronco colossal preenchendo quase toda a largura
      P('M0 120C2 80 10 58 28 50L90 50C108 58 116 80 118 120Z','#313845')+
      P('M58 50H90C108 58 116 80 118 120H58Z','#0a0d12',.4)+
      // ombreiras industriais maciças com listras amarelas de perigo
      P('M2 74L18 46L44 48L36 82Z',`url(#${u}steel)`)+
      P('M6 68L22 49L28 50L12 72Z','#f59e0b')+P('M16 74L32 50L38 51L22 78Z','#f59e0b')+
      P('M114 74L98 46L72 48L80 82Z',`url(#${u}steel)`)+
      P('M110 68L94 49L88 50L104 72Z','#f59e0b')+P('M100 74L84 50L78 51L94 78Z','#f59e0b')+
      // rebites nas ombreiras
      C(14,74,2,'#cbd5e1')+C(32,74,2,'#cbd5e1')+C(102,74,2,'#cbd5e1')+C(84,74,2,'#cbd5e1')+
      // suspensórios pesados + fivela no peitoral
      P('M28 54H40L32 120H20Z','#2b1d17')+P('M76 54H88L96 120H84Z','#2b1d17')+
      P('M38 92H78L75 110H41Z','#1f242e')+
      R(46,96,24,10,'#475569',1)+C(50,101,1.6,'#ef4444')+C(66,101,1.6,'#ef4444')+
      // cabeça pequena e maciça enterrada entre os ombros
      P('M39 24C44 13 72 13 77 24L79 58L58 68L37 58Z','#b0836a')+
      P('M58 16C68 16 75 20 77 24L79 58L58 68Z','#000',.25)+
      // capacete soldado baixo com cicatriz
      P('M36 33C38 14 78 14 80 33Z','#1f2937')+
      P('M38 30Q58 21 78 30L79 34Q58 26 37 34Z','#64748b')+
      K('M46 37L51 48','#7f1d1d',1.5,.75)+
      // olhos furiosos vermelhos
      P('M41 37L54 41L52 46L42 44Z','#ff2a3f')+P('M75 37L62 41L64 46L74 44Z','#ff2a3f')+
      C(48,41.5,1.2,'#fff')+C(68,41.5,1.2,'#fff')+
      // queixeira de ferro aparafusada
      P('M38 48H78L74 66L58 72L42 66Z','#39414f')+
      R(46,54,24,3,'#0f172a')+R(48,60,20,3,'#0f172a')+
      C(42,52,1.6,'#cbd5e1')+C(74,52,1.6,'#cbd5e1')+
      // CLAVA GIGANTE CRAVEJADA apoiada na diagonal
      `<g transform="rotate(14 98 56)">`+
      R(91,12,18,76,'#4b5563',4)+R(91,12,6,76,'#94a3b8',2,.35)+
      R(94,84,12,26,'#271913',2)+
      P('M91 20L80 24L91 28ZM91 38L79 42L91 46ZM91 56L80 60L91 64Z','#e2e8f0')+
      P('M109 26L120 30L109 34ZM109 44L121 48L109 52ZM109 62L120 66L109 70Z','#cbd5e1')+
      K('M92 72H108M92 78H108','#f59e0b',2.5)+
      `</g>`,

    /* 4. DRONE ARQUIVISTA — 100% NÃO-HUMANOIDE: drone flutuante com turbinas duplas e varredura laser */
    archivist_drone:()=>
      defs(
        RG('50%','44%','54%',[['0%','#38bdf8',.34],['100%','#050d1a',0]],'bg')+
        G(0,0,0,1,[['0%','#38bdf8',.28],['100%','#0ea5e9',0]],'cone')+
        G(0,0,1,1,[['0%','#e2e8f0'],['100%','#64748b']],'hull')
      )+
      C(60,50,52,`url(#${u}bg)`)+
      // cone holográfico de escaneamento
      P('M52 60L18 118H102L68 60Z',`url(#${u}cone)`)+
      K('M28 112H92M38 96H82M46 80H74','#7dd3fc',1,.45)+
      // anel orbital tracejado
      `<circle cx="60" cy="48" r="45" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="7 5" opacity=".55"/>`+
      // braços e turbinas ducted laterais
      P('M12 42H36L32 52H14Z','#334155')+P('M84 42H108L106 52H88Z','#334155')+
      E(18,38,16,7,'#1e293b')+E(18,38,13,4.2,'#38bdf8',.55)+E(18,36,11,2.2,'#e0f2fe',.75)+
      E(102,38,16,7,'#1e293b')+E(102,38,13,4.2,'#38bdf8',.55)+E(102,36,11,2.2,'#e0f2fe',.75)+
      // antenas superiores
      K('M48 22L42 6M72 22L78 6','#94a3b8',2.2)+C(42,6,2.8,'#38bdf8')+C(78,6,2.8,'#38bdf8')+
      // garras/tentáculos de dados inferiores
      K('M46 72L38 90L42 100M74 72L82 90L78 100M60 76V94','#64748b',2.8)+
      C(42,100,2,'#7dd3fc')+C(78,100,2,'#7dd3fc')+C(60,94,2.2,'#e0f2fe')+
      // chassi hexagonal branco-ardósia
      P('M32 48L44 20H76L88 48L74 76H46Z',`url(#${u}hull)`)+
      P('M60 20H76L88 48L74 76H60Z','#1e293b',.28)+
      P('M40 28H80L82 34H38Z','#1e293b')+
      R(54,22,12,3,'#38bdf8',1)+
      // compartimento óptico ciclope
      P('M42 36H78L82 50L72 68H48L38 50Z','#09111f')+
      C(60,51,14,'#0369a1')+C(60,51,10,'#0c192c')+
      C(60,51,7.2,'#38bdf8')+C(60,51,3.2,'#f0f9ff')+
      C(57,48,1.8,'#fff')+
      // marcação de arquivo lateral
      R(41,62,7,2.5,'#38bdf8',.5)+R(72,62,7,2.5,'#38bdf8',.5),

    /* 5. ASSASSINO DA NÉVOA — Silhueta esguia agachada com cachecol flutuante e adagas gêmeas */
    assassin:()=>
      defs(
        RG('50%','45%','54%',[['0%','#a855f7',.32],['100%','#090412',0]],'bg')+
        G(0,0,1,1,[['0%','#3b2554'],['100%','#120b1c']],'cloak')
      )+
      C(60,56,54,`url(#${u}bg)`)+
      // faixas de névoa diagonais ao fundo
      P('M0 84L120 56V70L0 98Z','#c4b5fd',.14)+
      P('M0 104L120 82V94L0 116Z','#a855f7',.16)+
      // pontas do cachecol esvoaçando para a esquerda
      P('M48 54L18 46L6 62L24 58L12 76L44 66Z','#581c87')+
      P('M46 56L20 51L10 61L28 57Z','#c084fc',.35)+
      // corpo esguio curvado para a frente
      P('M24 120L36 74L60 66L84 74L96 120Z',`url(#${u}cloak)`)+
      P('M60 66L84 74L96 120H60Z','#06030a',.45)+
      // correias cruzadas no peito
      K('M40 76L78 112M80 76L42 112','#a855f7',2.2,.65)+
      // capuz pontudo assimétrico
      P('M34 62L42 20L60 6L79 22L86 62L60 72Z','#261838')+
      P('M60 6L79 22L86 62L60 72Z','#090410',.45)+
      P('M42 20L60 6L49 28L40 52Z','#d8b4fe',.22)+
      // rosto oculto + olhos finos em fenda magenta
      P('M43 32L60 22L77 32L73 56L60 64L47 56Z','#07040b')+
      P('M45 38L57 42L46 46ZM75 38L63 42L74 46Z','#e879f9')+
      C(50,42.5,1,'#fff')+C(70,42.5,1,'#fff')+
      // máscara de tecido sobre boca e nariz
      P('M45 48Q60 44 75 48L72 62L60 70L48 62Z','#3f1d5a')+
      K('M47 54Q60 51 73 54','#c084fc',1.4,.5)+
      // ADAGAS KUKRI GÊMEAS CRUZADAS
      P('M6 90L38 66L44 74L18 98Z','#e2e8f0')+P('M6 90L38 66L26 84Z','#94a3b8')+
      R(38,68,8,14,'#1e1b2e',1)+
      P('M114 90L82 66L76 74L102 98Z','#f8fafc')+P('M114 90L82 66L94 84Z','#a855f7',.38)+
      R(74,68,8,14,'#1e1b2e',1),

    /* 6. ZELOTE FRENÉTICO — Fanático seminu de bandagens sangrentas erguendo cutelo em chamas */
    zealot:()=>
      defs(
        RG('54%','42%','54%',[['0%','#f97316',.34],['100%','#1a0505',0]],'bg')+
        G(0,1,0,0,[['0%','#b91c1c'],['55%','#f97316'],['100%','#fde047']],'fire')
      )+
      C(58,48,54,`url(#${u}bg)`)+
      // arco de chama e fúria ao redor
      P('M12 68C6 36 28 18 44 30C34 38 30 56 26 74Z',`url(#${u}fire)`,.75)+
      P('M94 12C116 32 114 68 96 86C100 62 96 36 86 24Z',`url(#${u}fire)`,.7)+
      // torso musculoso magro enrolado em faixas rasgadas
      P('M18 120L28 74L54 66L82 74L92 120Z','#c89d82')+
      P('M54 66L82 74L92 120H54Z','#3b160d',.38)+
      // ataduras vermelhas cruzadas
      P('M26 76L78 106L74 116L22 86Z','#7f1d1d')+
      P('M80 78L28 106L32 116L84 88Z','#991b1b')+
      P('M22 104H88V120H22Z','#2a0c10')+
      // cabelo selvagem espetado para cima
      P('M34 34L28 18L44 22L48 6L58 18L68 8L68 24L82 18L76 34Z','#1f0d0d')+
      // cabeça magra inclinada com sorriso maníaco
      P('M37 32L73 32L70 66L55 75L40 66Z','#cfa388')+
      P('M55 32H73L70 66L55 75Z','#000',.2)+
      // venda ensanguentada nos olhos com brilho incandescente
      P('M35 37H75L73 48H37Z','#991b1b')+
      P('M40 39H52L50 45H41Z','#fde047')+P('M70 39H58L60 45H69Z','#fde047')+
      P('M34 40L16 32L20 42L12 48L36 46Z','#7f1d1d')+
      // sorriso dentuço frenético
      P('M41 56Q55 68 69 56L66 66Q55 72 44 66Z','#1f0a0a')+
      P('M44 58H66L64 62H46Z','#f8fafc')+
      // braço levantando cutelo serrilhado enorme
      P('M80 76L98 54L108 62L92 90Z','#b5896e')+
      P('M84 4L118 18L104 60L84 46Z','#e2e8f0')+
      P('M102 12L118 18L104 60L96 54Z','#94a3b8')+
      P('M105 24L116 28L109 48L100 44Z','#dc2626',.88)+
      R(84,48,7,32,'#451a03',1),

    /* 7. RETALHADOR SOMBRIO — Predador com garras-foice gigantes serrilhadas e máscara de respirador */
    lacerator:()=>
      defs(
        RG('50%','46%','54%',[['0%','#e11d35',.3],['100%','#0c0508',0]],'bg')+
        G(0,0,1,1,[['0%','#f1f5f9'],['100%','#64748b']],'blade')
      )+
      C(60,54,54,`url(#${u}bg)`)+
      // LÂMINAS-FOICE SERRILHADAS DUPLAS ENORMES enquadrando os dois lados
      P('M4 12C22 18 34 38 30 82L18 96L12 72C16 48 12 32 4 12Z',`url(#${u}blade)`)+
      P('M12 72L28 60L26 70L15 80ZM16 50L31 40L30 48L16 58Z','#ff2d45')+
      P('M116 12C98 18 86 38 90 82L102 96L108 72C104 48 108 32 116 12Z',`url(#${u}blade)`)+
      P('M108 72L92 60L94 70L105 80ZM104 50L89 40L90 48L104 58Z','#ff2d45')+
      // manto/couro escuro com capa rasgada carmesim
      P('M24 120L30 74L60 66L90 74L96 120Z','#22161d')+
      P('M32 76L60 98L88 76L82 120H38Z','#120a0f')+
      K('M36 82L54 108M84 82L66 108','#ff384c',2,.6)+
      // cabeça estreita predatória
      P('M40 24L60 14L80 24L76 66L60 76L44 66Z','#3a343b')+
      P('M60 14L80 24L76 66L60 76Z','#0f0a0e',.38)+
      // faixa visor quebrada com olhos frios
      P('M38 35H82L79 45H41Z','#0b080d')+
      P('M42 38H56L52 43H43Z','#38bdf8')+P('M78 38H64L68 43H77Z','#ff2d45')+
      K('M58 34L62 46','#fff',1,.7)+
      // máscara mandibular metálica com grades verticais
      P('M42 49H78L73 69L60 76L47 69Z','#5c1622')+
      R(49,52,3,17,'#e2e8f0')+R(58.5,52,3,20,'#e2e8f0')+R(68,52,3,17,'#e2e8f0')+
      R(42,50,36,3,'#94a3b8'),

    /* 8. CARCAÇA NEXUS — Horror biológico assimétrico com cristais e garras longas */
    nexus_husk:()=>
      defs(
        RG('52%','46%','54%',[['0%','#34d399',.26],['55%','#7e22ce',.18],['100%','#050908',0]],'bg')+
        G(0,1,0,0,[['0%','#059669'],['100%','#a7f3d0']],'cry')
      )+
      C(60,54,54,`url(#${u}bg)`)+
      // cristais NEXUS brotando assimetricamente das costas/ombro esquerdo
      P('M14 58L22 14L38 44L32 72Z',`url(#${u}cry)`)+
      P('M26 52L40 6L52 38L42 64Z','#a855f7',.88)+
      P('M84 54L100 18L106 50L92 70Z',`url(#${u}cry)`)+
      // tronco corcunda esquelético e retorcido
      P('M28 120L32 70L54 58L88 68L92 120Z','#2b3b36')+
      P('M54 58L88 68L92 120H54Z','#0c1411',.42)+
      // costelas expostas brilhando verde
      K('M40 82Q58 76 76 82M38 94Q58 88 78 94M42 106Q58 100 74 106','#6ee7b7',2.2,.7)+
      C(58,86,5,'#a855f7')+C(58,86,2.2,'#ecfdf5')+
      // garras mutantes finas e longas avançando
      P('M32 78L12 96L4 120L18 106L26 120L30 98Z','#3f544d')+
      P('M86 76L106 94L116 120L100 106L94 120L88 96Z','#3f544d')+
      K('M14 100L4 114M20 106L16 120M106 98L116 114M100 106L104 120','#a7f3d0',2)+
      // crânio rachado assimétrico com tendões roxos
      P('M40 28L56 16L74 22L80 46L70 68L48 64L38 46Z','#cbd5ce')+
      P('M58 16L74 22L80 46L70 68L58 66Z','#475550',.35)+
      K('M58 18L53 38L61 48L55 66','#7e22ce',2.4)+
      // um olho oco aceso e outro rompido
      E(49,40,5.5,6.5,'#0b0d0c')+C(49,41,2.6,'#6ee7b7')+
      P('M63 34L75 37L73 48L62 46Z','#0b0d0c')+C(68,41,2.2,'#e879f9')+
      // mandíbula deformada entreaberta
      P('M48 55H70L66 67H51Z','#0f1412')+
      P('M50 56h3v5h-3zM56 56h3v6h-3zM62 56h3v4h-3z','#d1d5db'),

    /* 9. GUARDA COVARDE — Pose apavorada fugindo com gota de suor, quepe torto e linhas de velocidade */
    coward:()=>
      defs(
        RG('52%','46%','50%',[['0%','#fde047',.2],['100%','#14121a',0]],'bg')
      )+
      C(60,54,50,`url(#${u}bg)`)+
      // linhas de corrida à esquerda
      K('M6 34H24M4 48H20M8 62H22M6 80H18','#cbd5e1',2,.55)+
      // corpo encolhido inclinado para a direita
      `<g transform="rotate(8 60 80)">`+
      P('M26 120L36 78L60 72L84 78L94 120Z','#52525b')+
      P('M60 72L84 78L94 120H60Z','#18181b',.38)+
      // prancheta/rádio apertado contra o peito
      R(36,92,34,26,'#92400e',2)+R(40,95,26,20,'#f1f5f9',1)+
      K('M44 101H62M44 106H58M44 111H54','#94a3b8',1.6)+
      R(47,89,12,5,'#cbd5e1',1)+
      // cabeça expressiva aterrorizada
      P('M40 34C40 22 76 22 76 34L74 64L58 72L42 64Z','#e4bfa4')+
      P('M58 24C68 24 75 28 76 34L74 64L58 72Z','#000',.16)+
      // quepe torto quase voando
      `<g transform="rotate(-16 56 26)">`+
      P('M32 30L38 14L76 16L82 28L92 31L74 33Z','#3f3f46')+
      R(50,18,12,5,'#fde047',1)+
      `</g>`+
      // sobrancelhas erguidas em pânico e olhos esbugalhados
      K('M44 37L54 33M62 33L72 37','#27272a',2.2)+
      C(49,45,6.5,'#fff')+C(50.5,45,2.2,'#09090b')+
      C(67,45,6.5,'#fff')+C(68.5,45,2.2,'#09090b')+
      // boca aberta gritando
      E(58,60,7.5,5.5,'#27090c')+P('M53 56H63V58.5H53Z','#fff')+E(58,63,4,2,'#ef4444')+
      // gotão de suor azul
      P('M83 28Q92 39 83 47Q74 39 83 28Z','#38bdf8')+P('M81 36Q83 32 84 36Z','#e0f2fe',.8)+
      `</g>`,

    /* 10. ESCUDEIRO TÁTICO — Fortaleza larga atrás de escudo balístico hexagonal gigante */
    shielder:()=>
      defs(
        RG('46%','52%','54%',[['0%','#38bdf8',.28],['100%','#071422',0]],'bg')+
        G(0,0,1,1,[['0%','#334155'],['100%','#0f172a']],'sh')
      )+
      C(58,60,54,`url(#${u}bg)`)+
      // ombros largos e capacete robusto atrás do escudo à direita
      P('M42 120L48 64L98 64L112 120Z','#1f364d')+
      P('M76 64H98L112 120H76Z','#09131f',.42)+
      P('M48 30C48 16 92 16 92 30L90 66L70 72L50 66Z','#394b61')+
      P('M70 18C84 18 92 22 92 30L90 66L70 72Z','#0b1420',.35)+
      R(54,32,32,12,'#07101d',2)+R(56,34,28,8,'#38bdf8',1)+R(58,34,9,8,'#e0f2fe',0,.5)+
      // ESCUDO TORRE HEXAGONAL GIGANTE em primeiro plano
      P('M6 34L36 26L68 34V106L36 120L6 106Z',`url(#${u}sh)`)+
      P('M12 40L36 33L62 40V101L36 113L12 101Z','#0b2b4a')+
      P('M36 33L62 40V101L36 113Z','#051626',.45)+
      // visor blindado brilhante no escudo
      R(17,48,38,14,'#07121e',1)+R(20,51,32,8,'#7dd3fc',1)+
      P('M22 51H31L26 59H20Z','#fff',.55)+
      // listras táticas e cruz de reforço
      P('M16 74H56V80H16Z','#38bdf8',.85)+
      P('M33 66H39V106H33Z','#7dd3fc',.6)+
      K('M6 34L36 26L68 34V106L36 120L6 106Z','#7dd3fc',2.4)+
      // rebites nas bordas do escudo
      C(14,44,1.6,'#cbd5e1')+C(58,44,1.6,'#cbd5e1')+C(14,98,1.6,'#cbd5e1')+C(58,98,1.6,'#cbd5e1'),

    /* 11. MÉDICO DE CAMPO — Jaleco branco/esmeralda, lanterna frontal e kit médico grande */
    medic:()=>
      defs(
        RG('50%','46%','52%',[['0%','#10b981',.3],['100%','#04120e',0]],'bg')
      )+
      C(58,54,52,`url(#${u}bg)`)+
      // mochila/tanque médico atrás do ombro esquerdo
      R(10,64,18,40,'#065f46',3)+R(13,68,6,32,'#34d399',1,.4)+
      // jaleco branco blindado limpo
      P('M16 120L26 74L54 66L82 74L92 120Z','#e2e8f0')+
      P('M54 66L82 74L92 120H54Z','#64748b',.25)+
      P('M38 72L54 102L70 72L54 78Z','#064e3b')+
      R(52,82,4,38,'#059669')+
      // cruz médica no ombro
      P('M26 84h4v10h-4zM23 87h10v4h-10z','#059669')+
      // cabeça com gorro cirúrgico + lanterna frontal
      P('M36 30C36 16 72 16 72 30L70 64L54 72L38 64Z','#cbd5e1')+
      P('M34 33Q54 10 74 33Z','#065f46')+
      R(48,18,12,8,'#0f172a',2)+C(54,22,2.8,'#a7f3d0')+
      // óculos cirúrgicos verdes
      R(38,38,32,11,'#022c22',3)+
      C(47,43.5,4.2,'#34d399')+C(61,43.5,4.2,'#34d399')+
      C(45.5,42,1.3,'#fff')+C(59.5,42,1.3,'#fff')+
      // respirador plissado
      P('M41 51H67L64 67L54 72L44 67Z','#f1f5f9')+
      K('M44 56H64M45 61H63','#94a3b8',1.4)+
      // tubo flexível + MALETA MÉDICA grande à direita
      K('M28 70Q34 56 42 58','#34d399',2,.8)+
      R(78,66,34,26,'#065f46',3)+R(78,66,34,7,'#10b981',2)+
      R(89,61,12,6,'#022c22',1)+
      P('M92.5 74h5v14h-5zM88 78.5h14v5h-14z','#ecfdf5')+
      // mão com injetor estimulante
      R(86,98,9,20,'#34d399',2)+R(88,92,5,8,'#e2e8f0'),

    /* 12. SABOTADOR DE RÁDIO — Mochila de antena emitindo ondas e óculos duplos assimétricos */
    saboteur:()=>
      defs(
        RG('46%','46%','52%',[['0%','#d8e05a',.26],['100%','#121406',0]],'bg')
      )+
      C(58,52,52,`url(#${u}bg)`)+
      // antena longa emitindo ondas de interferência
      R(14,48,14,48,'#27272a',2)+R(19,10,4,40,'#94a3b8')+
      C(21,10,4,'#d8e05a')+
      K('M11 10A10 10 0 0 1 31 10M6 12A15 15 0 0 1 36 12M12 22A12 12 0 0 0 30 22','#d8e05a',1.4,.75)+
      // jaqueta técnica de reconhecimento
      P('M22 120L32 72L62 66L90 74L100 120Z','#363522')+
      P('M62 66L90 74L100 120H62Z','#14140c',.42)+
      // cabos e bolsa de bloqueadores no peito
      K('M28 70Q48 92 78 88','#d8e05a',2,.8)+
      R(36,84,26,20,'#18181b',2)+R(40,88,6,4,'#d8e05a')+R(49,88,6,4,'#ef4444')+
      R(40,96,18,3,'#475569')+
      // cabeça com balaclava
      P('M40 30C40 16 80 16 80 30L78 64L60 72L42 64Z','#1c1b18')+
      // óculos duplos de frequência ASSIMÉTRICOS
      C(50,42,10,'#09090b')+C(50,42,7.2,'#d8e05a')+C(47.5,39.5,2.2,'#fef9c3')+
      C(71,42,7.5,'#09090b')+C(71,42,4.8,'#84cc16')+C(69.5,40.5,1.5,'#ecfccb')+
      R(48,54,24,10,'#27272a',3)+K('M52 59H68','#64748b',1.5)+
      // controle detonador/jammer com tela de onda na direita
      R(80,74,28,36,'#18181b',3)+R(84,79,20,14,'#142914',1)+
      K('M85 86L89 82L93 90L97 82L102 86','#d8e05a',1.8)+
      C(88,100,2.5,'#ef4444')+C(96,100,2.5,'#84cc16'),

    /* 13. FRANCO-ATIRADOR LASER — Capuz camuflado, lente telescópica vermelha gigante e rifle ultra-longo */
    sniper:()=>
      defs(
        RG('58%','44%','54%',[['0%','#ff2640',.32],['100%','#140508',0]],'bg')
      )+
      C(62,48,54,`url(#${u}bg)`)+
      // manto/ghillie rasgado cobrindo ombros em ângulo baixo
      P('M0 120L14 70L48 54L82 66L98 120Z','#223028')+
      P('M48 54L82 66L98 120H52Z','#0d1410',.42)+
      P('M8 106L26 82L36 108ZM28 74L48 62L42 88ZM62 72L78 66L84 96Z','#31473b',.75)+
      // capuz profundo em ângulo
      P('M26 68L36 18L60 8L82 22L86 68Z','#1b241f')+
      P('M60 8L82 22L86 68H60Z','#090d0b',.42)+
      // interior do capuz + rosto sombreado
      P('M38 28L60 18L78 30L74 64H42Z','#070908')+
      // olho esquerdo humano discreto
      C(48,43,3.5,'#334155')+C(48,43,1.5,'#94a3b8')+
      // LENTE TELESCÓPICA CIBERNÉTICA VERMELHA GIGANTE
      C(67,43,11,'#1c090c')+C(67,43,8.2,'#991b1b')+C(67,43,4.8,'#ff1e38')+C(67,43,2,'#fff')+
      // feixe de laser perfurante atravessando a direita
      `<line x1="75" y1="43" x2="120" y2="43" stroke="#ff1e38" stroke-width="2.2"/>`+
      `<line x1="75" y1="43" x2="120" y2="43" stroke="#fecaca" stroke-width=".8" stroke-dasharray="6 3"/>`+
      // RIFLE ANTI-MATERIAL ULTRA-LONGO em diagonal
      `<g transform="rotate(-10 60 82)">`+
      R(4,78,108,8,'#334155',1)+R(4,78,108,2.5,'#94a3b8',1,.45)+
      R(106,75,14,14,'#0f172a',1)+R(110,77,4,10,'#ff2640',0,.6)+
      // luneta montada sobre o cano
      R(36,68,36,8,'#18181b',1)+R(34,66,4,12,'#475569')+R(70,66,4,12,'#ff2640')+
      // carregador longo
      P('M32 86H44L40 106H28Z','#18181b')+
      `</g>`,

    /* 14. INCENDIÁRIO QUÍMICO — Traje pesado abobadado, tanques gêmeos nas costas e lança-chamas */
    pyro:()=>
      defs(
        RG('58%','48%','54%',[['0%','#f97316',.36],['100%','#1a0803',0]],'bg')+
        G(0,1,0,0,[['0%','#dc2626'],['55%','#fb923c'],['100%','#fef08a']],'fl')
      )+
      C(62,54,54,`url(#${u}bg)`)+
      // TANQUES DE COMBUSTÍVEL GÊMEOS enormes atrás dos ombros
      R(10,36,18,54,'#b45309',8)+R(13,40,5,44,'#fbbf24',2,.4)+R(10,56,18,5,'#1c1917')+
      R(78,34,18,52,'#9a3412',8)+R(81,38,5,42,'#fb923c',2,.4)+R(78,54,18,5,'#1c1917')+
      // traje de contenção térmica laranja-escuro
      P('M12 120C14 82 24 68 54 68C84 68 94 82 96 120Z','#57220d')+
      P('M54 68C84 68 94 82 96 120H54Z','#1c0904',.38)+
      P('M34 74H74V112H34Z','#3a1608')+K('M36 92H72','#f59e0b',3,.75)+
      // capacete redondo pesado + máscara de gás industrial
      C(54,44,24,'#292524')+
      P('M54 20A24 24 0 0 1 78 44A24 24 0 0 1 54 68Z','#0c0a09',.3)+
      P('M38 29A20 20 0 0 1 54 22L48 34Z','#fff',.15)+
      // lentes redondas brilhando em fogo
      C(45,42,7.5,'#141110')+C(45,42,5.5,'#f97316')+C(45,42,2.5,'#fef08a')+
      C(63,42,7.5,'#141110')+C(63,42,5.5,'#f97316')+C(63,42,2.5,'#fef08a')+
      // filtro tromba saliente + mangueira
      R(46,52,16,16,'#57534e',4)+R(48,58,12,2.5,'#1c1917')+R(48,63,12,2.5,'#1c1917')+
      K('M46 60Q26 70 22 86','#292524',4.5)+
      // bocal do lança-chamas e JATO DE FOGO multicamada
      R(84,74,18,12,'#334155',2)+
      P('M94 74C86 52 96 28 112 22C108 38 120 48 114 74Z',`url(#${u}fl)`)+
      P('M98 74C94 60 100 44 109 42C107 52 113 60 109 74Z','#fef08a'),

    /* 15. SOLDADO DE CHOQUE — Exotraje azul com bobinas Tesla nos ombros e arcos de raio */
    shock_trooper:()=>
      defs(
        RG('50%','46%','54%',[['0%','#38bdf8',.32],['100%','#070f24',0]],'bg')
      )+
      C(60,54,54,`url(#${u}bg)`)+
      // BOBINAS TESLA gêmeas nos ombros
      R(12,24,10,46,'#334155',2)+R(8,30,18,4,'#93c5fd',1)+R(8,40,18,4,'#93c5fd',1)+R(8,50,18,4,'#93c5fd',1)+C(17,22,5.5,'#fde047')+
      R(98,24,10,46,'#334155',2)+R(94,30,18,4,'#93c5fd',1)+R(94,40,18,4,'#93c5fd',1)+R(94,50,18,4,'#93c5fd',1)+C(103,22,5.5,'#fde047')+
      // arcos elétricos rasgando entre as bobinas
      K('M22 22L36 10L48 20L60 6L72 18L84 9L98 22','#fde047',2.2)+
      K('M22 22L36 10L48 20L60 6L72 18L84 9L98 22','#fff',.9)+
      // armadura angular azul-cobalto isolada
      P('M12 120L22 68L42 62H78L98 68L108 120Z','#1e3a6e')+
      P('M60 62H78L98 68L108 120H60Z','#091326',.4)+
      P('M36 74H84L76 108H44Z','#0f1f3d')+
      P('M60 78L52 92H61L55 106L69 89H60Z','#fde047')+
      // capacete quadrado-blindado de choque
      P('M36 26H84L86 58L74 68H46L34 58Z','#243a63')+
      P('M60 26H84L86 58L74 68H60Z','#0a1529',.36)+
      P('M38 26H82V31H38Z','#93c5fd',.35)+
      R(40,39,40,10,'#060d1c',1)+R(43,41,34,6,'#38bdf8',1)+R(46,41,10,6,'#e0f2fe',0,.6)+
      R(50,56,20,4,'#0a1529',1)+
      // lança elétrica bifurcada na frente
      K('M94 56L106 80M108 56L106 80','#7dd3fc',2.6)+
      K('M101 52L94 40L106 44L99 30','#fde047',2),

    /* 16. CARCEREIRO BLINDADO — Capacete-jaula com barras verticais, correntes pesadas e cadeado */
    warden:()=>
      defs(
        RG('50%','48%','56%',[['0%','#f59e0b',.28],['100%','#120d06',0]],'bg')+
        G(0,0,1,1,[['0%','#52525b'],['100%','#1c1917']],'iron')
      )+
      C(60,56,56,`url(#${u}bg)`)+
      // tronco colossal de ferro fundido
      P('M2 120L10 66L36 56H84L110 66L118 120Z',`url(#${u}iron)`)+
      P('M60 56H84L110 66L118 120H60Z','#000',.42)+
      // ombreiras abobadadas rebitadas
      P('M4 86Q10 56 36 56L38 88Z','#3f3f46')+C(16,68,2,'#fbbf24')+C(28,64,2,'#fbbf24')+
      P('M116 86Q110 56 84 56L82 88Z','#27272a')+C(104,68,2,'#fbbf24')+C(92,64,2,'#fbbf24')+
      // CORRENTES GROSSAS atravessando o peito
      K('M12 78Q40 104 60 88Q80 104 108 78','#cbd5e1',5.5)+
      K('M12 78Q40 104 60 88Q80 104 108 78','#334155',2.2)+
      // cadeado maciço no esterno
      K('M53 92V85A7 7 0 0 1 67 85V92','#fbbf24',3.2)+
      R(48,92,24,20,'#78350f',2)+R(51,95,18,14,'#d97706',1)+C(60,101,3,'#000')+P('M58.5 101H61.5L62 106H58Z','#000')+
      // CAPACETE-JAULA com barras de prisão
      R(36,14,48,54,'#334155',8)+
      P('M60 14H76A8 8 0 0 1 84 22V60A8 8 0 0 1 76 68H60Z','#090d14',.35)+
      R(40,26,40,34,'#09090b',3)+
      // olhos de fornalha dentro da jaula
      C(50,42,4,'#f59e0b')+C(50,42,1.8,'#fef08a')+
      C(70,42,4,'#f59e0b')+C(70,42,1.8,'#fef08a')+
      // barras verticais de ferro atravessando o rosto
      R(44,24,4,38,'#94a3b8')+R(54,24,4,38,'#cbd5e1')+R(64,24,4,38,'#94a3b8')+R(74,24,4,38,'#64748b')+
      R(38,52,44,4,'#fbbf24'),

    /* 17. CARRASCO DO SUBSOLO — Capuz pontudo costurado, gancho pendente e machado barbado */
    executioner:()=>
      defs(
        RG('50%','44%','56%',[['0%','#dc2626',.3],['100%','#0b0405',0]],'bg')
      )+
      C(60,54,54,`url(#${u}bg)`)+
      // ombros musculosos nus com cinturão de couro cravado
      P('M6 120C10 82 22 66 44 64H76C98 66 110 82 114 120Z','#9a6e58')+
      P('M60 64H76C98 66 110 82 114 120H60Z','#2b1410',.42)+
      P('M24 72L42 66L86 120H68Z','#292524')+
      C(46,84,2,'#94a3b8')+C(58,96,2,'#94a3b8')+C(70,108,2,'#94a3b8')+
      // CAPUZ PONTUDO DE CARRASCO com costura frontal
      P('M28 70L36 22L54 4L78 24L90 70L60 80Z','#2c2420')+
      P('M58 6L78 24L90 70L60 80Z','#090606',.42)+
      P('M36 22L54 4L44 34Z','#d6d3d1',.12)+
      // costura vertical e orifícios com brilho vermelho
      K('M58 14V76','#78716c',1.4)+
      C(47,44,5.5,'#090505')+C(47,44,2.4,'#ff2038')+
      C(71,44,5.5,'#090505')+C(71,44,2.4,'#ff2038')+
      K('M48 60H68M52 57V63M58 57V63M64 57V63','#57534e',1.5)+
      // GANCHO DE AÇOUGUE pendente à esquerda
      K('M18 68V94','#94a3b8',2.2)+
      K('M18 94C18 110 6 114 6 102C6 97 10 95 12 96','#e2e8f0',3.4)+
      C(7,98,2.2,'#dc2626')+
      // MACHADO BARBADO COLOSSAL à direita
      R(96,28,7,92,'#5c2d16',1)+
      P('M94 12C116 14 120 44 114 64C104 54 96 52 90 56Z','#e2e8f0')+
      P('M106 16C116 22 118 46 114 64C108 58 104 54 102 42Z','#dc2626',.85),

    /* 18. TLL-JITT — Juggernaut titânico com pistões hidráulicos, mandíbula de aço e vapor */
    giant:()=>
      defs(
        RG('50%','46%','58%',[['0%','#f97316',.32],['100%','#140a05',0]],'bg')+
        G(0,0,1,1,[['0%','#78716c'],['100%','#292524']],'arm')
      )+
      C(60,54,56,`url(#${u}bg)`)+
      // jatos de vapor saindo dos ombros
      E(16,28,12,18,'#e2e8f0',.16)+E(104,24,14,20,'#e2e8f0',.16)+
      // pistões hidráulicos massivos nas costas
      R(16,22,12,48,'#57534e',2)+R(19,16,6,18,'#cbd5e1',1)+
      R(92,22,12,48,'#57534e',2)+R(95,16,6,18,'#cbd5e1',1)+
      // tronco blindado amarelo-preto de demolição
      P('M0 120L8 56L34 46H86L112 56L120 120Z',`url(#${u}arm)`)+
      P('M60 46H86L112 56L120 120H60Z','#000',.44)+
      // peitoral de risco industrial com faixas diagonais
      P('M24 66H96L90 116H30Z','#d97706')+
      P('M28 66H40L30 116H24ZM50 66H62L52 116H40ZM72 66H84L74 116H62Z','#18181b')+
      // cabeça maciça + viseira reta + mandíbula de aço soldada
      R(38,14,44,50,'#a67c64',6)+
      P('M36 14H84V32H36Z','#27272a')+R(36,28,48,4,'#f59e0b')+
      P('M42 36H56L54 42H43Z','#ff7a30')+P('M78 36H64L66 42H77Z','#ff7a30')+
      P('M36 46H84L78 70L60 76L42 70Z','#475569')+
      R(44,52,32,4,'#0f172a')+R(46,60,28,4,'#0f172a')+
      // punho-aríete colossal erguido à direita
      P('M84 72H118V120H80Z','#57534e')+R(86,74,30,14,'#cbd5e1',1)+R(86,92,30,5,'#f59e0b'),

    /* 19. CÃO-CIBERNÉTICO K-9X — 100% NÃO-HUMANOIDE: lobo mecânico rosnando com presas serrilhadas */
    cyborg_hound:()=>
      defs(
        RG('50%','52%','54%',[['0%','#ef4444',.3],['100%','#0c070a',0]],'bg')+
        G(0,0,1,1,[['0%','#475569'],['100%','#0f172a']],'metal')
      )+
      C(60,58,54,`url(#${u}bg)`)+
      // cabos expostos e pescoço mecânico blindado
      K('M24 120L34 78M96 120L86 78','#f59e0b',3.4)+
      P('M14 120L24 72H96L106 120Z','#1f2937')+
      // coleira de espinhos
      R(24,84,72,9,'#111827',2)+
      P('M30 84L34 76L38 84ZM46 84L50 76L54 84ZM66 84L70 76L74 84ZM82 84L86 76L90 84Z','#cbd5e1')+
      // ORELHAS PONTUDAS DE AÇO voltadas para trás
      P('M26 48L14 10L46 32Z',`url(#${u}metal)`)+P('M22 24L14 10L34 26Z','#f59e0b')+
      P('M94 48L106 10L74 32Z',`url(#${u}metal)`)+P('M98 24L106 10L86 26Z','#f59e0b')+
      // crânio angular canino facetado
      P('M22 46L44 26H76L98 46L90 82L60 100L30 82Z',`url(#${u}metal)`)+
      P('M60 26H76L98 46L90 82L60 100Z','#090d14',.35)+
      P('M44 28H60L54 50L34 46Z','#cbd5e1',.24)+
      // olhos triangulares predatórios vermelhos
      P('M32 48L54 54L38 62Z','#ff1e38')+C(42,54,1.8,'#fef08a')+
      P('M88 48L66 54L82 62Z','#ff1e38')+C(78,54,1.8,'#fef08a')+
      // focinho e mandíbula hidráulica escancarada
      P('M48 58H72L68 68H52Z','#0f172a')+
      P('M34 70H86L80 94L60 102L40 94Z','#090406')+
      // núcleo interno rubro da garganta
      E(60,82,12,7,'#dc2626',.85)+E(60,82,6,3.5,'#fef08a')+
      // PRESAS CROMADAS SERRILHADAS superiores e inferiores
      P('M38 70L43 82L48 70L53 79L58 70L62 79L67 70L72 82L77 70L82 78L84 70Z','#f1f5f9')+
      P('M42 94L47 84L52 94L68 94L73 84L78 94Z','#cbd5e1'),

    /* 20. GUARDIÃO-09 — Mech monolítico branco-ardósia com visor-T integrado e reator triangular */
    guardian09:()=>
      defs(
        RG('50%','46%','56%',[['0%','#38bdf8',.34],['100%','#05101c',0]],'bg')+
        G(0,0,1,1,[['0%','#cbd5e1'],['100%','#334155']],'mech')
      )+
      C(60,54,54,`url(#${u}bg)`)+
      `<circle cx="60" cy="48" r="46" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="14 6" opacity=".5"/>`+
      // braços-escudo hidráulicos flanqueando o torso
      P('M4 120L8 56L26 42L32 120Z','#1e293b')+R(6,68,20,6,'#38bdf8')+
      P('M116 120L112 56L94 42L88 120Z','#1e293b')+R(94,68,20,6,'#38bdf8')+
      // chassi trapezoidal monolítico branco-industrial
      P('M24 120L28 38L44 16H76L92 38L96 120Z',`url(#${u}mech)`)+
      P('M60 16H76L92 38L96 120H60Z','#0f172a',.34)+
      // estêncil "09" no ombro
      `<text x="33" y="64" fill="#0f172a" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="13">09</text>`+
      // visor-T negro embutido no arco do chassi
      P('M38 26H82V38H66V54H54V38H38Z','#060e1a')+
      R(42,30,36,4.5,'#38bdf8',1)+R(46,31,12,2.5,'#e0f2fe')+
      // reator triangular azul brilhante no peito
      P('M44 68H76L60 98Z','#061526')+
      P('M49 71H71L60 91Z','#38bdf8')+
      P('M54 74H66L60 84Z','#f0f9ff')+
      // faixas de contenção
      R(32,102,56,4,'#0f172a')+R(36,110,48,4,'#38bdf8',.75),

    /* 21. MIMIC — Anomalia surreal de espelhos quebrados e fragmentos dourados orbitando o vazio */
    mimic:()=>
      defs(
        RG('50%','46%','56%',[['0%','#a855f7',.42],['100%','#07030d',0]],'bg')
      )+
      C(60,52,54,`url(#${u}bg)`)+
      // lâminas-espelho flutuantes e ecos geométricos
      P('M8 22L28 48L14 70Z','#7e22ce',.7)+P('M12 28L24 46L16 58Z','#fde047',.45)+
      P('M112 22L92 48L106 70Z','#7e22ce',.7)+P('M108 28L96 46L104 58Z','#fde047',.45)+
      P('M18 92L38 78L28 118Z','#312044')+P('M102 92L82 78L92 118Z','#312044')+
      // núcleo do vazio em forma de losango partido
      P('M60 6L90 42L82 118L60 100L38 118L30 42Z','#12071f')+
      P('M60 6L90 42L82 118L60 100Z','#06020b',.5)+
      // fragmentos dourados de máscara orbitando uma fenda espelhada
      P('M34 36L56 14L52 44L32 50Z','#2b1742')+K('M34 36L56 14L52 44L32 50Z','#fde047',1.8)+
      P('M88 30L66 18L68 48L90 44Z','#3b2059')+K('M88 30L66 18L68 48L90 44Z','#f0abfc',1.8)+
      P('M40 70L56 62L52 96L36 86Z','#3b2059')+K('M40 70L56 62L52 96L36 86Z','#fde047',1.5)+
      P('M82 68L66 60L68 96L86 84Z','#2b1742')+K('M82 68L66 60L68 96L86 84Z','#f0abfc',1.5)+
      // OLHO HIPNÓTICO DOURADO no centro da fenda dimensional
      P('M60 28L76 54L60 80L44 54Z','#581c87')+
      P('M60 36L70 54L60 72L50 54Z','#fde047')+
      R(58,40,4,28,'#07020c',2)+
      C(60,54,3,'#fff'),

    /* 22. SUJEITO-0: O CEIFADOR PÁLIDO — Espectro esquelético com auréola dourada partida e foice monumental */
    reaper_zero:()=>
      defs(
        RG('50%','44%','56%',[['0%','#9333ea',.38],['100%','#05020a',0]],'bg')+
        G(0,0,1,0,[['0%','#f8fafc'],['60%','#e9d5ff'],['100%','#ff2d45']],'scy')
      )+
      C(60,50,54,`url(#${u}bg)`)+
      // auréola dourada rachada atrás do crânio
      `<circle cx="60" cy="40" r="28" fill="none" stroke="#fde047" stroke-width="2.2" stroke-dasharray="18 6 10 5"/>`+
      // mortalha alta em farrapos índigo e branco-osso
      P('M18 120L32 70L60 58L88 70L102 120Z','#190c2e')+
      P('M60 58L88 70L102 120H60Z','#080312',.5)+
      P('M30 78L52 120L60 92L68 120L90 78L60 66Z','#311b54')+
      P('M44 74L60 116L76 74Z','#e2e8f0',.16)+
      // crânio alongado de porcelana pálida rachada
      P('M42 36L46 16L60 10L74 16L78 36L71 54L68 68H52L49 54Z','#f1ede4')+
      P('M60 10L74 16L78 36L71 54L68 68H60Z','#94a3b8',.28)+
      K('M54 16L58 30L53 38','#581c87',1.4)+
      // órbitas vazias com pontos rubros brilhando
      P('M46 34L57 38L54 46L46 43Z','#09030f')+C(52,40.5,2.2,'#ff1e38')+
      P('M74 34L63 38L66 46L74 43Z','#09030f')+C(68,40.5,2.2,'#ff1e38')+
      P('M60 44L57 52H63Z','#09030f')+
      R(53,56,14,9,'#09030f')+P('M54 56h3v5h-3zM59 56h2.5v6h-2.5zM63.5 56h3v5h-3z','#f1ede4')+
      // FOICE GIGANTE DE PLASMA E OSSO cruzando toda a parte superior
      K('M96 18L104 120','#94a3b8',4)+
      P('M8 28C32 4 84 2 114 26C86 14 48 16 14 38Z',`url(#${u}scy)`)+
      P('M16 32C44 12 78 12 104 24C80 18 48 20 22 38Z','#fff',.45),

    /* 23. A SOMBRA DO SETOR 9 — Entidade gêmea bipartida: Aura violeta à esquerda & Raiva carmesim à direita */
    crimson_twin:()=>
      defs(
        RG('32%','46%','46%',[['0%','#c084fc',.36],['100%','#090312',0]],'bgL')+
        RG('68%','46%','46%',[['0%','#ff2640',.36],['100%','#120306',0]],'bgR')
      )+
      C(40,52,46,`url(#${u}bgL)`)+C(80,52,46,`url(#${u}bgR)`)+
      // ASAS DE CRISTAL ASSIMÉTRICAS (violeta à esquerda, carmesim à direita)
      P('M4 20L46 54L12 78L24 54Z','#a855f7',.85)+P('M10 30L36 52L18 62Z','#f0abfc',.55)+
      P('M116 20L74 54L108 78L96 54Z','#ff2640',.85)+P('M110 30L84 52L102 62Z','#fecaca',.55)+
      // corpo esguio bipartido
      P('M24 120L36 68L60 58V120Z','#1a0d2e')+
      P('M96 120L84 68L60 58V120Z','#2b0910')+
      // dupla hélice/núcleo bipartido no peito
      P('M60 72L48 92L60 112Z','#c084fc')+P('M60 72L72 92L60 112Z','#ff2640')+
      C(60,92,5,'#fff')+
      // cabeça mascarada com chifres duplos partidos
      P('M44 26L34 4L50 18Z','#c084fc')+P('M76 26L86 4L70 18Z','#ff2640')+
      P('M38 28L60 14V66L40 54Z','#160926')+
      P('M82 28L60 14V66L80 54Z','#24070d')+
      // fenda luminosa central
      K('M60 14V66','#fff',1.2,.75)+
      // olhos heterocromáticos
      P('M43 38L56 44L46 49Z','#e879f9')+C(49,43.5,1.3,'#fff')+
      P('M77 38L64 44L74 49Z','#ff1e38')+C(71,43.5,1.3,'#fff'),

    /* 24. FINN (Alvo da Lista) — Chefe do sindicato de terno grafite, gravata vermelha, cabelo prateado e punhal */
    finn:()=>
      defs(
        RG('50%','46%','56%',[['0%','#dc2626',.32],['100%','#0b0508',0]],'bg')
      )+
      C(60,54,54,`url(#${u}bg)`)+
      // emblema/alvo sutil de sindicato atrás dos ombros
      `<circle cx="60" cy="48" r="38" fill="none" stroke="#dc2626" stroke-width="1.6" opacity=".5"/>`+
      K('M60 4V18M60 78V92M16 48H30M90 48H104','#dc2626',1.6,.45)+
      // terno sob medida impecável ombros retos
      P('M10 120L20 76L44 68H76L100 76L110 120Z','#1c1f28')+
      P('M60 68H76L100 76L110 120H60Z','#090b10',.42)+
      // lapelas finas + camisa branca impecável + gravata vermelho-sangue
      P('M44 68L60 112L76 68Z','#f1f5f9')+
      P('M34 72L44 68L56 106L38 82Z','#2d3240')+P('M86 72L76 68L64 106L82 82Z','#13161d')+
      P('M56 70H64L66 108L60 118L54 108Z','#dc2626')+P('M57 70H63L60 77Z','#991b1b')+
      // lenço no bolso
      P('M76 92H88L84 86Z','#dc2626')+
      // pescoço e cabeça angulosa fria
      R(52,58,16,13,'#d9b59d')+
      P('M40 28L80 28L77 60L60 72L43 60Z','#e8cab5')+
      P('M60 28H80L77 60L60 72Z','#000',.16)+
      // cabelo prateado estilizado para trás com franja angular
      P('M35 42L38 14L58 20L74 8L86 24L83 42L72 28L56 31L42 26Z','#e2e8f0')+
      P('M62 16L74 8L86 24L83 42L72 28Z','#94a3b8',.55)+
      // cicatriz na sobrancelha + olhos calculistas rubros
      K('M48 36L52 46','#991b1b',1.3,.7)+
      P('M44 43H56L54 47H45Z','#0f0a0a')+C(50,45,2,'#ff1e38')+
      P('M76 43H64L66 47H75Z','#0f0a0a')+C(70,45,2,'#ff1e38')+
      // sorriso cínico de lado
      K('M50 58Q62 64 72 54','#7f1d1d',2.2)+
      // lâmina cromada discreta junto ao colarinho
      P('M96 42L104 94L96 90L90 48Z','#f8fafc')+R(92,88,12,18,'#18181b',2),

    /* 25. DIRETOR VORNE — Executivo cibernético de sobretudo de gola alta, dragona dourada e braço biônico */
    vorne:()=>
      defs(
        RG('50%','46%','56%',[['0%','#38bdf8',.3],['100%','#070f1c',0]],'bg')+
        G(0,0,1,1,[['0%','#334155'],['100%','#0f172a']],'coat')
      )+
      C(60,54,54,`url(#${u}bg)`)+
      // chevrons holográficos táticos flutuando atrás dos ombros
      K('M10 38L20 30L30 38M10 48L20 40L30 48','#38bdf8',2,.6)+
      K('M90 38L100 30L110 38M90 48L100 40L110 48','#38bdf8',2,.6)+
      // sobretudo militar-corporativo de GOLA ALTA dramática
      P('M8 120L16 66L36 52L46 66H74L84 52L104 66L112 120Z',`url(#${u}coat)`)+
      P('M60 66H74L84 52L104 66L112 120H60Z','#040811',.45)+
      // golas altas internas iluminadas em ciano
      P('M34 52L44 74L48 64Z','#7dd3fc',.35)+P('M86 52L76 74L72 64Z','#38bdf8',.3)+
      // dragonas douradas de diretor
      R(16,66,22,6,'#f59e0b',1)+R(82,66,22,6,'#f59e0b',1)+
      // peitoral cibernético central
      R(48,74,24,46,'#0a1526')+K('M52 84H68M52 94H68','#38bdf8',2,.7)+
      C(60,106,4,'#38bdf8')+C(60,106,1.8,'#fff')+
      // cabeça severa + cabelo aço penteado para trás
      P('M41 26L79 26L77 58L60 68L43 58Z','#d8c0b0')+
      P('M60 26H79L77 58L60 68Z','#000',.2)+
      P('M38 30L42 12L60 8L78 12L82 30L72 22H48Z','#cbd5e1')+
      // viseira cibernética fina sem aro sobre os olhos
      R(40,36,40,9,'#0ea5e9',2,.82)+R(43,38,14,3,'#fff',1,.7)+
      C(50,40.5,1.8,'#061526')+C(70,40.5,1.8,'#061526')+
      // expressão austera
      R(52,54,16,2,'#5c3d34')+
      // bengala/bastão de comando energético à direita
      R(96,24,6,92,'#cbd5e1',2)+P('M93 24L99 12L105 24Z','#38bdf8'),

    /* 26. O PROTÓTIPO — Serafim biomecânico apocalíptico com coroa, 3 olhos, núcleo NEXUS e asas de cristal */
    prototype:()=>
      defs(
        RG('50%','48%','58%',[['0%','#c084fc',.48],['50%','#7e22ce',.2],['100%','#06020d',0]],'bg')+
        G(0,1,0,0,[['0%','#7e22ce'],['55%','#e879f9'],['100%','#fde047']],'wing')
      )+
      C(60,54,58,`url(#${u}bg)`)+
      // starburst / anel orbital de energia fraturado atrás do boss
      `<circle cx="60" cy="52" r="48" fill="none" stroke="#f0abfc" stroke-width="1.6" stroke-dasharray="10 4 4 4" opacity=".75"/>`+
      `<circle cx="60" cy="52" r="38" fill="none" stroke="#fde047" stroke-width="1.2" opacity=".45"/>`+
      // ASAS DE CRISTAL-LÂMINA múltiplas abrindo por todo o quadro
      P('M2 16L42 46L18 66ZM6 52L40 62L14 90ZM14 86L42 78L24 114Z',`url(#${u}wing)`,.9)+
      P('M118 16L78 46L102 66ZM114 52L80 62L106 90ZM106 86L78 78L96 114Z',`url(#${u}wing)`,.9)+
      // exoesqueleto obsidiana e osso aberto no peito
      P('M30 120L36 66L60 56L84 66L90 120Z','#1c0e2e')+
      P('M60 56L84 66L90 120H60Z','#080312',.46)+
      P('M36 68L50 96L38 118ZM84 68L70 96L82 118Z','#e2e8f0',.25)+
      // CORAÇÃO SINGULARIDADE NEXUS exposto
      E(60,92,15,16,'#090312')+
      C(60,92,11,'#a855f7')+C(60,92,6.5,'#fde047')+C(60,92,3.2,'#fff')+
      // cabeça coroada biomecânica com TRÊS OLHOS psíquicos
      P('M42 18L48 2L56 16L60 0L64 16L72 2L78 18Z','#fde047')+
      P('M36 58L38 22L60 12L82 22L84 58L60 72Z','#2e184a')+
      P('M60 12L82 22L84 58L60 72Z','#0e061a',.4)+
      // terceiro olho na testa + dois olhos angulares
      P('M60 22L64 29L60 36L56 29Z','#fde047')+C(60,29,1.4,'#fff')+
      P('M41 38L56 44L44 50Z','#f5d0fe')+P('M79 38L64 44L76 50Z','#f5d0fe')+
      // veios de luz na mandíbula biomecânica
      K('M50 56L60 66L70 56','#c084fc',2)+C(60,60,2,'#fde047')
  };

  const fn=EN[kind]||EN.patrol;
  return `<svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMax meet">${fn()}</svg>`;
};

// Cenários próprios de cada capítulo
function cenario(ch){const R=(x,y,w,h,f,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" opacity="${o}"/>`,P=(d,f,o=1)=>`<path d="${d}" fill="${f}" opacity="${o}"/>`;let s='';
if(ch===1){s=R(0,0,1600,900,'#1a0a0e')+`<circle cx="1240" cy="170" r="90" fill="#c8303c"/>`;
for(let i=0;i<14;i++){const x=i*125-40,y=420-(i*73%5)*45,f=['#4a1d20','#2e2a35','#5a3418'][i%3];s+=R(x,y,118,640-y,f);for(let k=12;k<110;k+=18)s+=R(x+k,y+8,6,620-y,'#000',.3)}
for(let i=-10;i<40;i++)s+=P(`M${i*60} 340L${i*60+300} 640M${i*60+300} 340L${i*60} 640`,'none')+`<path d="M${i*60} 500L${i*60+140} 640M${i*60+140} 500L${i*60} 640" stroke="#8a7d80" stroke-width="2" opacity=".25"/>`;
s+=P('M230 0L0 640H520Z','#ffd9a0',.08)+P('M1000 0L760 640H1290Z','#ffd9a0',.07)}
else if(ch===2){s=R(0,0,1600,900,'#06131f');for(let i=0;i<8;i++){const x=i*215-30;s+=R(x,60,160,580,'#0e2a40');for(let y=90;y<620;y+=88){s+=R(x,y+66,160,8,'#3f7da6');for(let k=0;k<4;k++)s+=R(x+8+k*38,y+20+((i+k+y)%3)*8,32,46-((i+k+y)%3)*8,['#1d4763','#285a70','#14364f'][(i+k)%3])}}
for(let i=0;i<4;i++){const x=190+i*420;s+=R(x,0,4,110,'#111')+P(`M${x-30} 130L${x} 100L${x+34} 130Z`,'#8fd8ff')+P(`M${x-20} 130L${x-190} 640H${x+190}L${x+24} 130Z`,'#8fd8ff',.08)}}
else{s=R(0,0,1600,900,'#071612');for(let y=80;y<600;y+=130)s+=R(0,y,1600,14,'#15352c');
for(let i=0;i<5;i++){const x=90+i*330;s+=R(x-16,110,192,44,'#2b4a44')+`<rect x="${x}" y="154" width="160" height="430" rx="70" fill="#38f0a8" opacity=".17" stroke="#7fffd0" stroke-width="4"/>`+`<ellipse cx="${x+80}" cy="${360+i%2*40}" rx="34" ry="110" fill="#04100c" opacity=".75"/>`+R(x-16,582,192,58,'#2b4a44')+R(x+24,180,10,350,'#fff',.2);for(let k=0;k<7;k++)s+=`<circle cx="${x+25+(k*47)%110}" cy="${520-k*48}" r="${3+k%3*2}" fill="#aaffe0" opacity=".6"/>`}}
s+=R(0,640,1600,260,['#14090c','#050e17','#04100c'][ch-1])+R(0,640,1600,6,['#e11d35','#38bdf8','#38f0a8'][ch-1]);
for(let i=-8;i<=8;i++)s+=`<path d="M${800+i*90} 646L${800+i*330} 900" stroke="#fff" stroke-width="2" opacity=".07"/>`;return s}
(()=>{const old=renderArenaBackground;let vb,pr;renderArenaBackground=(ch=0)=>{const g=document.getElementById('vector-arena-bg');if(!g)return;if(vb===undefined){vb=g.getAttribute('viewBox');pr=g.getAttribute('preserveAspectRatio')}
const n=Number(ch||0),set=(k,v)=>v===null?g.removeAttribute(k):g.setAttribute(k,v);if(n>=1&&n<=3){set('viewBox','0 0 1600 900');set('preserveAspectRatio','xMidYMid slice');g.innerHTML=cenario(n)}else{set('viewBox',vb);set('preserveAspectRatio',pr);old(n)}}})();
addEventListener('load',()=>[1,2,3].forEach(n=>{const e=document.getElementById(`chap${n}-banner`);if(e)e.innerHTML=`<svg viewBox="0 150 1600 560" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%">${cenario(n)}</svg>`}));
