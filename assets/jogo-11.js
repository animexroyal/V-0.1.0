
/* ---------- sistema de pets ----------
   Aba Pets no lugar da aba Arenas (a arena abre pelo Início, tocando na
   arena atual). 10 pets com ícone oficial em cartão (moldura, raridade e nome,
   padrão das cartas) na grade, no lobby e no perfil, e modelo 3D
   low-poly chibi girando no palco para visualizar o animal, com
   raridade, função, habilidade com recarga e arena de desbloqueio com
   cadeado. Equipa 1 pet: ele aparece no lobby ao lado do avatar e no
   perfil, e entra na batalha ao lado do Rei com habilidade automática
   sem gastar Mana Sakura (window.__petBattle pronto para ligar na batalha).
   Nível do pet sobe com essência (baús e missões) na alimentação. */
(function(){
"use strict";
function $(id){ return document.getElementById(id); }
var LOCK_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 22v-6a10 10 0 0 1 20 0v6" fill="none" stroke="#e5e7eb" stroke-width="5"/><rect x="8" y="21" width="32" height="22" rx="5" fill="#ffc93c" stroke="#b45309" stroke-width="2.5"/><circle cx="24" cy="30" r="4" fill="#7c2d12"/><path d="M24 32v6" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/></svg>';
function toast(msg){
  var t = $("toast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(function(){ t.classList.remove("show"); }, 2400);
}
var RAR = {Comum:"#a8b2c1",Incomum:"#4ade80",Raro:"#38bdf8","Épico":"#c084fc","Lendário":"#ffc93c","Mítico":"#ff4d9d"};
var ROLE = {Ataque:"#ff6b6b",Defesa:"#38bdf8",Suporte:"#4ade80",Controle:"#c084fc"};
var MAX_LV = {Comum:10,Incomum:10,Raro:12,"Épico":12,"Lendário":14,"Mítico":15};
var FEED_COST = 10, FEED_XP = 15;
var PETS=[
 {id:'dragao',icon:'assets/pet-ryuu-icone.webp',name:'Ryuu',species:'Dragãozinho',rarity:'Lendário',role:'Ataque',arenaIdx:7,cd:12,
  ab:'Sopro de Chamas',desc:'Cospe uma bola de fogo na tropa inimiga mais próxima da torre, queimando em área por 3 segundos.',
  stats:{Poder:88,Defesa:45,Velocidade:60}},
 {id:'raposa',icon:'assets/pet-yuki-icone.webp',name:'Yuki',species:'Raposa',rarity:'Épico',role:'Controle',arenaIdx:5,cd:14,
  ab:'Ilusão Kitsune',desc:'Cria uma cópia ilusória que distrai as tropas inimigas por 2,5 segundos, fazendo elas atacarem o nada.',
  stats:{Poder:55,Defesa:40,Velocidade:92}},
 {id:'gato',icon:'assets/pet-neko-icone.webp',name:'Neko',species:'Gato',rarity:'Comum',role:'Suporte',arenaIdx:0,cd:10,
  ab:'Ronrono Curativo',desc:'Ronrona e cura um pouco a torre do Rei e os aliados pertinho dela. Simples e fiel desde o começo.',
  stats:{Poder:30,Defesa:38,Velocidade:74}},
 {id:'lobo',icon:'assets/pet-okami-icone.webp',name:'Okami',species:'Lobo',rarity:'Raro',role:'Ataque',arenaIdx:3,cd:11,
  ab:'Uivo de Guerra',desc:'Uiva e acelera o ataque de todas as suas tropas em campo por 4 segundos. Bom pra virar o jogo no contra-ataque.',
  stats:{Poder:70,Defesa:52,Velocidade:80}},
 {id:'panda',icon:'assets/pet-panko-icone.webp',name:'Panko',species:'Panda',rarity:'Comum',role:'Defesa',arenaIdx:1,cd:13,
  ab:'Escudo de Bambu',desc:'Levanta um escudo de bambu na torre do Rei que absorve o próximo dano pesado que ela receberia.',
  stats:{Poder:35,Defesa:82,Velocidade:34}},
 {id:'coruja',icon:'assets/pet-luna-icone.webp',name:'Luna',species:'Coruja',rarity:'Raro',role:'Controle',arenaIdx:4,cd:15,
  ab:'Olhar do Sono',desc:'Hipnotiza a primeira tropa que cruza a ponte, fazendo ela dormir por 3 segundos no meio do caminho.',
  stats:{Poder:48,Defesa:44,Velocidade:66}},
 {id:'unicornio',icon:'assets/pet-hana-icone.webp',name:'Hana',species:'Unicórnio',rarity:'Mítico',role:'Suporte',arenaIdx:8,cd:18,
  ab:'Bênção do Arco-Íris',desc:'Cura suas tropas em campo e devolve 1 de Mana Sakura. A habilidade mais forte de suporte do jogo.',
  stats:{Poder:62,Defesa:58,Velocidade:78}},
 {id:'fenix',icon:'assets/pet-hinotori-icone.webp',name:'Hinotori',species:'Fênix',rarity:'Mítico',role:'Ataque',arenaIdx:10,cd:20,
  ab:'Renascimento Flamejante',desc:'Explode em chamas sobre a maior tropa inimiga e renasce das cinzas. Dano altíssimo, recarga bem longa.',
  stats:{Poder:97,Defesa:50,Velocidade:84}},
 {id:'robo',icon:'assets/pet-bolt-icone.webp',name:'Bolt',species:'Robô',rarity:'Épico',role:'Defesa',arenaIdx:6,cd:14,
  ab:'Campo de Força',desc:'Liga um campo de força que empurra as tropas inimigas pra longe da torre e bloqueia projéteis por 3 segundos.',
  stats:{Poder:58,Defesa:90,Velocidade:46}},
 {id:'axolote',icon:'assets/pet-mochi-icone.webp',name:'Mochi',species:'Axolote',rarity:'Incomum',role:'Suporte',arenaIdx:2,cd:10,
  ab:'Bolhas Regeneradoras',desc:'Solta bolhinhas que curam aliados aos poucos e deixam as tropas inimigas lentas ao estourar.',
  stats:{Poder:40,Defesa:46,Velocidade:58}},
 /* pet exclusivo do Passe Sakura (Nv. 40 do Passe Real): nao libera por arena */
 {id:'hanami',icon:'assets/pet-hanami-icone.webp',name:'Hanami',species:'Raposinha Sakura',rarity:'Lendário',role:'Suporte',arenaIdx:99,passe:true,cd:13,
  ab:'Chuva de Pétalas',desc:'Faz chover pétalas de sakura sobre a torre do Rei, curando os aliados pertinho dela e deixando as tropas inimigas lentas.',
  stats:{Poder:52,Defesa:55,Velocidade:88}}
];
PETS.sort(function(a,b){ return a.arenaIdx - b.arenaIdx; });

var essencia = 0; /* jogador novo começa com 0: essência só vem de baús, loja, missões e recompensas */
var equippedId = "gato";
var prog = {};
PETS.forEach(function(p){ prog[p.id] = { lv:1, xp:0 }; });
var selIdx = 0;
PETS.forEach(function(p,i){ if (p.id === equippedId) selIdx = i; });

function arenaIdxNow(){ return window.__currentArenaIdx ? window.__currentArenaIdx() : 0; }
function arenaInfo(i){
  var a = (window.__ARENAS || [])[i];
  if (!a) return { tag:"ARENA " + i, nome:"", min:null };
  return a;
}
function arenaLabel(i){
  var a = arenaInfo(i);
  var tag = a.tag.charAt(0) + a.tag.slice(1).toLowerCase();
  return tag + (a.nome ? " · " + a.nome : "");
}
function unlocked(pet){
  if (pet.passe) return !!(window.__passeUnlocks && window.__passeUnlocks.pet);
  return pet.arenaIdx <= arenaIdxNow();
}
function unlockLabel(pet){
  return pet.passe ? "Passe Sakura · Nv. 40 do Passe Real" : arenaLabel(pet.arenaIdx);
}
function petById(id){ return PETS.filter(function(p){ return p.id === id; })[0]; }
function xpNeed(lv){ return 30 + (lv - 1) * 20; }
function effStat(pet, k){
  return Math.min(99, pet.stats[k] + (prog[pet.id].lv - 1) * 2);
}
function fem(pet){ return pet.id === "fenix" || pet.id === "raposa" || pet.id === "coruja" || pet.id === "hanami"; }
function fullName(pet){ return pet.name + ", " + (fem(pet) ? "a " : "o ") + pet.species; }

/* ---------- modelos 3D (do exemplo aprovado) ---------- */
var has3D = typeof THREE !== "undefined";
var renderer, scene, camera, holder, shadow, current = null;
var SPH=new THREE.SphereGeometry(1,22,17);
var CONE=new THREE.ConeGeometry(1,1,18);
var CYL=new THREE.CylinderGeometry(1,1,1,18);
var BOX=new THREE.BoxGeometry(1,1,1);
function mat(c,rough,emis){return new THREE.MeshStandardMaterial({color:c,roughness:rough==null?0.55:rough,metalness:0.02,flatShading:true,emissive:emis||0x000000,emissiveIntensity:emis?0.55:0});}
function part(parent,geo,color,x,y,z,sx,sy,sz,rx,ry,rz,rough,emis){
  var m=new THREE.Mesh(geo,mat(color,rough,emis));
  m.position.set(x||0,y||0,z||0); m.scale.set(sx==null?1:sx,sy==null?1:sy,sz==null?1:sz);
  m.rotation.set(rx||0,ry||0,rz||0); parent.add(m); return m;
}
function sph(p,c,x,y,z,sx,sy,sz,rx,ry,rz){return part(p,SPH,c,x,y,z,sx,sy,sz,rx,ry,rz);}
function cone(p,c,x,y,z,sx,sy,sz,rx,ry,rz){return part(p,CONE,c,x,y,z,sx,sy,sz,rx,ry,rz);}
function cyl(p,c,x,y,z,sx,sy,sz,rx,ry,rz){return part(p,CYL,c,x,y,z,sx,sy,sz,rx,ry,rz);}
function box(p,c,x,y,z,sx,sy,sz,rx,ry,rz){return part(p,BOX,c,x,y,z,sx,sy,sz,rx,ry,rz);}

function eyes(p,x,y,z,gap,size){
  [-1,1].forEach(function(s){
    sph(p,0x241430,x+gap*s,y,z,size,size*1.25,size*0.6);
    sph(p,0xffffff,x+gap*s+size*0.35,y+size*0.45,z+size*0.45,size*0.34,size*0.34,size*0.2);
  });
}
function cheeks(p,y,z,gap,c){
  [-1,1].forEach(function(s){sph(p,c||0xff9ec4,gap*s,y,z,0.11,0.075,0.05);});
}
function smile(p,y,z,w){
  var t=new THREE.Mesh(new THREE.TorusGeometry(w,0.022,8,20,Math.PI),mat(0x5b2a3a,0.6));
  t.position.set(0,y,z); t.rotation.z=Math.PI; p.add(t); return t;
}
function base(p,bodyC,bellyC,headC){
  sph(p,bodyC,0,0.72,0,0.5,0.52,0.46);
  sph(p,bellyC,0,0.68,0.3,0.34,0.4,0.24);
  [-1,1].forEach(function(s){
    sph(p,bodyC,0.52*s,0.82,0.05,0.15,0.24,0.15,0,0,0.5*s);
    sph(p,bodyC,0.26*s,0.14,0.22,0.2,0.13,0.3);
  });
  sph(p,headC==null?bodyC:headC,0,1.52,0,0.64,0.58,0.58);
}

function buildPet(id){
  var p=new THREE.Group(); var flap=[];
  if(id==='dragao'){
    var C=0x7c5cd6,B=0xffe3ec;
    cone(p,C,0,0.55,-0.62,0.2,0.95,0.2,-1.15,0,0);
    cone(p,0xff4d9d,0,0.32,-1.02,0.17,0.34,0.06,-0.4,0,0);
    base(p,C,B);
    sph(p,C,0,1.38,0.5,0.3,0.22,0.24);
    [-1,1].forEach(function(s){
      sph(p,0x3a2168,0.11*s,1.46,0.7,0.035,0.035,0.03);
      cone(p,0xffc93c,0.34*s,2.12,-0.05,0.13,0.42,0.13,0,0,-0.35*s);
      cone(p,0xff7ab8,0.62*s,1.72,-0.05,0.16,0.34,0.07,0,0,-1.15*s);
      var w=cone(p,0xff7ab8,0.72*s,1.25,-0.3,0.42,0.85,0.07,0.25,0,1.25*s);
      flap.push({m:w,s:s,base:1.25});
    });
    cone(p,0xffc93c,0,1.98,-0.28,0.1,0.24,0.1,-0.5,0,0);
    cone(p,0xffc93c,0,1.55,-0.55,0.1,0.24,0.1,-0.6,0,0);
    cone(p,0xffc93c,0,1.12,-0.52,0.1,0.22,0.1,-0.7,0,0);
    eyes(p,0,1.62,0.54,0.24,0.085); cheeks(p,1.42,0.52,0.42); smile(p,1.34,0.72,0.09);
  }
  else if(id==='raposa'){
    var C=0xf2762e,B=0xfff3e2;
    sph(p,C,0.55,0.62,-0.5,0.3,0.55,0.3,0.5,0,-0.5);
    sph(p,B,0.78,1.02,-0.62,0.24,0.3,0.24,0.4,0,-0.5);
    base(p,C,B);
    cone(p,B,0,1.36,0.52,0.24,0.42,0.24,1.35,0,0);
    sph(p,0x2b1a12,0,1.4,0.78,0.06,0.05,0.05);
    [-1,1].forEach(function(s){
      cone(p,C,0.38*s,2.14,0,0.22,0.55,0.16,0,0,-0.22*s);
      cone(p,0x2b1a12,0.44*s,2.34,0,0.11,0.26,0.09,0,0,-0.22*s);
      cone(p,B,0.36*s,2.05,0.1,0.12,0.3,0.06,0,0,-0.22*s);
      sph(p,B,0.4*s,1.3,0.42,0.2,0.24,0.16);
    });
    eyes(p,0,1.64,0.55,0.24,0.08); cheeks(p,1.46,0.55,0.44); smile(p,1.28,0.72,0.07);
  }
  else if(id==='gato'){
    var C=0x9aa7bd,B=0xffffff;
    var tail=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.09,10,22,Math.PI*0.95),mat(C));
    tail.position.set(0.48,0.55,-0.25); tail.rotation.set(0,0.5,-0.4); p.add(tail);
    sph(p,0xff7ab8,0.78,0.95,-0.42,0.11,0.11,0.11);
    base(p,C,B);
    [-1,1].forEach(function(s){
      cone(p,C,0.4*s,2.08,0,0.24,0.44,0.14,0,0,-0.25*s);
      cone(p,0xffb3d1,0.4*s,2.04,0.08,0.13,0.26,0.06,0,0,-0.25*s);
      for(var i=0;i<3;i++){
        cyl(p,0xffffff,0.52*s,1.42-i*0.09,0.5,0.012,0.34,0.012,0,0,Math.PI/2+(i-1)*0.28*s);
      }
      sph(p,0x7d8aa3,0.2*s,1.98,0.42,0.07,0.12,0.05);
    });
    sph(p,0x7d8aa3,0,2.02,0.44,0.07,0.13,0.05);
    var col=new THREE.Mesh(new THREE.TorusGeometry(0.4,0.07,10,26),mat(0xff4d9d));
    col.position.set(0,1.12,0.05); col.rotation.x=1.25; p.add(col);
    sph(p,0xffc93c,0,0.98,0.48,0.1,0.1,0.1);
    eyes(p,0,1.62,0.55,0.24,0.085); cheeks(p,1.42,0.53,0.42);
    cone(p,0xff7ab8,0,1.48,0.6,0.055,0.05,0.04,Math.PI,0,0);
    smile(p,1.38,0.58,0.08);
  }
  else if(id==='lobo'){
    var C=0x5b7fa6,B=0xeaf2fb;
    sph(p,C,-0.55,0.6,-0.48,0.26,0.5,0.26,0.55,0,0.5);
    sph(p,B,-0.76,0.98,-0.6,0.19,0.26,0.19,0.4,0,0.5);
    base(p,C,B);
    sph(p,B,0,1.34,0.5,0.3,0.24,0.32);
    sph(p,0x1c2733,0,1.44,0.8,0.085,0.07,0.06);
    cone(p,B,0,1.05,0.38,0.26,0.45,0.14,Math.PI,0,0);
    [-1,1].forEach(function(s){
      cone(p,C,0.38*s,2.12,-0.02,0.22,0.52,0.15,0,0,-0.2*s);
      cone(p,0xffb3d1,0.38*s,2.06,0.07,0.11,0.28,0.06,0,0,-0.2*s);
      cone(p,C,0.6*s,1.42,0.1,0.16,0.4,0.12,0,0,0.9*s);
    });
    eyes(p,0,1.66,0.55,0.24,0.08); cheeks(p,1.46,0.55,0.44,0x9ec7ff); smile(p,1.26,0.74,0.08);
  }
  else if(id==='panda'){
    var C=0xffffff,B=0xffffff,K=0x2b2b36;
    base(p,C,B);
    [-1,1].forEach(function(s){
      sph(p,K,0.48*s,2.0,0,0.21,0.21,0.14);
      sph(p,K,0.26*s,1.66,0.5,0.15,0.19,0.08,0,0,0.35*s);
      sph(p,K,0.52*s,0.82,0.05,0.16,0.26,0.16,0,0,0.5*s);
      sph(p,K,0.26*s,0.14,0.22,0.21,0.13,0.31);
    });
    cyl(p,0x4caf50,0.62,0.85,0.35,0.05,0.85,0.05,0.25,0,-0.35);
    cone(p,0x66bb6a,0.78,1.32,0.42,0.09,0.34,0.03,0,0,-0.9);
    cone(p,0x66bb6a,0.6,1.38,0.42,0.09,0.3,0.03,0,0,0.5);
    eyes(p,0,1.66,0.57,0.26,0.07); cheeks(p,1.42,0.55,0.44);
    sph(p,K,0,1.48,0.6,0.06,0.045,0.04); smile(p,1.38,0.58,0.08);
  }
  else if(id==='coruja'){
    var C=0x8a5a9e,B=0xf3e5ff;
    sph(p,C,0,0.95,0,0.62,0.78,0.56);
    sph(p,B,0,0.78,0.36,0.42,0.52,0.26);
    [-1,1].forEach(function(s){
      var w=sph(p,0x6d4390,0.62*s,0.95,0,0.18,0.44,0.3,0,0,0.35*s);
      flap.push({m:w,s:s,base:0.35});
      cone(p,C,0.42*s,1.82,0,0.16,0.42,0.12,0,0,-0.4*s);
      sph(p,0xffffff,0.26*s,1.32,0.48,0.21,0.23,0.1);
      sph(p,0xffc93c,0.3*s,0.16,0.3,0.16,0.08,0.24);
    });
    eyes(p,0,1.32,0.58,0.26,0.1);
    cone(p,0xff9f2e,0,1.08,0.58,0.1,0.18,0.08,Math.PI,0,0);
    cheeks(p,1.05,0.52,0.46);
    sph(p,0xff7ab8,0,1.72,0.42,0.09,0.09,0.06);
    sph(p,0xff7ab8,-0.13,1.76,0.4,0.1,0.07,0.05,0,0,0.5);
    sph(p,0xff7ab8,0.13,1.76,0.4,0.1,0.07,0.05,0,0,-0.5);
  }
  else if(id==='unicornio'){
    var C=0xfff5fa,B=0xffe3f1;
    cone(p,0xff7ab8,-0.15,0.6,-0.6,0.18,0.8,0.18,-0.9,0,0.3);
    cone(p,0x8b5cf6,0.12,0.55,-0.62,0.15,0.7,0.15,-0.9,0,-0.25);
    cone(p,0x38bdf8,0,0.5,-0.66,0.13,0.6,0.13,-1.0,0,0);
    base(p,C,B);
    cone(p,0xffc93c,0,2.3,0.18,0.13,0.62,0.13,0.35,0,0);
    var mane=[0xff7ab8,0xc084fc,0x38bdf8,0x4ade80,0xffc93c];
    mane.forEach(function(c,i){sph(p,c,0.42,1.95-i*0.24,-0.12-i*0.05,0.2,0.24,0.2);});
    sph(p,0xff7ab8,0,2.02,0.3,0.3,0.2,0.24);
    sph(p,0xc084fc,-0.28,1.98,0.24,0.2,0.18,0.2);
    [-1,1].forEach(function(s){
      cone(p,C,0.44*s,2.06,-0.05,0.16,0.36,0.1,0,0,-0.3*s);
      sph(p,0xffc93c,0.26*s,0.12,0.24,0.2,0.12,0.3);
    });
    sph(p,0xffe3f1,0,1.36,0.5,0.3,0.22,0.22);
    [-1,1].forEach(function(s){sph(p,0xd63384,0.11*s,1.4,0.68,0.035,0.035,0.03);});
    eyes(p,0,1.64,0.55,0.24,0.09); cheeks(p,1.44,0.53,0.43); smile(p,1.3,0.68,0.08);
  }
  else if(id==='fenix'){
    var C=0xe84a2f,B=0xffd9a0;
    [-0.35,0,0.35].forEach(function(a,i){
      cone(p,[0xff9f2e,0xe84a2f,0xffc93c][i],a*0.7,0.45,-0.65,0.16,1.0,0.06,-1.25,0,a);
    });
    base(p,C,B);
    [-1,1].forEach(function(s){
      for(var i=0;i<3;i++){
        var w=cone(p,[0xffc93c,0xff9f2e,0xe84a2f][i],(0.62+i*0.1)*s,(1.25-i*0.16),-0.18-i*0.06,0.2,0.75-i*0.08,0.06,0.3,0,(1.15+i*0.22)*s);
        if(i===0)flap.push({m:w,s:s,base:1.15});
      }
      cone(p,0xff9f2e,0.3*s,0.12,0.28,0.14,0.1,0.26);
    });
    [-0.3,0,0.3].forEach(function(a,i){
      cone(p,[0xffc93c,0xff9f2e,0xffc93c][i],a*0.55,2.2,-0.05,0.13,0.55,0.08,-0.25,0,-a);
    });
    cone(p,0xffc93c,0,1.4,0.62,0.13,0.34,0.1,1.35,0,0);
    eyes(p,0,1.66,0.55,0.24,0.085); cheeks(p,1.44,0.53,0.43,0xffb37a);
  }
  else if(id==='robo'){
    var C=0xb8c7dd,D=0x2b3a55;
    cyl(p,0x8b5cf6,0,0.3,0,0.42,0.16,0.42);
    part(p,new THREE.TorusGeometry(0.42,0.05,10,30),0xff4d9d,0,0.3,0,1,1,1,Math.PI/2,0,0);
    sph(p,0x38bdf8,0,0.16,0,0.2,0.12,0.2);
    box(p,C,0,0.82,0,0.78,0.72,0.62);
    box(p,D,0,0.86,0.33,0.5,0.42,0.05);
    sph(p,0xff4d9d,0,0.9,0.38,0.11,0.11,0.04);
    [-1,1].forEach(function(s){
      cyl(p,C,0.52*s,0.85,0,0.11,0.5,0.11,0,0,0.45*s);
      sph(p,0xffc93c,0.66*s,0.6,0.02,0.14,0.14,0.14);
      cyl(p,D,0.62*s,1.62,0,0.13,0.3,0.13,0,0,Math.PI/2);
      sph(p,0xff4d9d,0.78*s,1.62,0,0.07,0.13,0.13);
    });
    box(p,C,0,1.62,0,1.14,0.92,0.86);
    box(p,D,0,1.62,0.44,0.92,0.68,0.05);
    [-1,1].forEach(function(s){
      part(p,SPH,0x4de3ff,0.22*s,1.72,0.48,0.09,0.13,0.04,0,0,0,0.3,0x4de3ff);
      sph(p,0xff9ec4,0.36*s,1.5,0.47,0.09,0.06,0.03);
    });
    var sm=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.025,8,20,Math.PI),mat(0x4de3ff,0.3,0x4de3ff));
    sm.position.set(0,1.56,0.48); sm.rotation.z=Math.PI; p.add(sm);
    cyl(p,D,0,2.22,0,0.035,0.3,0.035);
    part(p,SPH,0xffc93c,0,2.42,0,0.11,0.11,0.11,0,0,0,0.3,0xffc93c);
  }
  else if(id==='axolote'){
    var C=0xffb3d1,B=0xfff0f6;
    cone(p,0xff8fbf,0,0.5,-0.62,0.3,0.85,0.07,-1.15,0,0);
    base(p,C,B);
    [-1,1].forEach(function(s){
      for(var i=0;i<3;i++){
        var a=0.5+i*0.45;
        cyl(p,0xff4d9d,0.66*s,1.78-i*0.2,-0.02,0.045,0.42,0.045,0,0,(Math.PI/2-a*0.55)*s);
        sph(p,0xff7ab8,(0.66+Math.cos(a)*0.3)*s,1.78-i*0.2+Math.sin(a)*0.24,-0.02,0.1,0.1,0.1);
      }
      sph(p,C,0.26*s,0.13,0.24,0.19,0.12,0.28);
    });
    eyes(p,0,1.62,0.55,0.25,0.09); cheeks(p,1.4,0.53,0.44,0xff7ab8); smile(p,1.42,0.58,0.11);
  }
  else if(id==='hanami'){
    var C=0xffb7c9,B=0xfff3e8,D=0xff8fab;
    [-1,0,1].forEach(function(s){
      sph(p,C,0.45*s,0.62,-0.55,0.34,0.55,0.34,0.35,0,-0.3*s);
      sph(p,B,0.62*s,1.08,-0.72,0.24,0.34,0.24,0.35,0,-0.3*s);
    });
    base(p,C,B);
    sph(p,B,0,1.36,0.5,0.3,0.22,0.24);
    sph(p,0x2b1830,0,1.4,0.74,0.055,0.045,0.04);
    [-1,1].forEach(function(s){
      cone(p,D,0.38*s,2.14,-0.05,0.22,0.55,0.16,0,0,-0.22*s);
      cone(p,B,0.36*s,2.05,0.08,0.12,0.3,0.06,0,0,-0.22*s);
      sph(p,B,0.62*s,1.34,0.28,0.14,0.26,0.14);
    });
    var col=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.13,12,26),mat(0x7a4fd0));
    col.position.set(0,1.12,0.05); col.rotation.x=1.25; p.add(col);
    sph(p,0xffc94d,0.34,0.82,0.5,0.08,0.11,0.05);
    for(var f=0;f<5;f++){
      sph(p,D,0.42+Math.cos(f/5*6.283)*0.13,2.02+Math.sin(f/5*6.283)*0.13,0.42,0.11,0.08,0.04);
    }
    sph(p,0xffc94d,0.42,2.02,0.47,0.055,0.055,0.04);
    eyes(p,0,1.64,0.55,0.24,0.08); cheeks(p,1.44,0.53,0.44,0xff7fa8); smile(p,1.3,0.68,0.07);
  }
  p.userData.flap=flap;
  return p;
}
function init3D(){
  if (!has3D) return;
  var stage = $("petStage");
  renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true, preserveDrawingBuffer:true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  stage.insertBefore(renderer.domElement, stage.firstChild);
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
  camera.position.set(0, 1.75, 6.4); camera.lookAt(0, 1.08, 0);
  scene.add(new THREE.HemisphereLight(0xffe3f4, 0x3a2168, 0.95));
  var key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(3.5, 6, 4.5); scene.add(key);
  var rim = new THREE.DirectionalLight(0xff7ab8, 1.1); rim.position.set(-4, 3, -3.5); scene.add(rim);
  var fill = new THREE.DirectionalLight(0x9ec7ff, 0.5); fill.position.set(-3, 2, 4); scene.add(fill);
  var pedestal = new THREE.Group(); scene.add(pedestal);
  cyl(pedestal, 0x4a2585, 0, -0.09, 0, 1.25, 0.18, 1.25);
  cyl(pedestal, 0x5e319e, 0, 0.02, 0, 1.05, 0.1, 1.05);
  part(pedestal, new THREE.TorusGeometry(1.25, 0.045, 10, 48), 0xffc93c, 0, 0, 0, 1, 1, 1, Math.PI/2, 0, 0);
  shadow = new THREE.Mesh(new THREE.CircleGeometry(0.72, 28),
    new THREE.MeshBasicMaterial({ color:0x14082a, transparent:true, opacity:0.42, depthWrite:false }));
  shadow.rotation.x = -Math.PI/2; shadow.position.y = 0.085; pedestal.add(shadow);
  holder = new THREE.Group(); holder.position.y = 0.08; scene.add(holder);
}
function resizeStage(){
  if (!has3D) return;
  var stage = $("petStage"), w = stage.clientWidth, h = stage.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
window.addEventListener("resize", resizeStage);

/* ---------- grade + filtros ---------- */
var grid = $("petGrid"), cards = [];
function renderGrid(){
  grid.innerHTML = "";
  cards = PETS.map(function(pet, i){
    var un = unlocked(pet), eq = pet.id === equippedId;
    var b = document.createElement("button");
    b.className = "pet-card" + (i === selIdx ? " sel" : "") + (un ? "" : " locked");
    b.type = "button";
    b.style.setProperty("--rc", RAR[pet.rarity]);
    b.style.setProperty("--rolec", ROLE[pet.role]);
    b.setAttribute("aria-label", (un ? "Ver " : "Bloqueado: ") + fullName(pet) +
      (un ? "" : ", desbloqueia no " + unlockLabel(pet)));
    b.innerHTML =
      '<div class="thumb"><img src="' + pet.icon + '" alt="Ícone de ' + fullName(pet) + ", " + pet.rarity + '" loading="lazy">' +
        (eq ? '<span class="eqtag">Equipado</span>' : "") +
        (un ? "" : '<span class="lockov">' + LOCK_SVG + "</span>") +
      "</div>" +
      '<div class="crow"><span class="role">' + pet.role + "</span>" +
        (un ? '<span class="lvtag">Nv. ' + prog[pet.id].lv + "</span>" : "") + "</div>" +
      (un ? "" : '<div class="unlock">Desbloqueia ' + (pet.passe ? "no " : "na ") + unlockLabel(pet) +
        (!pet.passe && arenaInfo(pet.arenaIdx).min ? " · " + arenaInfo(pet.arenaIdx).min.toLocaleString("pt-BR") + " troféus" : "") + "</div>");
    b.addEventListener("click", function(){ select(i); });
    grid.appendChild(b);
    return b;
  });
  applyFilter();
}
var activeFilter = "Todos";
function applyFilter(){
  PETS.forEach(function(pet, i){
    if (cards[i]) cards[i].classList.toggle("hide", activeFilter !== "Todos" && pet.role !== activeFilter);
  });
}
(function buildFilters(){
  var el = $("petFilters");
  ["Todos","Ataque","Defesa","Suporte","Controle"].forEach(function(f){
    var b = document.createElement("button");
    b.className = "pet-chip" + (f === "Todos" ? " on" : ""); b.type = "button";
    b.innerHTML = (f === "Todos" ? "" : '<span class="dot" style="background:' + ROLE[f] + '"></span>') + f;
    b.addEventListener("click", function(){
      activeFilter = f;
      el.querySelectorAll(".pet-chip").forEach(function(c){ c.classList.remove("on"); });
      b.classList.add("on"); applyFilter();
    });
    el.appendChild(b);
  });
})();

/* ---------- palco + detalhes ---------- */
var rotY = -0.35, rotX = 0, targetRotY = -0.35, targetRotX = 0;
var autoSpin = true, lastDrag = 0, fx = null, cooldownUntil = 0, cdTimer = null;
var STATCOLORS = { Poder:"#ff6b6b", Defesa:"#38bdf8", Velocidade:"#ffc93c" };
(function buildStats(){
  var el = $("petStats");
  Object.keys(STATCOLORS).forEach(function(k){
    var d = document.createElement("div"); d.className = "pet-stat";
    d.innerHTML = "<span>" + k + '</span><div class="bar"><div class="fill" id="petFill-' + k +
      '" style="background:' + STATCOLORS[k] + '"></div></div><span class="val" id="petVal-' + k + '"></span>';
    el.appendChild(d);
  });
})();

function select(i){
  selIdx = (i + PETS.length) % PETS.length;
  var pet = PETS[selIdx], un = unlocked(pet);
  if (has3D){
    if (current) holder.remove(current);
    current = buildPet(pet.id); holder.add(current);
  }
  targetRotY = rotY = -0.35; targetRotX = rotX = 0;
  cards.forEach(function(c, j){ c.classList.toggle("sel", j === selIdx); });
  var badge = $("petRarityBadge");
  badge.textContent = pet.rarity; badge.style.setProperty("--rc", RAR[pet.rarity]);
  $("petStageName").textContent = pet.name;
  $("petStageSpecies").textContent = pet.species;
  $("petStageLock").classList.toggle("on", !un);
  if (!un){
    $("petLockTitle").textContent = pet.name + " bloqueado";
    var a = arenaInfo(pet.arenaIdx);
    $("petLockSub").textContent = pet.passe
      ? "Colete a Hanami no nível 40 do Passe Real (o Real Premium também recebe) para desbloquear"
      : "Chegue à " + arenaLabel(pet.arenaIdx) +
        (a.min ? " (" + a.min.toLocaleString("pt-BR") + " troféus)" : "") + " para desbloquear";
  }
  $("petInfoName").textContent = fullName(pet);
  var rt = $("petRoleTag");
  rt.textContent = pet.role; rt.style.setProperty("--rolec", ROLE[pet.role]);
  $("petAbName").textContent = pet.ab;
  $("petAbDesc").textContent = pet.desc;
  $("petMetaCd").textContent = pet.cd + "s";
  $("petMetaArena").textContent = unlockLabel(pet);
  $("petMetaRar").textContent = pet.rarity;
  Object.keys(STATCOLORS).forEach(function(k){
    $("petFill-" + k).style.width = effStat(pet, k) + "%";
    $("petVal-" + k).textContent = effStat(pet, k);
  });
  if (cdTimer){ clearInterval(cdTimer); cdTimer = null; }
  cooldownUntil = 0;
  var ab = $("petAbilityBtn");
  ab.disabled = false;
  ab.textContent = "Testar: " + pet.ab;
  syncLevel(pet);
  syncEquipBtn(pet);
}
function syncLevel(pet){
  var pr = prog[pet.id], max = MAX_LV[pet.rarity], un = unlocked(pet);
  $("petLevelTxt").textContent = "Nv. " + pr.lv + " / " + max;
  $("petXpBar").style.width = (pr.lv >= max ? 100 : Math.round(pr.xp / xpNeed(pr.lv) * 100)) + "%";
  $("petLevelHint").innerHTML = !un
    ? "Desbloqueie " + (pet.passe ? "no <b>" : "na <b>") + unlockLabel(pet) + "</b> para alimentar e equipar."
    : pr.lv >= max
      ? "<b>Nível máximo!</b> " + pet.name + " está no auge — habilidade e atributos no topo."
      : pr.xp + " / " + xpNeed(pr.lv) + " XP para o nível " + (pr.lv + 1) +
        ". Essência vem dos baús, de missões e da loja (por Ryōs); cada nível fortalece atributos e habilidade.";
  var feed = $("petFeedBtn");
  feed.disabled = !un || pr.lv >= max || essencia < FEED_COST;
  feed.textContent = pr.lv >= max ? "Nível máximo"
    : essencia < FEED_COST ? "Faltam essências (" + essencia + "/" + FEED_COST + ")"
    : "Alimentar · " + FEED_COST + " essências";
}
function syncEquipBtn(pet){
  var btn = $("petEquipBtn"), un = unlocked(pet), eq = pet.id === equippedId;
  btn.disabled = !un || eq;
  btn.classList.toggle("is-on", eq);
  btn.textContent = eq ? "Equipado ✓" : un ? "Equipar " + pet.name : "Bloqueado";
}
function syncEssencia(){
  $("petEssencia").textContent = essencia.toLocaleString("pt-BR");
  var tag = $("essShopTag");
  if (tag) tag.textContent = "Você tem " + essencia.toLocaleString("pt-BR");
}

function syncEquipped(){
  var pet = petById(equippedId), pr = prog[pet.id];
  $("petEqImg").src = pet.icon;
  $("petEqImg").alt = fullName(pet) + " equipado";
  $("petEqName").textContent = fullName(pet);
  $("petEqSub").textContent = "Nível " + pr.lv + " · " + pet.ab + " a cada " + pet.cd + "s, sem gastar Mana Sakura";
  var lobbyImg = $("lobbyPetImg"), lobbyLvl = $("lobbyPetLvl");
  if (lobbyImg) lobbyImg.src = pet.icon;
  if (lobbyImg) lobbyImg.alt = "Pet equipado: " + fullName(pet);
  if (lobbyLvl) lobbyLvl.textContent = pet.name + " Nv." + pr.lv;
  var pf = $("pfPetCard");
  if (pf) fillProfileCard(pf);
}
function fillProfileCard(card){
  var pet = petById(equippedId), pr = prog[pet.id];
  card.innerHTML =
    '<img src="' + pet.icon + '" alt="Ícone de ' + fullName(pet) + '">' +
    '<span class="grow"><span class="t1">Pet: ' + fullName(pet) + " · Nv. " + pr.lv + "</span><br>" +
    '<span class="t2">' + pet.role + " · " + pet.ab + " a cada " + pet.cd +
    "s na batalha, ao lado do Rei e sem gastar Mana Sakura</span></span>" +
    '<span class="chev" aria-hidden="true">›</span>';
}
/* cartão do pet no perfil (o perfil re-renderiza; injeta após o herói) */
(function watchProfile(){
  var scroll = $("pfScroll");
  if (!scroll || !window.MutationObserver) return;
  var injecting = false;
  function inject(){
    if (injecting || $("pfPetCard") || !scroll.firstElementChild) return;
    injecting = true;
    var card = document.createElement("button");
    card.className = "pf-pet-card"; card.id = "pfPetCard"; card.type = "button";
    card.setAttribute("aria-label", "Abrir os pets e trocar o pet equipado");
    fillProfileCard(card);
    card.addEventListener("click", function(){
      if (window.__closeProfile) window.__closeProfile();
      openPets();
    });
    scroll.insertBefore(card, scroll.children[1] || null);
    injecting = false;
  }
  new MutationObserver(inject).observe(scroll, { childList:true });
})();

/* ---------- ações ---------- */
$("petFeedBtn").addEventListener("click", function(){
  var pet = PETS[selIdx], pr = prog[pet.id], max = MAX_LV[pet.rarity];
  if (!unlocked(pet) || pr.lv >= max || essencia < FEED_COST) return;
  essencia -= FEED_COST; pr.xp += FEED_XP;
  var up = false;
  while (pr.lv < max && pr.xp >= xpNeed(pr.lv)){ pr.xp -= xpNeed(pr.lv); pr.lv++; up = true; }
  if (pr.lv >= max) pr.xp = 0;
  syncEssencia(); syncLevel(pet); renderGrid(); select(selIdx); syncEquipped();
  toast(up ? "▲ " + pet.name + " subiu para o nível " + pr.lv + "!"
           : pet.name + " adorou! +" + FEED_XP + " XP (" + pr.xp + "/" + xpNeed(pr.lv) + ")");
  if (up) castAbility(true);
});
$("petEquipBtn").addEventListener("click", function(){
  var pet = PETS[selIdx];
  if (!unlocked(pet) || pet.id === equippedId) return;
  equippedId = pet.id;
  renderGrid(); select(selIdx); syncEquipped();
  toast(pet.name + " equipado! Ele fica ao lado do seu avatar e entra na batalha ao lado do Rei.");
});
$("petEquippedCard").addEventListener("click", function(){
  PETS.forEach(function(p, i){ if (p.id === equippedId) select(i); });
  $("petScroll").scrollTo({ top:0, behavior:"smooth" });
});
$("petPrev").addEventListener("click", function(){ select(selIdx - 1); });
$("petNext").addEventListener("click", function(){ select(selIdx + 1); });
var spinBtn = $("petSpinBtn");
spinBtn.addEventListener("click", function(){
  autoSpin = !autoSpin;
  spinBtn.classList.toggle("on", autoSpin);
  spinBtn.setAttribute("aria-pressed", String(autoSpin));
});

/* habilidade: efeito no palco + recarga (na batalha vale pet.cd) */
function castAbility(free){
  var pet = PETS[selIdx];
  if (!has3D || fx || (!free && performance.now() < cooldownUntil)) return;
  var color = new THREE.Color(ROLE[pet.role]);
  if (pet.id === "dragao" || pet.id === "fenix") color = new THREE.Color(0xff7a2e);
  if (pet.id === "axolote" || pet.id === "unicornio") color = new THREE.Color(0xff7ab8);
  if (pet.id === "coruja" || pet.id === "raposa") color = new THREE.Color(0xc084fc);
  var g = new THREE.Group(); scene.add(g);
  var parts = [];
  for (var i = 0; i < 26; i++){
    var m = new THREE.Mesh(SPH, new THREE.MeshBasicMaterial({ color:color, transparent:true, opacity:0.95 }));
    var a = Math.random() * Math.PI * 2, r = 0.25 + Math.random() * 0.55;
    m.position.set(Math.cos(a) * r, 0.5 + Math.random() * 1.5, Math.sin(a) * r);
    var s = 0.05 + Math.random() * 0.09; m.scale.set(s, s, s);
    g.add(m);
    parts.push({ m:m, vx:Math.cos(a) * (0.7 + Math.random()), vy:1.4 + Math.random() * 1.6,
                 vz:Math.sin(a) * (0.7 + Math.random()), s:s });
  }
  var ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 10, 44),
    new THREE.MeshBasicMaterial({ color:color, transparent:true, opacity:0.9 }));
  ring.rotation.x = Math.PI/2; ring.position.y = 0.35; g.add(ring);
  var special = null;
  if (pet.role === "Defesa"){
    special = new THREE.Mesh(new THREE.SphereGeometry(1.45, 26, 18),
      new THREE.MeshBasicMaterial({ color:color, transparent:true, opacity:0.18, depthWrite:false, side:THREE.DoubleSide }));
    special.position.y = 1.25; g.add(special);
  } else if (pet.role === "Ataque"){
    special = new THREE.Mesh(SPH, new THREE.MeshBasicMaterial({ color:0xffa02e, transparent:true, opacity:0.95 }));
    special.scale.set(0.3, 0.3, 0.3); special.position.set(0, 1.6, 0.7); g.add(special);
    var core = new THREE.Mesh(SPH, new THREE.MeshBasicMaterial({ color:0xffe9a0 }));
    core.scale.set(0.55, 0.55, 0.55); special.add(core);
  }
  fx = { g:g, parts:parts, ring:ring, special:special, role:pet.role, t0:performance.now() };
  if (free) return;
  var testCd = Math.min(pet.cd, 4);
  cooldownUntil = performance.now() + testCd * 1000;
  var ab = $("petAbilityBtn");
  ab.disabled = true;
  cdTimer = setInterval(function(){
    var left = Math.ceil((cooldownUntil - performance.now()) / 1000);
    if (left <= 0){
      clearInterval(cdTimer); cdTimer = null;
      ab.disabled = false; ab.textContent = "Testar: " + PETS[selIdx].ab;
    } else ab.textContent = "Recarregando... " + left + "s (na batalha: " + pet.cd + "s)";
  }, 200);
}
$("petAbilityBtn").addEventListener("click", function(){ castAbility(false); });

/* arrastar para girar */
(function drag(){
  var stage = $("petStage"), dragging = false, lastX = 0, lastY = 0;
  stage.addEventListener("pointerdown", function(e){
    if (e.target.closest && e.target.closest(".pet-arrow")) return;
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    try { stage.setPointerCapture(e.pointerId); } catch(_){}
  });
  stage.addEventListener("pointermove", function(e){
    if (!dragging) return;
    targetRotY += (e.clientX - lastX) * 0.012;
    targetRotX = Math.max(-0.35, Math.min(0.45, targetRotX + (e.clientY - lastY) * 0.006));
    lastX = e.clientX; lastY = e.clientY; lastDrag = performance.now();
  });
  ["pointerup","pointercancel"].forEach(function(ev){
    stage.addEventListener(ev, function(){ dragging = false; lastDrag = performance.now(); });
  });
  drag.isDragging = function(){ return dragging; };
  window.__petDragging = drag.isDragging;
})();

/* animação só com a aba aberta (não pesa no lobby) */
var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var rafId = null, startT = performance.now();
function animate(){
  rafId = requestAnimationFrame(animate);
  if (!has3D) return;
  var now = performance.now(), t = (now - startT) / 1000;
  if (autoSpin && !(window.__petDragging && window.__petDragging()) && now - lastDrag > 1800 && !reduced)
    targetRotY += 0.008;
  rotY += (targetRotY - rotY) * 0.12; rotX += (targetRotX - rotX) * 0.12;
  holder.rotation.y = rotY; holder.rotation.x = rotX;
  var jump = 0, squash = 1;
  if (fx){
    var ft = (now - fx.t0) / 1150;
    if (ft >= 1){ scene.remove(fx.g); fx = null; }
    else {
      jump = Math.sin(ft * Math.PI) * 0.55;
      squash = 1 + Math.sin(ft * Math.PI * 2) * 0.08;
      fx.parts.forEach(function(pt){
        pt.m.position.x += pt.vx * 0.016; pt.m.position.y += pt.vy * 0.016; pt.m.position.z += pt.vz * 0.016;
        pt.vy -= 0.012;
        pt.m.material.opacity = 0.95 * (1 - ft);
        var sc = pt.s * (1 - ft * 0.5); pt.m.scale.set(sc, sc, sc);
      });
      var rs = 0.6 + ft * 1.7; fx.ring.scale.set(rs, rs, 1);
      fx.ring.material.opacity = 0.9 * (1 - ft);
      fx.ring.position.y = 0.35 + ft * 0.9;
      if (fx.special){
        if (fx.role === "Defesa"){
          fx.special.material.opacity = 0.2 * Math.sin(ft * Math.PI);
          var ss = 0.7 + Math.sin(ft * Math.PI) * 0.35; fx.special.scale.set(ss, ss, ss);
        } else {
          fx.special.position.z = 0.7 + ft * 3.4;
          fx.special.position.y = 1.6 + Math.sin(ft * Math.PI) * 0.5;
          fx.special.material.opacity = 0.95 * (1 - ft * ft);
        }
      }
    }
  }
  var bob = reduced ? 0 : Math.abs(Math.sin(t * 3.2)) * 0.09;
  holder.position.y = 0.08 + bob + jump;
  var breathe = reduced ? 1 : 1 + Math.sin(t * 2.4) * 0.018;
  holder.scale.set(squash * breathe, (2 - squash) * breathe, squash * breathe);
  var sh = Math.max(0.4, 1 - (bob + jump) * 0.45);
  shadow.scale.set(sh, sh, 1);
  shadow.material.opacity = Math.max(0.12, 0.42 - (bob + jump) * 0.25);
  if (current && current.userData.flap){
    current.userData.flap.forEach(function(f){
      f.m.rotation.z = f.s * (f.base + (reduced ? 0 : Math.sin(t * 5) * 0.16) + (fx ? 0.35 : 0));
    });
  }
  renderer.render(scene, camera);
}

/* ---------- abrir / fechar / navegar ---------- */
var petsEl = $("pets");
function closeOthers(){
  ["__closeTrail","__closeCollection","__closeCampaign","__closeShop","__closeEvents","__closeProfile","__closePasse"]
    .forEach(function(k){ if (window[k]) window[k](); });
}
function openPets(){
  closeOthers();
  renderGrid(); select(selIdx); syncEssencia(); syncEquipped();
  petsEl.classList.add("open");
  petsEl.setAttribute("aria-hidden", "false");
  document.body.classList.add("pets-open");
  resizeStage();
  if (has3D && rafId === null) animate();
  $("petBack").focus({ preventScroll:true });
}
function closePets(){
  petsEl.classList.remove("open");
  petsEl.setAttribute("aria-hidden", "true");
  document.body.classList.remove("pets-open");
  if (rafId !== null){ cancelAnimationFrame(rafId); rafId = null; }
}
document.querySelectorAll(".nav-pets").forEach(function(b){
  b.addEventListener("click", openPets);
});
$("petBack").addEventListener("click", closePets);
$("petNavInicio").addEventListener("click", closePets);
$("petNavColecao").addEventListener("click", function(){
  closePets(); if (window.__openCollection) window.__openCollection("cartas");
});
$("petNavCampanha").addEventListener("click", function(){
  closePets(); if (window.__openCampaign) window.__openCampaign();
});
$("petNavLoja").addEventListener("click", function(){
  closePets(); if (window.__openShop) window.__openShop();
});
$("petNavPerfil").addEventListener("click", function(){
  closePets(); if (window.__openProfile) window.__openProfile();
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape" && petsEl.classList.contains("open")) closePets();
});

/* desbloqueio ao subir de arena */
var knownUnlocked = {};
PETS.forEach(function(p){ knownUnlocked[p.id] = unlocked(p); });
if (window.__onTrophies) window.__onTrophies(function(){
  var novos = PETS.filter(function(p){ return unlocked(p) && !knownUnlocked[p.id]; });
  PETS.forEach(function(p){ knownUnlocked[p.id] = unlocked(p); });
  if (novos.length)
    toast("Novo pet desbloqueado: " + novos.map(function(p){ return fullName(p); }).join(", ") +
          "! Equipe na aba Pets.");
  if (petsEl.classList.contains("open")){ renderGrid(); select(selIdx); }
});

/* essência de baús e missões */
window.__addEssencia = function(n){
  essencia += Math.max(0, Math.round(n) || 0);
  syncEssencia();
  if (petsEl.classList.contains("open")) syncLevel(PETS[selIdx]);
  return essencia;
};
window.__essencia = function(){ return essencia; };

/* lógica pronta para ligar na batalha: pet ao lado do Rei,
   habilidade automática a cada recarga, sem gastar Mana Sakura */
window.__equippedPet = function(){
  var pet = petById(equippedId);
  return { id:pet.id, nome:pet.name, especie:pet.species, raridade:pet.rarity,
           funcao:pet.role, habilidade:pet.ab, recarga:pet.cd, nivel:prog[pet.id].lv, icone:pet.icon };
};
window.__petBattle = function(){
  var pet = petById(equippedId), pr = prog[pet.id];
  return {
    pet: pet.id, nome: pet.name, especie: pet.species, raridade: pet.rarity,
    funcao: pet.role, nivel: pr.lv, nivelMax: MAX_LV[pet.rarity], icone: pet.icon,
    posicao: "ao lado do Rei", automatica: true, energia: 0,
    habilidade: pet.ab, descricao: pet.desc, recargaSegundos: pet.cd,
    atributos: { Poder:effStat(pet,"Poder"), Defesa:effStat(pet,"Defesa"),
                 Velocidade:effStat(pet,"Velocidade") }
  };
};
/* modelo 3D do pet equipado para a batalha (mesmo buildPet do palco):
   canvas pequeno ao lado do Rei, balançando e batendo as asas; o salto
   marca o disparo da habilidade. Retorna null sem WebGL (cai no ícone). */
window.__mountBattlePet = function(canvas){
  if (!has3D) return null;
  var r = new THREE.WebGLRenderer({canvas:canvas, antialias:!window.LOWEND, alpha:true});
  r.setPixelRatio(1);
  r.setSize(128, 128, false);
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.12;
  var sc = new THREE.Scene();
  var cam = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
  cam.position.set(0, 1.6, 5.0); cam.lookAt(0, 1.05, 0);
  sc.add(new THREE.HemisphereLight(0xffe3f4, 0x3a2168, 0.95));
  var key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(3.5, 6, 4.5); sc.add(key);
  var rim = new THREE.DirectionalLight(0xff7ab8, 1.1); rim.position.set(-4, 3, -3.5); sc.add(rim);
  var fill = new THREE.DirectionalLight(0x9ec7ff, 0.5); fill.position.set(-3, 2, 4); sc.add(fill);
  /* sem disco de sombra embaixo do pet na arena (parecia plataforma) */
  var hold = new THREE.Group(); hold.position.y = 0.08; sc.add(hold);
  var pet = buildPet(equippedId); hold.add(pet);
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return {
    frame: function(t, castAt){
      var jump = 0, squash = 1, ft = (t - castAt) / 1.15;
      if (ft >= 0 && ft < 1){ jump = Math.sin(ft * Math.PI) * 0.55;
        squash = 1 + Math.sin(ft * Math.PI * 2) * 0.08; }
      var bob = reduced ? 0 : Math.abs(Math.sin(t * 3.2)) * 0.09;
      hold.position.y = 0.08 + bob + jump;
      /* pet ao lado do Rei (o dragonzinho incluso) virado para o inimigo,
         de costas para o jogador, igual aos personagens das torres dele:
         vê-se só as costas, as asas e a cauda, nunca o rostinho.
         Fixo nessa direção, sem rotacionar; só balança e bate as asas. */
      hold.rotation.y = Math.PI;
      var breathe = reduced ? 1 : 1 + Math.sin(t * 2.4) * 0.018;
      hold.scale.set(squash * breathe, (2 - squash) * breathe, squash * breathe);
      if (pet.userData.flap) pet.userData.flap.forEach(function(f){
        f.m.rotation.z = f.s * (f.base + (reduced ? 0 : Math.sin(t * 5) * 0.16) + (jump > 0 ? 0.35 : 0));
      });
      r.render(sc, cam);
    },
    dispose: function(){ try{ r.dispose(); r.forceContextLoss(); }catch(e){} }
  };
};
window.__openPets = openPets;
window.__closePets = closePets;

/* save: Essência, pet equipado e nível de cada pet */
if (window.__SAVE) window.__SAVE.register("pets", {
  get: function(){
    var p = {};
    PETS.forEach(function(x){ p[x.id] = [prog[x.id].lv, prog[x.id].xp]; });
    return { e:essencia, q:equippedId, p:p };
  },
  set: function(d){
    var U = window.__SAVE.util;
    essencia = Math.round(U.num(d.e, 0, 0, 1e12));
    if (U.isObj(d.p)) PETS.forEach(function(x){
      var e = d.p[x.id];
      if (!Array.isArray(e)) return;
      prog[x.id] = { lv:Math.round(U.num(e[0], 1, 1, MAX_LV[x.rarity] || 1)),
        xp:Math.round(U.num(e[1], 0, 0, 1e12)) };
    });
    var eq = typeof d.q === "string" ? petById(d.q) : null;
    equippedId = (eq && unlocked(eq)) ? eq.id : "gato";
    PETS.forEach(function(p, i){
      knownUnlocked[p.id] = unlocked(p);
      if (p.id === equippedId) selIdx = i;
    });
    renderGrid(); select(selIdx); syncEssencia(); syncEquipped();
  }
}, 80);

init3D();
renderGrid();
select(selIdx);
syncEssencia();
syncEquipped();
})();
