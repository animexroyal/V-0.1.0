
/* coleção limpa: filtros atrás do botão Filtrar, informações atrás do "?" */
(function(){
  var pairs = [
    ["cardFilterBtn","cardFilterPanel"],
    ["eqFilterBtn","eqFilterPanel"],["eqInfoBtn","eqInfoPanel"]
  ];
  function setOpen(btn, panel, open){
    panel.classList.toggle("open", open);
    btn.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  function closeAll(){
    pairs.forEach(function(p){
      var b = document.getElementById(p[0]), panel = document.getElementById(p[1]);
      if(b && panel) setOpen(b, panel, false);
    });
  }
  pairs.forEach(function(p){
    var btn = document.getElementById(p[0]), panel = document.getElementById(p[1]);
    if(!btn || !panel) return;
    btn.addEventListener("click", function(){
      var willOpen = !panel.classList.contains("open");
      closeAll();
      if(willOpen) setOpen(btn, panel, true);
    });
  });
  document.querySelectorAll("[data-close-panel]").forEach(function(x){
    x.addEventListener("click", closeAll);
  });
  function badge(id, n){
    var el = document.getElementById(id);
    if(!el) return;
    el.textContent = n;
    el.classList.toggle("on", n > 0);
  }
  window.__colTools = { closeAll: closeAll, badge: badge };
})();
