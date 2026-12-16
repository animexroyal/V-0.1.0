/* ---------- eventos: missões diárias (24h) e conquistas ----------
   Conquistas = ACHIEVEMENTS do jogo original (nomes, metas e recompensas).
   Missões diárias provisórias (do QUEST_POOL original): o desenho final
   das diárias ainda vai ser definido, por isso a aba só estrutura. */
(function(){
function $(id){ return document.getElementById(id); }
function fmt(n){ return n.toLocaleString("pt-BR"); }
var CHECK = '<svg class="check" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="#22c55e"/><path d="M15 25l6 6 12-13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var TROPHY = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 6h20v6c6-2 10 1 10 6 0 6-5 10-11 11-1 3-3 5-6 6v5h7v6H14v-6h7v-5c-3-1-5-3-6-6C9 28 4 24 4 18c0-5 4-8 10-6V6z" fill="#ffc93c" stroke="#b45309" stroke-width="2.5"/><path d="M24 14l2 4.2 4.6.6-3.4 3.2.9 4.6L24 24.4l-4.1 2.2.9-4.6-3.4-3.2 4.6-.6z" fill="#fff7d6"/></svg>';
var ICONS = {
  win:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 6l22 22M40 6L18 28" stroke="#e5e7eb" stroke-width="5" stroke-linecap="round"/><path d="M27 33l7 7M21 33l-7 7" stroke="#d97706" stroke-width="5" stroke-linecap="round"/><circle cx="36" cy="42" r="3.4" fill="#ffc93c"/><circle cx="12" cy="42" r="3.4" fill="#ffc93c"/></svg>',
  summon:'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="10" width="24" height="32" rx="4" transform="rotate(-10 19 26)" fill="#7c3aed" stroke="#ddd6fe" stroke-width="2.5"/><rect x="18" y="8" width="24" height="32" rx="4" transform="rotate(8 30 24)" fill="#ec4899" stroke="#fbcfe8" stroke-width="2.5"/><path d="M30 16l2.2 4.8L37 22l-4.8 1.2L30 28l-2.2-4.8L23 22l4.8-1.2z" fill="#fff"/></svg>',
  tower:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 42V16l-3-8h8l2 5h10l2-5h8l-3 8v26z" fill="#a78bfa" stroke="#ddd6fe" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 42V32a4 4 0 0 1 8 0v10z" fill="#2a1450"/><circle cx="24" cy="22" r="3" fill="#ffc93c"/></svg>',
  play:'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="#2563eb" stroke="#bae6fd" stroke-width="3"/><path d="M19 15l14 9-14 9z" fill="#fff"/></svg>',
  upgrade:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6l13 15h-8v15H19V21h-8z" fill="#4ade80" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round"/><path d="M10 42h28" stroke="#ffc93c" stroke-width="4" stroke-linecap="round"/></svg>',
  streak:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M26 4L10 28h11l-3 16 18-26H24z" fill="#ffc93c" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/></svg>',
  level:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l6 12.6L44 18.4l-10.2 9.6 2.7 13.8L24 35.2l-12.5 6.6 2.7-13.8L4 18.4l14-1.8z" fill="#ffc93c" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/></svg>',
  chest:'<img src="assets/bau-comum.webp?v=2026.12.16.10" alt="">',
  camp:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 10l10-4 12 4 10-4v32l-10 4-12-4-10 4z" fill="#fde68a" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 6v32M30 10v32" stroke="#b45309" stroke-width="2.5"/></svg>',
  crown:'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M12 72L8 32l24 18L50 20l18 30 24-18-4 40z" fill="#f5c542" stroke="#c98a12" stroke-width="4" stroke-linejoin="round"/><rect x="12" y="74" width="76" height="10" rx="4" fill="#f5c542" stroke="#c98a12" stroke-width="4"/><circle cx="50" cy="56" r="7" fill="#ff4678"/></svg>'
};

/* XP do jogador (barra do lobby). Igual ao Clash Royale: o XP sobe o
   nível do jogador e o nível do jogador É o nível das torres. A vida e
   o dano finais combinam a base da arena atual com o nível do jogador
   (tabela TOWER_ARENA_BASE x TOWER_LEVEL_MULT, pronta para o código-
   fonte e o online); a IA usa os mesmos valores, equilibrada. */
var player = { level:1, xp:0, xpMax:100 };
function towerStats(level, arenaIdx){
  var arena = arenaIdx === undefined || arenaIdx === null
    ? (window.__player ? window.__player().arena : 1) : arenaIdx;
  return window.__towerStatsFor(level || player.level, arena);
}
window.__towerStats = towerStats;
function renderPlayer(){
  $("playerLvl").textContent = "Nível " + player.level;
  $("playerXpBar").style.width = Math.round(player.xp / player.xpMax * 100) + "%";
}
function addXp(n, opts){
  var antes = player.level;
  player.xp += n;
  while (player.xp >= player.xpMax){
    player.xp -= player.xpMax; player.level++;
    player.xpMax = Math.round(player.xpMax * 1.4);
  }
  renderPlayer();
  if (typeof updateBadge === "function") updateBadge();
  if (player.level > antes && !(opts && opts.silent))
    showToast("Você subiu para o nível " + player.level + "! Suas torres também subiram de nível.");
  return { level:player.level, xp:player.xp, xpMax:player.xpMax,
    leveledUp:player.level > antes };
}
window.__resetPlayerXp = function(){
  player = { level:1, xp:0, xpMax:100 };
  renderPlayer();
  updateBadge();
};

/* estatísticas de demonstração, coerentes com o lobby (20 troféus, Arena 1) */
var stats = { wins:3, losses:2, best:2, cards:4, maxCardLevel:1, towers:7, chests:2, camp:0, campEarly:0 };

/* missões diárias provisórias (QUEST_POOL do original) */
var DAILY = [
  {id:"win3",  icon:"win",     cor:"#ff7eb6", txt:"Vença 3 batalhas",        goal:3,  prog:1,  reward:{ryo:200, xp:50},          claimed:false},
  {id:"sum10", icon:"summon",  cor:"#a855f7", txt:"Invoque 10 personagens",  goal:10, prog:10, reward:{ryo:120, xp:30},          claimed:false},
  {id:"tow5",  icon:"tower",   cor:"#38bdf8", txt:"Destrua 5 torres",        goal:5,  prog:2,  reward:{ryo:180, xp:40},          claimed:false},
  {id:"upg",   icon:"upgrade", cor:"#4ade80", txt:"Melhore uma carta",       goal:1,  prog:0,  reward:{ryo:100, xp:40, cristal:3}, claimed:false}
];

/* conquistas do jogo original: nomes, descrições, metas e recompensas.
   Cada conquista também libera um avatar do perfil (campo avatar): os 20
   modelos começam bloqueados e só abrem ao coletar a conquista ligada.
   As 13 primeiras são as do código antigo; as 7 últimas são metas maiores
   de vitórias, troféus, baús e coleção, para fechar os 20 avatares. */
function trophiesNow(){ return window.__player ? window.__player().trofeus : 0; }
var ACH = [
  {id:"a_win1",   icon:"win",     cor:"#ff7eb6", name:"Primeira Vitória",    desc:"Vença 1 batalha",                       goal:1,  get:function(){return stats.wins;},         reward:{ryo:100,  cristal:5},   avatar:["avatar-01-ninja","Ninja"]},
  {id:"a_win10",  icon:"win",     cor:"#ff7eb6", name:"Guerreiro Veterano",  desc:"Vença 10 batalhas",                     goal:10, get:function(){return stats.wins;},         reward:{ryo:400,  cristal:15},  avatar:["avatar-03-samurai","Samurai"]},
  {id:"a_win50",  icon:"crown",   cor:"#ffc93c", name:"Lenda da Arena",      desc:"Vença 50 batalhas",                     goal:50, get:function(){return stats.wins;},         reward:{ryo:2000, cristal:50},  avatar:["avatar-10-cavaleiro","Cavaleiro"]},
  {id:"a_str5",   icon:"streak",  cor:"#f97316", name:"Imparável",           desc:"Sequência de 5 vitórias",               goal:5,  get:function(){return stats.best;},         reward:{ryo:500,  cristal:20},  avatar:["avatar-06-vampira","Vampira"]},
  {id:"a_lv5",    icon:"level",   cor:"#facc15", name:"Subindo de Nível",    desc:"Chegue ao nível 5",                     goal:5,  get:function(){return player.level;},       reward:{ryo:300,  cristal:10},  avatar:["avatar-02-maga","Maga"]},
  {id:"a_lv10",   icon:"level",   cor:"#facc15", name:"Mestre Anime",        desc:"Chegue ao nível 10",                    goal:10, get:function(){return player.level;},       reward:{ryo:1000, cristal:30},  avatar:["avatar-16-alquimista","Alquimista"]},
  {id:"a_col8",   icon:"summon",  cor:"#a855f7", name:"Colecionador",        desc:"Desbloqueie 12 cartas",                 goal:12, get:function(){return stats.cards;},        reward:{ryo:500,  cristal:20},  avatar:["avatar-08-gato","Gato"]},
  {id:"a_col20",  icon:"summon",  cor:"#ec4899", name:"Coleção Completa",    desc:"Desbloqueie as 30 cartas",              goal:30, get:function(){return stats.cards;},        reward:{ryo:3000, cristal:100}, avatar:["avatar-12-hacker","Hacker"]},
  {id:"a_up5",    icon:"upgrade", cor:"#4ade80", name:"Evolução",            desc:"Leve uma carta ao nível 5",             goal:5,  get:function(){return stats.maxCardLevel;}, reward:{ryo:600,  cristal:20},  avatar:["avatar-05-robo","Robô"]},
  {id:"a_tow50",  icon:"tower",   cor:"#38bdf8", name:"Destruidor de Torres",desc:"Destrua 50 torres",                     goal:50, get:function(){return stats.towers;},       reward:{ryo:800,  cristal:25},  avatar:["avatar-15-barbaro","Bárbaro"]},
  {id:"a_chest10",icon:"chest",   cor:"#d97706", name:"Caçador de Baús",     desc:"Abra 10 baús",                          goal:10, get:function(){return stats.chests;},       reward:{ryo:400,  cristal:15},  avatar:["avatar-04-pirata","Pirata"]},
  {id:"a_camp5",  icon:"camp",    cor:"#f59e0b", name:"Primeiro Capítulo",   desc:"Complete o Capítulo 1 e 2 (6 fases)",   goal:6,  get:function(){return stats.campEarly;},    reward:{ryo:700,  cristal:25},  avatar:["avatar-09-raposa","Raposa"]},
  {id:"a_camp15", icon:"crown",   cor:"#f43f5e", name:"Campeão de Anime City",desc:"Complete toda a campanha (30 fases)",  goal:30, get:function(){return stats.camp;},         reward:{ryo:5000, cristal:150}, avatar:["avatar-14-anjo","Anjo"]},
  /* metas maiores para os avatares restantes */
  {id:"a_win100", icon:"win",     cor:"#ff7eb6", name:"Centurião da Arena",  desc:"Vença 100 batalhas",                    goal:100, get:function(){return stats.wins;},        reward:{ryo:3500, cristal:80},  avatar:["avatar-17-arqueira","Arqueira"]},
  {id:"a_win250", icon:"crown",   cor:"#a855f7", name:"Terror do AnimeX",    desc:"Vença 250 batalhas",                    goal:250, get:function(){return stats.wins;},        reward:{ryo:8000, cristal:200}, avatar:["avatar-20-necromante","Necromante"]},
  {id:"a_trof1000",icon:"crown",  cor:"#38bdf8", name:"Rumo ao Topo",        desc:"Alcance 1.000 troféus",                 goal:1000,get:trophiesNow,                             reward:{ryo:1500, cristal:40},  avatar:["avatar-13-elfo","Elfo"]},
  {id:"a_trof3000",icon:"crown",  cor:"#ec4899", name:"Realeza das Arenas",  desc:"Alcance 3.000 troféus",                 goal:3000,get:trophiesNow,                             reward:{ryo:4000, cristal:100}, avatar:["avatar-11-princesa","Princesa"]},
  {id:"a_trof7500",icon:"crown",  cor:"#f43f5e", name:"Lenda Suprema",       desc:"Alcance 7.500 troféus (Arena 10)",      goal:7500,get:trophiesNow,                             reward:{ryo:10000,cristal:300}, avatar:["avatar-07-dragao","Dragão"]},
  {id:"a_chest50",icon:"chest",   cor:"#d97706", name:"Mestre dos Baús",     desc:"Abra 50 baús",                          goal:50, get:function(){return stats.chests;},       reward:{ryo:2500, cristal:60},  avatar:["avatar-18-bardo","Bardo"]},
  {id:"a_col40",  icon:"summon",  cor:"#ffc93c", name:"Coleção Lendária",    desc:"Desbloqueie as 40 cartas",              goal:40, get:function(){return stats.cards;},        reward:{ryo:6000, cristal:150}, avatar:["avatar-19-estrela","Estrela"]}
];
ACH.forEach(function(a){ a.claimed = false; });
/* o Perfil lê daqui quais avatares estão liberados e o que libera cada um */
window.__avatarUnlocks = function(){
  var map = {};
  ACH.forEach(function(a){
    if (!a.avatar) return;
    map[a.avatar[0]] = { nome:a.avatar[1], conquista:a.name, desc:a.desc,
      liberado:a.claimed, pronto:!a.claimed && a.get() >= a.goal,
      prog:Math.min(a.get(), a.goal), goal:a.goal };
  });
  return map;
};

/* trilha de níveis (recompensas por nível do jogador) — mora em Eventos,
   como terceiro cartão ao lado de Missões Diárias e Conquistas */
var LEVEL_REWARDS = [
  {level:2,  ryo:100}, {level:3, ryo:150}, {level:4, cristal:5},
  {level:5,  ryo:300, cristal:10}, {level:6, ryo:400}, {level:7, cristal:15},
  {level:8,  ryo:600, cristal:20}, {level:9, ryo:800}, {level:10, ryo:1000, cristal:50}
];
LEVEL_REWARDS.forEach(function(r){ r.claimed = false; });
function levelReady(){
  return LEVEL_REWARDS.filter(function(r){ return !r.claimed && player.level >= r.level; }).length;
}

function dailyReady(){ return DAILY.filter(function(q){ return !q.claimed && q.prog >= q.goal; }).length; }
function achReady(){ return ACH.filter(function(a){ return !a.claimed && a.get() >= a.goal; }).length; }
function updateBadge(){
  var n = dailyReady() + achReady() + levelReady(), b = $("eventosBadge");
  b.textContent = n; b.style.display = n ? "" : "none";
}
function rewardChips(r){
  var h = '<span class="rw-chips">';
  if (r.ryo) h += '<span class="rw-chip"><img src="assets/ryo.webp?v=2026.12.16.10" alt="">' + fmt(r.ryo) + ' Ryōs</span>';
  if (r.cristal) h += '<span class="rw-chip"><img src="assets/cristal.webp?v=2026.12.16.10" alt="">' + fmt(r.cristal) + ' Cristais</span>';
  if (r.xp) h += '<span class="rw-chip"><span class="xp-star">' + ICONS.level + '</span>' + r.xp + ' XP</span>';
  return h + '</span>';
}
function grant(r, label){
  if (window.__addWallet) window.__addWallet(r.ryo || 0, r.cristal || 0);
  if (r.xp) addXp(r.xp);
  var parts = [];
  if (r.ryo) parts.push("+" + fmt(r.ryo) + " Ryōs");
  if (r.cristal) parts.push("+" + fmt(r.cristal) + " Cristais");
  if (r.xp) parts.push("+" + r.xp + " XP");
  showToast(label + " " + parts.join(" · ") + "!");
}
function questRow(o){
  /* o: {icon, cor, name, desc, prog, goal, reward, claimed, act} */
  var prog = Math.min(o.prog, o.goal), ready = !o.claimed && prog >= o.goal;
  var pct = Math.round(prog / o.goal * 100);
  var act = o.claimed
    ? CHECK + '<span class="state">Coletado</span>'
    : ready
      ? '<button class="collect-btn" type="button" data-collect="' + o.act + '">Coletar</button>'
      : '<span class="state">Faltam ' + fmt(o.goal - prog) + '</span>';
  var ava = o.avatar
    ? '<span class="ava-rw"><img src="assets/avatares/' + o.avatar[0] + '.webp" alt=""><span>' +
      (o.claimed ? 'Avatar <b>' + o.avatar[1] + '</b> liberado'
        : ready ? 'Colete para liberar o avatar <b>' + o.avatar[1] + '</b>'
        : 'Libera o avatar <b>' + o.avatar[1] + '</b>') + '</span></span>'
    : '';
  return '<div class="quest' + (ready ? ' ready' : '') + (o.claimed ? ' done' : '') + '" style="--qc:' + o.cor + '">' +
    '<span class="ic">' + ICONS[o.icon] + '</span>' +
    '<div class="grow"><div class="nm">' + o.name + '</div>' +
    (o.desc ? '<div class="desc">' + o.desc + '</div>' : '') +
    '<div class="prog-row"><div class="bar"><i style="width:' + pct + '%"></i></div>' +
    '<span class="prog-num">' + fmt(prog) + ' / ' + fmt(o.goal) + '</span></div>' +
    '<div class="rw">' + rewardChips(o.reward) + '</div>' + ava + '</div>' +
    '<div class="side-act">' + act + '</div></div>';
}

/* relógio das diárias: reinicia de 24h em 24h */
var DAY = 24 * 60 * 60 * 1000;
var nextReset = Date.now() + DAY;
function pad(n){ return (n < 10 ? "0" : "") + n; }
function resetDaily(){
  DAILY.forEach(function(q){ q.prog = 0; q.claimed = false; });
  nextReset = Date.now() + DAY;
  updateBadge();
  if (view === "daily") render();
  if (view === "home") render();
  showToast("Missões diárias renovadas!");
}
function tickDaily(){
  var left = nextReset - Date.now();
  if (left <= 0){ resetDaily(); left = DAY; }
  var el = $("dailyCountdown");
  if (el){
    var sec = Math.floor(left / 1000);
    el.textContent = pad(Math.floor(sec / 3600)) + ":" + pad(Math.floor(sec % 3600 / 60)) + ":" + pad(sec % 60);
  }
}
setInterval(function(){ if (!document.body.classList.contains("battle-open")) tickDaily(); }, 1000);

var el = $("events"), scroll = $("evScroll"), view = "home";
/* temporada das arenas: a aba mora aqui em Eventos (saiu da frente do
   lobby); os dados e o save da temporada continuam no perfil */
function seasonInfo(){ return window.__season ? window.__season() : null; }
function render(){
  var dr = dailyReady(), ar = achReady();
  if (view === "home"){
    $("evTitle").textContent = "Eventos";
    $("evSub").textContent = "Temporada, missões diárias, conquistas e níveis";
    var dDone = DAILY.filter(function(q){ return q.claimed; }).length;
    var aDone = ACH.filter(function(a){ return a.claimed; }).length;
    var lr = levelReady();
    var lDone = LEVEL_REWARDS.filter(function(r){ return r.claimed; }).length;
    var se = seasonInfo();
    scroll.innerHTML =
      '<button class="ev-card season" id="evGoSeason" aria-label="Abrir a temporada das arenas">' +
        '<span class="grow"><h3>Temporada ' + (se ? se.num : 1) + '</h3>' +
        '<p>A temporada das arenas dura 15 dias. Veja quanto falta para virar e como ficam seus troféus.</p>' +
        '<span class="meta">' +
          '<span class="ev-chip" id="evSeasonLeft">Termina em ' + (se ? se.leftShort : "15d") + '</span>' +
          '<span class="ev-chip">' + fmt(trophiesNow()) + ' troféus agora</span>' +
          '<span class="ev-chip">Pico: ' + fmt(se ? se.best : trophiesNow()) + '</span>' +
        '</span></span>' +
        '<span class="art">' + TROPHY + '</span>' +
        '<span class="chev" aria-hidden="true">›</span></button>' +
      '<button class="ev-card daily" id="evGoDaily" aria-label="Abrir as missões diárias">' +
        '<span class="grow"><h3>Missões Diárias</h3>' +
        '<p>Tarefas novas todo dia. Complete, colete as recompensas e volte amanhã!</p>' +
        '<span class="meta">' +
          (dr ? '<span class="ev-chip ready">' + dr + (dr === 1 ? ' recompensa pronta' : ' recompensas prontas') + '</span>' : '') +
          '<span class="ev-chip">' + dDone + ' / ' + DAILY.length + ' coletadas hoje</span>' +
          '<span class="ev-chip">Reinicia em <span id="dailyCountdown">24:00:00</span></span>' +
        '</span></span>' +
        '<span class="art"><img src="assets/bau-diario.webp?v=2026.12.16.10" alt="Baú Diário"></span>' +
        '<span class="chev" aria-hidden="true">›</span></button>' +
      '<button class="ev-card ach" id="evGoAch" aria-label="Abrir as conquistas">' +
        '<span class="grow"><h3>Conquistas</h3>' +
        '<p>Marcos da sua jornada no Animex Royal VAlpha Fechada, com recompensas grandes e avatares para liberar.</p>' +
        '<span class="meta">' +
          (ar ? '<span class="ev-chip ready">' + ar + (ar === 1 ? ' recompensa pronta' : ' recompensas prontas') + '</span>' : '') +
          '<span class="ev-chip">' + aDone + ' / ' + ACH.length + ' conquistas</span>' +
          '<span class="ev-chip">' + aDone + ' / 20 avatares liberados</span>' +
        '</span></span>' +
        '<span class="art">' + TROPHY + '</span>' +
        '<span class="chev" aria-hidden="true">›</span></button>' +
      '<button class="ev-card levels" id="evGoLevels" aria-label="Abrir a trilha de níveis">' +
        '<span class="grow"><h3>Trilha de Níveis</h3>' +
        '<p>Suba de nível ganhando XP em batalhas, missões e conquistas e colete as recompensas.</p>' +
        '<span class="meta">' +
          (lr ? '<span class="ev-chip ready">' + lr + (lr === 1 ? ' recompensa pronta' : ' recompensas prontas') + '</span>' : '') +
          '<span class="ev-chip">Você está no nível ' + player.level + '</span>' +
          '<span class="ev-chip">' + lDone + ' / ' + LEVEL_REWARDS.length + ' recompensas coletadas</span>' +
        '</span></span>' +
        '<span class="art">' + ICONS.level + '</span>' +
        '<span class="chev" aria-hidden="true">›</span></button>' +
      '<p class="ev-note">A temporada das arenas dura 15 dias e só mexe nos troféus das arenas.<br>As missões diárias reiniciam de 24h em 24h. As conquistas e os níveis são para sempre.</p>';
    $("evGoSeason").addEventListener("click", function(){ view = "season"; render(); scroll.scrollTop = 0; });
    $("evGoDaily").addEventListener("click", function(){ view = "daily"; render(); scroll.scrollTop = 0; });
    $("evGoAch").addEventListener("click", function(){ view = "ach"; render(); scroll.scrollTop = 0; });
    $("evGoLevels").addEventListener("click", function(){ view = "levels"; render(); scroll.scrollTop = 0; });
  } else if (view === "daily"){
    $("evTitle").textContent = "Missões Diárias";
    $("evSub").textContent = "Reiniciam de 24h em 24h";
    var h = '<div class="shop-timer">' +
      '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="26" r="17" fill="#341763" stroke="#ffc93c" stroke-width="3.5"/><path d="M24 17v9l7 5" fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 5h12M24 5v4" stroke="#ffc93c" stroke-width="4" stroke-linecap="round"/></svg>' +
      '<div class="grow"><div class="lbl">Novas missões em</div><div class="count" id="dailyCountdown">24:00:00</div></div>' +
      '</div>';
    h += DAILY.map(function(q, i){
      return questRow({icon:q.icon, cor:q.cor, name:q.txt, desc:"", prog:q.prog, goal:q.goal,
        reward:q.reward, claimed:q.claimed, act:"daily:" + i});
    }).join("");
    h += '<p class="ev-note">Missões provisórias — o desenho final das tarefas diárias vem depois.<br>Quando o relógio zerar, o progresso reinicia e novas missões chegam.</p>';
    scroll.innerHTML = h;
  } else if (view === "levels"){
    $("evTitle").textContent = "Trilha de Níveis";
    var lDone2 = LEVEL_REWARDS.filter(function(r){ return r.claimed; }).length;
    $("evSub").textContent = "Nível " + player.level + " · " + fmt(player.xp) + " / " + fmt(player.xpMax) + " XP";
    var h3 = '<div class="camp-progress"><div class="row"><span>Recompensas de nível</span><b>' +
      lDone2 + ' / ' + LEVEL_REWARDS.length + '</b></div>' +
      '<div class="bar"><i style="width:' + Math.round(lDone2 / LEVEL_REWARDS.length * 100) + '%"></i></div></div>';
    h3 += '<div class="pf-levels">' + LEVEL_REWARDS.map(function(r, i){
      var done = r.claimed, ready = !done && player.level >= r.level;
      var act = done
        ? CHECK + '<span class="state">Coletado</span>'
        : ready
          ? '<button class="collect-btn" type="button" data-collect="level:' + i + '">Coletar</button>'
          : '<span class="state">Chegue ao nível ' + r.level + '</span>';
      return '<div class="pf-level' + (ready ? ' ready' : '') + (done ? ' done' : '') + (ready || done ? '' : ' locked') + '">' +
        '<span class="medal" aria-hidden="true">' + r.level + '</span>' +
        '<div class="grow"><div class="nm">Nível ' + r.level + '</div>' + rewardChips(r) + '</div>' +
        '<div class="side-act" style="display:flex;flex-direction:column;align-items:center;gap:5px">' + act + '</div></div>';
    }).join("") + '</div>';
    h3 += '<p class="ev-note">Ganhe XP em batalhas, missões diárias e conquistas para subir de nível.<br>Recompensa de nível coletada não se perde.</p>';
    scroll.innerHTML = h3;
  } else if (view === "season"){
    var se2 = seasonInfo(), trofAgora = trophiesNow();
    $("evTitle").textContent = "Temporada " + (se2 ? se2.num : 1);
    $("evSub").textContent = "Temporada das arenas · 15 dias";
    var dropRows = '<tr><td>Abaixo de 1.200</td><td>mantém os troféus</td></tr>' +
      (se2 && se2.dropTable ? se2.dropTable.slice().reverse().map(function(g, i, arr){
        var hi = i + 1 < arr.length ? arr[i + 1].from - 1 : 20000;
        return '<tr><td>' + fmt(g.from) + ' – ' + fmt(hi) + '</td><td>volta para ' + fmt(g.to) + '</td></tr>';
      }).join("") : "");
    scroll.innerHTML =
      '<div class="pf-season">' +
        '<div class="head">' + TROPHY +
          '<span><b>Temporada ' + (se2 ? se2.num : 1) + ' das arenas</b>' +
          '<span>15 dias</span></span>' +
          '<span class="count"><b id="evSeasonCount">' + (se2 ? se2.leftFull : "15d 0h 00m 00s") + '</b><span>para virar</span></span></div>' +
        '<div class="bar"><i style="width:' + (se2 ? se2.pct : 2) + '%"></i></div>' +
        '<div class="pf-season-rows">' +
          '<div class="pf-season-row">' + TROPHY + '<span class="grow">Troféus atuais</span><b>' + fmt(trofAgora) + '</b></div>' +
          '<div class="pf-season-row">' + TROPHY + '<span class="grow">Pico nesta temporada</span><b>' + fmt(se2 ? se2.best : trofAgora) + '</b></div>' +
          '<div class="pf-season-row">' + TROPHY + '<span class="grow">Máximo da temporada anterior</span><b>' +
            (se2 && se2.prevBest !== null && se2.prevBest !== undefined ? fmt(se2.prevBest) : '—') + '</b></div>' +
          '<div class="pf-season-row">' + TROPHY + '<span class="grow">Se a temporada virasse agora</span><b>' +
            fmt(trofAgora) + ' → ' + fmt(se2 && se2.drop ? se2.drop(trofAgora) : trofAgora) + '</b></div>' +
        '</div>' +
        '<p class="note">Quando a temporada vira, só os troféus das arenas descem para o limiar da tabela. Campanha, cartas, equipamentos e conquistas não resetam.</p>' +
        '<details><summary>Como funciona a queda de troféus</summary>' +
          '<table class="pf-drop-table">' + dropRows + '</table></details>' +
      '</div>';
  } else {
    $("evTitle").textContent = "Conquistas";
    var aDone2 = ACH.filter(function(a){ return a.claimed; }).length;
    $("evSub").textContent = aDone2 + " / " + ACH.length + " conquistas coletadas";
    var h2 = '<div class="camp-progress"><div class="row"><span>Conquistas</span><b>' +
      aDone2 + ' / ' + ACH.length + '</b></div>' +
      '<div class="bar"><i style="width:' + Math.round(aDone2 / ACH.length * 100) + '%"></i></div></div>';
    h2 += ACH.map(function(a, i){
      return questRow({icon:a.icon, cor:a.cor, name:a.name, desc:a.desc, prog:a.get(), goal:a.goal,
        reward:a.reward, claimed:a.claimed, act:"ach:" + i, avatar:a.avatar});
    }).join("");
    h2 += '<p class="ev-note">Cada conquista libera um avatar do perfil ao coletar.<br>Conquista feita não se perde: colete a recompensa quando quiser.</p>';
    scroll.innerHTML = h2;
  }
  scroll.querySelectorAll("[data-collect]").forEach(function(b){
    b.addEventListener("click", function(){
      var parts = b.getAttribute("data-collect").split(":"), i = +parts[1];
      if (parts[0] === "daily"){
        var q = DAILY[i];
        if (q.claimed || q.prog < q.goal) return;
        q.claimed = true; grant(q.reward, "Missão coletada:");
      } else if (parts[0] === "level"){
        var r = LEVEL_REWARDS[i];
        if (r.claimed || player.level < r.level) return;
        r.claimed = true; grant(r, "Nível " + r.level + ":");
      } else {
        var a = ACH[i];
        if (a.claimed || a.get() < a.goal) return;
        a.claimed = true; grant(a.reward, "Conquista " + a.name + ":");
        if (a.avatar) setTimeout(function(){
          showToast("Avatar " + a.avatar[1] + " liberado! Escolha no perfil.");
        }, 2300);
      }
      updateBadge(); render();
    });
  });
  tickDaily();
}
function openEvents(aba){
  view = aba === "season" ? "season" : "home"; render();
  el.classList.add("open");
  el.setAttribute("aria-hidden", "false");
  document.body.classList.add("events-open");
  scroll.scrollTop = 0;
  $("evBack").focus();
}
function closeEvents(){
  el.classList.remove("open");
  el.setAttribute("aria-hidden", "true");
  document.body.classList.remove("events-open");
}
$("sideEventos").addEventListener("click", openEvents);
$("evBack").addEventListener("click", function(){
  if (view !== "home"){ view = "home"; render(); scroll.scrollTop = 0; }
  else closeEvents();
});
document.addEventListener("keydown", function(e){
  if (e.key !== "Escape" || !el.classList.contains("open")) return;
  if (view !== "home"){ view = "home"; render(); } else closeEvents();
});
window.__openEvents = openEvents;
window.__closeEvents = closeEvents;
/* a virada de temporada (no perfil) atualiza a aba se ela estiver aberta */
window.__refreshEvents = function(){ if (el.classList.contains("open")) render(); };
/* o Perfil lê nível, XP e estatísticas daqui (mesma fonte das conquistas) */
window.__playerProfile = function(){
  return { level:player.level, xp:player.xp, xpMax:player.xpMax,
    xpToNext:player.xpMax - player.xp, towers:towerStats(player.level),
    stats:{ wins:stats.wins, losses:stats.losses, towers:stats.towers, chests:stats.chests } };
};
window.__addXp = addXp;
/* save: nível/XP do jogador, estatísticas, missões diárias, conquistas e trilha de níveis */
if (window.__SAVE) window.__SAVE.register("eventos", {
  get: function(){
    var dq = {}, ac = [], lr = [], st = {};
    DAILY.forEach(function(q){ dq[q.id] = [q.prog, q.claimed ? 1 : 0]; });
    ACH.forEach(function(a){ if (a.claimed) ac.push(a.id); });
    LEVEL_REWARDS.forEach(function(r){ if (r.claimed) lr.push(r.level); });
    Object.keys(stats).forEach(function(k){ st[k] = stats[k]; });
    return { lv:player.level, xp:player.xp, xm:player.xpMax, st:st, dq:dq, ac:ac, lr:lr, nr:nextReset };
  },
  set: function(d){
    var U = window.__SAVE.util;
    var xm = Math.round(U.num(d.xm, 100, 1, 1e12));
    var xp = Math.round(U.num(d.xp, 0, 0, 1e12));
    if (xp >= xm) xp = 0;
    player = { level:Math.round(U.num(d.lv, 1, 1, 9999)), xp:xp, xpMax:xm };
    if (U.isObj(d.st)) Object.keys(stats).forEach(function(k){
      stats[k] = Math.round(U.num(d.st[k], stats[k], 0, 1e12));
    });
    if (U.isObj(d.dq)) DAILY.forEach(function(q){
      var e = d.dq[q.id];
      if (!Array.isArray(e)) return;
      q.prog = Math.round(U.num(e[0], q.prog, 0, 1e9));
      q.claimed = e[1] === 1;
    });
    if (Array.isArray(d.ac)) ACH.forEach(function(a){ a.claimed = d.ac.indexOf(a.id) >= 0; });
    if (Array.isArray(d.lr)) LEVEL_REWARDS.forEach(function(r){ r.claimed = d.lr.indexOf(r.level) >= 0; });
    nextReset = Math.min(Math.round(U.num(d.nr, nextReset, 0, 8.64e15)), Date.now() + DAY);
    renderPlayer();
    updateBadge();
    if (el.classList.contains("open")) render();
  }
}, 50);

/* resultado da batalha alimenta estatísticas, missões e conquistas */
window.__recordBattleResult = function(r){
  r = r || {};
  if (r.win){ stats.wins++; stats.best = Math.min(5, stats.best + 1); }
  else if (r.win === false) stats.losses++;
  stats.towers += Math.max(0, r.towersDestroyed || 0);
  DAILY.forEach(function(q){
    if (q.id === "win3" && r.win) q.prog = Math.min(q.goal, q.prog + 1);
    if (q.id === "tow5") q.prog = Math.min(q.goal, q.prog + Math.max(0, r.towersDestroyed || 0));
    if (q.id === "sum10") q.prog = Math.min(q.goal, q.prog + Math.max(0, r.cardsPlayed || 0));
  });
  updateBadge();
  return { wins:stats.wins, losses:stats.losses, towers:stats.towers };
};
renderPlayer();
updateBadge();
})();
