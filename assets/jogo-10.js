
/* aparelho fraco: menos antialias/resolucao nos renders 3D auxiliares.
   A batalha tambem se adapta sozinha se o FPS cair (modo leve). */
window.LOWEND = (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
  (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 6);
