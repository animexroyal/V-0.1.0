
/* guarda o convite de instalacao do navegador assim que ele aparece,
   para o botao "Baixar aplicativo" das Configuracoes poder usar */
window.__deferredInstall = null;
window.__appInstalled = false;
window.addEventListener("beforeinstallprompt", function(e){
  e.preventDefault();
  window.__deferredInstall = e;
  if (window.__syncAppSettings) window.__syncAppSettings();
});
window.addEventListener("appinstalled", function(){
  window.__appInstalled = true;
  window.__deferredInstall = null;
  if (window.__syncAppSettings) window.__syncAppSettings();
});
