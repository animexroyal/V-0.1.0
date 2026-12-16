var TROPHY = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 6h20v6c6-2 10 1 10 6 0 6-5 10-11 11-1 3-3 5-6 6v5h7v6H14v-6h7v-5c-3-1-5-3-6-6C9 28 4 24 4 18c0-5 4-8 10-6V6z" fill="#ffc93c" stroke="#b45309" stroke-width="2.5"/></svg>';
var LOCK = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 22v-6a10 10 0 0 1 20 0v6" fill="none" stroke="#e5e7eb" stroke-width="5"/><rect x="8" y="21" width="32" height="22" rx="5" fill="#ffc93c" stroke="#b45309" stroke-width="2.5"/><circle cx="24" cy="30" r="4" fill="#7c2d12"/><path d="M24 32v6" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/></svg>';
var CHECK = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="#22c55e"/><path d="M15 25l6 6 12-13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

var ARENAS = [
  {tag:"ARENA TUTORIAL", nome:"Academia",            img:"assets/arena-tutorial.webp", min:null, acc:"#f5b942", bg:"linear-gradient(165deg,#4a2c02,#b45309)", desc:"Etapa inicial contra uma IA bem fraca, com trilha de recompensas de 5 marcos: Banner de Boas-Vindas no marco 1, Ryōs, a Moldura da Academia no marco 3 e um Baú Comum no marco 5. O tutorial inicial guiado é uma partida à parte: não conta como marco e não dá recompensa."},
  {tag:"ARENA 1",  nome:"Reino das Cerejeiras",      img:"assets/arena-01.webp", min:0,    acc:"#ff7eb6", bg:"linear-gradient(165deg,#3a1346,#d56aa8)", desc:"Castelos japoneses, cerejeiras e pontes de madeira."},
  {tag:"ARENA 2",  nome:"Floresta Mística",          img:"assets/arena-02.webp", min:300,  acc:"#4ade80", bg:"linear-gradient(165deg,#06201c,#1f7a5e)", desc:"Árvores gigantes, cristais mágicos e ruínas antigas."},
  {tag:"ARENA 3",  nome:"Reino Vulcânico",           img:"assets/arena-03.webp", min:700,  acc:"#ff6b35", bg:"linear-gradient(165deg,#1a0505,#8a2a0a)", desc:"Fortalezas escuras, rios de lava e brasas no ar."},
  {tag:"ARENA 4",  nome:"Cidade Cyberpunk",          img:"assets/arena-04.webp", min:1200,  acc:"#22d3ee", bg:"linear-gradient(165deg,#07041a,#5a1a7a)", desc:"Japão futurista com neon, prédios high-tech e canais."},
  {tag:"ARENA 5",  nome:"Templo Celestial",          img:"assets/arena-05.webp", min:1800, acc:"#facc15", bg:"linear-gradient(165deg,#2a5bd6,#c9a227)", desc:"Ilhas flutuantes, templos dourados e nuvens."},
  {tag:"ARENA 6",  nome:"Reino de Gelo Eterno",      img:"assets/arena-06.webp", min:2600, acc:"#7dd3fc", bg:"linear-gradient(165deg,#0c2a4a,#3d8bc2)", desc:"Castelos de cristal de gelo sob a aurora boreal."},
  {tag:"ARENA 7",  nome:"Deserto das Pirâmides Douradas", img:"assets/arena-07.webp", min:3500, acc:"#f59e0b", bg:"linear-gradient(165deg,#4a2a02,#c27803)", desc:"Pirâmides de ouro, oásis e tempestades de areia."},
  {tag:"ARENA 8",  nome:"Ilha Pirata Tempestuosa",   img:"assets/arena-08.webp", min:4500, acc:"#38bdf8", bg:"linear-gradient(165deg,#06283d,#0e6e8c)", desc:"Navios, tesouros escondidos e mar revolto."},
  {tag:"ARENA 9",  nome:"Abismo Submarino Luminoso", img:"assets/arena-09.webp", min:5800, acc:"#2dd4bf", bg:"linear-gradient(165deg,#02181f,#0b5e63)", desc:"Corais que brilham no fundo do oceano."},
  {tag:"ARENA 10", nome:"Trono do Dragão Sombrio",   img:"assets/arena-10.webp", min:7500, acc:"#f43f5e", bg:"linear-gradient(165deg,#1a0210,#6d0a2e)", desc:"O trono do dragão espera o campeão."},
  {tag:"ARENA 11", nome:"Reino Cogumelo",            img:"assets/arena-11.webp", min:10800, acc:"#f472b6", bg:"linear-gradient(165deg,#2a0a2e,#7c2d5e)", desc:"Cogumelos gigantes, casinhas de fada e riachos de cristal."},
  {tag:"ARENA 12", nome:"Trem Steampunk",            img:"assets/arena-12.webp", min:11500, acc:"#f59e0b", bg:"linear-gradient(165deg,#241203,#8a5a12)", desc:"Engrenagens, vapor e o trem que nunca para de girar a ilha."},
  {tag:"ARENA 13", nome:"Areia Vermelha",            img:"assets/arena-13.webp", min:12200, acc:"#fb923c", bg:"linear-gradient(165deg,#2b0d05,#9a3412)", desc:"Cânions vermelhos, templos de pedra e um oásis escondido."},
  {tag:"ARENA 14", nome:"Bambu Samurai",             img:"assets/arena-14.webp", min:13000, acc:"#4ade80", bg:"linear-gradient(165deg,#052e16,#166534)", desc:"Floresta de bambu, templos samurai e o portal torii."},
  {tag:"ARENA 15", nome:"Vulcão Verde",              img:"assets/arena-15.webp", min:14000, acc:"#84cc16", bg:"linear-gradient(165deg,#14240a,#3f6212)", desc:"O vulcão verde coberto de selva, ruínas e cachoeiras."},
  {tag:"ARENA 16", nome:"Reino Relógio",             img:"assets/arena-16.webp", min:14500, acc:"#facc15", bg:"linear-gradient(165deg,#1c1503,#92600a)", desc:"O castelo onde todos os relógios marcam a hora da batalha."},
  {tag:"ARENA 17", nome:"Cidade Coral",              img:"assets/arena-17.webp", min:15500, acc:"#22d3ee", bg:"linear-gradient(165deg,#04202b,#0e7490)", desc:"Palácios de coral e cachoeiras no meio do mar turquesa."},
  {tag:"ARENA 18", nome:"Fortaleza Vento",           img:"assets/arena-18.webp", min:16200, acc:"#60a5fa", bg:"linear-gradient(165deg,#0a1a33,#2563eb)", desc:"A fortaleza flutuante dos moinhos, acima das nuvens."},
  {tag:"ARENA 19", nome:"Templo Lua",                img:"assets/arena-19.webp", min:17000, acc:"#c4b5fd", bg:"linear-gradient(165deg,#141033,#4c1d95)", desc:"O templo da lua crescente e o lago das estrelas."},
  {tag:"ARENA 20", nome:"Cristal Negro",             img:"assets/arena-20.webp", min:18500, acc:"#a855f7", bg:"linear-gradient(165deg,#12041f,#581c87)", desc:"A arena final: o castelo sombrio cercado de cristais negros e correntes guarda o topo do arquipélago."}
];
/* Sistema de torres do jogo todo, pronto para ligar no código-fonte e
   no online: a vida/dano BASE das torres sobe conforme a arena e é
   multiplicada pelo nível do jogador (XP -> nível do jogador = nível
   das torres, +10% por nível até o 15).
     vida/dano final = base da arena x multiplicador do nível
   A IA joga equilibrada: torres no MESMO nível e na MESMA arena do
   jogador, com os mesmos valores (campo ai do retorno). */
var TOWER_ARENA_BASE = [
  {arena:0, label:"Tutorial", rei:{hp:2000, dmg:45}, princesa:{hp:1150, dmg:45}},
  {arena:1, label:"Arena 1", rei:{hp:2400, dmg:50}, princesa:{hp:1400, dmg:50}},
  {arena:2, label:"Arena 2", rei:{hp:2600, dmg:54}, princesa:{hp:1520, dmg:54}},
  {arena:3, label:"Arena 3", rei:{hp:2850, dmg:58}, princesa:{hp:1660, dmg:58}},
  {arena:4, label:"Arena 4", rei:{hp:3100, dmg:63}, princesa:{hp:1810, dmg:63}},
  {arena:5, label:"Arena 5", rei:{hp:3400, dmg:68}, princesa:{hp:1980, dmg:68}},
  {arena:6, label:"Arena 6", rei:{hp:3750, dmg:74}, princesa:{hp:2160, dmg:74}},
  {arena:7, label:"Arena 7", rei:{hp:4100, dmg:80}, princesa:{hp:2360, dmg:80}},
  {arena:8, label:"Arena 8", rei:{hp:4500, dmg:87}, princesa:{hp:2580, dmg:87}},
  {arena:9, label:"Arena 9", rei:{hp:4950, dmg:94}, princesa:{hp:2820, dmg:94}},
  {arena:10, label:"Arena 10", rei:{hp:5450, dmg:102}, princesa:{hp:3080, dmg:102}},
  {arena:11, label:"Arena 11", rei:{hp:5950, dmg:111}, princesa:{hp:3360, dmg:111}},
  {arena:12, label:"Arena 12", rei:{hp:6500, dmg:121}, princesa:{hp:3670, dmg:121}},
  {arena:13, label:"Arena 13", rei:{hp:7100, dmg:132}, princesa:{hp:4000, dmg:132}},
  {arena:14, label:"Arena 14", rei:{hp:7750, dmg:144}, princesa:{hp:4370, dmg:144}},
  {arena:15, label:"Arena 15", rei:{hp:8450, dmg:157}, princesa:{hp:4770, dmg:157}},
  {arena:16, label:"Arena 16", rei:{hp:9200, dmg:171}, princesa:{hp:5200, dmg:171}},
  {arena:17, label:"Arena 17", rei:{hp:10000, dmg:186}, princesa:{hp:5680, dmg:186}},
  {arena:18, label:"Arena 18", rei:{hp:10900, dmg:203}, princesa:{hp:6200, dmg:203}},
  {arena:19, label:"Arena 19", rei:{hp:11900, dmg:221}, princesa:{hp:6770, dmg:221}},
  {arena:20, label:"Arena 20", rei:{hp:13000, dmg:241}, princesa:{hp:7390, dmg:241}}
];
var TOWER_LEVEL_MULT = [1.0, 1.1, 1.21, 1.331, 1.464, 1.611, 1.772, 1.949, 2.144, 2.358, 2.594, 2.853, 3.138, 3.452, 3.797];
function towerStatsFor(level, arenaIdx){
  var lv = Math.max(1, Math.min(TOWER_LEVEL_MULT.length, Math.round(level) || 1));
  var ai = Math.max(0, Math.min(TOWER_ARENA_BASE.length - 1, Math.round(arenaIdx) || 0));
  var base = TOWER_ARENA_BASE[ai], mult = TOWER_LEVEL_MULT[lv - 1];
  function calc(b, m){ return { hp:Math.round(b.hp * m), dmg:Math.round(b.dmg * m) }; }
  var rei = calc(base.rei, mult), princesa = calc(base.princesa, mult);
  var nextLv = lv < TOWER_LEVEL_MULT.length ? lv + 1 : null;
  var nextAr = ai < TOWER_ARENA_BASE.length - 1 ? ai + 1 : null;
  return {
    level:lv, maxLevel:TOWER_LEVEL_MULT.length,
    arena:ai, arenaLabel:base.label, multiplier:mult,
    base:{ rei:{hp:base.rei.hp, dmg:base.rei.dmg},
           princesa:{hp:base.princesa.hp, dmg:base.princesa.dmg} },
    rei:rei, princesa:princesa,
    ai:{ level:lv, arena:ai, arenaLabel:base.label,
         rei:{hp:rei.hp, dmg:rei.dmg}, princesa:{hp:princesa.hp, dmg:princesa.dmg} },
    next: nextLv ? { level:nextLv, multiplier:TOWER_LEVEL_MULT[nextLv - 1],
      rei:calc(base.rei, TOWER_LEVEL_MULT[nextLv - 1]),
      princesa:calc(base.princesa, TOWER_LEVEL_MULT[nextLv - 1]) } : null,
    nextArena: nextAr !== null ? { arena:nextAr, label:TOWER_ARENA_BASE[nextAr].label,
      rei:calc(TOWER_ARENA_BASE[nextAr].rei, mult),
      princesa:calc(TOWER_ARENA_BASE[nextAr].princesa, mult) } : null,
    arenaTable: TOWER_ARENA_BASE.map(function(r){
      return { arena:r.arena, label:r.label,
        base:{rei:{hp:r.rei.hp,dmg:r.rei.dmg}, princesa:{hp:r.princesa.hp,dmg:r.princesa.dmg}},
        rei:calc(r.rei, mult), princesa:calc(r.princesa, mult) };
    }),
    levelTable: TOWER_LEVEL_MULT.map(function(m, i){
      return { level:i + 1, multiplier:m,
        rei:calc(base.rei, m), princesa:calc(base.princesa, m) };
    })
  };
}
window.__TOWER_ARENA_BASE = TOWER_ARENA_BASE;
window.__TOWER_LEVEL_MULT = TOWER_LEVEL_MULT;
window.__towerStatsFor = towerStatsFor;

/* Trilha de Troféus alongada: arenas em 0/300/700/1200/1800/2600/3500/
   4500/5800/7500 e topo em 10.000 troféus. As recompensas (TROPHY_ROAD)
   ficam espaçadas, com o intervalo crescendo conforme a arena, e entre
   elas há marcos vazios (EMPTY_MARKS): troféus em que não ganha nada,
   só o ponto na linha, igual à trilha do Clash Royale. */
var CARD_NAME = {
  ayumi:"Ayumi",kenji:"Kenji",kaito:"Kaito",riku:"Riku",goro:"Goro",sakura:"Sakura",
  hina:"Hina",haru:"Haru",daiki:"Daiki",renji:"Renji",reo:"Reo",toma:"Toma",yuki:"Yuki",
  akira:"Akira",luna:"Luna",fumio:"Fumio",daisuke:"Daisuke",teleporte:"Teleporte",
  "vento-absoluto":"Vento Absoluto",kira:"Kira",mei:"Mei",misa:"Misa",yuri:"Yuri",
  reika:"Reika",reina:"Reina",mayumi:"Mayumi",nami:"Nami","fogo-sombrio":"Fogo Sombrio",
  kael:"Kael",elina:"Elina",takeshi:"Takeshi",kai:"Kai",raito:"Raito",gabriel:"Gabriel",
  "raio-divino":"Raio Divino",ryuu:"Ryuu",rin:"Rin",marin:"Marin",momo:"Momo",
  "poder-celestial":"Poder Celestial",
  sylvaris:"Sylvaris",ignivar:"Ignivar",nerith:"Nerith",ventara:"Ventara",
  aurelion:"Aurelion",nocthar:"Nocthar"
};
/* Cartas por arena/pool, igual ao Clash Royale: alcançar uma arena
   LIBERA as cartas dela para aparecerem em baús e na loja; não entrega
   cópia direto na coleção. Cópia só vem de baú, compra ou recompensa
   explícita. Raridades são as do catálogo, sem exceção inventada.
   Tutorial/Treinamento: as 5 Comuns. Arena 1 · Reino das Cerejeiras
   (a arena da Sakura): Sakura, Hina e Teleporte liberam ali — é
   chegando nela que as cópias das três entram no pool de baús/loja.
   O baralho inicial de 8 (INITIAL_DECK, já na coleção do jogador
   novo) continua o mesmo: as 5 Comuns + as 3 da Arena 1, para o
   tutorial ter baralho completo. Carta NOVA segue a régua do
   Gabriel: Rara nova a partir da Arena 2, Épica da Arena 3,
   Lendária só da Arena 7 em diante (2 na Arena 7, 2 na 8, 1 na 9 e
   2 na 10) e Mítica só no fim (1 na Arena 8, 2 na Arena 9 e 2 na
   Arena 10). Nas demais, a distribuição espalha as cartas pela
   ilha/história de cada uma, sem padrão rígido (35 heróis + 5
   poderes = 40; GOD fora do pool). */
var INITIAL_DECK = ["ayumi","kenji","kaito","riku","goro","sakura","hina","teleporte"];
var ARENA_CARDS = {
  0:["ayumi","kenji","kaito","riku","goro"],
  1:["sakura","hina","teleporte"],
  2:["akira","haru","luna","vento-absoluto"],
  3:["misa","reika","mayumi","fogo-sombrio"],
  4:["fumio","renji","mei","kira"],
  5:["reina","yuri"],
  6:["reo","yuki","nami"],
  7:["daiki","toma","daisuke","kael","gabriel"],
  8:["marin","kai","raito"],
  9:["rin","momo","takeshi"],
  10:["ryuu","poder-celestial","elina","raio-divino"]
};
var CARD_ARENA = {}, CARD_RARITY = {
  ayumi:"comum",kenji:"comum",kaito:"comum",riku:"comum",goro:"comum",
  sakura:"rara",hina:"rara",akira:"rara",misa:"epica",teleporte:"rara",
  haru:"rara",daiki:"rara",renji:"rara",reo:"rara",
  toma:"rara",yuki:"rara",luna:"rara",fumio:"rara",daisuke:"rara",
  "vento-absoluto":"rara",
  kira:"epica",mei:"epica",yuri:"epica",reika:"epica",reina:"epica",
  mayumi:"epica",nami:"epica","fogo-sombrio":"epica",
  kael:"lendaria",elina:"lendaria",takeshi:"lendaria",kai:"lendaria",
  raito:"lendaria",gabriel:"lendaria","raio-divino":"lendaria",
  ryuu:"mitica",rin:"mitica",marin:"mitica",momo:"mitica","poder-celestial":"mitica",
  sylvaris:"god",ignivar:"god",nerith:"god",ventara:"god",aurelion:"god",nocthar:"god"
};
Object.keys(ARENA_CARDS).forEach(function(i){
  ARENA_CARDS[i].forEach(function(id){ CARD_ARENA[id] = Number(i); });
});
window.__ARENA_CARDS = ARENA_CARDS;
window.__INITIAL_DECK = INITIAL_DECK;
window.__CARD_ARENA = CARD_ARENA;
window.__CARD_RARITY = CARD_RARITY;
window.__CARD_NAME = CARD_NAME;
/* Estrutura de batalha das cartas GOD (base definida pelo Gabriel,
   numeros provisorios coerentes com custo 6-8 e raridade GOD; ajuste
   fino vem com os modelos 3D, baseados nos personagens atuais).
   Fonte unica: a Colecao mostra estes dados no detalhe da carta e o
   motor de batalha le daqui tipo/movimento/alvos/vida/dano/ritmo.
   - Sylvaris: construcao enraizada, nao anda nem ataca, gera Mana Sakura.
   - Ignivar (dragao) e Ventara (fenix): voadores, atravessam rio e
     torres pelo ceu; so quem alcanca o ceu (distancia/voador/torre)
     consegue acerta-los.
   - Nerith (baleia): alvo so torres, ignora tropas; ao bater numa
     torre trava nela e nao troca para outra ate ela cair.
   - Aurelion: papel provisorio coerente com a historia, habilidade
     final a definir (definido:false).
   - Nocthar: conceito em definicao (definido:false) — forma ancestral
     que ao ser destruida se divide em dois avatares/demonios menores
     (divideEm:2), estilo Golem; alternativa em estudo e ele ser
     invocador de demonios. A divisao entra no codigo quando o Gabriel
     fechar a ideia e o modelo 3D existir.
   As cartas continuam bloqueadas EM BREVE: fora de baralho, baus,
   loja e batalha ate os modelos 3D ficarem prontos. */
var GOD_BATTLE = {
  sylvaris:{tipo:"construcao", movimento:"fixa", alvos:"nenhum", cls:"construcao",
    vida:1700, dano:0, spd:0, rangeTiles:0, as:0, splashTiles:0, sp:"mana-sakura",
    manaGen:{quantidade:1, aCada:7}, duracao:42, definido:true,
    habilidade:["Raízes da Mana Sakura","Enraizada onde é invocada: não anda e não ataca. Gera +1 de Mana Sakura a cada 7s para o dono enquanto estiver de pé (dura até 42s, secando aos poucos)."],
    faz:"Construção de suporte: planta a Árvore Ancestral no seu lado do campo e acelera sua Mana Sakura. Proteja as raízes — as tropas inimigas atacam a árvore."},
  ignivar:{tipo:"tropa", movimento:"voador", alvos:"tropas-e-torres", cls:"mago",
    vida:1850, dano:170, spd:1.25, rangeTiles:3.6, as:1.4, splashTiles:1.3,
    sp:"sopro-primordial", definido:true,
    habilidade:["Sopro Primordial","Cospe fogo em área: o sopro atinge o alvo e quem estiver perto dele."],
    faz:"Dragão voador: atravessa o rio e as torres pelo céu, sem usar as pontes. Só tropas que alcançam o céu (à distância ou voadoras) e as torres conseguem acertá-lo."},
  nerith:{tipo:"tropa", movimento:"terrestre", alvos:"torres", cls:"tanque",
    vida:2900, dano:240, spd:0.85, rangeTiles:1.2, as:1.6, splashTiles:0,
    sp:"foco-da-mare", travaTorre:true, definido:true,
    habilidade:["Foco da Maré","Ignora todas as tropas e vai direto nas torres. Ao começar a bater numa torre, trava nela e não troca para outra até ela cair."],
    faz:"Tanque focada em torres: nada direto para a torre inimiga sem se distrair com as tropas no caminho. Defenda com tropas — ela não vai parar para lutar com elas."},
  ventara:{tipo:"tropa", movimento:"voador", alvos:"tropas-e-torres", cls:"arqueiro",
    vida:1400, dano:135, spd:1.7, rangeTiles:4.6, as:1.1, splashTiles:1.0,
    sp:"penas-da-tempestade", definido:true,
    habilidade:["Penas da Tempestade","As penas de vento e raio atingem o alvo e quem estiver perto dele."],
    faz:"Fênix voadora e rápida: cruza o campo pelo céu, por cima do rio e das torres. Só tropas que alcançam o céu (à distância ou voadoras) e as torres conseguem acertá-la."},
  aurelion:{tipo:"tropa", movimento:"terrestre", alvos:"tropas-e-torres", cls:"mago",
    vida:2000, dano:160, spd:1.15, rangeTiles:4.2, as:1.3, splashTiles:0,
    sp:null, definido:false,
    habilidade:["A definir","Papel provisório: kirin solar terrestre de alcance médio, o juiz dos deuses. A habilidade final ainda vai ser definida."],
    faz:"Provisório: tropa terrestre de alcance médio que ataca tropas e torres com a luz do amanhecer. O papel final dele ainda vai ser definido."},
  nocthar:{tipo:"tropa", movimento:"terrestre", alvos:"tropas-e-torres", cls:"tanque",
    vida:3200, dano:225, spd:1.0, rangeTiles:1.3, as:1.5, splashTiles:0,
    sp:null, definido:false, conceito:"divide-em-dois-ao-ser-destruido", divideEm:2,
    habilidade:["Divisão do Abismo (conceito em definição)","Ideia em definição: a forma ancestral ataca tropas e torres e, ao ser destruída, se divide em dois avatares/demônios menores que continuam lutando. Alternativa ainda em estudo: Nocthar invocador, chamando demônios durante a batalha."],
    faz:"Conceito em definição: tanque terrestre de corpo a corpo em forma ancestral; quando ela cai, dois avatares/demônios menores nascem no lugar. O Gabriel ainda está decidindo entre isso e o Nocthar invocador de demônios."}
};
window.__GOD_BATTLE = GOD_BATTLE;
window.__GOD_LABELS = {
  tipo:{construcao:"Construção", tropa:"Tropa"},
  movimento:{fixa:"Fixa · enraizada no chão", voador:"Voador · pelo céu, sem pontes",
             terrestre:"Terrestre · avança livre até a torre inimiga"},
  alvos:{nenhum:"Nenhum · não ataca", torres:"Somente torres",
         "tropas-e-torres":"Tropas e torres"}
};
window.__velLabel = function(spd){
  return spd < 1.15 ? "Lenta" : spd < 1.55 ? "Média" : spd <= 2.05 ? "Rápida" : "Muito rápida";
};
window.__ARENAS = ARENAS;
var CARD_RARITY_META = {
  comum:{nome:"Comum",cor:"#c3ccdd"}, rara:{nome:"Rara",cor:"#3b9bf6"},
  epica:{nome:"Épica",cor:"#b26bff"}, lendaria:{nome:"Lendária",cor:"#ffb02e"},
  mitica:{nome:"Mítica",cor:"#ff5da2"}, god:{nome:"GOD",cor:"#22d3ee"}
};
var CHEST_NAME = {comum:"Baú Comum",raro:"Baú Raro",epico:"Baú Épico",
  lendario:"Baú Lendário",especial:"Baú Especial",alpha:"Baú Alpha"};
/* recompensa de entrada de cada arena (índice em ARENAS; 1 = Arena 1, sem prêmio) */
var ARENA_ENTRY = {
  2:{coins:300,chest:"raro"},          /* Arena 2 · 300 troféus */
  3:{gems:40,chest:"raro"},            /* Arena 3 · 700 */
  4:{gems:60,chest:"epico"},           /* Arena 4 · 1200 */
  5:{gems:90,chest:"lendario"},        /* Arena 5 · 1800 */
  6:{gems:120,chest:"especial"},       /* Arena 6 · 2600 */
  7:{gems:150,chest:"especial"},       /* Arena 7 · 3500 */
  8:{gems:180,chest:"especial"},       /* Arena 8 · 4500 */
  9:{gems:220,chest:"especial"},       /* Arena 9 · 5800 */
  10:{gems:300,chest:"especial"},      /* Arena 10 · 7500 */
  11:{gems:350,chest:"especial"},      /* Arena 11 · 10800 */
  12:{gems:400,chest:"especial"},      /* Arena 12 · 11500 */
  13:{gems:450,chest:"especial"},      /* Arena 13 · 12200 */
  14:{gems:500,chest:"especial"},      /* Arena 14 · 13000 */
  15:{gems:550,chest:"especial"},      /* Arena 15 · 14000 */
  16:{gems:600,chest:"especial"},      /* Arena 16 · 14500 */
  17:{gems:650,chest:"especial"},      /* Arena 17 · 15500 */
  18:{gems:700,chest:"especial"},      /* Arena 18 · 16200 */
  19:{gems:750,chest:"especial"},      /* Arena 19 · 17000 */
  20:{gems:800,chest:"especial"}       /* Arena 20 · 18500 */
};
/* equipamentos especiais de cada arena (índice em ARENAS): aparecem na
   respectiva arena da Trilha e desbloqueiam na Coleção ao alcançar os
   troféus daquela arena. Os dois míticos ficam na arena final. */
var ARENA_GEAR = {
  1:["Katana das Pétalas","Broche de Cerejeira"],
  2:["Manto da Floresta Mística","Botas Vaga-lume"],
  3:["Elmo de Obsidiana","Punhos de Magma","Lâmina Vulcânica"],
  4:["Chip Neon","Armadura Cibernética","Botas Anti-gravidade"],
  5:["Halo Celestial","Manoplas do Trovão"],
  10:["Espada das Estrelas","Coração do Reino"]
};
function arenaGearItems(i){
  if (!window.__EQ || !ARENA_GEAR[i]) return [];
  return ARENA_GEAR[i].map(function(name){
    return window.__EQ.ITEMS.filter(function(it){ return it.name === name; })[0];
  }).filter(Boolean);
}
/* Alcançar a arena só coloca o especial no POOL de baús/loja.
   Ele NÃO entra direto na mochila: quantidade só vem de baú/compra/
   recompensa explícita (window.__EQ.grant). */
function syncArenaGear(){
  if (!window.__EQ) return;
  var changed = false;
  Object.keys(ARENA_GEAR).forEach(function(i){
    var should = arenaReached(Number(i));
    arenaGearItems(i).forEach(function(it){
      it.arenaPool = Number(i);
      if (it.pool !== should){ it.pool = should; changed = true; }
    });
  });
  if (changed) window.__EQ.refresh();
}
window.__syncArenaGear = syncArenaGear;
var TRAIL_END = 20000;   /* topo da trilha, acima da Arena 20 (18500) */
var TROPHY_ROAD = [
  /* Arena 1 · 0 a 300 — cartas da Arena 1 */
  {at:20,coins:100},{at:80,card:["sakura",1]},{at:140,card:["hina",1]},
  {at:200,chest:"comum"},{at:260,card:["ayumi",6]},
  /* Arena 2 · 300 a 700 — cartas até a Arena 2 */
  {at:350,card:["haru",2]},{at:430,gems:15},{at:510,card:["luna",1]},
  {at:590,chest:"raro"},{at:670,card:["haru",4]},
  /* Arena 3 · 700 a 1200 — cartas até a Arena 3 */
  {at:760,card:["reika",1]},{at:860,coins:400},{at:960,card:["fogo-sombrio",1]},
  {at:1060,chest:"epico"},{at:1160,card:["reika",2]},
  /* Arena 4 · 1200 a 1800 — cartas até a Arena 4 */
  {at:1260,card:["mei",1]},{at:1360,gems:30},{at:1460,card:["renji",2]},
  {at:1560,chest:"epico"},{at:1660,card:["fumio",3]},{at:1760,card:["yuri",1]},
  /* Arena 5 · 1800 a 2600 — cartas até a Arena 5 */
  {at:1900,card:["yuri",1]},{at:2025,coins:800},{at:2150,card:["reina",1]},
  {at:2275,chest:"lendario"},{at:2400,card:["mei",1]},{at:2525,card:["kira",1]},
  /* Arena 6 · 2600 a 3500 — cartas até a Arena 6 */
  {at:2700,card:["yuki",2]},{at:2880,gems:60},{at:3060,card:["reo",2]},
  {at:3240,chest:"lendario"},{at:3420,card:["nami",1]},
  /* Arena 7 · 3500 a 4500 — cartas até a Arena 7 */
  {at:3620,card:["daiki",2]},{at:3820,coins:1500},{at:4020,card:["toma",2]},
  {at:4220,chest:"especial"},{at:4420,card:["kael",1]},
  /* Arena 8 · 4500 a 5800 — Marin (mítica) entra no pool */
  {at:4620,card:["nami",1]},{at:4840,gems:100},{at:5060,card:["kai",1]},
  {at:5280,chest:"especial"},{at:5500,card:["marin",1]},{at:5720,card:["daisuke",2]},
  /* Arena 9 · 5800 a 7500 — Rin e Momo (míticas) entram no pool */
  {at:5960,card:["rin",1]},{at:6240,coins:3000},{at:6520,card:["momo",1]},
  {at:6800,chest:"especial"},{at:7080,card:["takeshi",1]},{at:7360,card:["fogo-sombrio",1]},
  /* Arena 10 · 7500 a 10800 — Ryuu e Poder Celestial */
  {at:8000,card:["poder-celestial",1]},{at:8400,gems:200},{at:8800,card:["elina",1]},
  {at:9200,card:["raio-divino",1]},{at:9600,card:["ryuu",1]},
  {at:10000,coins:10000,chest:"especial"},
  /* Arenas 11-20 · extensao da trilha (copias das cartas mais raras) */
  {at:11000,card:["marin",1]},{at:11300,gems:150},
  {at:11750,chest:"especial"},{at:12000,card:["rin",1]},
  {at:12450,coins:5000},{at:12750,card:["momo",1]},
  {at:13250,gems:200},{at:13600,card:["ryuu",1]},{at:13850,chest:"especial"},
  {at:14200,card:["poder-celestial",1]},{at:14400,coins:6000},
  {at:14800,card:["elina",1]},{at:15200,gems:250},
  {at:15800,chest:"especial"},{at:16050,card:["raio-divino",1]},
  {at:16500,coins:8000},{at:16800,card:["marin",1]},
  {at:17300,gems:300},{at:17700,card:["rin",1]},{at:18100,chest:"especial"},
  {at:19000,card:["ryuu",1]},{at:19500,gems:400},
  {at:20000,coins:20000,chest:"especial"}
];
/* marcos vazios entre as recompensas: nesses troféus não ganha nada */
var EMPTY_MARKS = [
  50,110,170,230,                 /* Arena 1 */
  390,470,550,630,                /* Arena 2 */
  810,910,1010,1110,              /* Arena 3 */
  1310,1410,1510,1610,1710,       /* Arena 4 */
  1950,2100,2225,2350,2475,       /* Arena 5 */
  2790,2970,3150,3330,            /* Arena 6 */
  3720,3920,4120,4320,            /* Arena 7 */
  4730,4950,5170,5390,5610,       /* Arena 8 */
  6100,6380,6660,6940,7220,       /* Arena 9 */
  7800,8200,8600,9000,9400,9800,  /* Arena 10 */
  11150,11880,12600,13420,14300,15000,15920,16650,17500,17900,19250,19750
];
var claimedRewards = {};   /* jogador novo: nada coletado ainda */
function fmtNum(n){ return n.toLocaleString("pt-BR"); }
function rewardLabel(r){
  var parts = [];
  if (r.coins) parts.push(fmtNum(r.coins) + " Ryōs de Ouro");
  if (r.gems) parts.push(fmtNum(r.gems) + " Cristais");
  if (r.chest) parts.push(CHEST_NAME[r.chest]);
  if (r.card) parts.push(CARD_NAME[r.card[0]] + " ×" + r.card[1]);
  return parts.join(" + ");
}
function rewardImgs(r){
  var imgs = [];
  if (r.card) imgs.push("assets/carta/" + r.card[0] + ".webp");
  if (r.chest) imgs.push("assets/bau-" + r.chest + ".webp");
  if (r.gems) imgs.push("assets/cristal.webp");
  if (r.coins) imgs.push("assets/ryo.webp");
  return imgs;
}
function rewardState(key, at){
  if (claimedRewards[key]) return "claimed";
  return trophies >= at ? "available" : "locked";
}
function claimableCount(){
  var n = 0;
  TROPHY_ROAD.forEach(function(r){ if (rewardState("r" + r.at, r.at) === "available") n++; });
  Object.keys(ARENA_ENTRY).forEach(function(i){
    if (rewardState("a" + i, ARENAS[i].min) === "available") n++;
  });
  return n;
}
function updateArenaBadge(){
  var badge = document.getElementById("arenaBadge");
  if (!badge) return;
  var n = claimableCount();
  badge.textContent = n;
  badge.style.display = n ? "grid" : "none";
}
function collectReward(key, at, r){
  var st = rewardState(key, at);
  if (st === "claimed"){ showToast(rewardLabel(r) + " — recompensa já coletada"); return; }
  if (st === "locked"){
    showToast("Faltam " + fmtNum(at - trophies) + " troféus para " + rewardLabel(r));
    return;
  }
  claimedRewards[key] = true;
  /* grava na hora: recompensa só de baú não mexe na carteira nem na
     coleção, então sem isto o "coletado" só iria pro save na
     conferência periódica — fechar o jogo antes reabria a recompensa */
  if (window.__SAVE) window.__SAVE.markDirty();
  if ((r.coins || r.gems) && window.__addWallet) window.__addWallet(r.coins || 0, r.gems || 0);
  if (r.card && window.__grantCard) window.__grantCard(r.card[0], r.card[1]);
  var top = trailScroll.scrollTop;
  renderTrail();
  trailScroll.scrollTop = top;
  if (r.chest && window.__openChest) window.__openChest(r.chest);
  else showToast("Coletado: " + rewardLabel(r) + "!");
}

/* Jogador novo comeca na Arena Tutorial (Academia), contra uma IA bem
   fraca. O TUTORIAL INICIAL guiado (escolha Noob) e uma PARTIDA A
   PARTE: nao faz parte de marco nenhum, nao faz parte da trilha e nao
   da recompensa -- igual a escolha Pro Player, que tambem nao da nada.
   A trilha comeca depois, vencendo batalhas na Academia pelo BATALHAR:
   TRILHA DE RECOMPENSAS com 5 MARCOS, igual a trilha das outras arenas:
   nao sao niveis de desbloqueio, sao marcos com premio. Cada marco da
   XP + recompensa; o marco 1 da o Banner de Boas-Vindas, o marco 3 da
   a Moldura da Academia (madeira) e o marco 5 da um Bau Comum (abre
   na animacao de bau) e fecha a trilha, chegando a Arena 1 e liberando
   a moldura das Cerejeiras. O Bau Alpha NAO entra aqui: fica escondido
   no codigo para uma aba futura. */
var TUTORIAL_LEVELS = 5; /* total de marcos da trilha do tutorial */
var TUTORIAL_REWARDS = [
  {xp:25, ryo:50, banner:true, img:"assets/banners/banner-boas-vindas.webp",
   nome:"50 Ryōs de Ouro + Banner de Boas-Vindas 🌸", curto:"Banner<br>🌸"},
  {xp:30, ryo:75,  img:"assets/ryo.webp", nome:"75 Ryōs de Ouro", curto:"75 Ryōs"},
  {xp:35, frame:"moldura-00-academia", img:"assets/molduras/moldura-00-academia.webp",
   nome:"Moldura da Academia (madeira)", curto:"Moldura<br>madeira"},
  {xp:40, ryo:100, img:"assets/ryo.webp", nome:"100 Ryōs de Ouro", curto:"100 Ryōs"},
  {xp:60, chest:"comum", img:"assets/bau-comum.webp", nome:"Baú Comum", curto:"Baú<br>Comum"}
];
var TUTORIAL_XP = TUTORIAL_REWARDS.map(function(r){ return r.xp; });
var tutorialLevel = 1; /* proximo marco da trilha (1 a 5); nome interno antigo */
var tutorialDone = false;
var trophies = 0;
var trophyListeners = [];
window.__onTrophies = function(fn){ trophyListeners.push(fn); };
function notifyProgress(){
  if (window.__SAVE) window.__SAVE.markDirty();
  renderTrail();
  renderLobby();
  trophyListeners.forEach(function(fn){ fn(trophies); });
}
/* trofeus so mudam jogando (vitoria/derrota na batalha) ou na virada
   de temporada; arena acima fica bloqueada ate ganhar os trofeus */
function setTrophies(v){
  trophies = Math.max(0, Math.min(TRAIL_END, Math.round(v)));
  notifyProgress();
}
window.__setTrophies = setTrophies;
function tutorialConcluidos(){ return tutorialDone ? TUTORIAL_LEVELS : tutorialLevel - 1; }
function tutorialRewardLabel(lv){
  var r = TUTORIAL_REWARDS[lv - 1];
  return "+" + r.xp + " XP e " + r.nome +
    (lv === 3 ? " + equipamentos de madeira liberados (conjunto da Academia)" : "");
}
window.__tutorialState = function(){
  var feitos = tutorialConcluidos();
  return { done:tutorialDone, level:tutorialLevel, total:TUTORIAL_LEVELS,
    concluidos:feitos, marcoAtual:tutorialDone ? TUTORIAL_LEVELS : tutorialLevel,
    marcosConcluidos:feitos, totalMarcos:TUTORIAL_LEVELS,
    xpRewards:TUTORIAL_XP.slice(),
    rewards:TUTORIAL_REWARDS.map(function(r, i){
      return { marco:i + 1, xp:r.xp, ryo:r.ryo || 0, frame:r.frame || null,
        banner:!!r.banner,
        chest:r.chest || null, img:r.img, nome:r.nome, curto:r.curto,
        label:tutorialRewardLabel(i + 1),
        estado: tutorialDone || i + 1 < tutorialLevel ? "feito"
          : i + 1 === tutorialLevel ? "atual" : "bloqueado" };
    }),
    nextReward: tutorialDone ? null : TUTORIAL_REWARDS[tutorialLevel - 1],
    frameUnlocked: feitos >= 3, equipmentUnlocked: feitos >= 3,
    xpNext: tutorialDone ? 0 : TUTORIAL_XP[tutorialLevel - 1] };
};
/* tiles dos 5 marcos (Trilha e perfil): icone da recompensa + XP + estado */
function tutorialLevelsHtml(){
  var html = "";
  for (var lv = 1; lv <= TUTORIAL_LEVELS; lv++){
    var r = TUTORIAL_REWARDS[lv - 1];
    var st = tutorialDone || lv < tutorialLevel ? "feito"
      : lv === tutorialLevel ? "now" : "locked";
    var stTxt = st === "feito" ? "Coletado ✓" : st === "now" ? "Próximo marco" : "Bloqueado";
    html += '<button class="tut-lv ' + st +
      (r.banner ? " special-banner" : r.frame ? " special-frame" : r.chest ? " special-chest" : "") +
      '" type="button" data-tut-lv="' + lv + '"' +
      ' aria-label="Marco ' + lv + " da trilha do tutorial: " + tutorialRewardLabel(lv) +
      ". " + stTxt + '">' +
      "<b>" + lv + "</b>" +
      '<span class="rw-ic"><img src="' + r.img + '" alt="" loading="lazy"></span>' +
      '<span class="rw">' + r.curto + "</span>" +
      '<span class="xp-rw">+' + r.xp + " XP</span>" +
      '<span class="st">' + stTxt + "</span>" +
      (st === "feito" ? '<span class="mini-check">' + CHECK + "</span>" : "") +
      "</button>";
  }
  return html;
}
window.__tutorialLevelsHtml = tutorialLevelsHtml;
function tutorialRewardToast(lv){
  var r = TUTORIAL_REWARDS[lv - 1];
  if (tutorialDone || lv < tutorialLevel)
    showToast("Marco " + lv + " da trilha do tutorial coletado: " + tutorialRewardLabel(lv) + "!");
  else if (lv === tutorialLevel)
    showToast("Próximo marco (" + lv + " de " + TUTORIAL_LEVELS + "): vença na Arena Tutorial para ganhar " +
      tutorialRewardLabel(lv) + ".");
  else
    showToast("Marco " + lv + " bloqueado — recompensa: " + tutorialRewardLabel(lv) +
      ". Alcance o marco " + tutorialLevel + " primeiro.");
}
window.__tutorialRewardToast = tutorialRewardToast;
/* chamado SO na vitoria da batalha do tutorial: alcanca o proximo marco
   da trilha e entrega a recompensa dele (XP sobe o nivel do jogador =
   nivel das torres; Ryos vao para a carteira; marco 3 libera a Moldura
   da Academia no perfil; marco 5 entrega o Bau Comum) */
window.__completeTutorialLevel = function(){
  if (tutorialDone) return window.__tutorialState();
  var marco = tutorialLevel;
  var r = TUTORIAL_REWARDS[marco - 1];
  if (tutorialLevel >= TUTORIAL_LEVELS) tutorialDone = true;
  else tutorialLevel++;
  var ganho = window.__addXp ? window.__addXp(r.xp, {silent:true}) : null;
  if (r.ryo && window.__addWallet) window.__addWallet(r.ryo, 0);
  notifyProgress();
  var st = window.__tutorialState();
  st.marco = marco;
  st.reward = { marco:marco, xp:r.xp, ryo:r.ryo || 0, frame:r.frame || null,
    banner:!!r.banner,
    chest:r.chest || null, img:r.img, nome:r.nome, label:tutorialRewardLabel(marco) };
  st.xpReward = r.xp;
  st.playerLevel = ganho ? ganho.level : null;
  st.leveledUp = !!(ganho && ganho.leveledUp);
  return st;
};
window.__advanceTutorialTrail = window.__completeTutorialLevel;
window.__resetTutorial = function(){
  tutorialLevel = 1; tutorialDone = false; trophies = 0;
  notifyProgress();
};
window.__player = function(){
  var a = ARENAS[currentIdx()];
  return { trofeus:trophies, arena:currentIdx(), arenaTag:a.tag, arenaNome:a.nome,
    tutorialDone:tutorialDone, tutorialLevel:tutorialLevel, tutorialTotal:TUTORIAL_LEVELS,
    tutorialMarco:tutorialDone ? TUTORIAL_LEVELS : tutorialLevel,
    tutorialMarcosFeitos:tutorialConcluidos() };
};
/* arena já alcançada? A Arena 1 vem ao fechar a trilha do tutorial (min 0 sozinho
   não basta); as demais pedem os troféus dela. */
function arenaReached(i){
  if (i <= 0) return true;
  if (i === 1) return tutorialDone;
  return tutorialDone && trophies >= ARENAS[i].min;
}
window.__arenaReached = arenaReached;
/* save: trilha do tutorial, troféus e recompensas já coletadas
   (cr = claimedRewards; sem ele, reabrir o jogo liberava coletar
   a mesma recompensa da trilha infinitas vezes — bug apontado
   pelo Kaiser). Save antigo sem cr abre com nada coletado, igual
   a antes; a primeira coleta já grava o campo. */
if (window.__SAVE) window.__SAVE.register("trilha", {
  get: function(){
    var cr = {};
    Object.keys(claimedRewards).forEach(function(k){
      if (claimedRewards[k] === true) cr[k] = true;
    });
    return { tl:tutorialLevel, td:tutorialDone, tr:trophies, cr:cr };
  },
  set: function(d){
    var U = window.__SAVE.util;
    tutorialDone = d.td === true;
    tutorialLevel = Math.round(U.num(d.tl, 1, 1, TUTORIAL_LEVELS));
    if (tutorialDone) tutorialLevel = TUTORIAL_LEVELS;
    trophies = Math.round(U.num(d.tr, 0, 0, TRAIL_END));
    claimedRewards = {};
    if (U.isObj(d.cr)){
      /* só aceita chave de recompensa que existe de verdade:
         "r<troféus>" da estrada e "a<arena>" da entrada */
      var valid = {};
      TROPHY_ROAD.forEach(function(r){ valid["r" + r.at] = true; });
      Object.keys(ARENA_ENTRY).forEach(function(i){ valid["a" + i] = true; });
      Object.keys(d.cr).forEach(function(k){
        if (d.cr[k] === true && valid[k]) claimedRewards[k] = true;
      });
    }
    notifyProgress();
  }
}, 10);

function currentIdx(){
  if (!tutorialDone) return 0;   /* ainda na Arena Tutorial */
  var cur = 1;
  ARENAS.forEach(function(a, i){ if (a.min !== null && trophies >= a.min) cur = i; });
  return cur;
}
function nextArena(){
  var cur = currentIdx();
  return cur + 1 < ARENAS.length ? ARENAS[cur + 1] : null;
}
function progressPct(){
  if (!tutorialDone)
    return Math.max(3, Math.round((tutorialLevel - 1) / TUTORIAL_LEVELS * 100));
  var cur = ARENAS[currentIdx()], nxt = nextArena();
  var hi = nxt ? nxt.min : TRAIL_END;   /* na Arena 10, a barra vai até o topo */
  return Math.max(3, Math.min(100, Math.round((trophies - cur.min) / (hi - cur.min) * 100)));
}

/* ---------- lobby: arena atual do jogador ----------
   No lobby fica só o símbolo de troféu com o número; nome da arena,
   progresso e marcos do tutorial moram dentro da Trilha de Troféus. */
var img = document.getElementById('arenaImg');
var trof = document.getElementById('arenaTrof');
var sub = document.getElementById('battleSub');

function renderLobby(){
  var idx = currentIdx();
  var a = ARENAS[idx];
  document.documentElement.style.setProperty('--acc', a.acc);
  /* antes de fechar o tutorial inicial guiado (Noob, ou ainda sem
     escolha), o BATALHAR abre essa partida a parte -- nao e o marco 1.
     Pro Player (ou tutorial inicial ja feito/pulado) vai direto pro
     marco 1 da trilha. Nenhuma das duas escolhas da recompensa. */
  var introPendente = !tutorialDone && tutorialConcluidos() === 0 &&
    window.__animexEntryChoice !== "pro" && !window.__guidedTutorialDone;
  sub.textContent = tutorialDone
    ? 'Contra IA · ' + a.nome
    : introPendente
    ? 'Tutorial inicial com a Ayumi 🌸'
    : 'Contra IA fraca · Marco ' + tutorialLevel + '/' + TUTORIAL_LEVELS + ' da trilha';
  img.src = a.img;
  img.classList.toggle('is-tutorial', idx === 0);
  img.alt = 'Modelo da arena ' + a.nome + ' — toque para abrir a Trilha de Troféus';
  trof.textContent = fmtNum(trophies);
  updateArenaBadge();
}
window.__renderLobby = renderLobby;

/* ---------- trilha ---------- */
var trail = document.getElementById('trail');
var trailScroll = document.getElementById('trailScroll');
var road = document.getElementById('road');
/* dimensões reais das imagens das ilhas (mesma ordem de ARENAS): vão como
   width/height no <img> para o navegador reservar a altura exata de cada
   cartão ANTES da imagem carregar. Sem isso o cartão nasce "encolhido",
   a rolagem é calculada nessa altura errada e, quando as imagens das
   ilhas de cima carregam e expandem os cartões, a arena atual é
   empurrada para baixo da tela (abria mostrando a arena seguinte). */
var ARENA_MODEL_DIM = [
  [791,745],[755,851],[717,873],[763,860],[755,836],[655,852],
  [791,852],[834,741],[762,755],[620,853],[782,833],
  [560,623],[560,616],[560,609],[560,633],[560,606],
  [560,615],[560,613],[560,600],[560,614],[560,617]
];

/* Pedaço de terra de cada arena na estrada: as 21 artes do catálogo
   (assets/trilha/pedaco-NN.webp, recortadas com fundo transparente),
   uma por arena — Academia, Cerejeiras, Floresta, Vulcânico, Cyberpunk,
   Celestial, Gelo, Deserto, Pirata, Abismo e Dragão Sombrio. O pedaço
   só aparece onde ganha recompensa, com o prêmio pequeno em cima. */
function platStyle(arenaIdx){
  return '--ac:' + ARENAS[arenaIdx].acc;
}
function slabSrc(arenaIdx){
  return 'assets/trilha/pedaco-' + (arenaIdx < 10 ? '0' : '') + arenaIdx + '.webp';
}
/* item da recompensa em cima da plataforma: nossa carta com ×N, nosso
   baú, Ryōs de Ouro ou Cristal com a quantidade — igual ao formato da
   referência, com as artes do Animex Royal */
function rewardItemHtml(r){
  var h = '';
  if (r.card){
    h += '<span class="rw-card"><img src="assets/carta/' + r.card[0] +
      '.webp" alt="" loading="lazy"><span class="x">×' + r.card[1] + '</span></span>';
  }
  if (r.chest){
    h += '<img src="assets/bau-' + r.chest + '.webp" alt="" loading="lazy"' +
      (r.coins || r.gems ? ' class="small"' : '') + '>';
  }
  if (r.gems){
    h += '<img src="assets/cristal.webp" alt="" loading="lazy" class="small">' +
      '<span class="rw-amt">' + fmtNum(r.gems) + '</span>';
  }
  if (r.coins){
    h += '<img src="assets/ryo.webp" alt="" loading="lazy" class="small">' +
      '<span class="rw-amt">' + fmtNum(r.coins) + '</span>';
  }
  return h;
}
function platRow(o){
  var el = document.createElement('div');
  el.className = 't-row';
  var badge = o.state === 'claimed' ? '<span class="st-badge">' + CHECK + '</span>'
    : o.state === 'locked' ? '<span class="st-badge">' + LOCK + '</span>' : '';
  var tag = o.state === 'available' ? '<span class="collect-tag">Coletar!</span>' : '';
  el.innerHTML =
    '<span class="t-num">' + o.num + '</span>' +
    '<button class="plat ' + (o.side === 0 ? 'side-l' : 'side-r') + ' ' + (o.state || '') +
      '" style="' + platStyle(o.arenaIdx) + '" aria-label="' + o.aria + '">' +
      '<img class="slab-img" src="' + slabSrc(o.arenaIdx) + '" alt="" loading="lazy">' +
      (o.item ? '<span class="rw-item">' + o.item + '</span>' : '') +
      (o.label ? '<span class="rw-label">' + o.label + '</span>' : '') +
      badge + tag +
    '</button>';
  el.querySelector('.plat').addEventListener('click', o.onClick);
  return el;
}

var GATE_CROWN = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M12 72L8 32l24 18L50 20l18 30 24-18-4 40z" fill="#f5c542" stroke="#c98a12" stroke-width="4" stroke-linejoin="round"/><rect x="12" y="74" width="76" height="10" rx="4" fill="#f5c542" stroke="#c98a12" stroke-width="4"/></svg>';

/* Portão da arena, igual à referência: modelo da nossa arena, nome dela,
   faixa com ARENA N + troféus e "Cartas desbloqueadas:" com as nossas
   cartas daquela arena (cinzas com cadeado enquanto não chegou nela).
   Sem blocos de informação: torres/equipamentos ficam nas telas deles. */
function arenaCard(a, i){
  var cur = currentIdx();
  var locked = i > 0 && !arenaReached(i);
  var el = document.createElement('section');
  el.className = 't-arena' + (locked ? ' locked' : '') + (i === cur ? ' current' : '') + (i < cur ? ' done-arena' : '');
  el.style.setProperty('--ac', a.acc);
  el.id = 't-arena-' + i;
  var nxt = nextArena();
  var markSub = !tutorialDone
    ? 'Feche a trilha do tutorial (5 marcos) para chegar à Arena 1'
    : nxt
    ? 'Faltam ' + fmtNum(nxt.min - trophies) + ' troféus para a ' + nxt.tag.toLowerCase().replace('arena', 'Arena')
    : (trophies >= TRAIL_END
      ? 'Topo da trilha alcançado!'
      : 'Faltam ' + fmtNum(TRAIL_END - trophies) + ' troféus para o topo da trilha');
  var arenaCards = ARENA_CARDS[i] || [], cardsHtml = '';
  if (arenaCards.length){
    var cols = Math.min(arenaCards.length, 5);
    cardsHtml =
      '<div class="gate-cards-label">Cartas desbloqueadas:</div>' +
      '<div class="arena-cards">' +
        '<div class="ac-grid" style="grid-template-columns:repeat(' + cols + ',1fr);max-width:' +
          (cols * 86) + 'px">' +
        arenaCards.map(function(id){
          var rar = CARD_RARITY_META[CARD_RARITY[id]];
          var owned = !!(window.__cardOwned && window.__cardOwned(id));
          var future = !arenaReached(i);
          var lockedCard = future && !owned;
          return '<button class="ac-tile' + (lockedCard ? ' locked' : '') + '" data-card="' + id + '"' +
            ' style="--rc:' + rar.cor + '"' +
            ' aria-label="' + CARD_NAME[id] + ', carta ' + rar.nome + ' da ' + a.nome + '. ' +
              (owned ? 'Já está na sua coleção'
                : future && i === 1 ? 'Bloqueada, desbloqueia ao fechar a trilha do tutorial e chegar nesta arena'
                : future ? 'Bloqueada, desbloqueia com ' + fmtNum(a.min) + ' troféus'
                : 'Liberada no pool: pode vir em baús e na loja, não entra direto na coleção') + '">' +
            '<span class="frame"><img src="assets/carta/' + id + '.webp" alt="" loading="lazy">' +
              (lockedCard ? '<span class="lockov">' + LOCK + '</span>' : '') +
              (owned ? '<span class="owned">' + CHECK + '</span>' : '') +
              '<span class="ac-name">' + CARD_NAME[id] + '</span></span>' +
            '<span class="ac-unlock">' + (owned ? 'Na coleção' : lockedCard ? 'Desbloquear' : 'No pool') + '</span>' +
          '</button>';
        }).join('') +
        '</div>' +
      '</div>';
  }
  var ribbon = i === 0
    ? '<span class="crown-n">' + GATE_CROWN + '</span> ARENA TUTORIAL ' +
      '<span class="trophy-n">' + TROPHY + TUTORIAL_LEVELS + ' marcos</span>'
    : '<span class="crown-n">' + GATE_CROWN + i + '</span> ARENA ' + i +
      ' <span class="trophy-n">' + TROPHY + fmtNum(a.min) + '</span>';
  el.innerHTML =
    '<span class="done">' + CHECK + 'Concluída</span>' +
    '<img class="model" src="' + a.img + '" alt="Modelo da arena ' + a.nome + '" loading="lazy"' +
      ' width="' + ARENA_MODEL_DIM[i][0] + '" height="' + ARENA_MODEL_DIM[i][1] + '">' +
    '<div class="gate-name">' + a.nome + '</div>' +
    '<div class="gate-ribbon">' + ribbon + '</div>' +
    cardsHtml +
    '<div class="player-mark">' +
      '<img src="assets/avatares/avatar-00-inicial.webp?v=2026.12.16.13" alt="Seu avatar">' +
      '<div class="grow">' +
        '<div class="who">Você está aqui · ' + (tutorialDone
          ? fmtNum(trophies) + ' troféus'
          : 'marco ' + tutorialLevel + ' de ' + TUTORIAL_LEVELS) + '</div>' +
        '<div class="sub">' + markSub + '</div>' +
        '<div class="bar"><i style="width:' + progressPct() + '%"></i></div>' +
      '</div>' +
    '</div>';
  el.querySelectorAll('.ac-tile').forEach(function(tile){
    tile.addEventListener('click', function(){
      var id = tile.getAttribute('data-card');
      var owned = !!(window.__cardOwned && window.__cardOwned(id));
      if (!arenaReached(i) && !owned){
        showToast(i === 1
          ? CARD_NAME[id] + ' bloqueada — feche a trilha de recompensas do tutorial para chegar à Arena 1 · ' + a.nome
          : CARD_NAME[id] + ' bloqueada — desbloqueia na ' + a.tag.toLowerCase().replace('arena', 'Arena') +
            ' · ' + a.nome + ', com ' + fmtNum(a.min) + ' troféus (faltam ' + fmtNum(a.min - trophies) + ')');
      } else if (window.__openCollection){
        closeTrail();
        window.__openCollection('catalogo');
        if (window.__openCard) window.__openCard(id);
      }
    });
  });
  return el;
}

function rewardRow(r, side, arenaIdx){
  var st = rewardState('r' + r.at, r.at);
  var stTxt = st === 'claimed' ? 'Coletado' : (st === 'available' ? 'Coletar!' :
    'Faltam ' + fmtNum(r.at - trophies) + ' troféus');
  return platRow({
    num: fmtNum(r.at), side: side, arenaIdx: arenaIdx, state: st,
    item: rewardItemHtml(r), label: rewardLabel(r),
    aria: 'Recompensa de ' + fmtNum(r.at) + ' troféus: ' + rewardLabel(r) + '. ' + stTxt,
    onClick: function(){ collectReward('r' + r.at, r.at, r); }
  });
}

/* recompensa de entrada da arena: plataforma logo acima do portão dela,
   nos troféus em que a arena abre — coletável igual às outras */
function entryRow(i, side){
  var a = ARENAS[i], entry = ARENA_ENTRY[i];
  var st = rewardState('a' + i, a.min);
  var stTxt = st === 'claimed' ? 'Coletado' : (st === 'available' ? 'Coletar!' :
    'Chegue a ' + fmtNum(a.min) + ' troféus para coletar');
  return platRow({
    num: fmtNum(a.min), side: side, arenaIdx: i, state: st,
    item: rewardItemHtml(entry), label: rewardLabel(entry),
    aria: 'Recompensa de entrada da ' + a.nome + ': ' + rewardLabel(entry) + '. ' + stTxt,
    onClick: function(){ collectReward('a' + i, a.min, entry); }
  });
}

function tutorialRewardRow(lv, side){
  var r = TUTORIAL_REWARDS[lv - 1];
  var st = tutorialDone || lv < tutorialLevel ? 'claimed'
    : lv === tutorialLevel ? 'available' : 'locked';
  var stTxt = st === 'claimed' ? 'Coletado' : st === 'available' ? 'Próximo marco' : 'Bloqueado';
  var item = r.banner
    ? '<img class="wide" src="' + r.img + '" alt="" loading="lazy">'
    : '<img src="' + r.img + '" alt="" loading="lazy">';
  if (r.ryo) item += '<span class="rw-amt">' + r.ryo + '</span>';
  return platRow({
    num: 'M' + lv, side: side, arenaIdx: 0,
    state: st === 'available' ? 'next' : st,
    item: item, label: r.nome.replace(' 🌸', ''),
    aria: 'Marco ' + lv + ' da trilha do tutorial: ' +
      tutorialRewardLabel(lv) + '. ' + stTxt,
    onClick: function(){ tutorialRewardToast(lv); }
  });
}

/* espaço onde não ganha nada: sem pedaço de terra e sem número de
   troféu — só o respiro entre os pedaços, pra trilha ficar bonita */
function emptyRow(){
  var el = document.createElement('div');
  el.className = 't-gap';
  el.setAttribute('aria-hidden', 'true');
  return el;
}

function trailTop(){
  var el = document.createElement('section');
  var done = trophies >= TRAIL_END;
  el.className = 'trail-top' + (done ? '' : ' locked');
  el.innerHTML = TROPHY +
    '<b>Topo da Trilha</b>' +
    '<div class="gate-ribbon"><span class="crown-n">' + GATE_CROWN + '</span> TOPO ' +
      '<span class="trophy-n">' + TROPHY + fmtNum(TRAIL_END) + '</span></div>' +
    '<span>' + (done
      ? 'Você chegou ao topo — campeão do Animex Royal VAlpha Fechada!'
      : 'Faltam ' + fmtNum(TRAIL_END - trophies) + ' troféus para o prêmio final') + '</span>';
  return el;
}

function renderTrail(){
  syncArenaGear();
  road.innerHTML = '';
  road.appendChild(trailTop());
  var side = 0;
  /* recompensas e marcos vazios juntos, na ordem dos troféus */
  var nodes = TROPHY_ROAD.map(function(r){ return {at:r.at, reward:r}; })
    .concat(EMPTY_MARKS.map(function(at){ return {at:at, empty:true}; }));
  /* de cima (maior) para baixo: nós do trecho, depois a arena dele */
  for (var i = ARENAS.length - 1; i >= 1; i--){
    var lo = ARENAS[i].min, hi = i + 1 < ARENAS.length ? ARENAS[i + 1].min : Infinity;
    nodes.filter(function(n){ return n.at > lo && n.at < hi || (i === ARENAS.length - 1 && n.at === TRAIL_END); })
      .sort(function(x, y){ return y.at - x.at; })
      .forEach(function(n){
        /* marco vazio não consome a alternância: a recompensa troca de
           lado a cada plataforma, igual à referência */
        road.appendChild(n.empty ? emptyRow() : rewardRow(n.reward, side, i));
        if (!n.empty) side = 1 - side;
      });
    if (ARENA_ENTRY[i]){
      road.appendChild(entryRow(i, side));
      side = 1 - side;
    }
    road.appendChild(arenaCard(ARENAS[i], i));
    if (i === 1){
      /* trilha de recompensas da Arena Tutorial: 5 marcos na estrada,
         do marco 5 (perto da Arena 1) ao marco 1 (perto da Academia) */
      for (var lv = TUTORIAL_LEVELS; lv >= 1; lv--){
        road.appendChild(tutorialRewardRow(lv, side));
        side = 1 - side;
      }
    }
  }
  road.appendChild(arenaCard(ARENAS[0], 0));
  document.getElementById('trailCount').textContent = fmtNum(trophies);
  var nxt = nextArena(), can = claimableCount();
  document.getElementById('trailNext').innerHTML = (!tutorialDone
    ? '<b>Academia</b> · marco <b>' + tutorialLevel + ' de ' + TUTORIAL_LEVELS + '</b>'
    : nxt
    ? '<b>' + ARENAS[currentIdx()].nome + '</b> · faltam <b>' + fmtNum(nxt.min - trophies) + '</b> para a <b>' + nxt.tag.toLowerCase().replace('arena', 'Arena') + '</b>'
    : (trophies >= TRAIL_END
      ? '<b>Topo da trilha</b> alcançado!'
      : '<b>Arena máxima</b> · faltam <b>' + fmtNum(TRAIL_END - trophies) + '</b> para o topo')) +
    (can ? ' · <b>' + can + (can === 1 ? ' recompensa' : ' recompensas') + ' para coletar</b>' : '');
  document.getElementById('trailBar').style.width = progressPct() + '%';
  updateArenaBadge();
}

/* posiciona a rolagem no topo do cartão da arena ATUAL do jogador
   (na Arena Tutorial é o último cartão, lá embaixo na estrada).
   Mede pela posição real na tela, não por offsetTop. */
function scrollTrailToCurrent(){
  var cur = document.getElementById('t-arena-' + currentIdx());
  if (!cur) return;
  var delta = cur.getBoundingClientRect().top -
              trailScroll.getBoundingClientRect().top - 14;
  trailScroll.scrollTop = Math.max(0, trailScroll.scrollTop + delta);
}
/* enquanto a trilha abre, imagens/fontes ainda assentando podem mudar
   as alturas acima da arena atual; reaplica a posição algumas vezes,
   mas para na hora se o jogador tocar/rolar (nunca briga com ele) */
var trailSettleToken = 0;
['touchstart','wheel','pointerdown'].forEach(function(ev){
  trailScroll.addEventListener(ev, function(){ trailSettleToken++; },
    {passive:true});
});
document.addEventListener('keydown', function(e){
  if (trail.classList.contains('open') &&
      ['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].indexOf(e.key) >= 0)
    trailSettleToken++;
});

function openTrail(){
  renderTrail();
  trail.classList.add('open');
  trail.setAttribute('aria-hidden', 'false');
  document.body.classList.add('trail-open');
  var token = ++trailSettleToken;
  var settle = function(){
    if (token === trailSettleToken && trail.classList.contains('open'))
      scrollTrailToCurrent();
  };
  settle();
  requestAnimationFrame(function(){ requestAnimationFrame(settle); });
  [120, 450, 1000].forEach(function(ms){ setTimeout(settle, ms); });
  document.getElementById('trailBack').focus({preventScroll:true});
}
function closeTrail(){
  trailSettleToken++;
  trail.classList.remove('open');
  trail.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('trail-open');
  renderLobby();
}

document.getElementById('arenaBtn').addEventListener('click', openTrail);
document.getElementById('trophyBtn').addEventListener('click', openTrail);
document.getElementById('trailBack').addEventListener('click', closeTrail);
document.addEventListener('keydown', function(e){
  if (e.key === 'Escape' && trail.classList.contains('open')) closeTrail();
});
window.__openTrail = openTrail;
window.__closeTrail = closeTrail;
window.__currentArenaIdx = currentIdx;

ARENAS.forEach(function(a){ var pre = new Image(); pre.src = a.img; });
renderLobby();

var toast = document.getElementById('toast'), toastTimer;
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2200);
}
document.querySelectorAll('[data-toast]').forEach(function(el){
  el.addEventListener('click', function(){ showToast(el.getAttribute('data-toast')); });
});
document.getElementById('battleBtn').addEventListener('click', function(){
  if (window.__startBattle) window.__startBattle({mode: tutorialDone ? 'arena' : 'tutorial'});
  else showToast('Preparando a batalha…');
});


/* ---------- campanha: 10 capítulos x 3 fases (um por arena) ---------- */
var CROWN = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M12 72L8 32l24 18L50 20l18 30 24-18-4 40z" fill="#f5c542" stroke="#c98a12" stroke-width="4" stroke-linejoin="round"/><rect x="12" y="74" width="76" height="10" rx="4" fill="#f5c542" stroke="#c98a12" stroke-width="4"/></svg>';
function starSvg(on){
  return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l6 12.6L44 18.4l-10.2 9.6 2.7 13.8L24 35.2l-12.5 6.6 2.7-13.8L4 18.4l14-1.8z" fill="' +
    (on ? '#ffc93c' : 'rgba(255,255,255,.14)') + '" stroke="' + (on ? '#b45309' : '#5b3a99') +
    '" stroke-width="2.5" stroke-linejoin="round"/></svg>';
}
var CHAPTERS = [
  "Capítulo 1 — Cerejeiras","Capítulo 2 — Floresta Mística","Capítulo 3 — Vulcão",
  "Capítulo 4 — Cyberpunk","Capítulo 5 — Templo Celestial",
  "Capítulo 6 — Gelo Eterno","Capítulo 7 — Pirâmides Douradas",
  "Capítulo 8 — Ilha Pirata","Capítulo 9 — Abismo Luminoso",
  "Capítulo 10 — Dragão Sombrio"
];
/* [nome, retrato, baralho do inimigo, carta desbloqueada] — STAGE_DEFS do original,
   com os nomes novos (Davi→Daiki, Victor→Takeshi) e artes novas das cartas */
var STAGE_DEFS = [
  ["Jardineiro Haru","haru",["haru","kenji","riku","yuri","fogo-sombrio","kenji","haru","riku"],"sakura"],
  ["Arqueira Yuri","yuri",["yuri","riku","kenji","haru","sakura","raio-divino","yuri","kenji"],"hina"],
  ["Mestre Kenji","kenji",["kenji","haru","kael","yuri","sakura","fogo-sombrio","riku","ayumi"],"ayumi"],
  ["Hina da Floresta","hina",["hina","yuri","kenji","luna","raio-divino","haru","riku","sakura"],"haru"],
  ["Luna, a Sábia","luna",["luna","kael","haru","sakura","teleporte","kenji","yuri","vento-absoluto"],"luna"],
  ["Necromante Reina","reina",["reina","kael","luna","hina","sakura","fogo-sombrio","ayumi","kenji"],"haru"],
  ["Ayumi das Cinzas","ayumi",["ayumi","riku","nami","kael","fogo-sombrio","haru","yuri","raio-divino"],"reika"],
  ["Nami Explosiva","nami",["nami","sakura","kael","ayumi","fogo-sombrio","raio-divino","kenji","hina"],"fogo-sombrio"],
  ["Ryuu, o Demônio","ryuu",["ryuu","kael","nami","sakura","fogo-sombrio","raio-divino","ayumi","luna"],"reika"],
  ["Daiki Estrategista","daiki",["daiki","misa","kael","nami","sakura","raio-divino","ayumi","vento-absoluto"],"mei"],
  ["Misa Hacker","misa",["misa","daiki","takeshi","hina","sakura","vento-absoluto","teleporte","nami"],"renji"],
  ["Takeshi, o Defensor","takeshi",["takeshi","kael","daiki","luna","sakura","fogo-sombrio","ayumi","nami"],"fumio"],
  ["Sakura Celestial","sakura",["sakura","nami","hina","kael","luna","poder-celestial","raio-divino","yuri"],null],
  ["Kael Divino","kael",["kael","takeshi","ryuu","sakura","daiki","poder-celestial","fogo-sombrio","ayumi"],null],
  ["Lorde Celestial","poder-celestial",["ryuu","takeshi","reina","sakura","nami","poder-celestial","raio-divino","fogo-sombrio"],null],
  /* capítulos 6-10: as outras 5 arenas, inimigos com as cartas da arena
     e chefe temático na terceira fase de cada capítulo */
  ["Mei da Nevasca","mei",["mei","yuki","luna","yuri","misa","vento-absoluto","mei","yuki"],null],
  ["Misa da Aurora","misa",["misa","yuri","mei","reika","teleporte","yuki","luna","misa"],null],
  ["Reika, Rainha do Gelo Eterno","reika",["reika","mei","misa","yuri","yuki","raio-divino","reika","luna"],null],
  ["Reina das Dunas","reina",["reina","mayumi","nami","fogo-sombrio","kael","reina","mayumi","nami"],null],
  ["Mayumi do Oásis","mayumi",["mayumi","nami","reina","mei","fogo-sombrio","mayumi","sakura","reina"],null],
  ["Nami, Guardiã das Pirâmides","nami",["nami","reina","mayumi","fogo-sombrio","kael","nami","raio-divino","reina"],null],
  ["Kael do Convés","kael",["kael","elina","takeshi","kai","fogo-sombrio","kael","nami","elina"],null],
  ["Elina da Tempestade","elina",["elina","kai","kael","takeshi","raio-divino","elina","vento-absoluto","kai"],null],
  ["Kai, Capitão Pirata","kai",["kai","takeshi","kael","elina","fogo-sombrio","kai","raio-divino","takeshi"],null],
  ["Raito das Profundezas","raito",["raito","gabriel","ryuu","raio-divino","kai","raito","elina","gabriel"],null],
  ["Guardião do Raio Submarino","raio-divino",["raio-divino","raito","gabriel","ryuu","teleporte","raio-divino","kai","raito"],null],
  ["Gabriel, Guardião do Abismo","gabriel",["gabriel","raito","ryuu","poder-celestial","raio-divino","gabriel","takeshi","raito"],null],
  ["Rin do Trono Sombrio","rin",["rin","marin","momo","poder-celestial","ryuu","rin","ayumi","marin"],null],
  ["Marin das Chamas Negras","marin",["marin","momo","rin","fogo-sombrio","ryuu","marin","poder-celestial","momo"],null],
  ["Ryuu, o Dragão Sombrio","ryuu",["ryuu","rin","marin","momo","poder-celestial","fogo-sombrio","ryuu","gabriel"],null]
];
/* recompensas: capítulos 1-5 na fórmula original (moedas 80+i*35,
   XP 40+i*8, cristais 25 no chefe e 5 na 2ª fase, baú conforme a fase);
   capítulos 6-10 crescem mais rápido, com Cristais em toda fase, baú
   épico/lendário e Baú Especial no chefe final */
var STAGES = STAGE_DEFS.map(function(d, i){
  var boss = i % 3 === 2;
  var late = Math.max(0, i - 14);            /* fases 16-30: 1 a 15 */
  var lateChapter = Math.floor((i - 15) / 3); /* capítulos 6-10: 0 a 4 */
  var gems = i < 15
    ? (boss ? 25 : (i % 3 === 1 ? 5 : 0))
    : boss ? 35 + lateChapter * 15 + (i === 29 ? 25 : 0)
    : (i % 3 === 1 ? 10 + lateChapter * 5 : 5 + lateChapter * 5);
  var chest = i === 29 ? "especial"
    : boss ? (i >= 12 ? "lendario" : "epico")
    : i >= 24 ? "lendario"
    : i >= 15 ? "epico"
    : (i >= 6 ? "raro" : "comum");
  return {id:i + 1, chapter:Math.floor(i / 3), name:d[0], portrait:d[1], deck:d[2],
    unlockCard:d[3], boss:boss,
    diff:i < 3 ? "Fácil" : i < 9 ? "Normal" : i < 18 ? "Difícil"
      : i < 27 ? "Muito Difícil" : "Lendário",
    level:1 + Math.floor(i / 2),
    objectives:["Vença a batalha","Destrua 2 torres ou mais","Vença sem perder nenhuma torre"],
    reward:{coins:80 + i * 35 + late * 25, xp:40 + i * 8 + late * 4,
      gems:gems, chest:chest}};
});

/* modo história: pouca história por capítulo/fase, referenciando a
   história oficial (Coração Sakura, Cristais Primordiais, Nocthar).
   Recompensas e progressão não mudam. */
var CHAPTER_STORY = [
 [
  "Cristal Sakura",
  "Terra de Sylvaris, a Árvore Ancestral",
  "As cerejeiras do reino começaram a murchar fora de época: o <b>Cristal Sakura</b> está pulsando fraco, e alguém anda rondando a ilha durante a noite. Ayumi caça os servos de Nocthar nas sombras — e você, novo Rei, precisa provar que veio proteger o cristal, não roubá-lo."
 ],
 [
  "Cristal da Raiz",
  "Terra de Sylvaris, a Árvore Ancestral",
  "Mayumi sentiu a primeira raiz de Sylvaris apodrecer por baixo da floresta. O <b>Cristal da Raiz</b> está enterrado fundo, ligado ao corpo da deusa — e o Abismo já sabe o caminho. Luna mapeia os sussurros como quem mapeia estrelas."
 ],
 [
  "Cristal da Brasa",
  "Terra de Ignivar, o Dragão Primordial",
  "Nas forjas do Reino Vulcânico, ferreiros juram ter visto <b>chamas negras</b> queimando pedra — o fogo que Nocthar oferece aos servos dele. O <b>Cristal da Brasa</b> é quente demais para mãos mortais, mas isso não impediu alguém de tentar."
 ],
 [
  "Cristal do Circuito",
  "Domínio de Ventara, a Fênix das Tempestades",
  "A Cidade Cyberpunk vive de apagões misteriosos: alguém sabota a rede por dentro para enfraquecer o <b>Cristal do Circuito</b>. Mei rastreia a Mana corrompida com o sensor dela — e o rastro leva a alguém de dentro da própria cidade."
 ],
 [
  "Cristal do Amanhecer",
  "Domínio de Aurelion, o Kirin Solar",
  "No Templo Celestial, onde o sol nasce, Hina ouviu uma nota desafinada na música da Mana: um servo do demônio pisou na ilha sagrada. É hora do seu juramento diante de Aurelion — e de proteger o <b>Cristal do Amanhecer</b>."
 ],
 [
  "Cristal do Inverno",
  "Domínio de Aurelion, o Kirin Solar",
  "Algo preso no gelo desde a guerra antiga começou a bater por dentro. Kaito vigia o <b>Cristal do Inverno</b> há dez anos, e Elina congelou o próprio coração depois do último ataque dos servos. O gelo está derretendo — e não é o sol."
 ],
 [
  "Cristal do Sol",
  "Domínio de Aurelion, o Kirin Solar",
  "Caçadores de tesouro de todo o arquipélago disputam as pirâmides douradas, e o <b>Cristal do Sol</b> dorme na maior delas, atrás de armadilhas antigas. Nocthar tem muito ouro para pagar quem chegar primeiro."
 ],
 [
  "Cristal da Maré",
  "Terra de Nerith, a Baleia Celeste",
  "O <b>Cristal da Maré</b> está no cofre do porto pirata, e ninguém rouba da capitã Marin. Mas os sussurros de Nocthar encontram ouvidos gananciosos com facilidade — e a traição pode estar dentro da própria tripulação."
 ],
 [
  "Cristal do Fundo",
  "Terra de Nerith, a Baleia Celeste",
  "A cidade sob o mar de nuvens é a ilha mais perto do Abismo: aqui os sussurros de Nocthar são mais fortes e o selo do <b>Cristal do Fundo</b> já racha. O Mestre Gabriel guarda a verdade sobre os seis deuses — e espera por você."
 ],
 [
  "Cristal do Trono",
  "Terra de Ignivar, o Dragão Primordial",
  "A última ilha, onde Ignivar lutou contra Nocthar. O <b>Cristal do Trono</b> é o último do selo: se ele cair, o demônio sobe, a Mana Sakura apaga e a noite vira eterna. A batalha final pelo amanhecer do arquipélago começa aqui."
 ]
];
var STAGE_STORY = [
 "Haru cuida das cerejeiras que começaram a murchar e não confia em Rei novo: primeiro, você prova no campo que veio ajudar a ilha.",
 "Yuri aparece nas Cerejeiras dizendo que veio ajudar. Ayumi desconfia: quem ouve os sussurros de Nocthar sempre chega sorrindo.",
 "Kenji guarda o caminho do <b>Cristal Sakura</b> e só entrega a passagem a quem lutar com o coração. Vencendo, o primeiro cristal fica protegido.",
 "Hina ouviu uma nota desafinada na música da Mana e seguiu o som até a floresta. Ela precisa saber de que lado você está.",
 "Luna mostra o mapa que ninguém quis ver: os cristais do arquipélago estão enfraquecendo um a um — e o próximo alvo é esta floresta.",
 "Uma sombra com o rosto de Reina guarda o <b>Cristal da Raiz</b>. O Abismo veste rostos conhecidos para fazer os heróis hesitarem. Não hesite.",
 "Ayumi caça servos de Nocthar entre as cinzas do vulcão e confunde você com um deles. Sobreviva ao Golpe Sombrio e ganhe a confiança dela.",
 "Nami veio apagar as chamas negras com a água de Nerith — e quer testar se o seu baralho aguenta uma onda de verdade.",
 "Ryuu defende o <b>Cristal da Brasa</b> e os ovos de dragão da ilha. Ele não é um demônio: é um guardião bravo, e Ignivar está observando.",
 "Daiki foi contratado por alguém misterioso para atrasar você na Cidade Cyberpunk. Mercenário não revela cliente — mas quem paga tão bem assim?",
 "Misa rastreou a sabotagem da rede até um ponto da cidade e montou uma simulação de batalha para testar o seu baralho.",
 "Takeshi guarda o <b>Cristal do Circuito</b> por um contrato antigo e não aceita ordens de ninguém — nem de deuses, nem de demônios. Só sai da frente se perder.",
 "A pétala do Coração Sakura que Sakura carrega no peito reage ao Templo Celestial. A Mana dela floresce junto com as emoções — cuidado.",
 "Kael surge no templo como aliado, mas Reina reconhece o antigo companheiro de treino... e o olhar de quem já ouviu o sussurro.",
 "O guardião de Aurelion testa o seu juramento diante do <b>Cristal do Amanhecer</b>. Só um Rei de verdade sai do templo com o cristal protegido.",
 "O sensor de Mei detectou Mana corrompida no meio da nevasca. Alguém anda derretendo o gelo que prende o passado.",
 "Misa trata os guardiões feridos do gelo e transforma pétalas em remédio — mas em batalha, a curandeira não pega leve.",
 "Reika usa as chamas negras de Nocthar para derreter o gelo antigo e tomar o <b>Cristal do Inverno</b>. Não deixe o que está preso lá dentro sair.",
 "Reina lidera a expedição às pirâmides em nome do Templo Celestial. Antes do tesouro, ela quer saber se você merece lutar ao lado dela.",
 "Mayumi seguiu uma raiz de Sylvaris até o oásis do deserto: a floresta e as dunas estão ligadas, e o Abismo também sabe disso.",
 "Nami guarda a entrada da pirâmide maior e as armadilhas dos primeiros Reis. O <b>Cristal do Sol</b> está logo ali dentro.",
 "Kael negocia com piratas no convés, à vista de todos. Servo de Nocthar não se esconde mais: o selo está fraco e ele sabe.",
 "Uma tempestade de Ventara e Nerith juntas ameaça o porto, e Elina veio ajudar. O coração congelado dela derrete um pouco a cada batalha ao seu lado.",
 "Na ausência de Marin, Kai tenta tomar o cofre do porto e o <b>Cristal da Maré</b>. A traição que Nocthar comprou finalmente aparece.",
 "Nas profundezas, o raio negro de Raito revela o sabotador da Cidade Cyberpunk: o prodígio aceitou o trato do demônio.",
 "O guardião das profundezas ouviu os sussurros por tempo demais e agora defende o caminho para o Abismo, não contra ele.",
 "O Mestre Gabriel guarda o <b>Cristal do Fundo</b> e a verdade sobre os seis deuses. Antes da ilha final, ele precisa ter certeza de quem você é.",
 "Rin seguiu os servos de Nocthar até a última ilha e ouviu o plano inteiro. Agora ela testa se você aguenta o que vem pela frente.",
 "Marin veio cobrar a traição de Kai e lutar pelo arquipélago — mas as chamas negras já tomaram o caminho do trono.",
 "O selo racha sobre o <b>Cristal do Trono</b> e a sombra de Nocthar cobre o dragão. Proteja o último cristal, Rei: o amanhecer do arquipélago depende desta batalha."
];
window.__campaignStages = STAGES;
window.__campaignChapters = CHAPTERS;
/* jogador novo: nenhuma fase concluída, só a fase 1 aberta */
var campDone = {};
function stageUnlocked(st){ return st.id === 1 || !!campDone[st.id - 1]; }
function stageStars(st){ return campDone[st.id] || 0; }
function nextStage(){
  for (var i = 0; i < STAGES.length; i++) if (!campDone[STAGES[i].id]) return STAGES[i];
  return null;
}
function stageRewardChips(st){
  var r = st.reward, h = "";
  h += '<span class="rw-chip"><img src="assets/ryo.webp?v=2026.12.16.13" alt="">' + fmtNum(r.coins) + ' Ryōs</span>';
  h += '<span class="rw-chip"><span class="xp-star">' + starSvg(true) + '</span>' + r.xp + ' XP</span>';
  if (r.gems) h += '<span class="rw-chip"><img src="assets/cristal.webp?v=2026.12.16.13" alt="">' + r.gems + ' Cristais</span>';
  h += '<span class="rw-chip"><img src="assets/bau-' + r.chest + '.webp" alt="">' + CHEST_NAME[r.chest] + '</span>';
  if (st.unlockCard) h += '<span class="rw-chip"><img class="card-mini" src="assets/carta/' +
    st.unlockCard + '.webp" alt="">Carta: ' + CARD_NAME[st.unlockCard] + '</span>';
  return h;
}
function starsHtml(n){
  return '<span class="stars" aria-label="' + n + ' de 3 estrelas">' +
    starSvg(n >= 1) + starSvg(n >= 2) + starSvg(n >= 3) + '</span>';
}
var campaignEl = document.getElementById("campaign");
var campScroll = document.getElementById("campScroll");
function renderCampaign(){
  var done = Object.keys(campDone).length;
  var stars = STAGES.reduce(function(a, st){ return a + stageStars(st); }, 0);
  var nxt = nextStage();
  var crystals = CHAPTERS.filter(function(ch, ci){
    return STAGES.filter(function(st){ return st.chapter === ci; })
      .every(function(st){ return campDone[st.id]; });
  }).length;
  var h = '<div class="camp-story"><h3>O Arquipélago das Sakuras</h3>' +
    '<p>Onze ilhas flutuam ao redor do <b>Coração Sakura</b>, o cristal vivo que espalha a Mana Sakura pelo mundo. ' +
    'O demônio <b>Nocthar</b>, selado no Abismo, quer roubar os <b>11 Cristais Primordiais</b> que o prendem — um em cada ilha. ' +
    'Você é o novo Rei convocado pelo Mestre Gabriel: avance capítulo a capítulo, proteja o cristal de cada ilha ' +
    'e impeça a noite eterna. Cuidado: nem todo herói está do seu lado.</p></div>' +
    '<div class="camp-progress">' +
    '<div class="row"><span>Fases concluídas</span><b>' + done + ' / ' + STAGES.length +
      ' · ' + stars + ' / ' + (STAGES.length * 3) + ' estrelas</b></div>' +
    '<div class="bar"><i style="width:' + Math.round(done / STAGES.length * 100) + '%"></i></div>' +
    '<div class="row" style="margin-top:8px"><span>' +
      (nxt ? 'Próxima fase: <b style="color:#fff">' + nxt.id + '. ' + nxt.name + '</b>' : 'História concluída — o amanhecer está a salvo!') +
    '</span></div>' +
    '<div class="row" style="margin-top:8px"><span>Cristais Primordiais protegidos</span><b>' +
      crystals + ' / 10</b></div>' +
    '</div>';
  CHAPTERS.forEach(function(ch, ci){
    var arena = ARENAS[ci + 1];
    var stages = STAGES.filter(function(st){ return st.chapter === ci; });
    var chDone = stages.filter(function(st){ return campDone[st.id]; }).length;
    var chLocked = !stageUnlocked(stages[0]);
    h += '<section class="chapter' + (chLocked ? ' locked' : '') + '" style="--ac:' + arena.acc + '">' +
      '<div class="chapter-head" style="background:' + arena.bg + '">' +
        '<img class="arena" src="' + arena.img + '" alt="Modelo da arena ' + arena.nome + '" loading="lazy">' +
        '<div class="grow"><h3>' + ch + '</h3><p>' + arena.tag + ' · ' + arena.nome +
          ' · a partir de ' + fmtNum(arena.min) + ' troféus</p></div>' +
        (chLocked ? '<span class="ch-lock">' + LOCK + 'Bloqueado</span>' : '') +
        '<span class="prog">' + chDone + ' / 3</span>' +
      '</div><div class="chapter-story"><span class="crystal">' +
        (chDone === 3 ? 'Cristal protegido · ' : '') + CHAPTER_STORY[ci][0] +
        ' · ' + CHAPTER_STORY[ci][1] + '</span><p>' + CHAPTER_STORY[ci][2] +
      '</p></div><div class="chapter-body">';
    stages.forEach(function(st){
      var un = stageUnlocked(st), isNext = nxt && nxt.id === st.id;
      h += '<button class="stage-row' + (st.boss ? ' boss' : '') + (un ? '' : ' locked') +
        (isNext ? ' next' : '') + '" data-stage="' + st.id + '" aria-label="Fase ' + st.id + ': ' +
        st.name + (st.boss ? ', chefe' : '') + (un ? '' : ', bloqueada. Complete a fase anterior') + '">' +
        '<span class="portrait"><img src="assets/carta/' + st.portrait + '.webp" alt="Carta de ' +
          CARD_NAME[st.portrait] + '" loading="lazy">' +
          (un ? '' : '<span class="lockov">' + LOCK + '</span>') + '</span>' +
        '<span class="grow">' +
          '<span class="nm">' + st.id + '. ' + st.name +
            (st.boss ? '<span class="boss-tag">' + CROWN + 'CHEFE</span>' : '') +
            (isNext ? '<span class="next-tag">PRÓXIMA</span>' : '') + '</span>' +
          '<span class="meta">' + starsHtml(stageStars(st)) +
            '<span>' + st.diff + ' · Nv. ' + st.level + (st.boss ? ' · Torres +50%' : '') + '</span></span>' +
          '<span class="rw-chips">' + stageRewardChips(st) + '</span>' +
          (un ? '' : '<span class="meta">Complete a fase ' + (st.id - 1) + ' para desbloquear</span>') +
        '</span>' +
        (un ? '<span class="play">Jogar</span>' : '<span class="lock-side">' + LOCK + '</span>') +
      '</button>';
    });
    h += '</div></section>';
  });
  campScroll.innerHTML = h;
  campScroll.querySelectorAll("[data-stage]").forEach(function(b){
    b.addEventListener("click", function(){ openStage(STAGES[+b.getAttribute("data-stage") - 1]); });
  });
}
var currentStage = null;
function openStage(st){
  if (!stageUnlocked(st)){
    showToast("Bloqueada — complete a fase " + (st.id - 1) + " (" + STAGES[st.id - 2].name + ") primeiro");
    return;
  }
  currentStage = st;
  var arena = ARENAS[st.chapter + 1];
  document.getElementById("stageSheet").style.setProperty("--rc", st.boss ? "#f43f5e" : arena.acc);
  var im = document.getElementById("stageSheetImg");
  im.src = "assets/carta/" + st.portrait + ".webp";
  im.alt = "Carta de " + CARD_NAME[st.portrait];
  document.getElementById("stageSheetName").innerHTML =
    (st.boss ? "CHEFE · " : "") + st.id + ". " + st.name;
  document.getElementById("stageSheetSub").innerHTML =
    "<b>" + CHAPTERS[st.chapter] + "</b> · " + arena.nome + " (a partir de " +
    fmtNum(arena.min) + " troféus) · " + st.diff +
    " · Nv. " + st.level + (st.boss ? " · Torres do chefe +50%" : "");
  document.getElementById("stageStoryText").innerHTML = STAGE_STORY[st.id - 1] || "";
  document.getElementById("stageObjectives").innerHTML = "<h3>Objetivos</h3>" +
    st.objectives.map(function(o, i){
      var done = stageStars(st) > i;
      return '<div class="obj' + (done ? ' done' : '') + '">' + starSvg(done) + o + '</div>';
    }).join("");
  document.getElementById("stageDeck").innerHTML = st.deck.map(function(id){
    return '<img src="assets/carta/' + id + '.webp" alt="Carta ' + CARD_NAME[id] + '" loading="lazy">';
  }).join("");
  document.getElementById("stageReward").innerHTML = stageRewardChips(st);
  document.getElementById("stageScrim").classList.add("open");
  document.getElementById("stageSheet").scrollTop = 0;
}
function closeStageSheet(){ document.getElementById("stageScrim").classList.remove("open"); }
document.getElementById("stageCloseBtn").addEventListener("click", closeStageSheet);
document.getElementById("stageScrim").addEventListener("click", function(e){
  if (e.target === e.currentTarget) closeStageSheet();
});
document.getElementById("stageBattle").addEventListener("click", function(){
  if (!currentStage) return;
  var st = currentStage;
  closeStageSheet(); closeCampaign();
  if (window.__startBattle) window.__startBattle({mode:"campaign", stage:st});
  else showToast("Preparando a batalha…");
});
/* batalha da campanha concluída: grava estrelas e libera a próxima fase */
window.__campaignStageDone = function(id){ return campDone[id] || 0; };
window.__completeCampaignStage = function(id, stars){
  campDone[id] = Math.max(campDone[id] || 0, Math.max(1, Math.min(3, stars || 1)));
  renderCampaign();
  return campDone[id];
};
/* save: Modo História (estrelas de cada fase) */
if (window.__SAVE) window.__SAVE.register("historia", {
  get: function(){
    var o = {};
    Object.keys(campDone).forEach(function(k){ if (campDone[k] > 0) o[k] = campDone[k]; });
    return { done:o };
  },
  set: function(d){
    var U = window.__SAVE.util;
    if (!U.isObj(d.done)) return;
    var nd = {};
    Object.keys(d.done).forEach(function(k){
      var id = parseInt(k, 10), v = Math.round(Number(d.done[k]));
      if (id >= 1 && STAGES[id - 1] && v >= 1) nd[id] = Math.min(3, v);
    });
    campDone = nd;
    renderCampaign();
  }
}, 20);

function openCampaign(){
  renderCampaign();
  campaignEl.classList.add("open");
  campaignEl.setAttribute("aria-hidden", "false");
  document.body.classList.add("campaign-open");
  var nxt = nextStage();
  if (nxt && nxt.id > 1){
    var el = campScroll.querySelector('[data-stage="' + nxt.id + '"]');
    if (el) campScroll.scrollTop = Math.max(0, el.offsetTop - 180);
  } else campScroll.scrollTop = 0;
  document.getElementById("campBack").focus();
}
function closeCampaign(){
  campaignEl.classList.remove("open");
  campaignEl.setAttribute("aria-hidden", "true");
  document.body.classList.remove("campaign-open");
  closeStageSheet();
}
document.getElementById("navCampanha").addEventListener("click", openCampaign);
document.getElementById("colNavCampanha").addEventListener("click", function(){
  if (window.__closeCollection) window.__closeCollection();
  openCampaign();
});
document.getElementById("campBack").addEventListener("click", closeCampaign);
document.getElementById("campNavInicio").addEventListener("click", closeCampaign);
document.getElementById("campNavColecao").addEventListener("click", function(){
  closeCampaign();
  if (window.__openCollection) window.__openCollection("cartas");
});
document.addEventListener("keydown", function(e){
  if (e.key !== "Escape") return;
  if (document.getElementById("stageScrim").classList.contains("open")) closeStageSheet();
  else if (campaignEl.classList.contains("open")) closeCampaign();
});
window.__openCampaign = openCampaign;
window.__closeCampaign = closeCampaign;

/* ---------- equipamentos ligados ao lobby ---------- */
(function(){
var RARITIES = [
  {name:"Comum",    color:"#a8b0c2"},
  {name:"Incomum",  color:"#2fd66f"},
  {name:"Raro",     color:"#38bdf8"},
  {name:"Épico",    color:"#b26bff"},
  {name:"Lendário", color:"#ffb02e"},
  {name:"Mítico",   color:"#ff5da2"},
  {name:"Ultra",    color:"#f5c542"} /* dourado + prata: so o fone do Bau Alpha */
];
var SLOTS = [
  {id:"arma",     label:"Armas",     singular:"Arma",
   bonus:[["Ataque",[4,8,14,22,34,50],""],["Vel. de ataque",[1,2,3,5,7,10],"%"]]},
  {id:"armadura", label:"Armaduras", singular:"Armadura",
   bonus:[["Vida",[30,60,110,180,280,420],""],["Defesa",[2,4,7,11,16,24],""]]},
  {id:"elmo",     label:"Elmos",     singular:"Elmo",
   bonus:[["Defesa",[1,3,5,8,12,18],""],["Vida",[15,30,55,90,140,210],""]]},
  {id:"luvas",    label:"Luvas",     singular:"Luvas",
   bonus:[["Vel. de ataque",[2,4,6,9,13,18],"%"],["Ataque",[2,4,7,11,17,25],""]]},
  {id:"botas",    label:"Botas",     singular:"Botas",
   bonus:[["Velocidade",[2,4,6,9,13,18],"%"],["Vida",[10,20,35,55,85,130],""]]},
  {id:"acessorio",label:"Acessórios",singular:"Acessório",
   bonus:[["Vida",[20,40,70,110,170,260],""],["Ataque",[2,3,5,8,12,18],""]]},
  {id:"especial", label:"Especiais", singular:"Especial de arena", bonus:[]}
];
/* [espaço, nome, imagem, raridade] — especiais levam [tipo base, bônus próprios] */
var ITEMS = [
  ["arma","Espada de Madeira","espada-de-madeira",0],
  ["arma","Lâmina de Aço","lamina-de-aco",1],
  ["arma","Katana Azul","katana-azul",2],
  ["arma","Lâmina Sombria","lamina-sombria",3],
  ["arma","Espada Solar","espada-solar",4],
  ["arma","Lâmina do Imperador","lamina-do-imperador",5],
  ["armadura","Peitoral de Madeira","peitoral-de-madeira",0],
  ["armadura","Peitoral de Bronze","peitoral-de-bronze",1],
  ["armadura","Armadura de Jade","armadura-de-jade",2],
  ["armadura","Couraça Arcana","couraca-arcana",3],
  ["armadura","Armadura Dourada","armadura-dourada",4],
  ["armadura","Manto do Dragão Celeste","manto-do-dragao-celeste",5],
  ["elmo","Elmo de Madeira","elmo-de-madeira",0],
  ["elmo","Capacete de Ferro","capacete-de-ferro",1],
  ["elmo","Elmo do Samurai","elmo-do-samurai",2],
  ["elmo","Máscara Oni","mascara-oni",3],
  ["elmo","Coroa de Prata","coroa-de-prata",4],
  ["elmo","Coroa Fantasma","coroa-fantasma",5],
  ["luvas","Luvas de Madeira","luvas-de-madeira",0],
  ["luvas","Manoplas de Aço","manoplas-de-aco",1],
  ["luvas","Luvas do Vento","luvas-do-vento",2],
  ["luvas","Garras Elétricas","garras-eletricas",3],
  ["luvas","Punhos Flamejantes","punhos-flamejantes",4],
  ["luvas","Luvas do Vazio","luvas-do-vazio",5],
  ["botas","Botas de Madeira","botas-de-madeira",0],
  ["botas","Botas de Viagem","botas-de-viagem",1],
  ["botas","Botas do Vento","botas-do-vento",2],
  ["botas","Botas Sombrias","botas-sombrias",3],
  ["botas","Botas Aladas","botas-aladas",4],
  ["botas","Botas Estelares","botas-estelares",5],
  ["acessorio","Amuleto de Madeira","amuleto-de-madeira-academia",0],
  ["acessorio","Anel de Prata","anel-de-prata",1],
  ["acessorio","Colar de Jade","colar-de-jade",2],
  ["acessorio","Brinco Rúnico","brinco-runico",3],
  ["acessorio","Medalhão Solar","medalhao-solar",4],
  ["acessorio","Relíquia Celestial","reliquia-celestial",5],
  ["especial","Katana das Pétalas","katana-das-petalas",2,"arma",
    [["Ataque",18,""],["Vel. de ataque",4,"%"]]],
  ["especial","Broche de Cerejeira","broche-de-cerejeira",2,"acessorio",
    [["Vida",90,""],["Ataque",7,""]]],
  ["especial","Manto da Floresta Mística","manto-da-floresta-mistica",3,"armadura",
    [["Vida",230,""],["Defesa",14,""]]],
  ["especial","Botas Vaga-lume","botas-vaga-lume",3,"botas",
    [["Velocidade",12,"%"],["Vida",70,""]]],
  ["especial","Elmo de Obsidiana","elmo-de-obsidiana",3,"elmo",
    [["Defesa",11,""],["Vida",115,""]]],
  ["especial","Punhos de Magma","punhos-de-magma",3,"luvas",
    [["Vel. de ataque",12,"%"],["Ataque",15,""]]],
  ["especial","Lâmina Vulcânica","lamina-vulcanica",4,"arma",
    [["Ataque",44,""],["Vel. de ataque",9,"%"]]],
  ["especial","Chip Neon","chip-neon",3,"acessorio",
    [["Vida",145,""],["Ataque",11,""]]],
  ["especial","Armadura Cibernética","armadura-cibernetica",4,"armadura",
    [["Vida",360,""],["Defesa",20,""]]],
  ["especial","Botas Anti-gravidade","botas-anti-gravidade",4,"botas",
    [["Velocidade",17,"%"],["Vida",110,""]]],
  ["especial","Halo Celestial","halo-celestial",4,"elmo",
    [["Defesa",16,""],["Vida",180,""]]],
  ["especial","Manoplas do Trovão","manoplas-do-trovao",4,"luvas",
    [["Vel. de ataque",17,"%"],["Ataque",22,""]]],
  ["especial","Espada das Estrelas","espada-das-estrelas",5,"arma",
    [["Ataque",62,""],["Vel. de ataque",12,"%"]]],
  ["especial","Coração do Reino","coracao-do-reino",5,"acessorio",
    [["Vida",330,""],["Ataque",23,""]]],
  /* exclusivos do Passe Sakura: atributo diferenciado + habilidade na descrição */
  ["especial","Espada de Madeira Sakura","passe/equip-espada-madeira-transparente",0,"arma",
    [["Ataque",6,""],["Vel. de ataque",2,"%"]],
    "Equipamento simples da trilha grátis do Passe Sakura (Nv. 12), com visual próprio.",
    "Habilidade — Treino Sakura: +2% de velocidade de ataque enquanto a carta estiver com vida cheia."],
  ["especial","Adaga Pétala Cortante","passe/equip-adaga-transparente",3,"arma",
    [["Ataque",26,""],["Vel. de ataque",6,"%"]],
    "Lâmina de pétalas de cristal do Passe Real (Nv. 32). Visual único do passe.",
    "Habilidade — Corte de Pétala: o primeiro ataque da carta causa +25% de dano."],
  ["especial","Botas Aladas de Pétala","passe/equip-botas-transparente",4,"botas",
    [["Velocidade",15,"%"],["Vida",95,""]],
    "Botas com asas de pétala do Passe Real (Nv. 48); a carta parece flutuar ao andar.",
    "Habilidade — Passo Leve: a carta não é empurrada por habilidades de empurrão."],
  ["especial","Leque Dourado da Corte","passe/equip-leque-transparente",4,"acessorio",
    [["Vida",185,""],["Ataque",19,""]],
    "Leque de guerra da corte sakura, do Passe Real Premium (Nv. 38).",
    "Habilidade — Vento da Corte: a cada 5 ataques, o próximo empurra o alvo um pouquinho pra trás."],
  ["especial","Colar Coração Sakura","passe/equip-colar-transparente",5,"acessorio",
    [["Vida",290,""],["Ataque",21,""]],
    "Coração de Cristal rosa do Passe Real Premium (Nv. 60), dentro do teto mítico.",
    "Habilidade — Coração que Floresce: ao cair abaixo de 30% de vida, a carta se cura 10% uma vez por batalha."],
  ["especial","Katana Sakura","passe/katana-transparente",5,"arma",
    [["Ataque",56,""],["Vel. de ataque",12,"%"]],
    "A recompensa final do Passe Real Premium (Nv. 80): lâmina de Cristal rosa com guarda dourada em flor de cerejeira.",
    "Habilidade — Golpe de Pétalas: ataques têm 15% de chance de soltar uma pétala que causa dano extra em área pequena."],
  /* Fone Alpha Ultra: raridade ULTRA (dourado e prata), selo de
     testador da Alpha Fechada 0.1.0. Vem dentro do Bau Alpha, vai
     DIRETO pro inventario (janela de equipar da carta) e NAO aparece
     na aba de catalogo de equipamentos. */
  ["especial","Fone Alpha Ultra","fone-alpha-ultra",6,"elmo",
    [["Defesa",22,""],["Vida",260,""]],
    "Fone preto e vermelho com acabamento dourado e prata, do Baú Alpha. Item de testador da Alpha Fechada 0.1.0 — não vem em baú comum, loja nem passe.",
    "Selo — Testador Alpha Fechada 0.1.0: quem testou a alpha fechada carrega esse fone no inventário.",
    true]
].map(function(row){
  /* o conjunto de madeira da Academia (6 comuns, 1 por espaco) so entram quando o sistema de
     equipamentos libera, no marco 3 da trilha do tutorial */
  var inicial = !row[4] && row[3] === 0;
  return {slot:row[0], name:row[1], img:"assets/"+row[2]+".webp", rar:row[3],
          base:row[4]||null, bonus:row[5]||null, initial:inicial,
          desc:row[6]||null, habilidade:row[7]||null,
          passe:!!row[6] && !row[8], alpha:!!row[8],
          /* pool = pode aparecer em baú/loja; qty = instâncias na mochila.
             unlocked fica só como espelho legado de qty>0. */
          pool:false, qty:0, unlocked:false};
});
/* sistema de equipamentos: bloqueado ate a metade da trilha do
   tutorial; ao coletar o marco 3 libera junto com a Moldura da
   Academia, ja com os 6 equipamentos comuns iniciais */
function equipmentState(){
  var t = window.__tutorialState ? window.__tutorialState() : null;
  var feitos = t ? t.concluidos : 5;
  return { unlocked: feitos >= 3, marcosFeitos: feitos, marcoNecessario: 3 };
}
function equipmentUnlocked(){ return equipmentState().unlocked; }
var POOL_ARENA_BY_RAR = [1,2,4,6,8,10,99];
var equippedNames = {}; /* idx -> [nomes das cartas equipando] */
var initialGranted = false;
function playerArenaNum(){ return window.__player ? window.__player().arena : 0; }
function poolUnlocked(it){
  if (!equipmentUnlocked() || it.passe || it.alpha) return false;
  if (it.initial) return true;
  if (it.base) return !!it.pool; /* especial: arena alcançada (syncArenaGear) */
  return playerArenaNum() >= POOL_ARENA_BY_RAR[it.rar];
}
function qtyOf(it){ return Math.max(0, Math.round(Number(it && it.qty) || 0)); }
function equippedCount(it){
  var idx = ITEMS.indexOf(it);
  return (equippedNames[idx] || []).length;
}
function freeQty(it){ return Math.max(0, qtyOf(it) - equippedCount(it)); }
function effectiveUnlocked(it){ return equipmentUnlocked() && qtyOf(it) > 0; }
function grantItem(it, qty){
  if (typeof it === "string") it = ITEMS.filter(function(x){ return x.name === it; })[0];
  if (!it) return null;
  qty = Math.max(1, Math.round(Number(qty) || 1));
  it.qty = qtyOf(it) + qty;
  it.unlocked = true;
  if (window.__SAVE) window.__SAVE.markDirty();
  renderGrid();
  return {item:it, qty:it.qty, novo:it.qty === qty};
}
function syncEquipment(){
  if (equipmentUnlocked() && !initialGranted){
    /* marco 3: conjunto de madeira entra 1 instância de cada na mochila */
    ITEMS.forEach(function(it){ if (it.initial && qtyOf(it) < 1){ it.qty = 1; it.unlocked = true; } });
    initialGranted = true;
    if (window.__SAVE) window.__SAVE.markDirty();
  }
  var st = equipmentState();
  var banner = document.getElementById("eqLockBanner");
  if (banner){
    banner.classList.toggle("on", !st.unlocked);
    banner.innerHTML = st.unlocked ? "" : LOCK +
      '<span style="flex:1;min-width:0"><b>Equipamentos bloqueados</b>' +
      '<span>Alcance o <b>marco 3</b> da trilha de recompensas do tutorial ' +
      '(metade do caminho) para liberar os equipamentos — eles vêm com o ' +
      '<b>conjunto de madeira da Academia</b> (6 comuns, 1 por espaço), junto com a Moldura da Academia.</span></span>' +
      '<span class="prog">' + st.marcosFeitos + ' / 3<small>marcos</small></span>';
  }
  var tab = document.querySelector('.col-tab[data-tab="equipamentos"]');
  if (tab){
    tab.innerHTML = "Equipamentos" + (st.unlocked ? ""
      : '<span class="tab-lock" aria-hidden="true">' + LOCK + '</span>');
    tab.setAttribute("aria-label", st.unlocked ? "Equipamentos"
      : "Equipamentos, bloqueado até o marco 3 da trilha do tutorial");
  }
  return st;
}
function equipmentLockToast(){
  var st = equipmentState();
  showToast("Equipamentos bloqueados — alcance o marco 3 da trilha do tutorial " +
    "(metade do caminho; você coletou " + st.marcosFeitos + " de 5 marcos) para liberar " +
    "o conjunto de madeira da Academia (6 comuns), junto com a Moldura da Academia.");
}
var SPECIAL_ARENA = {
  "Katana das Pétalas":"Arena 1 · Reino das Cerejeiras",
  "Broche de Cerejeira":"Arena 1 · Reino das Cerejeiras",
  "Manto da Floresta Mística":"Arena 2 · Floresta Mística",
  "Botas Vaga-lume":"Arena 2 · Floresta Mística",
  "Elmo de Obsidiana":"Arena 3 · Reino Vulcânico",
  "Punhos de Magma":"Arena 3 · Reino Vulcânico",
  "Lâmina Vulcânica":"Arena 3 · Reino Vulcânico",
  "Chip Neon":"Arena 4 · Cidade Cyberpunk",
  "Armadura Cibernética":"Arena 4 · Cidade Cyberpunk",
  "Botas Anti-gravidade":"Arena 4 · Cidade Cyberpunk",
  "Halo Celestial":"Arena 5 · Templo Celestial",
  "Manoplas do Trovão":"Arena 5 · Templo Celestial",
  "Espada das Estrelas":"Arena 10 · Trono do Dragão Sombrio",
  "Coração do Reino":"Arena 10 · Trono do Dragão Sombrio"
};
function unlockHint(it){
  if(it.alpha) return "Vem <b>dentro do Baú Alpha</b> e vai direto pro seu <b>inventário</b> — ele não aparece no catálogo. Selo de testador da <b>Alpha Fechada 0.1.0</b>.";
  if(it.passe) return "Exclusivo do <b>Passe Sakura</b> — colete na trilha do passe (ícone da flor no lobby). " + it.desc;
  if(!equipmentUnlocked()){
    var st = equipmentState();
    return "Os equipamentos liberam no <b>marco 3 da trilha do tutorial</b> " +
      "(metade do caminho; você coletou " + st.marcosFeitos + " de 5 marcos)" +
      (it.initial ? " — este é do <b>conjunto de madeira da Academia</b>, já vem desbloqueado." : ".");
  }
  if(it.base){
    var arena = SPECIAL_ARENA[it.name];
    return arena
      ? (poolUnlocked(it) ? "Liberado no <b>pool</b> da <b>" + arena + "</b>: pode vir em <b>baús</b> e na <b>loja</b>. Alcançar a arena não entrega o item direto na mochila." : "Especial da <b>" + arena + "</b> — alcance essa arena para liberar no <b>pool</b> de baús/loja (não entra direto na mochila).")
      : "Especial de arena — suba na Trilha de Troféus para liberar no <b>pool</b> de baús/loja.";
  }
  if(it.rar === 0) return "Pool liberado na <b>Arena 1</b>. Pode vir <b>abrindo baús</b> (Baú Comum: <b>15%</b> de chance) ou no <b>Baú de Equip. Comum</b> da loja, que garante <b>2–3</b> equipamentos.";
  if(it.rar === 1) return "Pool liberado na <b>Arena 2</b>. Pode vir <b>abrindo baús</b> ou no <b>Baú de Equip. Incomum</b> da loja (Arena 2), que garante <b>3</b> equipamentos incomuns ou acima.";
  if(it.rar === 2) return "Pool liberado na <b>Arena 4</b>. Pode vir no <b>Baú Raro</b> (30% de chance de equipamento), em baús melhores ou no <b>Baú de Equip. Raro</b> da loja (Arena 4), que garante <b>4</b> equipamentos raros ou acima.";
  if(it.rar === 3) return "Pool liberado na <b>Arena 6</b>. Pode vir no <b>Baú Épico</b> (45% de chance de equipamento), em baús melhores ou no <b>Baú de Equip. Épico</b> da loja (Arena 6), que garante <b>5</b> equipamentos épicos ou acima.";
  if(it.rar === 4) return "Pool liberado na <b>Arena 8</b>. Pode vir no <b>Baú Lendário</b> (65% de chance de equipamento), no Baú Especial ou no <b>Baú de Equip. Lendário</b> da loja (Arena 8), que garante <b>6</b> equipamentos lendários ou acima.";
  return "Pool liberado na <b>Arena 10</b>. Pode vir no <b>Baú Especial</b> (80% de chance de equipamento), no Baú Lendário ou no <b>Baú de Equip. Mítico</b> da loja (Arena 10), que garante <b>7</b> equipamentos míticos.";
}
function unlockHintText(it){ return unlockHint(it).replace(/<\/?b>/g, ""); }
function typeLabel(it){ return slotOf(it.base || it.slot).singular; }
function bonusRows(it){
  if(it.bonus){
    var table = slotOf(it.base).bonus;
    return it.bonus.map(function(b,i){
      return {label:b[0], val:b[1], suffix:b[2],
              pct:Math.min(100, Math.round(b[1] / table[i][1][5] * 100))};
    });
  }
  return slotOf(it.slot).bonus.map(function(b){
    var v = b[1][it.rar];
    return {label:b[0], val:v, suffix:b[2], pct:Math.round(v / b[1][5] * 100)};
  });
}

window.__EQ = {ITEMS:ITEMS, SLOTS:SLOTS, RARITIES:RARITIES, bonusRows:bonusRows,
  unlockHint:unlockHint, unlockHintText:unlockHintText,
  systemUnlocked:equipmentUnlocked, systemState:equipmentState,
  effectiveUnlocked:effectiveUnlocked, poolUnlocked:poolUnlocked,
  qty:qtyOf, freeQty:freeQty, equippedCount:equippedCount,
  equippedNames:function(it){ return (equippedNames[ITEMS.indexOf(it)] || []).slice(); },
  setEquippedNames:function(map){ equippedNames = map || {}; },
  grant:grantItem, lockToast:equipmentLockToast,
  get initialGranted(){ return initialGranted; },
  set initialGranted(v){ initialGranted = !!v; },
  refresh:function(){ syncEquipment(); renderGrid(); }};
var slotFilter = "todos", rarFilter = -1, statusFilter = "todos";
var current = -1;

var grid = document.getElementById("eqGrid");
var count = document.getElementById("eqCount");
function slotOf(id){ return SLOTS.filter(function(s){return s.id===id;})[0]; }

function renderGrid(){
  syncEquipment();
  grid.innerHTML = "";
  var shown = 0;
  ITEMS.forEach(function(it, idx){
    if(it.alpha) return; /* fone Ultra: direto pro inventario, fora do catalogo */
    if(statusFilter === "mochila" && qtyOf(it) < 1) return;
    if(statusFilter === "desbloqueados" && !poolUnlocked(it)) return;
    if(statusFilter === "bloqueados" && poolUnlocked(it)) return;
    if(slotFilter !== "todos" && it.slot !== slotFilter) return;
    if(rarFilter >= 0 && it.rar !== rarFilter) return;
    shown++;
    var r = RARITIES[it.rar];
    var card = document.createElement("button");
    card.className = "eq-card" + (qtyOf(it) > 0 || poolUnlocked(it) ? "" : " locked");
    card.style.setProperty("--rc", r.color);
    card.setAttribute("aria-label", it.name+", "+r.name+", "+typeLabel(it)+(it.base ? ", especial de arena" : "")+(qtyOf(it) > 0 ? ", na mochila, " + qtyOf(it) + " instância(s), " + freeQty(it) + " livre(s)" : poolUnlocked(it) ? ", liberado no pool, ainda sem instância na mochila" : ", fora do pool. "+unlockHintText(it)));
    card.innerHTML =
      '<span class="art"><img src="'+it.img+'" alt="" loading="lazy">' +
        (qtyOf(it) > 0 || poolUnlocked(it) ? "" : '<span class="lockov">'+LOCK+'</span>') + '</span>' +
      '<span class="nm">'+it.name+'</span>' +
      '<span class="rr">'+r.name+(qtyOf(it) > 0 ? " · Mochila ×" + qtyOf(it) + (freeQty(it) ? " (" + freeQty(it) + " livre)" : " (tudo equipado)") : poolUnlocked(it) ? " · No pool" : " · Bloqueado")+'</span>';
    card.addEventListener("click", function(){ openSheet(idx); });
    grid.appendChild(card);
  });
  if(!shown){
    grid.innerHTML = '<p class="eq-empty">' + (!equipmentUnlocked() && statusFilter === "desbloqueados"
      ? "Nenhum equipamento desbloqueado ainda — eles liberam no marco 3 da trilha do tutorial, com o conjunto de madeira da Academia."
      : "Nenhum item com esse filtro.") + '</p>';
  }
  var catalogo = ITEMS.filter(function(it){ return !it.alpha; });
  var unlockedTotal = catalogo.filter(function(it){ return poolUnlocked(it); }).length;
  var bagTotal = catalogo.reduce(function(n,it){ return n + qtyOf(it); }, 0);
  count.textContent = shown + (shown === 1 ? " item" : " itens") + " · " + unlockedTotal + " no pool · mochila ×" + bagTotal;
  document.getElementById("eqUnlockCount").textContent = unlockedTotal + " / " + catalogo.length;
  document.getElementById("eqUnlockBar").style.width = Math.round(unlockedTotal / catalogo.length * 100) + "%";
}

function chip(label, on, dotColor, fn){
  var b = document.createElement("button");
  b.className = "eq-chip" + (on ? " on" : "");
  b.innerHTML = (dotColor ? '<span class="eq-dot" style="background:'+dotColor+'"></span>' : '') + label;
  b.setAttribute("aria-pressed", on ? "true" : "false");
  b.addEventListener("click", fn);
  return b;
}
function renderChips(){
  var stc = document.getElementById("eqStatusChips");
  stc.innerHTML = "";
  [["todos","Todos"],["mochila","Mochila"],["desbloqueados","No pool"],["bloqueados","Bloqueados"]].forEach(function(o){
    stc.appendChild(chip(o[1], statusFilter === o[0], null, function(){
      statusFilter = o[0]; renderChips(); renderGrid();
    }));
  });
  var sc = document.getElementById("eqSlotChips");
  sc.innerHTML = "";
  sc.appendChild(chip("Todos", slotFilter === "todos", null, function(){ setSlotFilter("todos"); }));
  SLOTS.forEach(function(s){
    sc.appendChild(chip(s.label, slotFilter === s.id, null, function(){ setSlotFilter(s.id); }));
  });
  var rc = document.getElementById("eqRarChips");
  rc.innerHTML = "";
  rc.appendChild(chip("Todas", rarFilter === -1, null, function(){ rarFilter = -1; renderChips(); renderGrid(); }));
  RARITIES.forEach(function(r, i){
    if(i >= 6) return; /* Ultra nao entra no filtro do catalogo */
    rc.appendChild(chip(r.name, rarFilter === i, r.color, function(){
      rarFilter = (rarFilter === i ? -1 : i); renderChips(); renderGrid();
    }));
  });
  if(window.__colTools) window.__colTools.badge("eqFilterBadge",
    (statusFilter !== "todos" ? 1 : 0) + (slotFilter !== "todos" ? 1 : 0) + (rarFilter >= 0 ? 1 : 0));
}
function setSlotFilter(id){ slotFilter = id; renderChips(); renderGrid(); }

var scrim = document.getElementById("eqScrim");
var sheet = document.getElementById("eqSheet");
function openSheet(idx){
  current = idx;
  var it = ITEMS[idx], r = RARITIES[it.rar];
  sheet.style.setProperty("--rc", r.color);
  var img = document.getElementById("eqSheetImg");
  img.src = it.img; img.alt = it.name;
  document.getElementById("eqSheetHero").classList.toggle("locked", qtyOf(it) < 1 && !poolUnlocked(it));
  document.getElementById("eqSheetLock").innerHTML = qtyOf(it) > 0 || poolUnlocked(it) ? "" : LOCK;
  document.getElementById("eqSheetName").textContent = it.name;
  document.getElementById("eqSheetSub").innerHTML =
    "<b>" + r.name + "</b> · " + typeLabel(it) +
    (it.alpha ? '<span class="tag">Testador Alpha 0.1.0</span>' :
      it.passe ? '<span class="tag">Exclusivo do Passe Sakura</span>' :
      it.base ? '<span class="tag">Especial de arena</span>' : '') +
    (it.initial ? '<span class="tag">Madeira da Academia</span>' : '') +
    (qtyOf(it) > 0 ? '<span class="tag">Mochila ×' + qtyOf(it) + '</span>' : poolUnlocked(it) ? '<span class="tag">No pool</span>' : '<span class="tag">Bloqueado</span>');
  document.getElementById("eqSheetNote").innerHTML =
    ((it.passe || it.alpha) ? it.desc + "<br><b>" + it.habilidade + "</b><br>" : "") +
    (qtyOf(it) > 0
    ? "Você tem <b>×" + qtyOf(it) + "</b> na mochila (" + freeQty(it) + " livre(s)" +
      (equippedCount(it) ? ", equipado em <b>" + (equippedNames[idx] || []).join(", ") + "</b>" : "") +
      "). Cada instância equipa em <b>um personagem só</b>; duplicata de baú/loja/recompensa libera outro."
    : poolUnlocked(it)
    ? "<b>Liberado no pool</b>, mas ainda <b>sem instância na mochila</b>. " + unlockHint(it)
    : "<b>Fora do pool.</b> " + unlockHint(it));
  document.getElementById("eqSheetBonus").innerHTML = bonusRows(it).map(function(b){
    return '<div class="row"><span>'+b.label+'</span>' +
      '<span class="track"><i style="width:'+b.pct+'%"></i></span>' +
      '<span class="val">+'+b.val+b.suffix+'</span></div>';
  }).join("");
  document.getElementById("eqFoneActions").style.display = it.alpha ? "" : "none";
  scrim.classList.add("open");
}
function closeSheet(){
  scrim.classList.remove("open");
}
document.getElementById("eqCloseBtn").addEventListener("click", closeSheet);
scrim.addEventListener("click", function(e){ if(e.target === scrim) closeSheet(); });
document.addEventListener("keydown", function(e){
    if(e.key !== "Escape") return;
    if(scrim.classList.contains("open")) closeSheet();
    else if(equipEl.classList.contains("open") && !document.getElementById("pickScrim").classList.contains("open")) closeEquip();
  });

renderChips(); renderGrid();
if (window.__syncArenaGear) window.__syncArenaGear();
if (window.__onTrophies) window.__onTrophies(function(){ syncEquipment(); renderGrid(); });
var equipEl = document.getElementById("equip");
function openEquip(tab){
  syncEquipment(); renderGrid();
  if(window.__refreshCards) window.__refreshCards();
  equipEl.classList.add("open");
  equipEl.setAttribute("aria-hidden","false");
  document.body.classList.add("equip-open");
  if(window.__colTab) window.__colTab(tab || "cartas");
  document.getElementById("eqBack").focus();
}
function closeEquip(){
  closeSheet();
  if(window.__closeCardSheet) window.__closeCardSheet();
  equipEl.classList.remove("open");
  equipEl.setAttribute("aria-hidden","true");
  document.body.classList.remove("equip-open");
}
window.__openCollection = openEquip;
window.__closeCollection = closeEquip;
document.getElementById("navColecao").addEventListener("click", function(){ openEquip("cartas"); });
document.getElementById("eqBack").addEventListener("click", closeEquip);
document.getElementById("colNavInicio").addEventListener("click", closeEquip);
})();

/* ---------- coleção: cartas, baralho e catálogo ---------- */
(function(){
var RAR = {
  comum:{nome:"Comum",cor:"#c3ccdd"}, rara:{nome:"Rara",cor:"#3b9bf6"},
  epica:{nome:"Épica",cor:"#b26bff"}, lendaria:{nome:"Lendária",cor:"#ffb02e"},
  mitica:{nome:"Mítica",cor:"#ff5da2"}, god:{nome:"GOD",cor:"#22d3ee"}
};
/* [id, nome, raridade, classe, custo de energia] — as 8 do baralho
   inicial (5 Comuns do Tutorial + Sakura, Hina e Teleporte, as
   cartas da Arena 1) já vêm na coleção do jogador novo; as demais
   só entram por cópia de baú/loja/recompensa. As 6 GOD (6o item "god") sao dos deuses:
   aparecem na Colecao/Catalogo bloqueadas com selo EM BREVE, sem arena,
   sem cair em bau/loja e sem entrar no baralho nem na batalha ainda. */
var CARDS = [
  ["ayumi","Ayumi","comum","Assassina",3],["kenji","Kenji","comum","Guerreiro",3],
  ["kaito","Kaito","comum","Guerreiro",2],["riku","Riku","comum","Assassino",2],
  ["goro","Goro","comum","Tanque",4],["sakura","Sakura","rara","Maga",4],
  ["hina","Hina","rara","Curandeira",3],["haru","Haru","rara","Arqueiro",3],
  ["daiki","Daiki","rara","Guerreiro",3],["renji","Renji","rara","Assassino",4],
  ["reo","Reo","rara","Guerreiro",3],["toma","Toma","rara","Tanque",4],
  ["yuki","Yuki","rara","Maga",4],["akira","Akira","rara","Assassino",3],
  ["luna","Luna","rara","Maga",5],["fumio","Fumio","rara","Arqueiro",3],
  ["daisuke","Daisuke","rara","Guerreiro",4],["teleporte","Teleporte","rara","Poder",2],
  ["vento-absoluto","Vento Absoluto","rara","Poder",3],
  ["kira","Kira","epica","Assassina",4],["mei","Mei","epica","Curandeira",4],
  ["misa","Misa","epica","Maga",5],["yuri","Yuri","epica","Arqueira",4],
  ["reika","Reika","epica","Assassina",5],["reina","Reina","epica","Maga",5],
  ["mayumi","Mayumi","epica","Curandeira",4],["nami","Nami","epica","Maga",4],
  ["fogo-sombrio","Fogo Sombrio","epica","Poder",4],
  ["kael","Kael","lendaria","Guerreiro",5],["elina","Elina","lendaria","Curandeira",5],
  ["takeshi","Takeshi","lendaria","Tanque",6],["kai","Kai","lendaria","Assassino",5],
  ["raito","Raito","lendaria","Mago",5],["gabriel","Gabriel","lendaria","Mestre",6],
  ["raio-divino","Raio Divino","lendaria","Poder",5],
  ["ryuu","Ryuu","mitica","Guerreiro",7],["rin","Rin","mitica","Assassina",6],
  ["marin","Marin","mitica","Maga",6],["momo","Momo","mitica","Curandeira",6],
  ["poder-celestial","Poder Celestial","mitica","Poder",6],
  ["sylvaris","Sylvaris","god","Divindade",6,"god"],
  ["ignivar","Ignivar","god","Divindade",7,"god"],
  ["nerith","Nerith","god","Divindade",7,"god"],
  ["ventara","Ventara","god","Divindade",6,"god"],
  ["aurelion","Aurelion","god","Divindade",7,"god"],
  ["nocthar","Nocthar","god","Demônio",8,"god"]
 ].map(function(c,i){
  var inicial = (window.__INITIAL_DECK||[]).indexOf(c[0]) >= 0;
  return {id:c[0],nome:c[1],rar:c[2],classe:c[3],custo:c[4],
  img:"assets/carta/"+c[0]+".webp", unlocked:inicial, nivel:1, copias:inicial?1:0,
  god:c[5]==="god",
  arena:c[5]==="god"?0:(((window.__CARD_ARENA||{})[c[0]]===undefined)?1:(window.__CARD_ARENA||{})[c[0]])}; });
/* arena atual do jogador (1 a 10) e dados da arena de uma carta */
function playerArena(){ return window.__player ? window.__player().arena : 1; }
function arenaOf(c){ return (window.__ARENAS||[])[c.arena] || {tag:"ARENA "+c.arena,nome:"",min:0}; }
function arenaFuture(c){ return c.arena > playerArena(); }
function arenaCardLabel(c){ return c.arena === 0 ? "Treinamento" : "Arena " + c.arena; }
var byId = {}; CARDS.forEach(function(c){ byId[c.id]=c; });
/* biografias da história oficial (Arquipélago das Sakuras): ilha de
   origem, lado na guerra dos cristais e prévia da bio de cada carta */
var CARD_LORE = {
 "ayumi": {
  "ilha": "Reino das Cerejeiras",
  "lado": "heroi",
  "bio": "A assassina de cabelos pretos e olhos vermelhos, temida em todo o arquipélago pelo seu <b>Golpe Sombrio</b>. Ayumi perdeu a família na noite em que os servos de Nocthar atacaram sua vila — e desde então caça cada um deles. É a primeira a desconfiar quando um herói muda de comportamento. Se ela confia em você, Rei, é porque você merece."
 },
 "kenji": {
  "ilha": "Academia Real",
  "lado": "heroi",
  "bio": "O guerreiro de hoodie preto que nunca desiste. Kenji entrou na Academia sem talento nenhum para magia e compensou tudo com treino e coração. É o melhor amigo dos novatos e o primeiro a se jogar na frente de um aliado. O Mestre Gabriel diz que reis de verdade se reconhecem pelo Kenji que escolhem para lutar ao lado."
 },
 "sakura": {
  "ilha": "Reino das Cerejeiras",
  "lado": "heroi",
  "bio": "A maga de cabelos rosa nasceu no dia em que a maior cerejeira do reino floresceu fora de época — os sacerdotes dizem que ela carrega uma pétala do Coração Sakura dentro do peito. Sua magia floresce junto com as emoções dela, o que a torna poderosa e imprevisível. Nocthar já sussurrou para ela uma vez. Ela respondeu com uma explosão de pétalas."
 },
 "riku": {
  "ilha": "Academia Real",
  "lado": "heroi",
  "bio": "Lutador de rua que entrou para a Academia depois de vencer um torneio só com os punhos. Riku não entende de deuses nem de selos — entende de proteger quem está do lado dele. Simples, leal e impossível de corromper: Nocthar nem tenta, porque Riku não quer nada que o demônio possa oferecer."
 },
 "yuri": {
  "ilha": "Abismo Submarino",
  "lado": "servo",
  "bio": "Yuri era a sacerdotisa mais promissora do Templo Celestial, até perder a irmã para uma doença que nem Aurelion curou. Foi nos sonhos, chorando, que ela ouviu a promessa de Nocthar: <b>\"eu trago ela de volta\"</b>. Hoje Yuri serve ao demônio em segredo, coletando fragmentos de cristal — e cada noite, a voz no Abismo diz que falta só mais um."
 },
 "kael": {
  "ilha": "Trono do Dragão Sombrio",
  "lado": "servo",
  "bio": "O cavaleiro mais forte da sua geração, e o servo mais perigoso de Nocthar. Kael sempre acreditou que os deuses eram fracos por dependerem de mortais — o demônio só deu voz ao que ele já pensava. Ele não serve por promessa: serve porque concorda. Quando o selo rachar, Kael quer estar do lado de quem vai mandar no novo mundo."
 },
 "luna": {
  "ilha": "Templo Celestial",
  "lado": "heroi",
  "bio": "Sacerdotisa da lua que lê o futuro nas marés de Mana. Luna foi a primeira a perceber que os cristais estavam enfraquecendo — e a primeira a ser chamada de louca por isso. Hoje ela mapeia os sussurros de Nocthar como quem mapeia estrelas, tentando prever onde o próximo servo vai surgir."
 },
 "haru": {
  "ilha": "Floresta Mística",
  "lado": "heroi",
  "bio": "Arqueiro criado pelos guardiões da Floresta Mística, Haru conhece cada raiz de Sylvaris pelo nome. Ele nunca erra um tiro — dizem que as próprias árvores desviam as flechas dele para o alvo certo. É os olhos da floresta: se um servo do demônio pisa na ilha, Haru sabe."
 },
 "misa": {
  "ilha": "Reino das Cerejeiras",
  "lado": "heroi",
  "bio": "A curandeira que transforma pétalas de cerejeira em remédio. Misa já curou heróis dos dois lados sem perguntar o nome — e foi assim que descobriu, tratando um ferido misterioso, que os servos de Nocthar carregam uma marca negra no pulso. Ela guarda esse segredo e observa os pulsos de todo mundo."
 },
 "daiki": {
  "ilha": "Deserto das Pirâmides",
  "lado": "neutro",
  "bio": "Mercenário do deserto que luta por quem paga mais — em Ryōs de Ouro, de preferência adiantado. Daiki já trabalhou para reis, piratas e, sem saber, para um servo de Nocthar. Ele não é mau: é profissional. Mas num mundo onde o demônio paga melhor que os deuses, isso é um problema."
 },
 "reina": {
  "ilha": "Templo Celestial",
  "lado": "heroi",
  "bio": "Herdeira do trono do Templo Celestial e a espadachim mais respeitada do arquipélago. Reina fez o juramento diante de Aurelion aos doze anos e nunca quebrou uma promessa. É ela quem lidera os heróis quando o Rei não está em campo — e quem mais desconfia de Kael, seu antigo companheiro de treino."
 },
 "takeshi": {
  "ilha": "Reino Vulcânico",
  "lado": "neutro",
  "bio": "Ronin sem mestre que vaga pelas ilhas vendendo a espada e procurando um sentido. Takeshi já recusou ouro, títulos e até o sussurro de Nocthar — não por bondade, mas porque não aceita ordens de ninguém, nem de demônios. Se um dia ele escolher um lado, será pelo coração, não pelo bolso."
 },
 "hina": {
  "ilha": "Templo Celestial",
  "lado": "heroi",
  "bio": "A jovem sacerdotisa que acende as lamparinas do Templo Celestial toda manhã para Aurelion. Hina tem um dom raro: ela sente a Mana Sakura como música, e percebe na hora quando uma nota desafina — ou seja, quando alguém perto dela está corrompido. Os servos do demônio evitam a ilha dela."
 },
 "ryuu": {
  "ilha": "Reino Vulcânico",
  "lado": "neutro",
  "bio": "O único mortal que Ignivar tolera por perto. Ryuu doma os filhotes de dragão do Reino Vulcânico e sonha em um dia voar nas costas do próprio deus. Ele não se mete na guerra dos cristais — até o dia em que os servos de Nocthar tentarem roubar um ovo de dragão. Aí, sai de perto."
 },
 "nami": {
  "ilha": "Ilha Pirata Tempestuosa",
  "lado": "heroi",
  "bio": "Maga das águas abençoada por Nerith, capaz de chamar ondas em qualquer arena. Nami cresceu no porto pirata, mas escolheu proteger os navios em vez de roubá-los. Os piratas a respeitam, os servos do demônio a temem: água de Nerith apaga fogo do Abismo."
 },
 "kaito": {
  "ilha": "Reino de Gelo Eterno",
  "lado": "heroi",
  "bio": "Guardião do Cristal do Inverno, Kaito passou dez anos sozinho no gelo vigiando o que está preso lá dentro. Ele fala pouco e luta como uma avalanche: devagar, depois impossível de parar. Foi ele quem ouviu, vindo de dentro do gelo, a primeira batida de algo tentando sair."
 },
 "akira": {
  "ilha": "Reino das Cerejeiras",
  "lado": "heroi",
  "bio": "O samurai lendário do Reino das Cerejeiras, mestre da lâmina e do silêncio. Akira já derrotou um servo de Nocthar em duelo e poupou a vida dele para mandar um recado ao demônio: <b>\"as ilhas têm guardiões\"</b>. Ayumi aprendeu o Golpe Sombrio observando ele — embora ele finja que não sabe."
 },
 "mei": {
  "ilha": "Cidade Cyberpunk",
  "lado": "heroi",
  "bio": "Alquimista e inventora que mistura magia com tecnologia como ninguém. Mei criou o sensor que detecta Mana corrompida — a invenção que mais atrapalha os planos de Nocthar na Cidade Cyberpunk. Ela quer provar que ciência e deuses podem lutar do mesmo lado."
 },
 "renji": {
  "ilha": "Cidade Cyberpunk",
  "lado": "neutro",
  "bio": "Ninja que vende informação e serviços nas sombras da Cidade Cyberpunk. Renji já vendeu segredos para os dois lados e sobreviveu porque ninguém sabe o nome verdadeiro dele. A pergunta que vale ouro: quando a guerra final chegar, para quem ele vai trabalhar?"
 },
 "elina": {
  "ilha": "Reino de Gelo Eterno",
  "lado": "heroi",
  "bio": "Princesa do Reino de Gelo Eterno, Elina congelou o próprio coração — literalmente, com magia — para não sentir medo depois do ataque dos servos à sua ilha. Aos poucos, lutando ao lado dos heróis, o gelo está derretendo. Kaito é o único que percebe."
 },
 "daisuke": {
  "ilha": "Trono do Dragão Sombrio",
  "lado": "servo",
  "bio": "Daisuke empunha uma espada forjada com um fragmento do Abismo, presente de Nocthar. Cada golpe dela rouba um pouco da Mana do alvo — e um pouco da alma de quem empunha. Ele sabe o preço e paga sorrindo: prefere ser temido como monstro a ser esquecido como herói comum."
 },
 "kira": {
  "ilha": "Abismo Submarino",
  "lado": "servo",
  "bio": "A rival sombria de Ayumi. Kira foi treinada pelos servos de Nocthar desde criança e acredita de verdade que o demônio vai libertar o arquipélago dos deuses fracos. Ela caça os guardiões dos cristais um a um — e o nome no topo da lista dela é Ayumi."
 },
 "reo": {
  "ilha": "Abismo Submarino",
  "lado": "servo",
  "bio": "Reo sempre teve medo da morte — o dele e a dos outros. Nocthar ofereceu a única coisa que ele não conseguiu recusar: <b>nunca morrer</b>. Hoje Reo levanta os caídos das batalhas antigas para lutar pelo Abismo, sem perceber que cada vez que usa o poder, fica um pouco menos vivo."
 },
 "mayumi": {
  "ilha": "Floresta Mística",
  "lado": "heroi",
  "bio": "Guardiã escolhida pelas raízes de Sylvaris, Mayumi ouve a floresta como quem ouve uma conversa. Foi ela quem sentiu a primeira raiz apodrecer — o primeiro sinal de que o selo estava enfraquecendo. Desde então, ela patrulha a Floresta Mística sem descanso."
 },
 "fumio": {
  "ilha": "Cidade Cyberpunk",
  "lado": "neutro",
  "bio": "Inventor genial e distraído, Fumio constrói máquinas que funcionam por milagre e explodem por rotina. Ele não liga para deuses nem demônios: liga para o próximo protótipo. Mas a máquina que ele está construindo em segredo pode mudar a guerra — se não explodir antes."
 },
 "reika": {
  "ilha": "Reino Vulcânico",
  "lado": "servo",
  "bio": "Reika queria ser a maior maga de fogo do arquipélago, maior até que Ignivar. Quando o deus dragão a ignorou, Nocthar não ignorou: deu a ela chamas negras que queimam até pedra. Hoje Reika serve ao demônio por vaidade — e sonha em tomar o Trono do Dragão para si quando o selo cair."
 },
 "gabriel": {
  "ilha": "Academia Real",
  "lado": "heroi",
  "bio": "O Mestre da Academia e guardião do primeiro cristal. Gabriel conhece a história verdadeira dos seis deuses — foi ele quem decidiu escondê-la para não espalhar pânico, e quem convocou você, o novo Rei, quando percebeu que os sussurros tinham voltado. Todos os heróis do arquipélago passaram pelas mãos dele. Inclusive os que hoje servem ao demônio."
 },
 "yuki": {
  "ilha": "Reino de Gelo Eterno",
  "lado": "heroi",
  "bio": "A maga da neve que faz flocos dançarem como pétalas. Yuki é a alegria do Reino de Gelo Eterno e a melhor amiga de Elina — foi ela quem percebeu o coração congelado da princesa e decidiu, sozinha, que ia derretê-lo com amizade. Em batalha, a neve dela congela até fogo do Abismo."
 },
 "raito": {
  "ilha": "Cidade Cyberpunk",
  "lado": "servo",
  "bio": "Raito era o prodígio da Cidade Cyberpunk, obcecado em superar a energia de Ventara. Nocthar ofereceu a ele um raio negro, mais forte que qualquer tempestade — e Raito aceitou sem perguntar o preço. Hoje ele sabota a rede da cidade por dentro, preparando o apagão que vai enfraquecer o Cristal do Circuito."
 },
 "marin": {
  "ilha": "Ilha Pirata Tempestuosa",
  "lado": "neutro",
  "bio": "A capitã mais temida e respeitada do porto pirata. Marin não serve a rei, deus ou demônio: serve à própria tripulação e ao mar de Nerith. Ela guarda o Cristal da Maré no cofre do porto não por heroísmo, mas porque ninguém rouba da Marin. Se Nocthar quiser o cristal, vai ter que passar por ela."
 },
 "toma": {
  "ilha": "Deserto das Pirâmides",
  "lado": "neutro",
  "bio": "Caçador de tesouros que já entrou em todas as pirâmides do deserto e saiu de quase todas. Toma conhece os esconderijos dos cristais melhor que os próprios guardiões — o que o torna valioso para os dois lados. Ele jura que só quer ouro. O problema é que Nocthar tem muito ouro."
 },
 "rin": {
  "ilha": "Ilha Pirata Tempestuosa",
  "lado": "neutro",
  "bio": "A ladina mais rápida do porto, capaz de roubar um bolso e devolver a carteira vazia sem ser vista. Rin trabalha para quem paga e some antes da confusão. Mas ela tem uma regra: nunca rouba de quem está chorando. Foi assim que ela ouviu, sem querer, um servo de Nocthar planejando o roubo do Cristal da Maré... e ainda não contou para ninguém."
 },
 "goro": {
  "ilha": "Reino Vulcânico",
  "lado": "neutro",
  "bio": "O lutador mais forte do Reino Vulcânico, Goro resolve tudo na base da força e de um bom churrasco depois. Ele não entende a guerra dos cristais e não quer entender: quem mexer com a ilha dele, apanha. Simples assim. Os servos de Nocthar já tentaram recrutá-lo — ele dormiu no meio do sussurro."
 },
 "momo": {
  "ilha": "Academia Real",
  "lado": "neutro",
  "bio": "A cozinheira e barda da Academia, famosa pelos bolinhos de sakura e pelas canções que contam a história das ilhas. Momo sabe de tudo que acontece no arquipélago porque todo mundo conta segredo para quem serve comida boa. Se alguém sabe quem são os servos escondidos, é ela — mas ela só conta cantando."
 },
 "kai": {
  "ilha": "Ilha Pirata Tempestuosa",
  "lado": "servo",
  "bio": "Kai era o braço direito de Marin, até a ganância falar mais alto. Nocthar prometeu a ele o comando de todos os mares quando a noite for eterna — e Kai traiu a capitã em segredo, passando informações para os servos do demônio. Marin ainda confia nele. Esse é o plano."
 },
 "teleporte": {
  "ilha": "Academia Real",
  "lado": "neutro",
  "bio": "Magia antiga ensinada na Academia: o Rei dobra um fio da <b>Mana Sakura</b> e troca tropas de lugar num piscar de pétalas. Dizem que foi assim que os primeiros Reis fugiam dos sussurros de Nocthar — mudando de lugar antes que a voz terminasse a frase."
 },
 "vento-absoluto": {
  "ilha": "Cidade Cyberpunk",
  "lado": "heroi",
  "bio": "Uma pena de <b>Ventara</b>, a fênix das tempestades, dissolvida em Mana Sakura. Quem invoca o Vento Absoluto sente o céu inteiro empurrando o campo de batalha — é a deusa do vento lembrando que as ilhas ainda voam sob a proteção dela."
 },
 "fogo-sombrio": {
  "ilha": "O Abismo",
  "lado": "servo",
  "bio": "Chamas negras nascidas no <b>Abismo</b>, o mesmo fogo que Nocthar ofereceu a Reika. O Fogo Sombrio queima até pedra e apaga um pouco da Mana Sakura por onde passa. Usar esse poder em batalha é lutar com a arma do demônio — e ele sempre cobra o preço depois."
 },
 "raio-divino": {
  "ilha": "Templo Celestial",
  "lado": "heroi",
  "bio": "Um raio de <b>Aurelion</b>, o kirin solar, guardado pelas sacerdotisas do Templo Celestial. Cada Raio Divino é um pedaço do amanhecer caindo sobre o campo: luz pura, do tipo que o Abismo não consegue apagar."
 },
 "poder-celestial": {
  "ilha": "Templo Celestial",
  "lado": "heroi",
  "bio": "A bênção máxima dos cinco deuses reunida numa única carta. O Poder Celestial carrega um eco do <b>Coração Sakura</b> pulsando — por um instante, quem o invoca luta com a força do arquipélago inteiro ao lado."
 },
 "sylvaris": {
  "ilha": "Domínio: Reino das Cerejeiras e Floresta Mística",
  "lado": "deus",
  "titulo": "A Árvore Ancestral",
  "elem": "Floresta e Vida",
  "forma": "Árvore Ancestral de cerejeira, com raízes que ligam todas as ilhas",
  "avatar": "Chibi de cabelos rosa sob a copa florida",
  "bio": "A primeira deusa e mãe do arquipélago. Foi ela quem plantou a semente do mundo e fez nascer o <b>Coração Sakura</b>. Suas raízes douradas ligam todas as ilhas por baixo das nuvens — se uma ilha cai, é porque uma raiz dela apodreceu. As cerejeiras de todo o arquipélago são filhas dela, e cada pétala que cai é um fio de Mana voltando para a terra."
 },
 "ignivar": {
  "ilha": "Domínio: Reino Vulcânico e Trono do Dragão Sombrio",
  "lado": "deus",
  "titulo": "O Dragão Primordial",
  "elem": "Fogo e Terra",
  "forma": "Dragão Primordial de pedra vulcânica viva",
  "avatar": "Chibi de vestes vermelhas e douradas ao lado do dragão",
  "bio": "O deus mais antigo depois de Sylvaris, nascido do núcleo quente do mundo. O corpo dele é pedra vulcânica viva, e dizem que cada vulcão do arquipélago é uma escama que ele perdeu. Ignivar é orgulhoso e raramente fala com mortais — mas foi ele quem segurou Nocthar sozinho enquanto os outros preparavam o selo, e a cicatriz dessa luta ainda brilha no peito dele."
 },
 "nerith": {
  "ilha": "Domínio: Abismo Submarino Luminoso e Ilha Pirata Tempestuosa",
  "lado": "deus",
  "titulo": "A Baleia Celeste",
  "elem": "Mares e Rios",
  "forma": "Baleia Celeste que nada entre as ilhas pelo mar de nuvens",
  "avatar": "Chibi de cabelos azuis sobre a baleia",
  "bio": "A deusa que nada entre as ilhas pelo mar de nuvens, carregando rios nas costas. Toda água do arquipélago — o rio que corta cada arena, as cachoeiras, o mar ao redor das ilhas — vem das nadadeiras dela. Nerith é a mais gentil dos cinco: é ela quem guia os barcos perdidos e quem chora quando um cristal é roubado. As runas no corpo dela contam a história do mundo."
 },
 "ventara": {
  "ilha": "Domínio: Cidade Cyberpunk e os céus de todas as ilhas",
  "lado": "deus",
  "titulo": "A Fênix das Tempestades",
  "elem": "Vento e Raio",
  "forma": "Fênix das Tempestades, de penas turquesa e verde-água",
  "avatar": "Chibi de cabelos turquesa ao lado da fênix",
  "bio": "A deusa do céu aberto, que nunca pousa: voa eternamente ao redor do arquipélago empurrando as nuvens e gerando os ventos que movem os moinhos, as velas dos navios e a energia da Cidade Cyberpunk. Cada raio que cai numa batalha é uma pena que ela soltou. Ventara é livre e imprevisível — é a única deusa que já visitou Nocthar no Abismo, só para provocá-lo."
 },
 "aurelion": {
  "ilha": "Domínio: Templo Celestial, Deserto das Pirâmides Douradas e Reino de Gelo Eterno",
  "lado": "deus",
  "titulo": "O Kirin Solar",
  "elem": "Luz e Amanhecer",
  "forma": "Kirin Solar, metade leão, metade dragão, com juba de amanhecer",
  "avatar": "Chibi de vestes negras e douradas ao lado do kirin",
  "bio": "O deus da luz, metade leão, metade dragão, com uma juba que é o próprio amanhecer. É ele quem acende o sol do arquipélago todas as manhãs subindo os degraus do Templo Celestial. Aurelion é o juiz dos deuses: foi ele quem decretou o banimento de Nocthar, e é diante dele que os Reis prestam juramento ao entrar no Torneio Real."
 },
 "nocthar": {
  "ilha": "Domínio: o Abismo, abaixo de todas as ilhas",
  "lado": "demonio",
  "titulo": "O Demônio do Abismo",
  "elem": "Noite e Corrupção",
  "forma": "Demônio colossal do Abismo, de chifres e asas negras",
  "avatar": "Chibi demoníaco, de chifres e asas, ao lado da forma colossal",
  "bio": "O sexto deus, banido e transformado em demônio. Nocthar era o guardião da noite e dos sonhos, mas viu os mortais construírem templos para os outros cinco — e para ele, apenas medo do escuro. Consumido pela inveja, tentou roubar o <b>Coração Sakura</b> e foi selado no Abismo pelos onze Cristais Primordiais. Preso, ele sussurra nos sonhos dos mortais e recruta servos entre os próprios heróis. Se um dia ele subir, a Mana Sakura apaga, as ilhas caem e a noite vira eterna. <b>Ele é o inimigo final do Animex Royal VAlpha Fechada.</b>"
 }
};
var LORE_SIDE = {heroi:"Herói do Arquipélago", neutro:"Neutro", servo:"Servo de Nocthar",
  deus:"Deus do Arquipélago", demonio:"Demônio do Abismo"};

var LOCK_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 22v-6a10 10 0 0 1 20 0v6" fill="none" stroke="#e5e7eb" stroke-width="5"/><rect x="8" y="21" width="32" height="22" rx="5" fill="#ffc93c" stroke="#b45309" stroke-width="2.5"/><circle cx="24" cy="30" r="4" fill="#7c2d12"/><path d="M24 32v6" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/></svg>';
/* cadeado das cartas GOD: diferente do cadeado amarelo das arenas —
   coroa no topo, corpo no degrade celestial da moldura, asinhas nas
   laterais e estrela no lugar da fechadura */
var GOD_LOCK_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true">' +
  '<defs><linearGradient id="godLockGrad" x1="0" y1="0" x2="0" y2="1">' +
  '<stop offset="0" stop-color="#22d3ee"/><stop offset=".55" stop-color="#a855f7"/>' +
  '<stop offset="1" stop-color="#ec4899"/></linearGradient></defs>' +
  '<path d="M9 29L2 25l2 6-2 6z" fill="#67e8f9"/><path d="M39 29l7-4-2 6 2 6z" fill="#f9a8d4"/>' +
  '<path d="M16 24v-5a8 8 0 0 1 16 0v5" fill="none" stroke="#a5f3fc" stroke-width="4.5"/>' +
  '<path d="M15 12l2.5-6L24 11l6.5-5L33 12z" fill="#f5c542" stroke="#b45309" stroke-width="1.6" stroke-linejoin="round"/>' +
  '<rect x="8" y="23" width="32" height="21" rx="6" fill="url(#godLockGrad)" stroke="#e0faff" stroke-width="2"/>' +
  '<path d="M24 27l1.9 4.1L30 33l-4.1 1.9L24 39l-1.9-4.1L18 33l4.1-1.9z" fill="#fff"/></svg>';

/* ---------- melhorar cartas ----------
   Nível máximo por raridade, igual ao Clash Royale: Comum 14, Rara 12,
   Épica 10, Lendária 8 e Mítica 6. Vida e Dano sobem +12% a cada nível;
   a carta mais rara já nasce mais forte e tem menos níveis pela frente,
   então todas chegam a um teto parecido. Cópias: a comum pede muitas e
   a mítica pouquíssimas (são as mais difíceis de dropar). Ryōs: cada
   melhoria de carta rara custa bem mais que a da comum. As cópias
   gastas saem do estoque; a carta continua desbloqueada se ele zerar.
   Cada lista é o custo de sair do nível atual (1→2, 2→3, ...). */
var MAX_LEVEL_BY_RARITY = {comum:14, rara:12, epica:10, lendaria:8, mitica:6, god:4};
var UP_COPIES_BY_RARITY = {
  comum:    [2,4,8,12,20,35,60,100,150,220,320,450,650],
  rara:     [2,3,5,8,12,21,36,60,90,132,192],
  epica:    [1,2,3,5,7,13,21,35,53],
  lendaria: [1,1,2,3,4,7,12],
  mitica:   [1,1,1,2,3],
  god:      [1,1,2]
};
var UP_RYO_BY_RARITY = {
  comum:    [50,120,300,700,1500,3000,6000,12000,25000,40000,60000,90000,140000],
  rara:     [100,250,600,1400,3000,6000,12000,24000,45000,75000,120000],
  epica:    [200,500,1200,2500,5000,10000,20000,40000,80000],
  lendaria: [500,1200,2500,5000,10000,20000,40000],
  mitica:   [1000,2500,5000,10000,20000],
  god:      [2000,5000,12000]
};
/* Balanceamento das tropas na escala do código antigo (v12: Riku
   380/80, Kenji 950/100, Ayumi 520/140, tanque ~1500-2400 de vida),
   um pouco abaixo dele porque a torre atual bate 45-50 por tiro
   contra 62 do antigo: assim a torre segura um push normal e carta
   barata sozinha não derrete a torre, igual ao Clash Royale. O dano
   das torres NÃO muda; quem desce é vida/dano das cartas. Base =
   carta comum de custo 3; custo e raridade ajustam por cima, sem
   contar duas vezes (antes raridade mítica era 2,45x e as tropas
   saíam até 2x mais fortes que no código antigo). */
var RARITY_STAT_MULT = {comum:1, rara:1.12, epica:1.25, lendaria:1.4, mitica:1.55, god:1.8};
var CLASS_BASE_STATS = {
  "Guerreiro":[650,70], "Guerreira":[650,70],
  "Assassino":[360,80], "Assassina":[360,80],
  "Tanque":[1050,60], "Mago":[350,75], "Maga":[350,75],
  "Curandeira":[400,38], "Arqueiro":[340,68], "Arqueira":[340,68],
  "Mestre":[900,115], "Poder":[0,300], "Divindade":[1600,130], "Demônio":[1800,150]
};
function fmtUp(n){ return n.toLocaleString("pt-BR"); }
function walletRyo(){ return window.__wallet ? window.__wallet().ryo : 625; }
function maxLevel(c){ return MAX_LEVEL_BY_RARITY[c.rar]; }
function upgradeCost(c){
  if(!c || c.nivel >= maxLevel(c)) return null;
  var i = c.nivel - 1;
  return {
    copias: UP_COPIES_BY_RARITY[c.rar][i],
    ryo: UP_RYO_BY_RARITY[c.rar][i]
  };
}
function baseStats(c){
  var b = CLASS_BASE_STATS[c.classe] || [650,70];
  var f = (0.7 + 0.1 * c.custo) * RARITY_STAT_MULT[c.rar];
  return {
    vida: b[0] ? Math.round(b[0] * f / 10) * 10 : 0,
    dano: Math.round(b[1] * f / 5) * 5
  };
}
function statsAt(c, nivel){
  var base = baseStats(c), mult = Math.pow(1.12, nivel - 1);
  return {
    vida: base.vida ? Math.round(base.vida * mult) : 0,
    dano: Math.round(base.dano * mult)
  };
}
function upgradeState(c){
  var cost = upgradeCost(c), ryo = walletRyo();
  var missingCopias = cost ? Math.max(0, cost.copias - c.copias) : 0;
  var missingRyo = cost ? Math.max(0, cost.ryo - ryo) : 0;
  return {
    cost: cost, ryo: ryo, max: c.nivel >= maxLevel(c), maxLevel: maxLevel(c),
    missingCopias: missingCopias, missingRyo: missingRyo,
    can: !!c.unlocked && !!cost && missingCopias === 0 && missingRyo === 0
  };
}
function canUpgrade(c){ return upgradeState(c).can; }
function upgradeReadyCount(){
  return CARDS.filter(function(c){ return canUpgrade(c); }).length;
}
function updateUpgradeBadges(){
  var n = upgradeReadyCount();
  document.querySelectorAll(".upgrade-badge").forEach(function(b){
    b.textContent = n;
    b.style.display = n ? "grid" : "none";
    var btn = b.closest("button");
    if(btn) btn.setAttribute("aria-label", n
      ? "Abrir a coleção. " + n + (n === 1 ? " carta pronta" : " cartas prontas") + " para melhorar."
      : "Abrir a coleção");
  });
  var info = document.getElementById("upgradeReadyInfo");
  if(info) info.textContent = n
    ? "▲ " + n + (n === 1 ? " carta pronta" : " cartas prontas") +
      " para melhorar — procure o selo verde Melhorar."
    : "";
  return n;
}

/* abas */
var SUBS = {cartas:"Cartas na coleção 8/46", baralho:"Monte seu baralho de 8 cartas",
  equipamentos:"Equipamentos bloqueados até o marco 3 do tutorial", catalogo:"Todas as 46 cartas · 6 GOD em breve"};
function setTab(tab){
  if(window.__colTools) window.__colTools.closeAll();
  document.querySelectorAll(".col-tab").forEach(function(b){
    var on = b.getAttribute("data-tab")===tab;
    b.classList.toggle("on",on); b.setAttribute("aria-selected",on?"true":"false");
  });
  ["cartas","baralho","equipamentos","catalogo"].forEach(function(t){
    document.getElementById("pane-"+t).classList.toggle("on",t===tab);
  });
  if (tab === "equipamentos" && EQ.refresh) EQ.refresh();
  document.getElementById("colSub").textContent = tab === "equipamentos"
    ? (EQ.systemUnlocked && !EQ.systemUnlocked()
        ? "Equipamentos bloqueados até o marco 3 do tutorial"
        : "Mochila ×" + EQ.ITEMS.reduce(function(n,it){ return n + EQ.qty(it); },0) +
          " · pool " + EQ.ITEMS.filter(function(it){ return !it.alpha && EQ.poolUnlocked(it); }).length + "/" +
          EQ.ITEMS.filter(function(it){ return !it.alpha; }).length)
    : SUBS[tab];
  document.getElementById("colScroll").scrollTop = 0;
}
window.__colTab = setTab;
document.querySelectorAll(".col-tab").forEach(function(b){
  b.addEventListener("click",function(){ setTab(b.getAttribute("data-tab")); });
});

/* equipamentos de cada carta: 6 espacos na carta, janela para equipar */
var EQ = window.__EQ;
var GEAR_SLOTS = EQ.SLOTS.filter(function(s){ return s.id !== "especial"; });
var equippedByCard = {};
var currentCard = null, pickSlot = "arma";
var SLOT_ICONS = {
  arma:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M37 5l6 6-21 21-6-6z" fill="#cdbcf5"/><path d="M13 27l8 8M15 33l-8 8M11 29l8 8" fill="none" stroke="#cdbcf5" stroke-width="4" stroke-linecap="round"/></svg>',
  armadura:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5l14 5v12c0 10-6 16-14 21C16 38 10 32 10 22V10z" fill="none" stroke="#cdbcf5" stroke-width="3.5" stroke-linejoin="round"/></svg>',
  elmo:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11 31a13 13 0 0 1 26 0z" fill="none" stroke="#cdbcf5" stroke-width="3.5" stroke-linejoin="round"/><path d="M6 36h36M24 18V9" fill="none" stroke="#cdbcf5" stroke-width="3.5" stroke-linecap="round"/></svg>',
  luvas:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M15 42V19a7 7 0 0 1 14 0v5l5-4a4.5 4.5 0 0 1 7 5l-6 8v9z" fill="none" stroke="#cdbcf5" stroke-width="3.5" stroke-linejoin="round"/></svg>',
  botas:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 6h12v17l13 7v9H14z" fill="none" stroke="#cdbcf5" stroke-width="3.5" stroke-linejoin="round"/><path d="M14 34h25" fill="none" stroke="#cdbcf5" stroke-width="3.5" stroke-linecap="round"/></svg>',
  acessorio:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M15 8h18l9 12-18 22L6 20z" fill="none" stroke="#cdbcf5" stroke-width="3.5" stroke-linejoin="round"/><path d="M6 20h36M15 8l9 12 9-12M24 20v22" fill="none" stroke="#cdbcf5" stroke-width="2.5" stroke-linejoin="round"/></svg>'
};
function gearOf(c){
  if(!equippedByCard[c.id]) equippedByCard[c.id] = {};
  return equippedByCard[c.id];
}
function syncEquippedRegistry(){
  var map = {};
  Object.keys(equippedByCard).forEach(function(id){
    var g = equippedByCard[id] || {};
    Object.keys(g).forEach(function(slot){
      var idx = g[slot];
      if (idx === undefined) return;
      if (!map[idx]) map[idx] = [];
      map[idx].push(byId[id] ? byId[id].nome : id);
    });
  });
  if (EQ.setEquippedNames) EQ.setEquippedNames(map);
}
function gearCount(c){
  var g = equippedByCard[c.id] || {}, n = 0;
  GEAR_SLOTS.forEach(function(s){ if(g[s.id] !== undefined) n++; });
  return n;
}
function bonusText(it){
  return EQ.bonusRows(it).map(function(b){ return b.label + " +" + b.val + b.suffix; }).join(" · ");
}
function refreshCardTiles(){ renderCards(); renderDeck(); renderCatalog(); }
function gearSystemLocked(){ return EQ.systemUnlocked && !EQ.systemUnlocked(); }
function renderGear(c){
  var isPower = c.classe === "Poder" || c.god;
  document.getElementById("cardGearSection").style.display = isPower ? "none" : "";
  document.getElementById("cardGoEquip").style.display = isPower ? "none" : "";
  if(isPower) return;
  var gear = gearOf(c), n = gearCount(c);
  var lockedSys = gearSystemLocked();
  var st = EQ.systemState ? EQ.systemState() : {marcosFeitos:0};
  document.getElementById("cardGearCount").textContent = lockedSys
    ? "Bloqueado · marco 3" : n + "/6 equipados";
  document.getElementById("cardGoEquip").textContent = lockedSys
    ? "Equipamentos bloqueados" : "Equipamentos" + (n ? " · " + n + "/6" : "");
  var grid = document.getElementById("cardGearGrid"); grid.innerHTML = "";
  GEAR_SLOTS.forEach(function(s){
    var idx = gear[s.id], it = (idx === undefined ? null : EQ.ITEMS[idx]);
    var b = document.createElement("button");
    if (lockedSys){
      b.className = "gear-slot locked";
      b.setAttribute("aria-label", s.singular + ": equipamentos bloqueados. " +
        "Alcance o marco 3 da trilha do tutorial para liberar.");
      b.innerHTML = '<span class="g-label">' + s.singular + '</span>' +
        '<span class="g-art">' + LOCK_SVG + '</span>' +
        '<span class="g-name">Bloqueado</span>';
      b.addEventListener("click", function(){ EQ.lockToast(); });
      grid.appendChild(b);
      return;
    }
    b.className = "gear-slot" + (it ? "" : " empty");
    if(it) b.style.setProperty("--rc", EQ.RARITIES[it.rar].color);
    b.setAttribute("aria-label", it
      ? s.singular + ": " + it.name + " equipado. Toque para trocar."
      : s.singular + ": espaço vazio. Toque para equipar.");
    b.innerHTML = '<span class="g-label">' + s.singular + '</span>' +
      (it ? '' : '<span class="g-plus" aria-hidden="true">+</span>') +
      '<span class="g-art">' + (it ? '<img src="' + it.img + '" alt="">' : SLOT_ICONS[s.id]) + '</span>' +
      '<span class="g-name">' + (it ? it.name : "Vazio") + '</span>';
    b.addEventListener("click", function(){ openPicker(s.id); });
    grid.appendChild(b);
  });
  if (lockedSys){
    document.getElementById("cardGearBonus").innerHTML =
      '<div class="gear-lock-note">Os <b>equipamentos</b> liberam na metade da ' +
      'trilha do tutorial, no <b>marco 3</b> — junto com a <b>Moldura da Academia</b> ' +
      'e o <b>conjunto de madeira da Academia</b> (6 comuns, um para cada espaço). ' +
      'Você coletou <b>' + st.marcosFeitos + ' de 5 marcos</b>.</div>';
    return;
  }
  var totals = {}, order = ["Vida","Ataque","Defesa","Velocidade","Vel. de ataque"];
  GEAR_SLOTS.forEach(function(s){
    var idx = gear[s.id]; if(idx === undefined) return;
    EQ.bonusRows(EQ.ITEMS[idx]).forEach(function(b){
      var k = b.label + "|" + b.suffix;
      totals[k] = (totals[k] || 0) + b.val;
    });
  });
  var chips = order.map(function(label){
    var k = Object.keys(totals).filter(function(x){ return x.split("|")[0] === label; })[0];
    return k ? '<span class="bchip">' + label + " +" + totals[k] + k.split("|")[1] + '</span>' : "";
  }).join("");
  document.getElementById("cardGearBonus").innerHTML = "<h4>Bônus dos equipamentos</h4>" +
    (chips ? '<div class="chips">' + chips + '</div>'
           : "<p>Nenhum bônus ainda — toque num espaço para equipar.</p>");
}
function slotSingular(id){
  return GEAR_SLOTS.filter(function(s){ return s.id === id; })[0].singular;
}
function renderPicker(){
  var c = currentCard; if(!c) return;
  syncEquippedRegistry();
  var gear = gearOf(c);
  document.getElementById("pickTitle").textContent = "Equipar em " + c.nome;
  document.getElementById("pickSub").innerHTML =
    "<b>" + slotSingular(pickSlot) + "</b> · toque num item para equipar nesta carta";
  var tabs = document.getElementById("pickSlots"); tabs.innerHTML = "";
  GEAR_SLOTS.forEach(function(s){
    var filled = gear[s.id] !== undefined;
    var b = document.createElement("button");
    b.className = "eq-chip" + (pickSlot === s.id ? " on" : "");
    b.innerHTML = (filled ? '<span class="eq-dot" style="background:#22c55e"></span>' : "") + s.singular;
    b.setAttribute("aria-pressed", pickSlot === s.id ? "true" : "false");
    b.addEventListener("click", function(){
      pickSlot = s.id; renderPicker();
      document.getElementById("pickSheet").scrollTop = 0;
    });
    tabs.appendChild(b);
  });
  var curIdx = gear[pickSlot], cur = (curIdx === undefined ? null : EQ.ITEMS[curIdx]);
  var curBox = document.getElementById("pickCurrent");
  if(cur){
    curBox.innerHTML = '<div class="pick-current" style="--rc:' + EQ.RARITIES[cur.rar].color + '">' +
      '<img src="' + cur.img + '" alt="">' +
      '<div class="grow"><b>' + cur.name + '</b><span>' +
        EQ.RARITIES[cur.rar].name + " · " + bonusText(cur) + '</span></div>' +
      '<button class="unequip-btn" id="pickUnequip" type="button">Desequipar</button></div>';
    document.getElementById("pickUnequip").addEventListener("click", function(){
      delete gear[pickSlot];
      syncEquippedRegistry();
      closePicker(); renderGear(c); refreshCardTiles();
      showToast(cur.name + " desequipado de " + c.nome);
    });
  } else curBox.innerHTML = "";
  var foneBox = document.getElementById("pickFone");
  var fone = EQ.ITEMS.filter(function(it){
    return it.alpha && (it.slot === pickSlot || it.base === pickSlot);
  })[0];
  if (fone){
    foneBox.innerHTML = '<div class="pick-fone">' +
      '<img src="' + fone.img + '" alt="">' +
      '<div class="grow"><b>' + fone.name + '</b><span>Ultra · dourado e prata · ' +
      'selo de testador da Alpha Fechada 0.1.0' +
      (EQ.effectiveUnlocked(fone) ? '' : ' · ainda bloqueado') + '</span></div>' +
      '<button class="fone3d-btn" id="pickFoneBtn" type="button">Ver em 3D 🎧</button></div>';
    document.getElementById("pickFoneBtn").addEventListener("click", function(){
      if (window.__openFone3D) window.__openFone3D();
    });
  } else foneBox.innerHTML = "";
  var grid = document.getElementById("pickGrid"); grid.innerHTML = "";
  EQ.ITEMS.map(function(it, idx){ return {it:it, idx:idx}; })
    .filter(function(x){ return x.it.slot === pickSlot || x.it.base === pickSlot; })
    .sort(function(a, b){ return (a.it.rar - b.it.rar) || ((a.it.base ? 1 : 0) - (b.it.base ? 1 : 0)); })
    .forEach(function(x){
      var it = x.it, r = EQ.RARITIES[it.rar], isEq = curIdx === x.idx;
      var livre = EQ.freeQty(it), podeEquipar = isEq || livre > 0;
      var card = document.createElement("button");
      card.className = "eq-card" + (isEq ? " is-equipped" : "") + (podeEquipar ? "" : " locked");
      card.style.setProperty("--rc", r.color);
      card.setAttribute("aria-label", podeEquipar
        ? (isEq ? "Equipado: " : "Equipar ") + it.name + ", " + r.name + ", mochila " + EQ.qty(it) + ", " + bonusText(it)
        : EQ.qty(it) > 0
          ? it.name + ": todas as " + EQ.qty(it) + " instância(s) já equipadas em " + EQ.equippedNames(it).join(", ") + ". Ganhe duplicata em baú, loja ou recompensa para equipar em outro personagem."
          : "Sem instância na mochila: " + it.name + ", " + r.name + ". " + EQ.unlockHintText(it));
      card.innerHTML = (isEq ? '<span class="equipped-tag">Equipado</span>' : "") +
        '<span class="art"><img src="' + it.img + '" alt="" loading="lazy">' +
          (podeEquipar ? "" : '<span class="lockov">' + LOCK_SVG + '</span>') + '</span>' +
        '<span class="nm">' + it.name + '</span>' +
        '<span class="rr">' + r.name + (it.alpha ? " · Testador Alpha 0.1.0" : it.base ? " · Especial" : "") +
          (EQ.qty(it) > 0 ? " · Mochila ×" + EQ.qty(it) + (livre ? " (" + livre + " livre)" : " (tudo equipado)")
            : EQ.poolUnlocked(it) ? " · No pool" : " · Bloqueado") + '</span>' +
        '<span class="pick-bonus">' + bonusText(it) + '</span>';
      card.addEventListener("click", function(){
        if(!podeEquipar){
          showToast(EQ.qty(it) > 0
            ? it.name + " já está equipado em " + EQ.equippedNames(it).join(", ") + " — ganhe uma duplicata em baú/loja/recompensa para usar em outro personagem"
            : "Sem instância na mochila — " + EQ.unlockHintText(it));
          return;
        }
        if(isEq){ closePicker(); return; }
        gear[pickSlot] = x.idx;
        syncEquippedRegistry();
        closePicker(); renderGear(c); refreshCardTiles();
        showToast(it.name + " equipado em " + c.nome);
      });
      grid.appendChild(card);
    });
}
function openPicker(slotId){
  if(!currentCard || currentCard.classe === "Poder" || currentCard.god) return;
  if(gearSystemLocked()){ EQ.lockToast(); return; }
  pickSlot = slotId || "arma";
  renderPicker();
  document.getElementById("pickScrim").classList.add("open");
  document.getElementById("pickSheet").scrollTop = 0;
}
function closePicker(){ document.getElementById("pickScrim").classList.remove("open"); }
document.getElementById("pickCloseBtn").addEventListener("click", closePicker);
document.getElementById("pickScrim").addEventListener("click", function(e){
  if(e.target === e.currentTarget) closePicker();
});
document.addEventListener("keydown", function(e){
  if(e.key === "Escape" && document.getElementById("pickScrim").classList.contains("open")) closePicker();
});

/* painel de melhoria no detalhe da carta */
function upStatRow(label, now, next){
  var pct = next ? Math.max(8, Math.round(now / next * 100)) : 100;
  return '<div class="up-stat"><span>' + label + '</span>' +
    '<span class="track" aria-hidden="true"><i style="width:' + pct + '%"></i></span>' +
    '<span class="vals">' + fmtUp(now) + (next
      ? ' <span class="arrow">→</span> <span class="next">' + fmtUp(next) + '</span>' +
        ' <span class="gain">(+' + fmtUp(next - now) + ')</span>'
      : '') + '</span></div>';
}
function renderUpgrade(c){
  var st = upgradeState(c), cost = st.cost;
  var section = document.getElementById("cardUpgradeSection");
  section.classList.toggle("ready", st.can);
  document.getElementById("upgradeLevelChip").textContent = !c.unlocked
    ? "Nv. 1 ao desbloquear · máx. " + st.maxLevel
    : st.max ? "Nv. " + st.maxLevel + " · MAX"
    : "Nv. " + c.nivel + " → " + (c.nivel + 1) + " · máx. " + st.maxLevel;
  document.getElementById("upgradeNote").innerHTML =
    "Carta <b>" + RAR[c.rar].nome + "</b>: vai até o <b>nível " + st.maxLevel +
    "</b>. Cada nível aumenta <b>Vida e Dano em +12%</b>.";
  var now = statsAt(c, c.nivel);
  var next = st.max ? null : statsAt(c, c.nivel + 1);
  document.getElementById("upgradeStats").innerHTML =
    (now.vida ? upStatRow("Vida", now.vida, next ? next.vida : 0) : "") +
    upStatRow(c.classe === "Poder" ? "Dano" : "Dano", now.dano, next ? next.dano : 0) +
    (now.vida ? "" : '<p class="upgrade-note">Poder não tem Vida: o nível aumenta o Dano do efeito.</p>');
  var copyBox = document.getElementById("upgradeCopyBox");
  var costBox = document.getElementById("upgradeCostBox");
  copyBox.className = "up-req" + (st.max || (cost && st.missingCopias === 0 && c.unlocked) ? " ok"
    : c.unlocked ? " missing" : "");
  costBox.className = "up-req" + (st.max || (cost && st.missingRyo === 0 && c.unlocked) ? " ok"
    : c.unlocked ? " missing" : "");
  document.getElementById("upgradeCopyValue").textContent = st.max
    ? "×" + c.copias + " guardadas"
    : "×" + c.copias + " / " + cost.copias;
  document.getElementById("upgradeCopyBar").style.width = st.max ? "100%"
    : Math.min(100, Math.round(c.copias / cost.copias * 100)) + "%";
  document.getElementById("upgradeCopySub").textContent = st.max
    ? "Nível máximo alcançado"
    : !c.unlocked ? "Desbloqueie a carta para juntar cópias"
    : st.missingCopias ? "Faltam " + st.missingCopias +
        (st.missingCopias === 1 ? " cópia" : " cópias") + " — baús, loja, campanha e trilha"
    : "Cópias suficientes ✓";
  document.getElementById("upgradeCostValue").textContent = st.max ? "—" : fmtUp(cost.ryo);
  document.getElementById("upgradeCostSub").textContent = st.max
    ? "Nada mais para gastar aqui"
    : "Você tem " + fmtUp(st.ryo) + " Ryōs" +
      (st.missingRyo ? " · faltam " + fmtUp(st.missingRyo) : " ✓");
  var btn = document.getElementById("upgradeBtn");
  btn.disabled = !st.can;
  btn.innerHTML = st.max ? "Nível máximo"
    : !c.unlocked ? "Desbloqueie para melhorar"
    : "▲ Melhorar para o Nv. " + (c.nivel + 1) +
      ' <img src="assets/ryo.webp?v=2026.12.16.13" alt="">' + fmtUp(cost.ryo);
  btn.setAttribute("aria-label", st.can
    ? "Melhorar " + c.nome + " para o nível " + (c.nivel + 1) + " gastando " +
      cost.copias + " cópias e " + fmtUp(cost.ryo) + " Ryōs de Ouro"
    : "Melhorar " + c.nome + " indisponível no momento");
  var reason = document.getElementById("upgradeReason");
  if(st.max) reason.textContent = c.nome + " já está no nível máximo da raridade " +
    RAR[c.rar].nome + " (" + st.maxLevel + ").";
  else if(!c.unlocked) reason.textContent =
    "Ao desbloquear, ela começa no nível 1. Depois, cópias repetidas melhoram a carta.";
  else if(st.can) reason.textContent =
    "Pronta! Vida e Dano sobem +12% ao chegar no nível " + (c.nivel + 1) + ".";
  else {
    var faltas = [];
    if(st.missingCopias) faltas.push(st.missingCopias +
      (st.missingCopias === 1 ? " cópia" : " cópias"));
    if(st.missingRyo) faltas.push(fmtUp(st.missingRyo) + " Ryōs de Ouro");
    reason.textContent = "Faltam " + faltas.join(" e ") + " para melhorar.";
  }
}
function playLevelUp(c){
  var fx = document.getElementById("levelUpFx");
  var parts = '<span class="levelup-pop">Nv. ' + c.nivel + '!</span>';
  for(var i = 0; i < 22; i++){
    var ang = (Math.PI * 2 * i) / 22, dist = 74 + (i % 5) * 17;
    parts += '<span class="levelup-particle" style="--x:' +
      Math.round(Math.cos(ang) * dist) + 'px;--y:' +
      Math.round(Math.sin(ang) * dist * 0.82) + 'px;animation-delay:' +
      (i % 6) * 28 + 'ms"></span>';
  }
  fx.innerHTML = parts;
  sheet.classList.remove("leveling"); void sheet.offsetWidth;
  sheet.classList.add("leveling");
  setTimeout(function(){
    sheet.classList.remove("leveling");
    fx.innerHTML = "";
  }, 1450);
}
function upgradeCard(c){
  if(!c) return;
  if(c.god){ showToast(c.nome + " é carta GOD — em breve no Animex Royal VAlpha Fechada"); return; }
  var st = upgradeState(c);
  if(!st.can){
    renderUpgrade(c);
    showToast(!c.unlocked ? c.nome + " ainda está bloqueada"
      : st.max ? c.nome + " já está no nível máximo"
      : "Ainda faltam " + [
          st.missingCopias ? st.missingCopias + " cópias" : "",
          st.missingRyo ? fmtUp(st.missingRyo) + " Ryōs" : ""
        ].filter(Boolean).join(" e ") + " para melhorar " + c.nome);
    return;
  }
  if(!window.__spendWallet || !window.__spendWallet(st.cost.ryo, 0)){
    renderUpgrade(c);
    showToast("Ryōs insuficientes para melhorar " + c.nome);
    return;
  }
  c.copias -= st.cost.copias;
  c.nivel += 1;
  refreshAllCards();
  openCard(c);
  playLevelUp(c);
  showToast("▲ " + c.nome + " subiu para o nível " + c.nivel + "!");
}
document.getElementById("upgradeBtn").addEventListener("click", function(){
  upgradeCard(currentCard);
});

/* detalhe da carta */
var scrim=document.getElementById("cardScrim"), sheet=document.getElementById("cardSheet");
function openCard(c){
  currentCard=c;
  var r=RAR[c.rar];
  sheet.style.setProperty("--rc",r.cor);
  sheet.classList.toggle("god",!!c.god);
  var gl=document.getElementById("cardSheetGodLock");
  gl.classList.toggle("on",!!c.god);
  if(c.god) gl.innerHTML=GOD_LOCK_SVG+"EM BREVE";
  var im=document.getElementById("cardSheetImg");
  im.src=c.img; im.alt="Carta "+c.nome;
  im.style.filter=c.god?"brightness(.92) saturate(1.05)"
    :c.unlocked?"":"grayscale(1) brightness(.6)";
  document.getElementById("cardSheetName").textContent=c.nome;
  var ar=arenaOf(c), future=arenaFuture(c);
  document.getElementById("cardSheetSub").innerHTML=c.god
    ? "<b>"+r.nome+"</b> · "+c.classe+" · "+((CARD_LORE[c.id]||{}).titulo||"")+
      '<span class="tag">Em breve</span>'
    : "<b>"+r.nome+"</b> · "+c.classe+
      " · "+ar.tag+" · "+ar.nome+" · nível máx. "+maxLevel(c)+
      (c.unlocked?'':'<span class="tag">Bloqueada</span>');
  var upCost=upgradeCost(c), nowStats=statsAt(c,c.nivel);
  var godDef = c.god ? (window.__GOD_BATTLE || {})[c.id] : null;
  document.getElementById("cardSheetStats").innerHTML=c.god
    ? "<div><small>Mana Sakura</small><b>"+c.custo+"</b></div>"+
      "<div><small>Vida</small><b>"+(godDef?fmtUp(godDef.vida):"—")+"</b></div>"+
      "<div><small>Dano</small><b>"+(godDef&&godDef.dano?fmtUp(godDef.dano):"—")+"</b></div>"+
      "<div><small>Tempo de ataque</small><b>"+(godDef&&godDef.as?String(godDef.as).replace(".",",")+"s":"—")+"</b></div>"+
      "<div><small>Velocidade</small><b>"+(godDef?(godDef.spd?window.__velLabel(godDef.spd):"Fixa"):"—")+"</b></div>"+
      "<div><small>Status</small><b>Em breve</b></div>"
    : "<div><small>Mana Sakura</small><b>"+c.custo+"</b></div>"+
    "<div><small>Nível</small><b>"+(c.unlocked?(c.nivel+" / "+maxLevel(c)+(c.nivel>=maxLevel(c)?" · MAX":"")):"— / "+maxLevel(c))+"</b></div>"+
    "<div><small>Cópias</small><b>"+(c.unlocked
      ?("×"+c.copias+(upCost?" / "+upCost.copias:"")):"—")+"</b></div>"+
    "<div><small>Vida</small><b>"+(nowStats.vida?fmtUp(nowStats.vida):"—")+"</b></div>"+
    "<div><small>Dano</small><b>"+fmtUp(nowStats.dano)+"</b></div>"+
    "<div><small>Melhoria</small><b>"+(!c.unlocked?"Bloqueada"
      :!upCost?"MAX":canUpgrade(c)?"Pronta ▲":fmtUp(upCost.ryo)+" Ryōs")+"</b></div>";
  var battle = c.god ? null
    : (window.__battleInfo ? window.__battleInfo(c.id, c.classe, c.nivel) : null);
  var loreEarly = CARD_LORE[c.id];
  document.getElementById("cardBattleSection").style.display =
    (battle || (c.god && loreEarly)) ? "" : "none";
  document.querySelector("#cardBattleSection h3").textContent =
    c.god ? "Em batalha · em breve" : "Em batalha";
  if (c.god && loreEarly) document.getElementById("cardBattleRows").innerHTML =
    (godDef ? [["Tipo",window.__GOD_LABELS.tipo[godDef.tipo]],
     ["Movimento",window.__GOD_LABELS.movimento[godDef.movimento]],
     ["Alvos",window.__GOD_LABELS.alvos[godDef.alvos]],
     ["Alcance",godDef.rangeTiles>2?String(godDef.rangeTiles).replace(".",",")+" tiles"
       :godDef.dano?"Corpo a corpo":"Não ataca"],
     ["Habilidade · "+godDef.habilidade[0],godDef.habilidade[1]],
     ["O que faz",godDef.faz]] : [])
    .concat([["Título",loreEarly.titulo],["Elemento",loreEarly.elem],
     ["Forma ancestral",loreEarly.forma],["Avatar",loreEarly.avatar],
     ["Status",godDef&&!godDef.definido
       ?"Bloqueada · em breve · papel provisório a definir"
       :"Bloqueada · em breve"]]).map(function(r){
      var wide=(String(r[0]).length>16||String(r[1]).length>44)?" wide":"";
      return '<div class="brow'+wide+'"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>';
    }).join("");
  else if (battle) document.getElementById("cardBattleRows").innerHTML =
    battle.rows.map(function(r){
      var wide=(String(r[0]).length>16||String(r[1]).length>44)?" wide":"";
      return '<div class="brow'+wide+'"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>';
    }).join("");
  var lore = CARD_LORE[c.id];
  document.getElementById("cardBioSection").style.display = lore ? "" : "none";
  if (lore) {
    var sideChip = document.getElementById("cardBioSide");
    sideChip.className = "side-chip " + lore.lado;
    sideChip.textContent = LORE_SIDE[lore.lado] || lore.lado;
    document.getElementById("cardBioIsland").textContent =
      c.god ? lore.ilha : "Ilha de origem: " + lore.ilha;
    document.getElementById("cardBioText").innerHTML = lore.bio;
  }
  document.getElementById("cardUpgradeSection").style.display = c.god ? "none" : "";
  renderUpgrade(c);
  document.getElementById("cardSheetNote").innerHTML =
    c.god
      ? "Carta <b>GOD</b> bloqueada — <b>em breve</b> no Animex Royal VAlpha Fechada. A estrutura de batalha dela já está definida no código (tipo, movimento, alvo e habilidade), com números provisórios: ela entra em campo quando o modelo 3D ficar pronto. Por enquanto não entra no <b>baralho</b>, não cai em <b>baús</b> nem aparece na <b>loja</b>."
      : (!c.unlocked && future)
      ? "Desbloqueia na <b>"+ar.tag+" · "+ar.nome+"</b> · <b>"+
        ar.min.toLocaleString("pt-BR")+" troféus</b>."
      : !c.unlocked
        ? "No pool — baús e loja."
        : (future
          ? ((window.__INITIAL_DECK||[]).indexOf(c.id) >= 0
              ? "Carta do <b>baralho inicial</b>. Novas cópias no pool vêm na <b>"+
                ar.tag+" · "+ar.nome+"</b>."
              : "Carta já na sua coleção por recompensa/save antigo. Novas cópias no pool vêm quando você alcançar a <b>"+
                ar.tag+" · "+ar.nome+"</b> ("+ar.min.toLocaleString("pt-BR")+" troféus).")
          : c.classe==="Poder"
            ? "Poder pronto para o baralho. Toque em <b>Baralho</b> para montar sua estratégia."
            : gearSystemLocked()
              ? "Os <b>equipamentos</b> estão <b>bloqueados</b>: eles liberam no <b>marco 3</b> da trilha do tutorial, com o conjunto de madeira da Academia."
              : "Toque num espaço ou em <b>Equipamentos</b> para equipar itens <b>nesta carta</b>.");
  renderGear(c);
  scrim.classList.add("open");
  sheet.scrollTop=0; /* detalhe sempre abre do topo e rola ate o fim */
}
function closeCard(){ closePicker(); scrim.classList.remove("open"); }
window.__closeCardSheet = closeCard;
document.getElementById("cardCloseBtn").addEventListener("click",closeCard);
scrim.addEventListener("click",function(e){ if(e.target===scrim) closeCard(); });
document.getElementById("cardGoEquip").addEventListener("click",function(){
  if(!currentCard) return;
  if(gearSystemLocked()){ EQ.lockToast(); return; }
  var gear=gearOf(currentCard);
  var first=GEAR_SLOTS.filter(function(s){ return gear[s.id]===undefined; })[0];
  openPicker(first ? first.id : "arma");
});
document.addEventListener("keydown",function(e){ if(e.key==="Escape"&&scrim.classList.contains("open")&&!document.getElementById("pickScrim").classList.contains("open")) closeCard(); });

function tile(c, opts){
  opts=opts||{};
  var r=RAR[c.rar], b=document.createElement("button"), future=arenaFuture(c);
  var cost=upgradeCost(c), ready=canUpgrade(c), maxed=c.unlocked&&!cost;
  var pct=!c.unlocked?0:maxed?100:Math.min(100,Math.round(c.copias/cost.copias*100));
  b.className="card-tile"+(!c.unlocked?" locked":"")+(c.god?" god":"")+(opts.sel?" sel":"")+(ready?" can-up":"");
  b.style.setProperty("--rc",r.cor);
  b.setAttribute("aria-label",c.god
    ? c.nome+", carta GOD, "+c.classe+", custo "+c.custo+
      ", bloqueada, em breve. Toque para conhecer a história."
    : c.nome+", "+r.nome+", "+c.classe+", custo "+c.custo+
      ", carta de "+arenaCardLabel(c)+", nível máximo "+maxLevel(c)+
      (c.unlocked?", desbloqueada, nível "+c.nivel+" de "+maxLevel(c)+", "+
          c.copias+" cópias"+(cost?" de "+cost.copias+" para melhorar":"")+
          (ready?", pronta para melhorar":maxed?", nível máximo":"")
        : future?", bloqueada, entra no pool em "+arenaCardLabel(c)
        :", bloqueada, já pode vir em baús e na loja"));
  b.innerHTML='<span class="frame"><img src="'+c.img+'" alt="" loading="lazy">'+
    (!c.unlocked?'<span class="lockov">'+(c.god?GOD_LOCK_SVG:LOCK_SVG)+'</span>':'')+
    (ready?'<span class="up-ready">▲ Melhorar</span>':'')+
    (c.god?'<span class="god-badge">EM BREVE</span>'
      :c.unlocked?'<span class="lvl">Nv. '+c.nivel+'/'+maxLevel(c)+(maxed?' MAX':'')+'</span>'
      :'<span class="arena-badge">'+arenaCardLabel(c)+'</span>')+
    (gearCount(c)?'<span class="eqbadge">Eq. '+gearCount(c)+'/6</span>':'')+'</span>'+
    '<span class="meta">'+c.nome+'<small>'+r.nome+' · '+c.custo+' de Mana Sakura</small>'+
    (c.unlocked
      ? '<span class="copy-progress" aria-hidden="true"><i style="width:'+pct+'%"></i></span>'+
        '<small class="copy-label">'+(maxed?"Nível máximo · ×"+c.copias+" guardadas"
          :"×"+c.copias+"/"+cost.copias+" cópias · "+arenaCardLabel(c))+'</small>'
      : '<small class="arena-tag">'+(c.god?((CARD_LORE[c.id]||{}).titulo||"Em breve")
          :future?"Entra no pool em "+arenaCardLabel(c)
          :arenaCardLabel(c)+" · no pool")+'</small>')+'</span>';
  b.addEventListener("click",function(){ (opts.onTap||openCard)(c); });
  return b;
}

/* aba Cartas: filtros */
var fStatus="todas", fRar="todas", fClasse="todas";
function chip(label,on,dot,fn){
  var b=document.createElement("button");
  b.className="eq-chip"+(on?" on":"");
  b.innerHTML=(dot?'<span class="eq-dot" style="background:'+dot+'"></span>':'')+label;
  b.setAttribute("aria-pressed",on?"true":"false");
  b.addEventListener("click",fn); return b;
}
function renderCardFilters(){
  var sc=document.getElementById("cardStatusChips"); sc.innerHTML="";
  [["todas","Todas"],["desbloqueadas","Desbloqueadas"],["bloqueadas","Bloqueadas"],
   ["melhoraveis","▲ Prontas p/ melhorar"]].forEach(function(o){
    sc.appendChild(chip(o[1],fStatus===o[0],null,function(){ fStatus=o[0]; renderCardFilters(); renderCards(); }));
  });
  var rc=document.getElementById("cardRarChips"); rc.innerHTML="";
  rc.appendChild(chip("Todas",fRar==="todas",null,function(){ fRar="todas"; renderCardFilters(); renderCards(); }));
  Object.keys(RAR).forEach(function(k){
    rc.appendChild(chip(RAR[k].nome,fRar===k,RAR[k].cor,function(){
      fRar=(fRar===k?"todas":k); renderCardFilters(); renderCards(); }));
  });
  var classes=[]; CARDS.forEach(function(c){ if(classes.indexOf(c.classe)<0) classes.push(c.classe); });
  var cc=document.getElementById("cardClassChips"); cc.innerHTML="";
  cc.appendChild(chip("Todas",fClasse==="todas",null,function(){ fClasse="todas"; renderCardFilters(); renderCards(); }));
  classes.forEach(function(cl){
    cc.appendChild(chip(cl,fClasse===cl,null,function(){
      fClasse=(fClasse===cl?"todas":cl); renderCardFilters(); renderCards(); }));
  });
  if(window.__colTools) window.__colTools.badge("cardFilterBadge",
    (fStatus!=="todas"?1:0)+(fRar!=="todas"?1:0)+(fClasse!=="todas"?1:0));
}
function renderCards(){
  var g=document.getElementById("cardGrid"); g.innerHTML=""; var n=0;
  CARDS.forEach(function(c){
    if(fStatus==="desbloqueadas"&&!c.unlocked) return;
    if(fStatus==="bloqueadas"&&c.unlocked) return;
    if(fStatus==="melhoraveis"&&!canUpgrade(c)) return;
    if(fRar!=="todas"&&c.rar!==fRar) return;
    if(fClasse!=="todas"&&c.classe!==fClasse) return;
    n++; g.appendChild(tile(c));
  });
  if(!n) g.innerHTML='<p class="eq-empty">'+(fStatus==="melhoraveis"
    ? "Nenhuma carta pronta para melhorar ainda — junte cópias em baús, loja, campanha e trilha, e guarde Ryōs."
    : "Nenhuma carta com esse filtro.")+'</p>';
}

/* aba Baralho: 8 espaços, troca por toque */
var deck = (window.__INITIAL_DECK||[]).slice(0,8);
var selDeck=-1, selAvail=null;
function renderDeck(){
  var dg=document.getElementById("deckGrid"); dg.innerHTML="";
  deck.forEach(function(id,i){
    dg.appendChild(tile(byId[id],{sel:i===selDeck,onTap:function(){
      if(selAvail){ swap(i,selAvail); }
      else if(selDeck>=0&&selDeck!==i){
        var t=deck[selDeck]; deck[selDeck]=deck[i]; deck[i]=t; selDeck=-1; renderDeck();
        showToast("Posições trocadas no baralho (exemplo)");
      }
      else { selDeck=(selDeck===i?-1:i); renderDeck(); }
    }}));
  });
  /* espaços vazios (só se o save antigo tinha menos de 8): próxima arena */
  var nextArenaNum=Math.max(1,playerArena())+1;
  var nextIds=((window.__ARENA_CARDS||{})[nextArenaNum]||[]);
  for(var slot=deck.length; slot<8; slot++){
    var nid=nextIds[slot-deck.length], empty=document.createElement("button");
    empty.className="card-tile locked";
    empty.style.setProperty("--rc","#5b3a99");
    empty.setAttribute("aria-label","Espaço vazio do baralho. Desbloqueie cartas subindo de arena para completar o baralho.");
    empty.innerHTML='<span class="frame">'+(nid
      ? '<img src="assets/carta/'+nid+'.webp" alt="" loading="lazy"><span class="lockov">'+LOCK_SVG+'</span>'
      : '<img src="assets/carta/ayumi.webp?v=2026.12.16.13" alt="" loading="lazy" style="opacity:0"><span class="lockov">'+LOCK_SVG+'</span>')+
      '<span class="arena-badge">'+(nextArenaNum<=10?'Arena '+nextArenaNum:'Vazio')+'</span></span>'+
      '<span class="meta">Espaço vazio<small>Suba de arena</small>'+
      '<small class="arena-tag">para completar o baralho</small></span>';
    empty.addEventListener("click",function(){
      showToast(nextArenaNum<=10
        ? "Baralho com "+deck.length+"/8 cartas — " +
          (playerArena()===0 ? "feche a trilha do tutorial, chegue à Arena 1 e depois suba para a Arena "+nextArenaNum
                             : "suba para a Arena "+nextArenaNum) +
          " e desbloqueie as cartas dela em baús e na loja"
        : "Baralho com "+deck.length+"/8 cartas — ganhe cartas em baús e na loja");
    });
    dg.appendChild(empty);
  }
  var avg=deck.length?deck.reduce(function(s,id){ return s+byId[id].custo; },0)/deck.length:0;
  document.getElementById("deckAvg").textContent=avg.toFixed(1).replace(".",",");
  document.getElementById("deckHint").textContent =
    selDeck>=0 ? byId[deck[selDeck]].nome+" selecionada — toque numa carta disponível para trocar."
    : selAvail ? byId[selAvail].nome+" selecionada — toque numa carta do baralho para trocar."
    : deck.length<8 ? "Baralho com "+deck.length+"/8 cartas — as cartas da próxima arena completam os espaços vazios."
    : "Toque numa carta do baralho e depois numa disponível para trocar.";
  var av=document.getElementById("deckAvail"); av.innerHTML="";
  var rest=CARDS.filter(function(c){ return c.unlocked&&deck.indexOf(c.id)<0; });
  if(!rest.length) av.innerHTML='<p class="eq-empty">Sem cartas fora do baralho.</p>';
  rest.forEach(function(c){
    av.appendChild(tile(c,{sel:selAvail===c.id,onTap:function(){
      if(selDeck>=0){ swap(selDeck,c.id); }
      else if(deck.length<8){
        deck.push(c.id); selAvail=null; renderDeck();
        showToast(c.nome+" entrou no baralho ("+deck.length+"/8)");
      }
      else { selAvail=(selAvail===c.id?null:c.id); renderDeck(); }
    }}));
  });
}
function swap(i,newId){
  var old=byId[deck[i]];
  deck[i]=newId; selDeck=-1; selAvail=null;
  renderDeck();
  showToast(byId[newId].nome+" entrou no lugar de "+old.nome+" (exemplo)");
}

/* aba Catálogo: as 46 cartas (40 das arenas + 6 GOD em breve) */
function renderCatalog(){
  var g=document.getElementById("catalogGrid"); g.innerHTML="";
  CARDS.forEach(function(c){ g.appendChild(tile(c)); });
}
function refreshCounts(){
  var total=CARDS.filter(function(c){ return c.unlocked; }).length;
  document.getElementById("unlockCount").textContent=total+" / 46";
  document.getElementById("unlockBar").style.width=Math.round(total/46*100)+"%";
  SUBS.cartas="Cartas na coleção "+total+"/46";
  var pa=playerArena(), ar=arenaOf({arena:pa}), nxt=(window.__ARENAS||[])[pa+1];
  var info=document.getElementById("colArenaInfo");
  var nextCardArena=null;
  for(var na=pa+1;na<=10;na++){ if((((window.__ARENA_CARDS||{})[na]||[]).length)){ nextCardArena=na; break; } }
  var nextCardData=nextCardArena===null?null:(window.__ARENAS||[])[nextCardArena];
  if(info) info.innerHTML=pa===0
    ? "<b>Arena Tutorial</b> · 8 cartas iniciais"
    : "<b>"+ar.tag+" · "+ar.nome+"</b>"+
      (nextCardData?" · próximas cartas na <b>"+nextCardData.tag+"</b>"
        :" · todas as 40 cartas liberadas");
  var sub=document.getElementById("colSub");
  var cartasOn=document.getElementById("pane-cartas").classList.contains("on");
  if(sub && cartasOn) sub.textContent=SUBS.cartas;
  updateUpgradeBadges();
}
function refreshAllCards(){ refreshCounts(); renderCards(); renderDeck(); renderCatalog(); if (window.__SAVE) window.__SAVE.markDirty(); }
/* soma cópias de uma carta (baú, loja, trilha): desbloqueia se for nova */
function grantCard(id, qty){
  var c=byId[id]; if(!c || c.god) return null; /* GOD: bloqueada, em breve */
  qty=qty||1;
  var novo=!c.unlocked;
  c.unlocked=true; c.copias+=qty;
  if(novo && deck.length<8 && deck.indexOf(c.id)<0) deck.push(c.id);
  refreshAllCards();
  return {carta:c, novo:novo, copias:c.copias};
}
window.__grantCard=grantCard;
window.__deck=function(){ return deck.slice(); };
window.__cardOwned=function(id){ return !!(byId[id] && byId[id].unlocked); };
window.__cardInfo=function(id){ return byId[id]||null; };
window.__openCard=function(id){ if(byId[id]) openCard(byId[id]); };
window.__refreshCards=refreshAllCards;
/* melhoria exposta para a batalha e os outros sistemas */
window.__cardMaxLevel=function(id){ return byId[id] ? maxLevel(byId[id]) : null; };
window.__cardStats=function(id, nivel){
  var c=byId[id]; if(!c) return null;
  return statsAt(c, nivel || c.nivel);
};
window.__upgradeInfo=function(id){
  var c=byId[id]; if(!c) return null;
  var st=upgradeState(c);
  return {nivel:c.nivel, maxLevel:st.maxLevel, copias:c.copias,
    custo:st.cost, podeMelhorar:st.can, faltamCopias:st.missingCopias,
    faltamRyo:st.missingRyo};
};
window.__upgradeReadyCount=upgradeReadyCount;
/* carteira mudou (baú, loja, trilha, melhoria): selo, selos verdes e
   painel aberto acompanham na hora */
window.__onWallet=function(){
  updateUpgradeBadges();
  refreshCardTiles();
  if(currentCard && scrim.classList.contains("open")) renderUpgrade(currentCard);
};
if(window.__onTrophies) window.__onTrophies(function(){
  if(document.getElementById("equip").classList.contains("open")) refreshAllCards();
});
/* save: cartas (cópias/níveis), baralho, equipamentos e equipados */
if (window.__SAVE) window.__SAVE.register("colecao", {
  get: function(){
    var c = {};
    CARDS.forEach(function(x){
      if (x.unlocked || x.copias > 0 || x.nivel > 1) c[x.id] = [x.unlocked ? 1 : 0, x.copias, x.nivel];
    });
    var g = {};
    Object.keys(equippedByCard).forEach(function(id){
      var s = equippedByCard[id], o = {}, n = 0;
      Object.keys(s).forEach(function(k){ if (s[k] !== undefined){ o[k] = s[k]; n++; } });
      if (n) g[id] = o;
    });
    var it = [], q = {};
    EQ.ITEMS.forEach(function(x, i){
      if (EQ.qty(x) > 0){ it.push(i); q[i] = EQ.qty(x); }
    });
    /* q = mochila (instâncias); i mantido p/ compatibilidade antiga */
    return { c:c, d:deck.slice(), g:g, i:it, q:q, eqInit:EQ.initialGranted ? 1 : 0 };
  },
  set: function(d){
    var U = window.__SAVE.util;
    if (U.isObj(d.c)) CARDS.forEach(function(x){
      var e = d.c[x.id];
      if (!Array.isArray(e)) return;
      x.unlocked = !x.god && e[0] === 1;
      x.copias = Math.round(U.num(e[1], x.copias, 0, 1e9));
      x.nivel = Math.round(U.num(e[2], 1, 1, maxLevel(x) || 1));
    });
    /* Migração segura da mochila:
       - save novo: q[idx]=quantidade de instâncias;
       - save antigo: i[] era só "desbloqueado" -> vira 1 instância;
       - item equipado em N personagens no save antigo ganha qty>=N,
         para ninguém perder equipamento nem ficar com instância fantasma. */
    EQ.ITEMS.forEach(function(x){ x.qty = 0; x.unlocked = false; });
    if (U.isObj(d.q)){
      Object.keys(d.q).forEach(function(k){
        var idx = Number(k);
        if (EQ.ITEMS[idx]) EQ.ITEMS[idx].qty = Math.round(U.num(d.q[k], 0, 0, 1e6));
      });
    } else if (Array.isArray(d.i)){
      d.i.forEach(function(i){
        if (typeof i === "number" && EQ.ITEMS[i]) EQ.ITEMS[i].qty = Math.max(1, EQ.ITEMS[i].qty);
      });
    }
    EQ.initialGranted = d.eqInit === 1 || (!U.isObj(d.q) && Array.isArray(d.i) && d.i.length > 0);
    if (U.isObj(d.g)){
      var ng = {}, need = {};
      Object.keys(d.g).forEach(function(id){
        if (!byId[id] || !U.isObj(d.g[id])) return;
        var o = {};
        GEAR_SLOTS.forEach(function(s){
          var idx = d.g[id][s.id], it = (typeof idx === "number") ? EQ.ITEMS[idx] : null;
          if (it && (it.slot === s.id || it.base === s.id)){
            o[s.id] = idx;
            need[idx] = (need[idx] || 0) + 1;
          }
        });
        ng[id] = o;
      });
      equippedByCard = ng;
      Object.keys(need).forEach(function(idx){
        if (EQ.ITEMS[idx]) EQ.ITEMS[idx].qty = Math.max(EQ.ITEMS[idx].qty, need[idx]);
      });
    }
    EQ.ITEMS.forEach(function(x){ x.unlocked = EQ.qty(x) > 0; });
    syncEquippedRegistry();
    if (Array.isArray(d.d)){
      var nd = [];
      d.d.forEach(function(id){
        if (byId[id] && byId[id].unlocked && nd.indexOf(id) < 0 && nd.length < 8) nd.push(id);
      });
      if (nd.length){ deck.length = 0; nd.forEach(function(id){ deck.push(id); }); }
      /* migração: completa até 8 com cartas iniciais já possuídas, sem tirar nada */
      (window.__INITIAL_DECK||[]).forEach(function(id){
        if (deck.length < 8 && deck.indexOf(id) < 0 && byId[id] && byId[id].unlocked) deck.push(id);
      });
    }
    (window.__INITIAL_DECK||[]).forEach(function(id){
      if (byId[id] && !byId[id].unlocked){ byId[id].unlocked = true; byId[id].copias = Math.max(1, byId[id].copias); }
    });
    selDeck = -1; selAvail = null;
    EQ.refresh();
    refreshAllCards();
  }
}, 30);

renderCardFilters(); refreshAllCards();
})();

/* ---------- abertura de baus ligada ao lobby ---------- */
(function(){
var CARD_RARITIES = {
    comum:    { nome:"Comum",    cor:"#c3ccdd" },
    rara:     { nome:"Rara",     cor:"#3b9bf6" },
    epica:    { nome:"Épica",    cor:"#a855f7" },
    lendaria: { nome:"Lendária", cor:"#f5c542" },
    mitica:   { nome:"Mítica",   cor:"#ff4678" }
  };
  var CARDS = [
    ["ayumi","Ayumi","comum"],["kenji","Kenji","comum"],["kaito","Kaito","comum"],["riku","Riku","comum"],["goro","Goro","comum"],
    ["sakura","Sakura","rara"],["daiki","Daiki","rara"],["hina","Hina","rara"],["haru","Haru","rara"],["renji","Renji","rara"],
    ["reo","Reo","rara"],["toma","Toma","rara"],["yuki","Yuki","rara"],["akira","Akira","rara"],["luna","Luna","rara"],
    ["fumio","Fumio","rara"],["daisuke","Daisuke","rara"],["teleporte","Teleporte","rara"],["vento-absoluto","Vento Absoluto","rara"],
    ["kira","Kira","epica"],["mei","Mei","epica"],["misa","Misa","epica"],["yuri","Yuri","epica"],["reika","Reika","epica"],
    ["reina","Reina","epica"],["mayumi","Mayumi","epica"],["nami","Nami","epica"],["fogo-sombrio","Fogo Sombrio","epica"],
    ["kael","Kael","lendaria"],["elina","Elina","lendaria"],["takeshi","Takeshi","lendaria"],["kai","Kai","lendaria"],
    ["raito","Raito","lendaria"],["gabriel","Gabriel","lendaria"],["raio-divino","Raio Divino","lendaria"],
    ["ryuu","Ryuu","mitica"],["rin","Rin","mitica"],["marin","Marin","mitica"],["momo","Momo","mitica"],["poder-celestial","Poder Celestial","mitica"]
  ].map(function(c){ return { id:c[0], nome:c[1], raridade:c[2] }; });

  /* Sistema de equipamentos nos baus: cada bau de raridade tem uma
     porcentagem de vir equipamento, e bau de raridade maior traz
     equipamento de raridade maior. O Bau Diario NAO traz equipamento:
     ele da cartas com raridade conforme os trofeus/arena do jogador.
     Essencia de Pet (ess): TODO bau tem porcentagem de vir essencia,
     com chance e quantidade subindo conforme a raridade do bau —
     Comum 45% (10-25) ate Especial 95% (100-180); o Diario fica no
     meio (65%, 25-60) e os Baus de Equipamentos seguem a raridade. */
  var CHESTS = [
    { id:"comum", nome:"Baú Comum", img:"assets/bau-comum.webp", cor:"#d98a3d", moedas:[60,120], gemas:[0,0], cartas:2,
      loot:"<b>60–120</b> Ryōs de Ouro · <b>2</b> cartas",
      pesos:{ comum:78, rara:20, epica:2 },
      ess:{ chance:45, qtd:[10,25] },
      equip:{ chance:15, raridades:{ 0:70, 1:30 } } },
    { id:"raro", nome:"Baú Raro", img:"assets/bau-raro.webp", cor:"#3b9bf6", moedas:[120,260], gemas:[0,3], cartas:3,
      loot:"<b>120–260</b> Ryōs de Ouro · <b>3</b> cartas<br>até <b>3</b> Cristais · 1 carta rara garantida",
      pesos:{ comum:45, rara:48, epica:6, lendaria:1 }, garantia:"rara",
      ess:{ chance:60, qtd:[20,45] },
      equip:{ chance:30, raridades:{ 1:55, 2:40, 3:5 } } },
    { id:"epico", nome:"Baú Épico", img:"assets/bau-epico.webp", cor:"#a855f7", moedas:[260,520], gemas:[2,8], cartas:4,
      loot:"<b>260–520</b> Ryōs de Ouro · <b>4</b> cartas<br><b>2–8</b> Cristais · 1 carta épica garantida",
      pesos:{ comum:25, rara:45, epica:26, lendaria:3, mitica:1 }, garantia:"epica",
      ess:{ chance:75, qtd:[40,80] },
      equip:{ chance:45, raridades:{ 2:35, 3:55, 4:10 } } },
    { id:"lendario", nome:"Baú Lendário", img:"assets/bau-lendario.webp", cor:"#f5c542", moedas:[600,1100], gemas:[8,20], cartas:5,
      loot:"<b>600–1.100</b> Ryōs de Ouro · <b>5</b> cartas<br><b>8–20</b> Cristais · 1 carta lendária garantida",
      pesos:{ rara:35, epica:42, lendaria:19, mitica:4 }, garantia:"lendaria",
      ess:{ chance:90, qtd:[70,130] },
      equip:{ chance:65, raridades:{ 3:30, 4:55, 5:15 } } },
    { id:"especial", nome:"Baú Especial", img:"assets/bau-especial.webp", cor:"#ff4678", moedas:[400,800], gemas:[15,35], cartas:4,
      loot:"<b>400–800</b> Ryōs de Ouro · <b>4</b> cartas<br><b>15–35</b> Cristais · só carta épica ou melhor",
      pesos:{ epica:62, lendaria:28, mitica:10 },
      ess:{ chance:95, qtd:[100,180] },
      equip:{ chance:80, raridades:{ 3:45, 4:40, 5:15 } } },
    { id:"diario", nome:"Baú Diário", img:"assets/bau-diario.webp", cor:"#ff7eb6", diario:true, cartas:3,
      ess:{ chance:65, qtd:[25,60] } },
    /* Bau Alpha: ESCONDIDO no codigo para uma aba futura -- por
       enquanto nada entrega esse bau (nem tutorial inicial, nem
       trilha, nem loja). FECHADO e com a mesma animacao de abertura
       dos outros baus quando a aba dele existir. Conteudo FIXO (sem
       probabilidade): carta da Ayumi, Ryos, Cristal, o banner dos 3
       personagens (Sakura, Kenji e Ayumi) e o Fone Alpha Ultra com
       selo de testador, direto pro inventario e fora do catalogo. */
    { id:"alpha", nome:"Baú Alpha", img:"assets/bau-alpha.webp", cor:"#ff7eb6", alpha:true,
      loot:"<b>500</b> Ryōs de Ouro · <b>50</b> Cristais · carta da <b>Ayumi</b><br>" +
           "banner <b>AnimeX Royal</b> (Sakura, Kenji e Ayumi) · <b>Fone Alpha Ultra</b>" },
    /* Baús de Equipamentos da loja: um por raridade, comprados com Cristal
       e desbloqueados pela arena/troféus, igual às cartas da loja. Cada um
       GARANTE qtd equipamentos da raridade do baú ou acima (subir de
       raridade é difícil: pesos abaixo) mais Ryōs de Ouro. Com a chance
       bem pequena de "tudo em itens", o ouro some e vem 1 equipamento
       extra (é assim que o Comum vai de 2 para 3). */
    { id:"equip-comum", nome:"Baú de Equip. Comum", img:"assets/bau-equip-comum.webp?v=2026.12.16.13", cor:"#a8b0c2",
      ess:{ chance:50, qtd:[15,30] },
      equipChest:{ rar:0, qtd:2, qtdLabel:"2–3", arena:1, trofeus:0, preco:25,
        ouro:[80,160], tudoItens:3, raridades:{ 0:88, 1:10, 2:1.8, 3:0.2 } } },
    { id:"equip-incomum", nome:"Baú de Equip. Incomum", img:"assets/bau-equip-incomum.webp?v=2026.12.16.13", cor:"#2fd66f",
      ess:{ chance:60, qtd:[25,45] },
      equipChest:{ rar:1, qtd:3, qtdLabel:"3", arena:2, trofeus:300, preco:60,
        ouro:[150,300], tudoItens:2.5, raridades:{ 1:90, 2:8.5, 3:1.3, 4:0.2 } } },
    { id:"equip-raro", nome:"Baú de Equip. Raro", img:"assets/bau-equip-raro.webp?v=2026.12.16.13", cor:"#38bdf8",
      ess:{ chance:70, qtd:[35,65] },
      equipChest:{ rar:2, qtd:4, qtdLabel:"4", arena:4, trofeus:1200, preco:120,
        ouro:[300,550], tudoItens:2, raridades:{ 2:91, 3:7.5, 4:1.3, 5:0.2 } } },
    { id:"equip-epico", nome:"Baú de Equip. Épico", img:"assets/bau-equip-epico.webp?v=2026.12.16.13", cor:"#b26bff",
      ess:{ chance:80, qtd:[50,90] },
      equipChest:{ rar:3, qtd:5, qtdLabel:"5", arena:6, trofeus:2600, preco:250,
        ouro:[550,950], tudoItens:1.5, raridades:{ 3:92, 4:6.8, 5:1.2 } } },
    { id:"equip-lendario", nome:"Baú de Equip. Lendário", img:"assets/bau-equip-lendario.webp?v=2026.12.16.13", cor:"#ffb02e",
      ess:{ chance:90, qtd:[75,130] },
      equipChest:{ rar:4, qtd:6, qtdLabel:"6", arena:8, trofeus:4500, preco:500,
        ouro:[950,1600], tudoItens:1, raridades:{ 4:94, 5:6 } } },
    { id:"equip-mitico", nome:"Baú de Equip. Mítico", img:"assets/bau-equip-mitico.webp?v=2026.12.16.13", cor:"#ef4444",
      ess:{ chance:95, qtd:[110,180] },
      equipChest:{ rar:5, qtd:7, qtdLabel:"7", arena:10, trofeus:7500, preco:1000,
        ouro:[1600,2600], tudoItens:0.5, raridades:{ 5:100 } } }
  ];
  /* a loja lê daqui os 6 baús de equipamentos (preço, arena, chances) */
  window.__EQUIP_CHESTS = CHESTS.filter(function(c){ return c.equipChest; });
  /* a loja lê daqui a chance/quantidade de Essência de cada baú */
  window.__ESS_CHESTS = {};
  CHESTS.forEach(function(c){ if (c.ess) window.__ESS_CHESTS[c.id] = c.ess; });
  /* Bau Diario: raridade das cartas conforme a arena do jogador
     (indice 1 = Arena 1 ... 10 = Arena 10). Trofeus baixos: cartas
     comuns/raras; subindo de arena, as raridades possiveis aumentam. */
  /* régua: Sakura/Hina/Teleporte na Arena 1; carta nova Rara Arena 2+,
     Épica 3+, Lendária 7+, Mítica 8+ (no tutorial só Comum no pool) */
  var DIARIO_PESOS = {
    0:{ comum:70, rara:30 },
    1:{ comum:70, rara:30 },
    2:{ comum:55, rara:45 },
    3:{ comum:35, rara:45, epica:20 },
    4:{ comum:20, rara:45, epica:35 },
    5:{ rara:45, epica:55 },
    6:{ rara:38, epica:62 },
    7:{ rara:25, epica:43, lendaria:32 },
    8:{ epica:45, lendaria:40, mitica:15 },
    9:{ epica:40, lendaria:42, mitica:18 },
    10:{ epica:35, lendaria:42, mitica:23 }
  };
  function diarioInfo(){
    var pl = window.__player ? window.__player() : { trofeus:20, arena:1, arenaTag:"ARENA 1", arenaNome:"Reino das Cerejeiras" };
    var arena = Math.max(0, Math.min(10, pl.arena));
    return { jogador:pl, arena:arena, pesos:DIARIO_PESOS[arena],
      moedas:[100 + arena*40, 200 + arena*70],
      gemas:[2 + arena, 5 + arena*2] };
  }
  var ORDER = ["comum","rara","epica","lendaria","mitica"];

var PAW_PILL = '<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="32" rx="10" ry="8" fill="#ff7eb6" stroke="#9f1239" stroke-width="2.5"/><circle cx="10" cy="22" r="5" fill="#ffb3d1" stroke="#9f1239" stroke-width="2"/><circle cx="18" cy="14" r="5.5" fill="#ffb3d1" stroke="#9f1239" stroke-width="2"/><circle cx="30" cy="14" r="5.5" fill="#ffb3d1" stroke="#9f1239" stroke-width="2"/><circle cx="38" cy="22" r="5" fill="#ffb3d1" stroke="#9f1239" stroke-width="2"/></svg>';
var crownSvg = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M12 72L8 32l24 18L50 20l18 30 24-18-4 40z" fill="#f5c542" stroke="#c98a12" stroke-width="4" stroke-linejoin="round"/><rect x="12" y="74" width="76" height="10" rx="4" fill="#f5c542" stroke="#c98a12" stroke-width="4"/><circle cx="50" cy="56" r="7" fill="#ff4678"/><circle cx="28" cy="62" r="5" fill="#39d5f0"/><circle cx="72" cy="62" r="5" fill="#a855f7"/></svg>';
function $(id){ return document.getElementById(id); }
function randInt(a,b){ return a + Math.floor(Math.random()*(b-a+1)); }
function fmt(n){ return n.toLocaleString("pt-BR"); }
function fmtPct(n){ return String(Math.round(n*10)/10).replace(".", ","); }

var wallet = { ryo:625, cristal:50 };
window.__addWallet = function(ryo, cristal){
  wallet.ryo += ryo; wallet.cristal += cristal; renderWallet(true);
};
window.__wallet = function(){ return { ryo:wallet.ryo, cristal:wallet.cristal }; };
window.__spendWallet = function(ryo, cristal){
  if (wallet.ryo < ryo || wallet.cristal < cristal) return false;
  wallet.ryo -= ryo; wallet.cristal -= cristal; renderWallet(true);
  return true;
};
function renderWallet(bump){
  if (window.__SAVE) window.__SAVE.markDirty();
  $("walletRyo").textContent = fmt(wallet.ryo);
  $("walletCristal").textContent = fmt(wallet.cristal);
  if (window.__onWallet) window.__onWallet();
  document.querySelectorAll(".wallet-ryo").forEach(function(el){ el.textContent = fmt(wallet.ryo); });
  document.querySelectorAll(".wallet-cristal").forEach(function(el){ el.textContent = fmt(wallet.cristal); });
  if (bump){
    ["walletRyoPill","walletCristalPill"].forEach(function(id){
      var el = $(id); el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    });
  }
}

var current = null, currentTitle = "", rewards = [], step = 0, phase = "idle", timers = [];
var currentSlot = -1, currentOnce = false;
/* oferta especial da loja: arte/cor do pacote e Ryōs fixos do pacote,
   abertos na mesma animação do baú de dentro (sem mexer no baú base) */
var currentImg = "", currentCor = "", currentExtraRyo = 0;
function later(fn, ms){ timers.push(setTimeout(fn, ms)); }
function clearTimers(){ timers.forEach(clearTimeout); timers = []; }

function drawRarity(pesos){
  var total = 0, r;
  for (r in pesos) total += pesos[r];
  var roll = Math.random()*total;
  for (r in pesos){ roll -= pesos[r]; if (roll <= 0) return r; }
  return "comum";
}
/* Cartas por arena: baú só dropa carta das arenas já alcançadas
   (arena atual e anteriores), igual ao Clash Royale. Carta de arena
   superior nunca cai antes de subir; a garantia do baú vale até a
   maior raridade que já existe nas arenas alcançadas. */
function playerArenaIdx(){
  var pl = window.__player ? window.__player() : { arena:0 };
  return Math.max(0, Math.min(10, pl.arena));
}
function equipPool(rar){
  if (window.__syncArenaGear) window.__syncArenaGear();
  /* só entra no sorteio item liberado no pool pela arena alcançada;
     especial de arena entra junto, passe/alpha nunca. Duplicata é
     permitida e vira outra instância na mochila. */
  for (var r = rar; r >= 0; r--){
    var pool = window.__EQ.ITEMS.filter(function(it){
      return it.rar === r && window.__EQ.poolUnlocked(it);
    });
    if (pool.length) return pool;
  }
  return [];
}
function cardReached(c){
  var a = (window.__CARD_ARENA || {})[c.id];
  return a === undefined || a <= playerArenaIdx();
}
function effectivePesos(pesos){
  var avail = {};
  CARDS.forEach(function(c){ if (cardReached(c)) avail[c.raridade] = true; });
  var out = {};
  ORDER.forEach(function(r){ if (pesos[r] && avail[r]) out[r] = pesos[r]; });
  if (!Object.keys(out).length) out.comum = 100;
  return out;
}
/* Baú de Equipamentos: qtd itens garantidos da raridade do baú ou acima
   (pesos difíceis de subir) + Ryōs de Ouro. Na chance rara de "tudo em
   itens" não vem ouro e entra 1 equipamento extra. Item repetido no
   mesmo baú só acontece quando a raridade sorteada já esgotou os itens
   distintos (ex.: 7–8 míticos, só existem 6 normais). */
/* sorteia a Essência de Pet do baú: primeiro a porcentagem de vir,
   depois a quantidade dentro da faixa daquele baú */
function rollEssencia(ch){
  if (!ch.ess) return null;
  if (Math.random()*100 >= ch.ess.chance) return null;
  return { tipo:"essencia", valor:randInt(ch.ess.qtd[0], ch.ess.qtd[1]),
    chance:ch.ess.chance, granted:false };
}
function rollEquipChestRewards(ch){
  var ec = ch.equipChest;
  var tudoItens = Math.random()*100 < ec.tudoItens;
  var total = ec.qtd + (tudoItens ? 1 : 0);
  var list = [];
  if (!tudoItens) list.push({ tipo:"ryo", valor:randInt(ec.ouro[0], ec.ouro[1]) });
  var ess = rollEssencia(ch);
  if (ess) list.push(ess);
  var seen = {};
  for (var i = 0; i < total; i++){
    var rar = Number(drawRarity(ec.raridades));
    var pool = equipPool(rar);
    var fresh = pool.filter(function(it){ return !seen[it.name]; });
    if (fresh.length) pool = fresh;
    var semInstancia = pool.filter(function(it){ return window.__EQ.qty(it) < 1; });
    if (semInstancia.length) pool = semInstancia;
    var item = pool[Math.floor(Math.random()*pool.length)];
    list.push({ tipo:"equipamento", item:item, granted:false,
      novo:window.__EQ.qty(item) < 1 && !seen[item.name],
      repetido:!!seen[item.name] || window.__EQ.qty(item) > 0 });
    seen[item.name] = true;
  }
  /* moedas e essência primeiro; equipamentos do mais comum ao mais raro */
  var head = list.filter(function(r){ return r.tipo !== "equipamento"; });
  var items = list.filter(function(r){ return r.tipo === "equipamento"; });
  items.sort(function(a,b){ return a.item.rar - b.item.rar; });
  return head.concat(items);
}
function rollAlphaRewards(){
  var ayumi = CARDS.filter(function(c){ return c.id === "ayumi"; })[0];
  var info = window.__cardInfo ? window.__cardInfo("ayumi") : null;
  var fone = window.__EQ ? window.__EQ.ITEMS.filter(function(it){ return it.alpha; })[0] : null;
  var list = [
    { tipo:"ryo", valor:500 },
    { tipo:"cristal", valor:50 }
  ];
  if (ayumi) list.push({ tipo:"carta", carta:ayumi,
    novo: !info || !info.copias, copiasDepois:(info ? info.copias : 0) + 1, granted:false });
  list.push({ tipo:"banner", bannerId:"banner-animex-royal",
    nome:"AnimeX Royal", img:"assets/banners/banner-animex-royal.webp", granted:false });
  if (fone) list.push({ tipo:"equipamento", item:fone, novo:window.__EQ.qty(fone) < 1, alpha:true, granted:false });
  return list;
}
function rollRewards(ch){
  if (ch.alpha) return rollAlphaRewards();
  if (ch.equipChest) return rollEquipChestRewards(ch);
  var used = {};
  function pick(raridade){
    var pool = CARDS.filter(function(c){ return c.raridade === raridade && cardReached(c) && !used[c.id]; });
    if (!pool.length) pool = CARDS.filter(function(c){ return c.raridade === raridade && cardReached(c); });
    if (!pool.length) pool = CARDS.filter(function(c){ return cardReached(c); });
    var card = pool[Math.floor(Math.random()*pool.length)];
    used[card.id] = true;
    return card;
  }
  var diario = ch.diario ? diarioInfo() : null;
  var pesos = effectivePesos(diario ? diario.pesos : ch.pesos);
  var moedas = diario ? diario.moedas : ch.moedas;
  var gemas = diario ? diario.gemas : ch.gemas;
  var i, raridades = [];
  for (i = 0; i < ch.cartas; i++) raridades.push(drawRarity(pesos));
  if (ch.garantia){
    var availRar = ORDER.filter(function(r){ return pesos[r]; });
    var cap = availRar[availRar.length - 1];
    var garantia = ORDER.indexOf(ch.garantia) <= ORDER.indexOf(cap) ? ch.garantia : cap;
    var min = ORDER.indexOf(garantia);
    var best = Math.max.apply(null, raridades.map(function(r){ return ORDER.indexOf(r); }));
    if (best < min) raridades[raridades.length-1] = garantia;
  }
  raridades.sort(function(a,b){ return ORDER.indexOf(a) - ORDER.indexOf(b); });
  var cards = raridades.map(pick);
  var list = [{ tipo:"ryo", valor:randInt(moedas[0], moedas[1]) }];
  var cristal = randInt(gemas[0], gemas[1]);
  if (cristal > 0) list.push({ tipo:"cristal", valor:cristal });
  var ess = rollEssencia(ch);
  if (ess) list.push(ess);
  var projected = {};
  cards.forEach(function(c){
    var info = window.__cardInfo ? window.__cardInfo(c.id) : null;
    var base = info ? info.copias : 0;
    var seen = projected[c.id] || 0;
    projected[c.id] = seen + 1;
    list.push({ tipo:"carta", carta:c, novo: base === 0 && seen === 0,
      copiasDepois: base + seen + 1, granted:false });
  });
  var eq = rollEquipment(ch);
  if (eq) list.push(eq);
  return list;
}

/* sorteia o equipamento do bau: primeiro a porcentagem de vir,
   depois a raridade (bau maior = equipamento mais raro), preferindo
   um item ainda bloqueado daquela raridade para desbloquear. */
function rollEquipment(ch){
  if (!ch.equip || !window.__EQ) return null;
  /* equipamentos so entram nos baus depois do marco 3 do tutorial */
  if (window.__EQ.systemUnlocked && !window.__EQ.systemUnlocked()) return null;
  if (Math.random()*100 >= ch.equip.chance) return null;
  var rar = Number(drawRarity(ch.equip.raridades));
  var pool = equipPool(rar);
  if (!pool.length) return null;
  var semInstancia = pool.filter(function(it){ return window.__EQ.qty(it) < 1; });
  if (semInstancia.length) pool = semInstancia;
  var item = pool[Math.floor(Math.random()*pool.length)];
  return { tipo:"equipamento", item:item, granted:false,
    novo:window.__EQ.qty(item) < 1, repetido:window.__EQ.qty(item) > 0 };
}
function equipChipsHtml(raridades){
  return Object.keys(raridades).map(function(r){
    var rar = window.__EQ.RARITIES[Number(r)];
    return '<span class="cchip" style="--rc:' + rar.color + '">' +
      '<span class="eq-dot" style="background:' + rar.color + '"></span>' +
      rar.name + ' <b>' + fmtPct(raridades[r]) + '%</b></span>';
  }).join("");
}
function cardChipsHtml(pesos){
  var eff = effectivePesos(pesos), total = 0;
  ORDER.forEach(function(r){ total += eff[r] || 0; });
  return ORDER.filter(function(r){ return eff[r]; }).map(function(r){
    var rar = CARD_RARITIES[r];
    return '<span class="cchip" style="--rc:' + rar.cor + '">' +
      '<span class="eq-dot" style="background:' + rar.cor + '"></span>' +
      rar.nome + ' <b>' + Math.round(eff[r] / total * 100) + '%</b></span>';
  }).join("");
}
function arenaPoolNote(){
  var pl = window.__player ? window.__player() : { arena:1, arenaTag:"ARENA 1", arenaNome:"Reino das Cerejeiras" };
  if (pl.arena === 0)
    return 'No tutorial os baús trazem as <b>Comuns</b>. ' +
      'A <b>Arena 1 · Reino das Cerejeiras</b> libera <b>Sakura, Hina e Teleporte</b> no pool.';
  return 'As cartas vêm só das arenas alcançadas (até a <b>' + pl.arenaTag + ' · ' +
    pl.arenaNome + '</b>). Subindo de arena, as cartas dela entram no pool dos baús (sem entregar cópia direto).';
}
function arenaChip(){
  var pl = window.__player ? window.__player() : { arena:1, arenaTag:"ARENA 1" };
  return pl.arena === 0 ? "TUTORIAL" : pl.arenaTag.replace("ARENA ","A");
}
/* bloco da Essência no detalhe: porcentagem, barra e quantidade */
function essHtml(ch){
  if (!ch.ess) return "";
  return '<div class="chance-head"><span class="lbl">Chance de vir Essência de Pet</span>' +
      '<span class="pct">' + ch.ess.chance + '%</span></div>' +
    '<div class="chance-bar ess-bar"><i style="width:' + ch.ess.chance + '%"></i></div>' +
    '<div class="chance-sub">Se cair, vem <b>' + fmt(ch.ess.qtd[0]) + '–' + fmt(ch.ess.qtd[1]) +
      ' Essências</b> — a comida que alimenta e upa seu pet na aba Pets. ' +
      'Baú de raridade maior: chance e quantidade maiores.</div>';
}
/* detalhe do bau na tela de abertura, antes de tocar para abrir */
function chancesHtml(ch){
  if (ch.alpha){
    return '<div class="loot">' + ch.loot + '</div>' +
      '<div class="chance-head"><span class="lbl">Conteúdo garantido</span>' +
        '<span class="pct">100%</span></div>' +
      '<div class="chance-sub">Sem probabilidade: é o baú de quem testou a ' +
        '<b>Alpha Fechada 0.1.0</b>. O <b>banner dos 3 personagens</b> só libera ' +
        'abrindo este baú, e o <b>Fone Alpha Ultra</b> (preto e vermelho, dourado ' +
        'e prata) vai <b>direto pro seu inventário</b> com selo de testador — ' +
        'ele não aparece no catálogo de equipamentos.</div>';
  }
  if (ch.equipChest){
    var ec = ch.equipChest;
    var rarNome = window.__EQ.RARITIES[ec.rar].name;
    var subir = 100 - (ec.raridades[ec.rar] || 0);
    return '<div class="loot"><b>' + ec.qtdLabel + '</b> equipamentos garantidos (' +
        rarNome + ' ou acima) · <b>' + fmt(ec.ouro[0]) + '–' + fmt(ec.ouro[1]) +
        '</b> Ryōs de Ouro</div>' +
      '<div class="chance-head"><span class="lbl">Raridade de cada equipamento</span>' +
        '<span class="pct">' + ec.qtdLabel + ' itens</span></div>' +
      '<div class="chance-chips">' + equipChipsHtml(ec.raridades) + '</div>' +
      '<div class="chance-sub">' + (ec.rar >= 5
        ? 'Todo equipamento deste baú já vem <b>Mítico</b>, a raridade máxima.'
        : 'Subir de raridade é difícil: só <b>' + fmtPct(subir) +
          '%</b> de chance por equipamento de vir acima de ' + rarNome + '.') + '</div>' +
      '<div class="chance-head"><span class="lbl">Chance de vir tudo em itens</span>' +
        '<span class="pct">' + fmtPct(ec.tudoItens) + '%</span></div>' +
      '<div class="chance-bar"><i style="width:' + Math.max(2, ec.tudoItens) + '%"></i></div>' +
      '<div class="chance-sub">Se cair, <b>não vem ouro</b> e entra <b>1 equipamento extra</b> (' +
        (ec.qtd + 1) + ' no total). É bem difícil de acontecer.</div>' +
      essHtml(ch);
  }
  if (ch.diario){
    var d = diarioInfo();
    return '<div class="loot"><b>' + d.moedas[0] + '–' + d.moedas[1] + '</b> Ryōs de Ouro · <b>' +
        d.gemas[0] + '–' + d.gemas[1] + '</b> Cristais · <b>3</b> cartas</div>' +
      '<div class="chance-head"><span class="lbl">Cartas conforme a sua arena</span>' +
        '<span class="pct">' + arenaChip() + '</span></div>' +
      '<div class="chance-sub">Você está na <b>' + d.jogador.arenaTag + ' · ' + d.jogador.arenaNome +
        '</b> (' + fmt(d.jogador.trofeus) + ' troféus). As raridades possíveis das cartas são:</div>' +
      '<div class="chance-chips">' + cardChipsHtml(d.pesos) + '</div>' +
      '<div class="chance-sub">' + arenaPoolNote() + '</div>' +
      '<div class="chance-sub">⏰ O Baú Diário abre <b>1 vez a cada 24 horas</b> — ' +
        'depois de abrir, o botão rosa do lobby mostra a contagem para o próximo.</div>' +
      '<div class="chance-sub">' + (window.__EQ && window.__EQ.systemUnlocked && !window.__EQ.systemUnlocked()
      ? 'Equipamentos estão <b>bloqueados</b> até o <b>marco 3</b> da trilha do tutorial — por enquanto este baú não traz equipamento.'
      : 'Equipamentos vêm só nos baús de raridade — o Baú Diário não traz equipamento.') + '</div>' +
      essHtml(ch);
  }
  return '<div class="loot">' + ch.loot + '</div>' +
    '<div class="chance-head"><span class="lbl">Raridade das cartas</span>' +
      '<span class="pct">' + arenaChip() + '</span></div>' +
    '<div class="chance-chips">' + cardChipsHtml(ch.pesos) + '</div>' +
    '<div class="chance-sub">' + arenaPoolNote() + '</div>' +
    ((ch.garantia && !effectivePesos(ch.pesos)[ch.garantia]) || (ch.id === "especial" && !effectivePesos(ch.pesos).epica)
      ? '<div class="chance-sub">Nesta arena, a garantia deste baú vale até a maior raridade já desbloqueada.</div>' : '') +
    '<div class="chance-head"><span class="lbl">Chance de vir equipamento</span>' +
      '<span class="pct">' + ch.equip.chance + '%</span></div>' +
    '<div class="chance-bar"><i style="width:' + ch.equip.chance + '%"></i></div>' +
    '<div class="chance-sub">Se vier equipamento, a raridade dele é:</div>' +
    '<div class="chance-chips">' + equipChipsHtml(ch.equip.raridades) + '</div>' +
    essHtml(ch);
}
/* tabela de chances na aba Equipamentos (so os baus de raridade) */
function renderEqChestChances(){
  var box = $("eqChestChances");
  if (!box || !window.__EQ) return;
  box.innerHTML = CHESTS.filter(function(c){ return c.equip; }).map(function(c){
    return '<div class="bchance-row">' +
      '<img src="' + c.img + '" alt="">' +
      '<div class="grow"><div class="nm">' + c.nome + '</div>' +
        '<div class="chance-chips">' + equipChipsHtml(c.equip.raridades) +
          (c.ess ? '<span class="cchip" style="--rc:#ff7eb6">' +
            '<span class="eq-dot" style="background:#ff7eb6"></span>Essência de Pet <b>' +
            c.ess.chance + '%</b> · ' + fmt(c.ess.qtd[0]) + '–' + fmt(c.ess.qtd[1]) + '</span>' : '') +
          '</div></div>' +
      '<div class="pct">' + c.equip.chance + '%<small>de equipamento</small></div></div>';
  }).join("");
}
renderEqChestChances();

function startOpening(ch, title, opts){
  clearTimers();
  current = ch; currentTitle = title || ch.nome;
  currentSlot = opts && typeof opts.slot === "number" ? opts.slot : -1;
  currentOnce = !!(opts && (opts.once || currentSlot >= 0)) || !!ch.diario;
  currentImg = opts && opts.img ? opts.img : ch.img;
  currentCor = opts && opts.cor ? opts.cor : ch.cor;
  /* extraRyo já caiu na carteira na compra (regra antiga do pacote);
     aqui ele só entra no ouro exibido na abertura, sem creditar 2x */
  currentExtraRyo = opts && opts.extraRyo > 0 ? Math.round(opts.extraRyo) : 0;
  $("chestAgain").style.display = currentOnce ? "none" : "";
  rewards = rollRewards(ch);
  if (currentExtraRyo > 0){
    /* Ryōs fixos do pacote entram junto do ouro do baú, num pop só */
    var ryoReward = rewards.filter(function(r){ return r.tipo === "ryo"; })[0];
    if (ryoReward){
      ryoReward.valor += currentExtraRyo;
      ryoReward.pacoteExtra = currentExtraRyo;
    } else {
      rewards.unshift({ tipo:"ryo", valor:currentExtraRyo, pacoteExtra:currentExtraRyo });
    }
  }
  step = 0; phase = "waiting";
  var stage = $("chestStage");
  stage.style.setProperty("--c", currentCor);
  stage.className = "chest-stage on";
  $("chestTitle").textContent = currentTitle;
  var hint = $("chestHint");
  hint.textContent = "Toque no baú para abrir!";
  hint.className = "chest-hint pulse";
  $("chestZone").style.display = "grid";
  $("bigChestImg").src = currentImg;
  $("bigChestImg").alt = currentTitle;
  $("bigChest").setAttribute("aria-label", "Abrir o " + currentTitle);
  /* sem painel de explicacao/chances na abertura: so o bau para tocar */
  var chances = $("chestChances");
  chances.innerHTML = "";
  chances.style.display = "none";
  $("rewardZone").className = "reward-zone";
  $("chestSummary").className = "chest-summary";
  document.body.style.overflow = "hidden";
  rewards.forEach(function(r){
    var im = new Image();
    if (r.tipo === "carta") im.src = "assets/carta/" + r.carta.id + ".webp";
    else if (r.tipo === "equipamento") im.src = r.item.img;
    else if (r.tipo === "banner") im.src = r.img;
  });
  $("bigChest").focus({ preventScroll:true });
}

function burstParticles(cor){
  var zone = $("chestFx");
  for (var i = 0; i < 28; i++){
    var p = document.createElement("span");
    p.className = "chest-particle" + (i % 3 === 0 ? " star" : "");
    p.style.background = i % 4 === 0 ? "#ffffff" : cor;
    var ang = Math.random()*Math.PI*2, dist = 130 + Math.random()*190;
    var dx = Math.cos(ang)*dist, dy = Math.sin(ang)*dist - 40;
    zone.appendChild(p);
    p.animate([
      { transform:"translate(-50%,-50%) rotate(0deg) scale(1)", opacity:1 },
      { transform:"translate(calc(-50% + " + dx + "px), calc(-50% + " + dy + "px)) rotate(" + (Math.random()*540-270) + "deg) scale(.2)", opacity:0 }
    ], { duration: 750 + Math.random()*650, easing:"cubic-bezier(.15,.8,.35,1)" }).onfinish = (function(el){ return function(){ el.remove(); }; })(p);
  }
}

$("bigChest").addEventListener("click", function(){
  if (phase !== "waiting") return;
  if (current && current.diario) markDailyOpened();
  phase = "shaking";
  var stage = $("chestStage"), hint = $("chestHint");
  hint.textContent = "Abrindo...";
  hint.className = "chest-hint";
  stage.classList.add("shaking");
  later(function(){
    stage.classList.remove("shaking");
    stage.classList.add("burst");
    /* bau de espaco do lobby e consumido ao abrir: o espaco fica livre */
    if (currentSlot >= 0 && lobbySlots[currentSlot] === current.id){
      lobbySlots[currentSlot] = null;
      renderLobbySlots();
      if (window.__refreshShopPacks) window.__refreshShopPacks();
    }
    currentSlot = -1;
    var flash = $("chestFlash");
    flash.classList.remove("go"); void flash.offsetWidth; flash.classList.add("go");
    burstParticles(currentCor);
    later(function(){
      $("chestZone").style.display = "none";
      $("chestChances").style.display = "none";
      stage.classList.remove("burst");
      phase = "rewards";
      hint.textContent = "Você ganhou:";
      $("rewardDots").innerHTML = rewards.map(function(){ return "<i></i>"; }).join("");
      $("rewardZone").className = "reward-zone on";
      showReward();
    }, 620);
  }, 950);
});

function countUp(el, target){
  var start = null;
  function tick(ts){
    if (!start) start = ts;
    var p = Math.min(1, (ts - start)/650);
    el.textContent = "+" + fmt(Math.round(target * (1 - Math.pow(1-p, 3))));
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function showReward(){
  var dots = $("rewardDots").children;
  for (var i = 0; i < dots.length; i++) dots[i].className = i <= step ? "done" : "";
  var r = rewards[step], slot = $("rewardSlot");
  $("rewardNext").textContent = step === rewards.length-1 ? "Ver resumo" : "Continuar";
  if (r.tipo === "essencia"){
    slot.innerHTML =
      '<div class="reward-pop">' +
        '<div class="essence-icon" role="img" aria-label="Essência de Pet">' + PAW_PILL + '</div>' +
        '<div class="reward-amount"><span class="num">+0</span><small>Essência de Pet</small></div>' +
        '<div class="reward-sub">Caiu no sorteio de <b>' + r.chance + '%</b> deste baú!<br>' +
          'Alimente e upe seu companheiro na aba <b>Pets</b>.</div>' +
      "</div>";
    countUp(slot.querySelector(".num"), r.valor);
    burstParticles("#ff7eb6");
  } else if (r.tipo === "ryo" || r.tipo === "cristal"){
    var isRyo = r.tipo === "ryo";
    slot.innerHTML =
      '<div class="reward-pop">' +
        '<img class="currency-icon" src="assets/' + (isRyo ? "ryo" : "cristal") + '.webp" alt="' + (isRyo ? "Ryō de Ouro" : "Cristal") + '">' +
        '<div class="reward-amount"><span class="num">+0</span><small>' + (isRyo ? "Ryōs de Ouro" : "Cristais") + "</small></div>" +
        (r.pacoteExtra ? '<div class="reward-sub">Inclui <b>+' + fmt(r.pacoteExtra) +
          " Ryōs</b> fixos do pacote</div>" : "") +
      "</div>";
    countUp(slot.querySelector(".num"), r.valor);
    burstParticles(isRyo ? "#ffc93c" : "#ff7eb6");
  } else if (r.tipo === "banner"){
    if (!r.granted){
      r.granted = true;
      window.__alphaUnlocks = window.__alphaUnlocks || { banner:false, fone:false };
      window.__alphaUnlocks.banner = true;
    }
    slot.innerHTML =
      '<div class="reward-pop">' +
        '<img src="' + r.img + '" alt="Banner ' + r.nome + ': Sakura, Kenji e Ayumi com o logo do jogo" ' +
          'style="width:min(86vw,340px);aspect-ratio:2/1;object-fit:cover;border-radius:16px;' +
          'border:2.5px solid #ff7eb6;box-shadow:0 12px 28px rgba(0,0,0,.55),0 0 24px rgba(255,126,182,.5)">' +
        '<div class="rarity-tag" style="--rc:#ff7eb6">Banner</div>' +
        '<div class="reward-card-name">' + r.nome + '</div>' +
        '<div class="novo-tag">BANNER DOS 3 PERSONAGENS LIBERADO!</div>' +
        '<div class="reward-sub">Sakura, Kenji e Ayumi com o logo do jogo.<br>' +
          'Ele fica na aba <b>Banner</b> do perfil, atrás do seu avatar no lobby.</div>' +
      "</div>";
    later(function(){ burstParticles("#ff7eb6"); }, 350);
  } else if (r.tipo === "equipamento"){
    var it = r.item, erar = window.__EQ.RARITIES[it.rar];
    var slotName = window.__EQ.SLOTS.filter(function(x){ return x.id === (it.base || it.slot); })[0].singular;
    var bonus = window.__EQ.bonusRows(it).map(function(b){
      return "<b>+" + b.val + b.suffix + "</b> " + b.label;
    }).join(" · ");
    if (!r.granted){ r.granted = true; window.__EQ.grant(it, 1); }
    if (it.alpha){
      window.__alphaUnlocks = window.__alphaUnlocks || { banner:false, fone:false };
      window.__alphaUnlocks.fone = true;
    }
    slot.innerHTML =
      '<div class="reward-pop">' +
        '<img class="equip-reward-img" style="--rc:' + erar.color + '" src="' + it.img + '" alt="Equipamento ' + it.name + '">' +
        '<div class="rarity-tag' + (it.alpha ? " ultra" : "") + '" style="--rc:' + erar.color + '">' + erar.name + "</div>" +
        (it.alpha ? '<div class="alpha-seal">🌸 Testador Alpha Fechada 0.1.0</div>' : "") +
        '<div class="reward-card-name">' + it.name + "</div>" +
        '<div class="reward-sub">' + slotName + " · " + bonus + "</div>" +
        (it.alpha
          ? '<div class="novo-tag">FOI DIRETO PRO SEU INVENTÁRIO!</div>' +
            '<div class="reward-sub">Preto e vermelho, dourado e prata. Ele <b>não aparece no catálogo</b>: ' +
            'equipe na carta do personagem, no espaço de <b>Elmo</b>' +
            (window.__EQ.systemUnlocked && !window.__EQ.systemUnlocked()
              ? ' (os equipamentos liberam no <b>marco 3</b> do tutorial — ele já fica guardado pra você).'
              : '.') + '</div>'
          : r.novo
          ? '<div class="novo-tag">NOVO NA MOCHILA!</div>' +
            '<div class="reward-sub">Instância ×' + window.__EQ.qty(it) + ' na mochila — equipe na carta do personagem.</div>'
          : '<div class="novo-tag">DUPLICATA NA MOCHILA ×' + window.__EQ.qty(it) + '!</div>' +
            '<div class="reward-sub">Outra instância: agora dá para equipar em outro personagem também.</div>') +
      "</div>";
    later(function(){ burstParticles(erar.color); }, 350);
  } else {
    var c = r.carta, rar = CARD_RARITIES[c.raridade];
    if (!r.granted && window.__grantCard){ window.__grantCard(c.id, 1); r.granted = true; }
    slot.innerHTML =
      '<div class="reward-pop">' +
        '<div class="card-flip card-glow" style="--rc:' + rar.cor + '">' +
          '<div class="card-flip-inner">' +
            '<div class="card-face back"><div class="back-in">' + crownSvg + '<span>Anime<span class="x">X</span></span></div></div>' +
            '<div class="card-face front"><img src="assets/carta/' + c.id + '.webp" alt="Carta ' + c.nome + '"></div>' +
          "</div>" +
        "</div>" +
        '<div class="rarity-tag" style="--rc:' + rar.cor + '">' + rar.nome + "</div>" +
        '<div class="reward-card-name">' + c.nome + "</div>" +
        (r.novo
          ? '<div class="novo-tag">NOVA CARTA DESBLOQUEADA!</div>'
          : '<div class="reward-sub">Cópias na coleção: <b>×' + r.copiasDepois + "</b></div>") +
      "</div>";
    var flip = slot.querySelector(".card-flip");
    later(function(){ flip.classList.add("flipped"); }, 380);
    later(function(){ burstParticles(rar.cor); }, 750);
  }
  $("rewardNext").focus({ preventScroll:true });
}

function showSummary(){
  phase = "summary";
  $("chestHint").textContent = "Recompensas do " + currentTitle + ":";
  $("chestHint").className = "chest-hint";
  $("rewardZone").className = "reward-zone";
  var ryo = 0, cristal = 0, essGanho = 0, cards = [], equips = [], banners = [];
  rewards.forEach(function(r){
    if (r.tipo === "ryo") ryo += r.valor;
    else if (r.tipo === "cristal") cristal += r.valor;
    else if (r.tipo === "essencia") essGanho += r.valor;
    else if (r.tipo === "banner"){
      if (!r.granted){
        r.granted = true;
        window.__alphaUnlocks = window.__alphaUnlocks || { banner:false, fone:false };
        window.__alphaUnlocks.banner = true;
      }
      banners.push(r);
    }
    else if (r.tipo === "equipamento"){
      if (!r.granted){ r.granted = true; window.__EQ.grant(r.item, 1); }
      if (r.item.alpha){
        window.__alphaUnlocks = window.__alphaUnlocks || { banner:false, fone:false };
        window.__alphaUnlocks.fone = true;
      }
      equips.push(r);
    }
    else {
      if (!r.granted && window.__grantCard){ window.__grantCard(r.carta.id, 1); r.granted = true; }
      cards.push(r);
    }
  });
  wallet.ryo += ryo - currentExtraRyo; wallet.cristal += cristal;
  renderWallet(true);
  /* essência de pet: veio do sorteio de porcentagem do baú (rollEssencia) */
  if (essGanho > 0 && window.__addEssencia) window.__addEssencia(essGanho);
  /* garante o desbloqueio mesmo pulando direto para o resumo */
  if (window.__EQ) window.__EQ.refresh();
  $("sumCurrency").innerHTML =
    (ryo > 0 ? '<div class="pill gold"><img src="assets/ryo.webp?v=2026.12.16.13" alt="Ryō de Ouro">+' + fmt(ryo) + "</div>" : "") +
    (cristal > 0 ? '<div class="pill gem"><img src="assets/cristal.webp?v=2026.12.16.13" alt="Cristal">+' + fmt(cristal) + "</div>" : "") +
    (current && current.equipChest && ryo === 0
      ? '<div class="pill gold">Tudo em itens! ' + equips.length + " equipamentos, sem ouro</div>" : "") +
    (essGanho > 0
      ? '<div class="pill ess">' + PAW_PILL + "+" + fmt(essGanho) + " Essência de Pet</div>"
      : current && current.ess
        ? '<div class="pill ess miss">' + PAW_PILL + "Sem Essência desta vez · " +
          current.ess.chance + "% de chance</div>"
        : "");
  $("sumCards").innerHTML = banners.map(function(r){
    return '<figure class="banner-fig" style="--rc:#ff7eb6">' +
      '<img src="' + r.img + '" alt="Banner ' + r.nome + '">' +
      "<figcaption>" + r.nome + "<small>Banner · 3 personagens</small></figcaption></figure>";
  }).join("") + cards.map(function(rw, i){
    var c = rw.carta, rar = CARD_RARITIES[c.raridade];
    return '<figure style="--rc:' + rar.cor + ";animation-delay:" + (i*0.09) + 's">' +
      '<img src="assets/carta/' + c.id + '.webp" alt="Carta ' + c.nome + '">' +
      "<figcaption>" + c.nome + "<small>" + rar.nome + (rw.novo ? " · Nova!" : " · ×" + rw.copiasDepois) +
      "</small></figcaption></figure>";
  }).join("") + equips.map(function(r, i){
    var rar = window.__EQ.RARITIES[r.item.rar];
    return '<figure class="eq-fig" style="--rc:' + rar.color + ";animation-delay:" + ((cards.length+i)*0.09) + 's">' +
      '<img src="' + r.item.img + '" alt="Equipamento ' + r.item.name + '">' +
      "<figcaption>" + r.item.name + "<small>" + rar.name +
      (r.item.alpha ? " · Testador Alpha 0.1.0" : r.novo ? " · Novo!" : "") +
      "</small></figcaption></figure>";
  }).join("");
  $("chestSummary").className = "chest-summary on";
  $("chestClose").focus({ preventScroll:true });
}

function closeStage(){
  clearTimers(); phase = "idle";
  $("chestStage").className = "chest-stage";
  document.body.style.overflow = "";
}
$("rewardNext").addEventListener("click", function(){
  if (phase !== "rewards") return;
  step++;
  if (step >= rewards.length) showSummary();
  else showReward();
});
$("rewardSkip").addEventListener("click", function(){
  if (phase === "rewards") showSummary();
});
$("chestAgain").addEventListener("click", function(){
  if (!currentOnce) startOpening(current, currentTitle);
});
$("chestClose").addEventListener("click", closeStage);
document.addEventListener("keydown", function(e){
  if (e.key === "Escape" && phase !== "idle") closeStage();
});

/* Bau Diario: so abre 1 vez a cada 24 horas. A hora da ultima abertura
   fica salva no aparelho; enquanto espera, o botao rosa do lobby mostra
   a contagem regressiva e o selo some. */
var DAILY_KEY = "animex-royal-bau-diario-v1";
var DAILY_WAIT = 24 * 60 * 60 * 1000;
var dailyLastOpen = 0;
try { dailyLastOpen = Number(window.localStorage.getItem(DAILY_KEY)) || 0; }
catch(e){ dailyLastOpen = 0; }
function dailyRemaining(){
  return Math.max(0, dailyLastOpen + DAILY_WAIT - Date.now());
}
function fmtCountdown(ms){
  var sec = Math.ceil(ms / 1000);
  var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), ss = sec % 60;
  return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m +
         ":" + (ss < 10 ? "0" : "") + ss;
}
var dailyShown = "";
function renderDailyChest(){
  var btn = $("dailyChestBtn");
  if (!btn) return;
  var left = dailyRemaining();
  var txt = left > 0 ? fmtCountdown(left) : "";
  if (txt === dailyShown) return;
  dailyShown = txt;
  btn.classList.toggle("cooling", left > 0);
  var count = $("dailyChestCount");
  if (count) count.textContent = txt || "24:00:00";
  btn.setAttribute("aria-label", left > 0
    ? "Baú Diário já aberto. Volta em " + txt
    : "Abrir o Baú Diário");
}
function markDailyOpened(){
  dailyLastOpen = Date.now();
  try { window.localStorage.setItem(DAILY_KEY, String(dailyLastOpen)); }
  catch(e){}
  dailyShown = "";
  renderDailyChest();
}
window.__dailyChest = function(){
  return { remainingMs:dailyRemaining(),
           countdown:fmtCountdown(dailyRemaining()) };
};
renderDailyChest();
setInterval(function(){ if (!document.body.classList.contains("battle-open")) renderDailyChest(); }, 1000);

/* clicar no bau do lobby (e no Bau Diario) abre a animacao */
function openChestById(id, opts){
  if (id === "diario" && dailyRemaining() > 0){
    if (window.showToast)
      showToast("Baú Diário já aberto 🌸 Volta em " +
        fmtCountdown(dailyRemaining()));
    renderDailyChest();
    return;
  }
  var ch = CHESTS.filter(function(c){ return c.id === id; })[0];
  if (ch) startOpening(ch, opts && opts.title ? opts.title : null, opts);
}
window.__openChest = openChestById;

/* espacos de bau do lobby: bau comprado na loja ocupa um espaco livre;
   sem espaco livre, a loja abre o bau na hora */
var lobbySlots = ["comum", null, null, null];
var SLOT_GHOST = '<span class="ghost"><svg viewBox="0 0 48 48" aria-hidden="true">' +
  '<path d="M8 20a16 10 0 0 1 32 0v4H8zM8 24h32v14a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z" fill="none" stroke="#cdbcf5" stroke-width="3" stroke-linejoin="round"/>' +
  '<rect x="20" y="24" width="8" height="10" rx="2" fill="#cdbcf5"/></svg></span>';
function renderLobbySlots(){
  var box = $("chestSlots");
  if (!box) return;
  box.innerHTML = lobbySlots.map(function(id, idx){
    if (!id) return '<div class="slot empty">' + SLOT_GHOST +
      '<span class="t">Vazio</span><span class="a wait">&nbsp;</span></div>';
    var ch = CHESTS.filter(function(c){ return c.id === id; })[0];
    return '<button class="slot' + (ch.equipChest ? " equip-slot" : "") +
      '" data-slot-chest="' + id +
      '" data-slot-index="' + idx +
      (ch.equipChest ? '" style="--rc:' + ch.cor : "") +
      '" aria-label="Abrir o ' + ch.nome + '">' +
      '<img src="' + ch.img + '" alt="' + ch.nome + '">' +
      '<span class="t">' + (ch.equipChest
        ? ch.nome.replace("Baú de Equip.", "Equip.")
        : ch.nome.replace("Baú ", "")) + '</span><span class="a">ABRIR</span></button>';
  }).join("");
  box.querySelectorAll("[data-slot-chest]").forEach(function(el){
    el.addEventListener("click", function(){
      openChestById(el.getAttribute("data-slot-chest"),
        { slot:+el.getAttribute("data-slot-index") });
    });
  });
}
renderLobbySlots();
window.__lobbyChestSlots = function(){ return lobbySlots.slice(); };
window.__placeChestInLobby = function(id){
  var idx = lobbySlots.indexOf(null);
  if (idx < 0) return -1;
  lobbySlots[idx] = id;
  renderLobbySlots();
  return idx;
};
/* save: carteira (Ryōs e Cristal) e baús do lobby (os da arena caem aqui) */
if (window.__SAVE){
  window.__SAVE.register("carteira", {
    get: function(){ return { ryo:wallet.ryo, cristal:wallet.cristal }; },
    set: function(d){
      var U = window.__SAVE.util;
      wallet.ryo = Math.round(U.num(d.ryo, wallet.ryo, 0, 1e12));
      wallet.cristal = Math.round(U.num(d.cristal, wallet.cristal, 0, 1e12));
      renderWallet(false);
    }
  }, 40);
  window.__SAVE.register("baus", {
    get: function(){ return { lobby:lobbySlots.slice() }; },
    set: function(d){
      if (!Array.isArray(d.lobby)) return;
      var ok = {};
      CHESTS.forEach(function(c){ ok[c.id] = true; });
      lobbySlots = lobbySlots.map(function(_, i){
        var id = d.lobby[i];
        return (typeof id === "string" && ok[id]) ? id : null;
      });
      renderLobbySlots();
    }
  }, 40);
}

document.querySelectorAll("[data-chest]").forEach(function(el){
  el.addEventListener("click", function(){
    openChestById(el.getAttribute("data-chest"));
  });
});
})();
