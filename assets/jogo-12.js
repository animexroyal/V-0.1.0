/* ---------- carregamento (tempo minimo, rosa sakura), tela cheia e instalar ---------- */
(function(){
function $(id){ return document.getElementById(id); }
function toast(msg){ if (typeof showToast === "function") showToast(msg); }

/* tela de carregamento: tempo minimo curto (~1,2s) de tela
   realmente pintada, com a barra andando suave. Conta so o
   tempo entre quadros desenhados, com teto por quadro: se o
   aparelho travar carregando o resto do jogo, esse tempo nao
   come a barra nem faz a imagem piscar e sumir. */
var DICAS = [
  {status:"Acordando o Rei…", tip:"<b>Dica:</b> seu pet usa a habilidade sozinho na batalha, sem gastar Mana Sakura."},
  {status:"Preparando a arena…", tip:"<b>Dica:</b> a Moldura da Academia é a recompensa do marco 3 da trilha do tutorial."},
  {status:"Chamando os pets…", tip:"<b>Dica:</b> Essência de Pet alimenta seu companheiro e deixa a habilidade mais forte."},
  {status:"Abrindo os portões…", tip:"<b>Dica:</b> baús maiores têm mais chance de trazer equipamentos e essência."}
];
var screen = $("loadingScreen"), fill = $("loadingFill"), pct = $("loadingPct"),
    bar = $("loadingBar"), status = $("loadingStatus"), tip = $("loadingTip");
var DURACAO = 1200, decorrido = 0, ultimoQuadro = null, dicaAtual = -1;
function passo(agora){
  if (ultimoQuadro !== null)
    decorrido += Math.min(agora - ultimoQuadro, 60);
  ultimoQuadro = agora;
  var t = Math.min(1, decorrido / DURACAO);
  var p = Math.round((1 - Math.pow(1 - t, 1.6)) * 100);
  fill.style.width = p + "%";
  pct.textContent = p + "%";
  bar.setAttribute("aria-valuenow", p);
  /* uma dica por abertura: em 1,2s nao da tempo de ler quatro */
  var idx = dicaAtual < 0 ? Math.floor(Math.random() * DICAS.length) : dicaAtual;
  if (idx !== dicaAtual){
    dicaAtual = idx;
    status.textContent = DICAS[idx].status;
    tip.innerHTML = DICAS[idx].tip;
  }
  if (t < 1){ requestAnimationFrame(passo); return; }
  status.textContent = "Bem-vindo ao reino!";
  screen.classList.add("done");
  document.body.classList.remove("loading");
  /* entrou no jogo: aba pequena Pro Player ou Noob, SO na primeira vez
     (ou depois de apagar o progresso, que limpa a marca) */
  setTimeout(function(){ if (!entradaJaEscolheu()) abrirEntrada(); }, 420);
  setTimeout(function(){ if (screen.parentNode) screen.parentNode.removeChild(screen); }, 550);
}
if (screen) requestAnimationFrame(passo);

/* Pro Player vai direto ao lobby; Noob entra no tutorial inicial
   guiado pela Ayumi, passo a passo, igual ao Clash Royale.
   NENHUMA das duas escolhas da recompensa: o tutorial inicial e uma
   partida a parte, fora dos marcos e fora da trilha -- a trilha da
   Academia comeca depois, vencendo batalhas pelo BATALHAR (pro Pro
   Player, comeca direto no marco 1).
   A escolha fica marcada no aparelho: a aba so volta se o progresso
   for apagado (botao no perfil), igual a um jogador novo. */
var ENTRADA_KEY = "animex-royal-entrada-v1";
var entradaEscolheuMemoria = false;
/* a escolha fica visivel pra batalha: quem escolheu Noob (mesmo numa
   abertura anterior do jogo) entra na 1a batalha do tutorial com a
   Ayumi explicando, nao so no clique do botao Noob */
try { window.__animexEntryChoice = window.localStorage.getItem(ENTRADA_KEY) || null; }
catch (e) { window.__animexEntryChoice = null; }
function entradaJaEscolheu(){
  if (entradaEscolheuMemoria) return true;
  try { return !!window.localStorage.getItem(ENTRADA_KEY); }
  catch (e) { return false; }
}
function marcarEntrada(escolha){
  entradaEscolheuMemoria = true;
  window.__animexEntryChoice = escolha;
  try { window.localStorage.setItem(ENTRADA_KEY, escolha); } catch (e) {}
}
function abrirEntrada(){
  var scrim = $("entryScrim");
  if (!scrim) return;
  scrim.classList.add("open");
  scrim.setAttribute("aria-hidden", "false");
  var noob = $("entryNoob");
  if (noob) noob.focus();
}
/* apagar o progresso = jogador novo: limpa a marca e pergunta de novo */
window.__resetEntryPrompt = function(){
  entradaEscolheuMemoria = false;
  window.__animexEntryChoice = null;
  window.__guidedTutorialDone = false;
  if (window.__renderLobby) window.__renderLobby();
  try { window.localStorage.removeItem(ENTRADA_KEY); } catch (e) {}
  setTimeout(abrirEntrada, 650);
};
function fecharEntrada(){
  var scrim = $("entryScrim");
  if (!scrim) return;
  scrim.classList.remove("open");
  scrim.setAttribute("aria-hidden", "true");
}
var btnPro = $("entryPro"), btnNoob = $("entryNoob");
if (btnPro) btnPro.addEventListener("click", function(){
  marcarEntrada("pro"); /* escolher Pro nao da recompensa nenhuma */
  fecharEntrada();
  if (window.__renderLobby) window.__renderLobby();
  toast("Boa, Pro Player! 👑 O lobby é seu — boa batalha!");
});
if (btnNoob) btnNoob.addEventListener("click", function(){
  marcarEntrada("noob"); /* escolher Noob nao da recompensa nenhuma */
  fecharEntrada();
  if (window.__startBattle) window.__startBattle({mode:"tutorial", guided:true});
});

/* tela cheia: so chama o navegador quando ele diz que pode. Dentro de
   aplicativo/moldura que nao permite, chamar requestFullscreen congela
   a tela no Android -- nesse caso avisa e aponta para instalar o app,
   sem tocar na API. Uma chamada so, sem repetir se falhar. */
function emTelaCheia(){
  return !!(document.fullscreenElement || document.webkitFullscreenElement);
}
function telaCheiaSuportada(){
  var el = document.documentElement;
  if (!(el.requestFullscreen || el.webkitRequestFullscreen)) return false;
  var permitido = document.fullscreenEnabled;
  if (permitido === undefined) permitido = document.webkitFullscreenEnabled;
  return permitido !== false;
}
var fsPendente = false, fsVigia = null;
function fsLiberar(){
  fsPendente = false;
  if (fsVigia){ clearTimeout(fsVigia); fsVigia = null; }
}
function fsNaoAbriu(){
  fsLiberar();
  window.__syncAppSettings();
  toast("A tela cheia não abre aqui dentro — instale o aplicativo abaixo para jogar em tela cheia");
}
window.__toggleFullscreen = function(){
  if (fsPendente) return;
  if (emTelaCheia()){
    var sair = document.exitFullscreen || document.webkitExitFullscreen;
    if (!sair) return;
    fsPendente = true;
    fsVigia = setTimeout(fsLiberar, 1500);
    try {
      var rs = sair.call(document);
      if (rs && rs.catch) rs.catch(fsLiberar);
    } catch(e){ fsLiberar(); }
    return;
  }
  if (!telaCheiaSuportada()){
    window.__syncAppSettings();
    toast("A tela cheia não abre aqui dentro — instale o aplicativo abaixo para jogar em tela cheia");
    return;
  }
  var el = document.documentElement;
  fsPendente = true;
  /* se o navegador nao confirmar a entrada, destrava o botao e avisa;
     nunca tenta de novo sozinho (a segunda chamada travava o jogo) */
  fsVigia = setTimeout(function(){ if (!emTelaCheia()) fsNaoAbriu(); else fsLiberar(); }, 1500);
  try {
    var r = el.requestFullscreen ? el.requestFullscreen() : el.webkitRequestFullscreen();
    if (r && r.catch) r.catch(function(){ if (!emTelaCheia()) fsNaoAbriu(); });
  } catch(e){
    if (!emTelaCheia()) fsNaoAbriu();
  }
};
function fsMudou(){
  fsLiberar();
  window.__syncAppSettings();
  /* o tamanho da tela mudou: campo de batalha e palco do pet remedem */
  var remediar = function(){
    try { window.dispatchEvent(new Event("resize")); } catch(e){}
  };
  if (window.requestAnimationFrame) requestAnimationFrame(remediar);
  setTimeout(remediar, 80);
}

/* baixar / instalar o aplicativo (icone com o logo novo) */
function jaInstalado(){
  return window.__appInstalled ||
    (window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches) ||
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
    window.navigator.standalone === true;
}
window.__syncAppSettings = function(){
  var t = $("pfFullscreenToggle"), d = $("pfFullscreenDesc");
  if (t) t.setAttribute("aria-checked", emTelaCheia() ? "true" : "false");
  if (d) d.textContent = emTelaCheia()
    ? "Ligada — toque para voltar ao tamanho normal."
    : telaCheiaSuportada()
      ? "Jogue ocupando a tela inteira, sem as barras do navegador."
      : "Aqui a tela cheia não abre — instale o aplicativo abaixo para jogar ocupando a tela inteira.";
  var b = $("pfInstallBtn"), id = $("pfInstallDesc");
  if (!b) return;
  if (jaInstalado()){
    b.textContent = "Instalado ✓";
    b.disabled = true;
    if (id) id.textContent = "O Animex Royal VAlpha Fechada já está instalado neste aparelho. Bom jogo!";
  } else {
    b.disabled = false;
    b.textContent = "Baixar";
    if (id) id.textContent = window.__deferredInstall
      ? "Toque em Baixar e confirme: o ícone do Animex Royal VAlpha Fechada vai para a tela inicial."
      : "Coloca o ícone do Animex Royal VAlpha Fechada na tela inicial do aparelho, igual a um app.";
  }
};
window.__installApp = function(){
  if (jaInstalado()){ toast("O Animex Royal VAlpha Fechada já está instalado neste aparelho"); return; }
  var convite = window.__deferredInstall;
  if (convite){
    convite["prompt"](); /* convite de instalação do navegador (PWA) */
    if (convite.userChoice) convite.userChoice.then(function(escolha){
      window.__deferredInstall = null;
      if (escolha && escolha.outcome === "accepted")
        toast("Instalando o Animex Royal VAlpha Fechada… o ícone vai para a tela inicial");
      window.__syncAppSettings();
    });
    return;
  }
  var scrim = $("installScrim");
  scrim.classList.add("open");
  scrim.setAttribute("aria-hidden", "false");
  $("installClose").focus();
};
function fecharInstall(){
  var scrim = $("installScrim");
  scrim.classList.remove("open");
  scrim.setAttribute("aria-hidden", "true");
}
$("installClose").addEventListener("click", fecharInstall);
$("installScrim").addEventListener("click", function(e){
  if (e.target === this) fecharInstall();
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape" && $("installScrim").classList.contains("open")) fecharInstall();
});
document.addEventListener("fullscreenchange", fsMudou);
document.addEventListener("webkitfullscreenchange", fsMudou);
window.__syncAppSettings();
})();
