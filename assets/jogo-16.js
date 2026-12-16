
(function(){
"use strict";
function $(id){ return document.getElementById(id); }
var scrim = $("fone3dScrim"), canvas = $("fone3dCanvas");
var reduced = window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var open = false, spin = !reduced, raf = 0, lastFrame = 0;
var renderer = null, scene = null, camera = null, fone = null, shadow = null;
var targetRotY = -0.55, targetRotX = 0.06, dragging = false, lastX = 0, lastY = 0;
var clockStart = 0;

function buildModel(THREE){
  function mat(color, rough, metal, emis){
    return new THREE.MeshStandardMaterial({ color:color,
      roughness:rough == null ? 0.55 : rough,
      metalness:metal || 0,
      emissive:emis || 0x000000, emissiveIntensity:emis ? 0.85 : 0 });
  }
  var leather = mat(0x141014, 0.62, 0.08);
  var gloss   = mat(0x1b1218, 0.3, 0.3);
  var darkIn  = mat(0x12060a, 0.8, 0);
  var red     = mat(0xc2182e, 0.45, 0.1);
  var redGlow = mat(0xe11d48, 0.35, 0.05, 0xbe123c);
  var gold    = mat(0xffc93c, 0.34, 0.45);
  var silver  = mat(0xe2e8f0, 0.3, 0.5);
  var pink    = mat(0xffb7d1, 0.6, 0);

  var g = new THREE.Group();
  function add(parent, geo, material, x, y, z, sx, sy, sz, rx, ry, rz){
    var m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    m.scale.set(sx == null ? 1 : sx, sy == null ? 1 : sy, sz == null ? 1 : sz);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    parent.add(m); return m;
  }

  /* arco de cabeca preto, com almofada interna e filete vermelho */
  add(g, new THREE.TorusGeometry(1.02, 0.135, 20, 56, Math.PI),
      leather, 0, 0.18, 0, 1, 1.12, 0.72);
  add(g, new THREE.TorusGeometry(0.94, 0.085, 16, 48, Math.PI),
      darkIn, 0, 0.14, 0, 1, 1.12, 0.55);
  add(g, new THREE.TorusGeometry(1.02, 0.02, 8, 56, Math.PI),
      redGlow, 0, 0.18, 0.1, 1, 1.12, 1);
  /* placas douradas do arco, como na arte */
  [28, 58, 122, 152].forEach(function(deg){
    var a = deg * Math.PI / 180;
    add(g, new THREE.BoxGeometry(0.36, 0.17, 0.3), gold,
        Math.cos(a) * 1.02, 0.18 + Math.sin(a) * 1.14, 0,
        1, 1, 1, 0, 0, a + Math.PI / 2);
  });
  /* ponteiras e garfos prata */
  [-1, 1].forEach(function(sg){
    add(g, new THREE.BoxGeometry(0.22, 0.36, 0.3), silver, sg * 1.02, 0.16, 0);
    add(g, new THREE.BoxGeometry(0.16, 0.58, 0.22), silver, sg * 1.08, -0.2, 0);
    add(g, new THREE.BoxGeometry(0.2, 0.14, 0.26), gold, sg * 1.08, -0.02, 0);
    add(g, new THREE.SphereGeometry(0.07, 14, 10), gold, sg * 1.08, -0.42, 0.13);
  });

  /* conchas: casco preto, placa prata, anel vermelho brilhante,
     almofada com interior vermelho */
  [-1, 1].forEach(function(sg){
    var cup = new THREE.Group();
    cup.position.set(sg * 1.1, -0.66, 0);
    cup.rotation.z = -sg * 0.06;
    g.add(cup);
    add(cup, new THREE.SphereGeometry(1, 28, 22), gloss, 0, 0, 0, 0.34, 0.6, 0.56);
    add(cup, new THREE.TorusGeometry(0.5, 0.032, 10, 40), red,
        sg * 0.05, 0, 0, 1, 1.12, 1, 0, Math.PI / 2, 0);
    add(cup, new THREE.SphereGeometry(1, 26, 20), silver,
        sg * 0.25, 0, 0, 0.14, 0.52, 0.48);
    add(cup, new THREE.TorusGeometry(0.36, 0.038, 12, 44), redGlow,
        sg * 0.37, 0, 0, 1, 1.15, 1, 0, Math.PI / 2, 0);
    add(cup, new THREE.SphereGeometry(1, 24, 18), gloss,
        sg * 0.39, 0, 0, 0.12, 0.4, 0.36);
    add(cup, new THREE.SphereGeometry(0.075, 14, 10), gold, sg * 0.49, 0, 0);
    add(cup, new THREE.TorusGeometry(0.4, 0.17, 18, 40), leather,
        -sg * 0.22, 0, 0, 1, 1.12, 1, 0, Math.PI / 2, 0);
    add(cup, new THREE.TorusGeometry(0.3, 0.07, 12, 36), red,
        -sg * 0.31, 0, 0, 1, 1.12, 1, 0, Math.PI / 2, 0);
    add(cup, new THREE.SphereGeometry(1, 22, 16), darkIn,
        -sg * 0.27, 0, 0, 0.1, 0.34, 0.3);
    add(cup, new THREE.BoxGeometry(0.18, 0.13, 0.3), gold,
        sg * 0.16, 0.54, 0, 1, 1, 1, 0, 0, sg * 0.3);
    add(cup, new THREE.BoxGeometry(0.18, 0.13, 0.3), gold,
        sg * 0.16, -0.54, 0, 1, 1, 1, 0, 0, -sg * 0.3);
  });

  /* sakura na concha esquerda, igual a arte */
  var flower = new THREE.Group();
  flower.position.set(-1.56, -0.42, 0.3);
  flower.rotation.y = -0.5;
  g.add(flower);
  for (var f = 0; f < 5; f++){
    var fa = f / 5 * Math.PI * 2;
    add(flower, new THREE.SphereGeometry(1, 14, 10), pink,
        0, Math.cos(fa) * 0.13, Math.sin(fa) * 0.13,
        0.045, 0.12, 0.075, fa, 0, 0);
  }
  add(flower, new THREE.SphereGeometry(0.05, 12, 8), gold, -0.03, 0, 0);

  /* microfone da concha direita, com ponta preta/vermelha */
  var curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.16, -1.08, 0.16),
    new THREE.Vector3(1.34, -1.4, 0.42),
    new THREE.Vector3(1.06, -1.64, 0.68),
    new THREE.Vector3(0.64, -1.68, 0.78)
  ]);
  add(g, new THREE.TubeGeometry(curve, 24, 0.055, 10), gloss);
  add(g, new THREE.SphereGeometry(0.1, 14, 10), gold, 1.16, -1.08, 0.16);
  add(g, new THREE.CylinderGeometry(0.11, 0.11, 0.36, 16), gloss,
      0.44, -1.68, 0.78, 1, 1, 1, 0, 0, Math.PI / 2);
  add(g, new THREE.SphereGeometry(0.11, 16, 12), gloss, 0.26, -1.68, 0.78);
  add(g, new THREE.TorusGeometry(0.115, 0.026, 10, 24), redGlow,
      0.56, -1.68, 0.78, 1, 1, 1, 0, Math.PI / 2, 0);
  add(g, new THREE.SphereGeometry(0.045, 12, 8), redGlow, 0.24, -1.68, 0.86);

  return g;
}

function init(){
  if (renderer) return true;
  if (!window.THREE) return false;
  try {
    renderer = new THREE.WebGLRenderer({ canvas:canvas,
      antialias:!window.LOWEND, alpha:true });
  } catch(e){ renderer = null; return false; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,
    window.LOWEND ? 1 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
  camera.position.set(0, 0.35, 6.4);
  camera.lookAt(0, -0.15, 0);
  scene.add(new THREE.HemisphereLight(0xfff1e0, 0x382064, 1.0));
  var key = new THREE.DirectionalLight(0xffffff, 1.9);
  key.position.set(3.5, 5, 4.5); scene.add(key);
  var rim = new THREE.DirectionalLight(0xff4d6d, 1.0);
  rim.position.set(-4, 2.5, -3.5); scene.add(rim);
  var fill = new THREE.DirectionalLight(0xffe08a, 0.55);
  fill.position.set(-3, 1, 4); scene.add(fill);

  fone = buildModel(THREE);
  fone.position.y = 0.12;
  scene.add(fone);

  /* pedestal Ultra: base escura, anel dourado e anel prata */
  var baseMat = new THREE.MeshStandardMaterial({ color:0x241040,
    roughness:0.5, metalness:0.25 });
  var goldMat = new THREE.MeshStandardMaterial({ color:0xffc93c,
    roughness:0.34, metalness:0.45 });
  var silverMat = new THREE.MeshStandardMaterial({ color:0xe2e8f0,
    roughness:0.3, metalness:0.5 });
  var base = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.62, 0.22, 44), baseMat);
  base.position.y = -2.02; scene.add(base);
  var ring = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.045, 12, 56), goldMat);
  ring.position.y = -1.91; ring.rotation.x = Math.PI / 2; scene.add(ring);
  var ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.14, 0.024, 10, 48), silverMat);
  ring2.position.y = -1.9; ring2.rotation.x = Math.PI / 2; scene.add(ring2);
  shadow = new THREE.Mesh(new THREE.CircleGeometry(1.22, 36),
    new THREE.MeshBasicMaterial({ color:0x0a0418, transparent:true,
      opacity:0.4, depthWrite:false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.89;
  scene.add(shadow);
  return true;
}

function resize(){
  if (!renderer || !open) return;
  var w = canvas.clientWidth || 320, h = canvas.clientHeight || 380;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function frame(ts){
  if (!open) return;
  raf = requestAnimationFrame(frame);
  if (ts - lastFrame < 33) return; /* 30fps: leve no aparelho fraco */
  lastFrame = ts;
  if (!clockStart) clockStart = ts;
  var t = (ts - clockStart) / 1000;
  if (spin && !dragging && !reduced) targetRotY += 0.016;
  fone.rotation.y += (targetRotY - fone.rotation.y) * 0.14;
  fone.rotation.x += (targetRotX - fone.rotation.x) * 0.14;
  var bob = reduced ? 0 : Math.sin(t * 1.7) * 0.055;
  fone.position.y = 0.12 + bob;
  var sc = 1 - bob * 0.55;
  shadow.scale.set(sc, sc, 1);
  renderer.render(scene, camera);
}

function openViewer(){
  scrim.classList.add("open");
  open = true;
  var ok = init();
  canvas.style.display = ok ? "" : "none";
  $("fone3dFallback").style.display = ok ? "none" : "block";
  $("fone3dSpin").style.display = ok ? "" : "none";
  if (ok){
    resize();
    lastFrame = 0; clockStart = 0;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
  }
  $("fone3dClose").focus({ preventScroll:true });
}
function closeViewer(){
  open = false;
  cancelAnimationFrame(raf);
  scrim.classList.remove("open");
}
window.__openFone3D = openViewer;
window.__closeFone3D = closeViewer;

$("fone3dClose").addEventListener("click", closeViewer);
$("fone3dBack").addEventListener("click", closeViewer);
scrim.addEventListener("click", function(e){ if (e.target === scrim) closeViewer(); });
document.addEventListener("keydown", function(e){
  if (e.key === "Escape" && open) closeViewer();
});
$("fone3dSpin").addEventListener("click", function(){
  spin = !spin;
  this.textContent = spin ? "Pausar giro" : "Girar";
});
if (reduced) $("fone3dSpin").textContent = "Girar";
var eqBtn = $("eqFoneBtn");
if (eqBtn) eqBtn.addEventListener("click", openViewer);
canvas.addEventListener("pointerdown", function(e){
  dragging = true; lastX = e.clientX; lastY = e.clientY;
  try { canvas.setPointerCapture(e.pointerId); } catch(_){}
});
canvas.addEventListener("pointermove", function(e){
  if (!dragging) return;
  targetRotY += (e.clientX - lastX) * 0.014;
  targetRotX = Math.max(-0.38, Math.min(0.38,
    targetRotX + (e.clientY - lastY) * 0.006));
  lastX = e.clientX; lastY = e.clientY;
});
["pointerup", "pointercancel"].forEach(function(ev){
  canvas.addEventListener(ev, function(){ dragging = false; });
});
window.addEventListener("resize", resize);
})();
