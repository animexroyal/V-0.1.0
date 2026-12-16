/* ---------- loja: 6 espaços, ofertas conforme a arena, renova em 24h ---------- */
(function(){
var RAR = {
  comum:{nome:"Comum",cor:"#c3ccdd",qtd:10,preco:80,moeda:"ryo"},
  rara:{nome:"Rara",cor:"#3b9bf6",qtd:5,preco:200,moeda:"ryo"},
  epica:{nome:"Épica",cor:"#b26bff",qtd:3,preco:450,moeda:"ryo"},
  lendaria:{nome:"Lendária",cor:"#ffb02e",qtd:1,preco:35,moeda:"cristal"},
  mitica:{nome:"Mítica",cor:"#ff5da2",qtd:1,preco:70,moeda:"cristal"}
};
var ORDER = ["comum","rara","epica","lendaria","mitica"];
var LOCK_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 22v-6a10 10 0 0 1 20 0v6" fill="none" stroke="#e5e7eb" stroke-width="5"/><rect x="8" y="21" width="32" height="22" rx="5" fill="#ffc93c" stroke="#b45309" stroke-width="2.5"/><circle cx="24" cy="30" r="4" fill="#7c2d12"/><path d="M24 32v6" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/></svg>';
function $(id){ return document.getElementById(id); }
function fmt(n){ return n.toLocaleString("pt-BR"); }
function fmtPct(n){ return String(Math.round(n*10)/10).replace(".", ","); }
function player(){ return window.__player ? window.__player() : {trofeus:20,arena:1,arenaTag:"ARENA 1",arenaNome:"Reino das Cerejeiras"}; }
function arenaData(i){ return (window.__ARENAS || [])[i] || {tag:"ARENA "+i,nome:"",min:0,img:""}; }
function cardArena(id){ var a=(window.__CARD_ARENA || {})[id]; return a === undefined ? 1 : a; }
function cardArenaLabel(id){ var a=cardArena(id); return a === 0 ? "Treinamento" : "Arena " + a; }
function cardRar(id){ return (window.__CARD_RARITY || {})[id] || "comum"; }
function cardName(id){ return (window.__CARD_NAME || {})[id] || id; }
function allCardIds(){
  var ids = [];
  Object.keys(window.__ARENA_CARDS || {}).forEach(function(i){
    window.__ARENA_CARDS[i].forEach(function(id){ ids.push(id); });
  });
  return ids;
}
/* pesos de raridade das ofertas: quanto maior a arena, mais rara a loja.
   Régua do Gabriel: Sakura/Hina/Teleporte liberam na Arena 1; carta
   nova Rara Arena 2+, Épica 3+, Lendária 7+ (2 na Arena 7, 2 na 8,
   1 na 9, 2 na 10) e Mítica 8+ (1 na Arena 8, 2 na 9, 2 na 10); no
   Tutorial o pool é só as 5 Comuns. Lendária/mítica custam Cristal,
   as demais Ryōs de Ouro. */
function rarityWeights(arena){
  if (arena >= 8) return {epica:30, lendaria:40, mitica:30};
  if (arena >= 7) return {rara:25, epica:45, lendaria:30};
  if (arena >= 5) return {rara:40, epica:60};
  if (arena >= 3) return {comum:20, rara:40, epica:40};
  if (arena >= 2) return {comum:45, rara:55};
  return {comum:70, rara:30};
}
function drawRarity(pesos){
  var total = 0, r;
  for (r in pesos) total += pesos[r];
  var roll = Math.random() * total;
  for (r in pesos){ roll -= pesos[r]; if (roll <= 0) return r; }
  return "comum";
}
var offers = [], offersArena = -1;
function shopArena(){ return Math.max(0, player().arena); }
function makeOffers(){
  var arena = shopArena();
  offersArena = arena;
  var pool = allCardIds().filter(function(id){ return cardArena(id) <= arena; });
  var used = {}, picked = [];
  function pickRarity(rar){
    var cands = pool.filter(function(id){ return cardRar(id) === rar && !used[id]; });
    if (!cands.length) return null;
    /* cartas da arena atual têm mais chance de aparecer */
    var weighted = [];
    cands.forEach(function(id){
      var w = cardArena(id) === arena ? 3 : 1;
      for (var k = 0; k < w; k++) weighted.push(id);
    });
    var id = weighted[Math.floor(Math.random() * weighted.length)];
    used[id] = true;
    return id;
  }
  function pickAny(){
    var cands = pool.filter(function(id){ return !used[id]; });
    if (!cands.length) return null;
    var id = cands[Math.floor(Math.random() * cands.length)];
    used[id] = true;
    return id;
  }
  /* garante a carta mais rara da arena no primeiro espaço */
  var forced = [];
  if (arena >= 8) forced.push("mitica");
  if (arena >= 7) forced.push("lendaria");
  if (arena >= 3 && arena < 5) forced.push("epica");
  if (arena === 2) forced.push("rara");
  forced.forEach(function(rar){
    var id = pickRarity(rar);
    if (id) picked.push(id);
  });
  var pesos = rarityWeights(arena), guard = 0;
  while (picked.length < 6 && guard++ < 60){
    var id = pickRarity(drawRarity(pesos)) || pickAny();
    if (!id) break;
    picked.push(id);
  }
  offers = picked.map(function(id){ return {id:id, locked:false, sold:false}; });
  /* pool pequeno no começo: espaços restantes viram pacotes grandes
     de cartas já no pool, para os 6 espaços serem compráveis */
  var shuffledPool = pool.slice().sort(function(){ return Math.random() - 0.5; });
  var pi = 0;
  while (offers.length < 6 && shuffledPool.length){
    offers.push({id:shuffledPool[pi++ % shuffledPool.length], locked:false, sold:false, grande:true});
  }
  offers.sort(function(a, b){
    if (a.locked !== b.locked) return a.locked ? 1 : -1;
    return ORDER.indexOf(cardRar(b.id)) - ORDER.indexOf(cardRar(a.id)) ||
      cardArena(b.id) - cardArena(a.id);
  });
}
function makeFreshOffers(){
  var prev = offers.map(function(o){ return o.id + (o.grande ? ":grande" : ""); });
  for (var tries = 0; tries < 14; tries++){
    makeOffers();
    var overlap = offers.filter(function(o){
      return prev.indexOf(o.id + (o.grande ? ":grande" : "")) >= 0;
    }).length;
    if (!prev.length || overlap <= 3) break;
  }
}
function priceOf(offer){
  var r = RAR[cardRar(offer.id)];
  if (offer.grande) return {qtd:r.qtd * 3, preco:Math.round(r.preco * 2.4 / 10) * 10, moeda:r.moeda};
  return {qtd:r.qtd, preco:r.preco, moeda:r.moeda};
}
function canAfford(offer){
  var p = priceOf(offer), w = window.__wallet ? window.__wallet() : {ryo:0,cristal:0};
  return p.moeda === "cristal" ? w.cristal >= p.preco : w.ryo >= p.preco;
}
function renderOffers(){
  var grid = $("offerGrid");
  grid.innerHTML = "";
  offers.forEach(function(offer, idx){
    var rar = RAR[cardRar(offer.id)], p = priceOf(offer);
    var info = window.__cardInfo ? window.__cardInfo(offer.id) : null;
    var owned = !!(info && info.unlocked), copias = info ? info.copias : 0;
    var ar = arenaData(cardArena(offer.id));
    var el = document.createElement("div");
    el.className = "offer" + (offer.locked ? " locked" : "") + (offer.sold ? " sold" : "");
    el.style.setProperty("--rc", rar.cor);
    var ownHtml = offer.grande
      ? "Pacote grande<br>" + cardArenaLabel(offer.id)
      : owned
        ? "Você tem <b>×" + copias + "</b> cópias<br>" + cardArenaLabel(offer.id)
        : "Carta nova para a coleção<br>" + cardArenaLabel(offer.id);
    var btnHtml, btnClass = "buy-btn";
    if (offer.locked){
      btnClass += " locked-btn";
      btnHtml = LOCK_SVG + "<span>" + fmt(ar.min) + " troféus</span>";
    } else if (offer.sold){
      btnClass += " sold-btn";
      btnHtml = "<span>Comprado ✓</span>";
    } else {
      if (p.moeda === "cristal") btnClass += " cristal";
      if (!canAfford(offer)) btnClass += " cant";
      btnHtml = '<img class="price-ico" width="24" height="24" aria-hidden="true" src="assets/' +
        (p.moeda === "cristal" ? "cristal" : "ryo") + '.webp?v=2026.12.16.10" alt="">' +
        "<span>" + fmt(p.preco) + "</span>";
    }
    el.innerHTML =
      '<div class="art">' +
        (offer.locked ? "" : '<span class="qty">×' + p.qtd + "</span>") +
        (!offer.locked && !owned && !offer.sold ? '<span class="novo">NOVO</span>' : "") +
        '<button type="button" data-detail="' + idx + '" aria-label="Ver detalhes de ' +
          cardName(offer.id) + '"><img src="assets/carta/' + offer.id + '.webp" alt="Carta ' +
          cardName(offer.id) + '" loading="lazy"></button>' +
        (offer.locked ? '<span class="lockov">' + LOCK_SVG + "</span>" : "") +
      "</div>" +
      '<div class="nm">' + cardName(offer.id) + "</div>" +
      '<div class="rr">' + rar.nome + "</div>" +
      '<div class="own">' + ownHtml + "</div>" +
      '<button type="button" class="' + btnClass + '" data-buy="' + idx + '" aria-label="' +
        (offer.locked
          ? cardName(offer.id) + " bloqueada, desbloqueia na " + ar.tag + " com " + fmt(ar.min) + " troféus"
          : offer.sold
            ? cardName(offer.id) + " já comprada nesta loja"
            : "Comprar " + cardName(offer.id) + " ×" + p.qtd + " por " + fmt(p.preco) +
              (p.moeda === "cristal" ? " Cristais" : " Ryōs de Ouro")) + '">' + btnHtml + "</button>";
    grid.appendChild(el);
  });
  grid.querySelectorAll("[data-buy]").forEach(function(b){
    b.addEventListener("click", function(){ buyOffer(+b.getAttribute("data-buy")); });
  });
  grid.querySelectorAll("[data-detail]").forEach(function(b){
    b.addEventListener("click", function(){
      var offer = offers[+b.getAttribute("data-detail")];
      if (offer && window.__openCard) window.__openCard(offer.id);
    });
  });
}
function buyOffer(idx){
  var offer = offers[idx];
  if (!offer) return;
  var p = priceOf(offer), nome = cardName(offer.id);
  if (offer.locked){
    var ar = arenaData(cardArena(offer.id));
    showToast(nome + " bloqueada — desbloqueia na " + ar.tag + " · " + ar.nome +
      ", com " + fmt(ar.min) + " troféus");
    return;
  }
  if (offer.sold){
    showToast(nome + " já foi comprada — novas cartas chegam na próxima atualização da loja");
    return;
  }
  var ok = window.__spendWallet &&
    window.__spendWallet(p.moeda === "ryo" ? p.preco : 0, p.moeda === "cristal" ? p.preco : 0);
  if (!ok){
    var w = window.__wallet ? window.__wallet() : {ryo:0,cristal:0};
    var falta = p.moeda === "cristal" ? p.preco - w.cristal : p.preco - w.ryo;
    showToast("Faltam " + fmt(falta) + (p.moeda === "cristal" ? " Cristais" : " Ryōs de Ouro") +
      " para comprar " + nome);
    return;
  }
  offer.sold = true;
  var res = window.__grantCard ? window.__grantCard(offer.id, p.qtd) : null;
  renderOffers(); renderPacks();
  showToast(res && res.novo
    ? nome + " desbloqueada! ×" + p.qtd + " cópias na coleção"
    : nome + " ×" + p.qtd + " — agora você tem ×" + (res ? res.copias : p.qtd) + " cópias");
}
/* ---------- pacotes da loja: ofertas especiais, baús e Ryōs ----------
   Tudo se compra com Cristal ganho jogando; a venda de Cristal está
   indisponível (pacotes bloqueados com selo Em breve, no HTML). */
var CHEST_PACKS = [
  {id:"raro",     nome:"Baú Raro",     preco:30,  cor:"#3b9bf6",
   desc:"<b>3</b> cartas · 1 rara garantida<br><b>30%</b> equipamento · <b>60%</b> Essência"},
  {id:"epico",    nome:"Baú Épico",    preco:100, cor:"#a855f7", flag:"POPULAR",
   desc:"<b>4</b> cartas · 1 épica garantida<br><b>45%</b> equipamento · <b>75%</b> Essência"},
  {id:"lendario", nome:"Baú Lendário", preco:250, cor:"#f5c542",
   desc:"<b>5</b> cartas · 1 lendária garantida<br><b>65%</b> equipamento · <b>90%</b> Essência"},
  {id:"especial", nome:"Baú Especial", preco:180, cor:"#ff4678", flag:"SÓ ÉPICA+",
   desc:"<b>4</b> cartas épicas ou melhores<br><b>80%</b> equipamento · <b>95%</b> Essência"}
];
/* pacotes de Essência de Pet (comida do pet), trocados por Ryōs de Ouro */
var ESS_PACKS = [
  {nome:"Petisco do Pet",  ess:50,  ryo:150},
  {nome:"Banquete do Pet", ess:150, ryo:400, flag:"+12% BÔNUS"},
  {nome:"Festa do Pet",    ess:400, ryo:900, flag:"+33% BÔNUS"}
];
var PAW_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="32" rx="10" ry="8" fill="#ff7eb6" stroke="#9f1239" stroke-width="2.5"/><circle cx="10" cy="22" r="5" fill="#ffb3d1" stroke="#9f1239" stroke-width="2"/><circle cx="18" cy="14" r="5.5" fill="#ffb3d1" stroke="#9f1239" stroke-width="2"/><circle cx="30" cy="14" r="5.5" fill="#ffb3d1" stroke="#9f1239" stroke-width="2"/><circle cx="38" cy="22" r="5" fill="#ffb3d1" stroke="#9f1239" stroke-width="2"/></svg>';
var RYO_PACKS = [
  {cristal:20,  ryo:200},
  {cristal:100, ryo:1100, flag:"+10% BÔNUS"},
  {cristal:500, ryo:6000, flag:"+20% BÔNUS"}
];
/* Ofertas especiais: itens FIXOS (sem probabilidades — sempre vêm os
   mesmos itens, baú dentro incluso), com limite de compra semanal.
   Artes 2D próprias, uma por oferta, sem temática do passe. */
var SPECIALS = [
  {nome:"Pacote Safira", art:"pacote-safira", chest:"raro", chestNome:"Baú Raro", cor:"#3b9bf6",
   ryo:500, preco:40, valor:80, limite:3, comprados:0},
  {nome:"Pacote Quartzo", art:"pacote-quartzo", chest:"especial", chestNome:"Baú Especial", cor:"#ff7eb6",
   ryo:1000, preco:150, valor:300, limite:2, comprados:0},
  {nome:"Pacote Ametista", art:"pacote-ametista", chest:"lendario", chestNome:"Baú Lendário", cor:"#a855f7",
   ryo:2000, preco:220, valor:440, limite:1, comprados:0}
];
function cristalBtn(preco, label){
  var w = window.__wallet ? window.__wallet() : {ryo:0,cristal:0};
  return '<button type="button" class="buy-btn cristal' + (w.cristal < preco ? " cant" : "") +
    '" data-pack-buy aria-label="' + label + ' por ' + fmt(preco) + ' Cristais">' +
    '<img class="price-ico" width="24" height="24" aria-hidden="true" src="assets/cristal.webp?v=2026.12.16.10" alt=""><span>' + fmt(preco) + "</span></button>";
}
function slotsTag(){
  var slots = window.__lobbyChestSlots ? window.__lobbyChestSlots() : [];
  var used = slots.filter(function(s){ return s; }).length;
  $("shopSlotsTag").textContent = "Lobby " + used + "/" + (slots.length || 4);
}
/* baú comprado: vai para espaço livre do lobby; lotado, abre na hora */
function deliverChest(id, nome, extra){
  var idx = window.__placeChestInLobby ? window.__placeChestInLobby(id) : -1;
  slotsTag();
  if (idx >= 0){
    showToast((extra ? extra + " " : "") + nome + " foi para o espaço " + (idx + 1) +
      " do lobby — toque nele lá para abrir");
    return;
  }
  showToast((extra ? extra + " " : "") +
    "Espaços do lobby lotados — abrindo seu " + nome + " agora!");
  closeShop();
  if (window.__openChest) window.__openChest(id, {once:true});
}
/* oferta especial: avisa que o jogador GANHOU o baú e manda o baú para
   os espaços do Início (onde baú se abre) — nada de abrir na compra */
var wonChestSlot = -1;
function highlightWonSlot(){
  if (wonChestSlot < 0) return;
  var el = document.querySelector('[data-slot-index="' + wonChestSlot + '"]');
  if (!el) return;
  el.classList.remove("just-got"); void el.offsetWidth;
  el.classList.add("just-got");
  setTimeout(function(){ el.classList.remove("just-got"); }, 3400);
}
function closeWonChest(){
  var m = $("wonChest");
  m.classList.remove("open");
  m.setAttribute("aria-hidden", "true");
}
function showWonChest(s, slotIdx){
  wonChestSlot = slotIdx;
  var card = $("wonChestCard");
  card.style.setProperty("--rc", s.cor);
  var img = $("wonChestImg");
  img.src = "assets/bau-" + s.chest + ".webp";
  img.alt = s.chestNome;
  $("wonChestWhat").textContent = "1× " + s.chestNome;
  $("wonChestRyo").textContent = "+" + fmt(s.ryo) + " Ryōs de Ouro já na carteira";
  var m = $("wonChest");
  m.classList.add("open");
  m.setAttribute("aria-hidden", "false");
  $("wonChestGo").focus();
}
$("wonChestGo").addEventListener("click", function(){
  closeWonChest();
  closeShop();
  highlightWonSlot();
});
$("wonChestStay").addEventListener("click", closeWonChest);
function spendCristal(preco, nome){
  var ok = window.__spendWallet && window.__spendWallet(0, preco);
  if (!ok){
    var w = window.__wallet ? window.__wallet() : {cristal:0};
    showToast("Faltam " + fmt(preco - w.cristal) + " Cristais para " + nome +
      " — Cristal se ganha jogando");
  }
  return ok;
}
function renderPacks(){
  var cg = $("chestPackGrid");
  cg.innerHTML = CHEST_PACKS.map(function(p){
    return '<div class="pack" style="--rc:' + p.cor + '">' +
      (p.flag ? '<span class="flag">' + p.flag + "</span>" : "") +
      '<div class="art"><img src="assets/bau-' + p.id + '.webp" alt="' + p.nome + '" loading="lazy"></div>' +
      '<div class="nm">' + p.nome + "</div>" +
      '<div class="desc">' + p.desc + "</div>" +
      cristalBtn(p.preco, "Comprar " + p.nome) + "</div>";
  }).join("");
  cg.querySelectorAll("[data-pack-buy]").forEach(function(b, i){
    b.addEventListener("click", function(){
      var p = CHEST_PACKS[i];
      if (!spendCristal(p.preco, "comprar o " + p.nome)) return;
      renderPacks(); renderOffers();
      deliverChest(p.id, p.nome);
    });
  });
  /* Baús de Equipamentos: desbloqueiam pela arena/troféus (e só depois
     que o sistema de equipamentos libera, no marco 3 do tutorial);
     comprados com Cristal e entregues igual aos outros baús da loja. */
  var eg = $("equipChestGrid");
  if (eg){
    var equipPacks = window.__EQUIP_CHESTS || [];
    var sysOpen = !window.__EQ || !window.__EQ.systemUnlocked || window.__EQ.systemUnlocked();
    eg.innerHTML = equipPacks.map(function(p){
      var ec = p.equipChest, ar = arenaData(ec.arena);
      var arenaOpen = window.__arenaReached ? window.__arenaReached(ec.arena)
        : player().arena >= ec.arena;
      var locked = !sysOpen || !arenaOpen;
      var subir = 100 - (ec.raridades[ec.rar] || 0);
      var btn = locked
        ? '<button type="button" class="buy-btn locked-btn" data-equip-buy aria-label="' +
          p.nome + ' bloqueado: ' + (!sysOpen
            ? 'libera no marco 3 da trilha do tutorial'
            : 'chegue à ' + ar.tag + ', ' + fmt(ec.trofeus) + ' troféus') + '">' +
          LOCK_SVG + '<span>' + (!sysOpen ? "Marco 3 do tutorial" : ar.tag.replace("ARENA ", "Arena ")) +
          "</span></button>"
        : cristalBtn(ec.preco, "Comprar " + p.nome);
      return '<div class="pack equip-pack' +
        (locked ? " locked-pack" : "") +
        '" style="--rc:' + p.cor + '">' +
        '<div class="art"><img src="' + p.img + '" alt="' + p.nome + '" loading="lazy"></div>' +
        (locked ? '<span class="lockov">' + LOCK_SVG + "</span>" : "") +
        '<div class="nm">' + p.nome.replace("Baú de Equip.", "Baú Equip.") + "</div>" +
        '<div class="desc"><b>' + ec.qtdLabel + '</b> equipamentos garantidos<br>+ <b>' +
          fmt(ec.ouro[0]) + "–" + fmt(ec.ouro[1]) + "</b> Ryōs de Ouro</div>" +
        '<div class="odds">Tudo em itens (sem ouro, +1 item): <b>' + fmtPct(ec.tudoItens) + "%</b><br>" +
          (ec.rar >= 5 ? "Todo item já vem <b>Mítico</b>"
            : 'Subir de raridade: <b>' + fmtPct(subir) + "%</b> por item") +
          (p.ess ? '<br>Essência de Pet: <b>' + p.ess.chance + "%</b> (" +
            fmt(p.ess.qtd[0]) + "–" + fmt(p.ess.qtd[1]) + ")" : "") + "</div>" +
        '<div class="req">' +
          (arenaOpen && sysOpen ? "Desbloqueado · " : "Desbloqueia na ") +
          "<b>" + ar.tag.replace("ARENA ", "Arena ") + " · " + ar.nome + "</b>" +
          (ec.trofeus ? " (" + fmt(ec.trofeus) + " troféus)" : "") +
          (!sysOpen ? "<br>e no <b>marco 3</b> da trilha do tutorial" : "") +
          "</div>" +
        btn + "</div>";
    }).join("");
    eg.querySelectorAll("[data-equip-buy],[data-pack-buy]").forEach(function(b, i){
      b.addEventListener("click", function(){
        var p = equipPacks[i], ec = p.equipChest, ar = arenaData(ec.arena);
        if (window.__EQ && window.__EQ.systemUnlocked && !window.__EQ.systemUnlocked()){
          showToast(p.nome + " bloqueado — os equipamentos liberam no marco 3 da trilha do tutorial");
          return;
        }
        var arenaOpen = window.__arenaReached ? window.__arenaReached(ec.arena)
          : player().arena >= ec.arena;
        if (!arenaOpen){
          showToast(p.nome + " bloqueado — chegue à " + ar.tag + " · " + ar.nome +
            " (" + fmt(ec.trofeus) + " troféus) para desbloquear");
          return;
        }
        if (!spendCristal(ec.preco, "comprar o " + p.nome)) return;
        renderPacks(); renderOffers();
        deliverChest(p.id, p.nome);
      });
    });
  }
  /* Essência de Pet: compra com Ryōs, cai direto no saldo do pet */
  var eg2 = $("essPackGrid");
  if (eg2){
    var wEss = window.__wallet ? window.__wallet() : {ryo:0};
    eg2.innerHTML = ESS_PACKS.map(function(p){
      return '<div class="pack" style="--rc:#ec4899">' +
        (p.flag ? '<span class="flag">' + p.flag + "</span>" : "") +
        '<div class="art"><span class="ess-orb">' + PAW_SVG + "</span></div>" +
        '<div class="nm">' + fmt(p.ess) + " Essências</div>" +
        '<div class="desc">' + p.nome + "<br>comida do pet</div>" +
        '<button type="button" class="buy-btn ryo' + (wEss.ryo < p.ryo ? " cant" : "") +
          '" data-ess-buy aria-label="Comprar ' + fmt(p.ess) +
          ' Essências de Pet por ' + fmt(p.ryo) + ' Ryōs de Ouro">' +
          '<img class="price-ico" width="21" height="21" aria-hidden="true" src="assets/ryo.webp?v=2026.12.16.10" alt=""><span>' + fmt(p.ryo) + "</span></button></div>";
    }).join("");
    eg2.querySelectorAll("[data-ess-buy]").forEach(function(b, i){
      b.addEventListener("click", function(){
        var p = ESS_PACKS[i];
        var ok = window.__spendWallet && window.__spendWallet(p.ryo, 0);
        if (!ok){
          var w = window.__wallet ? window.__wallet() : {ryo:0};
          showToast("Faltam " + fmt(p.ryo - w.ryo) + " Ryōs de Ouro para o " + p.nome +
            " — abra baús ou troque Cristal por Ryōs aqui na loja");
          return;
        }
        if (window.__addEssencia) window.__addEssencia(p.ess);
        renderPacks(); renderOffers();
        showToast("+" + fmt(p.ess) + " Essências de Pet! Agora você tem " +
          fmt(window.__essencia ? window.__essencia() : p.ess) +
          " — alimente seu pet na aba Pets");
      });
    });
    var essTag = $("essShopTag");
    if (essTag) essTag.textContent = "Você tem " +
      fmt(window.__essencia ? window.__essencia() : 0);
  }
  var rg = $("ryoPackGrid");
  rg.innerHTML = RYO_PACKS.map(function(p){
    return '<div class="pack" style="--rc:#ffc93c">' +
      (p.flag ? '<span class="flag">' + p.flag + "</span>" : "") +
      '<div class="art"><img src="assets/ryo.webp?v=2026.12.16.10" alt="Ryōs de Ouro" loading="lazy"></div>' +
      '<div class="nm">' + fmt(p.ryo) + "</div>" +
      '<div class="desc">Ryōs de Ouro</div>' +
      cristalBtn(p.cristal, "Trocar Cristal por " + fmt(p.ryo) + " Ryōs de Ouro") + "</div>";
  }).join("");
  rg.querySelectorAll("[data-pack-buy]").forEach(function(b, i){
    b.addEventListener("click", function(){
      var p = RYO_PACKS[i];
      if (!spendCristal(p.cristal, "trocar por " + fmt(p.ryo) + " Ryōs")) return;
      if (window.__addWallet) window.__addWallet(p.ryo, 0);
      renderPacks(); renderOffers();
      showToast("+" + fmt(p.ryo) + " Ryōs de Ouro na carteira!");
    });
  });
  var sg = $("specialGrid");
  sg.innerHTML = SPECIALS.map(function(s){
    var restam = s.limite - s.comprados, sold = restam <= 0;
    var btn = sold
      ? '<button type="button" class="buy-btn sold-btn" data-pack-buy aria-label="' +
        s.nome + ': limite semanal atingido"><span>Limite da semana ✓</span></button>'
      : cristalBtn(s.preco, "Comprar " + s.nome);
    return '<div class="special' + (sold ? " sold" : "") + '" style="--rc:' + s.cor + '">' +
      '<span class="off">VALOR ' + fmt(s.valor) + " POR " + fmt(s.preco) + "</span>" +
      '<div class="art"><img src="assets/' + s.art + '.webp" alt="' + s.nome +
        " 2D com cartas dentro" + '" loading="lazy"></div>' +
      '<div class="grow"><div class="nm">' + s.nome + "</div>" +
      '<div class="desc">Vem sempre: <b>1 ' + s.chestNome + "</b> + <b>" + fmt(s.ryo) +
      " Ryōs de Ouro</b><br>Limite semanal: <b>" + s.limite + "</b> · restam <b>" +
      restam + "</b> nesta semana</div>" +
      btn + "</div></div>";
  }).join("");
  sg.querySelectorAll("[data-pack-buy]").forEach(function(b, i){
    b.addEventListener("click", function(){
      var s = SPECIALS[i];
      if (s.comprados >= s.limite){
        showToast(s.nome + ": limite de " + s.limite + " por semana atingido — volta na próxima semana");
        return;
      }
      /* o baú da oferta vai para os espaços do Início: sem espaço livre,
         não cobra — o jogador abre um baú lá primeiro e volta */
      var slots = window.__lobbyChestSlots ? window.__lobbyChestSlots() : [];
      if (slots.indexOf(null) < 0){
        showToast("Espaços de baú lotados (" + slots.length + "/" + slots.length +
          ") — abra um baú no Início para liberar espaço");
        return;
      }
      if (!spendCristal(s.preco, "comprar o " + s.nome)) return;
      s.comprados++;
      if (window.__addWallet) window.__addWallet(s.ryo, 0);
      var idx = window.__placeChestInLobby ? window.__placeChestInLobby(s.chest) : -1;
      renderPacks(); renderOffers();
      /* avisa que ganhou o baú; ele fica esperando no espaço do Início,
         para abrir tocando nele lá, igual aos outros baús */
      if (idx >= 0) showWonChest(s, idx);
      else deliverChest(s.chest, s.chestNome, "+" + fmt(s.ryo) + " Ryōs na carteira!");
    });
  });
  slotsTag();
}
window.__refreshShopPacks = renderPacks;
function renderMeta(){
  var pl = player(), ar = arenaData(pl.arena), eff = shopArena(),
      nxt = eff < 10 ? arenaData(eff + 1) : null;
  $("shopSub").textContent = pl.arena === 0
    ? "Baralho inicial · feche a trilha do tutorial para a Arena 1"
    : "Ofertas da " + pl.arenaTag + " · " + pl.arenaNome;
  $("shopArenaImg").src = ar.img;
  $("shopArenaImg").alt = "Modelo da arena " + pl.arenaNome;
  $("shopArenaTitle").textContent = pl.arenaTag + " · " + pl.arenaNome;
  $("shopArenaText").innerHTML =
    (function(){
      for (var na = eff + 1; na <= 10; na++){
        var ids = (window.__ARENA_CARDS || {})[na] || [];
        if (ids.length){
          var nd = arenaData(na);
          return "<b>" + nd.tag + "</b> · " + ids.map(cardName).join(", ");
        }
      }
      return "Todas as 40 cartas liberadas";
    })();
  $("shopNote").textContent = "Renova a cada 24h";
}
function renderShop(newOffers){
  if (newOffers || !offers.length || offersArena !== shopArena()) makeOffers();
  renderMeta();
  renderOffers();
  renderPacks();
}
/* ofertas especiais têm limite SEMANAL: a renovação diária das cartas
   não zera as compras — só a virada da semana libera de novo */
function resetSpecials(){
  SPECIALS.forEach(function(s){ s.comprados = 0; });
}
var WEEK = 7 * 24 * 60 * 60 * 1000, nextWeek = Date.now() + WEEK;
setInterval(function(){
  if (Date.now() >= nextWeek){ nextWeek = Date.now() + WEEK; resetSpecials(); renderPacks(); }
}, 60000);
/* renovação a cada 24h com contagem regressiva */
var DAY = 24 * 60 * 60 * 1000;
var nextRefresh = Date.now() + DAY;
function pad(n){ return (n < 10 ? "0" : "") + n; }
function tickCountdown(){
  var left = nextRefresh - Date.now();
  if (left <= 0){
    nextRefresh = Date.now() + DAY;
    makeFreshOffers();
    renderMeta();
    renderOffers();
    renderPacks();
    if ($("shop").classList.contains("open")){
      showToast("A loja atualizou: novas cartas nos 6 espaços!");
    }
    left = DAY;
  }
  var sec = Math.floor(left / 1000);
  $("shopCountdown").textContent =
    pad(Math.floor(sec / 3600)) + ":" + pad(Math.floor(sec % 3600 / 60)) + ":" + pad(sec % 60);
}
setInterval(function(){ if (!document.body.classList.contains("battle-open")) tickCountdown(); }, 1000);
tickCountdown();
/* save: ofertas da loja, compras limitadas e relógios de renovação */
if (window.__SAVE) window.__SAVE.register("loja", {
  get: function(){
    return {
      o: offers.map(function(x){ return { id:x.id, l:x.locked ? 1 : 0, s:x.sold ? 1 : 0, g:x.grande ? 1 : 0 }; }),
      oa: offersArena,
      sp: SPECIALS.map(function(s){ return s.comprados; }),
      nw: nextWeek, nr: nextRefresh
    };
  },
  set: function(d){
    var U = window.__SAVE.util;
    if (Array.isArray(d.o) && d.o.length && d.o.length <= 6 && d.o.every(function(x){
      return U.isObj(x) && typeof x.id === "string" && window.__cardInfo && window.__cardInfo(x.id);
    })){
      offers = d.o.filter(function(x){ return cardArena(x.id) <= shopArena(); }).map(function(x){
        var o = { id:x.id, locked:x.l === 1, sold:x.s === 1 };
        if (x.g === 1) o.grande = true;
        return o;
      });
      offersArena = Math.round(U.num(d.oa, offersArena, -1, 20));
    }
    if (Array.isArray(d.sp)) SPECIALS.forEach(function(s, i){
      s.comprados = Math.round(U.num(d.sp[i], s.comprados, 0, s.limite));
    });
    nextWeek = Math.min(Math.round(U.num(d.nw, nextWeek, 0, 8.64e15)), Date.now() + WEEK);
    nextRefresh = Math.min(Math.round(U.num(d.nr, nextRefresh, 0, 8.64e15)), Date.now() + DAY);
    if (offers.length < 6) makeOffers();
    renderMeta();
    renderOffers();
    renderPacks();
    tickCountdown();
  }
}, 60);
if (window.__onTrophies) window.__onTrophies(function(){
  var arenaChanged = offersArena !== shopArena();
  if (arenaChanged) makeOffers();
  renderMeta();
  if (arenaChanged || $("shop").classList.contains("open")){ renderOffers(); renderPacks(); }
});
var shopEl = $("shop");
function openShop(){
  if (window.__closeCollection) window.__closeCollection();
  if (window.__closeCampaign) window.__closeCampaign();
  if (window.__closeTrail) window.__closeTrail();
  renderShop(offersArena !== shopArena());
  tickCountdown();
  shopEl.classList.add("open");
  shopEl.setAttribute("aria-hidden", "false");
  document.body.classList.add("shop-open");
  $("shopBack").focus();
}
function closeShop(){
  shopEl.classList.remove("open");
  shopEl.setAttribute("aria-hidden", "true");
  document.body.classList.remove("shop-open");
}
window.__openShop = openShop;
window.__closeShop = closeShop;
document.querySelectorAll(".nav-loja").forEach(function(b){
  b.addEventListener("click", openShop);
});
$("shopBack").addEventListener("click", closeShop);
$("shopNavInicio").addEventListener("click", closeShop);
$("shopNavColecao").addEventListener("click", function(){
  closeShop();
  if (window.__openCollection) window.__openCollection("cartas");
});
$("shopNavCampanha").addEventListener("click", function(){
  closeShop();
  if (window.__openCampaign) window.__openCampaign();
});
var cardWasOpen = false;
document.addEventListener("keydown", function(e){
  cardWasOpen = document.getElementById("cardScrim").classList.contains("open") ||
    document.getElementById("pickScrim").classList.contains("open");
}, true);
document.addEventListener("keydown", function(e){
  if (e.key !== "Escape") return;
  if ($("wonChest").classList.contains("open")){ closeWonChest(); return; }
  if (shopEl.classList.contains("open") && !cardWasOpen) closeShop();
});
makeOffers();
renderMeta();
renderOffers();
renderPacks();
})();
