
/* ---------- bonecos 3D da batalha (ChibiBaker do HTML antigo do Gabriel) ----------
   O modelo Three.js de cada personagem (proporções, materiais toon, contornos
   e poses de respirar/caminhar/atacar/morrer do animex_royal_lobby_v12) é
   renderizado UMA vez por personagem, fora da tela, numa folha de quadros;
   a batalha só toca os quadros no canvas de cada torre/tropa. Leve: nenhum
   WebGL por tropa, bake em fatias por frame para não travar. Só os
   personagens principais das torres usam cor de time (os seus azuis,
   os do inimigo vermelhos); as tropas das cartas, dos dois lados,
   mantêm as cores próprias de cada personagem do roster antigo. */
(function(){
"use strict";
var Sheets = {};
window.__chibiSheets = Sheets;
/* nomes novos das cartas -> desenho original no roster do HTML antigo */
var ALIAS = {daiki:"davi",renji:"renzo",reo:"leo",toma:"theo",yuki:"bianca",
  fumio:"felipe",daisuke:"dante",reika:"vanessa",elina:"elisa",takeshi:"victor",
  raito:"lucas",rin:"lara",marin:"marina",momo:"paula",kai:"caio",goro:"bruno"};
var CLS = {"Guerreiro":"guerreiro","Assassino":"assassino","Assassina":"assassino",
  "Mago":"mago","Maga":"mago","Curandeira":"suporte","Tanque":"tanque",
  "Arqueiro":"arqueiro","Arqueira":"arqueiro","Mestre":"guerreiro"};
function defFor(id){
  var c = window.__cardInfo ? window.__cardInfo(id) : null;
  if (!c || !CLS[c.classe]) return null;
  return {kind:"char", cls:CLS[c.classe], name:c.nome, as:1};
}
const ChibiBaker=(()=>{
  const F=96, COLS=6;                                  // tamanho do quadro (px) e colunas da folha
  /* frente, costas, lado e as diagonais: na diagonal o corpo vira só um
     pouco (continua mais na vertical, de frente/costas), sem virar de
     lado inteiro como acontecia com só frente/costas/lado */
  const DIRS=['down','up','side','downDiag','upDiag','downSide','upSide'];
  const ANIMS=[['idle',6],['walk',6],['attack',6],['die',4]];
  const NR=ANIMS.length;
  const CLS_STYLE={ // cor da túnica, cristal/lâmina e arma por classe (visual cartunizado vivo)
    guerreiro:{tunic:0x0ea5e9,trim:0x38bdf8,gem:0x38bdf8,weapon:'sword'},
    assassino:{tunic:0x7c3aed,trim:0xa78bfa,gem:0xc4b5fd,weapon:'dagger'},
    mago:{tunic:0x8b5cf6,trim:0xc084fc,gem:0xe879f9,weapon:'staff'},
    suporte:{tunic:0xec4899,trim:0xf9a8d4,gem:0x34d399,weapon:'staff'},
    tanque:{tunic:0xf59e0b,trim:0xfcd34d,gem:0xfbbf24,weapon:'mace'},
    arqueiro:{tunic:0x22c55e,trim:0x86efac,gem:0x86efac,weapon:'bow'}
  };
  const HAIR=[0x3b1d14,0x1f2937,0xb45309,0xdb2777,0x2563eb,0xe5e7eb,0x16a34a,0x7c3aed];
  const IRIS=[0x0284c7,0xdc2626,0x16a34a,0x9333ea,0xf59e0b];
  const hash=s=>{ let h=2166136261; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; };
  let R=null, queue=[], busy=false, requested={}, urgentKeys={}, soonKeys={}, threeState=0; const suspended=[], stateCache={}; // threeState: 0 n/a, 1 carregando, 2 ok, -1 falhou

  let threeFailed=false;
  function ensureThree(cb){
    if(window.THREE){ threeState=2; return cb(true); }
    threeFailed=true; threeState=-1; return cb(false);
  }

  /* ---- paleta tirada da arte da carta: cabelo, olhos, roupa e acento ficam parecidos com o retrato ---- */
  const toHSL=(r,g,b)=>{ r/=255;g/=255;b/=255; const mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2; let h=0,sa=0; if(mx!==mn){ const d=mx-mn; sa=l>0.5?d/(2-mx-mn):d/(mx+mn); h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4); h*=60; } return [h,sa,l]; };
  const fromHSL=(h,sa,l)=>{ h=((h%360)+360)%360/360; const q=l<0.5?l*(1+sa):l+sa-l*sa, p=2*l-q, f=t=>{ t=(t+1)%1; return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p; }; return (Math.round(f(h+1/3)*255)<<16)|(Math.round(f(h)*255)<<8)|Math.round(f(h-1/3)*255); };
  const vivid=(c,smin,lmin,lmax)=>{ const [h,sa,l]=toHSL(c>>16&255,c>>8&255,c&255); return fromHSL(h,Math.min(1,Math.max(sa,smin)),Math.min(lmax,Math.max(lmin,l))); };
  const isSkin=(h,sa,l)=>h>=5&&h<=48&&sa>0.25&&sa<0.8&&l>0.5;
  const palCache={};
  function artPalette(id){
    if(palCache[id]!==undefined) return palCache[id];
    let out=null;
    try{ const im=null; if(im&&im.width){ const N=48, cv=document.createElement('canvas'); cv.width=cv.height=N; const c=cv.getContext('2d'); c.drawImage(im,0,0,N,N); const d=c.getImageData(0,0,N,N).data;
      const px=(x,y)=>{ const i=(y*N+x)*4; return [d[i],d[i+1],d[i+2]]; };
      const mean=a=>{ if(!a.length) return null; let r=0,g=0,b=0; a.forEach(p=>{r+=p[0];g+=p[1];b+=p[2];}); return (Math.round(r/a.length)<<16)|(Math.round(g/a.length)<<8)|Math.round(b/a.length); };
      const top=(list,key)=>{ const m={}; list.forEach(p=>{ const k=key(p); (m[k]=m[k]||[]).push(p); }); let best=null; for(const k in m) if(!best||m[k].length>best.length) best=m[k]; return best; };
      const hair=[], eyes=[], all=[], face=[];
      for(let y=0;y<N;y++) for(let x=0;x<N;x++){ const p=px(x,y), [h,sa,l]=toHSL(p[0],p[1],p[2]);
        if(y<N*0.28) hair.push(p);
        if(y>=N*0.3&&y<N*0.62&&sa>0.5&&l>0.25&&l<0.75&&!isSkin(h,sa,l)) eyes.push(p);
        if(sa>0.45&&l>0.2&&l<0.8&&!isSkin(h,sa,l)) all.push(p);
        if(x>=N*0.38&&x<N*0.62&&y>=N*0.4&&y<N*0.6&&isSkin(h,sa,l)) face.push(p); }
      const hb=top(hair,p=>(p[0]>>4)+','+(p[1]>>4)+','+(p[2]>>4)), eb=top(eyes,p=>Math.floor(toHSL(p[0],p[1],p[2])[0]/30));
      const hue=p=>Math.floor(toHSL(p[0],p[1],p[2])[0]/40), groups={}; all.forEach(p=>{ (groups[hue(p)]=groups[hue(p)]||[]).push(p); });
      const ranked=Object.keys(groups).sort((a,b)=>groups[b].length-groups[a].length);
      out={ hair:hb&&vivid(mean(hb),0.15,0.1,0.62), iris:eb&&vivid(mean(eb),0.75,0.42,0.6),
            tunic:ranked[0]!=null?vivid(mean(groups[ranked[0]]),0.72,0.46,0.6):null, accent:ranked[1]!=null?vivid(mean(groups[ranked[1]]),0.72,0.5,0.64):null,
            skin:face.length>40?mean(face):null };
      if(out.skin){ out.skin=vivid(out.skin,0.45,0.76,0.86); } } }catch(e){ out=null; }
    return palCache[id]=out;
  }
  /* ===== código do seu HTML "Todas as 35 Cartas" (copiado sem reescrever; só os ajustes marcados) ===== */
  const DARK_OUTLINE_HEX = 0x17111a;
  let scene=null, toonGradientTex=null, outlineMat=null, characterGroup=null, swappingCharacter=false, groundShadow=null;
  let bodyPivot=null, headPivot=null, leftArmPivot=null, rightArmPivot=null, leftLegPivot=null, rightLegPivot=null, leftBrowPivot=null, rightBrowPivot=null, leftHairTail=null, rightHairTail=null, slashArc=null;
      const CHARACTER_ROSTER = [
        { id: 1, name: 'Ayumi', role: 'Assassina', rarity: 'Comum', accent: 0xf43f5e, bg: 0x1b1224, skin: 0xea9e74, outfit: 0x1f2438, outfitSec: 0x6b1432, trim: 0xf43f5e, metal: 0x94a3b8, hair: 0x171324, hairHi: 0xbe123c, eye: 0xf43f5e, hairStyle: 'long', accessory: 'scarf', weapon: 'dagger' },
        { id: 2, name: 'Kenji', role: 'Guerreiro', rarity: 'Comum', accent: 0x0ea5e9, bg: 0x111d2e, skin: 0xd98f5e, outfit: 0x1d3557, outfitSec: 0x0f172a, trim: 0x38bdf8, metal: 0x64748b, hair: 0x18181b, hairHi: 0x334155, eye: 0x0ea5e9, hairStyle: 'spiky', accessory: 'collar', weapon: 'sword' },
        { id: 3, name: 'Sakura', role: 'Maga', rarity: 'Rara', accent: 0xec4899, bg: 0x261227, skin: 0xe8a68c, outfit: 0x4a154b, outfitSec: 0x9d174d, trim: 0xf472b6, metal: 0xd97706, hair: 0xdb2777, hairHi: 0xf472b6, eye: 0xdb2777, hairStyle: 'twin', accessory: 'circlet', weapon: 'wand' },
        { id: 4, name: 'Riku', role: 'Ninja', rarity: 'Comum', accent: 0x06b6d4, bg: 0x10222b, skin: 0xcf8452, outfit: 0x152232, outfitSec: 0x0e4f66, trim: 0x22d3ee, metal: 0x475569, hair: 0x38bdf8, hairHi: 0x0284c7, eye: 0x06b6d4, hairStyle: 'spiky', accessory: 'mask', weapon: 'dagger' },
        { id: 5, name: 'Yuri', role: 'Atiradora', rarity: 'Épica', accent: 0xa855f7, bg: 0x201330, skin: 0xdf9c78, outfit: 0x2e1065, outfitSec: 0x6b21a8, trim: 0xc084fc, metal: 0x9333ea, hair: 0x1e142c, hairHi: 0x7e22ce, eye: 0xa855f7, hairStyle: 'long', accessory: 'headband', weapon: 'bow' },
        { id: 6, name: 'Kael', role: 'Lutador', rarity: 'Lendária', accent: 0xf59e0b, bg: 0x291a0d, skin: 0xbd7346, outfit: 0x451a03, outfitSec: 0x9a3412, trim: 0xfbbf24, metal: 0xd97706, hair: 0xdc2626, hairHi: 0xea580c, eye: 0xf59e0b, hairStyle: 'spiky', accessory: 'scarf', weapon: 'gauntlet' },
        { id: 7, name: 'Luna', role: 'Curandeira', rarity: 'Rara', accent: 0x3b82f6, bg: 0x121d33, skin: 0xe6ad92, outfit: 0x1e3a8a, outfitSec: 0x3730a3, trim: 0x60a5fa, metal: 0xeab308, hair: 0xeab308, hairHi: 0xf59e0b, eye: 0x2563eb, hairStyle: 'long', accessory: 'halo', weapon: 'staff' },
        { id: 8, name: 'Haru', role: 'Espadachim', rarity: 'Rara', accent: 0x2563eb, bg: 0x101a33, skin: 0xd99262, outfit: 0x172554, outfitSec: 0x1d4ed8, trim: 0x3b82f6, metal: 0x60a5fa, hair: 0x1e40af, hairHi: 0x3b82f6, eye: 0x2563eb, hairStyle: 'spiky', accessory: 'collar', weapon: 'greatsword' },
        { id: 9, name: 'Misa', role: 'Suporte', rarity: 'Rara', accent: 0xd946ef, bg: 0x24122d, skin: 0xe5a284, outfit: 0x3b0764, outfitSec: 0x701a75, trim: 0xe879f9, metal: 0xc026d3, hair: 0x2e1065, hairHi: 0xa21caf, eye: 0xd946ef, hairStyle: 'twin', accessory: 'headphones', weapon: 'wand' },
        { id: 10, name: 'Davi', role: 'Estrategista', rarity: 'Rara', accent: 0x0284c7, bg: 0x111f2e, skin: 0xae663b, outfit: 0x1e293b, outfitSec: 0x1e3a8a, trim: 0x38bdf8, metal: 0x64748b, hair: 0x18181b, hairHi: 0x334155, eye: 0x0284c7, hairStyle: 'short', accessory: 'glasses', weapon: 'tome' },
        { id: 11, name: 'Reina', role: 'Necromante', rarity: 'Épica', accent: 0xe11d48, bg: 0x211329, skin: 0xdca0ae, outfit: 0x2e1065, outfitSec: 0x881337, trim: 0xf43f5e, metal: 0xbe123c, hair: 0x94a3b8, hairHi: 0xe11d48, eye: 0xe11d48, hairStyle: 'long', accessory: 'crown', weapon: 'staff' },
        { id: 12, name: 'Victor', role: 'Defensor', rarity: 'Rara', accent: 0xd97706, bg: 0x261a0e, skin: 0x914e29, outfit: 0x3f230c, outfitSec: 0x44403c, trim: 0xf59e0b, metal: 0x78716c, hair: 0x78350f, hairHi: 0xb45309, eye: 0xd97706, hairStyle: 'spiky', accessory: 'collar', weapon: 'mace' },
        { id: 13, name: 'Hina', role: 'Elemental', rarity: 'Rara', accent: 0x059669, bg: 0x0f241d, skin: 0xe0a17d, outfit: 0x064e3b, outfitSec: 0x0f766e, trim: 0x10b981, metal: 0x0d9488, hair: 0x11241e, hairHi: 0x059669, eye: 0x059669, hairStyle: 'long', accessory: 'halo', weapon: 'orb' },
        { id: 14, name: 'Ryuu', role: 'Demônio', rarity: 'Rara', accent: 0xe11d48, bg: 0x26101b, skin: 0xc97f55, outfit: 0x27121e, outfitSec: 0x881337, trim: 0xf43f5e, metal: 0x9f1239, hair: 0x64748b, hairHi: 0x94a3b8, eye: 0xe11d48, hairStyle: 'spiky', accessory: 'horns', weapon: 'greatsword' },
        { id: 15, name: 'Nami', role: 'Explosiva', rarity: 'Rara', accent: 0xdc2626, bg: 0x291114, skin: 0xdc9367, outfit: 0x2b1218, outfitSec: 0x991b1b, trim: 0xef4444, metal: 0xb91c1c, hair: 0x18131c, hairHi: 0xdc2626, eye: 0xdc2626, hairStyle: 'long', accessory: 'goggles', weapon: 'orb' },
        { id: 16, name: 'Kaito', role: 'Soldado', rarity: 'Rara', accent: 0x0284c7, bg: 0x111f2e, skin: 0xcb8153, outfit: 0x1e293b, outfitSec: 0x0369a1, trim: 0x0ea5e9, metal: 0x475569, hair: 0x18181b, hairHi: 0x334155, eye: 0x0284c7, hairStyle: 'short', accessory: 'goggles', weapon: 'sword' },
        { id: 17, name: 'Akira', role: 'Samurai', rarity: 'Rara', accent: 0xe11d48, bg: 0x26111b, skin: 0xbe7448, outfit: 0x1f1826, outfitSec: 0x9f1239, trim: 0xf43f5e, metal: 0xd97706, hair: 0x17141f, hairHi: 0xbe123c, eye: 0xe11d48, hairStyle: 'spiky', accessory: 'headband', weapon: 'greatsword' },
        { id: 18, name: 'Mei', role: 'Espiã', rarity: 'Épica', accent: 0x9333ea, bg: 0x201230, skin: 0xe0a17d, outfit: 0x1e152e, outfitSec: 0x581c87, trim: 0xa855f7, metal: 0x7e22ce, hair: 0x1c1229, hairHi: 0x7e22ce, eye: 0x9333ea, hairStyle: 'long', accessory: 'mask', weapon: 'dagger' },
        { id: 19, name: 'Renzo', role: 'Destruidora', rarity: 'Rara', accent: 0x2563eb, bg: 0x101c33, skin: 0x763e21, outfit: 0x1e293b, outfitSec: 0x1d4ed8, trim: 0x3b82f6, metal: 0x3b82f6, hair: 0x60a5fa, hairHi: 0x2563eb, eye: 0x2563eb, hairStyle: 'spiky', accessory: 'collar', weapon: 'gauntlet' },
        { id: 20, name: 'Elisa', role: 'Bombardeira', rarity: 'Rara', accent: 0xd97706, bg: 0x261c0d, skin: 0xe5a888, outfit: 0x292118, outfitSec: 0xb45309, trim: 0xf59e0b, metal: 0xeab308, hair: 0xeab308, hairHi: 0xf59e0b, eye: 0xd97706, hairStyle: 'twin', accessory: 'cap', weapon: 'orb' },
        { id: 21, name: 'Dante', role: 'Caçador', rarity: 'Rara', accent: 0x0284c7, bg: 0x101e2e, skin: 0xad663b, outfit: 0x182232, outfitSec: 0x155e75, trim: 0x0ea5e9, metal: 0x0284c7, hair: 0x141720, hairHi: 0x334155, eye: 0x0284c7, hairStyle: 'short', accessory: 'scarf', weapon: 'bow' },
        { id: 22, name: 'Kira', role: 'Vampira', rarity: 'Épica', accent: 0xe11d48, bg: 0x26101c, skin: 0xdfb9c2, outfit: 0x291120, outfitSec: 0x881337, trim: 0xf43f5e, metal: 0xbe123c, hair: 0x18111b, hairHi: 0x9f1239, eye: 0xe11d48, hairStyle: 'long', accessory: 'collar', weapon: 'greatsword' },
        { id: 23, name: 'Leo', role: 'Piloto', rarity: 'Rara', accent: 0x0284c7, bg: 0x101f2e, skin: 0xcc8355, outfit: 0x1e293b, outfitSec: 0x9a3412, trim: 0x38bdf8, metal: 0xea580c, hair: 0x18181b, hairHi: 0x334155, eye: 0x0284c7, hairStyle: 'short', accessory: 'goggles', weapon: 'mace' },
        { id: 24, name: 'Mayumi', role: 'Assassina', rarity: 'Rara', accent: 0xdc2626, bg: 0x281116, skin: 0xdd966c, outfit: 0x1d1620, outfitSec: 0x991b1b, trim: 0xef4444, metal: 0xb91c1c, hair: 0x14131c, hairHi: 0xb91c1c, eye: 0xdc2626, hairStyle: 'long', accessory: 'mask', weapon: 'dagger' },
        { id: 25, name: 'Felipe', role: 'Inventor', rarity: 'Rara', accent: 0x0284c7, bg: 0x111f30, skin: 0xb97246, outfit: 0x1e293b, outfitSec: 0x0f766e, trim: 0x0ea5e9, metal: 0x0d9488, hair: 0x18181b, hairHi: 0x334155, eye: 0x0284c7, hairStyle: 'short', accessory: 'glasses', weapon: 'mace' },
        { id: 26, name: 'Vanessa', role: 'Bruxa', rarity: 'Rara', accent: 0x9333ea, bg: 0x221233, skin: 0x874a29, outfit: 0x3b0764, outfitSec: 0x6b21a8, trim: 0xc084fc, metal: 0xd97706, hair: 0x2e1065, hairHi: 0x9333ea, eye: 0xa855f7, hairStyle: 'long', accessory: 'circlet', weapon: 'wand' },
        { id: 27, name: 'Gabriel', role: 'Mestre', rarity: 'Lendária', accent: 0xd97706, bg: 0x261b0c, skin: 0x62341b, outfit: 0x292014, outfitSec: 0x92400e, trim: 0xf59e0b, metal: 0xd97706, hair: 0x1c1917, hairHi: 0x44403c, eye: 0xd97706, hairStyle: 'short', accessory: 'glasses', weapon: 'staff' },
        { id: 28, name: 'Bianca', role: 'Arqueira', rarity: 'Rara', accent: 0x059669, bg: 0x10241d, skin: 0xe3a380, outfit: 0x13382c, outfitSec: 0x065f46, trim: 0x10b981, metal: 0x0d9488, hair: 0x64748b, hairHi: 0x10b981, eye: 0x059669, hairStyle: 'long', accessory: 'headband', weapon: 'bow' },
        { id: 29, name: 'Lucas', role: 'Psíquico', rarity: 'Lendária', accent: 0x9333ea, bg: 0x211230, skin: 0xce8659, outfit: 0x2e1065, outfitSec: 0x7e22ce, trim: 0xc084fc, metal: 0x9333ea, hair: 0x7e22ce, hairHi: 0xa855f7, eye: 0xa855f7, hairStyle: 'spiky', accessory: 'halo', weapon: 'orb' },
        { id: 30, name: 'Marina', role: 'Detonadora', rarity: 'Mítica', accent: 0xe11d48, bg: 0x29111d, skin: 0xd68c60, outfit: 0x2b1322, outfitSec: 0x9f1239, trim: 0xf43f5e, metal: 0xd97706, hair: 0xeab308, hairHi: 0xf59e0b, eye: 0xe11d48, hairStyle: 'twin', accessory: 'goggles', weapon: 'orb' },
        { id: 31, name: 'Theo', role: 'Gênio', rarity: 'Rara', accent: 0x0284c7, bg: 0x111f2e, skin: 0xa05e35, outfit: 0x1e293b, outfitSec: 0x3730a3, trim: 0x38bdf8, metal: 0x4f46e5, hair: 0x18181b, hairHi: 0x334155, eye: 0x0284c7, hairStyle: 'short', accessory: 'glasses', weapon: 'tome' },
        { id: 32, name: 'Lara', role: 'Realizadora', rarity: 'Mítica', accent: 0x059669, bg: 0x0f241c, skin: 0xab683e, outfit: 0x113328, outfitSec: 0x047857, trim: 0x10b981, metal: 0xd97706, hair: 0x13221c, hairHi: 0x059669, eye: 0x059669, hairStyle: 'twin', accessory: 'crown', weapon: 'wand' },
        { id: 33, name: 'Bruno', role: 'Mercenário', rarity: 'Poder', accent: 0xd97706, bg: 0x261b0d, skin: 0x7d4425, outfit: 0x292118, outfitSec: 0xb45309, trim: 0xf59e0b, metal: 0xd97706, hair: 0xeab308, hairHi: 0xd97706, eye: 0xd97706, hairStyle: 'spiky', accessory: 'scarf', weapon: 'greatsword' },
        { id: 34, name: 'Paula', role: 'Dançarina', rarity: 'Rara', accent: 0xdb2777, bg: 0x261224, skin: 0xc87d52, outfit: 0x3b1130, outfitSec: 0x9d174d, trim: 0xec4899, metal: 0xdb2777, hair: 0x1f1224, hairHi: 0xdb2777, eye: 0xdb2777, hairStyle: 'twin', accessory: 'headphones', weapon: 'wand' },
        { id: 35, name: 'Caio', role: 'Tático', rarity: 'Lendária', accent: 0xd97706, bg: 0x261c0c, skin: 0xb87045, outfit: 0x1e293b, outfitSec: 0x854d0e, trim: 0xf59e0b, metal: 0xd97706, hair: 0x18181b, hairHi: 0xd97706, eye: 0xd97706, hairStyle: 'short', accessory: 'cap', weapon: 'tome' }
      ];
      const SILHOUETTE_PROFILES = {
        1:  { build: 'lean',     hairLen: 0.92, backPiece: 'cape',  capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'trim' },
        2:  { build: 'broad',    hairLen: 0.36, backPiece: 'none',  capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'armor' },
        3:  { build: 'slim',     hairLen: 0.78, backPiece: 'cape',  capeMat: 'trim', quiver: false, shield: false, skirt: true,  coat: false, hood: false, hat: 'mage', pauldron: 'none' },
        4:  { build: 'lean',     hairLen: 0.38, backPiece: 'scarf', capeMat: 'dark', quiver: false, shield: false, skirt: false, coat: false, hood: true,  hat: 'none', pauldron: 'trim' },
        5:  { build: 'lean',     hairLen: 0.84, backPiece: 'none',  capeMat: 'trim', quiver: true,  shield: false, skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'none' },
        6:  { build: 'heavy',    hairLen: 0.42, backPiece: 'none',  capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'trim' },
        7:  { build: 'slim',     hairLen: 0.86, backPiece: 'cape',  capeMat: 'trim', quiver: false, shield: false, skirt: true,  coat: false, hood: false, hat: 'none', pauldron: 'none' },
        8:  { build: 'athletic', hairLen: 0.44, backPiece: 'cape',  capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'armor' },
        9:  { build: 'slim',     hairLen: 0.74, backPiece: 'none',  capeMat: 'trim', quiver: false, shield: false, skirt: true,  coat: false, hood: false, hat: 'none', pauldron: 'none' },
        10: { build: 'athletic', hairLen: 0.28, backPiece: 'cape',  capeMat: 'dark', quiver: false, shield: false, skirt: false, coat: true,  hood: false, hat: 'none', pauldron: 'none' },
        11: { build: 'slim',     hairLen: 0.90, backPiece: 'cape',  capeMat: 'dark', quiver: false, shield: false, skirt: true,  coat: false, hood: false, hat: 'none', pauldron: 'trim' },
        12: { build: 'heavy',    hairLen: 0.34, backPiece: 'none',  capeMat: 'trim', quiver: false, shield: true,  skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'armor' },
        13: { build: 'slim',     hairLen: 0.82, backPiece: 'cape',  capeMat: 'trim', quiver: false, shield: false, skirt: true,  coat: false, hood: false, hat: 'none', pauldron: 'none' },
        14: { build: 'athletic', hairLen: 0.46, backPiece: 'cape',  capeMat: 'dark', quiver: false, shield: false, skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'trim' },
        15: { build: 'lean',     hairLen: 0.72, backPiece: 'none',  capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: true,  hood: false, hat: 'none', pauldron: 'trim' },
        16: { build: 'athletic', hairLen: 0.30, backPiece: 'none',  capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'armor' },
        17: { build: 'athletic', hairLen: 0.42, backPiece: 'cape',  capeMat: 'dark', quiver: false, shield: false, skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'armor' },
        18: { build: 'lean',     hairLen: 0.85, backPiece: 'scarf', capeMat: 'dark', quiver: false, shield: false, skirt: false, coat: true,  hood: false, hat: 'none', pauldron: 'none' },
        19: { build: 'heavy',    hairLen: 0.40, backPiece: 'none',  capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'trim' },
        20: { build: 'slim',     hairLen: 0.68, backPiece: 'none',  capeMat: 'trim', quiver: false, shield: false, skirt: true,  coat: false, hood: false, hat: 'none', pauldron: 'none' },
        21: { build: 'athletic', hairLen: 0.32, backPiece: 'cape',  capeMat: 'dark', quiver: true,  shield: false, skirt: false, coat: true,  hood: false, hat: 'none', pauldron: 'trim' },
        22: { build: 'lean',     hairLen: 0.90, backPiece: 'cape',  capeMat: 'dark', quiver: false, shield: false, skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'trim' },
        23: { build: 'athletic', hairLen: 0.30, backPiece: 'scarf', capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: true,  hood: false, hat: 'none', pauldron: 'none' },
        24: { build: 'lean',     hairLen: 0.88, backPiece: 'scarf', capeMat: 'dark', quiver: false, shield: false, skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'trim' },
        25: { build: 'athletic', hairLen: 0.28, backPiece: 'none',  capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: true,  hood: false, hat: 'none', pauldron: 'none' },
        26: { build: 'slim',     hairLen: 0.84, backPiece: 'cape',  capeMat: 'dark', quiver: false, shield: false, skirt: true,  coat: false, hood: false, hat: 'witch', pauldron: 'none' },
        27: { build: 'athletic', hairLen: 0.34, backPiece: 'cape',  capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: true,  hood: false, hat: 'none', pauldron: 'trim' },
        28: { build: 'lean',     hairLen: 0.82, backPiece: 'none',  capeMat: 'trim', quiver: true,  shield: false, skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'none' },
        29: { build: 'athletic', hairLen: 0.44, backPiece: 'cape',  capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: true,  hood: false, hat: 'none', pauldron: 'trim' },
        30: { build: 'lean',     hairLen: 0.66, backPiece: 'none',  capeMat: 'trim', quiver: false, shield: false, skirt: true,  coat: false, hood: false, hat: 'none', pauldron: 'none' },
        31: { build: 'slim',     hairLen: 0.28, backPiece: 'none',  capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: true,  hood: false, hat: 'none', pauldron: 'none' },
        32: { build: 'slim',     hairLen: 0.78, backPiece: 'cape',  capeMat: 'trim', quiver: false, shield: false, skirt: true,  coat: false, hood: false, hat: 'none', pauldron: 'none' },
        33: { build: 'broad',    hairLen: 0.42, backPiece: 'cape',  capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: false, hood: false, hat: 'none', pauldron: 'armor' },
        34: { build: 'slim',     hairLen: 0.76, backPiece: 'none',  capeMat: 'trim', quiver: false, shield: false, skirt: true,  coat: false, hood: false, hat: 'none', pauldron: 'none' },
        35: { build: 'athletic', hairLen: 0.30, backPiece: 'cape',  capeMat: 'trim', quiver: false, shield: false, skirt: false, coat: true,  hood: false, hat: 'none', pauldron: 'armor' }
      };
      function getSilhouette(card) {
        const p = card.sil || SILHOUETTE_PROFILES[card.id] || {};
        return {
          build: p.build || 'athletic',
          hairLen: p.hairLen || 0.45,
          backPiece: p.backPiece || 'none',
          capeMat: p.capeMat || 'trim',
          pauldron: p.pauldron || 'none',
          quiver: Boolean(p.quiver),
          shield: Boolean(p.shield),
          skirt: Boolean(p.skirt),
          coat: Boolean(p.coat),
          hood: Boolean(p.hood),
          hat: p.hat || 'none'
        };
      }
      function buildToonGradient() {
        const texels = new Uint8Array([
          150, 148, 172, 255,
          200, 198, 222, 255,
          240, 238, 252, 255,
          255, 255, 255, 255
        ]);
        const tex = new THREE.DataTexture(texels, 4, 1, THREE.RGBAFormat);
        tex.minFilter = THREE.NearestFilter;
        tex.magFilter = THREE.NearestFilter;
        tex.needsUpdate = true;
        return tex;
      }
      function createToonMat(colorHex, extraProps) {
        return new THREE.MeshToonMaterial(
          Object.assign(
            {
              color: colorHex,
              gradientMap: toonGradientTex
            },
            extraProps || {}
          )
        );
      }
      function addOutlineShell(mesh, scaleFactor) {
        if (!mesh || !mesh.parent || !mesh.geometry || !outlineMat) {
          return null;
        }
        const factor = typeof scaleFactor === 'number' ? scaleFactor : 1.055;
        const shell = new THREE.Mesh(mesh.geometry, outlineMat);
        shell.scale.copy(mesh.scale).multiplyScalar(factor);
        shell.position.copy(mesh.position);
        shell.rotation.copy(mesh.rotation);
        shell.castShadow = false;
        shell.receiveShadow = false;
        mesh.parent.add(shell);
        return shell;
      }
      function disposeGroupResources(rootObj) {
        if (!rootObj) return;
        const geometries = new Set();
        const materials = new Set();
        const textures = new Set();

        rootObj.traverse(function (node) {
          if (node.geometry) geometries.add(node.geometry);
          if (node.material) {
            const list = Array.isArray(node.material) ? node.material : [node.material];
            list.forEach(function (mat) {
              if (!mat || mat === outlineMat) return;
              materials.add(mat);
              if (mat.map && mat.map !== toonGradientTex) textures.add(mat.map);
              if (mat.gradientMap && mat.gradientMap !== toonGradientTex) textures.add(mat.gradientMap);
            });
          }
        });

        textures.forEach(function (tex) {
          try { tex.dispose(); } catch (_) {}
        });
        materials.forEach(function (mat) {
          try { mat.dispose(); } catch (_) {}
        });
        geometries.forEach(function (geo) {
          try { geo.dispose(); } catch (_) {}
        });
      }
      function buildFortniteHand(side, skinMat, trimMat, metalMat, weaponMat, hasAccentFinger) {
        const hand = new THREE.Group();
        hand.position.set(0, -0.44, 0.02);

        const cuff = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.24), trimMat);
        cuff.position.y = 0.05;
        cuff.castShadow = true;
        hand.add(cuff);
        addOutlineShell(cuff, 1.06);

        const palm = new THREE.Mesh(new THREE.BoxGeometry(0.275, 0.23, 0.22), skinMat);
        palm.position.set(0, -0.08, 0.01);
        palm.castShadow = true;
        hand.add(palm);
        addOutlineShell(palm, 1.065);

        const knuckleBar = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.055, 0.24), metalMat);
        knuckleBar.position.set(0, -0.14, 0.015);
        knuckleBar.castShadow = true;
        hand.add(knuckleBar);

        const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.15, 0.085), skinMat);
        thumb.position.set(-side * 0.17, -0.12, 0.1);
        thumb.rotation.z = side * 0.55;
        thumb.rotation.x = 0.35;
        thumb.castShadow = true;
        hand.add(thumb);
        addOutlineShell(thumb, 1.07);

        const fingerXs = [-0.096, -0.032, 0.032, 0.096];
        fingerXs.forEach(function (fx, idx) {
          const mat = hasAccentFinger && idx === 0 ? weaponMat : skinMat;
          const finger = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.135, 0.072), mat);
          finger.position.set(fx, -0.23, 0.02);
          finger.rotation.x = 0.22;
          finger.castShadow = true;
          hand.add(finger);
          addOutlineShell(finger, 1.07);
        });

        return hand;
      }

      function attachWeaponAndSlashArc(card, trimMat, metalMat, darkMat, weaponMat) {
        const holder = new THREE.Group();
        holder.position.set(0.1, -0.56, 0.08);
        holder.rotation.x = Math.PI * 0.34;
        holder.rotation.z = -0.3;
        holder.scale.setScalar(1.3);
        rightArmPivot.add(holder);

        const w = card.weapon;
        if (w === 'dagger' || w === 'sword' || w === 'greatsword') {
          const grip = new THREE.Mesh(
            new THREE.BoxGeometry(0.11, w === 'greatsword' ? 0.36 : 0.28, 0.11),
            darkMat
          );
          grip.position.y = 0.06;
          grip.castShadow = true;
          holder.add(grip);
          addOutlineShell(grip, 1.07);

          const guard = new THREE.Mesh(
            new THREE.BoxGeometry(w === 'greatsword' ? 0.42 : 0.31, 0.075, 0.13),
            metalMat
          );
          guard.position.y = 0.22;
          guard.castShadow = true;
          holder.add(guard);
          addOutlineShell(guard, 1.07);

          const bladeLen = w === 'dagger' ? 0.92 : (w === 'greatsword' ? 1.45 : 1.15);
          const blade = new THREE.Mesh(
            new THREE.ConeGeometry(w === 'greatsword' ? 0.135 : 0.105, bladeLen, 4),
            weaponMat
          );
          blade.scale.set(1.05, 1.0, 0.42);
          blade.position.y = 0.24 + bladeLen * 0.5;
          blade.castShadow = true;
          holder.add(blade);
          addOutlineShell(blade, 1.08);

          const fuller = new THREE.Mesh(
            new THREE.BoxGeometry(0.035, bladeLen * 0.65, 0.06),
            trimMat
          );
          fuller.position.y = 0.28 + bladeLen * 0.42;
          holder.add(fuller);
        } else if (w === 'bow') {
          const bowArc = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.06, 6, 14, Math.PI), trimMat);
          bowArc.position.set(0, 0.52, 0.12);
          bowArc.rotation.z = -Math.PI * 0.5;
          bowArc.castShadow = true;
          holder.add(bowArc);
          addOutlineShell(bowArc, 1.07);

          const riser = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.1), metalMat);
          riser.position.set(0, 0.52, 0.09);
          holder.add(riser);

          const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.092, 0.46, 4), weaponMat);
          arrowHead.position.set(0, 0.52, 0.28);
          arrowHead.rotation.x = Math.PI * 0.5;
          holder.add(arrowHead);
          addOutlineShell(arrowHead, 1.08);
        } else if (w === 'gauntlet' || w === 'mace') {
          if (w === 'mace') {
            const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.02, 0.12), darkMat);
            shaft.position.y = 0.4;
            shaft.castShadow = true;
            holder.add(shaft);
            addOutlineShell(shaft, 1.07);

            const ring = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.2), metalMat);
            ring.position.y = 0.72;
            holder.add(ring);

            const maceHead = new THREE.Mesh(new THREE.OctahedronGeometry(0.33, 0), weaponMat);
            maceHead.position.y = 0.92;
            maceHead.castShadow = true;
            holder.add(maceHead);
            addOutlineShell(maceHead, 1.08);
          } else {
            const fist = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.52, 0.56), weaponMat);
            fist.position.set(0, -0.02, 0.05);
            fist.castShadow = true;
            holder.add(fist);
            addOutlineShell(fist, 1.08);

            const plate = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.1, 0.12), metalMat);
            plate.position.set(0, -0.02, 0.28);
            holder.add(plate);
          }
        } else {
          const staff = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.5, 0.11), metalMat);
          staff.position.y = 0.48;
          staff.castShadow = true;
          holder.add(staff);
          addOutlineShell(staff, 1.07);

          const collar = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.1, 0.17), trimMat);
          collar.position.y = 0.96;
          holder.add(collar);

          const focus = new THREE.Mesh(
            w === 'tome'
              ? new THREE.BoxGeometry(0.44, 0.54, 0.17)
              : new THREE.OctahedronGeometry(0.3, 0),
            weaponMat
          );
          focus.position.y = 1.32;
          focus.castShadow = true;
          holder.add(focus);
          addOutlineShell(focus, 1.08);
        }

        slashArc = new THREE.Mesh(
          new THREE.RingGeometry(0.84, 1.26, 28, 1, -Math.PI * 0.42, Math.PI * 0.84),
          new THREE.MeshBasicMaterial({
            color: card.accent,
            transparent: true,
            opacity: 0.0,
            side: THREE.DoubleSide,
            depthWrite: false
          })
        );
        slashArc.position.set(0.14, 1.04, 0.82);
        slashArc.rotation.x = Math.PI * 0.38;
        slashArc.rotation.z = -0.2;
        bodyPivot.add(slashArc);
      }

      function buildCharacter(card) {
        if (!scene) return;
                const sil = getSilhouette(card);

        if (characterGroup) {
          swappingCharacter = true;
          scene.remove(characterGroup);
          disposeGroupResources(characterGroup);
          characterGroup = null;
          swappingCharacter = false;
        }

        

        const root = new THREE.Group();
        bodyPivot = new THREE.Group();
        root.add(bodyPivot);

        const skinMat = createToonMat(card.skin);
        const outfitMat = createToonMat(card.outfit);
        const outfitSecMat = createToonMat(card.outfitSec || card.outfit);
        const trimMat = createToonMat(card.trim);
        const metalMat = createToonMat(card.metal || card.trim);
        const hairMat = createToonMat(card.hair);
        const hairHiMat = createToonMat(card.hairHi);
        const eyeMat = createToonMat(card.eye);
        const pupilMat = createToonMat(DARK_OUTLINE_HEX);
        const glintMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
        const blushMat = new THREE.MeshBasicMaterial({
          color: card.accent,
          transparent: true,
          opacity: 0.55
        });
        const weaponMat = createToonMat(card.accent, {
          emissive: card.accent,
          emissiveIntensity: 0.24
        });

        const buildMap = {
          slim:     { width: 0.84, depth: 0.88, legSpread: 0.2,  armOffset: 0.5,  headScale: 1.05, hScale: 1.04 },
          lean:     { width: 0.92, depth: 0.94, legSpread: 0.22, armOffset: 0.55, headScale: 1.02, hScale: 1.02 },
          athletic: { width: 1.05, depth: 1.02, legSpread: 0.25, armOffset: 0.63, headScale: 1.0,  hScale: 1.0 },
          broad:    { width: 1.24, depth: 1.1,  legSpread: 0.29, armOffset: 0.72, headScale: 0.98, hScale: 0.97 },
          heavy:    { width: 1.4,  depth: 1.18, legSpread: 0.32, armOffset: 0.8,  headScale: 0.96, hScale: 0.94 }
        };
        const dim = buildMap[sil.build] || buildMap.athletic;
        root.scale.set(1, dim.hScale, 1);

        // Angular torso & multi-tone outfit layers
        const torsoGroup = new THREE.Group();
        torsoGroup.position.y = 0.94;
        bodyPivot.add(torsoGroup);

        const torso = new THREE.Mesh(
          new THREE.CylinderGeometry(0.42 * dim.width, 0.5 * dim.width, 0.74, 8),
          outfitMat
        );
        torso.scale.set(1.08, 1, dim.depth);
        torso.castShadow = true;
        torso.receiveShadow = true;
        torsoGroup.add(torso);
        addOutlineShell(torso, 1.05);

        const chestPlate = new THREE.Mesh(
          new THREE.BoxGeometry(0.54 * dim.width, 0.34, 0.12),
          outfitSecMat
        );
        chestPlate.position.set(0, 0.12, 0.42 * dim.depth);
        chestPlate.castShadow = true;
        torsoGroup.add(chestPlate);

        const chestStripe = new THREE.Mesh(
          new THREE.BoxGeometry(0.16 * dim.width, 0.62, 0.12),
          trimMat
        );
        chestStripe.position.set(0, -0.01, 0.44 * dim.depth);
        chestStripe.castShadow = true;
        torsoGroup.add(chestStripe);

        const chestEmblem = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.1, 0),
          weaponMat
        );
        chestEmblem.position.set(0, 0.14, 0.49 * dim.depth);
        torsoGroup.add(chestEmblem);

        if (card.weapon === 'dagger') {
          const sash = new THREE.Mesh(
            new THREE.BoxGeometry(0.2 * dim.width, 0.95, 0.1), trimMat);
          sash.position.set(0, -0.02, 0.47 * dim.depth);
          sash.rotation.z = 0.62;
          torsoGroup.add(sash);
        } else if (card.weapon === 'staff' || card.weapon === 'wand' ||
                   card.weapon === 'orb' || card.weapon === 'tome') {
          const robe = new THREE.Mesh(
            new THREE.CylinderGeometry(0.34 * dim.width, 0.58 * dim.width, 0.85, 8, 1, true),
            outfitSecMat);
          robe.material.side = THREE.DoubleSide;
          robe.position.set(0, -0.55, 0.1);
          torsoGroup.add(robe);
          const robeTrim = new THREE.Mesh(
            new THREE.CylinderGeometry(0.59 * dim.width, 0.61 * dim.width, 0.08, 8, 1, true),
            trimMat);
          robeTrim.material.side = THREE.DoubleSide;
          robeTrim.position.set(0, -0.95, 0.1);
          torsoGroup.add(robeTrim);
        } else if (card.weapon === 'bow') {
          const vest = new THREE.Mesh(
            new THREE.BoxGeometry(0.62 * dim.width, 0.6, 0.1), outfitSecMat);
          vest.position.set(0, 0.02, 0.45 * dim.depth);
          vest.rotation.z = 0.0;
          torsoGroup.add(vest);
          const strap = new THREE.Mesh(
            new THREE.BoxGeometry(0.13 * dim.width, 0.85, 0.11), trimMat);
          strap.position.set(0, 0, 0.48 * dim.depth);
          strap.rotation.z = -0.55;
          torsoGroup.add(strap);
        } else {
          // peitoral de armadura com placas para guerreiro/tanque
          [-0.16, 0.16].forEach(function (px) {
            const plate = new THREE.Mesh(
              new THREE.BoxGeometry(0.3 * dim.width, 0.42, 0.12), metalMat);
            plate.position.set(px * dim.width, 0.08, 0.46 * dim.depth);
            plate.rotation.y = -px * 0.7;
            torsoGroup.add(plate);
            addOutlineShell(plate, 1.05);
          });
        }

        const belt = new THREE.Mesh(
          new THREE.CylinderGeometry(0.5 * dim.width, 0.52 * dim.width, 0.14, 8),
          trimMat
        );
        belt.scale.set(1.1, 1, dim.depth * 1.02);
        belt.position.y = -0.25;
        belt.castShadow = true;
        torsoGroup.add(belt);
        addOutlineShell(belt, 1.05);

        const buckle = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, 0.16, 0.12),
          metalMat
        );
        buckle.position.set(0, -0.25, 0.48 * dim.depth);
        torsoGroup.add(buckle);

        const collar = new THREE.Mesh(
          new THREE.BoxGeometry(0.74 * dim.width, 0.14, 0.68 * dim.depth),
          trimMat
        );
        collar.position.set(0, 0.35, 0.02);
        collar.castShadow = true;
        torsoGroup.add(collar);
        addOutlineShell(collar, 1.06);

        if (sil.skirt) {
          const skirt = new THREE.Mesh(
            new THREE.CylinderGeometry(0.46 * dim.width, 0.68 * dim.width, 0.42, 8, 1, true),
            outfitSecMat
          );
          skirt.material.side = THREE.DoubleSide;
          skirt.position.set(0, -0.44, 0);
          skirt.castShadow = true;
          torsoGroup.add(skirt);

          const skirtHem = new THREE.Mesh(
            new THREE.CylinderGeometry(0.69 * dim.width, 0.71 * dim.width, 0.08, 14, 1, true),
            trimMat
          );
          skirtHem.material.side = THREE.DoubleSide;
          skirtHem.position.set(0, -0.65, 0);
          torsoGroup.add(skirtHem);
        }

        // Back cape / scarf / quiver (no rear cone)
        if (sil.backPiece === 'cape') {
          const cMat = sil.capeMat === 'dark' ? outfitSecMat : trimMat;
          [-1, 1].forEach(function (side) {
            const cape = new THREE.Mesh(
              new THREE.BoxGeometry(0.52 * dim.width, 1.15, 0.09),
              cMat
            );
            cape.position.set(side * 0.26 * dim.width, -0.2, -0.46 * dim.depth);
            cape.rotation.x = 0.2;
            cape.rotation.z = side * 0.14;
            cape.castShadow = true;
            torsoGroup.add(cape);
            addOutlineShell(cape, 1.05);
          });
        } else if (sil.backPiece === 'scarf') {
          const scarf = new THREE.Mesh(
            new THREE.BoxGeometry(0.24, 0.56, 0.07),
            trimMat
          );
          scarf.position.set(-0.18, 0.04, -0.42 * dim.depth);
          scarf.rotation.x = 0.26;
          scarf.rotation.z = 0.14;
          scarf.castShadow = true;
          torsoGroup.add(scarf);
        }

        if (sil.coat) {
          [-1, 1].forEach(function (side) {
            const coatTail = new THREE.Mesh(
              new THREE.BoxGeometry(0.4 * dim.width, 0.85, 0.08), outfitMat);
            coatTail.position.set(side * 0.24 * dim.width, -0.62, -0.4 * dim.depth);
            coatTail.rotation.x = 0.24;
            coatTail.rotation.z = side * 0.1;
            coatTail.castShadow = true;
            torsoGroup.add(coatTail);
            addOutlineShell(coatTail, 1.05);
          });
        }

        if (sil.quiver) {
          const quiver = new THREE.Mesh(
            new THREE.BoxGeometry(0.2, 0.64, 0.18),
            outfitSecMat
          );
          quiver.position.set(-0.24 * dim.width, 0.04, -0.42 * dim.depth);
          quiver.rotation.x = -0.28;
          quiver.rotation.z = -0.22;
          quiver.castShadow = true;
          torsoGroup.add(quiver);
          addOutlineShell(quiver, 1.06);

          [-0.05, 0.05].forEach(function (ax) {
            const fletch = new THREE.Mesh(
              new THREE.ConeGeometry(0.05, 0.14, 4),
              weaponMat
            );
            fletch.position.set(-0.24 * dim.width + ax * 0.5, 0.38, -0.52 * dim.depth);
            fletch.rotation.x = -0.28;
            fletch.rotation.z = -0.22;
            torsoGroup.add(fletch);
          });
        }

        // Head with layered anime eyes, double catchlights & reactive brows
        headPivot = new THREE.Group();
        headPivot.position.set(0, 1.63, 0.03);
        headPivot.scale.setScalar(dim.headScale);
        bodyPivot.add(headPivot);

        const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.51, 20, 16), skinMat);
        headMesh.scale.set(1.02, 1.0, 0.98);
        headMesh.castShadow = true;
        headMesh.receiveShadow = true;
        headPivot.add(headMesh);
        addOutlineShell(headMesh, 1.045);

        [-0.18, 0.18].forEach(function (xPos, eyeIdx) {
          const dir = eyeIdx === 0 ? 1 : -1;
          const eyeGroup = new THREE.Group();
          eyeGroup.position.set(xPos, -0.015, 0.46);
          eyeGroup.rotation.y = dir * 0.22;
          headPivot.add(eyeGroup);

          const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.108, 12, 10), glintMat);
          sclera.scale.set(0.95, 1.22, 0.45);
          eyeGroup.add(sclera);

          const iris = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), eyeMat);
          iris.scale.set(0.94, 1.16, 0.42);
          iris.position.set(0, -0.006, 0.02);
          eyeGroup.add(iris);

          const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.043, 10, 8), pupilMat);
          pupil.scale.set(0.92, 1.1, 0.4);
          pupil.position.set(0, -0.008, 0.038);
          eyeGroup.add(pupil);

          const glints = [
            { r: 0.032, x: dir * 0.026, y: 0.035 },
            { r: 0.016, x: -dir * 0.024, y: -0.031 }
          ];
          glints.forEach(function (g) {
            const glint = new THREE.Mesh(new THREE.SphereGeometry(g.r, 10, 10), glintMat);
            glint.position.set(g.x, g.y, 0.052);
            eyeGroup.add(glint);
          });

          const browPivot = new THREE.Group();
          browPivot.position.set(0, 0.148, 0.026);
          const browMesh = new THREE.Mesh(new THREE.BoxGeometry(0.138, 0.032, 0.05), hairMat);
          browMesh.rotation.z = -dir * 0.14;
          browPivot.add(browMesh);
          eyeGroup.add(browPivot);

          if (eyeIdx === 0) leftBrowPivot = browPivot;
          else rightBrowPivot = browPivot;

          const blush = new THREE.Mesh(new THREE.CircleGeometry(0.062, 14), blushMat);
          blush.position.set(xPos + dir * 0.028, -0.115, 0.485);
          blush.lookAt(xPos + dir * 0.18, -0.115, 1.15);
          headPivot.add(blush);
        });

        // Cabelo com silhueta própria por estilo: espetado alto, curto
        // rente, longo com mechas na frente, twin com rabos para fora.
        const capMat = sil.hood ? outfitSecMat : hairMat;
        const hairStyle = card.hairStyle || 'short';
        const capTheta = hairStyle === 'short' ? Math.PI * 0.5
          : hairStyle === 'spiky' ? Math.PI * 0.56 : Math.PI * 0.66;
        const hairCap = new THREE.Mesh(
          new THREE.SphereGeometry(0.535, 18, 14, 0, Math.PI * 2, 0, capTheta),
          capMat
        );
        hairCap.position.set(0, 0.05, -0.03);
        hairCap.rotation.x = -0.18;
        hairCap.castShadow = true;
        headPivot.add(hairCap);
        addOutlineShell(hairCap, 1.045);

        if (hairStyle === 'spiky') {
          // espetos altos e tortos, alternando a cor de destaque
          [[-0.34, 0.42, -0.5], [-0.17, 0.58, -0.24], [0, 0.68, 0],
           [0.18, 0.56, 0.26], [0.35, 0.4, 0.52], [-0.08, 0.5, -0.12],
           [0.1, 0.46, 0.14]].forEach(function (sp, i) {
            const spike = new THREE.Mesh(
              new THREE.ConeGeometry(0.13, sp[1], 6),
              i % 2 ? hairHiMat : hairMat);
            spike.position.set(sp[0], 0.42 + sp[1] * 0.32, -0.04 - Math.abs(sp[0]) * 0.2);
            spike.rotation.z = -sp[2];
            spike.rotation.x = -0.16;
            spike.castShadow = true;
            headPivot.add(spike);
            addOutlineShell(spike, 1.05);
          });
        }
        // franja: longa e pontuda no longo/twin, curta no curto/espetado
        const bangLen = hairStyle === 'long' || hairStyle === 'twin' ? 0.34
          : hairStyle === 'spiky' ? 0.26 : 0.16;
        [-0.62, -0.32, 0, 0.32, 0.62].forEach(function (ang, i) {
          const bang = new THREE.Mesh(
            new THREE.ConeGeometry(0.11, bangLen, 8),
            i === 2 ? hairHiMat : hairMat);
          const rad = 0.504;
          bang.position.set(Math.sin(ang) * rad,
            0.2 - (i % 2) * 0.02 - bangLen * 0.18, Math.cos(ang) * rad * 0.96);
          bang.rotation.x = Math.PI - 0.35;
          bang.rotation.z = -ang * 0.55;
          bang.castShadow = true;
          headPivot.add(bang);
        });

        [-1, 1].forEach(function (side) {
          // mecha lateral: no longo desce até o peito na frente do ombro
          const lockLen = hairStyle === 'long' ? 0.85
            : hairStyle === 'twin' ? 0.4 : 0.26;
          const sidelock = new THREE.Mesh(
            new THREE.ConeGeometry(hairStyle === 'long' ? 0.13 : 0.092, lockLen, 8),
            hairMat
          );
          sidelock.position.set(side * 0.49, -0.08 - lockLen * 0.22, 0.16);
          sidelock.rotation.x = Math.PI - 0.1;
          sidelock.rotation.z = side * 0.16;
          sidelock.castShadow = true;
          headPivot.add(sidelock);
          addOutlineShell(sidelock, 1.055);
        });

        const backHairGroup = new THREE.Group();
        backHairGroup.position.set(0, 0.04, -0.41);
        headPivot.add(backHairGroup);

        leftHairTail = null;
        rightHairTail = null;

        if (card.hairStyle === 'twin') {
          [-1, 1].forEach(function (side) {
            const tie = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), trimMat);
            tie.position.set(side * 0.52, 0.16, 0.06);
            backHairGroup.add(tie);
            const tail = new THREE.Mesh(
              new THREE.ConeGeometry(0.19, sil.hairLen * 1.25, 8),
              hairHiMat
            );
            tail.position.set(side * 0.62, -0.2 - sil.hairLen * 0.14, 0.03);
            tail.rotation.x = Math.PI - 0.12;
            tail.rotation.z = side * 0.5;
            tail.castShadow = true;
            backHairGroup.add(tail);
            addOutlineShell(tail, 1.055);
            if (side < 0) leftHairTail = tail;
            else rightHairTail = tail;
          });
        } else if (card.hairStyle === 'long') {
          const panel = new THREE.Mesh(
            new THREE.BoxGeometry(0.8, sil.hairLen * 1.05, 0.13),
            hairMat
          );
          panel.position.set(0, -sil.hairLen * 0.36, -0.04);
          panel.rotation.x = 0.14;
          panel.castShadow = true;
          backHairGroup.add(panel);
          addOutlineShell(panel, 1.05);

          leftHairTail = new THREE.Mesh(
            new THREE.ConeGeometry(0.11, sil.hairLen * 0.75, 8),
            hairHiMat
          );
          leftHairTail.position.set(-0.23, -sil.hairLen * 0.4, -0.05);
          leftHairTail.rotation.x = Math.PI - 0.12;
          leftHairTail.rotation.z = 0.14;
          backHairGroup.add(leftHairTail);

          rightHairTail = new THREE.Mesh(
            new THREE.ConeGeometry(0.11, sil.hairLen * 0.75, 8),
            hairHiMat
          );
          rightHairTail.position.set(0.23, -sil.hairLen * 0.4, -0.05);
          rightHairTail.rotation.x = Math.PI - 0.12;
          rightHairTail.rotation.z = -0.14;
          backHairGroup.add(rightHairTail);
        }

        if (sil.hat === 'witch' || sil.hat === 'mage') {
          const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.82, 0.05, 20), outfitSecMat);
          brim.position.set(0, 0.46, 0.02);
          brim.rotation.x = -0.08;
          brim.castShadow = true;
          headPivot.add(brim);
          addOutlineShell(brim, 1.05);

          const hatCrown = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.72, 12), outfitMat);
          hatCrown.position.set(0, 0.8, -0.03);
          hatCrown.rotation.x = -0.22;
          hatCrown.castShadow = true;
          headPivot.add(hatCrown);
          addOutlineShell(hatCrown, 1.05);
        }

        // Acessório grande e com desenho próprio de cada personagem
        const acc = card.accessory;
        if (acc === 'crown') {
          const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.16, 10), metalMat);
          crown.position.set(0, 0.56, 0.02);
          crown.castShadow = true;
          headPivot.add(crown);
          addOutlineShell(crown, 1.06);
          for (let ci = 0; ci < 5; ci++) {
            const ca = (ci / 5) * Math.PI * 2;
            const point = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 6), metalMat);
            point.position.set(Math.sin(ca) * 0.3, 0.74, Math.cos(ca) * 0.3 + 0.02);
            headPivot.add(point);
          }
          const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), weaponMat);
          jewel.position.set(0, 0.56, 0.36);
          headPivot.add(jewel);
        } else if (acc === 'circlet') {
          const circlet = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.045, 8, 24), metalMat);
          circlet.rotation.x = Math.PI / 2 - 0.22;
          circlet.position.set(0, 0.3, 0.02);
          headPivot.add(circlet);
          const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), weaponMat);
          gem.position.set(0, 0.24, 0.52);
          headPivot.add(gem);
        } else if (acc === 'cap') {
          const dome = new THREE.Mesh(
            new THREE.SphereGeometry(0.56, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.42),
            trimMat);
          dome.position.set(0, 0.1, -0.02);
          dome.rotation.x = -0.1;
          headPivot.add(dome);
          addOutlineShell(dome, 1.04);
          const visor = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.05, 0.34), outfitSecMat);
          visor.position.set(0, 0.3, 0.52);
          visor.rotation.x = 0.18;
          headPivot.add(visor);
          addOutlineShell(visor, 1.06);
        } else if (acc === 'goggles') {
          const strap = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.05, 8, 24), outfitSecMat);
          strap.rotation.x = Math.PI / 2 - 0.18;
          strap.position.set(0, 0.32, 0);
          headPivot.add(strap);
          [-0.19, 0.19].forEach(function (gx) {
            const goggle = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.045, 8, 18), trimMat);
            goggle.position.set(gx, 0.34, 0.46);
            headPivot.add(goggle);
            addOutlineShell(goggle, 1.06);
            const lens = new THREE.Mesh(new THREE.CircleGeometry(0.115, 16), weaponMat);
            lens.position.set(gx, 0.34, 0.47);
            headPivot.add(lens);
          });
        } else if (acc === 'glasses') {
          [-0.19, 0.19].forEach(function (gx) {
            const lens = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.028, 8, 18), metalMat);
            lens.position.set(gx, -0.01, 0.52);
            headPivot.add(lens);
          });
          const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.035, 0.04), metalMat);
          bridge.position.set(0, 0.02, 0.52);
          headPivot.add(bridge);
        } else if (acc === 'mask') {
          const mask = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.3, 0.3), outfitSecMat);
          mask.position.set(0, -0.2, 0.38);
          headPivot.add(mask);
          addOutlineShell(mask, 1.06);
          const maskStripe = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.07, 0.32), trimMat);
          maskStripe.position.set(0, -0.1, 0.38);
          headPivot.add(maskStripe);
        } else if (acc === 'horns') {
          [-1, 1].forEach(function (side) {
            const horn = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.52, 7), metalMat);
            horn.position.set(side * 0.4, 0.58, 0.02);
            horn.rotation.z = -side * 0.55;
            horn.castShadow = true;
            headPivot.add(horn);
            addOutlineShell(horn, 1.06);
          });
        } else if (acc === 'halo') {
          const halo = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.045, 8, 26), weaponMat);
          halo.rotation.x = Math.PI / 2;
          halo.position.set(0, 0.82, -0.04);
          headPivot.add(halo);
        } else if (acc === 'headphones') {
          const bandHp = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.05, 8, 24, Math.PI), trimMat);
          bandHp.position.set(0, 0.06, 0.02);
          headPivot.add(bandHp);
          [-1, 1].forEach(function (side) {
            const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.13, 14), trimMat);
            cup.rotation.z = Math.PI / 2;
            cup.position.set(side * 0.56, 0.02, 0.02);
            cup.castShadow = true;
            headPivot.add(cup);
            addOutlineShell(cup, 1.06);
            const cupCore = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.15, 12), weaponMat);
            cupCore.rotation.z = Math.PI / 2;
            cupCore.position.set(side * 0.56, 0.02, 0.02);
            headPivot.add(cupCore);
          });
        } else if (acc === 'scarf') {
          const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.13, 10, 20), trimMat);
          wrap.rotation.x = Math.PI / 2 - 0.15;
          wrap.position.set(0, -0.52, 0.06);
          headPivot.add(wrap);
          addOutlineShell(wrap, 1.05);
          const tailScarf = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.62, 0.08), trimMat);
          tailScarf.position.set(0.3, -0.85, 0.34);
          tailScarf.rotation.z = -0.18;
          tailScarf.rotation.x = 0.12;
          headPivot.add(tailScarf);
          addOutlineShell(tailScarf, 1.05);
        } else if (acc === 'collar') {
          // gola alta atrás da cabeça (vampira/defensor), aberta na frente
          [-1, 1].forEach(function (side) {
            const flap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.72, 0.08), outfitSecMat);
            flap.position.set(side * 0.34, -0.18, -0.34);
            flap.rotation.z = side * 0.42;
            flap.rotation.y = -side * 0.5;
            flap.castShadow = true;
            headPivot.add(flap);
            addOutlineShell(flap, 1.05);
          });
          const collarTrim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.06, 8, 20), trimMat);
          collarTrim.rotation.x = Math.PI / 2 - 0.12;
          collarTrim.position.set(0, -0.5, 0.04);
          headPivot.add(collarTrim);
        } else {
          // faixa na testa com as pontas voando atrás
          const band = new THREE.Mesh(new THREE.CylinderGeometry(0.545, 0.545, 0.14, 20, 1, true), trimMat);
          band.material = trimMat;
          band.position.set(0, 0.24, -0.01);
          band.rotation.x = -0.14;
          headPivot.add(band);
          [-1, 1].forEach(function (side) {
            const tailBand = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.55, 0.05), trimMat);
            tailBand.position.set(side * 0.42, -0.05, -0.42);
            tailBand.rotation.x = 0.3;
            tailBand.rotation.z = side * 0.3;
            headPivot.add(tailBand);
          });
          const plate = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.11, 0.05), metalMat);
          plate.position.set(0, 0.26, 0.53);
          headPivot.add(plate);
        }

        // Assinatura de alguns: laços vermelhos da Ayumi, rabo de demônio
        // do Ryuu, presinhas da Kira
        if (card.id === 1) {
          [-1, 1].forEach(function (side) {
            [-0.5, 0.5].forEach(function (tilt) {
              const bow = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 6), trimMat);
              bow.position.set(side * 0.52 + tilt * 0.16, 0.34, 0.18);
              bow.rotation.z = side * 1.25 + tilt;
              headPivot.add(bow);
            });
            const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.55, 0.05), trimMat);
            ribbon.position.set(side * 0.58, -0.05, 0.1);
            ribbon.rotation.z = side * 0.25;
            headPivot.add(ribbon);
          });
        } else if (card.id === 14) {
          const tailD = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.85, 7), outfitSecMat);
          tailD.position.set(0.3, -0.75, -0.5);
          tailD.rotation.x = -1.9;
          tailD.rotation.z = -0.4;
          torsoGroup.add(tailD);
          const tailTip = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.28, 4), trimMat);
          tailTip.position.set(0.52, -1.05, -0.72);
          tailTip.rotation.x = -2.4;
          torsoGroup.add(tailTip);
        } else if (card.id === 22) {
          [-0.09, 0.09].forEach(function (fx) {
            const fang = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.14, 6), glintMat);
            fang.position.set(fx, -0.3, 0.48);
            fang.rotation.x = Math.PI;
            headPivot.add(fang);
          });
        }

        // Angular arms & Fortnite hands with clear skin tone
        function createArm(side) {
          const armGroup = new THREE.Group();
          armGroup.position.set(side * dim.armOffset, 1.24, 0);

          const padMat = sil.pauldron === 'armor'
            ? outfitSecMat
            : (sil.pauldron === 'trim' ? trimMat : skinMat);
          const padScale = sil.build === 'heavy' || sil.build === 'broad' ? 1.28 : 1.08;
          const pad = new THREE.Mesh(
            new THREE.BoxGeometry(0.42 * padScale, 0.38 * padScale, 0.4 * padScale),
            padMat
          );
          pad.castShadow = true;
          armGroup.add(pad);
          addOutlineShell(pad, 1.06);

          const padTrim = new THREE.Mesh(
            new THREE.BoxGeometry(0.45 * padScale, 0.08, 0.43 * padScale),
            metalMat
          );
          padTrim.position.y = -0.1 * padScale;
          armGroup.add(padTrim);

          const sleeveMat = sil.coat ? outfitMat : skinMat;
          const sleeve = new THREE.Mesh(
            new THREE.CylinderGeometry(0.155 * dim.width, 0.18 * dim.width, 0.42, 8),
            sleeveMat
          );
          sleeve.position.y = -0.24;
          sleeve.castShadow = true;
          armGroup.add(sleeve);
          addOutlineShell(sleeve, 1.055);

          const wristSkin = new THREE.Mesh(
            new THREE.BoxGeometry(0.22 * dim.width, 0.08, 0.22 * dim.depth),
            skinMat
          );
          wristSkin.position.y = -0.41;
          armGroup.add(wristSkin);

          armGroup.add(buildFortniteHand(side, skinMat, trimMat, metalMat, weaponMat, side > 0));
          return armGroup;
        }

        leftArmPivot = createArm(-1);
        rightArmPivot = createArm(1);
        bodyPivot.add(leftArmPivot);
        bodyPivot.add(rightArmPivot);

        if (sil.shield) {
          const shield = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.92, 0.72), outfitSecMat);
          shield.position.set(-0.22, -0.22, 0.14);
          shield.castShadow = true;
          leftArmPivot.add(shield);
          addOutlineShell(shield, 1.06);

          const shieldCore = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.44, 0.38), metalMat);
          shieldCore.position.set(-0.22, -0.22, 0.14);
          leftArmPivot.add(shieldCore);
        }

        attachWeaponAndSlashArc(card, trimMat, metalMat, outfitMat, weaponMat);

        // Angular legs & boots with ankle skin band
        function createLeg(side) {
          const legGroup = new THREE.Group();
          legGroup.position.set(side * dim.legSpread, 0.56, 0);

          const thigh = new THREE.Mesh(
            new THREE.CylinderGeometry(0.155 * dim.width, 0.165 * dim.width, 0.24, 8),
            outfitMat
          );
          thigh.position.y = -0.11;
          thigh.castShadow = true;
          legGroup.add(thigh);
          addOutlineShell(thigh, 1.055);

          const ankleSkin = new THREE.Mesh(
            new THREE.BoxGeometry(0.24 * dim.width, 0.08, 0.26),
            skinMat
          );
          ankleSkin.position.set(0, -0.21, 0.02);
          legGroup.add(ankleSkin);

          const boot = new THREE.Mesh(
            new THREE.BoxGeometry(0.38 * dim.width, 0.34, 0.54),
            outfitSecMat
          );
          boot.position.set(0, -0.34, 0.06);
          boot.castShadow = true;
          boot.receiveShadow = true;
          legGroup.add(boot);
          addOutlineShell(boot, 1.06);

          const sole = new THREE.Mesh(
            new THREE.BoxGeometry(0.38 * dim.width, 0.06, 0.55),
            outfitMat
          );
          sole.position.set(0, -0.49, 0.07);
          legGroup.add(sole);

          return legGroup;
        }

        leftLegPivot = createLeg(-1);
        rightLegPivot = createLeg(1);
        bodyPivot.add(leftLegPivot);
        bodyPivot.add(rightLegPivot);

        characterGroup = root;
        scene.add(root);
        
      }
      function animateRig(phase, elapsed) {
        if (!bodyPivot || swappingCharacter) return;

        bodyPivot.position.set(0, 0, 0);
        bodyPivot.scale.set(1, 1, 1);
        bodyPivot.rotation.set(0, 0, 0);
        headPivot.rotation.set(0, 0, 0);
        leftArmPivot.rotation.set(0, 0, 0);
        rightArmPivot.rotation.set(0, 0, 0);
        leftLegPivot.rotation.set(0, 0, 0);
        rightLegPivot.rotation.set(0, 0, 0);

        if (leftBrowPivot) leftBrowPivot.rotation.z = 0;
        if (rightBrowPivot) rightBrowPivot.rotation.z = 0;
        if (leftHairTail) leftHairTail.rotation.z = 0.14 + Math.sin(elapsed * 2.6) * 0.04;
        if (rightHairTail) rightHairTail.rotation.z = -0.14 - Math.sin(elapsed * 2.6) * 0.04;

        if (slashArc) {
          slashArc.material.opacity = 0;
          slashArc.scale.set(1, 1, 1);
        }

        let shadowScale = 1.0;

        if (phase.key === 'idle') {
          const breath = Math.sin(elapsed * 2.6);
          const sway = Math.sin(elapsed * 2.6 + 0.9);

          bodyPivot.scale.set(1 + breath * 0.015, 1 - breath * 0.012, 1 + breath * 0.015);
          bodyPivot.rotation.z = sway * 0.02;
          headPivot.rotation.z = sway * 0.038;
          headPivot.rotation.x = Math.sin(elapsed * 2.6 - 0.35) * 0.03;

          leftArmPivot.rotation.z = 0.08 + breath * 0.025;
          rightArmPivot.rotation.z = -0.08 - breath * 0.025;
          rightArmPivot.rotation.x = -0.16 + breath * 0.035;

          shadowScale = 1.0 - breath * 0.015;
        } else if (phase.key === 'walk') {
          const t = phase.progress;
          const stride = t * Math.PI * 4;
          const sinS = Math.sin(stride);
          const env = 1; /* ciclo em loop: quem move a tropa é a lógica da batalha */

          bodyPivot.position.z = 0;
          bodyPivot.rotation.x = 0.055 * env;
          bodyPivot.rotation.z = sinS * 0.03;
          bodyPivot.scale.set(
            1 - Math.abs(sinS) * 0.016,
            1 + Math.abs(sinS) * 0.018,
            1
          );

          leftLegPivot.rotation.x = sinS * 0.44 * env;
          rightLegPivot.rotation.x = -sinS * 0.44 * env;

          leftArmPivot.rotation.x = -sinS * 0.35 * env;
          rightArmPivot.rotation.x = -0.18 + sinS * 0.3 * env;

          headPivot.rotation.y = -sinS * 0.04 * env;
          if (leftBrowPivot) leftBrowPivot.rotation.z = -0.08 * env;
          if (rightBrowPivot) rightBrowPivot.rotation.z = 0.08 * env;

          shadowScale = 1.0 - Math.abs(sinS) * 0.022;
        } else if (phase.key === 'attack') {
          /* ataque SO do braco (pedido do Gabriel): corpo, cabeca e
             pernas parados na direcao em que ja estavam, sem virar nem
             avancar; so o braco da arma levanta, bate e volta, com o
             arco do corte. O outro braco fica quieto. */
          const t = phase.progress;
          leftArmPivot.rotation.z = 0.08;

          if (t < 0.32) {
            const p = t / 0.32;
            const ease = p * p * (3 - 2 * p);
            rightArmPivot.rotation.x = -0.16 - 1.25 * ease;
            rightArmPivot.rotation.z = -0.34 * ease;
          } else if (t < 0.62) {
            const p = (t - 0.32) / 0.3;
            const strike = 1 - Math.pow(1 - p, 2.2);
            rightArmPivot.rotation.x = -1.41 + 1.94 * strike;
            rightArmPivot.rotation.z = -0.34 + 0.44 * strike;

            if (slashArc) {
              const peak = Math.sin(p * Math.PI);
              slashArc.material.opacity = peak * 0.82;
              const sc = 0.8 + strike * 0.4;
              slashArc.scale.set(sc, sc, 1);
              slashArc.position.z = 0.74 + strike * 0.24;
            }
          } else {
            const p = (t - 0.62) / 0.38;
            const rec = 1 - Math.pow(1 - p, 2);
            rightArmPivot.rotation.x = 0.53 * (1 - rec) - 0.16 * rec;
            rightArmPivot.rotation.z = 0.1 * (1 - rec) - 0.08 * rec;
          }
        }

        if (groundShadow) {
          groundShadow.position.z = bodyPivot.position.z;
          groundShadow.scale.set(shadowScale, shadowScale, 1);
        }
      }

  /* ---- escolhe os dados do personagem: cartas que existem no seu roster usam o desenho dele; as outras
     (ex.: Sora, Tetsu, Mika…) recebem um desenho do mesmo estilo, montado pela classe + cores da arte da carta ---- */
  const BYNAME={}; CHARACTER_ROSTER.forEach(c=>BYNAME[c.name.toLowerCase()]=c);
  const lift=(c,lmin)=>{ const [h,s,l]=toHSL(c>>16&255,c>>8&255,c&255); return fromHSL(h,Math.min(1,s*1.1),Math.max(l,lmin)); };
  const dark=(c,k)=>{ const [h,s,l]=toHSL(c>>16&255,c>>8&255,c&255); return fromHSL(h,s,l*k); };
  const KIND={guerreiro:{weapon:'sword',build:'athletic',acc:'collar',pauld:'armor'},assassino:{weapon:'dagger',build:'lean',acc:'mask',pauld:'trim'},
    mago:{weapon:'wand',build:'slim',acc:'circlet',pauld:'none'},arqueiro:{weapon:'bow',build:'lean',acc:'headband',pauld:'none',quiver:true},
    tanque:{weapon:'mace',build:'heavy',acc:'collar',pauld:'armor',shield:true},suporte:{weapon:'staff',build:'slim',acc:'halo',pauld:'none'}};
  const STYLES=['long','spiky','short','twin'];
  function entryFor(id,def){
    const known=BYNAME[ALIAS[id]||id]; let e;
    if(known){ e=Object.assign({},known); }
    else{ const k=KIND[def.cls]||KIND.guerreiro, h=hash(id), pal=artPalette(id)||{}, st=CLS_STYLE[def.cls]||CLS_STYLE.guerreiro;
      const base=pal.tunic!=null?pal.tunic:st.tunic, acc=pal.accent!=null?pal.accent:st.gem, hair=pal.hair!=null?pal.hair:HAIR[h%HAIR.length];
      let w=k.weapon; if(def.sp==='execucao') w='greatsword'; else if(def.sp==='drone'||def.sp==='gelo'||def.sp==='magma'||def.sp==='cadeia') w=def.cls==='arqueiro'?'bow':'orb';
      e={id:0,name:def.name||id,accent:base,skin:pal.skin!=null?pal.skin:0xe5a888,outfit:dark(base,0.5),outfitSec:dark(base,0.8),trim:acc,metal:0x94a3b8,hair:hair,hairHi:lift(hair,0.5),eye:pal.iris!=null?pal.iris:acc,
         hairStyle:STYLES[(h>>>2)%4],accessory:k.acc,weapon:w,
         sil:{build:k.build,hairLen:0.3+((h>>>5)%60)/100,backPiece:(def.cls==='mago'||def.cls==='suporte')?'cape':'none',capeMat:'trim',quiver:!!k.quiver,shield:!!k.shield,skirt:(def.cls==='mago'||def.cls==='suporte')&&!!(h&1),coat:false,hood:false,hat:'none',pauldron:k.pauld}}; }
    // cores um pouco mais vivas/claras que o roster original (roupas escuras demais ficavam apagadas na arena)
    e.outfit=lift(e.outfit,0.32); e.outfitSec=lift(e.outfitSec||e.outfit,0.36); e.trim=lift(e.trim,0.44);
    if(e.hair!=null) e.hair=lift(e.hair,0.23); if(e.skin!=null) e.skin=lift(e.skin,0.55);
    return e;
  }

  /* ---- variante de time, SÓ para o personagem principal da torre:
     detalhes (faixa, acentos, metal, brilho da arma) na cor do time
     (azul nas suas torres, vermelho nas do inimigo); cabelo, pele e
     olhos ficam os do personagem. Tropa de carta nunca recebe variante:
     ela entra com as cores próprias do roster, dos dois lados. ---- */
  const TEAM_COLORS={red:{accent:0xb84a58},blue:{accent:0x4a7fb5}}; /* so um detalhe discreto do time; trim/roupa/cabelo ficam os do personagem */
  function teamTint(e,variant){ const t=TEAM_COLORS[variant]; if(!t) return e; return Object.assign({},e,t); }

  /* ---- poses: usam o SEU animateRig (acima). idle/walk em loop (u=0..1); windup = 0..0.32 do seu ataque; attack = 0.32..1.0 ---- */
  function pose(anim,u,n,i){
    if(anim==='idle') animateRig({key:'idle',progress:u},u*6.2832/2.6);
    else if(anim==='walk') animateRig({key:'walk',progress:u},u*2.1);
    else if(anim==='windup') animateRig({key:'attack',progress:u*0.32},0);
    else if(anim==='attack') animateRig({key:'attack',progress:0.32+u*0.68},0);
    else { animateRig({key:'idle',progress:0},0); const e=u*u*(3-2*u);       // morrer: cai para trás
      bodyPivot.rotation.x=-1.25*e; bodyPivot.position.y=-0.18*e; bodyPivot.position.z=-0.25*e; bodyPivot.scale.set(1+0.08*e,1-0.1*e,1);
      leftArmPivot.rotation.z=0.6*e; rightArmPivot.rotation.z=-0.6*e; headPivot.rotation.x=-0.3*e; }
  }

  function setup(THREE){
    if(R) return R;
    const cv=document.createElement('canvas'); cv.width=cv.height=F;
    const r=new THREE.WebGLRenderer({canvas:cv,antialias:!window.LOWEND,alpha:true,preserveDrawingBuffer:false}); /* igual a etapa4 que funcionava no aparelho do Gabriel; drawImage logo apos o render, no mesmo frame */
    cv.addEventListener('webglcontextlost',function(ev){ ev.preventDefault(); threeFailed=true; threeState=-1; for(const k in Sheets) if(Sheets[k].cfg) Sheets[k].cfg.failed=true; }); /* GPU perdeu o contexto: retrato entra no lugar, nunca invisivel */
    r.setSize(F,F,false); r.setPixelRatio(1); r.setClearColor(0x000000,0); r.toneMapping=THREE.NoToneMapping;
    scene=new THREE.Scene(); toonGradientTex=buildToonGradient(); outlineMat=new THREE.MeshBasicMaterial({color:DARK_OUTLINE_HEX,side:THREE.BackSide});
    const cam=new THREE.PerspectiveCamera(32,1,0.1,60); cam.position.set(0,3.0,7.4); cam.lookAt(0,1.4,0); cam.updateMatrixWorld(true);
    const hemi=new THREE.HemisphereLight(0xffffff,0x8a97b8,1.35); hemi.position.set(0,8,0); scene.add(hemi);
    const key=new THREE.DirectionalLight(0xffffff,1.7); key.position.set(3.8,6.2,4.2); scene.add(key);
    const rim=new THREE.DirectionalLight(0xbfe3ff,0.9); rim.position.set(-3.6,3.8,-3.4); scene.add(rim);
    const foot=new THREE.Vector3(0,0,0).project(cam);             // onde os pés caem no quadro (âncora do sprite)
    R={THREE,cv,r,scene,cam,rim,anchorY:(1-foot.y)/2};
    return R;
  }

  /* bake incremental: poucos quadros por requestAnimationFrame para não
     travar a batalha. Se uma tropa entra em campo (urgente) enquanto um
     prebake está assando, o prebake pausa depois que o boneco dele já
     apareceu (frente/costas prontos) e retoma depois reconstruindo o
     modelo na mesma folha — quem já está em campo nunca espera a folha
     inteira (94 quadros) de outro personagem, invisível. */
  function job(key, st){
    if(!st) st=stateCache[key];
    const id=key.split('@')[0], variant=key.split('@')[1]||'', def=defFor(id), {r,cam}=R, entry=teamTint(entryFor(id,def),variant);
    const towerDir=variant==='blue'?'up':variant==='red'?'down':null;
    buildCharacter(entry); const P=characterGroup; if(R.rim&&R.rim.color) R.rim.color.setHex(0xbfe3ff); /* rim neutro: nao tinge o boneco de azul/vermelho */
    if(!st){
      /* variante de torre só aparece parada/atacando numa direção (suas
         de costas, inimigo de frente): assa só idle+attack dessa direção
         (12 quadros em vez de 94) e a folha fica menor na memória */
      const rows=towerDir==='down'?3:towerDir==='up'?NR+3:DIRS.length*NR,
        sheet=document.createElement('canvas'); sheet.width=F*COLS; sheet.height=F*rows;
      const tasks=[], total={}, done={}, ready={}; DIRS.forEach((d,di)=>ANIMS.forEach(([a,n],ai)=>{ if(a==='die'&&d!=='down') return; if(towerDir&&(d!==towerDir||(a!=='idle'&&a!=='attack'))) return; for(let i=0;i<n;i++){ tasks.push([d,di*NR+ai,a,n,i]); total[d+'/'+a]=(total[d+'/'+a]||0)+1; } }));
      /* frente/costas primeiro, depois diagonais, lado por último; dentro
         de cada grupo idle/walk antes de attack. Cada animação fica pronta
         sozinha (ready[dir/anim]) para o boneco aparecer sem esperar tudo. */
      const pr={down:0,up:1,downDiag:2,upDiag:3,downSide:4,upSide:5,side:6}, pa={idle:0,walk:1,attack:2,die:3};
      /* direcao original (etapa4): o WALK de todas as direcoes assa
         cedo, diagonal/lado primeiro -- e ele que vira o corpo no
         passo. So o idle frente/costas passa na frente para o boneco
         aparecer; depois walk diagonal/lado/frente/costas, attack e
         die. Sem o walk diagonal o corpo andava torto, so de frente. */
      const walkPr={upDiag:0,downDiag:1,upSide:2,downSide:3,side:4,up:5,down:6};
      const grp=(d,a)=>a==='idle'&&(d==='down'||d==='up')?0:a==='walk'?1:2;
      tasks.sort((x,y)=>(grp(x[0],x[2])-grp(y[0],y[2]))||
        (x[2]==='walk'&&y[2]==='walk'?walkPr[x[0]]-walkPr[y[0]]
         :(pa[x[2]]-pa[y[2]])||(pr[x[0]]-pr[y[0]])));
      const dur=Math.max(0.3,Math.min(0.7,(def.as||1)*0.6)), rowOf=ai=>({down:ai,up:NR+ai,side:2*NR+ai,downDiag:3*NR+ai,upDiag:4*NR+ai,downSide:5*NR+ai,upSide:6*NR+ai});
      const an={}; ANIMS.forEach(([a,n],ai)=>{ an[a]={frames:n,fps:a==='idle'?5:a==='walk'?12:a==='attack'?n/dur:a==='windup'?n/0.25:10,rows:a==='die'?{down:ai}:rowOf(ai)}; });
      const cfg={frameW:F,frameH:F,scale:1.45,anchorY:R.anchorY,sideFaces:'right',windupT:0.25,anims:an,ready};
      st={tasks,total,done,ready,sheet,g:sheet.getContext('2d'),cfg,k:0,registered:false,tickN:0};
      stateCache[key]=st;
    }
    const {tasks,total,done,ready,sheet,g,cfg}=st;
    /* diagonal vira só ~35° a partir da frente/costas (corpo mais na
       vertical); o espelhamento cobre o outro lado, igual ao 'side' */
    const rotY={down:0,up:Math.PI,side:Math.PI/2,downDiag:0.5,upDiag:Math.PI-0.5,downSide:1.05,upSide:Math.PI-1.05};
    const step=()=>{
      const urgentWait=queue.some(q=>q!==key&&urgentKeys[q]);
      const soonWait=queue.some(q=>q!==key&&soonKeys[q]);
      /* boneco "apareceu" quando o idle de frente e de costas está pronto
         (torre: só a direção dela). Antes o bake terminava a folha
         inteira (94 quadros) de um personagem antes de começar o
         próximo, então a carta da mão esperava muito e no campo aparecia
         a foto dela. Agora, assim que este aparece, ele pausa e libera
         a vez para o próximo aparecer também; completar walk/attack/
         diagonais vem depois, sem ninguém esperando invisível. */
      const appeared=towerDir?!!ready[towerDir+'/idle']
        :!!(ready['down/idle']&&ready['up/idle']);
      const inBattleNow=document.body.classList.contains('battle-open');
      /* Na batalha, quem nao esta em campo (prebake da mao/fila) assa
         so ate APARECER (idle frente/costas) e pausa: assim a carta ja
         entra visivel quando jogada, sem completar a folha de 94
         quadros no meio da luta. Quem esta em campo (urgente) assa o
         essencial; diagonal/lado e o resto completam no lobby. */
      if(inBattleNow&&!urgentKeys[key]&&appeared){
        R.scene.remove(P); try{ disposeGroupResources(P); }catch(e){} characterGroup=null;
        suspended.push({key,run:()=>job(key,st)});
        busy=false; next(); return;
      }
      const essential=towerDir
        ? !!(ready[towerDir+'/idle']&&ready[towerDir+'/attack'])
        : !!(ready['down/idle']&&ready['up/idle']&&ready['down/walk']&&
             ready['up/walk']&&ready['downDiag/walk']&&ready['upDiag/walk']&&
             ready['downSide/walk']&&ready['upSide/walk']&&ready['side/walk']&&
             ready['down/attack']&&ready['up/attack']&&ready['down/die']);
      if(inBattleNow&&essential&&st.k<tasks.length){
        delete urgentKeys[key];
        R.scene.remove(P); try{ disposeGroupResources(P); }catch(e){} characterGroup=null;
        suspended.push({key,run:()=>job(key,st)});
        busy=false; next(); return;
      }
      if(appeared && (urgentWait||soonWait||(!inBattleNow&&queue.length))){
        R.scene.remove(P); try{ disposeGroupResources(P); }catch(e){} characterGroup=null;
        suspended.push({key,run:()=>job(key,st)});
        busy=false; next(); return;
      }
      if(urgentWait && !urgentKeys[key] && st.registered){
        /* pausa o prebake e libera a vez para quem já está em campo;
           a folha e os quadros feitos ficam guardados para retomar */
        R.scene.remove(P); try{ disposeGroupResources(P); }catch(e){} characterGroup=null;
        suspended.push({key,run:()=>job(key,st)});
        busy=false; next(); return;
      }
      /* quem está em campo ou na mão esperando o boneco aparecer: assa
         sem respirar até o idle frente/costas; o resto respira como antes */
      const fast=urgentWait||((urgentKeys[key]||soonKeys[key])&&!appeared);
      /* etapa4: na batalha, depois que o boneco ja apareceu, o resto
         do essencial respira (1 a cada 2 frames, 1 a cada 4 com campo
         cheio) para nao roubar o frame nem sobrecarregar a GPU do A5 */
      if(inBattleNow&&appeared&&
         (++st.tickN % (window.__battleCrowded?4:2) !== 0))
        return requestAnimationFrame(step);
      if(inBattleNow&&!appeared&&window.__battleCrowded&&
         (++st.tickN % 4 !== 0))
        return requestAnimationFrame(step);
      try{
        const inBattle=document.body.classList.contains('battle-open'),
              /* batalha: orcamento 0 = exatamente 1 quadro por frame;
                 carregamento: fatia maior (so a barra anima) para as
                 texturas do baralho ja entrarem prontas; lobby: 4ms */
              budget=inBattle?0
                     :document.body.classList.contains('loading')?9
                     :fast?2.6:4;
        const t0=performance.now(); for(let c=0;st.k<tasks.length&&(c===0||performance.now()-t0<budget);c++,st.k++){ const [d,row,a,n,i]=tasks[st.k];
          P.rotation.y=rotY[d]; pose(a,(a==='idle'||a==='walk')?i/n:(n>1?i/(n-1):0),n,i);
          r.render(R.scene,cam); g.drawImage(R.cv,0,0,F,F,i*F,row*F,F,F);
          const rk=d+'/'+a; done[rk]=(done[rk]||0)+1; if(done[rk]===total[rk]){ ready[rk]=true; ready[d]=true; if(!st.registered){ st.registered=true; Sheets[key]={img:sheet,cfg}; }
            if(!cfg.painted){ try{ const px=g.getImageData(0,row*F,F,F).data; let alpha=0;
              for(let pi=3;pi<px.length;pi+=16) if(px[pi]>24) alpha++;
              if(alpha>20) cfg.painted=true; else cfg.failed=true; }catch(e){ cfg.painted=true; } } } }
      }catch(e){ console.warn('[chibi] erro no bake de',key,e); st.k=tasks.length; sheet.__fail=true; cfg.failed=true; if(!st.registered){ st.registered=true; Sheets[key]={img:sheet,cfg}; } }
      if(st.k<tasks.length) return requestAnimationFrame(step);
      if(!cfg.painted) cfg.failed=true; /* folha vazia no aparelho: retrato entra no lugar, nunca invisivel */
      delete stateCache[key];
      R.scene.remove(P); try{ disposeGroupResources(P); }catch(e){} characterGroup=null;
      /* sem createImageBitmap: a folha-canvas e a imagem final, igual ao desenho original; trocar por bitmap e apagar o canvas deixava o boneco invisivel no aparelho do Gabriel */
      delete urgentKeys[key]; delete soonKeys[key];
      busy=false; next();
    };
    requestAnimationFrame(step);
  }
  function next(){ if(busy) return;
    const inBattle=document.body.classList.contains('battle-open');
    /* ordem: fila urgente (em campo), fila soon (mao/fila, assa ate
       aparecer tambem na batalha), fila comum so no lobby; suspenso
       so retoma com a fila vazia (na batalha, so se for urgente).
       Antes o suspenso urgente retomava na frente da fila: ele
       suspendia pra dar a vez, retomava ele mesmo, suspendia de
       novo... e ninguem mais assava -- bonecos invisiveis em campo. */
    let qi=queue.findIndex(k=>urgentKeys[k]);
    if(qi<0) qi=queue.findIndex(k=>soonKeys[k]);
    if(qi<0&&!inBattle&&queue.length) qi=0;
    if(qi<0){ const si=suspended.findIndex(e=>urgentKeys[e.key]||!inBattle);
      if(si>=0){ busy=true; suspended.splice(si,1)[0].run(); }
      return; }
    ensureThree(ok=>{ if(!ok||busy) return; try{ setup(window.THREE); busy=true; job(queue.splice(qi,1)[0]); }catch(e){ console.warn('[chibi] falha ao iniciar',e); busy=false; queue.length=0; } }); }
  function eligible(id){ const c=defFor(id); return !!(c&&CLS_STYLE[c.cls]); }
  function request(key,urgent,soon){
    if(!eligible(key.split('@')[0])) return;
    if(urgent) urgentKeys[key]=1;
    if(soon) soonKeys[key]=1;
    if(requested[key]){
      /* urgente fura a fila mesmo se já estava nela (senão o boneco da
         torre fica invisível atrás do prebake do lobby); se estava
         suspenso, volta pra fila mantendo os quadros ja assados */
      if(urgent){ const i=queue.indexOf(key);
        if(i>0){ queue.splice(i,1); queue.unshift(key); }
        else if(i<0){ const si=suspended.findIndex(e=>e.key===key);
          if(si>=0){ suspended.splice(si,1); queue.unshift(key); } } }
      if(urgent||soon) next();
      return;
    }
    requested[key]=1; if(urgent) queue.unshift(key); else queue.push(key); next();
  }
  return {request,prebake:(ids,soon)=>(ids||[]).forEach(id=>request(id,0,soon)),resume:next,pose,palette:artPalette,F,failed:()=>threeFailed};
})();
window.__ChibiBaker = ChibiBaker;
/* prepara os bonecos do baralho enquanto o jogador está no lobby */
setTimeout(function(){
  try{
    var ids = (window.__deck ? window.__deck() : []).concat(["ayumi","kenji","kaito","riku"]);
    ids = ids.filter(function(id,i){ return ids.indexOf(id) === i; });
    ChibiBaker.prebake(ids); /* tropas: cores próprias de cada um */
    /* suas torres sao so os 3 primeiros do baralho: nao assar @blue de todos */
    ChibiBaker.prebake(ids.slice(0,3).map(function(id){ return id + "@blue"; }));
    ChibiBaker.prebake(["kenji","riku","kaito"].map(function(id){ return id + "@red"; })); /* torres do Treinador */
  }catch(e){}
}, 350); /* comeca na tela de carregamento: textura pronta antes da luta */
})();
