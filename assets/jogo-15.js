/* ---------- Passe Sakura ----------
   Mecânica nova, sem alterar o lobby nem os sistemas existentes:
   ícone simples no lobby abre a aba; pétalas caindo só nela.
   Trilhas: Grátis 30 espaços (com vazios), Passe Real 50 e
   Passe Real Premium 80 (leva TODOS os prêmios das três trilhas).
   Avatar solto vai pro catálogo de Avatares, molduras vazias vão
   pra Molduras, banners/título pro Perfil, pet pra aba Pets e
   equipamentos exclusivos pra Coleção (com atributo/habilidade
   na descrição). Essência de Pet é o único item de comida.
   Nada de verso de carta. */
(function(){
function $(id){ return document.getElementById(id); }
function fmt(n){ return n.toLocaleString("pt-BR"); }
function toast(m){ if (window.showToast) showToast(m); }

/* desbloqueios que Perfil/Pets leem daqui */
var unlocks = window.__passeUnlocks = {
  avatar:false, frames:{}, banners:{}, titulo:null, pet:false
};

function R(o){ return o; }
var VAZIO = {type:"vazio", name:"—", lbl:"sem prêmio",
  desc:"Espaço vazio da trilha grátis, igual passe de outros jogos: quem paga preenche todos os níveis, quem joga grátis pula alguns."};
var TRACK_LEN = {free:30, cristal:50, premium:80};
function round50(n){ return Math.round(n/50)*50; }
function filler(track, lv){
  var cycle, kind;
  if (track === "free"){
    if ([4,9,14,19,24,29].indexOf(lv) >= 0) return VAZIO;
    cycle = ["ryos","carta","essencia","carta","bau","ryos","essencia","carta"];
    kind = cycle[lv % cycle.length];
    if (kind === "ryos"){ var a = round50(200 + lv*40);
      return R({type:"ryos", val:a, amt:fmt(a), name:fmt(a) + " Ryōs de Ouro"}); }
    if (kind === "essencia"){ var e = 30 + lv*5;
      return R({type:"essencia", val:e, amt:"" + e, name:e + " Essência de Pet"}); }
    if (kind === "bau"){
      var b = lv < 12 ? ["comum","Baú Comum"] : lv < 24 ? ["raro","Baú Raro"] : ["epico","Baú Épico"];
      return R({type:"bau", bau:b[0], amt:"1", name:b[1], img:"assets/bau-" + b[0] + ".webp"}); }
    if (lv < 15) return R({type:"carta", val:4+lv, amt:"x" + (4+lv), rar:"comum",
      name:(4+lv) + " cópias de carta comum"});
    if (lv < 26){ var q = 2 + Math.floor(lv/5);
      return R({type:"carta", val:q, amt:"x" + q, rar:"rara", name:q + " cópias de carta rara"}); }
    return R({type:"carta", val:1, amt:"x1", rar:"epica", name:"1 cópia de carta épica"});
  }
  if (track === "cristal"){
    cycle = ["cristal","carta","essencia","ryos","carta","bau","essencia","carta"];
    kind = cycle[lv % cycle.length];
    if (kind === "cristal"){ var c = Math.round((20+lv)/10)*10;
      return R({type:"cristal", val:c, amt:"" + c, name:c + " Cristais"}); }
    if (kind === "ryos"){ var a2 = round50(800 + lv*50);
      return R({type:"ryos", val:a2, amt:fmt(a2), name:fmt(a2) + " Ryōs de Ouro"}); }
    if (kind === "essencia"){ var e2 = 80 + lv*6;
      return R({type:"essencia", val:e2, amt:"" + e2, name:e2 + " Essência de Pet"}); }
    if (kind === "bau"){
      if (lv >= 42) return R({type:"bau", bau:"especial", bauTitle:"Baú Sakura do Passe", amt:"1",
        name:"Baú Sakura do Passe", img:"assets/bau-especial.webp",
        desc:"Baú temático do passe, com arte sakura própria. Abre clicando em cima dele, igual aos outros baús."});
      var b2 = lv < 25 ? ["raro","Baú Raro"] : ["epico","Baú Épico"];
      return R({type:"bau", bau:b2[0], amt:"1", name:b2[1], img:"assets/bau-" + b2[0] + ".webp"}); }
    if (lv < 20){ var q2 = 4 + Math.floor(lv/2);
      return R({type:"carta", val:q2, amt:"x" + q2, rar:"rara", name:q2 + " cópias de carta rara"}); }
    var q3 = 1 + Math.floor(lv/12);
    return R({type:"carta", val:q3, amt:"x" + q3, rar:"epica",
      name:q3 + (q3 === 1 ? " cópia" : " cópias") + " de carta épica"});
  }
  cycle = ["cristal","ryos","carta","essencia","bau","carta","cristal","essencia"];
  kind = cycle[lv % cycle.length];
  if (kind === "cristal"){ var c2 = Math.round((40 + lv*2)/10)*10;
    return R({type:"cristal", val:c2, amt:"" + c2, name:c2 + " Cristais"}); }
  if (kind === "ryos"){ var a3 = round50(1200 + lv*70);
    return R({type:"ryos", val:a3, amt:fmt(a3), name:fmt(a3) + " Ryōs de Ouro"}); }
  if (kind === "essencia"){ var e3 = 150 + lv*8;
    return R({type:"essencia", val:e3, amt:"" + e3, name:e3 + " Essência de Pet"}); }
  if (kind === "bau"){
    if (lv >= 55) return R({type:"bau", bau:"lendario", amt:"1", name:"Baú Lendário",
      img:"assets/bau-lendario.webp"});
    if (lv >= 28) return R({type:"bau", bau:"especial", bauTitle:"Baú Sakura do Passe", amt:"1",
      name:"Baú Sakura do Passe", img:"assets/bau-especial.webp",
      desc:"Baú temático do passe: carta épica ou melhor, Essência de Pet e chance de equipamento."});
    return R({type:"bau", bau:"epico", amt:"1", name:"Baú Épico", img:"assets/bau-epico.webp"}); }
  if (lv < 15){ var q4 = 6 + Math.floor(lv/2);
    return R({type:"carta", val:q4, amt:"x" + q4, rar:"rara", name:q4 + " cópias de carta rara"}); }
  if (lv < 55){ var q5 = 2 + Math.floor(lv/10);
    return R({type:"carta", val:q5, amt:"x" + q5, rar:"epica", name:q5 + " cópias de carta épica"}); }
  var q6 = 1 + Math.floor((lv-55)/10);
  return R({type:"carta", val:q6, amt:"x" + q6, rar:"lendaria",
    name:q6 + (q6 === 1 ? " cópia" : " cópias") + " de carta lendária"});
}
var SPECIALS = {
  free:{
    12:R({type:"equip", amt:"Nv. 12", rar:"comum", name:"Espada de Madeira Sakura",
      img:"assets/passe/equip-espada-madeira-transparente.webp",
      slot:"Arma · Comum (exclusiva do passe grátis)",
      desc:"Equipamento simples da trilha grátis, pra quem joga só pelo passe free também ganhar algo com visual próprio. Nenhum equipamento do passe é igual aos que já existem no jogo.",
      attrs:["<b>Atributo especial:</b> ataque e velocidade de ataque um pouquinho acima do comum da Academia",
             "<b>Habilidade — Treino Sakura:</b> +2% de velocidade de ataque enquanto a carta estiver com vida cheia"]}),
    30:R({type:"bau", bau:"epico", amt:"1", name:"Baú Épico", img:"assets/bau-epico.webp",
      desc:"Fecha a trilha grátis no nível 30. Quem tem o Passe Real ou o Real Premium continua ganhando até o 50 e o 80."})
  },
  cristal:{
    1:R({type:"banner", amt:"Nv. 1", name:"Banner Sakura Real", img:"assets/banners/banner-passe-sakura.webp",
      wide:true, bannerId:"banner-passe-sakura",
      desc:"Banner exclusivo da temporada: cristais rosas e sakura à noite. Ao coletar, vai pra aba Banner do Perfil e aparece atrás do seu avatar no lobby."}),
    15:R({type:"avatar", amt:"Nv. 15", name:"Avatar Sakura Real", img:"assets/avatares/avatar-passe-sakura.webp",
      desc:"Avatar especial do passe, solto e sem moldura. Ao coletar, vai pro catálogo de Avatares — a moldura é outro prêmio, separado, no nível 25."}),
    25:R({type:"moldura", amt:"Nv. 25", name:"Moldura Sakura Rosa", img:"assets/molduras/moldura-passe-sakura.webp",
      frameId:"moldura-passe-sakura",
      desc:"Moldura do passe vazia, sem avatar dentro: sakura rosa com cristais e detalhes dourados. Ao coletar, vai pra parte de Molduras e encaixa em qualquer avatar que o jogador escolher."}),
    32:R({type:"equip", amt:"Nv. 32", rar:"epica", name:"Adaga Pétala Cortante",
      img:"assets/passe/equip-adaga-transparente.webp", slot:"Arma · Épica (exclusiva do passe)",
      desc:"Lâmina feita de pétalas de cristal. Visual único do passe, sem parecido com os equipamentos existentes.",
      attrs:["<b>Atributo especial:</b> ataque de épica com um empurrão de velocidade",
             "<b>Habilidade — Corte de Pétala:</b> o primeiro ataque da carta causa +25% de dano"]}),
    40:R({type:"pet", amt:"Nv. 40", name:"Pet Hanami", img:"assets/pet-hanami-icone.webp",
      desc:"A raposinha espírito da sakura. Toque em “Ver em 3D” pra girar o modelo antes de ganhar. Ao coletar, vai pra aba Pets."}),
    48:R({type:"equip", amt:"Nv. 48", rar:"lendaria", name:"Botas Aladas de Pétala",
      img:"assets/passe/equip-botas-transparente.webp", slot:"Botas · Lendárias (exclusivas do passe)",
      desc:"Botas com asas de pétala. A carta equipada parece flutuar ao andar — visual que nenhum equipamento atual tem.",
      attrs:["<b>Atributo especial:</b> velocidade de lendária com vida extra",
             "<b>Habilidade — Passo Leve:</b> a carta não é empurrada por habilidades de empurrão"]}),
    50:R({type:"bau", bau:"especial", bauTitle:"Baú Sakura do Passe", amt:"1",
      name:"Baú Sakura do Passe", img:"assets/bau-especial.webp",
      desc:"Fecha o Passe Real no nível 50. O Real Premium continua até o 80."})
  },
  premium:{
    30:R({type:"moldura", amt:"Nv. 30", name:"Moldura Geométrica Dourada",
      img:"assets/molduras/moldura-passe-premium.webp", frameId:"moldura-passe-premium",
      desc:"A moldura prêmio do passe, vazia e sem avatar dentro: formato geométrico meio quadrado, sakura com dourado de prêmio. Ao coletar, vai pra parte de Molduras e encaixa em qualquer avatar — o avatar do passe é outro prêmio, separado."}),
    38:R({type:"equip", amt:"Nv. 38", rar:"lendaria", name:"Leque Dourado da Corte",
      img:"assets/passe/equip-leque-transparente.webp", slot:"Acessório · Lendário (exclusivo do passe)",
      desc:"Leque de guerra da corte sakura, todo dourado. Nenhum acessório existente se parece com ele.",
      attrs:["<b>Atributo especial:</b> vida e ataque de acessório lendário, com ritmo mais rápido",
             "<b>Habilidade — Vento da Corte:</b> a cada 5 ataques, o próximo empurra o alvo um pouquinho pra trás"]}),
    45:R({type:"banner", amt:"Nv. 45", name:"Banner Fênix Dourada", img:"assets/banners/banner-passe-fenix.webp",
      wide:true, bannerId:"banner-passe-fenix",
      desc:"Banner premium da temporada: fênix dourada e troféu. Só quem tem o Passe Real Premium e chega no Nv. 45. Vai pra aba Banner do Perfil."}),
    60:R({type:"equip", amt:"Nv. 60", rar:"mitica", name:"Colar Coração Sakura",
      img:"assets/passe/equip-colar-transparente.webp", slot:"Acessório · Mítico (exclusivo do passe)",
      desc:"Coração de Cristal rosa com a flor de cerejeira dentro. O atributo é forte, mas dentro do teto mítico — o passe dá visual e um empurrão, não pay-to-win.",
      attrs:["<b>Atributo especial:</b> vida de acessório mítico com ataque extra",
             "<b>Habilidade — Coração que Floresce:</b> ao cair abaixo de 30% de vida, a carta se cura 10% uma vez por batalha"]}),
    65:R({type:"banner", amt:"Nv. 65", name:"Banner Eclipse Sakura", img:"assets/banners/banner-passe-eclipse.webp",
      wide:true, bannerId:"banner-passe-eclipse",
      desc:"Banner premium sombrio da temporada, pro lado da sombra do Nocthar. Vai pra aba Banner do Perfil."}),
    70:R({type:"titulo", amt:"Nv. 70", name:"Título: Lenda da Sakura", tituloId:"lenda-da-sakura",
      desc:"Título de jogador exclusivo do Passe Real Premium. Aparece embaixo do seu nome no lobby e no perfil — escolha na aba Título do Perfil."}),
    80:R({type:"equip", amt:"Nv. 80", rar:"mitica", name:"Katana Sakura",
      img:"assets/passe/katana-transparente.webp", slot:"Arma · Mítica (final do Real Premium)",
      desc:"A recompensa final da temporada, no nível 80: lâmina de Cristal rosa com guarda dourada em flor de cerejeira. Entra no espaço de arma dos equipamentos, dentro do teto mítico.",
      attrs:["<b>Atributo especial:</b> ataque de arma mítica com velocidade de ataque extra",
             "<b>Habilidade — Golpe de Pétalas:</b> ataques têm 15% de chance de soltar uma pétala que causa dano extra em área pequena"]})
  }
};
function buildTrack(track){
  var out = [];
  for (var lv = 1; lv <= TRACK_LEN[track]; lv++)
    out.push(SPECIALS[track][lv] || filler(track, lv));
  return out;
}
var TRACKS = {free:buildTrack("free"), cristal:buildTrack("cristal"), premium:buildTrack("premium")};
var TRACK_NAME = {free:"Grátis", cristal:"Passe Real", premium:"Passe Real Premium"};
var RAR_NAME = {comum:"Comum", rara:"Rara", epica:"Épica roxa", lendaria:"Lendária", mitica:"Mítica"};
var RAR_COR = {comum:"#aebdd0", rara:"#4aa8e0", epica:"#a678ff", lendaria:"#ffc94d", mitica:"#ff5c7a"};
var DEST = {ryos:"Carteira (Ryōs de Ouro)", cristal:"Carteira (Cristal)",
  carta:"Cópias da carta — Coleção", essencia:"Essência de Pet — aba Pets",
  bau:"Abre na hora, clicando no baú", equip:"Coleção › Equipamentos",
  banner:"Perfil › Banner", avatar:"Catálogo de Avatares", moldura:"Perfil › Molduras",
  titulo:"Perfil › Título", pet:"Aba Pets"};

/* estado do passe (vive na sessão, igual aos outros sistemas) */
var state = { level:1, xp:0, owned:{free:true, cristal:false, premium:false},
  claimed:{}, premiumBonus:false,
  counters:{wins:0, towers:0, cards:0, chests:0, campaign:0, arenaUp:0, collects:0},
  missionsDone:{} };
function rewardAt(track, lv){ return TRACKS[track][lv-1]; }
function isSpecial(track, lv){
  var r = rewardAt(track, lv);
  return ["pet","banner","avatar","moldura","titulo","equip"].indexOf(r.type) >= 0;
}
function claimableList(){
  var out = [];
  ["free","cristal","premium"].forEach(function(tr){
    for (var lv = 1; lv <= state.level; lv++){
      var r = rewardAt(tr, lv);
      if (r && r.type !== "vazio" && state.owned[tr] && !state.claimed[tr + "-" + lv])
        out.push({track:tr, lv:lv, r:r});
    }
  });
  return out;
}

/* ---------- abrir / fechar a aba ---------- */
var passOpen = false;
function openPass(){
  ["__closeTrail","__closeCollection","__closeCampaign","__closeShop",
   "__closeEvents","__closeProfile","__closePets"].forEach(function(k){
    if (window[k]) window[k]();
  });
  passOpen = true;
  renderTrack();
  $("passe").classList.add("open");
  $("passe").setAttribute("aria-hidden", "false");
  document.body.classList.add("passe-open");
  startPetals();
  $("psClose").focus({preventScroll:true});
}
function closePass(){
  passOpen = false;
  $("passe").classList.remove("open");
  $("passe").setAttribute("aria-hidden", "true");
  document.body.classList.remove("passe-open");
  stopPetals();
  updateBadge();
}
$("sidePasse").addEventListener("click", openPass);
$("psClose").addEventListener("click", closePass);
document.addEventListener("keydown", function(e){
  if (e.key !== "Escape" || !passOpen) return;
  var open = document.querySelector(".ps-modal-back.on");
  if (open) closeModal(open.id); else closePass();
});
window.__openPasse = openPass;
window.__closePasse = closePass;

/* ---------- trilha ---------- */
function rewardIcon(r){
  if (r.img) return '<img class="art' + (r.wide ? " wide" : "") + '" src="' + r.img + '" alt="" loading="lazy">';
  if (r.type === "ryos") return '<img class="art" src="assets/ryo.webp?v=2026.12.16.12" alt="" loading="lazy">';
  if (r.type === "cristal") return '<img class="art" src="assets/cristal.webp?v=2026.12.16.12" alt="" loading="lazy">';
  if (r.type === "carta") return '<span class="ico carta" style="--rc:' + RAR_COR[r.rar] + '"></span>';
  if (r.type === "essencia") return '<span class="ico essencia">✿</span>';
  if (r.type === "titulo") return '<span class="ico titulo">★</span>';
  return '<span class="ico essencia">✿</span>';
}
function shortName(r){
  if (r.type === "carta") return "carta " + RAR_NAME[r.rar].replace(" roxa", "");
  if (r.type === "ryos") return "Ryōs";
  if (r.type === "cristal") return "Cristal";
  if (r.type === "essencia") return "Essência";
  return r.name;
}
function renderTrack(){
  var html = "";
  for (var lv = 1; lv <= 80; lv++){
    var reached = lv <= state.level;
    html += '<div class="ps-row' + (reached ? " reached" : "") +
      (lv === state.level ? " current" : "") + '" id="ps-row-' + lv +
      '"><div class="ps-lv">' + lv + "</div>";
    ["free","cristal","premium"].forEach(function(tr){
      var r = rewardAt(tr, lv), key = tr + "-" + lv;
      if (!r){
        html += '<div class="ps-reward empty" aria-label="Trilha ' + TRACK_NAME[tr] +
          ' termina no nível ' + TRACK_LEN[tr] + '"><span class="amt">—</span>' +
          '<span class="lbl">fim do ' + TRACK_NAME[tr] + '</span>' +
          '<span class="state">até o Nv. ' + TRACK_LEN[tr] + "</span></div>";
        return;
      }
      if (r.type === "vazio"){
        html += '<button type="button" class="ps-reward empty" data-track="' + tr +
          '" data-lv="' + lv + '" aria-label="Nível ' + lv +
          ' grátis, sem prêmio"><span class="amt">—</span>' +
          '<span class="lbl">sem prêmio</span><span class="state">Grátis</span></button>';
        return;
      }
      var claimed = !!state.claimed[key];
      var can = reached && state.owned[tr] && !claimed;
      var cls = "ps-reward" + (isSpecial(tr, lv) ? " special" : "") +
        (can ? " claimable" : "") + (claimed ? " claimed" : "") +
        (!state.owned[tr] ? " locked-tier" : "");
      var st = claimed ? "✓ Coletado" : can ? "Coletar" :
        !state.owned[tr] ? "🔒 " + TRACK_NAME[tr] : "Nv. " + lv;
      html += '<button type="button" class="' + cls + '" data-track="' + tr +
        '" data-lv="' + lv + '" aria-label="Nível ' + lv + " " + TRACK_NAME[tr] +
        ": " + r.name + '">' + rewardIcon(r) +
        '<span class="amt">' +
        (["carta","ryos","cristal","essencia"].indexOf(r.type) >= 0 ? r.amt + " · " : "") +
        shortName(r) + "</span>" +
        (r.rar ? '<span class="rar" style="background:' + RAR_COR[r.rar] + '">' +
          RAR_NAME[r.rar] + "</span>" : "") +
        '<span class="state">' + st + "</span></button>";
    });
    html += "</div>";
  }
  $("psTrackScroll").innerHTML = html;
  $("psTrackScroll").querySelectorAll(".ps-reward[data-track]").forEach(function(b){
    b.addEventListener("click", function(){
      openDetail(b.getAttribute("data-track"), +b.getAttribute("data-lv"));
    });
  });
  renderHead();
}
function renderHead(){
  $("psLevel").textContent = state.level;
  $("psXp").textContent = state.level >= 80 ? 100 : state.xp;
  $("psBar").style.width = (state.level >= 80 ? 100 : state.xp) + "%";
  var n = claimableList().length;
  $("psClaimableLabel").textContent = n === 0 ? "Nada pra coletar agora" :
    n + (n === 1 ? " recompensa pronta" : " recompensas prontas");
  $("psOwnedChip").textContent = "Trilha: " +
    (state.owned.premium ? "Passe Real Premium" : state.owned.cristal ? "Passe Real" : "Grátis");
  $("psBuyBtn").textContent = state.owned.premium ? "Real Premium ativo ✓" :
    state.owned.cristal ? "Subir pro Real Premium" : "Comprar passe";
  var bal = window.__wallet ? window.__wallet().cristal : 0;
  document.querySelectorAll("[data-ps-cristal]").forEach(function(el){
    el.textContent = fmt(bal);
  });
  updateBadge();
}
function updateBadge(){
  var b = $("passeBadge"); if (!b) return;
  var n = claimableList().length;
  b.textContent = n; b.style.display = n ? "" : "none";
}
function addPetalas(amount){
  if (state.level >= 80){ toast("Nível máximo do passe: 80. Temporada completa!"); return; }
  state.xp += amount;
  var ups = 0;
  while (state.xp >= 100 && state.level < 80){ state.xp -= 100; state.level++; ups++; }
  if (state.level >= 80) state.xp = 100;
  toast(ups ? "Subiu pro nível " + state.level + " do passe! Novas recompensas liberadas." :
    "+" + amount + " Pétalas · " + state.xp + "/100 pro nível " + (state.level + 1));
  if (passOpen) renderTrack(); else updateBadge();
}

/* ---------- coletar: entrega de verdade nos sistemas do jogo ---------- */
function grantCardCopies(r){
  var arena = window.__player ? Math.max(0, window.__player().arena) : 0;
  var pool = [];
  var rar = window.__CARD_RARITY || {}, byArena = window.__ARENA_CARDS || {};
  for (var a = 0; a <= arena; a++)
    (byArena[a] || []).forEach(function(id){ if (rar[id] === r.rar) pool.push(id); });
  if (!pool.length){
    /* raridade ainda fora do pool da arena: entrega a maior raridade
       já liberada (nunca fura a régua Rara 2+/Épica 3+/Lendária 7+/Mítica 8+) */
    var ordem = ["comum","rara","epica","lendaria","mitica"];
    for (var oi = ordem.indexOf(r.rar) - 1; oi >= 0 && !pool.length; oi--)
      for (var a2 = 0; a2 <= arena; a2++)
        (byArena[a2] || []).forEach(function(id){ if (rar[id] === ordem[oi]) pool.push(id); });
  }
  if (!pool.length || !window.__grantCard) return r.name;
  var id = pool[Math.floor(Math.random() * pool.length)];
  var res = window.__grantCard(id, r.val || 1);
  var nome = (window.__CARD_NAME || {})[id] || id;
  return (r.val || 1) + "x " + nome + (res && res.novo ? " (carta nova!)" : "");
}
function grant(r){
  switch (r.type){
    case "ryos": if (window.__addWallet) window.__addWallet(r.val, 0); return r.name;
    case "cristal": if (window.__addWallet) window.__addWallet(0, r.val); return r.name;
    case "essencia": if (window.__addEssencia) window.__addEssencia(r.val); return r.name;
    case "carta": return grantCardCopies(r);
    case "bau":
      closePass();
      if (window.__openChest)
        window.__openChest(r.bau, r.bauTitle ? {title:r.bauTitle} : null);
      return r.name;
    case "equip":
      if (window.__EQ){
        var it = window.__EQ.ITEMS.filter(function(x){ return x.name === r.name; })[0];
        if (it) window.__EQ.grant(it, 1); /* recompensa = +1 instância na mochila */
      }
      return r.name + " (+1 na mochila)";
    case "avatar": unlocks.avatar = true; return r.name + " (catálogo de Avatares)";
    case "moldura": unlocks.frames[r.frameId] = true; return r.name + " (Perfil › Molduras)";
    case "banner": unlocks.banners[r.bannerId] = true; return r.name + " (Perfil › Banner)";
    case "titulo": unlocks.titulo = r.tituloId; return r.name + " (Perfil › Título)";
    case "pet": unlocks.pet = true; return r.name + " (aba Pets)";
    default: return r.name;
  }
}
function collect(track, lv, silent){
  var r = rewardAt(track, lv);
  state.claimed[track + "-" + lv] = true;
  state.counters.collects++;
  var got = grant(r);
  if (!silent) toast("Coletado: " + got + " ✓");
  return got;
}
$("psClaimAll").addEventListener("click", function(){
  var list = claimableList(), baus = [];
  list.forEach(function(c){
    if (c.r.type === "bau") baus.push(c); else collect(c.track, c.lv, true);
  });
  if (baus.length){
    var first = baus[0];
    baus.slice(1).forEach(function(c){ collect(c.track, c.lv, true); });
    collect(first.track, first.lv, true);
    toast(list.length + " recompensas coletadas — abrindo o baú do passe! ✓");
    return;
  }
  toast(list.length ? list.length + (list.length === 1 ?
    " recompensa coletada" : " recompensas coletadas") + " ✓" :
    "Nada pra coletar — suba de nível nas missões.");
  renderTrack();
});
function scrollToRow(lv){
  var row = $("ps-row-" + lv), box = $("psTrackScroll");
  if (row && box) box.scrollTop = Math.max(0, row.offsetTop - 90);
}
$("psGoCurrent").addEventListener("click", function(){ scrollToRow(state.level); });
$("psGoPet").addEventListener("click", function(){ scrollToRow(40); openPet(); });
$("psGoFinal").addEventListener("click", function(){ scrollToRow(80); });

/* ---------- detalhe ---------- */
function defaultDesc(r){
  if (r.type === "carta") return "Carta " + RAR_NAME[r.rar].toLowerCase() + " das suas arenas.";
  if (r.type === "essencia") return "Essência de Pet é a comida dos pets — é um item só, sem comida separada. Alimenta e evolui qualquer pet, incluindo a Hanami.";
  if (r.type === "ryos") return "Ryōs de Ouro pra melhorar cartas e comprar na loja.";
  if (r.type === "cristal") return "Cristal de volta ao longo da trilha — ajuda a pagar o próximo passe.";
  if (r.type === "bau") return "Baú das suas arenas.";
  return "";
}
function openDetail(track, lv){
  var r = rewardAt(track, lv);
  $("psDetailTitle").textContent = r.name;
  var claimed = !!state.claimed[track + "-" + lv];
  var reached = lv <= state.level, owned = state.owned[track];
  var body = '<div class="ps-detail-stage">';
  if (r.img) body += '<img class="' + (r.wide ? "wide" : "") + '" src="' + r.img + '" alt="' + r.name + '">';
  else if (r.type === "carta") body += '<div class="ps-detail-icon"><span class="ico" style="--rc:' + RAR_COR[r.rar] + '"></span></div>';
  else if (r.type === "essencia") body += '<div class="ps-detail-icon" style="font-size:64px">✿</div>';
  else if (r.type === "titulo") body += '<div class="ps-detail-icon" style="font-size:64px">★</div>';
  else if (r.type === "ryos") body += '<img src="assets/ryo.webp?v=2026.12.16.12" alt="Ryōs de Ouro">';
  else if (r.type === "cristal") body += '<img src="assets/cristal.webp?v=2026.12.16.12" alt="Cristal">';
  if (r.type === "moldura")
    body += '<span class="empty-note"><span class="sil">◯</span>centro vazio<br>entra o avatar escolhido</span>';
  body += "</div>";
  body += '<p class="sub">' + (r.desc || defaultDesc(r)) + "</p>";
  body += '<div class="ps-kv">' +
    "<div><small>Onde está</small><b>Trilha " + TRACK_NAME[track] + " · Nv. " + lv + "</b></div>" +
    "<div><small>Pra onde vai</small><b>" + DEST[r.type] + "</b></div>" +
    (r.rar ? "<div><small>Raridade</small><b>" + RAR_NAME[r.rar] + "</b></div>" : "") +
    (r.slot ? "<div><small>Espaço</small><b>" + r.slot + "</b></div>" : "") +
    "</div>";
  if (r.attrs) body += '<ul class="ps-attr-list">' +
    r.attrs.map(function(a){ return "<li>" + a + "</li>"; }).join("") + "</ul>";
  $("psDetailBody").innerHTML = body;
  var acts = "";
  if (r.type === "pet")
    acts += '<button class="ps-btn gold" id="psDetailPet3d" type="button">Ver a Hanami em 3D</button>';
  if (r.type !== "vazio"){
    if (claimed) acts += '<button class="ps-btn ghost" disabled type="button">✓ Coletado → ' + DEST[r.type] + "</button>";
    else if (!owned) acts += '<button class="ps-btn gold" id="psDetailBuy" type="button">Desbloquear trilha ' + TRACK_NAME[track] + "</button>";
    else if (!reached) acts += '<button class="ps-btn ghost" disabled type="button">Chegue no nível ' + lv + " pra coletar</button>";
    else acts += '<button class="ps-btn pink" id="psDetailCollect" type="button">Coletar agora</button>';
  }
  acts += '<button class="ps-btn ghost" data-ps-close="psDetailBack" type="button">Fechar</button>';
  $("psDetailActions").innerHTML = acts;
  bindClose($("psDetailActions"));
  var c = $("psDetailCollect");
  if (c) c.addEventListener("click", function(){
    collect(track, lv); closeModal("psDetailBack");
    if (passOpen) renderTrack(); else updateBadge();
  });
  var b = $("psDetailBuy");
  if (b) b.addEventListener("click", function(){ closeModal("psDetailBack"); openBuy(); });
  var p = $("psDetailPet3d");
  if (p) p.addEventListener("click", function(){ closeModal("psDetailBack"); openPet(); });
  openModal("psDetailBack");
}

/* ---------- compra com Cristal (saldo real do jogo) ---------- */
function openBuy(){ renderBuy(); openModal("psBuyBack"); }
function renderBuy(){
  var upPrice = state.owned.cristal ? 700 : 1200;
  var html = '<article class="ps-buy-card"><h3>Passe Real</h3><p class="price">500 Cristais</p><ul>' +
    "<li><b>50 espaços de prêmio</b> (Grátis + Passe Real)</li><li><b>Pet Hanami no Nv. 40</b></li>" +
    "<li>Avatar solto (Nv. 15), moldura vazia (Nv. 25) e banner</li>" +
    "<li>2 equipamentos exclusivos</li><li>Baú Sakura do Passe</li></ul>" +
    (state.owned.cristal ? '<button class="ps-btn ghost" disabled type="button">✓ Já é seu</button>' :
      '<button class="ps-btn pink" data-ps-buy="cristal" type="button">Comprar — 500 Cristais</button>') +
    "</article>";
  html += '<article class="ps-buy-card premium"><span class="flag">TODOS OS PRÊMIOS</span>' +
    '<h3>Passe Real Premium</h3><p class="price">' +
    (state.owned.cristal ? "700 Cristais (diferença)" : "1.200 Cristais") + "</p><ul>" +
    "<li><b>80 espaços — TODOS os prêmios</b> das três trilhas</li>" +
    "<li>Começa com <b>+5 níveis</b> na hora</li>" +
    "<li>Moldura geométrica dourada vazia (Nv. 30)</li>" +
    "<li>2 banners premium + título</li><li>Katana Sakura mítica no Nv. 80</li></ul>" +
    (state.owned.premium ? '<button class="ps-btn ghost" disabled type="button">✓ Já é seu</button>' :
      '<button class="ps-btn gold" data-ps-buy="premium" type="button">Comprar — ' +
      fmt(upPrice) + " Cristais</button>") + "</article>";
  $("psBuyCards").innerHTML = html;
  $("psBuyCards").querySelectorAll("[data-ps-buy]").forEach(function(btn){
    btn.addEventListener("click", function(){ tryBuy(btn.getAttribute("data-ps-buy")); });
  });
  renderHead();
}
function tryBuy(which){
  var price = which === "cristal" ? 500 : (state.owned.cristal ? 700 : 1200);
  var bal = window.__wallet ? window.__wallet().cristal : 0;
  if (bal < price){
    $("psShopArea").innerHTML =
      '<h3 style="font-family:Fredoka,sans-serif;font-size:19px;margin:16px 0 0">Faltam ' +
      fmt(price - bal) + ' Cristais</h3><p class="sub">Cristal se ganha jogando: baús, ' +
      "Baú Diário, Trilha de Troféus e a própria trilha do passe. A compra de Cristal " +
      "com dinheiro real chega em breve na loja.</p>";
    toast("Saldo insuficiente: faltam " + fmt(price - bal) + " Cristais.");
    return;
  }
  if (!window.__spendWallet || !window.__spendWallet(0, price)) return;
  if (which === "cristal"){
    state.owned.cristal = true;
    toast("Passe Real desbloqueado! " + claimableList().length + " recompensas prontas pra coletar.");
  } else {
    state.owned.premium = true; state.owned.cristal = true;
    if (!state.premiumBonus){
      state.premiumBonus = true;
      state.level = Math.min(80, state.level + 5);
      if (state.level >= 80) state.xp = 100;
    }
    toast("Passe Real Premium ativo: +5 níveis (agora Nv. " + state.level + ") e " +
      claimableList().length + " recompensas prontas!");
  }
  $("psShopArea").innerHTML = "";
  closeModal("psBuyBack");
  renderTrack();
}
$("psBuyBtn").addEventListener("click", openBuy);

/* ---------- missões (progresso real do jogo) ---------- */
var MISSIONS = [
  {group:"Missões diárias", when:"renovam jogando", items:[
    {id:"d1", t:"Vença 3 batalhas", d:"Qualquer modo conta.", counter:"wins", goal:3, xp:50},
    {id:"d2", t:"Destrua 5 torres", d:"Laterais e a do Rei contam igual.", counter:"towers", goal:5, xp:50},
    {id:"d3", t:"Abra 1 baú", d:"Qualquer baú, incluindo o Diário.", counter:"chests", goal:1, xp:40},
    {id:"d4", t:"Use 10 cartas em batalha", d:"Qualquer raridade.", counter:"cards", goal:10, xp:60}]},
  {group:"Missões semanais", when:"a semana do passe", items:[
    {id:"s1", t:"Vença 15 batalhas", d:"O coração da semana do passe.", counter:"wins", goal:15, xp:300},
    {id:"s2", t:"Complete 3 fases do Modo História", d:"A campanha também conta.", counter:"campaign", goal:3, xp:200},
    {id:"s3", t:"Destrua 25 torres", d:"Uma por uma, sem pressa.", counter:"towers", goal:25, xp:160},
    {id:"s4", t:"Use 60 cartas em batalha", d:"Invocando sem parar.", counter:"cards", goal:60, xp:140}]},
  {group:"Missões da temporada", when:"valem a temporada toda", items:[
    {id:"t1", t:"Vença 50 batalhas na temporada", d:"Pra fechar com folga.", counter:"wins", goal:50, xp:800},
    {id:"t2", t:"Suba 1 arena", d:"Na Trilha de Troféus.", counter:"arenaUp", goal:1, xp:500},
    {id:"t3", t:"Colete 40 recompensas do passe", d:"Qualquer trilha conta.", counter:"collects", goal:40, xp:500}]}
];
function renderMissions(){
  var html = "";
  MISSIONS.forEach(function(g){
    html += '<h3 class="ps-group-title">' + g.group +
      ' <span class="tag">' + g.when + "</span></h3>";
    g.items.forEach(function(m){
      var done = !!state.missionsDone[m.id];
      var prog = Math.min(state.counters[m.counter] || 0, m.goal);
      var pct = Math.round(prog / m.goal * 100);
      var ready = !done && prog >= m.goal;
      html += '<article class="ps-mission' + (done ? " done" : "") + '"><h3>' + m.t +
        "</h3><p>" + m.d + '</p><div class="ps-mbar"><i style="width:' +
        (done ? 100 : pct) + '%"></i></div><div class="ps-mfoot">' +
        '<span class="ps-petalas">✿ +' + m.xp + ' Pétalas</span>' +
        '<span style="font-weight:900;color:#d9c8f2;font-size:13px">' +
        (done ? "Concluída ✓" : prog + " / " + m.goal) + "</span></div>" +
        (ready ? '<div style="margin-top:9px"><button type="button" class="ps-btn pink" ' +
          'data-ps-mission="' + m.id + '" data-xp="' + m.xp + '">Coletar Pétalas</button></div>' : "") +
        "</article>";
    });
  });
  $("psMissionGroups").innerHTML = html;
  $("psMissionGroups").querySelectorAll("[data-ps-mission]").forEach(function(btn){
    btn.addEventListener("click", function(){
      state.missionsDone[btn.getAttribute("data-ps-mission")] = true;
      renderMissions();
      addPetalas(+btn.getAttribute("data-xp"));
    });
  });
}
$("psMissionsBtn").addEventListener("click", function(){
  renderMissions(); openModal("psMissionsBack");
});

/* progresso real: batalha, baú, campanha e subida de arena alimentam
   as missões sem mexer nos sistemas que já existem */
if (window.__recordBattleResult){
  var origBattle = window.__recordBattleResult;
  window.__recordBattleResult = function(r){
    var out = origBattle(r);
    r = r || {};
    if (r.win) state.counters.wins++;
    state.counters.towers += Math.max(0, r.towersDestroyed || 0);
    state.counters.cards += Math.max(0, r.cardsPlayed || 0);
    return out;
  };
}
if (window.__openChest){
  var origChest = window.__openChest;
  window.__openChest = function(id, opts){
    state.counters.chests++;
    return origChest(id, opts);
  };
}
if (window.__completeCampaignStage){
  var origStage = window.__completeCampaignStage;
  window.__completeCampaignStage = function(id, stars){
    var before = window.__campaignStageDone ? window.__campaignStageDone(id) : 0;
    var out = origStage(id, stars);
    if (!before && out) state.counters.campaign++;
    return out;
  };
}
var lastArena = window.__player ? window.__player().arena : 0;
if (window.__onTrophies) window.__onTrophies(function(){
  var a = window.__player ? window.__player().arena : lastArena;
  if (a > lastArena) state.counters.arenaUp += a - lastArena;
  lastArena = Math.max(lastArena, a);
});

/* ---------- modais ---------- */
function openModal(id){ $(id).classList.add("on"); }
function closeModal(id){
  $(id).classList.remove("on");
  if (id === "psPetBack") petVisible = false;
}
function bindClose(root){
  root.querySelectorAll("[data-ps-close]").forEach(function(b){
    b.addEventListener("click", function(){ closeModal(b.getAttribute("data-ps-close")); });
  });
}
bindClose(document);
["psBuyBack","psMissionsBack","psDetailBack","psPetBack"].forEach(function(id){
  $(id).addEventListener("click", function(e){ if (e.target === $(id)) closeModal(id); });
});

/* ---------- pétalas (só na aba do passe) ---------- */
var petalCtx = null, petalList = [], petalRaf = null, petalLast = 0;
var reduced = window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function sizePetals(){
  var c = $("psPetals");
  c.width = c.parentElement.clientWidth;
  c.height = c.parentElement.clientHeight;
}
function makePetals(){
  var c = $("psPetals"); petalList = [];
  var count = reduced ? 0 : 24;
  for (var i = 0; i < count; i++) petalList.push({
    x:Math.random()*c.width, y:Math.random()*c.height,
    s:5 + Math.random()*7, vy:22 + Math.random()*34, sway:14 + Math.random()*22,
    ph:Math.random()*6.28, rot:Math.random()*6.28, vr:(Math.random()-.5)*1.6,
    a:.45 + Math.random()*.5
  });
}
function drawPetals(ts){
  if (!passOpen){ petalRaf = null; return; }
  var c = $("psPetals");
  if (!petalCtx) petalCtx = c.getContext("2d");
  if (c.width !== c.parentElement.clientWidth ||
      c.height !== c.parentElement.clientHeight){ sizePetals(); makePetals(); }
  var dt = Math.min(.05, (ts - petalLast)/1000 || .016); petalLast = ts;
  var ctx = petalCtx; ctx.clearRect(0, 0, c.width, c.height);
  petalList.forEach(function(p){
    p.y += p.vy*dt; p.ph += dt*1.4; p.rot += p.vr*dt;
    var x = p.x + Math.sin(p.ph)*p.sway;
    if (p.y > c.height + 16){ p.y = -16; p.x = Math.random()*c.width; }
    ctx.save(); ctx.translate(x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = p.a;
    ctx.fillStyle = "#ffb7d1";
    ctx.beginPath();
    ctx.moveTo(0, -p.s);
    ctx.bezierCurveTo(p.s*.9, -p.s*.6, p.s*.7, p.s*.7, 0, p.s);
    ctx.bezierCurveTo(-p.s*.7, p.s*.7, -p.s*.9, -p.s*.6, 0, -p.s);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.55)";
    ctx.beginPath(); ctx.ellipse(-p.s*.25, -p.s*.25, p.s*.22, p.s*.4, .5, 0, 6.29); ctx.fill();
    ctx.restore();
  });
  petalRaf = requestAnimationFrame(drawPetals);
}
function startPetals(){
  if (reduced || petalRaf) return;
  sizePetals(); if (!petalList.length) makePetals();
  petalLast = performance.now();
  petalRaf = requestAnimationFrame(drawPetals);
}
function stopPetals(){
  if (petalRaf) cancelAnimationFrame(petalRaf);
  petalRaf = null;
  var c = $("psPetals");
  if (petalCtx) petalCtx.clearRect(0, 0, c.width, c.height);
}
window.addEventListener("resize", function(){
  if (passOpen){ sizePetals(); makePetals(); }
});

/* ---------- pet 3D: Hanami ---------- */
var petVisible = false, petInit = false, petSpin = true, petJumpT = 0, petFrameStart = null;
function openPet(){
  openModal("psPetBack"); petVisible = true;
  if (!petInit){ initPet3D(); petInit = true; }
  else if (petFrameStart) petFrameStart();
}
$("psPetSpin").addEventListener("click", function(){
  petSpin = !petSpin;
  this.textContent = petSpin ? "Pausar giro" : "Girar";
});
$("psPetJump").addEventListener("click", function(){ petJumpT = 1; });
function initPet3D(){
  var canvas = $("psPetCanvas");
  if (!window.THREE){ toast("O 3D não carregou nesse aparelho."); return; }
  var renderer = new THREE.WebGLRenderer({canvas:canvas, antialias:true, alpha:true});
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(38, 1, .1, 50);
  camera.position.set(0, 2.1, 7.4); camera.lookAt(0, 1.25, 0);
  scene.add(new THREE.HemisphereLight(0xffe3ef, 0x382064, .95));
  var key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(3.5, 6, 4); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); scene.add(key);
  var rim = new THREE.DirectionalLight(0xff9ec4, .8);
  rim.position.set(-4, 3, -4); scene.add(rim);
  function mat(color, rough){
    return new THREE.MeshStandardMaterial({color:color,
      roughness:rough == null ? .65 : rough, metalness:0});
  }
  var pink = mat(0xffb7c9), pinkD = mat(0xff8fab), cream = mat(0xfff3e8),
      white = mat(0xffffff, .5), dark = mat(0x2b1830, .35),
      purple = mat(0x7a4fd0, .7), gold = mat(0xffc94d, .35), rose = mat(0xe83e7d, .5);
  gold.metalness = .55;
  var fox = new THREE.Group(); scene.add(fox);
  function ball(parent, m, x, y, z, sx, sy, sz){
    var mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 22), m);
    mesh.position.set(x, y, z); mesh.scale.set(sx, sy, sz);
    mesh.castShadow = true; parent.add(mesh); return mesh;
  }
  ball(fox, pink, 0, .72, 0, .78, .72, .68);
  ball(fox, cream, 0, .62, .42, .5, .55, .34);
  ball(fox, pink, -.62, .34, .28, .34, .3, .5);
  ball(fox, pink, .62, .34, .28, .34, .3, .5);
  ball(fox, cream, -.3, .14, .62, .2, .14, .3);
  ball(fox, cream, .3, .14, .62, .2, .14, .3);
  ball(fox, pink, -.42, .52, .52, .17, .42, .17);
  ball(fox, pink, .42, .52, .52, .17, .42, .17);
  var head = new THREE.Group(); head.position.set(0, 1.72, 0); fox.add(head);
  ball(head, pink, 0, 0, 0, .88, .78, .76);
  ball(head, cream, 0, -.34, .5, .52, .4, .42);
  ball(head, white, -.42, -.28, .58, .26, .2, .18);
  ball(head, white, .42, -.28, .58, .26, .2, .18);
  [-1,1].forEach(function(s){
    var ear = new THREE.Mesh(new THREE.ConeGeometry(.34, .95, 20), pinkD);
    ear.position.set(s*.55, .78, -.05); ear.rotation.z = -s*.22;
    ear.castShadow = true; head.add(ear);
    var inner = new THREE.Mesh(new THREE.ConeGeometry(.19, .6, 16), cream);
    inner.position.set(s*.52, .72, .14); inner.rotation.z = -s*.22; head.add(inner);
    ball(head, cream, s*.78, .28, .1, .16, .3, .16);
    ball(head, dark, s*.34, .08, .68, .13, .17, .08);
    ball(head, white, s*.3, .16, .75, .045, .06, .03);
    var cheek = ball(head, rose, s*.58, -.22, .6, .15, .09, .05);
    cheek.material = new THREE.MeshStandardMaterial({color:0xff7fa8, roughness:.8,
      transparent:true, opacity:.75});
  });
  ball(head, dark, 0, -.22, .88, .09, .07, .06);
  var mouth = new THREE.Mesh(new THREE.TorusGeometry(.11, .028, 10, 20, Math.PI), dark);
  mouth.position.set(0, -.34, .84); mouth.rotation.z = Math.PI; head.add(mouth);
  var flower = new THREE.Group();
  flower.position.set(.48, .62, .42); flower.rotation.set(-.4, .3, .2); head.add(flower);
  for (var f = 0; f < 5; f++){
    var petal = ball(flower, pinkD, Math.cos(f/5*6.283)*.17,
      Math.sin(f/5*6.283)*.17, 0, .15, .11, .05);
    petal.rotation.z = f/5*6.283;
  }
  ball(flower, gold, 0, 0, .05, .07, .07, .05);
  var scarf = new THREE.Mesh(new THREE.TorusGeometry(.55, .17, 14, 32), purple);
  scarf.position.set(0, 1.12, .08); scarf.rotation.x = Math.PI/2.25;
  scarf.castShadow = true; fox.add(scarf);
  var scarfTail = new THREE.Mesh(new THREE.BoxGeometry(.3, .62, .1), purple);
  scarfTail.position.set(.48, .78, .55); scarfTail.rotation.z = .18;
  scarfTail.castShadow = true; fox.add(scarfTail);
  ball(fox, gold, .48, .52, .62, .09, .12, .05);
  var tails = [];
  [-1,0,1].forEach(function(s){
    var tail = new THREE.Group(); tail.position.set(s*.45, .35, -.5); fox.add(tail);
    ball(tail, pink, 0, .35, -.25, .42, .62, .42);
    ball(tail, pink, s*.12, .95, -.42, .36, .5, .36);
    ball(tail, cream, s*.2, 1.42, -.5, .27, .38, .27);
    tail.rotation.z = s*.32; tails.push(tail);
  });
  var base = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.75, .28, 40), mat(0x4a2c7a, .55));
  base.position.y = -.14; base.receiveShadow = true; scene.add(base);
  var ring = new THREE.Mesh(new THREE.TorusGeometry(1.58, .055, 12, 48), gold);
  ring.position.y = .01; ring.rotation.x = Math.PI/2; scene.add(ring);
  var ground = new THREE.Mesh(new THREE.CircleGeometry(6, 40),
    new THREE.ShadowMaterial({opacity:.28}));
  ground.rotation.x = -Math.PI/2; ground.position.y = -.29;
  ground.receiveShadow = true; scene.add(ground);
  var petalGeo = new THREE.BufferGeometry(), pos = [];
  for (var p = 0; p < 90; p++)
    pos.push((Math.random()-.5)*7, Math.random()*4.4, (Math.random()-.5)*5);
  petalGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  var sprite = document.createElement("canvas"); sprite.width = sprite.height = 64;
  var sctx = sprite.getContext("2d"); sctx.fillStyle = "#ffb7d1";
  sctx.beginPath(); sctx.ellipse(32, 32, 15, 24, .6, 0, 6.29); sctx.fill();
  var points = new THREE.Points(petalGeo, new THREE.PointsMaterial({
    size:.16, map:new THREE.CanvasTexture(sprite), transparent:true,
    opacity:.85, depthWrite:false}));
  scene.add(points);
  var dragging = false, lastX = 0, targetRot = .5;
  fox.rotation.y = targetRot;
  canvas.addEventListener("pointerdown", function(e){
    dragging = true; lastX = e.clientX;
    try { canvas.setPointerCapture(e.pointerId); } catch(_){}
  });
  canvas.addEventListener("pointermove", function(e){
    if (!dragging) return;
    targetRot += (e.clientX - lastX)*.012; lastX = e.clientX;
  });
  ["pointerup","pointercancel"].forEach(function(ev){
    canvas.addEventListener(ev, function(){ dragging = false; });
  });
  function resize(){
    var w = canvas.clientWidth || 320, h = canvas.clientHeight || 350;
    renderer.setSize(w, h, false);
    camera.aspect = w/h; camera.updateProjectionMatrix();
  }
  resize(); window.addEventListener("resize", resize);
  var clock = new THREE.Clock(), frameOn = false;
  function frame(){
    if (!petVisible){ frameOn = false; return; }
    requestAnimationFrame(frame);
    var t = clock.getElapsedTime();
    if (petSpin && !dragging && !reduced) targetRot += .012;
    fox.rotation.y += (targetRot - fox.rotation.y)*.12;
    var jump = 0;
    if (petJumpT > 0){ petJumpT = Math.max(0, petJumpT - .022);
      jump = Math.sin((1 - petJumpT)*Math.PI)*.55; }
    fox.position.y = (reduced ? 0 : Math.sin(t*2)*.035) + jump;
    head.rotation.z = reduced ? 0 : Math.sin(t*1.6)*.05;
    head.rotation.x = jump ? -.18 : 0;
    tails.forEach(function(tail, i){
      tail.rotation.x = reduced ? 0 : Math.sin(t*2.2 + i*1.1)*.09;
    });
    points.rotation.y = t*.05;
    var arr = petalGeo.attributes.position;
    for (var i = 0; i < arr.count; i++){
      var y = arr.getY(i) - .006; if (y < 0) y = 4.4; arr.setY(i, y);
    }
    arr.needsUpdate = true;
    renderer.render(scene, camera);
  }
  petFrameStart = function(){ if (!frameOn){ frameOn = true; requestAnimationFrame(frame); } };
  petFrameStart();
}

/* save: Passe Sakura (nível, passes comprados, recompensas coletadas, missões) */
if (window.__SAVE) window.__SAVE.register("passe", {
  get: function(){
    return { lv:state.level, xp:state.xp, ow:state.owned, cl:state.claimed, pb:state.premiumBonus,
      ct:state.counters, md:state.missionsDone };
  },
  set: function(d){
    var U = window.__SAVE.util;
    state.level = Math.round(U.num(d.lv, 1, 1, 80));
    state.xp = Math.round(U.num(d.xp, 0, 0, 100));
    if (U.isObj(d.ow)) state.owned = { free:true, cristal:d.ow.cristal === true, premium:d.ow.premium === true };
    if (U.isObj(d.cl)){
      var cl = {};
      Object.keys(d.cl).forEach(function(k){
        if (d.cl[k] === true && /^(free|cristal|premium)-\d+$/.test(k)) cl[k] = true;
      });
      state.claimed = cl;
    }
    state.premiumBonus = d.pb === true;
    if (U.isObj(d.ct)) Object.keys(state.counters).forEach(function(k){
      state.counters[k] = Math.round(U.num(d.ct[k], 0, 0, 1e12));
    });
    if (U.isObj(d.md)){
      var md = {};
      Object.keys(d.md).forEach(function(k){ if (d.md[k] === true) md[k] = true; });
      state.missionsDone = md;
    }
    updateBadge();
    if (passOpen){ renderHead(); renderTrack(); }
  }
}, 90);

window.__passeState = function(){
  return {level:state.level, xp:state.xp, owned:state.owned,
    claimable:claimableList().length};
};
updateBadge();
})();
