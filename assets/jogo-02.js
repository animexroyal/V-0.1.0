
/* ---------- Save completo no aparelho (localStorage) ----------
   Uma chave só ("animex-royal-save-v1") guarda o progresso de todos os
   sistemas. Cada sistema se registra aqui com get() (o que salvar) e
   set() (como restaurar) dentro do próprio escopo, então nenhuma mecânica
   nem visual muda. As chaves antigas (Baú Diário e Pro/Noob) continuam
   sendo lidas e gravadas pelo código original, intactas.
   - carrega uma vez, no fim da página (loadAll);
   - grava só quando o conteúdo mudou: logo depois de uma mudança
     (markDirty, atraso de 0,4 s), numa conferência leve a cada 2 s e ao
     minimizar/sair (visibilitychange, pagehide). Nunca por frame;
   - save ilegível ou de versão futura é ignorado (cópia fica em
     "animex-royal-save-v1-corrompido") e o jogo abre do zero, sem travar;
   - cada sistema restaura isolado: erro num não derruba os outros;
   - apagar progresso apaga o save e recomeça a página do zero. */
(function(){
  var KEY = "animex-royal-save-v1", VERSION = 1;
  var mods = [], lastJson = "", loaded = false, loading = false, wiped = false, timer = null;
  var U = {
    isObj: function(o){ return !!o && typeof o === "object" && !Array.isArray(o); },
    num: function(v, def, min, max){
      v = Number(v);
      if (typeof v !== "number" || !isFinite(v)) return def;
      if (min !== undefined && v < min) v = min;
      if (max !== undefined && v > max) v = max;
      return v;
    }
  };
  function register(name, api, order){
    mods.push({ name:name, get:api.get, set:api.set, order:order === undefined ? 50 : order });
  }
  function snapshot(){
    var d = {};
    mods.forEach(function(m){
      try { var v = m.get(); if (v !== undefined) d[m.name] = v; } catch (e) {}
    });
    return d;
  }
  function write(force){
    if (!loaded || loading || wiped) return false;
    var data, json;
    try { data = snapshot(); json = JSON.stringify(data); } catch (e) { return false; }
    if (!force && json === lastJson) return false;
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ v:VERSION, savedAt:Date.now(), d:data }));
      lastJson = json;
      return true;
    } catch (e) { return false; }
  }
  function markDirty(){
    if (!loaded || loading || wiped || timer) return;
    timer = setTimeout(function(){ timer = null; write(false); }, 400);
  }
  function flush(){
    if (timer){ clearTimeout(timer); timer = null; }
    write(false);
  }
  function loadAll(){
    var raw = null, parsed = null;
    try { raw = window.localStorage.getItem(KEY); } catch (e) { raw = null; }
    var realToast = window.showToast;
    loading = true;
    window.showToast = function(){};   /* restaurar não pode disparar avisos de "novo" */
    try {
      if (raw){
        try { parsed = JSON.parse(raw); } catch (e) { parsed = null; }
        if (!U.isObj(parsed) || !U.isObj(parsed.d) || typeof parsed.v !== "number" || parsed.v > VERSION){
          try { window.localStorage.setItem(KEY + "-corrompido", raw); } catch (e) {}
          parsed = null;
        }
      }
      if (parsed){
        mods.slice().sort(function(a, b){ return a.order - b.order; }).forEach(function(m){
          if (!U.isObj(parsed.d) || !(m.name in parsed.d) || !U.isObj(parsed.d[m.name])) return;
          try { m.set(parsed.d[m.name]); }
          catch (e) { try { console.warn("save: sistema '" + m.name + "' ignorado", e); } catch (_) {} }
        });
      }
    } finally {
      window.showToast = realToast;
      loading = false;
    }
    loaded = true;
    lastJson = "";   /* a 1ª gravação regrava o save completo (cobre sistemas que faltavam nele) */
    write(false);
  }
  function wipe(){
    wiped = true;
    if (timer){ clearTimeout(timer); timer = null; }
    try {
      window.localStorage.removeItem(KEY);
      window.localStorage.removeItem(KEY + "-corrompido");
    } catch (e) {}
    setTimeout(function(){ try { window.location.reload(); } catch (e) {} }, 1600);
  }
  setInterval(function(){ if (!document.hidden) write(false); }, 2000);
  document.addEventListener("visibilitychange", function(){ if (document.hidden) flush(); });
  window.addEventListener("pagehide", flush);
  window.addEventListener("beforeunload", flush);
  window.__SAVE = { key:KEY, version:VERSION, util:U, register:register, markDirty:markDirty,
    flush:flush, loadAll:loadAll, wipe:wipe, snapshot:snapshot };
})();
