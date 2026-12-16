
(function(){
  var modes=document.getElementById("modes");
  function openModes(){
    modes.classList.add("open");
    modes.setAttribute("aria-hidden","false");
    document.body.classList.add("modes-open");
    document.getElementById("modesBack").focus();
  }
  function closeModes(){
    modes.classList.remove("open");
    modes.setAttribute("aria-hidden","true");
    document.body.classList.remove("modes-open");
  }
  document.getElementById("modeBtn").addEventListener("click",openModes);
  document.getElementById("modesBack").addEventListener("click",closeModes);
  document.getElementById("modeOnline").addEventListener("click",function(){
    showToast("Online — disponível em breve!");
  });
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&modes.classList.contains("open")) closeModes();
  });
})();
