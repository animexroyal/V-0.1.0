/* ---------- motor da batalha ----------
   Liga o código antigo (cartas, torres arena×nível, pet, carteira, XP,
   troféus, baús do lobby, tutorial e campanha) ao HUD novo de Mana
   Sakura. Leve de propósito: um único requestAnimationFrame, unidades
   como divs com transform de posição, sem partículas. */
(function(){
"use strict";
function $(id){ return document.getElementById(id); }
function fmt(n){ return Math.round(n).toLocaleString("pt-BR"); }
function clamp(v,a,b){ return Math.max(a, Math.min(b, v)); }
function dist(a,b){ var dx=a.x-b.x, dy=(a.y-b.y)*1.5; return Math.sqrt(dx*dx+dy*dy); }

var BATTLE_IMG = ["assets/batalha/arena-tutorial.webp"];
for (var ai=1; ai<=20; ai++) BATTLE_IMG.push("assets/batalha/arena-" + (ai<10?"0":"") + ai + ".webp");
var RIVAL_NAMES = ["SakuraChan","KenjiPro","LunaDark","RyuuSlayer","MochiQueen","DaikiTop","NekoMaster","AyumiFan","KaitoX","HinaLinda"];
var EMOTES = ["😄 Boa sorte!","😎 Vem tranquilo","🔥 Bora!","🌸 Sakura!","😱 Eita!","👑 Rei é meu!"];
var POWER_IDS = {"teleporte":1,"vento-absoluto":1,"fogo-sombrio":1,"raio-divino":1,"poder-celestial":1};

/* Arenas novas do catalogo (11, sem base de pedra e sem caminho no
   chao: so rio, pontes e decoracao nas bordas). A torre entra por
   cima com a BASE PROPRIA do sprite, em posicao classica simetrica
   dos dois lados do rio (espelho em y=50): Princesas x 25/75,
   Rei x 50. Torre so um pouquinho maior que antes (+12%: sprite
   Princesa 17,2% da largura do campo, Rei 22,7%) e a FISICA E O
   DESENHO MEDIDO, nem um fio maior: no sprite 288x315 o desenho
   visivel ocupa x 9-279 (94,1% da largura) e, em cada arena, do
   topo visivel (TOWER_TOP_PX) ate y=313. hs/hsy saem dessa medida
   e feetY e o centro da caixa desenhada (b = frente da base), dos
   dois lados igual. Torre derrubada: alive=false apaga a fisica,
   o escombro vira chao livre (passa e invoca em cima dele). */
var TOWER_POS = {
  enemy:  [{x:25,y:24.15,b:28.7,kind:"princesa"},{x:75,y:24.15,b:28.7,kind:"princesa"},{x:50,y:16.35,b:22.4,kind:"rei"}],
  player: [{x:25,y:75.8,b:80.4,kind:"princesa"},{x:75,y:75.8,b:80.4,kind:"princesa"},{x:50,y:83.65,b:89.7,kind:"rei"}]
};
/* topo visivel do sprite da torre em cada arena (px de 315, medido
   no alfa): o detalhe de cada arena muda a altura desenhada */
var TOWER_TOP_PX = [34,17,17,28,41,22,22,36,45,47,41,21,21,21,21,21,21,21,21,21,21];
/* o pe do boneco fica 0,76% da altura do campo ACIMA do ponto dele
   (canvas 14% da largura, translate -90%, pes a 80% do canvas):
   contato, bloqueio e distancia da torre sao medidos do PE, nao
   do centro -- e isso que faz o corpo a corpo encostar na borda
   desenhada sem espaco, vindo de cima, de baixo ou do lado */
var FEET_DY = 0.76;

var S = null; /* estado da partida atual */
var rafId = 0, lastTs = 0, emoteIdx = 0, pet3dMount = null;
var FW = 0, FH = 0, FW2 = 0, FH2 = 0; /* tamanho do campo em px (posicao por transform) */
var fpsAcc = 0, fpsN = 0, frameN = 0, liteLevel = 0;
var simAcc = 0, renderAlpha = 1; /* passo de simulacao + interpolacao */
function measureField(){
  var f = $("btField");
  FW = f.clientWidth || 1; FH = f.clientHeight || 1; FW2 = FW / 50; FH2 = FH / 50;
  if (S){
    S.units.forEach(placeUnit);
    S.projs.forEach(placeProj);
  }
}
window.addEventListener("resize", function(){
  if (S && !S.over) measureField();
});

function cardInfo(id){
  var c = window.__cardInfo ? window.__cardInfo(id) : null;
  if (c) return c;
  return {id:id, nome:(window.__CARD_NAME||{})[id]||id, custo:3, classe:"Guerreiro",
          nivel:1, img:"assets/carta/"+id+".webp"};
}
function cardStats(id, nivel){
  var st = window.__cardStats ? window.__cardStats(id, nivel) : null;
  if (st && (st.vida || st.dano)) return st;
  return {vida:900, dano:120};
}
function padDeck(ids){
  var out = (ids||[]).filter(Boolean).slice(0,8);
  if (!out.length) out = ["ayumi","kenji","kaito","riku"];
  var i = 0;
  while (out.length < 8){ out.push(out[i % Math.min(4,out.length)]); i++; }
  return out;
}
function shuffled(a){
  a = a.slice();
  for (var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t; }
  return a;
}

function startBattle(opts){
  opts = opts || {};
  stopLoop(); clearField();
  var pl = window.__player ? window.__player() : {trofeus:0, arena:0, arenaNome:"Academia"};
  var prof = window.__playerProfile ? window.__playerProfile() : {level:1};
  var mode = opts.mode || (pl.arena === 0 ? "tutorial" : "arena");
  var stage = opts.stage || null;
  var arenaIdx = mode === "campaign" && stage ? stage.chapter + 1 : pl.arena;
  var arenas = window.__ARENAS || [];
  var arena = arenas[arenaIdx] || {nome:"Arena", tag:"ARENA"};

  var myDeck = padDeck(window.__deck ? window.__deck() : []);
  var enemyDeck, enemyName, enemyTr, diff;
  if (mode === "campaign" && stage){
    enemyDeck = padDeck(stage.deck);
    enemyName = stage.name;
    enemyTr = Math.max(0, (arenas[arenaIdx] && arenas[arenaIdx].min) || 0);
    diff = 0.72 + stage.id * 0.035 + (stage.boss ? 0.18 : 0);
  } else if (mode === "tutorial"){
    enemyDeck = padDeck(["kenji","riku","kaito","ayumi"]);
    enemyName = "Treinador";
    enemyTr = 0; diff = opts.guided ? 0.42 : 0.55;
  } else {
    var pool = [];
    for (var a=0;a<=Math.max(0,arenaIdx);a++)
      pool = pool.concat((window.__ARENA_CARDS||{})[a] || []);
    enemyDeck = padDeck(opts.enemyDeck && opts.enemyDeck.length
      ? opts.enemyDeck : shuffled(pool.length ? pool : myDeck));
    enemyName = RIVAL_NAMES[Math.floor(Math.random()*RIVAL_NAMES.length)];
    enemyTr = Math.max(0, pl.trofeus + Math.round((Math.random()-0.5)*60));
    diff = 0.82 + arenaIdx * 0.045;
  }

  var tw = window.__towerStatsFor ? window.__towerStatsFor(prof.level, arenaIdx)
           : {rei:{hp:2400,dmg:50}, princesa:{hp:1400,dmg:50}};
  var bossMult = (mode === "campaign" && stage && stage.boss) ? 1.5 : 1;

  S = {
    mode:mode, stage:stage, arenaIdx:arenaIdx, arenaNome:arena.nome,
    time:180, overtime:false, over:false, startedAt:Date.now(),
    mana:5, enemyMana:5, manaRate:1/2.8, mana2xAnnounced:false, diff:diff,
    hand:[], queue:[], enemyHand:[], enemyQueue:[],
    sel:-1, units:[], projs:[], spells:[], towers:{player:[],enemy:[]},
    crowns:{player:0,enemy:0}, cardsPlayed:0, nextUid:1, aiLastFront:0,
    aiThink:(mode === "tutorial" ? 3.4 : 2.2) + 2.5, elapsed:0, petCastAt:-9,
    pet: window.__petBattle ? window.__petBattle() : null, petCd:6, petShield:0,
    quitArmed:false, pendingChestOpen:null, rewardsApplied:false,
    /* tutorial inicial guiado do Noob: apresentacao da Ayumi passo a
       passo, numa PARTIDA A PARTE -- fora dos marcos e fora da trilha,
       sem recompensa (ver finish). Liga no clique do Noob E tambem ao
       batalhar na Arena Tutorial antes do marco 1 (escolha Noob
       guardada de outra abertura, ou nenhuma escolha ainda): a Ayumi
       tem que aparecer explicando. Pro Player nao e forcado e vai
       direto pro marco 1; depois de concluir/pular, nao volta. */
    guided:!!opts.guided || (mode === "tutorial" &&
      !(window.__tutorialState && window.__tutorialState().concluidos > 0) &&
      window.__animexEntryChoice !== "pro" && !window.__guidedTutorialDone),
    coachStep:-1, coachPause:false, coachCard:-1, coachSeen:{},
    coachPlays:0, coachEnemyOut:false, coachTowerHit:false, coachLostTower:false
  };
  if (S.guided){ S.manaRate = 1/2.2; S.aiThink = 999; } /* IA espera o roteiro */
  /* mão inicial sem carta repetida */
  function deal(deck){
    var uniq = deck.filter(function(id,i){ return deck.indexOf(id) === i; });
    var hand = shuffled(uniq).slice(0,4);
    var rest = shuffled(deck.filter(function(id){ return hand.indexOf(id) < 0; }));
    var queue = rest.concat(shuffled(deck)).slice(0,4);
    return {hand:hand, queue:queue};
  }
  var dealt = deal(myDeck); S.hand = dealt.hand; S.queue = dealt.queue;
  var eDealt = deal(enemyDeck); S.enemyHand = eDealt.hand; S.enemyQueue = eDealt.queue;

  /* torres: vida/dano da tabela arena × nível (IA equilibrada, chefe +50%) */
  ["player","enemy"].forEach(function(side){
    var deckSide = side === "player" ? myDeck : enemyDeck;
    TOWER_POS[side].forEach(function(pos, i){
      var base = pos.kind === "rei" ? tw.rei : tw.princesa;
      var mult = side === "enemy" ? bossMult : 1;
      if (S.guided && side === "enemy") mult *= pos.kind === "rei" ? 0.6 : 0.52;
      var hp = Math.round(base.hp * mult);
      /* caixa fisica = caixa desenhada nesta arena: largura visivel
         94,1% do sprite; altura visivel do topo medido ate a base */
      var visFrac = (313 - (TOWER_TOP_PX[arenaIdx] != null ? TOWER_TOP_PX[arenaIdx] : 34)) / 315;
      var visH = (pos.kind === "rei" ? 13.56 : 10.27) * visFrac;
      var feetY = pos.b - visH / 2;
      S.towers[side].push({
        side:side, kind:pos.kind, x:pos.x, y:feetY - 3, feetY:feetY, isTower:true,
        hp:hp, maxHp:hp, dmg:Math.round(base.dmg * mult),
        /* alcance/ritmo como no antigo (7/7,5 tiles, 0,8/0,9s); hs é a
           pegada física da torre desenhada na arena: boneco não atravessa
           nem passa por cima de torre de pé, tem que contornar */
        /* hs = metade da largura desenhada (Princesa 17,2% x 94,1%
           / Rei 22,7% x 94,1%); hsy = metade da altura desenhada
           em unidades dist() (y x 1,5). Igual dos dois lados;
           destruida, alive=false tira a fisica e o escombro vira
           chao livre: passa por cima e invoca em cima dele */
        hs:pos.kind === "rei" ? 10.68 : 8.09,
        hsy:visH / 2 * 1.5, baseB:pos.b,
        range:(pos.kind === "rei" ? 7.5 : 7) * TILE,
        as:pos.kind === "rei" ? 0.9 : 0.8, freeze:0,
        alive:true, active:pos.kind !== "rei", cd:0,
        level:(tw && tw.level) || prof.level || 1,
        charId: side === "enemy" && pos.kind === "rei" && stage ? stage.portrait : deckSide[i % deckSide.length],
        el:null, hpEl:null
      });
    });
  });

  /* HUD */
  $("btBg").src = BATTLE_IMG[arenaIdx] || BATTLE_IMG[1];
  $("btBg").alt = "Arena de batalha: " + arena.nome;
  $("btPlayerName").textContent = ($("lobbyName") && $("lobbyName").textContent) || "Jogador";
  $("btPlayerTr").textContent = "🏆 " + fmt(pl.trofeus);
  var ava = $("lobbyAvatar");
  if (ava && ava.src) $("btPlayerAva").src = ava.src;
  $("btEnemyName").textContent = enemyName;
  $("btEnemyTr").textContent = "🏆 " + fmt(enemyTr);
  $("btEnemyAva").src = "assets/carta/" + (stage ? stage.portrait : enemyDeck[0]) + ".webp";
  $("btClockLbl").textContent = mode === "campaign" ? "História"
    : mode === "tutorial" ? "Tutorial" : arena.tag || "Batalha";
  $("btQuit").textContent = "✕"; $("btQuit").classList.remove("armed");
  $("btResult").classList.remove("open");
  $("btHint").textContent = mode === "tutorial"
    ? "Toque numa carta e depois no seu lado do campo para invocar"
    : "Toque numa carta e depois no seu lado do campo";
  $("btMana").classList.remove("dbl"); /* x2 e so do minuto final */
  buildTowers(); buildPet(); renderHand(); renderMana(); renderClock(); renderCrowns();
  renderDeployZones();
  var el = $("battle");
  el.classList.add("open"); el.setAttribute("aria-hidden","false");
  document.body.classList.add("battle-open");
  if (window.__ChibiBaker){
    /* so assa o que vai aparecer: mao + fila dos dois lados e os 6
       personagens das torres (antes assava o baralho inteiro nas 3
       variantes e a batalha travava, principalmente ao invocar) */
    var handIds = S.hand.concat(S.queue, S.enemyHand, S.enemyQueue);
    window.__ChibiBaker.prebake(
      handIds.filter(function(id,i,a){ return a.indexOf(id) === i; }), 1);
    var towerIds = [];
    ["player","enemy"].forEach(function(side){
      S.towers[side].forEach(function(t){ towerIds.push(t.sprKey); });
    });
    window.__ChibiBaker.prebake(
      towerIds.filter(function(id,i,a){ return a.indexOf(id) === i; }), 1);
  }
  banner(S.guided ? "Tutorial 🌸" : mode === "campaign" ? stage.name : arena.nome, 1600);
  if (S.guided) coachGo(0); else coachHide();
  measureField();
  fpsAcc = 0; fpsN = 0; frameN = 0; simAcc = 0; renderAlpha = 1;
  window.__battleCrowded = false;
  liteLevel = window.LOWEND ? 2 : 0;
  window.__bakeLite = !!window.LOWEND;
  $("btField").classList.toggle("bt-lite", !!window.LOWEND);
  lastTs = 0; rafId = requestAnimationFrame(loop);
}
/* ---------- carregamento antes da partida ----------
   Ao clicar em batalhar (lobby, campanha ou Noob), a tela de
   carregamento abre e prepara de verdade o que a partida usa:
   imagem da arena, sprite da torre e do escombro, artes das
   cartas dos dois baralhos e os bonecos assados das torres e
   das tropas dos dois lados. A barra anda conforme cada item
   fica pronto de verdade e a partida so comeca quando tudo
   carregou, com um tempo minimo curto (~1,2s) de tela pintada
   para a imagem nao piscar e sumir quando ja esta tudo pronto;
   se o carregamento real demorar mais, nao espera nada alem
   dele. No online, esta mesma tela vira a de buscar partida. */
var btLoadBusy = false, btLoadHideTimer = 0;
var LOAD_CLS = {"Guerreiro":1,"Guerreira":1,"Assassino":1,"Assassina":1,
  "Mago":1,"Maga":1,"Curandeira":1,"Tanque":1,"Arqueiro":1,"Arqueira":1,
  "Mestre":1}; /* classes com boneco assado (carta de poder nao tem) */
function loadHasChibi(id){
  var c = window.__cardInfo ? window.__cardInfo(id) : null;
  return !!(c && LOAD_CLS[c.classe]);
}
function loadChibiReady(key){
  if (window.__ChibiBaker && window.__ChibiBaker.failed &&
      window.__ChibiBaker.failed()) return true; /* sem WebGL: nao espera */
  var sheet = (window.__chibiSheets || {})[key];
  var r = sheet && sheet.cfg && sheet.cfg.ready;
  if (!r) return false;
  if (sheet.cfg.failed) return true; /* folha vazia: retrato visivel, nao trava */
  if (!sheet.cfg.painted) return false; /* pronta no papel nao basta: tem que ter pixel */
  if (key.indexOf("@blue") > 0) return !!r["up/idle"];
  if (key.indexOf("@red") > 0) return !!r["down/idle"];
  /* so espera o boneco APARECER (idle frente/costas com pixel); walk/
     attack/diagonais completam na batalha/lobby como na etapa4 -- a
     tela de carregamento nao bloqueia o bake nem assa tudo de uma vez */
  return !!(r["down/idle"] && r["up/idle"]);
}
function startBattleWithLoading(opts){
  if (btLoadBusy) return; /* clique duplo nao abre duas partidas */
  btLoadBusy = true;
  opts = opts || {};
  var pl = window.__player ? window.__player() : {arena:0};
  var mode = opts.mode || (pl.arena === 0 ? "tutorial" : "arena");
  var stage = opts.stage || null;
  var arenaIdx = mode === "campaign" && stage ? stage.chapter + 1 : pl.arena;
  var arenas = window.__ARENAS || [];
  var arena = arenas[arenaIdx] || {nome:"Arena", tag:"ARENA"};
  var myDeck = padDeck(window.__deck ? window.__deck() : []);
  var enemyDeck = null;
  if (mode === "campaign" && stage) enemyDeck = padDeck(stage.deck);
  else if (mode === "tutorial") enemyDeck = padDeck(["kenji","riku","kaito","ayumi"]);
  else {
    var pool = [];
    for (var a = 0; a <= Math.max(0, arenaIdx); a++)
      pool = pool.concat((window.__ARENA_CARDS || {})[a] || []);
    enemyDeck = padDeck(shuffled(pool.length ? pool : myDeck));
    opts.enemyDeck = enemyDeck; /* startBattle usa este mesmo baralho */
  }

  /* itens reais a preparar, por fase */
  var pad2 = arenaIdx < 10 ? "0" : "";
  var imgArena = [BATTLE_IMG[arenaIdx] || BATTLE_IMG[1]];
  var imgTowers = ["assets/torre/torre-" + pad2 + arenaIdx + ".webp",
                   "assets/torre/escombro-" + pad2 + arenaIdx + ".webp"];
  var cardIds = myDeck.slice();
  if (enemyDeck) cardIds = cardIds.concat(enemyDeck);
  if (stage && stage.portrait) cardIds.push(stage.portrait);
  cardIds = cardIds.filter(function(id,i){ return cardIds.indexOf(id) === i; });
  var imgCards = cardIds.map(function(id){ return "assets/carta/" + id + ".webp"; });
  var chibiKeys = [];
  myDeck.forEach(function(id){ if (loadHasChibi(id)) chibiKeys.push(id); });
  myDeck.slice(0,3).forEach(function(id){
    if (loadHasChibi(id)) chibiKeys.push(id + "@blue"); }); /* suas torres */
  if (enemyDeck){
    enemyDeck.forEach(function(id){ if (loadHasChibi(id)) chibiKeys.push(id); });
    var enemyTowers = [enemyDeck[0], enemyDeck[1],
      stage && stage.portrait ? stage.portrait : enemyDeck[2]];
    enemyTowers.forEach(function(id){
      if (id && loadHasChibi(id)) chibiKeys.push(id + "@red"); });
  }
  chibiKeys = chibiKeys.filter(function(k,i){ return chibiKeys.indexOf(k) === i; });

  var total = imgArena.length + imgTowers.length + imgCards.length + chibiKeys.length;
  var doneArena = 0, doneTowers = 0, doneCards = 0, shown = 0;
  var finished = false;
  /* tempo minimo de tela (~1,2s pintados) e barra suave: a barra
     mostrada persegue o menor entre o progresso real e o do
     relogio, entao varre macio quando ja esta tudo pronto e
     segue o carregamento real quando ele demora mais */
  var MIN_MS = 1200, decorrido = 0, ultimoQuadro = null, realP = 0, realDone = false;

  var screen = $("btLoad"), fill = $("btLoadFill"), pct = $("btLoadPct"),
      bar = $("btLoadBar"), detail = $("btLoadDetail");
  clearTimeout(btLoadHideTimer);
  $("btLoadArena").textContent = mode === "campaign" && stage ? stage.name
    : (arena.tag || "ARENA") + " · " + arena.nome;
  screen.classList.remove("done");
  screen.classList.add("open");
  screen.setAttribute("aria-hidden", "false");
  document.body.classList.add("loading"); /* fatia maior do bake, so a barra anima */

  if (window.__ChibiBaker)
    chibiKeys.forEach(function(k){ window.__ChibiBaker.request(k, 1); });

  function chibiDone(){
    var n = 0;
    chibiKeys.forEach(function(k){ if (loadChibiReady(k)) n++; });
    return n;
  }
  function render(){
    var done = doneArena + doneTowers + doneCards + chibiDone();
    realP = total ? done / total * 100 : 100;
    detail.textContent =
      doneArena < imgArena.length ? "Carregando a arena…" :
      doneTowers < imgTowers.length ? "Preparando as torres…" :
      chibiDone() < chibiKeys.length ? "Acordando os personagens das torres…" :
      doneCards < imgCards.length ? "Chamando suas cartas…" :
      decorrido < MIN_MS ? "Preparando a batalha…" :
      "Pronto! Boa batalha 🌸";
    return done >= total;
  }
  function quadro(agora){
    if (finished) return;
    var delta = ultimoQuadro === null ? 16 : Math.min(agora - ultimoQuadro, 60);
    decorrido += ultimoQuadro === null ? 0 : delta;
    ultimoQuadro = agora;
    var alvo = Math.min(realP, decorrido / MIN_MS * 100);
    if (alvo > shown)
      shown += (alvo - shown) * (1 - Math.exp(-delta / 50)); /* persegue macio */
    var p = Math.round(shown);
    fill.style.width = shown + "%";
    pct.textContent = p + "%";
    bar.setAttribute("aria-valuenow", p);
    if (realDone && decorrido >= MIN_MS){ finish(); return; }
    requestAnimationFrame(quadro);
  }
  function loadImg(src, bump){
    var im = new Image(), called = false;
    function fin(){ if (!called){ called = true; bump(); check(); } }
    im.onload = function(){
      if (im.decode) im.decode().then(fin, fin); else fin();
    };
    im.onerror = fin;
    im.src = src;
  }
  imgArena.forEach(function(src){ loadImg(src, function(){ doneArena++; }); });
  imgTowers.forEach(function(src){ loadImg(src, function(){ doneTowers++; }); });
  imgCards.forEach(function(src){ loadImg(src, function(){ doneCards++; }); });

  function finish(){
    finished = true;
    clearInterval(poll);
    shown = 100;
    fill.style.width = "100%";
    pct.textContent = "100%";
    bar.setAttribute("aria-valuenow", 100);
    detail.textContent = "Pronto! Boa batalha 🌸";
    document.body.classList.remove("loading");
    btLoadBusy = false;
    try { startBattle(opts); }
    finally {
      screen.classList.add("done");
      screen.setAttribute("aria-hidden", "true");
      btLoadHideTimer = setTimeout(function(){
        screen.classList.remove("open");
        screen.classList.remove("done");
      }, 340);
    }
  }
  function check(){ if (!finished && render()) realDone = true; }
  var poll = setInterval(check, 90); /* so confere; quem manda e o carregamento */
  check();
  requestAnimationFrame(quadro); /* barra suave + tempo minimo */
}
window.__startBattle = startBattleWithLoading;

function clearField(){
  if (pet3dMount){ pet3dMount.dispose(); pet3dMount = null; }
  var f = $("btField");
  f.querySelectorAll(".bt-tchar,.bt-thp,.bt-pet,.bt-unit,.bt-proj,.bt-flash,.vx,.bt-rubble,.bt-dust,.bt-fly-crown,.bt-tower-img").forEach(function(n){ n.remove(); });
  f.classList.remove("shake");
  $("btBanner").classList.remove("show");
  $("btBubble").classList.remove("show");
}
function stopLoop(){ if (rafId) cancelAnimationFrame(rafId); rafId = 0; }

function spriteReady(key, dir){
  var sheet = (window.__chibiSheets || {})[key];
  return !!(sheet && sheet.cfg.ready[dir + "/idle"]);
}
function buildTowers(){
  var f = $("btField");
  ["enemy","player"].forEach(function(side){
    S.towers[side].forEach(function(t){
      /* torre separada da arena: sprite cinza padrao da arena atual,
         base quadrada sobre o quadrado de fisica (frente da base na
         borda de baixo do quadrado), igual dos dois lados */
      var tw = document.createElement("img");
      tw.className = "bt-tower-img" + (t.kind === "rei" ? " king" : "");
      tw.alt = ""; tw.decoding = "async"; tw.draggable = false;
      tw.src = "assets/torre/torre-" + (S.arenaIdx < 10 ? "0" : "") + S.arenaIdx + ".webp";
      tw.style.left = t.x + "%";
      tw.style.top = t.baseB + "%"; tw.style.zIndex = 7 + Math.round(t.feetY / 4);
      f.appendChild(tw); t.towerEl = tw;
      var d = document.createElement("div");
      t.sprKey = t.charId + (side === "enemy" ? "@red" : "@blue");
      var towerReady = spriteReady(t.sprKey, side === "enemy" ? "down" : "up");
      d.className = "bt-tchar " + side + (t.kind === "rei" ? " king" : "") +
        (towerReady ? " ready" : "");
      d.style.left = t.x + "%"; d.style.top = (t.baseB - (t.kind === "rei" ? 8.5 : 6.4)) + "%"; d.style.zIndex = 9 + Math.round(t.feetY / 4); /* pes no centro do piso do topo (sprite: piso y 24-46%, pes do boneco a 80% do canvas) */
      d.innerHTML =
        '<span class="crop"><img decoding="async" src="assets/carta/' + t.charId + '.webp" alt=""></span>' +
        '<canvas class="bt-spr" width="96" height="96" aria-hidden="true"></canvas>';
      t.canvas = d.querySelector(".bt-spr"); t.ctx = t.canvas.getContext("2d");
      if (towerReady) t._ready = true;
      t.atkAt = -9; t.atkTarget = null; t.clock = Math.random() * 2; t.sprCache = "";
      if (window.__ChibiBaker) window.__ChibiBaker.request(t.sprKey, 1);
      d.setAttribute("aria-label", (side === "player" ? "Sua " : "Inimiga ") +
        (t.kind === "rei" ? "Torre do Rei" : "Torre Princesa") + " com " + cardInfo(t.charId).nome + " em cima");
      f.appendChild(d); t.el = d;
      var h = document.createElement("div");
      h.className = "bt-thp " + side + (t.kind === "rei" ? " king" : "");
      h.setAttribute("aria-hidden", "true");
      h.style.left = t.x + "%"; /* centrada na torre, igual inimigo e jogador */
      /* inimigo: barra ACIMA da cabeca do personagem da torre, sem
         cobrir ele (Princesa cabeca ~baseB-10,9, Rei ~baseB-13,9;
         a bola do nivel termina logo acima da cabeca). Jogador:
         barra na frente da base, colada nela, como no Clash Royale. */
      h.style.top = (side === "enemy"
        ? t.baseB - (t.kind === "rei" ? 15.9 : 12.5)
        : t.baseB + 0.2) + "%";
      h.style.zIndex = 8 + Math.round(t.feetY / 4); /* atras do personagem: nao cobre a cabeca */
      h.innerHTML = '<span class="bar"><i style="width:100%;clip-path:none"></i></span>' +
        '<img class="frame" src="assets/batalha/barra-torre.webp?v=2026.12.16.12" alt="">' +
        '<span class="lv"><b>' + (t.level || 1) + '</b></span>' +
        '<em class="hpnum">' + Math.ceil(t.hp) + '</em>';
      t.hpFill = null; t.hpNum = null; t._hpW = null; t._hpNum = null;
      f.appendChild(h); t.hpEl = h;
    });
  });
}
function buildPet(){
  if (!S.pet) return;
  var king = S.towers.player[2];
  var d = document.createElement("div");
  d.className = "bt-pet"; d.id = "btPet";
  d.style.left = (king.x + 18.8) + "%"; /* ao lado da base do Rei, sem subir nela */ d.style.top = (king.baseB - 1.2) + "%";
  d.setAttribute("role", "img");
  d.setAttribute("aria-label", "Pet " + S.pet.nome + " em 3D ao lado do Rei");
  d.innerHTML = '<canvas width="128" height="128" aria-hidden="true"></canvas>' +
    '<span class="cd"><i id="btPetCd"></i></span>';
  $("btField").appendChild(d);
  pet3dMount = window.__mountBattlePet ? window.__mountBattlePet(d.querySelector("canvas")) : null;
  if (!pet3dMount)
    d.insertAdjacentHTML("afterbegin",
      '<img src="' + S.pet.icone + '" alt="Pet ' + S.pet.nome + ' ao lado do Rei">');
}
function banner(txt, ms){
  var b = $("btBanner"); b.textContent = txt; b.classList.add("show");
  clearTimeout(banner._t);
  banner._t = setTimeout(function(){ b.classList.remove("show"); }, ms || 1400);
}
function bubble(txt, side){
  var b = $("btBubble"), king = S.towers[side][2];
  b.textContent = txt;
  b.style.left = king.x + "%";
  /* bolha acima da cabeca do Rei; no inimigo, acima da barra de vida */
  b.style.top = (king.baseB - (side === "enemy" ? 17.8 : 13.6)) + "%";
  b.classList.add("show");
  clearTimeout(bubble._t);
  bubble._t = setTimeout(function(){ b.classList.remove("show"); }, 1900);
}

/* ---------- mão e Mana Sakura ---------- */
function renderHand(){
  var hand = $("btHand");
  /* reutiliza os 4 botoes: reconstruir a mao a cada carta jogada
     forcava decode/layout das artes no meio da batalha */
  if (hand.children.length === S.hand.length){
    S.hand.forEach(function(id, i){
      var c = cardInfo(id), b = hand.children[i];
      if (b._cardId !== id){
        b._cardId = id;
        b.querySelector("img").src = c.img;
        b.querySelector(".cost b").textContent = c.custo;
        b.querySelector(".lv").textContent = "Nv. " + (c.nivel||1);
        var bi2 = window.__battleInfo(id, c.classe, c.nivel || 1);
        b.setAttribute("aria-label", c.nome + ", custa " + c.custo +
          " de Mana Sakura, nível " + (c.nivel||1) + ", " + bi2.resumo);
      }
      b.className = "bt-card" + (i === S.sel ? " sel" : "") +
        (S.mana < c.custo ? " no-mana" : "") +
        (S.guided && S.coachStep === 2 && i === S.coachCard ? " coach-glow" : "");
    });
    var nxt0 = S.queue[0];
    if (nxt0 && $("btNext")._cardId !== nxt0){
      $("btNext")._cardId = nxt0; $("btNext").src = cardInfo(nxt0).img;
    }
    manaShown = -1;
    $("btField").classList.toggle("aiming", S.sel >= 0);
    return;
  }
  hand.innerHTML = "";
  S.hand.forEach(function(id, i){
    var c = cardInfo(id);
    var b = document.createElement("button");
    b._cardId = id;
    b.type = "button";
    b.className = "bt-card" + (i === S.sel ? " sel" : "") + (S.mana < c.custo ? " no-mana" : "") +
      (S.guided && S.coachStep === 2 && i === S.coachCard ? " coach-glow" : "");
    var bi = window.__battleInfo(id, c.classe, c.nivel || 1);
    b.setAttribute("aria-label", c.nome + ", custa " + c.custo + " de Mana Sakura, nível " +
      (c.nivel||1) + ", " + bi.resumo);
    b.innerHTML = '<img src="' + c.img + '" alt="">' +
      '<span class="cost"><b>' + c.custo + '</b></span>' +
      '<span class="lv">Nv. ' + (c.nivel||1) + '</span>';
    b.addEventListener("click", function(){ selectCard(i); });
    hand.appendChild(b);
  });
  var nxt = S.queue[0];
  if (nxt){ $("btNext")._cardId = nxt; $("btNext").src = cardInfo(nxt).img; }
  manaShown = -1; /* mao nova: reavalia o que da para pagar */
  $("btField").classList.toggle("aiming", S.sel >= 0);
}
function selectCard(i){
  if (!S || S.over || S.coachPause) return; /* Ayumi explicando: jogo pausado */
  var c = cardInfo(S.hand[i]);
  if (S.mana < c.custo){
    $("btHint").textContent = "Mana Sakura insuficiente para " + c.nome + " (" + c.custo + ")";
    return;
  }
  S.sel = S.sel === i ? -1 : i;
  if (S.guided){
    if (S.coachStep === 2 && S.sel >= 0){ renderHand(); coachGo(3, S.coachSeen[3]); return; }
    /* deselecionou: volta ao passo da carta sem a aba aparecer de novo */
    if (S.coachStep === 3 && S.sel < 0){ renderHand(); coachGo(2, true); return; }
  }
  /* so troca o destaque: redesenhar a mao a cada toque custava decode
     das artes e fazia a arena pular no aparelho fraco */
  var handEls = $("btHand").children;
  for (var hi = 0; hi < handEls.length; hi++)
    handEls[hi].classList.toggle("sel", hi === S.sel);
  $("btField").classList.toggle("aiming", S.sel >= 0);
  var capOpen = capturedOpen("player", 0) || capturedOpen("player", 1);
  $("btHint").textContent = S.sel >= 0
    ? (c.nome + " · " + window.__battleInfo(c.id, c.classe, c.nivel || 1).resumo +
       (POWER_IDS[c.id] ? " — toque onde quer soltar o poder"
                        : " — toque no seu lado do campo" +
                          (capOpen ? " ou na área liberada" : "") + " para invocar"))
    : "Toque numa carta e depois no seu lado do campo";
}
var manaShown = -1, manaFillShown = -1;
/* Mana Sakura x2: no minuto final (e na prorrogacao) a regeneracao
   dobra para os dois lados -- o que carregava 1, carrega 2 no mesmo
   tempo. Uma regra so, usada no loop, no HUD e no estado de teste. */
function manaDouble(){ return !!(S && (S.time <= 60 || S.overtime)); }
var manaFillEl = null, clockEl = null;
function renderMana(){
  var m = Math.floor(S.mana);
  var step = S.units.length > 14 ? 20 : 50;
  var fill = Math.round(S.mana * step) / (step / 10); /* campo cheio: barra em passos maiores, menos layout */
  if (fill !== manaFillShown){
    manaFillShown = fill;
    (manaFillEl || (manaFillEl = $("btManaFill"))).style.width = fill + "%";
  }
  if (m === manaShown && renderMana._dbl === manaDouble()) return;
  manaShown = m;
  renderMana._dbl = manaDouble();
  $("btMana").classList.toggle("dbl", renderMana._dbl);
  $("btManaNum").textContent = m;
  $("btManaBar").setAttribute("aria-valuenow", m);
  $("btManaLbl").textContent = "Mana Sakura" + (renderMana._dbl ? " ×2" : "") + " " + m + "/10";
  /* cartas que ficaram pagáveis acendem sem redesenhar a mão toda hora */
  var cards = $("btHand").children;
  for (var i=0;i<cards.length;i++)
    cards[i].classList.toggle("no-mana", S.mana < cardInfo(S.hand[i]).custo);
}
var clockShown = -1;
function renderClock(){
  var t = Math.max(0, Math.ceil(S.time));
  if (t === clockShown && renderClock._ot === S.overtime) return;
  clockShown = t; renderClock._ot = S.overtime;
  var ce = clockEl || (clockEl = $("btClock"));
  ce.textContent = Math.floor(t/60) + ":" + ("0" + (t%60)).slice(-2);
  ce.style.color = S.overtime ? "#fb7185" : (t <= 60 ? "#ffb3d1" : "#fff");
}

/* ---------- invocação e poderes ---------- */
/* área de invocação igual ao Clash Royale: cada um invoca no seu lado
   do rio; derrubar a Princesa libera só um pocket PEQUENO naquela
   lane, cerca de 4 tiles depois da margem inimiga (jogador: y 33.5 a
   45.5; inimigo espelhado: 52.5 a 66.5), parando antes de onde a
   Princesa estava e longe do Rei. Só área de colocar carta: a física
   das torres não muda aqui. */
function capturedOpen(side, lane){ /* lane 0 = esquerda, 1 = direita */
  var foe = side === "player" ? "enemy" : "player";
  return !S.towers[foe][lane].alive;
}
/* ponte e rio NAO sao area de invocacao antes de derrubar a Princesa
   daquela lane (igual ao Clash): so o proprio lado, ate a margem.
   Derrubou a Princesa, a ponte daquela lane entra na area liberada.
   Mesmos numeros do rio/ponte da movimentacao (RIVER_TOP/BOT, BRIDGE_X);
   a movimentacao das tropas pela ponte nao muda nada aqui. */
function onBridge(x, y){
  return y >= 44 && y <= 53 &&
    (Math.abs(x - 25) <= 5.5 || Math.abs(x - 75) <= 5.5);
}
function inWater(x, y){
  return y > 45.8 && y < 52.2 && !onBridge(x, y);
}
function canSummon(side, x, y){
  if (x < 4 || x > 96) return false;
  if (S){ for (var si2 = 0; si2 < 2; si2++) for (var ti2 = 0; ti2 < 3; ti2++){ var tt = S.towers[si2 ? "enemy" : "player"][ti2]; if (tt.alive && Math.abs(x - tt.x) <= tt.hs && Math.abs((y - FEET_DY - tt.feetY) * 1.5) <= tt.hsy) return false; } } /* em cima de torre de pe nao invoca */
  /* escombro chapado e chao livre, sem fisica nenhuma: da para
     invocar em cima do quadrado da torre destruida (Princesa ou
     Rei), dos dois lados (o seu e o que voce derrubou) */
  if (S){ for (var si3 = 0; si3 < 2; si3++) for (var ti3 = 0; ti3 < 3; ti3++){ var tr = S.towers[si3 ? "enemy" : "player"][ti3]; if (!tr.alive && Math.abs(x - tr.x) <= tr.hs && Math.abs((y - FEET_DY - tr.feetY) * 1.5) <= tr.hsy) return true; } }
  if (inWater(x, y)) return false; /* na agua nao invoca nunca */
  /* em cima da ponte so depois de derrubar a Princesa daquela lane;
     antes disso cai nas regras de lado abaixo, entao so vale a
     pontinha que ja e o proprio lado, ate a margem do rio */
  if (onBridge(x, y) && capturedOpen(side, x < 50 ? 0 : 1)) return true;
  if (side === "player"){
    if (y >= 52.5 && y <= 94) return true;
    if (y >= 33.5 && y <= 45.5)
      return capturedOpen(side, x < 50 ? 0 : 1);
    return false;
  }
  if (y <= 45.5 && y >= 6) return true;
  if (y >= 52.5 && y <= 66.5)
    return capturedOpen(side, x < 50 ? 0 : 1);
  return false;
}
function renderDeployZones(){
  var l = $("btCapLeft"), r = $("btCapRight");
  if (!l || !r || !S) return;
  l.classList.toggle("open", capturedOpen("player", 0));
  r.classList.toggle("open", capturedOpen("player", 1));
  /* a ponte so acende como area de invocacao na lane ja liberada */
  var bl = $("btBridgeLeft"), br = $("btBridgeRight");
  if (bl) bl.classList.toggle("open", capturedOpen("player", 0));
  if (br) br.classList.toggle("open", capturedOpen("player", 1));
}
/* ---------- comportamento de cada carta: o do HTML antigo ----------
   Classe, velocidade, alcance, ritmo de ataque, área e habilidade (sp)
   copiados do animex_royal_lobby_v12 (CHARS/POWERS/Battle/OpponentAI),
   só convertendo tiles do campo antigo (18x28) para as coordenadas da
   arena nova: 1 tile ≈ 5,5 unidades de dist(). Vida/dano continuam os
   da carta nova (catálogo, nível e raridade). Carta renomeada usa a
   definição do nome antigo; carta sem correspondente no antigo segue a
   estratégia típica da classe dela no código antigo, sem habilidade
   inventada. */
var TILE = 5.5;
var OLD_ALIAS = {daiki:"davi", takeshi:"victor"};
/* [classe, velocidade(tiles/s), alcance(tiles), ataque(s), splash(tiles), habilidade] */
var OLD_DEF = {
  ayumi:["assassino",2.7,1.0,0.9,0,"backstab"], kenji:["guerreiro",1.5,1.1,1.0,0,"furia"],
  sakura:["mago",1.2,5,1.4,1.4,"petalas"], riku:["assassino",2.5,1.0,0.7,0,"esquiva"],
  yuri:["arqueiro",1.4,6,0.9,0,"duplo"], kael:["tanque",1.5,1.2,1.1,0,"impacto"],
  luna:["suporte",1.3,4.5,1.2,0,"cura"], haru:["guerreiro",1.9,1.1,0.8,1.2,"arco"],
  misa:["suporte",1.4,4,1.1,0,"aura"], davi:["suporte",1.3,5,1.2,0,"marca"],
  reina:["mago",1.1,4.5,1.2,0,"necro"], victor:["tanque",0.9,1.2,1.4,0,"muralha"],
  hina:["mago",1.3,4.5,1.0,0,"cadeia"], ryuu:["guerreiro",1.7,1.2,1.0,0,"sangue"],
  nami:["arqueiro",1.3,5.5,1.1,1.2,"explosivo"], sora:["mago",1.3,4.6,1.2,0,"barreira"],
  tetsu:["tanque",1.1,1.2,1.3,0,"provocar"], mika:["suporte",1.3,4.2,1.2,0,"regen"],
  jin:["assassino",2.4,1.1,0.8,0,"veneno"], aoi:["mago",1.1,4.4,1.3,1.2,"magma"],
  kenta:["guerreiro",1.6,1.1,0.95,0,"contra"], yuna:["arqueiro",1.3,6.5,1.0,0,"gelo"],
  kaito:["tanque",1.0,1.2,1.3,0,"drone"], rin:["suporte",1.2,4.6,1.1,0,"ressurgir"],
  zane:["guerreiro",1.7,1.2,0.95,0,"execucao"], akane:["assassino",2.2,1.1,0.9,0,"execucao"],
  ren:["tanque",1.1,1.2,1.25,0,"provocar"], hikari:["suporte",1.3,4.0,1.2,0,"regen"],
  daichi:["tanque",1.0,1.2,1.3,0,"contra"], noa:["mago",1.2,4.8,1.25,0.9,"gelo"],
  shin:["assassino",2.3,1.1,0.85,0,"veneno"], emi:["arqueiro",1.4,6.2,1.0,0,"drone"],
  kira:["guerreiro",1.7,1.2,1.0,0,"barreira"], rei:["guerreiro",1.6,1.3,0.95,0,"ressurgir"],
  tsubaki:["mago",1.2,5.0,1.2,1.2,"magma"],
  esqueleto:["guerreiro",2.0,1.0,0.9,0,null]
};
var OLD_CLASS_DEF = {
  guerreiro:["guerreiro",1.6,1.15,0.95,0,null], assassino:["assassino",2.35,1.05,0.85,0,null],
  mago:["mago",1.25,4.7,1.2,0,null], arqueiro:["arqueiro",1.35,6.0,1.0,0,null],
  tanque:["tanque",1.05,1.2,1.3,0,null], suporte:["suporte",1.3,4.4,1.15,0,null]
};
var CLS_OLD = {"Guerreiro":"guerreiro","Guerreira":"guerreiro","Assassino":"assassino",
  "Assassina":"assassino","Mago":"mago","Maga":"mago","Arqueiro":"arqueiro",
  "Arqueira":"arqueiro","Tanque":"tanque","Curandeira":"suporte","Mestre":"guerreiro"};
function defForCard(id, c){
  var g = (window.__GOD_BATTLE || {})[id];
  if (g) return {cls:g.cls, spd:g.spd, rangeTiles:g.rangeTiles, as:g.as || 1,
    splashTiles:g.splashTiles, sp:g.sp, tipo:g.tipo, movimento:g.movimento,
    alvos:g.alvos};
  var a = OLD_DEF[OLD_ALIAS[id] || id] ||
          OLD_CLASS_DEF[CLS_OLD[c && c.classe] || "guerreiro"];
  return {cls:a[0], spd:a[1], rangeTiles:a[2], as:a[3], splashTiles:a[4], sp:a[5]};
}
function lvMul(lvl){ return 1 + 0.12 * ((lvl || 1) - 1); }

function setHpFill(u){
  if (!u.hpFill) return;
  var w = Math.round(clamp(u.hp / u.maxHp * 100, 0, 100));
  if (u._hpW !== w){ u._hpW = w; u.hpFill.style.width = w + "%"; }
}
function spawnUnit(side, id, x, y, opts){
  opts = opts || {};
  var c = cardInfo(id), st = cardStats(id, c.nivel);
  var def = opts.def || defForCard(id, c);
  var godDef = (window.__GOD_BATTLE || {})[id] || null;
  var mult = side === "enemy" ? S.diff : 1;
  var lvl = opts.lvl || c.nivel || 1;
  var hp = opts.hp != null ? Math.round(opts.hp * mult)
    : godDef ? Math.round(godDef.vida * lvMul(lvl) * mult)
    : Math.max(1, Math.round((st.vida || 800) * mult));
  var visualId = opts.visualId || id; /* tropa sem "@blue/@red": cores próprias, dos dois lados */
  var el = document.createElement("div");
  var sprReady = spriteReady(visualId, side === "player" ? "up" : "down");
  el.className = "bt-unit " + side + (sprReady ? " ready" : "") +
    (godDef ? " god" + (godDef.movimento === "voador" ? " flying" : "") +
      (godDef.tipo === "construcao" ? " building" : "") : "");
  el.innerHTML =
    '<span class="crop"><img decoding="async" src="assets/carta/' + visualId + '.webp" alt=""></span>' +
    '<canvas class="bt-spr" width="96" height="96" aria-hidden="true"></canvas>' +
    '<span class="uhp"><i style="width:100%"></i></span>';
  if (opts.small) el.style.width = "14.6%";
  if (window.__ChibiBaker) window.__ChibiBaker.request(visualId, 1);
  $("btField").appendChild(el);
  var u = {side:side, id:id, nome:opts.nome || c.nome, classe:c.classe, x:x, y:y, px:x, py:y,
    def:def, cls:def.cls, sp:def.sp, lvl:lvl, uid:(S.nextUid = (S.nextUid || 1) + 1),
    hp:hp, maxHp:hp,
    dmg: opts.dmg != null ? Math.round(opts.dmg * mult)
      : godDef ? Math.round(godDef.dano * lvMul(lvl) * mult)
      : Math.round(st.dano * mult),
    god:!!godDef, kind:godDef ? godDef.tipo : "tropa",
    flying:!!godDef && godDef.movimento === "voador",
    building:!!godDef && godDef.tipo === "construcao",
    towerOnly:!!godDef && godDef.alvos === "torres",
    manaT:godDef && godDef.manaGen ? godDef.manaGen.aCada : 0,
    speed:def.spd * TILE, range:def.rangeTiles * TILE, splash:def.splashTiles * TILE,
    cd:0.3, spawnT:0.55, el:el, hpFill:el.querySelector(".uhp i"), alive:true,
    canvas:el.querySelector(".bt-spr"), sprKey:visualId, _ready:sprReady,
    /* estado do código antigo: alvo fixo com reavaliação, escudo,
       atordoamento/congelamento, veneno/queimadura, marca, aura */
    target:null, retarget:0, lockTower:null, shield:0, stun:0, freeze:0,
    poisonT:0, poisonA:0, poisonD:0, burnT:0, burnA:0, burnD:0,
    markT:0, celT:0, auraB:false, hits:0, firstHit:null, execStacks:0,
    revived:false, spT: def.sp === "cura" ? 1 : (def.sp === "necro" ? 3 : 2),
    laneOff:(Math.random()*6-3),
    dir: side === "player" ? "up" : "down", flip:false, moving:false,
    faceX:0, faceY: side === "player" ? -1 : 1,
    atkAt:-9, atkTarget:null, atkDur:0, clock:Math.random() * 2, sprCache:"", deadAt:0,
    wp:null, wpT:0, escapeT:0, escapeX:0, escapeY:0, watchT:0, watchX:null, watchY:null};
  u.ctx = u.canvas.getContext("2d");
  /* voador passa por cima da torre; construcao fica onde foi plantada */
  if (!u.flying && !u.building) resolveTowerOverlap(u);
  S.units.push(u);
  u._gi = S.units.length - 1; gridAdd(u);
  placeUnit(u);
  return u;
}
/* poderes do código antigo (POWERS + castPower/updateSpells):
   Fogo queima em área por 3s, Raio cai 3x atordoando, Teleporte é
   portal de escudo, Vento congela e Celestial cura e acelera */
var OLD_POWER = {
  "fogo-sombrio":{type:"fire", radius:3, dmg:420, tw:0.43, dur:3},
  "raio-divino":{type:"bolt", radius:2.6, dmg:450, tw:0.47, dur:0.9},
  "teleporte":{type:"portal", radius:3.6, dmg:120, tw:0.4, dur:0.6},
  "vento-absoluto":{type:"wind", radius:3.4, dmg:60, tw:0.5, dur:0.8},
  "poder-celestial":{type:"celestial", radius:3.8, dmg:150, tw:0.4, dur:2}
};
/* ---------- informações de batalha da carta (estilo Clash Royale) ----------
   Uma fonte só: os números saem das mesmas definições que a batalha usa
   (OLD_DEF/OLD_CLASS_DEF/OLD_POWER), então a Coleção e a mão em batalha
   mostram exatamente como a carta se move, ataca e conjura. */
var SP_INFO = {
  backstab:["Golpe Sombrio","O primeiro golpe em cada alvo causa 2,5× o dano."],
  furia:["Fúria","Abaixo de 50% de vida, ataca 40% mais rápido."],
  esquiva:["Esquiva Ninja","25% de chance de ignorar qualquer dano recebido."],
  duplo:["Tiro Duplo","A cada 3 ataques, dispara uma segunda flecha."],
  impacto:["Impacto","A cada 3 golpes, atordoa a tropa atingida por 0,7s."],
  cura:["Cura","A cada 2s, cura o aliado mais ferido por perto."],
  aura:["Aura de Batalha","Aliados por perto atacam 25% mais rápido."],
  marca:["Marca","Quem é atingido recebe +30% de dano por 5s."],
  necro:["Necromancia","A cada 7s perto de inimigos, invoca 2 esqueletos."],
  muralha:["Muralha","Perto do alvo ganha escudo e recebe 30% menos dano."],
  cadeia:["Raio em Cadeia","O ataque salta para até 2 inimigos próximos, com metade do dano."],
  sangue:["Sede de Sangue","Cura 35% do dano causado; abaixo de 40% de vida, +25% de dano."],
  explosivo:["Explosão Final","Ao morrer, explode causando dano em área ao redor."],
  barreira:["Barreira","A cada 5s, dá escudo aos aliados por perto."],
  provocar:["Provocação","Inimigos próximos são forçados a atacar esta tropa e ela recebe 15% menos dano."],
  regen:["Regeneração","Aliados por perto recuperam vida aos poucos."],
  veneno:["Veneno","O golpe envenena por 3,5s, causando dano contínuo."],
  magma:["Magma","O golpe incendeia o alvo e quem estiver perto por 2,5s."],
  contra:["Contra-golpe","Devolve 40% do dano recebido ao atacante."],
  gelo:["Congelante","O golpe congela a tropa atingida por 0,45s."],
  drone:["Drone Escudo","Ganha escudo a cada 5s e reflete 25% do dano enquanto ele durar."],
  ressurgir:["Renascimento","Ao cair, renasce uma vez com 45% da vida."],
  execucao:["Execução","+60% de dano em alvos abaixo de 35% de vida; cada abate aumenta o dano."]
};
function fmtTiles(n){ return String(Math.round(n * 100) / 100).replace(".", ","); }
function speedLabel(spd){
  return spd < 1.15 ? "Lenta" : spd < 1.55 ? "Média" : spd <= 2.05 ? "Rápida" : "Muito rápida";
}
window.__battleInfo = function(id, classe, nivel){
  var g = (window.__GOD_BATTLE || {})[id];
  if (g){
    var gm = lvMul(nivel || 1), GL = window.__GOD_LABELS;
    var grows = [
      ["Tipo", GL.tipo[g.tipo]],
      ["Movimento", GL.movimento[g.movimento]],
      ["Alvos", GL.alvos[g.alvos]],
      ["Vida", String(Math.round(g.vida * gm))],
      ["Dano", g.dano ? String(Math.round(g.dano * gm)) : "Não ataca"],
      ["Tempo de ataque", g.as ? fmtTiles(g.as) + "s por golpe" : "—"],
      ["Dano por segundo", g.dano ? String(Math.round(g.dano * gm / g.as)) : "—"],
      ["Velocidade", g.spd ? speedLabel(g.spd) + " (" + fmtTiles(g.spd) + " tiles/s)"
                           : "Fixa (enraizada)"],
      ["Alcance", g.rangeTiles > 2 ? fmtTiles(g.rangeTiles) + " tiles"
                  : g.dano ? "Corpo a corpo" : "—"]
    ];
    if (g.splashTiles > 0)
      grows.push(["Dano em área", "Raio de " + fmtTiles(g.splashTiles) + " tiles (60% nos vizinhos)"]);
    if (g.manaGen)
      grows.push(["Geração", "+" + g.manaGen.quantidade + " de Mana Sakura a cada " +
        g.manaGen.aCada + "s · dura até " + g.duracao + "s"]);
    grows.push(["Habilidade · " + g.habilidade[0], g.habilidade[1]]);
    grows.push(["O que faz", g.faz]);
    grows.push(["Status", g.definido ? "Carta GOD bloqueada · em breve"
      : "Carta GOD bloqueada · em breve · papel provisório a definir"]);
    return {rows:grows, resumo:GL.tipo[g.tipo].toLowerCase() + " · " +
      (g.movimento === "voador" ? "voador" : g.movimento === "fixa" ? "fixa" : "terrestre") +
      " · alvos: " + GL.alvos[g.alvos].toLowerCase()};
  }
  var p = OLD_POWER[id];
  if (p){
    var m = lvMul(nivel || 1);
    var efeito = {
      fire:"Queima a área em 6 pulsos ao longo de 3s.",
      bolt:"3 raios caem na área e atordoam as tropas por 0,6s.",
      portal:"Dano imediato na área e escudo de " + Math.round(380 * m) + " nas suas tropas dentro dela.",
      wind:"Congela as tropas inimigas por 3s e as torres por 2,5s.",
      celestial:"Dano imediato, cura suas tropas na área e elas atacam 20% mais rápido por 6s."
    }[p.type];
    var rows = [
      ["Tipo", "Magia (efeito imediato ao tocar)"],
      ["Raio de efeito", fmtTiles(p.radius) + " tiles"],
      ["Dano total", String(Math.round(p.dmg * m))],
      ["Dano em torres", String(Math.round(p.dmg * p.tw * m))],
      ["Tempo de efeito", fmtTiles(p.dur) + "s"],
      ["Efeito", efeito]
    ];
    return {rows:rows, resumo:"magia · raio " + fmtTiles(p.radius) + " tiles · efeito de " + fmtTiles(p.dur) + "s"};
  }
  var def = defForCard(id, {classe:classe});
  var st = cardStats(id, nivel || 1);
  var ranged = def.rangeTiles > 2;
  var rows = [
    ["Velocidade", speedLabel(def.spd) + " (" + fmtTiles(def.spd) + " tiles/s)"],
    ["Movimento", "Terrestre · avança livre até a torre inimiga"],
    ["Alvos", "Tropas e torres"],
    ["Alcance", ranged ? fmtTiles(def.rangeTiles) + " tiles" : "Corpo a corpo"],
    ["Tempo de ataque", fmtTiles(def.as) + "s por golpe"],
    ["Dano por segundo", String(Math.round(st.dano / def.as))],
    ["Tempo de invocação", "0,55s"]
  ];
  if (ranged) rows.push(["Velocidade do projétil", "12 tiles/s"]);
  if (def.splashTiles > 0)
    rows.push(["Dano em área", "Raio de " + fmtTiles(def.splashTiles) + " tiles (60% nos vizinhos)"]);
  var sp = SP_INFO[def.sp];
  if (sp) rows.push(["Habilidade · " + sp[0], sp[1]]);
  return {rows:rows, resumo:speedLabel(def.spd).toLowerCase() + " · " +
    (ranged ? "alcance " + fmtTiles(def.rangeTiles) + " tiles" : "corpo a corpo") +
    " · ataque a cada " + fmtTiles(def.as) + "s"};
};
/* ===== Efeitos visuais dos poderes (prototipo do Kaiser, melhorado: so visual, nao muda dano nem regra) ===== */
var VFX_CSS = [
 ".vx{position:absolute;pointer-events:none;z-index:10;transform:translate(-50%,-50%)}",
 ".vx-area{aspect-ratio:1;border-radius:50%}",
 ".vx-fire{background:radial-gradient(circle,rgba(255,120,255,.7),rgba(130,20,200,.75) 40%,rgba(25,0,40,.7) 66%,transparent 72%)}",
 ".vx-scorch{z-index:3;background:radial-gradient(circle,rgba(10,0,15,.75),rgba(40,10,50,.5) 50%,transparent 70%)}",
 ".vx-smoke{width:11%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(40,20,55,.75),transparent 68%)}",
 ".vx-screen{position:absolute;inset:0;pointer-events:none;z-index:11;background:#eff6ff}",
 ".vx-leaf{width:3%;aspect-ratio:1.8;border-radius:100% 0 100% 0;background:linear-gradient(90deg,#bbf7d0,#e0f2fe);box-shadow:0 0 6px #7dd3fc}",
 ".vx-beam{width:22%;height:60%;transform-origin:50% 100%;background:linear-gradient(to right,transparent,rgba(254,249,195,.9) 35%,#fff 50%,rgba(254,249,195,.9) 65%,transparent);-webkit-mask:linear-gradient(transparent,#000 45%);mask:linear-gradient(transparent,#000 45%)}",
 ".vx-heal{z-index:12;font:700 15px/1 sans-serif;color:#86efac;text-shadow:0 1px 0 #14532d,0 0 6px #14532d;white-space:nowrap}",
 ".vx-flame{width:9%;aspect-ratio:.6;border-radius:50% 50% 45% 45%/75% 75% 25% 25%;background:linear-gradient(to top,#f0abfc,#9333ea 40%,#1e0533);box-shadow:0 0 14px #c026d3}",
 ".vx-ring{border:3px solid #fff;box-shadow:0 0 14px currentColor,inset 0 0 14px currentColor}",
 ".vx-bolt{width:12%;height:55%;transform:translate(-50%,-100%);filter:drop-shadow(0 0 6px #fde047) drop-shadow(0 0 12px #60a5fa)}",
 ".vx-portal{background:conic-gradient(#22d3ee,#a855f7,#22d3ee,#a855f7,#22d3ee);-webkit-mask:radial-gradient(circle,transparent 30%,#000 55%,transparent 72%);mask:radial-gradient(circle,transparent 30%,#000 55%,transparent 72%)}",
 ".vx-wind{border:4px solid transparent;border-top-color:#e0f7ff;border-right-color:#7dd3fc;filter:drop-shadow(0 0 6px #bae6fd)}",
 ".vx-ice{background:radial-gradient(circle,rgba(186,230,253,.55),rgba(125,211,252,.35) 55%,transparent 72%)}",
 ".vx-light{background:radial-gradient(circle,rgba(255,255,220,.9),rgba(250,204,21,.45) 45%,rgba(244,114,182,.3) 62%,transparent 72%)}",
 ".vx-star{font:700 20px/1 sans-serif;color:#fff7ae;text-shadow:0 0 8px #facc15}",
 ".bt-unit.vx-freeze .bt-spr,.bt-unit.vx-freeze .crop{filter:sepia(1) hue-rotate(160deg) saturate(3) brightness(1.15)}",
 ".bt-unit.vx-freeze::after{content:'';position:absolute;inset:-4% 6%;border-radius:22%;border:2px solid #e0f2fe;background:linear-gradient(135deg,rgba(255,255,255,.55),rgba(125,211,252,.35) 45%,rgba(56,189,248,.45));box-shadow:0 0 9px #7dd3fc}",
 ".bt-unit.vx-stun::after{content:'\\2726 \\2726 \\2726';position:absolute;left:50%;top:-14%;transform:translateX(-50%);color:#fde047;font-size:11px;white-space:nowrap;text-shadow:0 0 5px #f59e0b}",
 ".bt-unit.vx-shield::before{content:'';position:absolute;inset:-6%;border-radius:50%;border:2px solid #67e8f9;background:rgba(103,232,249,.18);box-shadow:0 0 10px #22d3ee}",
 ".bt-unit.vx-cel .bt-spr,.bt-unit.vx-cel .crop{filter:drop-shadow(0 0 5px #fde047) drop-shadow(0 0 9px #f9a8d4)}",
 ".bt-unit.vx-burn .bt-spr,.bt-unit.vx-burn .crop{filter:drop-shadow(0 0 6px #d946ef) brightness(1.1)}",
 ".bt-unit.vx-poison .bt-spr,.bt-unit.vx-poison .crop{filter:drop-shadow(0 0 6px #4ade80) hue-rotate(50deg)}",
 ".vx-core{background:radial-gradient(circle,rgba(255,255,255,.95),rgba(240,171,252,.8) 35%,rgba(192,38,211,.45) 60%,transparent 72%)}",
 ".vx-ember{width:1.6%;aspect-ratio:1;border-radius:50%;background:#f0abfc;box-shadow:0 0 7px #e879f9}",
 ".bt-lite .vx-flame,.bt-lite .vx-leaf,.bt-lite .vx-bolt,.bt-lite .vx-wind{box-shadow:none;filter:none}",
 ".bt-lite .bt-unit.vx-cel .bt-spr,.bt-lite .bt-unit.vx-burn .bt-spr,.bt-lite .bt-unit.vx-poison .bt-spr,.bt-lite .bt-unit.vx-freeze .bt-spr{filter:none}"
].join("\n");
(function(){ var st = document.createElement("style"); st.textContent = VFX_CSS; document.head.appendChild(st); })();

var VX_REDUCED = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
function vx(cls, x, y, size, frames, opt){
  var d = document.createElement("div");
  if ($("btField").querySelectorAll(".vx").length > 56) return d; /* teto: campo cheio nao acumula efeito */
  d.className = "vx " + cls;
  d.style.left = x + "%"; d.style.top = y + "%";
  if (size) d.style.width = size + "%";
  $("btField").appendChild(d);
  if (!d.animate){ setTimeout(function(){ d.remove(); }, opt.duration); return d; }
  var a = d.animate(frames, opt);
  a.onfinish = function(){ d.remove(); };
  return d;
}
function vxT(s, r){ return "translate(-50%,-50%) scale(" + s + ") rotate(" + (r || 0) + "deg)"; }
function vxSpread(sp, fn, n){
  for (var i = 0; i < n; i++){
    var a = i * 2.4, k = Math.sqrt((i + .5) / n) * sp.r * .9;
    fn(sp.x + Math.cos(a) * k, sp.y + Math.sin(a) * k / 1.5, i);
  }
}
/* circulo de impacto no chao e tremor do campo */
function vfxImpact(x, y, size, color){
  vx("vx-area vx-ring", x, y, size, [{opacity:1, transform:vxT(.15)},{opacity:0, transform:vxT(1.25)}], {duration:550}).style.color = color;
}
function vfxShake(px){
  var f = $("btField");
  if (!f.animate || liteLevel >= 2 || VX_REDUCED) return;
  f.animate([{translate:"0 0"},{translate:px+"px "+(-px/2)+"px"},{translate:(-px)+"px "+(px/2)+"px"},{translate:(px/2)+"px 0"},{translate:"0 0"}], {duration:260});
}
function vfxHeal(u, amt){
  if (u.hp >= u.maxHp) return;
  var d = vx("vx-heal", u.x, u.y - 4, 0, [{opacity:0, transform:"translate(-50%,0)"},{opacity:1, offset:.2},{opacity:0, transform:"translate(-50%,-190%)"}], {duration:800});
  d.textContent = "+" + Math.round(amt);
}
function vfxCast(sp){
  var w = sp.r * 2, few = liteLevel >= 1 || VX_REDUCED || (S && S.units.length > 12), min = liteLevel >= 2 || VX_REDUCED;
  vfxImpact(sp.x, sp.y, w, {fire:"#d946ef", bolt:"#fde047", portal:"#22d3ee", wind:"#bae6fd", celestial:"#fde047"}[sp.type]);
  if (sp.type === "fire"){
    vfxShake(4);
    vx("vx-area vx-scorch", sp.x, sp.y, w * 1.05, [{opacity:0},{opacity:1, offset:.1},{opacity:.9, offset:.7},{opacity:0}], {duration:5000});
    vxSpread(sp, function(x, y, i){
      vx("vx-smoke", x, y, 0, [{opacity:0, transform:vxT(.5)},{opacity:.9, transform:"translate(-50%,-130%) scale(1)"},
        {opacity:0, transform:"translate(-50%,-300%) scale(1.8)"}], {duration:1100, delay:200 + i * 260, iterations:2, fill:"backwards"});
    }, min ? 2 : few ? 4 : 7);
    vx("vx-area vx-fire", sp.x, sp.y, w, [{opacity:0, transform:vxT(.3)},{opacity:1, transform:vxT(1), offset:.1},
      {opacity:.8, transform:vxT(.94), offset:.85},{opacity:0, transform:vxT(1.05)}], {duration:3000});
    /* nucleo branco-rosa pulsando: fogo vivo sem multiplicar particula */
    vx("vx-area vx-core", sp.x, sp.y, w * .55, [{opacity:.95, transform:vxT(.82)},{opacity:.55, transform:vxT(1.05)},
      {opacity:.95, transform:vxT(.88)}], {duration:520, iterations:5, easing:"ease-in-out"});
    vxSpread(sp, function(x, y, i){
      vx("vx-ember", x, y, 0, [{opacity:0, transform:vxT(.6)},{opacity:1, offset:.25},
        {opacity:0, transform:"translate(-30%,-420%) scale(.3)"}], {duration:900, delay:i * 130, iterations:3, fill:"backwards"});
    }, min ? 3 : few ? 6 : 10);
    vxSpread(sp, function(x, y, i){
      vx("vx-flame", x, y, 0, [{opacity:0, transform:vxT(.4)},{opacity:1, transform:"translate(-50%,-90%) scale(1.15)"},
        {opacity:0, transform:"translate(-50%,-170%) scale(.5)"}], {duration:600, delay:i * 45, iterations:4, fill:"backwards"});
    }, min ? 5 : few ? 8 : 14);
  } else if (sp.type === "portal"){
    vx("vx-area vx-portal", sp.x, sp.y, w, [{opacity:0, transform:vxT(.1,0)},{opacity:1, transform:vxT(1,220), offset:.3},
      {opacity:1, transform:vxT(1,520), offset:.75},{opacity:0, transform:vxT(.2,720)}], {duration:1300});
    vxSpread(sp, function(x, y, i){
      var d = vx("vx-star", x, y, 0, [{opacity:0, transform:vxT(.3)},{opacity:1, transform:vxT(1.3,90)},{opacity:0, transform:vxT(.3,180)}], {duration:600, delay:i * 60, fill:"backwards"});
      d.textContent = "\u2726"; d.style.color = "#a5f3fc";
    }, min ? 4 : few ? 7 : 12);
  } else if (sp.type === "wind"){
    for (var li = 0; li < (min ? 5 : few ? 9 : 16); li++){
      var a0 = li * 40, rad = 25 + (li % 4) * 14;
      vx("vx-leaf", sp.x, sp.y, 0, [
        {opacity:0, transform:"translate(-50%,-50%) rotate("+a0+"deg) translateX("+rad*.3+"px)"},{opacity:1, offset:.2},
        {opacity:0, transform:"translate(-50%,-50%) rotate("+(a0+540)+"deg) translateX("+rad*1.5+"px)"}], {duration:1300, delay:li * 35, fill:"backwards"});
    }
    vx("vx-area vx-ice", sp.x, sp.y, w, [{opacity:0},{opacity:1, offset:.15},{opacity:.7, offset:.75},{opacity:0}], {duration:1800});
    [1, .72, .46].forEach(function(k, i){
      vx("vx-area vx-wind", sp.x, sp.y, w * k, [{opacity:0, transform:vxT(.5,i * 120)},{opacity:1, transform:vxT(1,i * 120 + 360), offset:.3},
        {opacity:0, transform:vxT(1.1,i * 120 + 900)}], {duration:1100});
    });
  } else if (sp.type === "celestial"){
    vx("vx-beam", sp.x, sp.y, 0, [{opacity:0, transform:"translate(-50%,-100%) scaleX(.2)"},{opacity:1, transform:"translate(-50%,-100%) scaleX(1)", offset:.25},
      {opacity:.8, transform:"translate(-50%,-100%) scaleX(.85)", offset:.65},{opacity:0, transform:"translate(-50%,-100%) scaleX(.1)"}], {duration:1500});
    vx("vx-area vx-light", sp.x, sp.y, w, [{opacity:0, transform:vxT(.4)},{opacity:1, transform:vxT(1), offset:.15},
      {opacity:.75, transform:vxT(.96), offset:.8},{opacity:0, transform:vxT(1.1)}], {duration:2300});
    vxSpread(sp, function(x, y, i){
      var d = vx("vx-star", x, y, 0, [{opacity:0, transform:"translate(-50%,-10%)"},{opacity:1},
        {opacity:0, transform:"translate(-50%,-220%)"}], {duration:900, delay:i * 110, iterations:2, fill:"backwards"});
      d.textContent = "✦";
    }, min ? 4 : few ? 7 : 11);
  }
}
function vfxStrike(x, y){
  vfxShake(7);
  if (liteLevel < 2 && !VX_REDUCED){ var sc = vx("vx-screen", 0, 0, 0, [{opacity:.16},{opacity:0}], {duration:160}); sc.style.transform = "none"; sc.style.left = sc.style.top = ""; }
  var d = vx("vx-bolt", x, y, 0, [{opacity:0},{opacity:1, offset:.1},{opacity:.2, offset:.3},{opacity:1, offset:.45},{opacity:0}], {duration:380});
  d.innerHTML = '<svg viewBox="0 0 40 200" preserveAspectRatio="none" width="100%" height="100%">' +
    '<polyline points="24,0 12,52 27,66 10,122 25,134 20,200" fill="none" stroke="#fde047" stroke-width="7"/>' +
    '<polyline points="24,0 12,52 27,66 10,122 25,134 20,200" fill="none" stroke="#fff" stroke-width="3"/></svg>';
  vx("vx-area vx-ring", x, y, 18, [{opacity:1, transform:vxT(.2)},{opacity:0, transform:vxT(1.2)}], {duration:420}).style.color = "#fde047";
}
/* marca nas tropas o estado que o jogo ja calcula */
function vfxStatus(){
  if (!S || !S.units) return;
  for (var i = 0; i < S.units.length; i++){
    var u = S.units[i]; if (!u.el) continue;
    var k = [u.freeze > 0, u.stun > 0, u.shield > 0, u.celT > 0, u.burnT > 0, u.poisonT > 0];
    var key = k.join();
    if (u._vx === key) continue;
    u._vx = key;
    ["vx-freeze","vx-stun","vx-shield","vx-cel","vx-burn","vx-poison"].forEach(function(c, j){ u.el.classList.toggle(c, k[j]); });
  }
}

function castPower(side, id, x, y){
  var c = cardInfo(id), p = OLD_POWER[id];
  banner(c.nome + "!", 900);
  if (!p) return;
  var m = lvMul(c.nivel) * (side === "enemy" ? S.diff : 1);
  var sp = {type:p.type, side:side, x:x, y:y, t:0, r:p.radius * TILE,
            m:m, dur:p.dur, dmg:p.dmg, tw:p.tw};
  var foe = side === "player" ? "enemy" : "player";
  function hitFoes(k, kt){
    gridEach(sp.x, sp.y, sp.r, function(u){
      if (u.side === foe) hurtUnit(u, sp.dmg * k * m, null);
    });
    S.towers[foe].forEach(function(t){
      if (t.alive && dist({x:t.x, y:t.feetY}, sp) <= sp.r + t.hs)
        hurtTower(t, sp.dmg * sp.tw * kt * m, null);
    });
  }
  sp.hitFoes = hitFoes;
  if (p.type === "portal"){
    hitFoes(1, 1);
    gridEach(sp.x, sp.y, sp.r, function(u){
      if (u.side === side) u.shield = Math.max(u.shield, 380 * m);
    });
  } else if (p.type === "wind"){
    gridEach(sp.x, sp.y, sp.r, function(u){
      if (u.side === foe){ u.freeze = 3; hurtUnit(u, sp.dmg * m, null); }
    });
    S.towers[foe].forEach(function(t){
      if (t.alive && dist({x:t.x, y:t.feetY}, sp) <= sp.r + t.hs){
        t.freeze = 2.5; hurtTower(t, sp.dmg * sp.tw * m, null);
      }
    });
  } else if (p.type === "celestial"){
    hitFoes(1, 1);
    gridEach(sp.x, sp.y, sp.r, function(u){
      if (u.side === side) u.celT = 6;
    });
  }
  vfxCast(sp);
  (S.spells = S.spells || []).push(sp);
}
function spellsStep(dt){
  if (!S.spells || !S.spells.length) return;
  S.spells = S.spells.filter(function(sp){
    var prev = sp.t; sp.t += dt;
    var foe = sp.side === "player" ? "enemy" : "player";
    if (sp.type === "fire"){
      var k = Math.floor(sp.t / 0.5), pk = Math.floor(prev / 0.5);
      if (k > pk && k <= 6){ sp.hitFoes(1/6, 1/6); }
    } else if (sp.type === "bolt"){
      var kb = Math.floor(sp.t / 0.28), pkb = Math.floor(prev / 0.28);
      if (kb > pkb && kb <= 3){
        var a = Math.random() * 6.28,
            r = kb === 1 ? 0 : Math.random() * Math.max(0, sp.r - 1.2 * TILE),
            bx = sp.x + Math.cos(a) * r, by = sp.y + Math.sin(a) * r / 1.5;
        vfxStrike(bx, by);
        gridEach(bx, by, 1.7 * TILE, function(u){
          if (u.side === foe){
            hurtUnit(u, sp.dmg / 3 * sp.m, null); u.stun = Math.max(u.stun, 0.6);
          }
        });
        S.towers[foe].forEach(function(t){
          if (t.alive && dist({x:t.x, y:t.feetY}, {x:bx, y:by}) <= 1.7 * TILE + t.hs)
            hurtTower(t, sp.dmg * sp.tw / 3 * sp.m, null);
        });
      }
    } else if (sp.type === "celestial"){
      var kc = Math.floor(sp.t / 0.5), pkc = Math.floor(prev / 0.5);
      if (kc > pkc && kc <= 4)
        gridEach(sp.x, sp.y, sp.r, function(u){
          if (u.side === sp.side){ vfxHeal(u, 130 * sp.m); healUnit(u, 130 * sp.m); }
        });
    }
    return sp.t < sp.dur + (sp.type === "portal" ? 0.8 : 0.3);
  });
}
var flashPool = [];
function flash(x, y){
  if (liteLevel >= 2 || (S && S.units.length > 14) || (liteLevel >= 1 && S && S.units.length > 10)) return; /* campo cheio: sem flash */
  var d = flashPool.pop();
  if (!d){
    d = document.createElement("div");
    d.className = "bt-flash"; d.style.animation = "none";
  }
  d.style.left = x + "%"; d.style.top = y + "%"; d.style.display = "";
  $("btField").appendChild(d);
  if (d.animate){
    var anim = d.animate(
      [{opacity:1, scale:".4"}, {opacity:0, scale:"1.25"}],
      {duration:450, easing:"ease-out"});
    anim.onfinish = function(){
      d.style.display = "none";
      if (flashPool.length < 8) flashPool.push(d); else d.remove();
    };
  } else {
    setTimeout(function(){ d.style.display = "none";
      if (flashPool.length < 8) flashPool.push(d); }, 450);
  }
}
function playCard(side, handIdx, x, y){
  var hand = side === "player" ? S.hand : S.enemyHand;
  var queue = side === "player" ? S.queue : S.enemyQueue;
  var id = hand[handIdx], c = cardInfo(id);
  if (side === "player"){ S.mana -= c.custo; S.cardsPlayed++; }
  else S.enemyMana -= c.custo;
  hand[handIdx] = queue.shift(); queue.push(id);
  /* a carta que acabou de entrar na mão (e a próxima da fila) já assa
     o boneco agora, para aparecer pronto quando for jogada */
  if (window.__ChibiBaker)
    /* campo cheio: prebake espera (sem "soon"), quem entrou em campo
       continua urgente pelo spawnUnit */
    window.__ChibiBaker.prebake([hand[handIdx], queue[0]].filter(Boolean),
      window.__battleCrowded ? 0 : 1);
  if (POWER_IDS[id]) castPower(side, id, x, y);
  else spawnUnit(side, id, x, y);
  if (side === "player"){ S.sel = -1; renderHand(); renderMana();
    $("btHint").textContent = c.nome + " em campo!";
    if (S.guided) coachOnPlay(); }
}

/* ---------- dano: o pipeline do código antigo (damage/kill/hit) ---------- */
function healUnit(u, amt){
  if (!u.alive) return;
  u.hp = Math.min(u.maxHp, u.hp + amt);
  setHpFill(u);
}
function killUnit(u, src){
  if (src && src.def && src.sp === "execucao")
    src.execStacks = Math.min(5, (src.execStacks || 0) + 1);
  if (u.sp === "ressurgir" && !u.revived){
    u.revived = true; u.hp = Math.round(u.maxHp * 0.45);
    u.shield = 0; u.stun = 0; u.freeze = 0; u.poisonT = 0; u.burnT = 0;
    setHpFill(u);
    flash(u.x, u.y);
    return;
  }
  u.alive = false; u.moving = false; u.deadAt = S.elapsed;
  u.el.classList.add("dying");
  var el = u.el; setTimeout(function(){ if (el.parentNode) el.remove(); }, 480);
  if (u.sp === "explosivo"){
    flash(u.x, u.y);
    gridEach(u.x, u.y, 2.2 * TILE, function(e){
      if (e.side !== u.side)
        hurtUnit(e, 220 * lvMul(u.lvl) * (u.side === "enemy" ? S.diff : 1), u);
    });
  }
}
function hurtUnit(u, amt, src){
  if (!u.alive || S.over) return 0;
  if (u.sp === "esquiva" && Math.random() < 0.25) return 0; /* Esquiva Ninja */
  if (u.sp === "muralha") amt *= 0.7;
  if (u.sp === "provocar") amt *= 0.85;
  if (u.markT > 0) amt *= 1.3;
  if (u.shield > 0){
    var absorbed = Math.min(u.shield, amt);
    u.shield -= absorbed; amt -= absorbed;
  }
  u.hp -= amt;
  if (liteLevel < 2 && S.units.length <= 14){
    if (!u._hitOn){ u._hitOn = true; u.el.classList.add("hit"); }
    u.hitUntil = S.elapsed + 0.13;
  }
  setHpFill(u);
  /* contra-golpe / drone refletem no atacante corpo a corpo ou à distância */
  if (src && src.def && src !== u && src.alive && !src.noReflect && amt > 0){
    if (u.sp === "contra"){
      src.noReflect = 1; hurtUnit(src, amt * 0.4, u); src.noReflect = 0;
    } else if (u.sp === "drone" && u.shield > 0){
      src.noReflect = 1; hurtUnit(src, amt * 0.25, u); src.noReflect = 0;
    }
  }
  if (u.hp <= 0){ u.hp = 0; killUnit(u, src); }
  return amt;
}
function hurtTower(t, dmg, src){
  if (!t.alive || S.over) return 0;
  if (t.side === "player" && S.petShield > 0){
    var absorbed = Math.min(S.petShield, dmg);
    S.petShield -= absorbed; dmg -= absorbed;
    if (dmg <= 0){ banner("Escudo do pet!", 800); return 0; }
  }
  t.hp -= dmg;
  if (S.guided && t.side === "enemy" && !S.coachTowerHit && S.coachStep === 5){
    S.coachTowerHit = true; coachGo(6);
  }
  /* Torre do Rei NAO acorda ao tomar dano: igual ao Clash Royale, ela
     so comeca a atacar depois que uma Princesa (esquerda/direita) cai
     -- quem ativa e o destroyTower da Princesa. */
  if (t.el && liteLevel < 2){
    if (!t._hitOn){ t._hitOn = true; t.el.classList.add("hit"); if (t.towerEl) t.towerEl.classList.add("hit"); }
    t.hitUntil = S.elapsed + 0.24;
  }
  updateTowerHp(t);
  if (t.hp <= 0) destroyTower(t);
  return dmg;
}
/* golpe que acertou (hit do antigo): efeitos da habilidade + splash + cadeia */
function hitTarget(u, t, dmg){
  var dealt = t.isTower ? hurtTower(t, dmg, u) : hurtUnit(t, dmg, u);
  var sp = u.sp;
  if (sp === "veneno" && !t.isTower && t.alive){
    t.poisonT = 3.5; t.poisonA = Math.max(t.poisonA || 0, dmg * 0.22); t.poisonD = 0;
  }
  if (sp === "gelo" && !t.isTower && t.alive) t.freeze = Math.max(t.freeze, 0.45);
  if (sp === "magma"){
    gridEach(t.x, t.y, 2 * TILE, function(e){
      if (e !== t && e.side !== u.side && canHit(u, e)){
        e.burnT = 2.5; e.burnA = Math.max(e.burnA || 0, dmg * 0.15);
      }
    });
    if (!t.isTower && t.alive){
      t.burnT = 2.5; t.burnA = Math.max(t.burnA || 0, dmg * 0.15);
    }
    flash(t.x, t.isTower ? t.feetY : t.y);
  }
  if (sp === "sangue" && dealt > 0) healUnit(u, dealt * 0.35);
  if (sp === "impacto" && u.hits % 3 === 0 && !t.isTower && t.alive)
    t.stun = Math.max(t.stun, 0.7);
  if (sp === "marca" && !t.isTower && t.alive) t.markT = 5;
  if (u.splash > 0){
    gridEach(t.x, t.y, u.splash, function(e){
      if (e !== t && e.side !== u.side && canHit(u, e))
        hurtUnit(e, dmg * 0.6, u);
    });
  }
  if (sp === "cadeia"){
    var alvos = [];
    gridEach(t.x, t.y, 3.2 * TILE, function(e){
      if (e !== t && e.side !== u.side && canHit(u, e)) alvos.push(e);
    });
    alvos.sort(function(a, b){ return a.uid - b.uid; });
    for (var ci = 0; ci < Math.min(2, alvos.length); ci++)
      hurtUnit(alvos[ci], dmg * 0.5, u);
  }
}
function atkInterval(u){
  var a = u.def.as;
  if (u.sp === "furia" && u.hp < u.maxHp * 0.5) a /= 1.4;
  if (u.auraB) a /= 1.25;
  if (u.celT > 0) a /= 1.2;
  return a;
}
function attackUnit(u, t){
  /* nada de bater no vento: sem alvo vivo do outro lado, ainda
     nascendo, ou fora do alcance encostado, nao ataca nem anima */
  if (!u.alive || u.spawnT > 0 || !t || !t.alive || t.side === u.side ||
      (!t.isTower && !canHit(u, t)) ||
      distToTarget(u, t) > attackRange(u, t)){
    u.atkTarget = null;
    return false;
  }
  u.hits++;
  u.atkAt = S.elapsed;
  u.atkTarget = t;
  u.atkDur = Math.max(0.3, Math.min(0.7, (u.def.as || 1) * 0.6));
  /* bateu na torre, travou nela: continua batendo até ela cair,
     mesmo com tropa inimiga atrás dela (lógica do Clash Royale) */
  if (t.isTower) u.lockTower = t;
  var dmg = u.dmg, sp = u.sp;
  if (sp === "backstab" && u.firstHit !== t){ dmg *= 2.5; u.firstHit = t; }
  if (sp === "sangue" && u.hp < u.maxHp * 0.4) dmg *= 1.25;
  if (sp === "execucao"){
    if (t.maxHp && t.hp / t.maxHp < 0.35) dmg *= 1.6;
    dmg *= 1 + 0.2 * Math.min(5, u.execStacks || 0);
  }
  if (u.def.rangeTiles > 2){
    var n = (sp === "duplo" && u.hits % 3 === 0) ? 2 : 1;
    for (var i = 0; i < n; i++) spawnProj(u, t, dmg, 12 * TILE, i * 0.12);
  } else {
    hitTarget(u, t, dmg);
    if (!u._lungeOn){ u._lungeOn = true; u.el.classList.add("lunge"); }
    u.lungeUntil = S.elapsed + 0.12;
  }
  return true;
}
var projPool = [];
function releaseProj(p){
  p.el.style.display = "none";
  if (projPool.length < 40) projPool.push(p.el);
  else if (p.el.parentNode) p.el.remove();
}
function spawnProj(from, target, dmg, speed, delay){
  var el = projPool.pop() || document.createElement("div");
  el.className = "bt-proj " + from.side;
  el.style.display = "";
  $("btField").appendChild(el);
  var fromY = from.isTower ? from.baseB - (from.kind === "rei" ? 10.8 : 8.5) : from.y - 3;
  var p = {x:from.x, y:fromY,
    px:from.x, py:fromY, _tx:null, _ty:null,
    from:from, target:target, dmg:dmg, speed:speed, delay:delay || 0, el:el};
  S.projs.push(p);
  placeProj(p);
}
/* habilidades passivas do antigo (passive): cura, necro, escudos, aura é no passo */
function passiveUnit(u, dt){
  var sp = u.sp;
  if (sp === "mana-sakura" && u.building){
    var g = (window.__GOD_BATTLE || {})[u.id] || {};
    if (g.manaGen){
      u.manaT -= dt;
      if (u.manaT <= 0){
        u.manaT += g.manaGen.aCada;
        if (u.side === "player") S.mana = Math.min(10, S.mana + g.manaGen.quantidade);
        else S.enemyMana = Math.min(10, S.enemyMana + g.manaGen.quantidade);
        flash(u.x, u.y);
      }
    }
    if (g.duracao){
      u.hp -= u.maxHp / g.duracao * dt; /* a arvore seca aos poucos */
      setHpFill(u);
      if (u.hp <= 0){ u.hp = 0; killUnit(u, null); }
    }
    return;
  }
  if (!sp) return;
  var m = lvMul(u.lvl) * (u.side === "enemy" ? S.diff : 1);
  if (sp === "cura"){
    u.spT -= dt;
    if (u.spT <= 0){
      var best = null, br = 1;
      gridEach(u.x, u.y, 4.5 * TILE, function(a){
        if (a !== u && a.side === u.side && !a.building && a.hp < a.maxHp){
          var r = a.hp / a.maxHp;
          if (r < br){ br = r; best = a; }
        }
      });
      if (best){ healUnit(best, 110 * m); flash(best.x, best.y); u.spT = 2; }
      else u.spT = 0.4;
    }
  } else if (sp === "necro"){
    u.spT -= dt;
    if (u.spT <= 0){
      var nearFoe = gridEach(u.x, u.y, 9 * TILE, function(e){
        return e.side !== u.side;
      });
      if (nearFoe || u.target){
        for (var i = 0; i < 2; i++){
          for (var k = 0; k < 12; k++){
            var a = Math.random() * 6.28, r = (1 + Math.random()) * TILE,
                x = clamp(u.x + Math.cos(a) * r, 6, 94),
                y = clamp(u.y + Math.sin(a) * r / 1.5, 6, 94);
            if (!riverBlocked(x, y) && !gridEach(x, y, 0.6 * TILE, function(o){
                  return true; })){
              spawnUnit(u.side, "esqueleto", x, y, {
                nome:"Esqueleto", visualId:u.id, small:true, lvl:u.lvl,
                def:defForCard("esqueleto", null),
                hp:140 * lvMul(u.lvl), dmg:45 * lvMul(u.lvl)});
              break;
            }
          }
        }
        u.spT = 7;
      } else u.spT = 1;
    }
  } else if (sp === "muralha"){
    u.spT -= dt;
    if (u.spT <= 0 && u.target && distToTarget(u, u.target) < 5 * TILE){
      u.shield = Math.max(u.shield, 200 * m); u.spT = 6;
    }
  } else if (sp === "barreira"){
    u.spT -= dt;
    if (u.spT <= 0){
      var any = false;
      gridEach(u.x, u.y, 4 * TILE, function(a){
        if (a.side === u.side && !a.building){
          a.shield = Math.max(a.shield, 120 * m); any = true;
        }
      });
      u.spT = any ? 5 : 0.7;
    }
  } else if (sp === "regen"){
    u.spT -= dt;
    if (u.spT <= 0){
      var anyR = false;
      gridEach(u.x, u.y, 4.2 * TILE, function(a){
        if (a.side === u.side && !a.building && a.hp < a.maxHp){
          healUnit(a, 55 * m); anyR = true;
        }
      });
      u.spT = anyR ? 1.6 : 0.5;
    }
  } else if (sp === "drone"){
    u.spT -= dt;
    if (u.spT <= 0){ u.shield = Math.max(u.shield, 160 * m); u.spT = 5; }
  } else if (sp === "provocar"){
    u.spT -= dt;
    if (u.spT <= 0){
      var anyP = false;
      gridEach(u.x, u.y, 3.4 * TILE, function(e){
        /* provocação não arranca quem já está batendo na torre, quem
           só foca torres (Nerith) nem voador que ela não alcança */
        if (e.side !== u.side && !e.towerOnly && !e.building &&
            canHit(e, u) && !engagedTower(e)){
          e.target = u; e.retarget = 0.6; anyP = true;
        }
      });
      u.spT = anyP ? 1.2 : 0.6;
    }
  }
}
function updateTowerHp(t){
  if (!t.hpEl) return;
  if (!t.hpFill){ t.hpFill = t.hpEl.querySelector(".bar i");
    t.hpNum = t.hpEl.querySelector(".hpnum"); }
  var w = Math.round(clamp(t.hp / t.maxHp * 100, 0, 100) * 2) / 2;
  if (t._hpW !== w){ t._hpW = w; t.hpFill.style.width = w + "%";
    t.hpFill.style.clipPath = w >= 100 ? "none" : ""; }
  var n = Math.max(0, Math.ceil(t.hp));
  if (t.hpNum && t._hpNum !== n){ t._hpNum = n; t.hpNum.textContent = n; }
}
/* coroas de sakura do topo: acende uma por torre derrubada */
function renderCrowns(){
  [["player","btCrownsPlayer","Torres derrubadas por você"],
   ["enemy","btCrownsEnemy","Torres derrubadas pelo inimigo"]].forEach(function(cfg){
    var box = $(cfg[1]); if (!box) return;
    var n = S ? S.crowns[cfg[0]] : 0;
    box.querySelectorAll(".bt-crown").forEach(function(c, i){
      c.classList.toggle("on", i < n);
    });
    box.setAttribute("aria-label", cfg[2] + ": " + n + " de 3");
  });
}
/* torre destruida: o sprite da torre sai e entra o escombro chapado
   no mesmo quadrado da base (sem fisica), com poeira e a coroazinha
   de sakura voando para o topo (o boneco some pela classe .dead) */
function towerDestroyedFx(t, scorer){
  var f = $("btField");
  if (t.towerEl){ t.towerEl.remove(); t.towerEl = null; }
  var rubble = document.createElement("div");
  rubble.className = "bt-rubble" + (t.kind === "rei" ? " king" : "");
  rubble.setAttribute("aria-hidden", "true");
  rubble.style.left = t.x + "%";
  rubble.style.top = t.baseB + "%";
  rubble.innerHTML = '<img decoding="async" draggable="false" alt="" src="assets/torre/escombro-' +
    (S.arenaIdx < 10 ? "0" : "") + S.arenaIdx + '.webp">';
  f.appendChild(rubble);
  var dust = document.createElement("div");
  dust.className = "bt-dust"; dust.setAttribute("aria-hidden", "true");
  dust.style.left = t.x + "%"; dust.style.top = (t.feetY + 2) + "%";
  dust.innerHTML = "<i></i><i></i><i></i><i></i><i></i><i></i>";
  f.appendChild(dust);
  var crown = document.createElement("div");
  crown.className = "bt-fly-crown" + (scorer === "enemy" ? " enemy" : "");
  crown.setAttribute("aria-hidden", "true");
  crown.style.left = t.x + "%"; crown.style.top = (t.feetY - 5) + "%";
  crown.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 17 L4.5 7 L9 11.5 L12 5 L15 11.5 L19.5 7 L21 17 Z" fill="currentColor"/>' +
    '<rect x="3" y="18.4" width="18" height="2.3" rx="1.1" fill="currentColor"/>' +
    '<circle cx="12" cy="13.6" r="2" fill="#fff" opacity=".92"/></svg>';
  f.appendChild(crown);
  f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake");
  setTimeout(function(){ if (dust.parentNode) dust.remove(); }, 1600);
  setTimeout(function(){ if (crown.parentNode) crown.remove(); }, 1600);
  setTimeout(function(){ f.classList.remove("shake"); }, 450);
}
function destroyTower(t){
  t.alive = false; /* física some: escombro é chão livre */
  S.units.forEach(function(u){ u.wp = null; u.lastWp = null; u.avoidT = 0; if (u.target === t){ u.target = null; u.retarget = 0; } if (u.lockTower === t) u.lockTower = null; }); t.hp = 0; updateTowerHp(t);
  if (t.el) t.el.classList.add("dead");
  if (t.hpEl) t.hpEl.classList.add("dead");
  var scorer = t.side === "enemy" ? "player" : "enemy";
  towerDestroyedFx(t, scorer);
  /* torre do meio (Rei) derrubada conta as 3 coroas de uma vez,
     igual ao Clash Royale: nao e so +1 */
  if (t.kind === "rei") S.crowns[scorer] = 3;
  else S.crowns[scorer]++;
  renderCrowns();
  if (t.kind === "rei"){ finish(scorer === "player"); return; }
  S.towers[t.side][2].active = true; /* Princesa caiu: so agora o Rei ataca */
  renderDeployZones(); /* lane da torre caída vira área de invocação */
  banner(t.side === "enemy" ? "Torre derrubada! 👑" : "Perdemos uma torre!", 1300);
  if (t.side === "enemy")
    $("btHint").textContent = "Área liberada na lane — dá para invocar até em cima do escombro!";
  if (S.overtime) finish(S.crowns.player > S.crowns.enemy);
  if (S.guided && !S.over){
    if (t.side === "enemy") coachGo(7);
    else if (!S.coachLostTower){
      S.coachLostTower = true;
      coachSay("Perdemos uma torre! 😱",
        "Sem pânico: <b>defenda a outra lane</b> e contra-ataque. Quem derrubar mais torres vence — e derrubar o <b>Rei</b> vence na hora!",
        "Entendi!");
    }
  }
}

/* ---------- IA adversária V3 (Sakura DEV) ----------
   Base: IA atual do jogo + pontuação de contra/poder da V2 do Kai,
   com os bugs corrigidos: ameaça só perto, alvo é Princesa (não Rei),
   área liberada aproveitada, antiaéreo contra voador e mesma Mana Sakura. */
function aiParams(){
  return S.mode === "tutorial"
    ? {iv:S.guided ? 4.8 : 3.4, push:8.5, err:0.35, power:0.25, defense:0.8}
    : {iv:2.1, push:6.0, err:0.08, power:0.65, defense:1.15};
}
function aiSpot(x, y){
  for (var r = 0; r < 5 * TILE; r += 0.45 * TILE){
    for (var k = 0; k < 10; k++){
      var a = Math.random() * 6.28;
      var px = clamp(x + Math.cos(a) * r, 6, 94);
      var py = clamp(y + Math.sin(a) * r / 1.5, 6, 94);
      if (!canSummon("enemy", px, py) || riverBlocked(px, py) || towerBlocked(px, py)) continue;
      var crowded = gridEach(px, py, 0.8 * TILE, function(){ return true; });
      if (!crowded) return [px, py];
    }
  }
  return null;
}
function aiCls(id){
  return POWER_IDS[id] ? "poder" : defForCard(id, cardInfo(id)).cls;
}
function aiCardRange(id){
  var d = defForCard(id, cardInfo(id));
  return d && d.rangeTiles ? d.rangeTiles : 1;
}
function aiCounterScore(card, threat){
  var s = 0;
  if (threat.flying){
    /* corpo a corpo terrestre não alcança voador: só antiaéreo serve */
    return aiCardRange(card.id) > 2 ? 6 : -10;
  }
  if (threat.cls === "tanque"){
    if (card.cls === "mago") s += 5;
    if (card.cls === "arqueiro") s += 4;
    if (card.cls === "assassino") s += 2;
  } else if (threat.cls === "mago" || threat.cls === "arqueiro"){
    if (card.cls === "assassino") s += 5;
    if (card.cls === "guerreiro") s += 2;
  } else if (threat.cls === "assassino"){
    if (card.cls === "guerreiro") s += 4;
    if (card.cls === "tanque") s += 3;
  } else if (threat.cls === "guerreiro"){
    if (card.cls === "tanque") s += 4;
    if (card.cls === "mago") s += 3;
  }
  if (card.cls === "suporte") s += 0.5;
  return s;
}
function aiThreatScore(unit, towers){
  var d = Math.min.apply(null, towers.map(function(t){
    return dist(unit, {x:t.x, y:t.feetY});
  }));
  var s = 1 / (1 + d / TILE);
  if (unit.cls === "tanque") s *= 1.25;
  if (unit.cls === "assassino") s *= 1.15;
  if (unit.flying) s *= 1.1;
  if (unit.hp < unit.maxHp * 0.25) s *= 0.85;
  return s;
}
function aiTryPower(cards, enemies, P){
  var bestPlay = null;
  cards.forEach(function(o){
    var p = OLD_POWER[o.id];
    if (!p) return;
    var r = p.radius * TILE;
    if (p.type === "fire" || p.type === "bolt" || p.type === "wind"){
      var best = null, bn = 0;
      enemies.forEach(function(u){
        var n = enemies.filter(function(v){ return dist(v, u) <= r * 0.8; }).length +
                (u.maxHp > 900 ? 1 : 0);
        if (n > bn){ bn = n; best = u; }
      });
      if (best && bn >= 2 && S.enemyMana >= cardInfo(o.id).custo + 1){
        if (!bestPlay || bn > bestPlay.score)
          bestPlay = {score:bn, i:o.i, x:best.x, y:best.y};
        return;
      }
      var tw = S.towers.player.slice(0, 2).filter(function(t){
        return t.alive && t.hp < 260;
      })[0];
      if (tw && p.type !== "wind" && !bestPlay)
        bestPlay = {score:1, i:o.i, x:tw.x, y:tw.feetY};
    } else {
      var mine = S.units.filter(function(u){
        return u.alive && u.side === "enemy" && u.target &&
               distToTarget(u, u.target) <= u.range + TILE;
      });
      var bestM = null, bnM = 0;
      mine.forEach(function(u){
        var n = mine.filter(function(v){
          return dist(v, u) <= r * 0.8 &&
                 (p.type === "portal" || v.hp < v.maxHp * 0.7);
        }).length;
        if (n > bnM){ bnM = n; bestM = u; }
      });
      if (bestM && bnM >= 2 && (!bestPlay || bnM > bestPlay.score))
        bestPlay = {score:bnM, i:o.i, x:bestM.x, y:bestM.y};
    }
  });
  if (!bestPlay) return false;
  playCard("enemy", bestPlay.i, bestPlay.x, bestPlay.y);
  return true;
}
function aiStep(dt){
  S.aiThink -= dt;
  if (S.aiThink > 0) return;
  var P = aiParams();
  S.aiThink = P.iv * (0.7 + Math.random() * 0.6);
  var cards = [];
  S.enemyHand.forEach(function(id, i){
    var info = cardInfo(id);
    if (info.custo <= S.enemyMana)
      cards.push({id:id, i:i, cls:aiCls(id), cost:info.custo});
  });
  if (!cards.length) return;
  var enemies = S.units.filter(function(u){ return u.alive && u.side === "player"; });
  var myTowers = S.towers.enemy.filter(function(t){ return t.alive; });
  if (!myTowers.length) return;
  /* ameaça de verdade: perto das torres, não qualquer tropa no mapa */
  var threats = enemies.filter(function(u){
    return u.y < 44.6 || myTowers.some(function(t){
      return dist(u, {x:t.x, y:t.feetY}) < 9 * TILE;
    });
  });
  var powers = cards.filter(function(o){ return o.cls === "poder"; });
  var chars = cards.filter(function(o){ return o.cls !== "poder"; });
  if (threats.length && chars.length){
    var tu = threats.slice().sort(function(a, b){
      return aiThreatScore(b, myTowers) - aiThreatScore(a, myTowers);
    })[0];
    var opts = chars.slice().sort(function(a, b){
      function score(o){
        return aiCounterScore(o, tu) * P.defense / Math.max(1, o.cost) +
               Math.random() * 0.6;
      }
      return score(b) - score(a);
    });
    var o = opts[0];
    if (o && aiCounterScore(o, tu) > -10){
      var ownT = myTowers.slice().sort(function(a, b){
        return dist(tu, {x:a.x, y:a.feetY}) - dist(tu, {x:b.x, y:b.feetY});
      })[0];
      var backLine = o.cls === "mago" || o.cls === "arqueiro" || o.cls === "suporte";
      var backTiles = backLine ? 1.8 : -1.2;
      var sy = ownT.feetY + backTiles * 3.571 +
               (backLine ? 0 : (tu.y - ownT.feetY) * 0.35);
      var s = aiSpot(clamp(tu.x + (ownT.x - tu.x) * 0.4, 6, 94), sy);
      if (s){ playCard("enemy", o.i, s[0], s[1]); return; }
    }
  }
  if (powers.length && Math.random() < P.power && aiTryPower(powers, enemies, P)) return;
  if (!chars.length) return;
  if (Math.random() < P.err && S.enemyMana >= 6){
    var eo = chars[Math.floor(Math.random() * chars.length)];
    var es = aiSpot(6 + Math.random() * 88, 8 + Math.random() * 34);
    if (es) playCard("enemy", eo.i, es[0], es[1]);
    return;
  }
  if (S.enemyMana < P.push && S.time >= 30) return;
  var capLane = capturedOpen("enemy", 0) ? 0 : (capturedOpen("enemy", 1) ? 1 : -1);
  if (capLane >= 0 && Math.random() < 0.7){
    var co = chars[Math.floor(Math.random() * chars.length)];
    var cs = aiSpot((capLane === 0 ? 25 : 75) + (Math.random() * 36 - 18),
                    56 + Math.random() * 9); /* pocket pequeno: y 52.5 a 66.5 */
    if (cs){ playCard("enemy", co.i, cs[0], cs[1]); return; }
  }
  /* alvo: Princesa mais fraca; Rei só quando as duas caíram */
  var princesses = S.towers.player.slice(0, 2).filter(function(t){ return t.alive; });
  var weak = princesses.length
    ? princesses.slice().sort(function(a, b){ return a.hp - b.hp; })[0] : null;
  var front = chars.filter(function(o){
    return o.cls === "tanque" || o.cls === "guerreiro" || o.cls === "assassino";
  });
  var rest = chars.filter(function(o){ return front.indexOf(o) < 0; });
  var wantFront = !S.aiLastFront || S.aiLastFront >= 1 || !rest.length;
  var pick;
  if (wantFront && front.length){
    var byCost = front.slice().sort(function(a, b){ return b.cost - a.cost; });
    pick = Math.random() < 0.6 ? byCost[0] : byCost[byCost.length - 1];
  } else {
    var pool = rest.length ? rest : chars;
    pick = pool[Math.floor(Math.random() * pool.length)];
  }
  S.aiLastFront = front.indexOf(pick) >= 0 ? 1 : 0;
  var laneX = weak ? weak.x : (Math.random() < 0.5 ? 25 : 75);
  var isFront = front.indexOf(pick) >= 0;
  var tx = laneX + (Math.random() * 2.4 - 1.2) * 5.556;
  var ty = isFront ? 42.1
    : (S.mode === "tutorial" ? 17.9 + Math.random() * 15 : 32.9);
  if (S.mode !== "tutorial" && Math.random() < 0.25){
    tx = 11 + Math.random() * 78; ty = 10.7 + Math.random() * 28.6;
  }
  var spot = aiSpot(tx, ty);
  if (spot) playCard("enemy", pick.i, spot[0], spot[1]);
}

/* ---------- pet ao lado do Rei ---------- */
function petStep(dt){
  if (!S.pet) return;
  S.petCd -= dt;
  var fill = S.petCdEl || (S.petCdEl = $("btPetCd"));
  if (fill){
    var w = Math.round(clamp((1 - S.petCd / S.pet.recargaSegundos) * 100, 0, 100));
    if (fill._w !== w){ fill._w = w; fill.style.width = w + "%"; }
  }
  if (S.petCd > 0) return;
  var poder = (S.pet.atributos && S.pet.atributos.Poder) || 60;
  var desc = (S.pet.descricao || "") + " " + (S.pet.habilidade || "");
  var king = S.towers.player[2];
  var foes = S.units.filter(function(u){ return u.side === "enemy" && u.alive; })
                    .sort(function(a,b){ return dist(a,king) - dist(b,king); });
  if (/cura|curativo|heal/i.test(desc)){
    if (king.hp >= king.maxHp && !foes.length) return;
    king.hp = Math.min(king.maxHp, king.hp + poder * 2); updateTowerHp(king);
    S.units.forEach(function(u){
      if (u.side === "player" && u.alive && dist(u,king) < 24){
        u.hp = Math.min(u.maxHp, u.hp + poder);
        setHpFill(u);
      }
    });
    flash(king.x, king.y);
  } else if (/escudo|shield|absorv/i.test(desc)){
    if (!foes.length) return;
    S.petShield = poder * 4; flash(king.x, king.y);
  } else {
    if (!foes.length) return;
    var alvo = foes[0];
    flash(alvo.x, alvo.y);
    S.units.slice().forEach(function(u){
      if (u.side === "enemy" && u.alive && dist(u, alvo) < 13) hurtUnit(u, poder * 2.2);
    });
  }
  S.petCastAt = S.elapsed;
  banner(S.pet.nome + ": " + S.pet.habilidade, 1100);
  S.petCd = S.pet.recargaSegundos;
}

/* ---------- loop ---------- */
function loop(ts){
  if (!S || S.over) return;
  rafId = requestAnimationFrame(loop);
  if (!lastTs){ lastTs = ts; return; }
  if (liteLevel >= 2 && ts - lastTs < 30) return; /* aparelho fraco: batalha a ~30fps, sem mudar mecanica */
  var rawDt = (ts - lastTs) / 1000;
  var dt = Math.min(0.05, rawDt); lastTs = ts;
  frameN++;
  /* adaptacao rapida: se o aparelho nao segura o FPS, entra o modo leve
     (sem filtro/sombra cara, pet mais devagar, bake mais curto). Amostra
     curta e salto direto pro nivel 2 se estiver muito travado. */
  if (frameN > 12 && rawDt < 0.25){ fpsAcc += rawDt; fpsN++; }
  if (fpsN >= 12){
    var fps = fpsN / fpsAcc;
    fpsAcc = 0; fpsN = 0;
    if (fps < 55 && liteLevel < 2){
      liteLevel = fps < 40 ? 2 : liteLevel + 1;
      window.__bakeLite = true;
      $("btField").classList.add("bt-lite");
    }
  }
  var crowded = S.units.length > 12;
  window.__battleCrowded = crowded;
  var liteCls = liteLevel > 0 || S.units.length > 16;
  if (S._liteCls !== liteCls){
    S._liteCls = liteCls;
    if (liteCls) window.__bakeLite = true;
    $("btField").classList.toggle("bt-lite", liteCls);
  }
  if (S.coachPause){ drawSprites(); return; } /* Ayumi falando: batalha pausada (relogio, mana, tropas e IA parados), bonecos visiveis */
  S.elapsed += dt;

  S.time -= dt;
  if (S.time <= 0){
    if (!S.overtime && S.crowns.player === S.crowns.enemy){
      S.overtime = true; S.time = 60;
      banner("Prorrogação! Próxima torre vence", 1800);
      $("btClockLbl").textContent = "Prorrogação";
    } else {
      finish(S.crowns.player > S.crowns.enemy, S.crowns.player === S.crowns.enemy);
      return;
    }
  }
  renderClock();

  /* minuto final: anuncia a Mana Sakura x2 uma vez, igual ao sistema
     antigo, e o rotulo do relogio fica marcando o x2 ate o fim */
  if (!S.mana2xAnnounced && S.time <= 60){
    S.mana2xAnnounced = true;
    banner("Mana Sakura ×2! 🌸", 1800);
    if (!S.overtime) $("btClockLbl").textContent = "Mana ×2";
  }
  var rate = S.manaRate * (manaDouble() ? 2 : 1);
  S.mana = Math.min(10, S.mana + rate * dt);
  S.enemyMana = Math.min(10, S.enemyMana + rate * dt);
  renderMana();

  /* OTIMIZACAO (muita tropa travando no A5): com o campo cheio ou no
     modo leve, a SIMULACAO roda em passo fixo de 30Hz (metade do custo
     de alvo/movimento/separacao) e a tela interpola as posicoes entre
     um passo e outro a 60fps — o movimento continua liso, sem grade e
     sem mudar habilidade/estrategia nenhuma. Campo vazio/aparelho bom:
     simulacao a cada frame, como antes. */
  var halfRate = S.units.length > 10 || liteLevel >= 1;
  if (halfRate){
    simAcc += dt;
    var stepDt = liteLevel >= 2 ? 1 / 20 : 1 / 30;
    if (simAcc >= stepDt){
      var sdt = Math.min(simAcc, stepDt * 2);
      simAcc = Math.min(simAcc - sdt, stepDt); /* descarta atraso: sem espiral */
      snapshotPrev();
      aiStep(sdt); petStep(sdt); unitsStep(sdt);
      towersStep(sdt); projsStep(sdt); spellsStep(sdt); vfxStatus();
    }
    renderAlpha = Math.min(1, simAcc / stepDt);
  } else {
    simAcc = 0; renderAlpha = 1;
    snapshotPrev();
    aiStep(dt); petStep(dt); unitsStep(dt);
    towersStep(dt); projsStep(dt); spellsStep(dt); vfxStatus();
  }
  for (var pi = 0; pi < S.units.length; pi++) placeUnit(S.units[pi]);
  for (var pj = 0; pj < S.projs.length; pj++) placeProj(S.projs[pj]);
  drawSprites();
  /* pet 3D espacado (render WebGL proprio): ~15fps normal, ~7 no
     modo leve/campo cheio, 5 no nivel 2 -- balanco continua visivel */
  if (pet3dMount && frameN % (liteLevel >= 2 ? 20 : (liteLevel || crowded) ? 12 : 6) === 0)
    pet3dMount.frame(S.elapsed, S.petCastAt);
  for (var ui = S.units.length - 1; ui >= 0; ui--){
    var uu = S.units[ui];
    if (!uu.alive && S.elapsed - uu.deadAt >= 0.48) S.units.splice(ui, 1);
  }
}

/* ---------- movimentação livre e estratégia: as do HTML antigo ----------
   pickTarget/updateUnit/moveTo/stepDir/separate do Battle antigo,
   adaptados às coordenadas da arena nova: o boneco anda direto, em
   qualquer ângulo, para o alvo (ou para a ponte, se o rio estiver no
   meio), sem grade e sem curva de direção — passo reto como no antigo,
   deslizando pela margem/parede da torre quando o caminho barra. */
var RIVER_TOP = 45.8, RIVER_BOT = 52.2, BRIDGE_X = [25, 75], BRIDGE_HALF = 5.5;
function riverBlocked(x, y){
  if (y <= RIVER_TOP || y >= RIVER_BOT) return false;
  return Math.abs(x - BRIDGE_X[0]) > BRIDGE_HALF &&
         Math.abs(x - BRIDGE_X[1]) > BRIDGE_HALF;
}
function towerBlocked(x, y){
  for (var si = 0; si < 2; si++){
    var towers = si ? S.towers.enemy : S.towers.player;
    for (var ti = 0; ti < towers.length; ti++){
      var t = towers[ti];
      if (t.alive && Math.abs(x - t.x) <= t.hs &&
          Math.abs((y - FEET_DY - t.feetY) * 1.5) <= t.hsy) return true;
    }
  }
  return false;
}
function blockedAt(x, y){
  return x < 3 || x > 97 || y < 3 || y > 97 ||
         riverBlocked(x, y) || towerBlocked(x, y);
}
/* física da torre de pé: se o caminho reto até o destino cruza a pegada
   de uma torre viva, o boneco contorna pelo canto mais curto (vale
   invocando atrás da própria torre também). Torre destruída não bloqueia:
   passa por cima dos escombros. Coordenadas em espaço dist() (y × 1,5). */
function segHitT(x1, y1, x2, y2, bx1, by1, bx2, by2){
  var dx = x2 - x1, dy = y2 - y1, t0 = 0, t1 = 1, ta, tb;
  if (Math.abs(dx) < 1e-9){ if (x1 < bx1 || x1 > bx2) return -1; }
  else {
    ta = (bx1 - x1) / dx; tb = (bx2 - x1) / dx;
    if (Math.min(ta, tb) > t0) t0 = Math.min(ta, tb);
    if (Math.max(ta, tb) < t1) t1 = Math.max(ta, tb);
    if (t0 > t1) return -1;
  }
  if (Math.abs(dy) < 1e-9){ if (y1 < by1 || y1 > by2) return -1; }
  else {
    ta = (by1 - y1) / dy; tb = (by2 - y1) / dy;
    if (Math.min(ta, tb) > t0) t0 = Math.min(ta, tb);
    if (Math.max(ta, tb) < t1) t1 = Math.max(ta, tb);
    if (t0 > t1) return -1;
  }
  return t1 - t0 > 0.001 ? t0 : -1; /* só encostar na borda não conta */
}
function segHitsBox(x1, y1, x2, y2, bx1, by1, bx2, by2){
  return segHitT(x1, y1, x2, y2, bx1, by1, bx2, by2) >= 0;
}
function avoidPoint(u, gx, gy, skipTower){
  var pad = 0.42 * TILE;
  /* a torre a contornar é a primeira que o caminho cruza: escolhendo
     pela ordem da lista, o boneco mirava o canto de uma torre longe e
     ficava preso na lateral da torre que estava na frente dele */
  var hit = null, hitT = 1e9;
  for (var si = 0; si < 2; si++){
    var towers = si ? S.towers.enemy : S.towers.player;
    for (var ti = 0; ti < towers.length; ti++){
      var t = towers[ti];
      if (!t.alive || t === skipTower) continue; /* escombro é chão livre; a torre alvo da frente não se contorna */
      /* caixa de teste quase igual à pegada real (margem 0,05, menor
         que o ponto de contato de 0,1): com margem grande, o alvo
         encostado na borda da torre ficava "dentro" da caixa e o
         boneco oscilava entre os cantos sem nunca encostar nele */
      var tx = t.hs + 0.05, ty = t.hsy + 0.05;
      var ht = segHitT(u.x, (u.y - FEET_DY) * 1.5, gx, (gy - FEET_DY) * 1.5,
                       t.x - tx, t.feetY * 1.5 - ty, t.x + tx, t.feetY * 1.5 + ty);
      if (ht >= 0 && ht < hitT){ hitT = ht; hit = t; }
    }
  }
  if (!hit) return null;
  var t2 = hit, ex = t2.hs + pad, ey = t2.hsy + pad;
  var tx2 = t2.hs + 0.05, ty2 = t2.hsy + 0.05;
  var bx1 = t2.x - tx2, bx2 = t2.x + tx2;
  var by1 = t2.feetY * 1.5 - ty2, by2 = t2.feetY * 1.5 + ty2;
  /* contorna canto a canto: o canto escolhido precisa ser alcançável
     sem cruzar a torre (atrás dela, primeiro o canto de trás) */
  var best = null, bestCost = 1e9;
  for (var ci = 0; ci < 4; ci++){
    var cx = clamp((ci & 1) ? t2.x + ex : t2.x - ex, 3.4, 96.6);
    var cy = clamp(((ci & 2) ? t2.feetY * 1.5 + ey : t2.feetY * 1.5 - ey) / 1.5 + FEET_DY, 3.4, 96.6);
    if (towerBlocked(cx, cy) || riverBlocked(cx, cy)) continue;
    /* canto recém-alcançado não é escolhido de novo (senão oscila nele);
       canto apenas perto, ainda não alcançado, continua válido */
    if (u.lastWp && (u.lastWpT || 0) < 4){
      var ldx = u.lastWp.x - cx, ldy = (u.lastWp.y - cy) * 1.5;
      if (ldx * ldx + ldy * ldy < 2.56) continue;
    }
    var reach = !segHitsBox(u.x, (u.y - FEET_DY) * 1.5, cx, (cy - FEET_DY) * 1.5, bx1, by1, bx2, by2);
    var clear = !segHitsBox(cx, (cy - FEET_DY) * 1.5, gx, (gy - FEET_DY) * 1.5, bx1, by1, bx2, by2);
    var d1x = cx - u.x, d1y = (cy - u.y) * 1.5;
    var d2x = gx - cx, d2y = (gy - cy) * 1.5;
    var cost = Math.sqrt(d1x * d1x + d1y * d1y) +
               Math.sqrt(d2x * d2x + d2y * d2y) +
               (reach ? 0 : 1000) + (clear ? 0 : 100);
    if (cost < bestCost){ bestCost = cost; best = {x:cx, y:cy}; }
  }
  return best;
}
/* quem nasce dentro da pegada de uma torre viva é empurrado para fora
   pela borda mais perto, nunca fica em cima dela */
function resolveTowerOverlap(u){
  for (var si = 0; si < 2; si++){
    var towers = si ? S.towers.enemy : S.towers.player;
    for (var ti = 0; ti < towers.length; ti++){
      var t = towers[ti];
      if (!t.alive) continue;
      var dx = u.x - t.x, dy = (u.y - FEET_DY - t.feetY) * 1.5;
      if (Math.abs(dx) > t.hs || Math.abs(dy) > t.hsy) continue;
      var px = t.hs - Math.abs(dx), py = t.hsy - Math.abs(dy);
      if (px < py) u.x = t.x + (dx >= 0 ? 1 : -1) * (t.hs + 0.2);
      else u.y = t.feetY + FEET_DY + (dy >= 0 ? 1 : -1) * (t.hsy + 0.2) / 1.5;
      u.x = clamp(u.x, 3, 97); u.y = clamp(u.y, 3, 97);
    }
  }
}
function snapshotPrev(){
  for (var i = 0; i < S.units.length; i++){
    var u = S.units[i]; u.px = u.x; u.py = u.y;
  }
  for (var j = 0; j < S.projs.length; j++){
    var p = S.projs[j]; p.px = p.x; p.py = p.y;
  }
}
function placeUnit(u){
  var a = renderAlpha;
  var rx = u.px + (u.x - u.px) * a, ry = u.py + (u.y - u.py) * a;
  var tx = Math.round(rx * FW2) / 2, ty = Math.round(ry * FH2) / 2;
  if (u._tx !== tx || u._ty !== ty){
    u._tx = tx; u._ty = ty;
    u.el.style.transform = "translate3d(" + tx + "px," + ty +
      "px,0) translate(-50%,-90%)";
  }
  var z = 8 + Math.round(ry / 4) + (u.flying ? 6 : 0); /* ceu por cima */
  if (u._z !== z){ u._z = z; u.el.style.zIndex = z; }
}
function placeProj(p){
  var a = renderAlpha;
  var rx = p.px + (p.x - p.px) * a, ry = p.py + (p.y - p.py) * a;
  var tx = Math.round(rx * FW2) / 2, ty = Math.round(ry * FH2) / 2;
  if (p._tx !== tx || p._ty !== ty){
    p._tx = tx; p._ty = ty;
    p.el.style.transform = "translate3d(" + tx + "px," + ty +
      "px,0) translate(-50%,-50%)";
  }
}
/* quem alcanca o ceu: voador e tropa a distancia (torre sempre acerta).
   Corpo a corpo terrestre nao acerta voador, igual ao Clash Royale. */
function canHit(u, e){
  return !e.flying || u.flying || u.def.rangeTiles > 2;
}
/* distância ao alvo como no antigo: torre é caixa (hs), tropa é ponto */
function distToTarget(u, t){
  if (t.isTower){
    /* do PE do boneco ate a borda desenhada da torre */
    var dx = Math.max(Math.abs(u.x - t.x) - t.hs, 0);
    var dy = Math.max(Math.abs((u.y - FEET_DY - t.feetY) * 1.5) - t.hsy, 0);
    return Math.sqrt(dx * dx + dy * dy);
  }
  return Math.max(0, dist(u, t) - 0.3 * TILE);
}
/* torre em que o boneco já está batendo (no alcance ou já acertou):
   o foco fica nela até cair, sem trocar por tropa atrás da torre */
/* corpo a corpo so bate ENCOSTADO: pe a no maximo 0,35 unidade da
   borda desenhada da torre (0,35% da largura do campo, o pe na
   parede da torre), IGUAL dos dois lados -- nada de bater de
   longe/no vento. Carta a distancia mantem o alcance dela medido
   da mesma borda. Contra tropa, o contato de sempre. */
function attackRange(u, t){
  if (u.def.rangeTiles > 2) return u.range;
  return t && t.isTower ? 0.35 : 0.55 * TILE;
}
function engagedTower(u){
  var t = u.target;
  if (!t || !t.isTower || !t.alive) return null;
  if (u.lockTower === t || distToTarget(u, t) <= attackRange(u, t) + 0.35 * TILE)
    return t;
  return null;
}
/* tropa inimiga escondida atrás de uma torre inimiga de pé: o caminho
   reto até ela cruza a pegada da torre, então ela não puxa o boneco
   para contornar a torre atrás dela — ele segue para a torre */
function behindFoeTower(u, e, foe){
  var x1 = u.x, y1 = (u.y - FEET_DY) * 1.5, dx = e.x - x1, dy = (e.y - FEET_DY) * 1.5 - y1;
  var towers = S.towers[foe];
  for (var i = 0; i < towers.length; i++){
    var t = towers[i];
    if (!t.alive) continue;
    var t0 = 0, t1 = 1, ra, rb, tmp, cy = t.feetY * 1.5;
    if (Math.abs(dx) < 1e-9){
      if (x1 < t.x - t.hs || x1 > t.x + t.hs) continue;
    } else {
      ra = (t.x - t.hs - x1) / dx; rb = (t.x + t.hs - x1) / dx;
      if (ra > rb){ tmp = ra; ra = rb; rb = tmp; }
      if (ra > t0) t0 = ra;
      if (rb < t1) t1 = rb;
      if (t0 > t1) continue;
    }
    if (Math.abs(dy) < 1e-9){
      if (y1 < cy - t.hsy || y1 > cy + t.hsy) continue;
    } else {
      ra = (cy - t.hsy - y1) / dy; rb = (cy + t.hsy - y1) / dy;
      if (ra > rb){ tmp = ra; ra = rb; rb = tmp; }
      if (ra > t0) t0 = ra;
      if (rb < t1) t1 = rb;
      if (t0 > t1) continue;
    }
    if (t1 - t0 > 0.001 && t1 < 0.999) return true;
  }
  return false;
}
function pickTarget(u){
  if (u.building) return null; /* construcao enraizada nao escolhe alvo */
  var foe = u.side === "player" ? "enemy" : "player";
  var locked = engagedTower(u);
  if (locked) return locked;
  var best = null, bs = 1e9;
  /* Nerith: alvo so torres — ignora tropas, construcoes e provocacao,
     e travada na torre que esta batendo (engagedTower/lockTower) ela
     nao troca para outra ate aquela cair */
  if (!u.towerOnly){
    var aggro = Math.max(u.def.rangeTiles + 1.5, 5) * TILE;
    /* provocação atrai o foco de quem está perto; inimigo no alcance de
       aggro com preferência de classe do antigo: assassino caça
       mago/arqueiro/suporte; à distância evita assassino. Construcao
       inimiga no alcance tambem vira alvo, como no Clash Royale.
       Só vizinhos da grade, não o campo inteiro. */
    var taunt = null, td = 1e9;
    gridEach(u.x, u.y, aggro + 1.5 * TILE, function(e){
      if (e.side === u.side) return;
      if (!canHit(u, e)) return; /* corpo a corpo nao alcanca voador */
      var d = dist(u, e);
      if (d > aggro && e.sp !== "provocar") return;
      if (behindFoeTower(u, e, foe)) return; /* atrás da torre não puxa */
      if (e.sp === "provocar" && d < td){ td = d; taunt = e; }
      if (d > aggro) return;
      var sc = d;
      if (!e.building){
        if (u.cls === "assassino" &&
            (e.cls === "mago" || e.cls === "arqueiro" || e.cls === "suporte"))
          sc -= 2.5 * TILE;
        if ((u.cls === "mago" || u.cls === "arqueiro") && e.cls === "assassino")
          sc -= 1.5 * TILE;
        if (u.cls === "suporte" && e.cls === "assassino") sc -= 1 * TILE;
      }
      if (sc < bs){ bs = sc; best = e; }
    });
    if (taunt) return taunt;
    if (best) return best;
    /* defender as próprias torres: inimigo perto delas vira alvo.
       A lista de ameacas de cada lado e montada 4x/s no unitsStep. */
    var ameacas = u.side === "player" ? S.threatsP : S.threatsE;
    if (ameacas) for (var ai2 = 0; ai2 < ameacas.length; ai2++){
      var e = ameacas[ai2];
      if (!e.alive || e.building || !canHit(u, e)) continue;
      /* quem já está no lado inimigo não volta atravessando a arena
         inteira para defender: continua empurrando a lane dele */
      if ((e.y - 50) * (u.y - 50) < 0) continue;
      var ddx = e.x - u.x, ddy = (e.y - u.y) * 1.5;
      var d2 = ddx * ddx + ddy * ddy;
      if (d2 > 100 * TILE * TILE) continue;
      var d = Math.sqrt(d2);
      if (d < bs){ bs = d; best = e; }
    }
    if (best) return best;
  }
  /* senão a torre inimiga mais perto, como no Clash Royale: a do meio
     (Rei) só vira alvo depois que uma das laterais cai — antes disso
     o boneco vai sempre para uma Princesa, nunca direto no Rei */
  var bt = null; bs = 1e9;
  var kingOpen = !S.towers[foe][0].alive || !S.towers[foe][1].alive;
  S.towers[foe].forEach(function(t){
    if (!t.alive) return;
    if (t.kind === "rei" && !kingOpen) return;
    var sc = distToTarget(u, t);
    if (sc < bs){ bs = sc; bt = t; }
  });
  return bt;
}
/* virada do corpo: a direção sai do deslocamento real (pickDir do
   antigo), mas o corpo fica mais na vertical — na diagonal ele vira só
   um pouco (downDiag/upDiag, ~35°), e só fica de lado inteiro quando o
   andar é quase só horizontal. A direção suaviza para não trocar de
   pose de uma vez a cada passo. */
function faceAngle(u, dx, dy){
  var len = Math.sqrt(dx * dx + dy * dy);
  if (len < 0.001) return;
  dx /= len; dy /= len;
  var turn = 1; /* corpo segue a direção verdadeira do passo */
  u.faceX += (dx - u.faceX) * turn;
  u.faceY += (dy - u.faceY) * turn;
  var fx = u.faceX, fy = u.faceY;
  /* 360 graus: 12 orientacoes assadas (frente, diagonal ~29, diagonal
     aberta ~60, lado, e o espelho de cada uma, ate as costas). O corpo
     usa a pose mais perto do angulo real do passo, para todos os
     lados -- limites no meio do caminho entre uma pose e outra. */
  var ratio = Math.abs(fx) / Math.max(0.08, Math.abs(fy));
  if (ratio < 0.26){
    u.dir = fy < 0 ? "up" : "down"; u.flip = false;
  } else if (ratio < 0.98){
    u.dir = fy < 0 ? "upDiag" : "downDiag"; u.flip = fx < 0;
  } else if (ratio < 3.7){
    u.dir = fy < 0 ? "upSide" : "downSide"; u.flip = fx < 0;
  } else {
    u.dir = "side"; u.flip = fx < 0;
  }
}
/* passo reto em qualquer ângulo (stepDir do antigo): se barra no rio
   fora da ponte ou na parede da torre, desliza pelo eixo livre; se os
   dois eixos barram (canto entre torre e margem), tenta o deslize
   tangencial em vez de ficar preso no lugar */
function stepDir(u, gx, gy, dt){
  if (u.flying){
    var fdx = gx - u.x, fdy = (gy - u.y) * 1.5;
    var fd = Math.sqrt(fdx * fdx + fdy * fdy);
    if (fd < 0.1) return;
    var fstep = Math.min(u.speed * dt, fd), fox = u.x, foy = u.y;
    u.x = clamp(u.x + fdx / fd * fstep, 3, 97);
    u.y = clamp(u.y + fdy / 1.5 / fd * fstep, 3, 97);
    u.moving = true;
    faceAngle(u, u.x - fox, (u.y - foy) * 1.5);
    return;
  }
  if (u.escapeT > 0){
    u.escapeT = Math.max(0, u.escapeT - dt);
    gx = u.x + u.escapeX * 9;
    gy = u.y + u.escapeY * 9 / 1.5;
  }
  var dx = gx - u.x, dy = (gy - u.y) * 1.5;
  var d = Math.sqrt(dx * dx + dy * dy);
  if (d < 0.1) return;
  var step = Math.min(u.speed * dt, d);
  var nx = u.x + dx / d * step;
  var ny = u.y + dy / 1.5 / d * step;
  var ox = u.x, oy = u.y;
  if (blockedAt(u.x, u.y) && !blockedAt(nx, ny)){ u.x = nx; u.y = ny; }
  else if (!blockedAt(nx, ny)){ u.x = nx; u.y = ny; }
  else if (!blockedAt(nx, u.y)){ u.x = nx; }
  else if (!blockedAt(u.x, ny)){ u.y = ny; }
  else if (riverBlocked(u.x, u.y)){
    /* já caiu na água: deixa sair rumo à ponte mais perto */
    var bx = Math.abs(u.x - BRIDGE_X[0]) < Math.abs(u.x - BRIDGE_X[1])
      ? BRIDGE_X[0] : BRIDGE_X[1];
    if (Math.abs(nx - bx) < Math.abs(u.x - bx)){ u.x = nx; u.y = ny; }
  } else {
    var base = Math.atan2(dy, dx), bestA = null, bestD = 1e9;
    [0.9, -0.9, 1.7, -1.7, 2.6, -2.6].forEach(function(off){
      var a = base + off;
      var tx2 = u.x + Math.cos(a) * step, ty2 = u.y + Math.sin(a) * step / 1.5;
      if (blockedAt(tx2, ty2)) return;
      var dd = dist({x:tx2, y:ty2}, {x:gx, y:gy});
      if (dd < bestD){ bestD = dd; bestA = {x:tx2, y:ty2}; }
    });
    if (bestA){ u.x = bestA.x; u.y = bestA.y; }
  }
  u.moving = true;
  faceAngle(u, u.x - ox, (u.y - oy) * 1.5);
}
/* destino dentro da pegada de uma torre viva (alvo encostado nela):
   mira a borda mais perto, fora da torre, em vez de tentar atravessar */
function clampGoalOutsideTowers(gx, gy){
  for (var si = 0; si < 2; si++){
    var towers = si ? S.towers.enemy : S.towers.player;
    for (var ti = 0; ti < towers.length; ti++){
      var t = towers[ti];
      if (!t.alive) continue;
      var dx = gx - t.x, dy = (gy - FEET_DY - t.feetY) * 1.5;
      if (Math.abs(dx) > t.hs || Math.abs(dy) > t.hsy) continue;
      if (t.hs - Math.abs(dx) < t.hsy - Math.abs(dy))
        gx = t.x + (dx >= 0 ? 1 : -1) * (t.hs + 0.45);
      else
        gy = t.feetY + FEET_DY + (dy >= 0 ? 1 : -1) * (t.hsy + 0.45) / 1.5;
    }
  }
  _goal.x = clamp(gx, 3, 97); _goal.y = clamp(gy, 3, 97);
  return _goal;
}
var _goal = {x:0, y:0};
function stepToward(u, gx, gy, dt, skipTower){
  var g = clampGoalOutsideTowers(gx, gy);
  gx = g.x; gy = g.y;
  /* compromisso com o canto escolhido: sem isso o boneco trocava de
     canto a cada passo na lateral da torre e ficava oscilando preso.
     Só solta o canto ao chegar nele, ao liberar o caminho reto ou ao
     demorar demais (alvo mudou de lado). */
  if (u.lastWp) u.lastWpT = (u.lastWpT || 0) + dt;
  u.avoidT = (u.avoidT || 0) - dt;
  if (u.wp){
    u.wpT = (u.wpT || 0) + dt;
    var wdx = u.wp.x - u.x, wdy = (u.wp.y - u.y) * 1.5;
    if (wdx * wdx + wdy * wdy < 0.64){
      u.lastWp = u.wp; u.lastWpT = 0; u.wp = null; u.avoidT = 0;
    } else if (u.wpT > 7)
      u.wp = null;
    else if (u.avoidT <= 0){
      u.avoidT = 0.14 + (u.uid % 4) * 0.02;
      if (!avoidPoint(u, gx, gy, skipTower)) u.wp = null;
      else { stepDir(u, u.wp.x, u.wp.y, dt); return; }
    } else { stepDir(u, u.wp.x, u.wp.y, dt); return; }
  }
  if (!u.wp && u.avoidT <= 0){
    u.avoidT = 0.1 + (u.uid % 5) * 0.015;
    var wp = avoidPoint(u, gx, gy, skipTower);
    if (wp){ u.wp = wp; u.wpT = 0; stepDir(u, wp.x, wp.y, dt); return; }
  }
  stepDir(u, u.wp ? u.wp.x : gx, u.wp ? u.wp.y : gy, dt);
}
function stepTo(u, gx, gy, dt, skipTower){
  if (u.flying){ stepDir(u, gx, gy, dt); return; } /* pelo ceu, sem ponte */
  /* travessia com compromisso: quem está na faixa do rio continua até
     sair pela margem do lado do destino. Sem isso, ao passar do meio
     do rio o boneco mirava direto o alvo, saía da ponte pela lateral,
     deslizava na beira da água e ficava preso oscilando ali. */
  var goalSide = gy < 50 ? -1 : 1;
  var unitSide = u.y <= RIVER_TOP ? -1 : u.y >= RIVER_BOT ? 1 : 0;
  if (unitSide !== goalSide || riverBlocked(u.x, u.y)){
    var entryY = goalSide < 0 ? RIVER_BOT + 3 : RIVER_TOP - 3;
    var exitY = goalSide < 0 ? RIVER_TOP - 3 : RIVER_BOT + 3;
    var best = null, bestCost = 1e9;
    BRIDGE_X.forEach(function(bx){
      var cost = dist(u, {x:bx, y:entryY}) + dist({x:bx, y:exitY}, {x:gx, y:gy});
      if (cost < bestCost){ bestCost = cost; best = bx; }
    });
    var laneX = best + u.laneOff;
    var aligned = Math.abs(u.x - best) <= BRIDGE_HALF - 0.5;
    var nearEntry = dist(u, {x:laneX, y:entryY}) < 3.5;
    if (unitSide !== 0 && !aligned && !nearEntry && !riverBlocked(u.x, u.y))
      stepToward(u, laneX, entryY, dt);
    else
      stepToward(u, laneX, exitY, dt);
    return;
  }
  stepToward(u, gx, gy, dt, skipTower);
}
/* frente da torre = borda voltada para o rio (de onde o atacante
   vem): torre do jogador encara para cima (-1), a do inimigo para
   baixo (+1). Retorna esse sinal se o pe do boneco ainda esta alem
   do plano da borda da frente, ou 0 se ele ja esta no nivel da
   torre (de lado) ou atras dela. */
function towerFront(u, t){
  var front = t.side === "player" ? -1 : 1;
  var frontY = t.feetY + front * t.hsy / 1.5;
  return ((u.y - FEET_DY) - frontY) * front > 0 ? front : 0;
}
function moveToTarget(u, t, dt){
  var gx, gy;
  if (t.isTower){
    /* corpo a corpo mira o pe encostado na borda (0,1 fora dela,
       dentro do alcance de contato de 0,35); a distancia para no
       alcance dela, medido da mesma borda */
    var off = u.def.rangeTiles <= 2 ? 0.1 : Math.max(0.2 * TILE, u.range * 0.5) + 0.45 * TILE;
    var front = towerFront(u, t);
    if (front){
      /* vindo pela frente, ataca pela FRENTE: encosta na borda da
         frente no ponto mais perto de onde ja esta -- o x dele,
         so limitado a face da frente sem chegar no canto -- e
         anda reto ate ela, estilo Clash. Nada de slot lateral:
         o destino antigo era u.x + deslocamento fixo por uid, um
         alvo que andava junto com o boneco, entao ele perseguia
         esse ponto de lado ate parar no canto/lateral da torre
         para bater. A torre alvo tambem nao vira obstaculo a
         contornar (skipTower): o deslize do stepDir resolve o
         canto sem mandar o boneco dar a volta pela lateral. */
      gx = clamp(u.x, t.x - t.hs + 1.2, t.x + t.hs - 1.2);
      gy = t.feetY + front * (t.hsy + off) / 1.5 + FEET_DY;
      stepTo(u, gx, gy, dt, t);
      return;
    }
    /* ja passou da frente (de lado no nivel da torre ou atras
       dela): borda mais perto de onde ele esta, sem voltar
       contornando a torre para a frente */
    var fy = u.y - FEET_DY;
    var cx = clamp(u.x, t.x - t.hs, t.x + t.hs);
    var cy = clamp(fy, t.feetY - t.hsy / 1.5, t.feetY + t.hsy / 1.5);
    var dx = u.x - cx, dy = (fy - cy) * 1.5;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    gx = cx + dx / len * off;
    gy = cy + dy / 1.5 / len * off + FEET_DY;
  } else {
    gx = t.x + ((u.uid % 5) - 2) * 0.35 * TILE; gy = t.y;
  }
  stepTo(u, gx, gy, dt);
}
function supportFollow(u, dt){
  u.followT = (u.followT || 0) - dt;
  if (u.followT <= 0 || !u.followAlly || !u.followAlly.alive){
    u.followT = 0.25;
    var best = null, bd = 1e9;
    for (var i = 0; i < S.units.length; i++){
      var a = S.units[i];
      if (a === u || !a.alive || a.side !== u.side || a.building || a.cls === "suporte") continue;
      var dx = a.x - u.x, dy = (a.y - u.y) * 1.5;
      var d = dx * dx + dy * dy;
      if (d < bd){ bd = d; best = a; }
    }
    u.followAlly = best;
  }
  var ally = u.followAlly;
  if (ally && ally.alive){
    var adx = ally.x - u.x, ady = (ally.y - u.y) * 1.5;
    if (adx * adx + ady * ady > 4.84 * TILE * TILE)
      stepTo(u, ally.x, ally.y + (u.side === "player" ? 4.3 : -4.3), dt);
  }
}
/* grade espacial: com muita tropa em campo, separação/aura/alvo/passiva
   só olham os vizinhos da grade, não todas as unidades (O(n²) -> O(n)) */
var GRID_CELL = 11, gridBuckets = {}, gridKeys = [];
function gridBuild(){
  for (var ki = 0; ki < gridKeys.length; ki++)
    gridBuckets[gridKeys[ki]].length = 0;
  gridKeys.length = 0;
  for (var i = 0; i < S.units.length; i++){
    var u = S.units[i];
    u._gi = i;
    if (!u.alive) continue;
    var key = Math.floor(u.x / GRID_CELL) + Math.floor(u.y * 1.5 / GRID_CELL) * 64;
    var b = gridBuckets[key];
    if (!b){ b = []; gridBuckets[key] = b; }
    if (!b.length) gridKeys.push(key);
    b.push(u);
  }
}
function gridAdd(u){
  var key = Math.floor(u.x / GRID_CELL) + Math.floor(u.y * 1.5 / GRID_CELL) * 64;
  var b = gridBuckets[key];
  if (!b){ b = []; gridBuckets[key] = b; }
  if (!b.length && gridKeys.indexOf(key) < 0) gridKeys.push(key);
  b.push(u);
}
function gridEach(x, y, r, fn){
  var cy = y * 1.5, r2 = r * r;
  var x0 = Math.floor((x - r) / GRID_CELL), x1 = Math.floor((x + r) / GRID_CELL);
  var y0 = Math.floor((cy - r) / GRID_CELL), y1 = Math.floor((cy + r) / GRID_CELL);
  for (var gy = y0; gy <= y1; gy++) for (var gx = x0; gx <= x1; gx++){
    var b = gridBuckets[gx + gy * 64];
    if (!b) continue;
    for (var i = 0; i < b.length; i++){
      var u = b[i], dx = u.x - x, dy = (u.y - y) * 1.5;
      if (u.alive && dx * dx + dy * dy <= r2 && fn(u)) return true;
    }
  }
  return false;
}
function unitsStep(dt){
  gridBuild();
  /* ameacas perto das torres de cada lado (defesa do pickTarget):
     montada 4x por segundo, nao a cada retarget de cada tropa */
  S.threatT = (S.threatT || 0) - dt;
  if (S.threatT <= 0){
    S.threatT = 0.25;
    if (!S.threatsP){ S.threatsP = []; S.threatsE = []; }
    S.threatsP.length = 0; S.threatsE.length = 0;
    for (var thi = 0; thi < S.units.length; thi++){
      var th = S.units[thi];
      if (!th.alive || th.building) continue;
      var foeSide = th.side === "player" ? "enemy" : "player";
      var tws = S.towers[foeSide];
      for (var tti = 0; tti < tws.length; tti++){
        var tw = tws[tti];
        if (!tw.alive) continue;
        var tdx = th.x - tw.x, tdy = (th.y - tw.feetY) * 1.5;
        if (tdx * tdx + tdy * tdy < 72.25 * TILE * TILE){
          (foeSide === "player" ? S.threatsP : S.threatsE).push(th);
          break;
        }
      }
    }
  }
  /* aura (Misa): aliados perto atacam 25% mais rápido */
  for (var aui = 0; aui < S.units.length; aui++) S.units[aui].auraB = false;
  for (var auj = 0; auj < S.units.length; auj++){
    var au = S.units[auj];
    if (!au.alive || au.sp !== "aura") continue;
    gridEach(au.x, au.y, 4 * TILE, function(a){
      if (a.side === au.side && !a.building) a.auraB = true;
    });
  }
  var unitCount = S.units.length;
  for (var uidx = 0; uidx < unitCount; uidx++){
    var u = S.units[uidx];
    if (!u || !u.alive) continue;
    u.moving = false;
    if (u.spawnT > 0){ u.spawnT -= dt; u.atkTarget = null; continue; }
    u.markT = Math.max(0, u.markT - dt);
    u.celT = Math.max(0, u.celT - dt);
    if (u.poisonT > 0){
      u.poisonT -= dt; u.poisonD += dt;
      if (u.poisonD >= 0.5){ u.poisonD -= 0.5; hurtUnit(u, u.poisonA, null); }
      if (!u.alive) continue;
    }
    if (u.burnT > 0){
      u.burnT -= dt; u.burnD += dt;
      if (u.burnD >= 0.4){ u.burnD -= 0.4; hurtUnit(u, u.burnA, null); }
      if (!u.alive) continue;
    }
    if (u.stun > 0){ u.stun -= dt; continue; }
    if (u.freeze > 0){ u.freeze -= dt; continue; }
    passiveUnit(u, dt);
    if (u.building) continue; /* enraizada: gera Mana, nao anda nem ataca */
    u.cd = Math.max(0, u.cd - dt);
    u.retarget -= dt;
    if (u.retarget <= 0 || !u.target || !u.target.alive){
      u.target = pickTarget(u);
      u.retarget = (S.units.length > 18 ? 0.55 : 0.3) + Math.random() * 0.15;
    }
    var t = u.target;
    if (!t || !t.alive){ supportFollow(u, dt); continue; }
    var inRange = distToTarget(u, t) <= attackRange(u, t);
    /* corpo a corpo que veio pela frente mas encostou no canto da
       torre (chegando na diagonal): nao para para bater do canto/
       lateral -- anda mais um pouquinho, deslizando pela borda,
       ate a face da frente (moveToTarget mira esse ponto) */
    if (inRange && t.isTower && u.def.rangeTiles <= 2 &&
        towerFront(u, t) && Math.abs(u.x - t.x) > t.hs - 1.1)
      inRange = false; /* limiar 1,1 < recuo 1,2 do ponto da frente: quem ja chegou nele ataca */
    if (inRange){
      u.watchT = 0; u.watchX = u.x; u.watchY = u.y; u.wp = null;
      faceAngle(u, t.x - u.x, ((t.isTower ? t.feetY : t.y) - u.y) * 1.5);
      if (u.cd <= 0){
        if (attackUnit(u, t)) u.cd = atkInterval(u);
        else u.cd = Math.max(u.cd, 0.05);
      }
      continue;
    }
    moveToTarget(u, t, dt);
    if (u.flying) continue; /* pelo ceu nao fica preso em torre/ponte */
    /* rede de segurança: querendo andar mas sem sair do lugar (preso na
       lateral da torre, no canto da ponte, no meio da multidão), sai
       de lado contornando a torre mais perto por meio segundo */
    u.watchT += dt;
    if (u.watchT >= 0.8){
      if (u.watchX != null && u.escapeT <= 0 &&
          dist(u, {x:u.watchX, y:u.watchY}) < 0.45){
        var gx2 = t.x - u.x, gy2 = ((t.isTower ? t.feetY : t.y) - u.y) * 1.5;
        var gl = Math.sqrt(gx2 * gx2 + gy2 * gy2) || 1;
        gx2 /= gl; gy2 /= gl;
        var nt = null, nd = 1e9;
        ["player", "enemy"].forEach(function(side){
          S.towers[side].forEach(function(tw){
            if (!tw.alive) return;
            var dd = dist(u, {x:tw.x, y:tw.feetY});
            if (dd < nd){ nd = dd; nt = tw; }
          });
        });
        var ax = 0, ay = 0;
        if (nt && nd < nt.hs + 4 * TILE){
          ax = u.x - nt.x; ay = (u.y - nt.feetY) * 1.5;
          var al = Math.sqrt(ax * ax + ay * ay) || 1;
          ax /= al; ay /= al;
        }
        var tx3 = -gy2, ty3 = gx2;
        if (tx3 * ax + ty3 * ay < 0){ tx3 = -tx3; ty3 = -ty3; }
        if (u.y > RIVER_TOP && u.y < RIVER_BOT){
          /* preso na ponte/beira do rio: sai pelo meio da ponte rumo
             à margem do alvo, nunca de lado para dentro da água */
          var bx2 = Math.abs(u.x - BRIDGE_X[0]) < Math.abs(u.x - BRIDGE_X[1])
            ? BRIDGE_X[0] : BRIDGE_X[1];
          tx3 = clamp(bx2 - u.x, -1, 1) * 0.7;
          ty3 = gy2 >= 0 ? 1 : -1;
          ax = 0; ay = 0;
        }
        var ex = tx3 + ax * 0.6, ey = ty3 + ay * 0.6;
        var el2 = Math.sqrt(ex * ex + ey * ey) || 1;
        u.escapeX = ex / el2; u.escapeY = ey / el2;
        u.escapeT = 0.5; u.wp = null;
      }
      u.watchT = 0; u.watchX = u.x; u.watchY = u.y;
    }
  }
  separateUnits();
  /* corpo acompanha o deslocamento real depois dos empurrões: nunca
     andar para frente virado para trás */
  for (var fi = 0; fi < S.units.length; fi++){
    var fu = S.units[fi];
    if (fu.alive && fu.moving)
      faceAngle(fu, fu.x - fu.px, (fu.y - fu.py) * 1.5);
  }
}
/* separação do antigo: massa por classe e por estar parado atacando */
var sepScratch = [];
function separateUnits(){
  var U = sepScratch; U.length = 0;
  S.units.forEach(function(u){ if (u.alive) U.push(u); });
  var min = 0.82 * TILE;
  for (var i = 0; i < U.length; i++){
    var a = U[i];
    var ma = a.building ? 1e9
      : (a.cls === "tanque" ? 3 : 1) * (a.target && !a.moving ? 5 : 1);
    gridEach(a.x, a.y, min + 1, function(b){
      if (b._gi <= a._gi || !b.alive) return;
      if (!!a.flying !== !!b.flying) return; /* ceu e chao nao se empurram */
      if (a.building && b.building) return;
      var dx = b.x - a.x, dy = (b.y - a.y) * 1.5;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d >= min) return;
      if (d < 0.01){
        dx = Math.random() - 0.5; dy = Math.random() - 0.5;
        d = Math.sqrt(dx * dx + dy * dy) || 1;
      }
      var push = min - d;
      var mb = b.building ? 1e9
        : (b.cls === "tanque" ? 3 : 1) * (b.target && !b.moving ? 5 : 1);
      var fa = mb / (ma + mb), fb = ma / (ma + mb);
      dx /= d; dy /= d;
      var ax = clamp(a.x - dx * push * fa, 3, 97);
      var ay = clamp(a.y - dy / 1.5 * push * fa, 3, 97);
      var bx = clamp(b.x + dx * push * fb, 3, 97);
      var by = clamp(b.y + dy / 1.5 * push * fb, 3, 97);
      if (!a.building && !(a.target && a.target.isTower && !a.moving) && (a.flying || !blockedAt(ax, ay))){ a.x = ax; a.y = ay; }
      if (!b.building && !(b.target && b.target.isTower && !b.moving) && (b.flying || !blockedAt(bx, by))){ b.x = bx; b.y = by; }
    });
  }
  /* quem caiu numa célula bloqueada sai pela borda mais perto, sem
     teleporte: torre empurra para fora da pegada, rio devolve para a
     margem ou para a ponte mais perto (nunca joga para o outro lado).
     Voador e construcao ficam onde estao: ceu e raiz nao tem bloqueio. */
  U.forEach(function(u){
    if (u.flying || u.building){
      u.x = clamp(u.x, 3, 97); u.y = clamp(u.y, 3, 97);
      return;
    }
    if (riverBlocked(u.x, u.y)){
      var bx = Math.abs(u.x - BRIDGE_X[0]) < Math.abs(u.x - BRIDGE_X[1])
        ? BRIDGE_X[0] : BRIDGE_X[1];
      var toBridge = Math.abs(u.x - bx) - (BRIDGE_HALF - 0.5);
      var toTop = (u.y - (RIVER_TOP - 0.4)) * 1.5;
      var toBot = ((RIVER_BOT + 0.4) - u.y) * 1.5;
      if (toBridge <= toTop && toBridge <= toBot)
        u.x = bx + (u.x >= bx ? 1 : -1) * (BRIDGE_HALF - 0.5);
      else if (toTop < toBot) u.y = RIVER_TOP - 0.4;
      else u.y = RIVER_BOT + 0.4;
    }
    resolveTowerOverlap(u);
    u.x = clamp(u.x, 3, 97); u.y = clamp(u.y, 3, 97);
  });
}
function towersStep(dt){
  ["player", "enemy"].forEach(function(side){
    S.towers[side].forEach(function(t){
      if (!t.alive || !t.active) return;
      if (t.freeze > 0){ t.freeze -= dt; return; }
      t.cd -= dt;
      if (t.cd > 0) return;
      var foe = side === "player" ? "enemy" : "player";
      var near = null, nd = 1e9;
      gridEach(t.x, t.feetY, t.range, function(u){
        if (u.side === foe){
          var ddx = u.x - t.x, ddy = (u.y - t.feetY) * 1.5;
          var d = ddx * ddx + ddy * ddy;
          if (d < nd){ nd = d; near = u; }
        }
      });
      if (!near){ t.cd = 0.15; return; }
      t.cd = t.as; t.atkAt = S.elapsed; t.atkTarget = near;
      spawnProj(t, near, t.dmg, 14 * TILE, 0);
    });
  });
}
function projsStep(dt){
  var w = 0;
  for (var i = 0; i < S.projs.length; i++){
    var p = S.projs[i];
    if (p.delay > 0){ p.delay -= dt; S.projs[w++] = p; continue; }
    if (!p.target.alive || (p.from && !p.from.alive && !p.from.isTower)){
      releaseProj(p); continue;
    }
    var tx = p.target.x;
    var ty = p.target.isTower ? p.target.baseB - (p.target.kind === "rei" ? 8.5 : 6.4) : p.target.y - 2;
    var dx = tx - p.x, dy = (ty - p.y) * 1.5;
    var len = Math.sqrt(dx * dx + dy * dy);
    var step = p.speed * dt;
    if (len <= step + 0.2 * TILE){
      if (p.from.isTower) hurtUnit(p.target, p.dmg, p.from);
      else hitTarget(p.from, p.target, p.dmg);
      releaseProj(p); continue;
    }
    p.x += dx / len * step;
    p.y += dy / 1.5 / len * step;
    S.projs[w++] = p;
  }
  S.projs.length = w;
}

/* ---------- bonecos 3D em campo: toca os quadros do ChibiBaker ---------- */
function drawSprite(e, anim, dir, flip){
  var sheet = (window.__chibiSheets || {})[e.sprKey];
  if (!sheet || (sheet.cfg && sheet.cfg.failed)){
    if ((window.__ChibiBaker && window.__ChibiBaker.failed()) ||
        (sheet && sheet.cfg && sheet.cfg.failed)){
      /* sem WebGL: volta a foto (so agora carrega a arte), nunca some */
      var cimg = e.el.querySelector(".crop img");
      if (cimg && !cimg.getAttribute("src") && cimg.getAttribute("data-crop-src"))
        cimg.src = cimg.getAttribute("data-crop-src");
      e.el.classList.remove("ready");
      e.el.classList.add("fallback");
    }
    return;
  }
  var cfg = sheet.cfg, a = cfg.anims[anim] || cfg.anims.idle;
  var readyOk = e._rSheet === sheet && e._rAnim === anim && e._rDir === dir
    ? e._rOk : null;
  if (readyOk === null){
    readyOk = !!cfg.ready[dir + "/" + anim];
    e._rSheet = sheet; e._rAnim = anim; e._rDir = dir; e._rOk = readyOk;
    /* folha ainda assando: nao guarda o "nao" por muito tempo */
    if (!readyOk) e._rSheet = null;
  }
  if (!readyOk){
    /* diagonal ainda assando: usa frente/costas da mesma orientação.
       Se nem ela assou, mantém a silhueta — nunca mostra o boneco
       virado para o lado errado (suas torres são de costas). */
    var vert = (dir.indexOf("up") === 0 || (dir === "side" && e.faceY < 0)) ? "up" : "down";
    var diag = vert === "up" ? "upDiag" : "downDiag";
    var chain = dir === "side" ? [diag, vert] : [vert, diag];
    var found = null;
    for (var ci = 0; ci < chain.length; ci++)
      if (cfg.ready[chain[ci] + "/" + anim]){ found = chain[ci]; break; }
    if (found) dir = found;
    else {
      if (cfg.ready[dir + "/idle"]) found = dir;
      else for (var cj = 0; cj < chain.length; cj++)
        if (cfg.ready[chain[cj] + "/idle"]){ found = chain[cj]; break; }
      if (found){ dir = found; anim = "idle"; a = cfg.anims.idle; }
    }
    if (!found) {
      if (e.sprCache){ e.sprCache = ""; e.ctx.clearRect(0, 0, 96, 96);
        e._ready = false; e.el.classList.remove("ready"); }
      return;
    }
  }
  var row = typeof a.rows === "number" ? a.rows
    : (a.rows[dir] != null ? a.rows[dir] : a.rows.down);
  var t = S.elapsed + e.clock, frame;
  if (anim === "attack")
    frame = Math.min(a.frames - 1, Math.floor((S.elapsed - e.atkAt) * a.fps));
  else if (anim === "die")
    frame = Math.min(a.frames - 1, Math.floor((S.elapsed - e.deadAt) / 0.48 * a.frames));
  else frame = Math.floor(t * a.fps) % a.frames; /* velocidade normal sempre: o escalonamento ja alivia o desenho */
  var key = anim + dir + frame + (flip ? "f" : "");
  if (e.sprCache === key) return;
  e.sprCache = key;
  var F = cfg.frameW, g = e.ctx;
  g.clearRect(0, 0, 96, 96);
  g.save();
  if (flip){ g.translate(96, 0); g.scale(-1, 1); }
  g.drawImage(sheet.img, frame * F, row * F, F, F, 0, 0, 96, 96);
  g.restore();
  if (!e._ready){ e._ready = true; e.el.classList.add("ready"); }
}
var SIDES = ["enemy", "player"];
function drawSprites(){
  for (var si = 0; si < 2; si++){
    var side = SIDES[si], towers = S.towers[side];
    for (var ti = 0; ti < towers.length; ti++){
      var t = towers[ti];
      if (!t.el) continue;
      if (t._hitOn && S.elapsed >= t.hitUntil){
        t._hitOn = false; t.el.classList.remove("hit");
        if (t.towerEl) t.towerEl.classList.remove("hit");
      }
      var atk = S.elapsed - t.atkAt < 0.6 && !!t.atkTarget;
      /* suas torres de costas para você, viradas para o inimigo;
         as do inimigo de frente para você */
      drawSprite(t, atk ? "attack" : "idle", side === "player" ? "up" : "down", false);
    }
  }
  /* sem escalonamento de desenho: toda tropa desenha todo frame
     (drawSprite ja sai cedo se o quadro nao mudou). Escalonar fazia
     boneco recem-invocado ficar invisivel esperando a vez. */
  for (var ui = 0; ui < S.units.length; ui++){
    var u = S.units[ui];
    if (u._hitOn && S.elapsed >= u.hitUntil){
      u._hitOn = false; u.el.classList.remove("hit");
    }
    if (u._lungeOn && S.elapsed >= u.lungeUntil){
      u._lungeOn = false; u.el.classList.remove("lunge");
    }
    if (!u.alive){ drawSprite(u, "die", "down", false); continue; }
    /* braco so mexe com alvo valido encostado/no alcance: alvo morreu,
       saiu do alcance ou ainda esta nascendo = volta pra walk/idle */
    var atk2 = u.spawnT <= 0 && u.atkTarget &&
      S.elapsed - u.atkAt < (u.atkDur || 0.6) &&
      (!u.atkTarget.alive ||
       distToTarget(u, u.atkTarget) <= attackRange(u, u.atkTarget) + 0.15);
    if (!atk2 && u.atkTarget && S.elapsed - u.atkAt >= (u.atkDur || 0.6))
      u.atkTarget = null;
    drawSprite(u, atk2 ? "attack" : (u.moving ? "walk" : "idle"), u.dir, u.flip);
  }
}

/* ---------- fim da batalha e recompensas ---------- */
/* Bau da vitoria: alem do premio da trilha (trofeus/Ryos/XP), TODA
   vitoria entrega um bau pra abrir -- o sorteio (porcentagens
   internas, que NAO aparecem em nenhuma tela do jogo) decide so
   QUAL bau vem. Bau de raridade maior e bem mais dificil; arena
   mais alta melhora um pouco as chances.
   Pesos por faixa de arena [comum, raro, epico, lendario, especial]: */
var WIN_CHEST_WEIGHTS = [
  { ate:2,  pesos:[72, 22, 5, 0.8, 0.2] },
  { ate:5,  pesos:[55, 32, 10, 2.5, 0.5] },
  { ate:8,  pesos:[38, 38, 18, 5, 1] },
  { ate:10, pesos:[25, 38, 26, 9, 2] }
];
var WIN_CHEST_IDS = ["comum", "raro", "epico", "lendario", "especial"];
var WIN_CHEST_NAMES = { comum:"Baú Comum", raro:"Baú Raro", epico:"Baú Épico",
  lendario:"Baú Lendário", especial:"Baú Especial" };
function rollWinChest(arenaIdx){
  /* sempre vem um bau na vitoria: o sorteio e so da raridade */
  var faixa = WIN_CHEST_WEIGHTS[WIN_CHEST_WEIGHTS.length - 1];
  for (var i = 0; i < WIN_CHEST_WEIGHTS.length; i++)
    if (arenaIdx <= WIN_CHEST_WEIGHTS[i].ate){ faixa = WIN_CHEST_WEIGHTS[i]; break; }
  var total = 0, j;
  for (j = 0; j < faixa.pesos.length; j++) total += faixa.pesos[j];
  var r = Math.random() * total;
  for (j = 0; j < faixa.pesos.length; j++){
    r -= faixa.pesos[j];
    if (r < 0) return WIN_CHEST_IDS[j];
  }
  return "comum";
}
/* sorteia a raridade e coloca o bau no lobby pra abrir; chip mostra
   o resultado sem porcentagem. Espacos do lobby lotados nao fazem o
   jogador perder o bau: ele abre ao voltar pro lobby. */
function grantWinChest(chip){
  var chestId = rollWinChest(S.arenaIdx || 1);
  var slot = window.__placeChestInLobby ? window.__placeChestInLobby(chestId) : -1;
  if (slot >= 0)
    chip("assets/bau-" + chestId + ".webp",
      WIN_CHEST_NAMES[chestId] + " ganho — toque pra abrir no lobby 🎉");
  else if (S && !S.pendingChestOpen){
    S.pendingChestOpen = {id:chestId,
      title:WIN_CHEST_NAMES[chestId] + " da vitória! 🎉"};
    chip("assets/bau-" + chestId + ".webp",
      WIN_CHEST_NAMES[chestId] + " ganho — abre ao voltar pro lobby 🎉");
  } else {
    if (window.__addWallet) window.__addWallet(100, 0);
    chip("assets/ryo.webp", WIN_CHEST_NAMES[chestId] + " cheio: +100 Ryōs");
  }
}
function finish(won, draw){
  if (!S || S.over) return;
  if (S.guided && won){
    window.__guidedTutorialDone = true;
    if (window.__SAVE) window.__SAVE.markDirty();
  }
  S.over = true; stopLoop(); coachHide();
  var crownsP = S.crowns.player, crownsE = S.crowns.enemy;
  var rewards = [];
  function chip(img, txt){ rewards.push({img:img, txt:txt}); }

  if (!S.rewardsApplied){
    S.rewardsApplied = true;
    /* tutorial inicial (guiado) e partida a parte: nao alimenta
       estatisticas, missoes nem conquistas */
    if (!S.guided && window.__recordBattleResult)
      window.__recordBattleResult({win: draw ? null : won,
        towersDestroyed:crownsP, cardsPlayed:S.cardsPlayed});

    if (S.mode === "tutorial" && S.guided){
      /* tutorial inicial: fora dos marcos, fora da trilha, SEM
         recompensa -- sem marco, sem XP, sem Ryos, sem bau e sem
         Bau Alpha (escondido no codigo para uma aba futura). Vencer
         so fecha o tutorial; perder, tenta de novo pelo BATALHAR. */
      chip(null, won
        ? "🌸 Tutorial inicial concluído — a trilha da Academia começa no lobby"
        : "🌸 Tutorial inicial — tenta de novo pelo BATALHAR no lobby");
    } else if (S.mode === "tutorial"){
      if (won && window.__completeTutorialLevel){
        var r = window.__completeTutorialLevel();
        chip("assets/ryo.webp", "+" + fmt(r.reward.ryo || 0) + " Ryōs");
        chip(null, "⭐ +" + fmt(r.reward.xp || 0) + " XP");
        if (r.reward.chest){
          S.pendingChestOpen = {id:r.reward.chest,
            title:"Baú Comum · trilha do tutorial fechada!"};
          chip("assets/bau-" + r.reward.chest + ".webp", "Baú Comum");
        } else chip(null, "Marco " + r.marco + "/" + r.total + " da trilha ✓");
        if (r.reward.banner)
          chip("assets/banners/banner-boas-vindas.webp", "Banner de Boas-Vindas 🌸");
        /* vitoria na trilha tambem ganha bau pra abrir, menos no marco
           que ja entrega bau (o ultimo = Comum). O Bau Alpha nao entra
           aqui: fica escondido no codigo para uma aba futura. */
        if (!r.reward.chest) grantWinChest(chip);
      } else {
        if (window.__addWallet) window.__addWallet(20, 0);
        if (window.__addXp) window.__addXp(10, {silent:true});
        chip("assets/ryo.webp", "+20 Ryōs"); chip(null, "⭐ +10 XP");
      }
    } else if (S.mode === "campaign" && S.stage){
      var st = S.stage;
      if (won){
        var lostTower = S.towers.player.some(function(t){ return !t.alive; });
        var stars = 1 + (crownsP >= 2 ? 1 : 0) + (!lostTower ? 1 : 0);
        var jaFeita = window.__campaignStageDone ? window.__campaignStageDone(st.id) > 0 : false;
        if (window.__completeCampaignStage) window.__completeCampaignStage(st.id, stars);
        var coins = jaFeita ? Math.round(st.reward.coins * 0.3) : st.reward.coins;
        var xp = jaFeita ? Math.round(st.reward.xp * 0.3) : st.reward.xp;
        if (window.__addWallet) window.__addWallet(coins, jaFeita ? 0 : st.reward.gems);
        if (window.__addXp) window.__addXp(xp, {silent:true});
        chip(null, "⭐".repeat(stars) + " " + stars + "/3 estrelas");
        chip("assets/ryo.webp", "+" + fmt(coins) + " Ryōs");
        chip(null, "⭐ +" + fmt(xp) + " XP");
        if (!jaFeita && st.reward.gems) chip("assets/cristal.webp", "+" + st.reward.gems + " Cristais");
        if (!jaFeita && st.unlockCard && window.__grantCard){
          var g = window.__grantCard(st.unlockCard, 1);
          if (g) chip("assets/carta/" + st.unlockCard + ".webp",
            "Carta: " + (window.__CARD_NAME||{})[st.unlockCard]);
        }
        if (!jaFeita && st.reward.chest){
          var slotC = window.__placeChestInLobby ? window.__placeChestInLobby(st.reward.chest) : -1;
          if (slotC >= 0) chip("assets/bau-" + st.reward.chest + ".webp", "Baú no lobby");
          else { if (window.__addWallet) window.__addWallet(120, 0);
                 chip("assets/ryo.webp", "Baú cheio: +120 Ryōs"); }
        }
        grantWinChest(chip); /* vitoria tambem sorteia um bau, alem da fase */
      } else {
        if (window.__addWallet) window.__addWallet(25, 0);
        if (window.__addXp) window.__addXp(12, {silent:true});
        chip("assets/ryo.webp", "+25 Ryōs"); chip(null, "⭐ +12 XP");
      }
    } else {
      var pl = window.__player ? window.__player() : {trofeus:0};
      var delta = draw ? 0 : won ? 24 + crownsP * 3 : -18;
      if (window.__setTrophies) window.__setTrophies(pl.trofeus + delta);
      var ryo = won ? 60 + S.arenaIdx * 15 + crownsP * 10 : 25;
      var xpA = won ? 30 : 12;
      if (window.__addWallet) window.__addWallet(ryo, 0);
      if (window.__addXp) window.__addXp(xpA, {silent:true});
      if (delta) chip(null, "🏆 " + (delta > 0 ? "+" : "") + delta + " troféus");
      chip("assets/ryo.webp", "+" + fmt(ryo) + " Ryōs");
      chip(null, "⭐ +" + xpA + " XP");
      if (won) grantWinChest(chip); /* alem da trilha: sorteio de bau */
    }
  }

  $("btResultTitle").textContent = S.guided && won ? "Tutorial concluído! 🎉"
    : draw ? "Empate!" : won ? "Vitória! 🎉" : "Derrota";
  $("btCrowns").textContent = "👑".repeat(Math.max(0,crownsP)) + "·" + "👑".repeat(Math.max(0,crownsE));
  $("btResultSub").textContent = S.mode === "campaign"
    ? (won ? "Fase concluída na " + S.arenaNome : "Tente de novo — monte o baralho na Coleção")
    : S.mode === "tutorial"
      ? (S.guided
          ? (won ? "Você já sabe batalhar, guerreiro! 🌸 Agora é a trilha da Academia, no lobby"
                 : "Quase! Tenta de novo — a Ayumi acredita em você")
          : (won ? "Marco da trilha coletado na Academia" : "A IA da Academia venceu desta vez"))
      : (won ? "Você venceu na " + S.arenaNome : "Boa luta na " + S.arenaNome);
  $("btRewards").innerHTML = rewards.map(function(r){
    return "<span>" + (r.img ? '<img src="' + r.img + '" alt="">' : "") + r.txt + "</span>";
  }).join("");
  setTimeout(function(){ $("btResult").classList.add("open"); $("btBack").focus({ preventScroll:true }); }, 650);
  banner(draw ? "Empate!" : won ? "Vitória! 👑" : "Derrota", 1400);
}
function closeBattle(){
  stopLoop(); coachHide();
  var pending = S && S.pendingChestOpen;
  S = null; clearField();
  var el = $("battle");
  el.classList.remove("open"); el.setAttribute("aria-hidden","true");
  document.body.classList.remove("battle-open");
  if (window.__ChibiBaker) window.__ChibiBaker.resume();
  /* sub do BATALHAR acompanha: tutorial inicial feito/pulado vira
     marco 1 da trilha (a aba de boas-vindas/Bau Alpha segue escondida
     no codigo, para uma aba futura -- nada abre ela aqui) */
  if (window.__renderLobby) window.__renderLobby();
  if (pending && window.__openChest)
    setTimeout(function(){ window.__openChest(pending.id, {once:true, title:pending.title}); }, 250);
}


/* ---------- apresentacao da Ayumi no tutorial guiado (Noob) ----------
   Roteiro estilo Clash Royale: objetivo -> Mana Sakura -> escolher
   carta -> invocar no seu lado -> avancar/defender -> bater na torre
   -> torre derrubada libera area -> Torre do Rei.
   Regra da aba: enquanto ela esta na tela a batalha fica PAUSADA
   (relogio, mana, tropas e IA congelados). Terminou de explicar,
   ela SOME -- no botao "Entendi!" ou sozinha depois de alguns
   segundos -- e so ai o jogo volta a andar. Nunca fica por cima
   da batalha atrapalhando quem esta jogando. */
function coachClearGlow(){
  var m = document.querySelector(".bt-mana");
  if (m) m.classList.remove("coach-glow");
  $("btCoachSpot").classList.remove("show");
}
/* fecha a aba de vez (pular tutorial, fim da batalha): sem retomar
   roteiro nenhum e sem deixar destaque no campo */
function coachHide(){
  coachClearGlow();
  $("btCoach").classList.remove("show");
  clearTimeout(coachHide._t);
  coachSay._onDone = null;
  if (S) S.coachPause = false;
}
/* terminou de explicar: a aba some e o jogo despausa. Os destaques
   da acao (carta brilhando, circulo no campo) ficam, guiando o
   jogador sem a aba na frente. */
function coachDismiss(){
  if (!$("btCoach").classList.contains("show")) return;
  $("btCoach").classList.remove("show");
  clearTimeout(coachHide._t);
  if (S) S.coachPause = false;
  var done = coachSay._onDone;
  coachSay._onDone = null;
  if (done) done();
}
/* espera de roteiro que so conta com o jogo andando: se outra fala
   da Ayumi pausar a batalha no meio, espera ela sumir */
function coachLater(fn, ms){
  setTimeout(function(){
    if (!S || !S.guided || S.over) return;
    if (S.coachPause){ coachLater(fn, 500); return; }
    fn();
  }, ms);
}
function coachSay(title, html, btnLabel, onDone){
  var c = $("btCoach");
  $("btCoachTitle").textContent = title;
  $("btCoachText").innerHTML = html;
  var go = $("btCoachGo");
  go.style.display = "";
  go.textContent = btnLabel || "Entendi!";
  var dots = $("btCoachDots"), step = S ? Math.min(S.coachStep, 5) : 0, d = "";
  for (var i = 0; i < 6; i++) d += '<i class="' + (i <= step ? "on" : "") + '"></i>';
  dots.innerHTML = d;
  if (S) S.coachPause = true; /* falando = jogo pausado, sempre */
  coachSay._onDone = onDone || null;
  c.classList.add("show");
  go.focus({ preventScroll:true });
  /* sumir sozinha apos explicar, mesmo sem tocar no botao */
  clearTimeout(coachHide._t);
  coachHide._t = setTimeout(coachDismiss, 12000);
}
function coachGo(step, silent){
  if (!S || !S.guided || S.over) return;
  S.coachStep = step;
  if (!silent) coachClearGlow();
  if (step === 0){
    $("btHint").textContent = "Tutorial guiado pela Ayumi 🌸";
    coachSay("Bem-vindo ao Animex Royal VAlpha Fechada! 🌸",
      "Oi, eu sou a <b>Ayumi</b>! Vou te apresentar o jogo. Seu objetivo: <b>derrubar as torres</b> do outro lado. " +
      "Quem derrubar mais torres vence — e derrubar a <b>Torre do Rei</b>, a do meio, vence na hora!",
      "Bora aprender!", function(){ coachGo(1); });
  } else if (step === 1){
    document.querySelector(".bt-mana").classList.add("coach-glow");
    coachSay("Sua Mana Sakura 🌸",
      "Essa barra rosa é sua <b>Mana Sakura</b>: ela <b>enche sozinha</b> até 10. " +
      "A <b>gotinha</b> no canto de cada carta é o custo dela — só dá pra jogar a carta se tiver mana suficiente.",
      "Entendi!", function(){ coachGo(2); });
  } else if (step === 2){
    S.mana = 10; renderMana();
    var best = 0;
    S.hand.forEach(function(id, i){
      if (cardInfo(id).custo < cardInfo(S.hand[best]).custo) best = i;
    });
    S.coachCard = best; renderHand();
    $("btHint").textContent = "Toque na carta brilhando";
    if (!silent)
      coachSay("Escolha uma carta 🃏",
        "Sua mana está cheia! <b>Toque na carta brilhando</b> na sua mão, aqui embaixo.", "Entendi!");
  } else if (step === 3){
    $("btCoachSpot").classList.add("show");
    $("btHint").textContent = "Toque no círculo, no seu lado do campo";
    if (!silent)
      coachSay("Invoque no seu lado! 👆",
        "Agora <b>toque no círculo brilhando</b>, no <b>seu lado do campo</b> (embaixo do rio). " +
        "É ali que seu herói entra em batalha.", "Entendi!");
  } else if (step === 4){
    $("btHint").textContent = "Sua tropa avança sozinha até a torre inimiga";
    coachSay("Ela avança sozinha! ⚔️",
      "Seu herói <b>anda sozinho</b>, atravessa a ponte e ataca a torre inimiga. " +
      "Fica de olho: o Treinador vai mandar uma tropa também...", "Entendi!",
      function(){
        /* a tropa inimiga so entra depois que a aba some e o jogo volta */
        coachLater(function(){
          if (S.coachStep !== 4 || S.coachEnemyOut) return;
          S.coachEnemyOut = true;
          spawnUnit("enemy", "kenji", 75, 38);
          banner("Tropa inimiga vindo! 😱", 1200);
          S.aiThink = 8;
          S.mana = Math.max(S.mana, 8); renderMana();
          $("btHint").textContent = "Defenda: invoque uma carta perto da tropa inimiga";
          coachSay("Defenda seu lado! 🛡️",
            "Lá vem uma tropa inimiga pela <b>outra lane</b>! <b>Invoque uma carta perto dela</b>, " +
            "no seu lado, para barrar o avanço antes que ela bata na sua torre.", "Entendi!");
        }, 2800);
      });
  } else if (step === 5){
    S.aiThink = Math.min(S.aiThink, 6);
    S.mana = Math.max(S.mana, 6); renderMana();
    $("btHint").textContent = "Empurre uma lane e derrube a Torre Princesa";
    coachSay("Isso aí, guerreiro! 🔥",
      "Defesa feita! Agora <b>ataque</b>: junte Mana Sakura e mande tropas numa lane até " +
      "<b>derrubar a Torre Princesa</b> inimiga. Reforço atrás de tropa forte funciona muito bem!", "Entendi!");
  } else if (step === 6){
    coachSay("Batendo na torre! 👑",
      "Sua tropa está <b>batendo na torre</b> — ela continua nela até cair, mesmo com inimigo atrás. " +
      "Manda <b>reforços</b> para derrubar de vez!", "Entendi!");
  } else if (step === 7){
    S.aiThink = Math.min(S.aiThink, 6); /* IA entra no jogo de vez */
    $("btHint").textContent = "Área liberada na lane — dá para invocar até em cima do escombro!";
    coachSay("Torre derrubada! 👑🌸",
      "Você derrubou a Princesa! Agora um <b>pedaço da lane dela está liberado</b>: dá pra invocar " +
      "<b>um pouquinho atrás do rio</b> naquela lane. Mas cuidado: a <b>Torre do Rei acordou</b> e agora atira também!",
      "Continuar!", function(){ coachGo(8); });
  } else if (step === 8){
    $("btHint").textContent = "Derrube a Torre do Rei para vencer na hora!";
    coachSay("Agora é o Rei! 👑",
      "Invoque na <b>área liberada</b> e empurre até derrubar a <b>Torre do Rei</b> para vencer na hora — " +
      "ou segure mais torres que o Treinador até o tempo acabar. Você consegue!", "Bora vencer!");
  }
  if (S.coachSeen) S.coachSeen[step] = true;
}
function coachOnPlay(){
  S.coachPlays++;
  if (S.coachStep === 3) coachGo(4);
  else if (S.coachStep === 4 && S.coachEnemyOut) coachGo(5);
}
$("btCoachGo").addEventListener("click", function(){
  if (!S || !S.guided) return;
  coachDismiss(); /* aba some, jogo despausa (e o roteiro segue) */
});
$("btCoachSkip").addEventListener("click", function(){
  if (!S || !S.guided) return;
  window.__guidedTutorialDone = true;
  if (window.__SAVE) window.__SAVE.markDirty();
  coachHide();
  closeBattle(); /* pular nao conta como derrota nem da recompensa */
});

/* ---------- controles ---------- */
$("btField").addEventListener("click", function(e){
  if (!S || S.over || S.coachPause || S.sel < 0) return; /* pausado na fala da Ayumi */
  var r = e.currentTarget.getBoundingClientRect();
  var x = clamp((e.clientX - r.left) / r.width * 100, 8, 92);
  var y = clamp((e.clientY - r.top) / r.height * 100, 6, 94);
  var id = S.hand[S.sel];
  if (!POWER_IDS[id] && !canSummon("player", x, y)){
    $("btHint").textContent = towerBlocked(x, y)
      ? "Não dá para invocar em cima da torre: toque num espaço livre do campo"
      : inWater(x, y)
      ? "Na água não dá: invoque no seu lado do campo" +
        ((capturedOpen("player", 0) || capturedOpen("player", 1)) ? " ou na área liberada" : "")
      : onBridge(x, y)
      ? "Na ponte ainda não dá: invoque no seu lado do campo — derrube a Princesa dessa lane para liberar"
      : (y < 33.5 && capturedOpen("player", x < 50 ? 0 : 1))
      ? "A área liberada é só um pedaço atrás do rio: invoque mais perto da margem"
      : (y >= 15 && y <= 45.5)
      ? "Essa lane ainda é do inimigo: derrube a Princesa dela para liberar a área"
      : "Invoque no seu lado do campo, até a margem do rio";
    return;
  }
  playCard("player", S.sel, x, y);
});
$("btEmote").addEventListener("click", function(){
  if (!S || S.over) return;
  bubble(EMOTES[emoteIdx % EMOTES.length], "player"); emoteIdx++;
  if (Math.random() < 0.55)
    setTimeout(function(){ if (S && !S.over) bubble(EMOTES[Math.floor(Math.random()*EMOTES.length)], "enemy"); }, 1100);
});
$("btQuit").addEventListener("click", function(){
  if (!S || S.over) return;
  if (!S.quitArmed){
    S.quitArmed = true;
    this.textContent = "Desistir?"; this.classList.add("armed");
    var btn = this;
    setTimeout(function(){ if (S) S.quitArmed = false;
      btn.textContent = "✕"; btn.classList.remove("armed"); }, 2600);
    return;
  }
  finish(false);
});
$("btBack").addEventListener("click", closeBattle);
document.addEventListener("keydown", function(e){
  if (e.key === "Escape" && S && S.over && $("btResult").classList.contains("open")) closeBattle();
});
window.__battleState = function(){
  if (!S) return null;
  return {mode:S.mode, arena:S.arenaIdx, time:Math.round(S.time), mana:Math.floor(S.mana),
    enemyMana:Math.floor(S.enemyMana), manaDouble:manaDouble(),
    crowns:S.crowns, over:S.over,
    captured:{left:capturedOpen("player",0), right:capturedOpen("player",1)},
    guided:S.guided, coachStep:S.coachStep, coachPause:S.coachPause,
    coachVisible:$("btCoach").classList.contains("show"),
    units:S.units.filter(function(u){ return u.alive; }).length};
};
})();
