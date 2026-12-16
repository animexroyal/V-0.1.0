/* ---------- save: objetos globais (Baú Alpha, desbloqueios do passe, tutorial guiado) e carga final ----------
   Esta é a última coisa a rodar: todos os sistemas já se registraram. */
(function(){
  var S = window.__SAVE;
  if (!S) return;
  var U = S.util;
  S.register("extras", {
    get: function(){
      var a = window.__alphaUnlocks || {}, p = window.__passeUnlocks || {};
      return {
        al: { banner:!!a.banner, fone:!!a.fone },
        ps: { avatar:!!p.avatar, frames:p.frames || {}, banners:p.banners || {},
              titulo:typeof p.titulo === "string" ? p.titulo : null, pet:!!p.pet },
        gt: !!window.__guidedTutorialDone
      };
    },
    set: function(d){
      if (U.isObj(d.al)){
        window.__alphaUnlocks = window.__alphaUnlocks || { banner:false, fone:false };
        window.__alphaUnlocks.banner = d.al.banner === true;
        window.__alphaUnlocks.fone = d.al.fone === true;
      }
      var p = window.__passeUnlocks;
      if (p && U.isObj(d.ps)){
        p.avatar = d.ps.avatar === true;
        p.pet = d.ps.pet === true;
        p.titulo = typeof d.ps.titulo === "string" ? d.ps.titulo : null;
        ["frames", "banners"].forEach(function(k){
          var src = U.isObj(d.ps[k]) ? d.ps[k] : {}, dst = {};
          Object.keys(src).forEach(function(id){ if (src[id] === true) dst[id] = true; });
          p[k] = dst;
        });
      }
      window.__guidedTutorialDone = d.gt === true;
      if (window.__renderLobby) window.__renderLobby();
    }
  }, 15);
  S.loadAll();
})();
