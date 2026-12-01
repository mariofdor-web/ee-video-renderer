import { useMemo } from 'react';
import {
  AbsoluteFill, Audio, useCurrentFrame, useVideoConfig,
  interpolate, Sequence, Easing, random, spring,
} from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { loadFont as loadRoboto } from '@remotion/google-fonts/Roboto';

const { fontFamily: ROBOTO } = loadRoboto('normal', { weights: ['700','900'], subsets: ['latin'] });

const C = { negro:'#0a0a0a', verde:'#B8F259', lima:'#E1FD6D', naranja:'#FE883C', gris:'#E0E0E0', blanco:'#FFFFFF', rojo:'#EA0A0A' };
const CL = { extrapolateLeft:'clamp', extrapolateRight:'clamp' };
const EO = (e) => ({ ...CL, easing: e });

const LOGO_B64 = 'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4NCjxzdmcgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NCA0NC4xIj4NCjxwYXRoIGZpbGw9IiMxNDE0MTQiIGQ9Ik0yMC4zLDQzLjhjMCwwLjItMC4xLDAuMy0wLjQsMC4zSDAuNEMwLjEsNDQuMSwwLDQ0LDAsNDMuOGMwLTAuMiwwLjEtMC4yLDAuNC0wLjJoMS44YzAuMywwLDAuNS0wLjcsMC41LTJWMTEuN2MwLTEuMy0wLjItMi0wLjUtMkgwLjRDMC4xLDkuNywwLDkuNywwLDkuNWMwLTAuMiwwLjEtMC4zLDAuNC0wLjNoMThjMC4zLDAsMC40LDAuMSwwLjQsMC4zdjEwLjZjMCwwLjMtMC4xLDAuNC0wLjQsMC40Yy0wLjIsMC0wLjMtMC4xLTAuMy0wLjR2LTAuN2MwLjEtMi4zLTAuNS00LjUtMS41LTYuNWMtMC45LTEuOS0yLjktMy4xLTUtMy4xSDguNEM4LjEsOS44LDgsOS45LDgsMTB2MTUuM2MwLDAuMiwwLjEsMC4yLDAuNCwwLjJoMS43YzEuMSwwLDIuMi0wLjYsMi44LTEuNmMwLjgtMSwxLjItMi4zLDEuMS0zLjZ2LTAuNWMwLTAuMiwwLjEtMC40LDAuMy0wLjRjMC4yLDAsMC4zLDAuMSwwLjMsMC40djExLjljMCwwLjMtMC4xLDAuNC0wLjMsMC40Yy0wLjIsMC0wLjQtMC4xLTAuNC0wLjN2LTAuNmMwLTEuMy0wLjQtMi42LTEuMS0zLjdjLTAuNi0xLTEuNi0xLjYtMi44LTEuNkg4LjRjLTAuMywwLTAuNSwwLjEtMC41LDAuM3YxNi45YzAsMC4yLDAuMSwwLjIsMC40LDAuMmgyLjljMi44LDAuMSw1LjUtMS40LDYuOC00YzEtMS45LDEuNi00LDEuNS02LjF2LTAuNmMwLTAuMywwLjEtMC40LDAuNC0wLjRzMC40LDAuMSwwLjQsMC40TDIwLjMsNDMuOHoiLz4NCjxwYXRoIGZpbGw9IiMxNDE0MTQiIGQ9Ik00NCw0My44YzAsMC4yLTAuMSwwLjMtMC40LDAuM0gyNGMtMC4zLDAtMC40LTAuMS0wLjQtMC4zYzAtMC4yLDAuMS0wLjIsMC40LTAuMmgxLjhjMC4zLDAsMC41LTAuNywwLjUtMlYxMS43YzAtMS4zLTAuMi0yLTAuNS0ySDI0Yy0wLjMsMC0wLjQtMC4xLTAuNC0wLjJjMC0wLjIsMC4xLTAuMywwLjQtMC4zaDE4YzAuMywwLDAuNCwwLjEsMC40LDAuM3YxMC42YzAsMC4zLTAuMSwwLjQtMC40LDAuNGMtMC4yLDAtMC4zLTAuMS0wLjMtMC40di0wLjdjMC4xLTIuMy0wLjUtNC41LTEuNS02LjVjLTAuOS0xLjktMi45LTMuMS01LTMuMWgtMy4xYy0wLjMsMC0wLjUsMC4xLTAuNSwwLjJ2MTUuM2MwLDAuMiwwLjEsMC4yLDAuNCwwLjJoMS43YzEuMSwwLDIuMi0wLjYsMi44LTEuNmMwLjgtMSwxLjItMi4zLDEuMS0zLjZ2LTAuNWMwLTAuMiwwLjEtMC40LDAuMy0wLjRjMC4yLDAsMC4zLDAuMSwwLjMsMC40djExLjljMCwwLjMtMC4xLDAuNC0wLjMsMC40Yy0wLjIsMC0wLjQtMC4xLTAuNC0wLjN2LTAuNmMwLTEuMy0wLjQtMi42LTEuMS0zLjdjLTAuNi0xLTEuNi0xLjYtMi44LTEuNmgtMS43Yy0wLjMsMC0wLjUsMC4xLTAuNSwwLjN2MTYuOWMwLDAuMiwwLjEsMC4yLDAuNCwwLjJoMi45YzIuOCwwLjEsNS41LTEuNCw2LjgtNGMxLTEuOSwxLjYtNCwxLjUtNi4xdi0wLjZjMC0wLjMsMC4xLTAuNCwwLjQtMC40czAuNCwwLjEsMC40LDAuNEw0NCw0My44eiIvPg0KPHJlY3QgZmlsbD0iI0VBMEEwQSIgd2lkdGg9IjQ0IiBoZWlnaHQ9IjUuNiIvPg0KPC9zdmc+DQo=';

// ─── Ease functions ───────────────────────────────────────────────────────
const easesFn = {
  suave:  (t) => t < 0.5 ? 2*t*t : -1+(4-2*t)*t,
  golpe:  (t) => 1 - Math.pow(1-t, 4),
  lineal: (t) => t,
};

// ─── Atmósferas ───────────────────────────────────────────────────────────
const ATMOSFERAS = {
  // Atardecer: naranja cálido y luminoso
  atardecer: { fondo: 0xe8742a, niebla: 0xc05818, luz1: { col: 0xffaa44, int: 3,   pos: [-10,10,-10] }, luz2: { col: 0xff8844, int: 1.5, pos: [8,3,8]  }, suelo: 0x555555, cielo1: 0xf4822a, cielo2: 0xc04880 },
  // Noche: azul medio — no muy oscuro
  noche:     { fondo: 0x1a2a4a, niebla: 0x0f1a30, luz1: { col: 0x6688cc, int: 2.5, pos: [-8, 8,-12] }, luz2: { col: 0xaaccff, int: 1,   pos: [6,2,6]  }, suelo: 0x2a2a3a, cielo1: 0x1a2a4a, cielo2: 0x0f1a38 },
  // Tormenta: gris azulado con suficiente luminosidad
  tormenta:  { fondo: 0x5a6a7a, niebla: 0x48585a, luz1: { col: 0xaabbcc, int: 2.5, pos: [-6,10,-8]  }, luz2: { col: 0xddeeff, int: 1.2, pos: [10,2,4] }, suelo: 0x3a4050, cielo1: 0x5a6a7a, cielo2: 0x3a4a58 },
  // Neon: azul-verde vibrante, no negro
  neon:      { fondo: 0x0a2a1a, niebla: 0x0a2010, luz1: { col: 0x44ff88, int: 3,   pos: [0, 8, 0]   }, luz2: { col: 0x22ffaa, int: 1.5, pos: [8,2,8]  }, suelo: 0x102010, cielo1: 0x0a2a1a, cielo2: 0x051510 },
  // Mediodía: celeste brillante
  mediodia:  { fondo: 0x5ab8e8, niebla: 0x80cce8, luz1: { col: 0xffffff, int: 4,   pos: [0,20, 0]   }, luz2: { col: 0xffdd88, int: 1.5, pos: [-8,4,8] }, suelo: 0x686868, cielo1: 0x5ab8e8, cielo2: 0x3a9ad0 },
};

// ─── Encuadres específicos por escena ─────────────────────────────────────
// Encuadres más cerca — objetos deben llenar el plano
// Encuadres sin primerísimos planos — mínimo z:8 para que nada quede cortado
const ENCUADRES_POR_ESCENA = [
  // Escena 0: protagonista centrado
  [
    { p:[0,3,14],   l:[0,0,0],    ease:'suave'  }, // general
    { p:[-5,1,10],  l:[-1,0,0],   ease:'golpe'  }, // lateral izq
    { p:[5,2,11],   l:[0,0,0],    ease:'lineal' }, // lateral der
  ],
  // Escena 1
  [
    { p:[0,3,14],   l:[0,0,0],    ease:'suave'  }, // general
    { p:[0,8,8],    l:[0,0,0],    ease:'suave'  }, // aérea suave
    { p:[-5,1,10],  l:[-2,-1,0],  ease:'golpe'  }, // lateral bajo
  ],
  // Escena 2
  [
    { p:[0,3,14],   l:[0,0,0],    ease:'golpe'  }, // general
    { p:[5,1,10],   l:[2,-1,0],   ease:'lineal' }, // lateral der bajo
    { p:[-4,4,10],  l:[0,0,0],    ease:'golpe'  }, // diagonal alto
  ],
  // Escena 3
  [
    { p:[0,3,16],   l:[0,1,0],    ease:'suave'  }, // general más lejos
    { p:[0,10,8],   l:[0,0,0],    ease:'suave'  }, // aérea
    { p:[-5,1,10],  l:[-2,-1,0],  ease:'golpe'  }, // lateral
  ],
];

// ─── Cámara: posición en frame dado ──────────────────────────────────────
// Traduce el movimiento perpetuo del HTML a función determinista de frame.
// easedT: 0→1 según el ease del encuadre actual
// drift: oscilación sinusoidal de baja frecuencia que nunca llega a cero
function camaraPos(encDef, f, durFrames) {
  const easeFn = easesFn[encDef.ease] || easesFn.suave;
  const t = Math.min(f / Math.max(1, durFrames), 1);
  const easedT = easeFn(t);

  // Posición interpolada desde el encuadre anterior (simplificado: desde detrás)
  const px = encDef.p[0], py = encDef.p[1], pz = encDef.p[2];
  // Drift perpetuo: movimiento residual en la dirección de llegada
  // Se desacelera con (1 - easedT)^2 pero nunca llega a cero porque añadimos sin()
  const driftAmp = 0.18;
  const driftFreq = 0.018; // ~0.5 ciclos en 180 frames (6s)
  const drift = driftAmp * (Math.sin(f * driftFreq) + Math.sin(f * driftFreq * 0.6 + 1.2));

  // La cámara llega a destino con el ease pero sigue moviéndose
  const arrivedT = Math.pow(easedT, 0.7); // llega más rápido pero con residual
  return {
    x: px + drift * (1 - py * 0.01),
    y: py + drift * 0.3,
    z: pz + drift * 0.5 + (1 - arrivedT) * 8,
  };
}

function camaraLook(encDef, f, durFrames) {
  const lx = encDef.l[0], ly = encDef.l[1], lz = encDef.l[2];
  const drift = 0.06 * Math.sin(f * 0.012 + 0.5);
  return { x: lx + drift, y: ly + drift * 0.3, z: lz };
}

// ─── Objetos 3D ───────────────────────────────────────────────────────────
const hexCol = (h) => {
  const s = String(h||'#888888').replace('#','');
  const v = s.padEnd(6,'0').slice(0,6);
  const r = parseInt(v.slice(0,2),16)/255;
  const g = parseInt(v.slice(2,4),16)/255;
  const b = parseInt(v.slice(4,6),16)/255;
  return new THREE.Color(r,g,b);
};

// Materiales reutilizables por color
const matStd  = (col, rough=0.7, metal=0) => new THREE.MeshStandardMaterial({ color: hexCol(col), roughness: rough, metalness: metal });
const matBasic = (col, op=1) => new THREE.MeshBasicMaterial({ color: hexCol(col), transparent: op<1, opacity: op });

function buildCamion(scene, col) {
  const g = new THREE.Group();
  const cajaMat = matStd('#d0c8b8', 0.7);
  const cabMat  = matStd(col, 0.5, 0.2);
  const negro   = matStd('#111111', 1);
  const intM    = new THREE.MeshStandardMaterial({ color: hexCol('#040402'), side: THREE.BackSide });
  const vidrio  = matStd('#3a4a60', 0.3, 0.5);

  const caja = new THREE.Mesh(new THREE.BoxGeometry(7,3.2,3.6), cajaMat);
  caja.position.set(-1.5,0.4,0); caja.castShadow=true; g.add(caja);
  const interior = new THREE.Mesh(new THREE.BoxGeometry(6.6,2.8,3.2), intM);
  interior.position.set(-1.5,0.4,0); g.add(interior);

  // Cruz blanca
  const cruMat = matBasic('#ffffff');
  const cv = new THREE.Mesh(new THREE.BoxGeometry(0.15,1.2,0.08), cruMat);
  cv.position.set(-1.5,0.4,1.86); g.add(cv);
  const ch = new THREE.Mesh(new THREE.BoxGeometry(1.2,0.15,0.08), cruMat);
  ch.position.set(-1.5,0.4,1.86); g.add(ch);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(3,3.2,3.6), cabMat);
  cab.position.set(3.5,0.3,0); cab.castShadow=true; g.add(cab);
  const para = new THREE.Mesh(new THREE.BoxGeometry(0.1,1.8,2.8), vidrio);
  para.position.set(5.05,0.6,0); g.add(para);
  const ch2 = new THREE.Mesh(new THREE.BoxGeometry(10,0.5,3.2), negro);
  ch2.position.set(0,-1.4,0); g.add(ch2);

  const rGeo = new THREE.CylinderGeometry(0.85,0.85,0.5,14);
  [[-3,1.7],[-3,-1.7],[0,1.7],[0,-1.7],[3.5,1.7],[3.5,-1.7]].forEach(([x,z])=>{
    const r = new THREE.Mesh(rGeo, negro);
    r.rotation.z=Math.PI/2; r.position.set(x,-1.65,z); g.add(r);
  });
  // Faro
  const farMat = matBasic('#fff4c4');
  [[5.05,-0.4,0.8],[5.05,-0.4,-0.8]].forEach(([x,y,z])=>{
    const f2 = new THREE.Mesh(new THREE.BoxGeometry(0.1,0.4,0.4), farMat);
    f2.position.set(x,y,z); g.add(f2);
  });
  g.position.set(2,0,0);
  scene.add(g);
  return g;
}

function buildPersonas(scene, n, acento) {
  const cols = ['#EA0A0A','#2f7ac7','#f2c230',C.verde,'#d64f8c',C.naranja,'#aaaaaa'];
  const pieles = ['#6b3a24','#7a4a2a','#5a2e18','#8a5a3a','#4a2010'];
  const alturas = [1.1,1.0,1.15,0.95,1.05,0.65,1.1,1.0];
  const g = new THREE.Group();
  for (let i=0; i<Math.min(n,8); i++) {
    const pg = new THREE.Group();
    const h = alturas[i%alturas.length];
    const an = h<0.8 ? 0.20 : 0.30;
    const mat = matStd(cols[i%cols.length], 0.8);
    const piel = matStd(pieles[i%pieles.length], 0.9);
    const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(an,an*0.85,h*1.1,8), mat);
    cuerpo.position.set(0,0,0); cuerpo.castShadow=true; pg.add(cuerpo);
    const cabR = h<0.8 ? 0.21 : 0.27;
    const cab = new THREE.Mesh(new THREE.SphereGeometry(cabR,8,8), piel);
    cab.position.set(0,h*0.55+cabR,0); pg.add(cab);
    const pAlt = h*0.85;
    const p1 = new THREE.Mesh(new THREE.CylinderGeometry(an*0.32,an*0.28,pAlt,6), piel);
    p1.position.set(-an*0.45,-(h*0.55+pAlt*0.5),0); pg.add(p1);
    const p2 = new THREE.Mesh(new THREE.CylinderGeometry(an*0.32,an*0.28,pAlt,6), piel);
    p2.position.set(an*0.45,-(h*0.55+pAlt*0.5),0); pg.add(p2);
    // Niño al lado de la persona 4
    if (i===4) {
      const nino = new THREE.Group();
      const nMat = matStd(cols[(i+2)%cols.length], 0.8);
      const nc = new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.17,0.65,8), nMat);
      nc.position.set(0,0,0); nino.add(nc);
      const nh = new THREE.Mesh(new THREE.SphereGeometry(0.18,8,8), piel);
      nh.position.set(0,0.55,0); nino.add(nh);
      const np1 = new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,0.5,6), piel);
      np1.position.set(-0.09,-0.57,0); nino.add(np1);
      const np2 = new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,0.5,6), piel);
      np2.position.set(0.09,-0.57,0); nino.add(np2);
      nino.position.set(-0.9,-0.25,0.3);
      pg.add(nino);
    }
    const profZ = (i%2)*0.5 + (i%3)*0.18;
    pg.position.set(-6+i*1.5,-1.6+h*0.05*-1,profZ);
    pg.rotation.y = -0.06*(i%3);
    g.add(pg);
  }
  scene.add(g);
  return g;
}

function buildCaja(scene, col) {
  const g = new THREE.Group();
  const bMat = matStd('#2a3533', 0.6, 0.3);
  const edgeMat = matBasic(col, 0.7);
  const intM = new THREE.MeshStandardMaterial({ color:hexCol('#040c0a'), side:THREE.BackSide });
  const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(5,4,4), bMat);
  cuerpo.position.set(0,0,0); cuerpo.castShadow=true; g.add(cuerpo);
  const interior = new THREE.Mesh(new THREE.BoxGeometry(4.6,3.6,3.6), intM);
  interior.position.set(0,0,0); g.add(interior);
  const eGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(5.1,4.1,4.1));
  g.add(new THREE.LineSegments(eGeo, new THREE.LineBasicMaterial({ color:hexCol(col), opacity:0.7, transparent:true })));
  const cruMat = matBasic(col);
  const cv = new THREE.Mesh(new THREE.BoxGeometry(0.15,1.4,0.1), cruMat);
  cv.position.set(0,0,2.06); g.add(cv);
  const ch = new THREE.Mesh(new THREE.BoxGeometry(1.4,0.15,0.1), cruMat);
  ch.position.set(0,0,2.06); g.add(ch);
  // Tapa abierta
  const tapa = new THREE.Mesh(new THREE.BoxGeometry(5,0.15,4), bMat);
  tapa.position.set(0,2.3,-2.6); tapa.rotation.x=-Math.PI/3; g.add(tapa);
  scene.add(g);
  return g;
}

function buildMonedas(scene, n, col) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color:hexCol(col), metalness:0.8, roughness:0.2 });
  for (let i=0; i<Math.min(n,5); i++) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.8,0.8,0.15,16), mat);
    m.position.set(i*1.1-n*0.55,-2.5+i*0.3,i*0.25);
    m.rotation.x=0.2+i*0.15; m.rotation.z=i*0.08;
    g.add(m);
  }
  g.position.set(-8,0,0);
  scene.add(g);
  return g;
}

function buildGrafico(scene, col) {
  const g = new THREE.Group();
  const alturas = [4.5,3.8,3.0,2.2,1.4];
  alturas.forEach((h,i)=>{
    const isRed = i>1;
    const bMat = matStd(isRed?col:'#444444', 0.6);
    if (isRed) bMat.emissive=hexCol(col); bMat.emissiveIntensity=isRed?0.3:0;
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.9,h,0.9), bMat);
    bar.position.set(-4+i*2,h/2-3,0); bar.castShadow=true; g.add(bar);
  });
  // Flecha hacia abajo
  const fMat = matStd(col, 0.4, 0.2);
  const fBody = new THREE.Mesh(new THREE.BoxGeometry(0.3,3,0.3), fMat);
  fBody.position.set(5.5,-0.5,0); g.add(fBody);
  const fHead = new THREE.Mesh(new THREE.ConeGeometry(0.6,1,4), fMat);
  fHead.position.set(5.5,-2.5,0); fHead.rotation.z=Math.PI; g.add(fHead);
  scene.add(g);
  return g;
}

function buildEdificio(scene, col) {
  const g = new THREE.Group();
  const eMat = matStd(col, 0.9);
  const eRoto = matStd('#1a1a1a', 1);
  const edif = new THREE.Mesh(new THREE.BoxGeometry(4,8,3), eMat);
  edif.position.set(0,1,0); edif.castShadow=true; g.add(edif);
  const roto = new THREE.Mesh(new THREE.BoxGeometry(4,3,3), eRoto);
  roto.position.set(0,6.5,0); roto.rotation.z=0.3; g.add(roto);
  // Ventanas
  const vMat = new THREE.MeshBasicMaterial({ color:hexCol('#ffe8a0'), transparent:true, opacity:0.6 });
  const vOff = [[-1,2],[1,2],[-1,0],[1,0],[-1,-2]];
  vOff.forEach(([wx,wy])=>{
    const v = new THREE.Mesh(new THREE.BoxGeometry(0.6,0.8,0.1), vMat);
    v.position.set(wx,wy,1.56); g.add(v);
  });
  // Escombros
  [[-2,-2.5,1],[2,-2.5,-1],[-1,-2.5,-1],[3,-2.5,0]].forEach(([x,y,z])=>{
    const e = new THREE.Mesh(new THREE.BoxGeometry(0.8+random(`esc-w-${x}-${z}`)*0.4,0.5,0.8), eRoto);
    e.position.set(x,y,z); e.rotation.y=random(`esc-r-${x}-${z}`)*Math.PI; g.add(e);
  });
  scene.add(g);
  return g;
}

function buildLlamas(scene, n, col) {
  const g = new THREE.Group();
  for (let i=0; i<Math.min(n,5); i++) {
    const lMat = new THREE.MeshStandardMaterial({
      color: hexCol(i%2===0?'#EA0A0A':C.naranja),
      emissive: hexCol(i%2===0?'#880000':'#883300'),
      emissiveIntensity:1, transparent:true, opacity:0.85
    });
    const ll = new THREE.Mesh(new THREE.ConeGeometry(0.4+i*0.1,1.5+i*0.3,6), lMat);
    ll.position.set(i*1.4-n*0.7,-2+0.75+i*0.15,i*0.2); g.add(ll);
  }
  g.position.set(-8,0,0);
  scene.add(g);
  return g;
}

// ─── CATÁLOGO DE MÓDULOS ──────────────────────────────────────────────────
const MODULOS = {

  // ── PERSONAS Y SOCIEDAD ──────────────────────────────────────────────
  persona: (sc, col, x=0, y=0, z=0) => {
    const g=new THREE.Group(); g.position.set(x,y,z);
    const mat=matStd(col,0.8), piel=matStd('#6b3a24',0.9);
    const corps=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.26,1.1,8),mat); corps.position.y=0; g.add(corps);
    const cab=new THREE.Mesh(new THREE.SphereGeometry(0.27,8,8),piel); cab.position.y=0.9; g.add(cab);
    const p1=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.09,0.9,6),piel); p1.position.set(-0.14,-1,0); g.add(p1);
    const p2=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.09,0.9,6),piel); p2.position.set(0.14,-1,0); g.add(p2);
    sc.add(g); return g;
  },

  multitud: (sc, col, n=8) => {
    const g=new THREE.Group(); const cols=['#EA0A0A','#2f7ac7','#f2c230','#B8F259','#d64f8c','#FE883C','#aaaaaa'];
    const pieles=['#6b3a24','#7a4a2a','#5a2e18','#8a5a3a'];
    const alts=[1.1,1.0,1.15,0.95,1.05,0.65,1.1,1.0];
    for(let i=0;i<Math.min(n,10);i++){
      const h=alts[i%alts.length],an=h<0.8?0.20:0.30;
      const pg=new THREE.Group();
      pg.add(Object.assign(new THREE.Mesh(new THREE.CylinderGeometry(an,an*0.85,h*1.1,8),matStd(cols[i%cols.length],0.8)),{position:new THREE.Vector3(0,0,0)}));
      const cab=new THREE.Mesh(new THREE.SphereGeometry(h<0.8?0.21:0.27,8,8),matStd(pieles[i%pieles.length],0.9));
      cab.position.y=h*0.55+(h<0.8?0.21:0.27); pg.add(cab);
      pg.position.set(-6+i*1.5,-1.6+(h<0.8?0.1:0),(i%2)*0.5+(i%3)*0.18);
      pg.rotation.y=-0.06*(i%3); g.add(pg);
    }
    sc.add(g); return g;
  },

  manifestantes: (sc, col, n=6) => {
    const g=new THREE.Group();
    for(let i=0;i<Math.min(n,8);i++){
      const pg=new THREE.Group();
      const c=matStd(['#EA0A0A','#ffffff','#2f7ac7'][i%3],0.8), piel=matStd('#6b3a24',0.9);
      pg.add(Object.assign(new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.25,1.1,8),c),{position:new THREE.Vector3(0,0,0)}));
      const cab=new THREE.Mesh(new THREE.SphereGeometry(0.27,8,8),piel); cab.position.y=0.9; pg.add(cab);
      // Cartel (rectángulo blanco levantado)
      const cartel=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.5,0.05),matStd('#ffffff',0.6));
      cartel.position.set(0,1.6,0); pg.add(cartel);
      const palo=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,1.2,6),matStd('#8a6a4a',0.9));
      palo.position.set(0,1.0,0); pg.add(palo);
      pg.position.set(-5+i*1.6,-1.6,(i%2)*0.5); g.add(pg);
    }
    sc.add(g); return g;
  },

  // ── ECONOMÍA ──────────────────────────────────────────────────────────
  monedas: (sc, col='#FE883C', n=4) => {
    const g=new THREE.Group();
    const mat=new THREE.MeshStandardMaterial({color:hexCol(col),metalness:0.8,roughness:0.2});
    for(let i=0;i<Math.min(n,6);i++){
      const m=new THREE.Mesh(new THREE.CylinderGeometry(0.8,0.8,0.15,16),mat);
      m.position.set(i*1.1-n*0.55,-2.5+i*0.3,i*0.25); m.rotation.x=0.2+i*0.15; m.rotation.z=i*0.08; g.add(m);
    }
    g.position.set(-4,0,0); sc.add(g); return g;
  },

  billetes: (sc, col='#B8F259', n=5) => {
    const g=new THREE.Group();
    for(let i=0;i<n;i++){
      const b=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.05,0.9),matStd(col,0.6));
      b.position.set((i-n/2)*0.3,-2+i*0.4,(i-n/2)*0.2); b.rotation.y=i*0.15-0.3; b.rotation.x=i*0.05; g.add(b);
    }
    g.position.set(-4,0,0); sc.add(g); return g;
  },

  grafico_barras: (sc, col='#44aaff') => {
    const g=new THREE.Group();
    const vals=[2.8,4.2,3.5,5.1,4.8];
    const cols2=['#44aaff','#55bbff','#66ccff','#77ddff','#88eeff'];
    vals.forEach((h,i)=>{
      const c=cols2[i]||col;
      const bMat=matStd(c,0.4,0.1);
      bMat.emissive=hexCol(c); bMat.emissiveIntensity=0.2;
      const bar=new THREE.Mesh(new THREE.BoxGeometry(1.1,h,0.8),bMat);
      bar.position.set(-5+i*2.5,h/2-3,0); bar.castShadow=true; g.add(bar);
      const top=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.15,0.8),matStd('#ffffff',0.2,0.5));
      top.position.set(-5+i*2.5,h-3,0); g.add(top);
    });
    const eje=new THREE.Mesh(new THREE.BoxGeometry(13,0.1,0.5),matStd('#888888',0.6));
    eje.position.set(0,-3,0); g.add(eje);
    const ejeV=new THREE.Mesh(new THREE.BoxGeometry(0.1,8,0.5),matStd('#888888',0.6));
    ejeV.position.set(-6.5,1,0); g.add(ejeV);
    sc.add(g); return g;
  },

  grafico_caida: (sc, col='#ff4444') => {
    const g=new THREE.Group();
    const vals=[5.2,4.4,3.3,2.1,1.0];
    const gradCols=['#44aa88','#88aa44','#ccaa00','#ff6600','#ff2200'];
    vals.forEach((h,i)=>{
      const c=gradCols[i];
      const bMat=matStd(c,0.4,0.1);
      bMat.emissive=hexCol(c); bMat.emissiveIntensity=0.25;
      const bar=new THREE.Mesh(new THREE.BoxGeometry(1.2,h,0.9),bMat);
      bar.position.set(-5+i*2.5,h/2-3,0); bar.castShadow=true; g.add(bar);
      const top=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.15,0.9),matStd('#ffffff',0.2,0.5));
      top.position.set(-5+i*2.5,h-3,0); g.add(top);
    });
    const eje=new THREE.Mesh(new THREE.BoxGeometry(14,0.1,0.5),matStd('#888888',0.6));
    eje.position.set(0,-3,0); g.add(eje);
    const fMat=new THREE.MeshStandardMaterial({color:hexCol(col),emissive:hexCol(col),emissiveIntensity:0.4});
    const fBody=new THREE.Mesh(new THREE.BoxGeometry(0.5,4,0.5),fMat);
    fBody.position.set(7,0,0); g.add(fBody);
    const fHead=new THREE.Mesh(new THREE.ConeGeometry(1,1.5,4),fMat);
    fHead.position.set(7,-3,0); fHead.rotation.z=Math.PI; g.add(fHead);
    const pts=[new THREE.Vector3(-5.5,2.2,0.5),new THREE.Vector3(-3,1.4,0.5),new THREE.Vector3(-0.5,0.3,0.5),new THREE.Vector3(2,-0.9,0.5),new THREE.Vector3(4.5,-2.0,0.5)];
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:hexCol('#ffcc00')})));
    sc.add(g); return g;
  },

  edificio_oficina: (sc, col='#2a3a4a') => {
    const g=new THREE.Group();
    // Torre principal
    const mat=matStd(col,0.6,0.3);
    const torre=new THREE.Mesh(new THREE.BoxGeometry(4,12,2.5),mat); torre.position.set(0,3,0); torre.castShadow=true; g.add(torre);
    // Fachada de vidrio (frente)
    const vidMat=new THREE.MeshStandardMaterial({color:hexCol('#4a7a9a'),roughness:0.1,metalness:0.6,transparent:true,opacity:0.8});
    const fachada=new THREE.Mesh(new THREE.BoxGeometry(3.6,11.5,0.1),vidMat); fachada.position.set(0,3,1.26); g.add(fachada);
    // Columnas horizontales (separadores de pisos)
    for(let pi=0;pi<7;pi++){
      const sep=new THREE.Mesh(new THREE.BoxGeometry(4,0.12,0.2),matStd('#8aa0b0',0.5,0.4));
      sep.position.set(0,-1.5+pi*1.6,1.3); g.add(sep);
    }
    // Columnas verticales
    [-1.4,0,1.4].forEach(cx=>{
      const col2=new THREE.Mesh(new THREE.BoxGeometry(0.12,12,0.2),matStd('#6a8898',0.5,0.4));
      col2.position.set(cx,3,1.3); g.add(col2);
    });
    // Ventanas iluminadas
    for(let pi=0;pi<6;pi++) for(let wi=0;wi<2;wi++){
      const encendida = random(`vo-${pi}-${wi}`) > 0.3;
      const vMat=new THREE.MeshBasicMaterial({color:encendida?hexCol('#ffe8a0'):hexCol('#1a2a3a'),transparent:true,opacity:encendida?0.9:0.6});
      const v=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.9,0.05),vMat);
      v.position.set(-0.65+wi*1.3,-0.8+pi*1.6,1.32); g.add(v);
    }
    // Base/lobby
    const base=new THREE.Mesh(new THREE.BoxGeometry(5,0.8,3),matStd('#1a2530',0.8));
    base.position.set(0,-2.6,0); g.add(base);
    sc.add(g); return g;
  },

  // ── INFRAESTRUCTURA ───────────────────────────────────────────────────
  edificio: (sc, col='#2a3040', pisos=6) => {
    const g=new THREE.Group();
    const h=pisos*1.5;
    const mat=matStd(col,0.7,0.2);
    // Cuerpo principal
    const edif=new THREE.Mesh(new THREE.BoxGeometry(5,h,3),mat); edif.position.set(0,h/2-3,0); edif.castShadow=true; g.add(edif);
    // Fachada delantera con relieve
    const fMat=new THREE.MeshStandardMaterial({color:new THREE.Color(col).lerp(new THREE.Color(0xffffff),0.08),roughness:0.6,metalness:0.1});
    const fach=new THREE.Mesh(new THREE.BoxGeometry(4.6,h,0.2),fMat); fach.position.set(0,h/2-3,1.6); g.add(fach);
    // Ventanas por piso
    for(let pi=0;pi<pisos;pi++) for(let wi=0;wi<3;wi++){
      const enc=random(`ev-${pi}-${wi}`)>0.25;
      const vMat=new THREE.MeshBasicMaterial({color:enc?hexCol('#ffe090'):hexCol('#0a1520'),transparent:true,opacity:enc?0.95:0.7});
      const v=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.9,0.1),vMat);
      v.position.set(-1.4+wi*1.4, -1.8+pi*1.5, 1.72); g.add(v);
    }
    // Cornisa
    const corn=new THREE.Mesh(new THREE.BoxGeometry(5.4,0.25,3.4),matStd('#1a2030',0.8));
    corn.position.set(0,h-3,0); g.add(corn);
    // Antena
    const ant=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,2,6),matStd('#888888',0.5,0.5));
    ant.position.set(1,h-2,0); g.add(ant);
    sc.add(g); return g;
  },

  hospital: (sc, col='#e8e8e8') => {
    const g=new THREE.Group();
    const mat=matStd(col,0.6);
    const cuerpo=new THREE.Mesh(new THREE.BoxGeometry(5,6,4),mat); cuerpo.position.set(0,0,0); g.add(cuerpo);
    const ala=new THREE.Mesh(new THREE.BoxGeometry(3,4,3),mat); ala.position.set(-4,-1,0); g.add(ala);
    const cruV=new THREE.Mesh(new THREE.BoxGeometry(0.4,2,0.3),matBasic('#EA0A0A')); cruV.position.set(0,2,2.1); g.add(cruV);
    const cruH=new THREE.Mesh(new THREE.BoxGeometry(2,0.4,0.3),matBasic('#EA0A0A')); cruH.position.set(0,2,2.1); g.add(cruH);
    sc.add(g); return g;
  },

  puente: (sc, col='#888888') => {
    const g=new THREE.Group();
    const mat=matStd(col,0.7,0.3);
    const tablero=new THREE.Mesh(new THREE.BoxGeometry(14,0.3,3),mat); tablero.position.set(0,-1,0); g.add(tablero);
    [[-5,0],[5,0]].forEach(([x,z])=>{
      const col2=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,4,8),mat); col2.position.set(x,1,z); g.add(col2);
    });
    const cab=new THREE.Mesh(new THREE.BoxGeometry(14,0.2,0.2),mat); cab.position.set(0,3,0); g.add(cab);
    [[0,3,0],[0,3,0]].forEach((_,i)=>{
      for(let j=-6;j<=6;j+=2){
        const c=new THREE.Mesh(new THREE.BoxGeometry(0.08,3,0.08),mat); c.position.set(j,1.5,i===0?1.2:-1.2); g.add(c);
      }
    });
    sc.add(g); return g;
  },

  // ── NATURALEZA Y CLIMA ────────────────────────────────────────────────
  sol: (sc, col='#fbc27a') => {
    const g=new THREE.Group();
    const solM=new THREE.Mesh(new THREE.SphereGeometry(2.5,16,16),matBasic('#fbc27a'));
    const halo=new THREE.Mesh(new THREE.SphereGeometry(4,16,16),new THREE.MeshBasicMaterial({color:hexCol('#f08a5d'),transparent:true,opacity:0.15,side:THREE.BackSide}));
    halo.position.copy(solM.position); g.add(solM); g.add(halo);
    g.position.set(-4,3,-15); sc.add(g); return g;
  },

  nube: (sc, col='#8090a8', n=1) => {
    const g=new THREE.Group();
    const mat=matStd(col,1);
    for(let k=0;k<n;k++){
      const ng=new THREE.Group();
      [[0,0,0,2.5,1.5,2],[1.8,0.4,0,2,1.4,1.8],[-1.8,0.3,0,1.8,1.3,1.6],[0.8,-0.5,0,1.5,1,1.5]].forEach(([x,y,z,sx,sy,sz])=>{
        const s=new THREE.Mesh(new THREE.SphereGeometry(1,10,10),mat);
        s.scale.set(sx,sy,sz); s.position.set(x,y,z); ng.add(s);
      });
      ng.position.set(k*6-n*3,5+k*0.5,-4+k*2); ng.scale.setScalar(0.9+k*0.1); g.add(ng);
    }
    sc.add(g); return g;
  },

  lluvia: (sc, col='#8ab4d4') => {
    const g=new THREE.Group();
    const mat=new THREE.LineBasicMaterial({color:0x8ab4d4,opacity:0.6,transparent:true});
    for(let i=0;i<30;i++){
      const pts=[new THREE.Vector3(-8+i*0.6,4+random(`r-y-${i}`)*6,-2+random(`r-z-${i}`)*4),new THREE.Vector3(-8+i*0.6-0.2,2+random(`r-y-${i}`)*6,-2+random(`r-z-${i}`)*4)];
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),mat));
    }
    sc.add(g); return g;
  },

  granizo: (sc, col='#ddeeff', n=15) => {
    const g=new THREE.Group();
    const mat=matBasic('#ddeeff',0.9);
    for(let i=0;i<20;i++){
      const gr=new THREE.Mesh(new THREE.SphereGeometry(0.08+random(`gr-${i}`)*0.1,6,6),mat);
      gr.position.set(-6+i*0.7,2+random(`gy-${i}`)*5,-1+random(`gz-${i}`)*4); g.add(gr);
    }
    sc.add(g); return g;
  },

  llamas: (sc, col='#EA0A0A', n=3) => {
    const g=new THREE.Group();
    for(let i=0;i<Math.min(n,6);i++){
      const lMat=new THREE.MeshStandardMaterial({color:hexCol(i%2===0?'#EA0A0A':'#FE883C'),emissive:hexCol(i%2===0?'#880000':'#883300'),emissiveIntensity:1,transparent:true,opacity:0.85});
      const ll=new THREE.Mesh(new THREE.ConeGeometry(0.4+i*0.1,1.5+i*0.3,6),lMat);
      ll.position.set(i*1.4-n*0.7,-2+0.75+i*0.15,i*0.2); g.add(ll);
    }
    g.position.set(-4,0,0); sc.add(g); return g;
  },

  inundacion: (sc, col='#2255aa') => {
    const g=new THREE.Group();
    const mat=new THREE.MeshStandardMaterial({color:hexCol(col),roughness:0.1,metalness:0.3,transparent:true,opacity:0.75});
    const agua=new THREE.Mesh(new THREE.PlaneGeometry(20,10),mat); agua.rotation.x=-Math.PI/2; agua.position.y=-2; g.add(agua);
    for(let i=0;i<6;i++){
      const ola=new THREE.Mesh(new THREE.TorusGeometry(1+i*0.5,0.15,8,20,Math.PI),matStd('#4488cc',0.3,0.4));
      ola.position.set(-4+i*1.5,-1.8,0); ola.rotation.x=Math.PI/2; g.add(ola);
    }
    sc.add(g); return g;
  },

  montanas: (sc, col='#1a0d20') => {
    const g=new THREE.Group();
    [[-22,-30,14,7],[-6,-32,18,8],[8,-34,12,5],[24,-30,16,7]].forEach(([x,z,h,r])=>{
      const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,5),matStd(col,1)); m.position.set(x,h/2-3,z); g.add(m);
    });
    sc.add(g); return g;
  },

  rio: (sc, col='#1a4a7a') => {
    const g=new THREE.Group();
    const mat=new THREE.MeshStandardMaterial({color:hexCol('#1a4a7a'),roughness:0.1,metalness:0.3,transparent:true,opacity:0.8});
    const rio=new THREE.Mesh(new THREE.PlaneGeometry(30,4),mat); rio.rotation.x=-Math.PI/2; rio.position.y=-2.9; rio.rotation.z=0.3; g.add(rio);
    sc.add(g); return g;
  },

  // ── TRANSPORTE ────────────────────────────────────────────────────────
  camion: (sc, col='#FE883C') => {
    const g=new THREE.Group();
    const cajaMat=matStd('#d0c8b8',0.7), cabMat=matStd(col,0.5,0.2), negro=matStd('#111111',1);
    const intM=new THREE.MeshStandardMaterial({color:hexCol('#040402'),side:THREE.BackSide});
    const caja=new THREE.Mesh(new THREE.BoxGeometry(7,3.2,3.6),cajaMat); caja.position.set(-1.5,0.4,0); g.add(caja);
    const interior=new THREE.Mesh(new THREE.BoxGeometry(6.6,2.8,3.2),intM); interior.position.set(-1.5,0.4,0); g.add(interior);
    const cruMat=matBasic('#ffffff');
    const cv=new THREE.Mesh(new THREE.BoxGeometry(0.15,1.2,0.08),cruMat); cv.position.set(-1.5,0.4,1.86); g.add(cv);
    const ch=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.15,0.08),cruMat); ch.position.set(-1.5,0.4,1.86); g.add(ch);
    const cab=new THREE.Mesh(new THREE.BoxGeometry(3,3.2,3.6),cabMat); cab.position.set(3.5,0.3,0); g.add(cab);
    const ch2=new THREE.Mesh(new THREE.BoxGeometry(10,0.5,3.2),negro); ch2.position.set(0,-1.4,0); g.add(ch2);
    const rGeo=new THREE.CylinderGeometry(0.85,0.85,0.5,14);
    [[-3,1.7],[-3,-1.7],[0,1.7],[0,-1.7],[3.5,1.7],[3.5,-1.7]].forEach(([x,z])=>{
      const r=new THREE.Mesh(rGeo,negro); r.rotation.z=Math.PI/2; r.position.set(x,-1.65,z); g.add(r);
    });
    g.position.set(2,0,0); sc.add(g); return g;
  },

  carro: (sc, col='#EA0A0A') => {
    const g=new THREE.Group();
    const mat=matStd(col,0.4,0.3), negro=matStd('#111',1);
    const cuerpo=new THREE.Mesh(new THREE.BoxGeometry(5,1.2,2.4),mat); cuerpo.position.set(0,0,0); g.add(cuerpo);
    const techo=new THREE.Mesh(new THREE.BoxGeometry(3,0.9,2.2),mat); techo.position.set(-0.3,1.0,0); g.add(techo);
    const rGeo=new THREE.CylinderGeometry(0.5,0.5,0.4,12);
    [[-1.6,1.1],[-1.6,-1.1],[1.6,1.1],[1.6,-1.1]].forEach(([x,z])=>{
      const r=new THREE.Mesh(rGeo,negro); r.rotation.z=Math.PI/2; r.position.set(x,-0.7,z); g.add(r);
    });
    g.position.set(0,0,0); sc.add(g); return g;
  },

  avion: (sc, col='#E0E0E0') => {
    const g=new THREE.Group();
    const mat=matStd(col,0.4,0.4);
    const fuselaje=new THREE.Mesh(new THREE.CylinderGeometry(0.6,0.5,8,12),mat); fuselaje.rotation.z=Math.PI/2; fuselaje.position.set(0,0,0); g.add(fuselaje);
    const alaGeo=new THREE.BoxGeometry(0.3,8,2); const ala=new THREE.Mesh(alaGeo,mat); ala.rotation.z=Math.PI/2; ala.position.set(0,0,0); g.add(ala);
    const cola=new THREE.Mesh(new THREE.BoxGeometry(0.2,2,1.5),mat); cola.position.set(-3.5,0.8,0); cola.rotation.z=-0.3; g.add(cola);
    g.position.set(0,2,0); g.rotation.y=0.3; sc.add(g); return g;
  },

  // ── OBJETOS NARRATIVOS ────────────────────────────────────────────────
  documento: (sc, col='#E0E0E0') => {
    const g=new THREE.Group();
    const mat=matStd(col,0.5);
    const doc=new THREE.Mesh(new THREE.BoxGeometry(3,4,0.1),mat); doc.position.set(0,0,0); g.add(doc);
    // Líneas de texto
    const linMat=matBasic('#888888',0.6);
    for(let i=0;i<5;i++){
      const lin=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.08,0.05),linMat); lin.position.set(0,1.5-i*0.6,0.06); g.add(lin);
    }
    // Sello rojo
    const sello=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.5,0.05,12),matBasic('#EA0A0A',0.7));
    sello.rotation.x=Math.PI/2; sello.position.set(0.8,-1.3,0.08); g.add(sello);
    sc.add(g); return g;
  },

  celular: (sc, col='#1a1a1a') => {
    const g=new THREE.Group();
    const mat=matStd(col,0.3,0.6);
    const body=new THREE.Mesh(new THREE.BoxGeometry(1.5,3,0.15),mat); g.add(body);
    const pantalla=new THREE.Mesh(new THREE.BoxGeometry(1.3,2.7,0.05),matStd('#1a3a5a',0.1,0.5)); pantalla.position.z=0.1; g.add(pantalla);
    const luz=new THREE.Mesh(new THREE.BoxGeometry(1.3,2.7,0.02),matBasic('#2255aa',0.3)); luz.position.z=0.12; g.add(luz);
    sc.add(g); return g;
  },

  termometro: (sc, col='#FE883C', temp=25) => {
    const g=new THREE.Group();
    const tubeMat=matStd('#dddddd',0.3,0.5), mercMat=matBasic(col);
    const tube=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,5,12),tubeMat); tube.position.y=2.5; g.add(tube);
    const bulbo=new THREE.Mesh(new THREE.SphereGeometry(0.45,12,12),mercMat); g.add(bulbo);
    const hMerc=Math.min((temp/50)*4.5,4.5);
    const merc=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.14,hMerc,8),mercMat); merc.position.y=hMerc/2; g.add(merc);
    for(let i=0;i<5;i++){
      const mark=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.08,0.1),tubeMat); mark.position.set(0.35,i*0.9+0.3,0); g.add(mark);
    }
    g.position.set(5,-1,0); sc.add(g); return g;
  },

  megafono: (sc, col='#FE883C') => {
    const g=new THREE.Group();
    const mat=matStd(col,0.5,0.3);
    const cono=new THREE.Mesh(new THREE.ConeGeometry(1.5,3,12,1,true),mat); cono.rotation.z=Math.PI/2; cono.position.set(1.5,0,0); g.add(cono);
    const mango=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,2,8),matStd('#333',0.8)); mango.rotation.z=Math.PI/2; mango.position.set(-1,0,0); g.add(mango);
    // Ondas
    for(let i=1;i<=3;i++){
      const onda=new THREE.Mesh(new THREE.TorusGeometry(i*0.8,0.06,8,20,Math.PI*0.7),matBasic(col,0.4));
      onda.position.set(3,0,0); onda.rotation.y=Math.PI/2; g.add(onda);
    }
    g.position.set(-2,1,0); sc.add(g); return g;
  },

  reloj: (sc, col='#888888') => {
    const g=new THREE.Group();
    const mat=matStd(col,0.3,0.6);
    const cara=new THREE.Mesh(new THREE.CylinderGeometry(2,2,0.3,32),mat); cara.rotation.x=Math.PI/2; g.add(cara);
    const fondo=new THREE.Mesh(new THREE.CircleGeometry(1.9,32),matStd('#f0f0f0',0.4)); fondo.position.z=0.16; g.add(fondo);
    const hLarg=new THREE.Mesh(new THREE.BoxGeometry(0.1,1.4,0.1),matBasic('#111')); hLarg.position.set(0,0.7,0.2); g.add(hLarg);
    const hCort=new THREE.Mesh(new THREE.BoxGeometry(0.12,1.0,0.1),matBasic('#111')); hCort.position.set(0.5,0.5,0.2); hCort.rotation.z=-0.5; g.add(hCort);
    sc.add(g); return g;
  },

  escudo: (sc, col='#B8F259') => {
    const g=new THREE.Group();
    const mat=matStd(col,0.4,0.5);
    const pts=[new THREE.Vector3(-1.5,2,0),new THREE.Vector3(1.5,2,0),new THREE.Vector3(1.5,-0.5,0),new THREE.Vector3(0,-2,0),new THREE.Vector3(-1.5,-0.5,0)];
    const shape=new THREE.Shape(); shape.moveTo(-1.5,2); shape.lineTo(1.5,2); shape.lineTo(1.5,-0.5); shape.lineTo(0,-2); shape.lineTo(-1.5,-0.5); shape.closePath();
    const geo=new THREE.ExtrudeGeometry(shape,{depth:0.3,bevelEnabled:false});
    const esc=new THREE.Mesh(geo,mat); g.add(esc);
    sc.add(g); return g;
  },

  cadenas: (sc, col='#888888') => {
    const g=new THREE.Group();
    const mat=matStd(col,0.3,0.7);
    for(let i=0;i<6;i++){
      const eslabon=new THREE.Mesh(new THREE.TorusGeometry(0.4,0.12,8,16),mat);
      eslabon.position.set(i*0.6-1.5,-i*0.3,0); eslabon.rotation.z=i%2===0?0:Math.PI/2; g.add(eslabon);
    }
    g.position.set(0,0,0); sc.add(g); return g;
  },
};


function buildFondoBogota(scene, atmKey, atmCfg, seed) {
  const g = new THREE.Group();

  // ── Cielo degradado (dos planos con gradiente simulado) ────────────────
  const c1 = new THREE.Color(atmCfg.cielo1||atmCfg.fondo);
  const c2 = new THREE.Color(atmCfg.cielo2||atmCfg.fondo);
  const cieloMat = new THREE.MeshBasicMaterial({ color: c1 });
  const cielo = new THREE.Mesh(new THREE.PlaneGeometry(200,80), cieloMat);
  cielo.position.set(0, 20, -50); scene.add(cielo);
  // Franja inferior del cielo más oscura
  const cieloInf = new THREE.Mesh(new THREE.PlaneGeometry(200,30), new THREE.MeshBasicMaterial({color:c2}));
  cieloInf.position.set(0, 5, -49); scene.add(cieloInf);

  // ── Nubes según atmósfera ──────────────────────────────────────────────
  if (atmKey === 'mediodia' || atmKey === 'atardecer') {
    // Nubes blancas esponjosas
    [[-15,12,-35,1.0],[5,14,-38,0.8],[20,11,-33,0.7],[-5,15,-40,0.9]].forEach(([x,y,z,sc])=>{
      const ng = new THREE.Group();
      [[0,0,0,2.5,1.4,2],[1.6,0.3,0,2,1.2,1.6],[-1.5,0.2,0,1.8,1.1,1.4]].forEach(([cx,cy,cz,sx,sy,sz])=>{
        const s = new THREE.Mesh(new THREE.SphereGeometry(1,8,8), new THREE.MeshBasicMaterial({color:0xffffff, transparent:true, opacity: atmKey==='atardecer'?0.75:0.9}));
        s.scale.set(sx,sy,sz); s.position.set(cx,cy,cz); ng.add(s);
      });
      ng.position.set(x,y,z); ng.scale.setScalar(sc); scene.add(ng);
    });
  } else if (atmKey === 'tormenta') {
    // Nubes grises oscuras y densas
    [[-20,10,-30,1.2],[0,12,-35,1.4],[18,9,-28,1.1],[-8,13,-38,1.3],[10,11,-32,1.0]].forEach(([x,y,z,sc])=>{
      const ng = new THREE.Group();
      [[0,0,0,3,1.5,2.5],[2,0.2,0,2.5,1.4,2],[-2,0.1,0,2.2,1.3,1.8],[0.5,-0.4,0,2,1.2,1.5]].forEach(([cx,cy,cz,sx,sy,sz])=>{
        const col = new THREE.Color(0x4a5055).lerp(new THREE.Color(0x2a2f33), random(`nc-${x}-${cx}`));
        const s = new THREE.Mesh(new THREE.SphereGeometry(1,8,8), new THREE.MeshBasicMaterial({color:col}));
        s.scale.set(sx,sy,sz); s.position.set(cx,cy,cz); ng.add(s);
      });
      ng.position.set(x,y,z); ng.scale.setScalar(sc); scene.add(ng);
    });
    // Lluvia: líneas de lluvia en fondo
    const lluvMat = new THREE.LineBasicMaterial({color:0x8ab4d4, opacity:0.4, transparent:true});
    for(let i=0;i<40;i++){
      const rx = -20 + random(`lr-x-${i}${seed}`)*40;
      const ry = 2 + random(`lr-y-${i}${seed}`)*14;
      const rz = -20 + random(`lr-z-${i}${seed}`)*15;
      const pts=[new THREE.Vector3(rx,ry,rz), new THREE.Vector3(rx-0.3,ry-2.5,rz)];
      scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lluvMat));
    }
  } else if (atmKey === 'noche' || atmKey === 'neon') {
    // Estrellas
    for(let i=0;i<80;i++){
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.08,4,4), new THREE.MeshBasicMaterial({color:0xffffff}));
      s.position.set(-30+random(`st-x-${i}`)*60, 5+random(`st-y-${i}`)*20, -30-random(`st-z-${i}`)*20);
      scene.add(s);
    }
    // Luna
    if(atmKey==='noche') {
      const luna = new THREE.Mesh(new THREE.SphereGeometry(2.5,16,16), new THREE.MeshBasicMaterial({color:0xd8e8f8}));
      luna.position.set(12,16,-35); scene.add(luna);
    }
  }

  // ── Cerros orientales de Bogotá (verdes, al fondo) ────────────────────
  // Solo en atmósferas con visibilidad — silueta verde real
  if(atmKey === 'mediodia' || atmKey === 'atardecer') {
    const verdeOscuro = atmKey==='atardecer' ? 0x2a4a1a : 0x3a6a28;
    const verdeMedio  = atmKey==='atardecer' ? 0x3a5a28 : 0x4a8038;
    // Cerro de Monserrate — silueta ondulada
    [[-18,-20,20,10],[-8,-22,24,12],[4,-24,22,11],[14,-20,18,9],[22,-18,16,8]].forEach(([x,z,h,r],i)=>{
      const col = i%2===0 ? verdeOscuro : verdeMedio;
      const m = new THREE.Mesh(new THREE.ConeGeometry(r,h,6), new THREE.MeshStandardMaterial({color:col,roughness:0.9}));
      m.position.set(x,h/2-5,z); scene.add(m);
    });
  }

  // ── Asfalto con detalle según atmósfera ───────────────────────────────
  const sueloColor = new THREE.Color(atmCfg.suelo);
  const sueloMat = new THREE.MeshStandardMaterial({
    color: sueloColor, roughness: atmKey==='tormenta'||atmKey==='noche' ? 0.3 : 0.9,
    metalness: atmKey==='tormenta'||atmKey==='noche' ? 0.4 : 0.0,
  });
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(100,60), sueloMat);
  suelo.rotation.x=-Math.PI/2; suelo.position.y=-3; suelo.receiveShadow=true; scene.add(suelo);

  // Líneas de demarcación vial
  const lineaMat = new THREE.MeshBasicMaterial({color:0xffffff, transparent:true, opacity:0.5});
  for(let i=-3;i<=3;i++){
    const linea = new THREE.Mesh(new THREE.BoxGeometry(0.2,0.02,3), lineaMat);
    linea.position.set(i*2.5,-2.98,-5+i*0.5); scene.add(linea);
  }

  // Reflejo en asfalto mojado (tormenta/noche)
  if(atmKey==='tormenta'||atmKey==='noche') {
    const refMat = new THREE.MeshBasicMaterial({color:new THREE.Color(atmCfg.cielo1||atmCfg.fondo), transparent:true, opacity:0.15});
    const ref = new THREE.Mesh(new THREE.PlaneGeometry(30,15), refMat);
    ref.rotation.x=-Math.PI/2; ref.position.set(0,-2.95,-3); scene.add(ref);
  }

  return { sol: null };
}

function buildParticulas(scene, acento, seed) {
  const N=250, pPos=new Float32Array(N*3), pCol=new Float32Array(N*3);
  const ac=hexCol(acento);
  for (let i=0;i<N;i++) {
    pPos[i*3]  =(random(`${seed}-x-${i}`)-0.5)*70;
    pPos[i*3+1]=random(`${seed}-y-${i}`)*22-3;
    pPos[i*3+2]=(random(`${seed}-z-${i}`)-0.5)*70;
    const c=random(`${seed}-c-${i}`)<0.3?new THREE.Color(0.9,0.9,0.9):ac.clone();
    pCol[i*3]=c.r; pCol[i*3+1]=c.g; pCol[i*3+2]=c.b;
  }
  const pGeo=new THREE.BufferGeometry();
  pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));
  pGeo.setAttribute('color',new THREE.BufferAttribute(pCol,3));
  const pts=new THREE.Points(pGeo,new THREE.PointsMaterial({size:0.09,vertexColors:true,transparent:true,opacity:0.5}));
  scene.add(pts);
  const baseY = Float32Array.from({length:N}, (_,i)=>pPos[i*3+1]);
  return {geo:pGeo,pos:pPos,N,baseY};
}

// ─── Escena Three.js ──────────────────────────────────────────────────────
// Una escena por cada bloque (0-3), preconstruida con useMemo-equivalent
// En Remotion usamos useMemo via React para no reconstruir cada frame


// ─── Posicionamiento por nombre ───────────────────────────────────────────
// Claude especifica posicion por nombre — Remotion la traduce a coordenadas
const MAPA_POSICION = {
  'centro':          { x:  0,   y:  0,   z:  0  },
  'izquierda':       { x: -5,   y:  0,   z:  0  },
  'derecha':         { x:  5,   y:  0,   z:  0  },
  'izquierda_fondo': { x: -8,   y:  0,   z: -4  },
  'derecha_fondo':   { x:  8,   y:  0,   z: -4  },
  'centro_fondo':    { x:  0,   y:  0,   z: -4  },
  'izquierda_arriba':{ x: -5,   y:  5,   z: -2  },
  'derecha_arriba':  { x:  5,   y:  5,   z: -2  },
  'centro_arriba':   { x:  0,   y:  5,   z: -2  },
  'calle_izq':       { x: -6,   y: -1.5, z:  5  },
  'calle_der':       { x:  6,   y: -1.5, z:  5  },
  'calle_centro':    { x:  0,   y: -1.5, z:  5  },
};

// Escala por jerarquía — independiente de posición
const ESCALA_JERARQUIA = { 1: 1.4, 2: 1.0, 3: 0.7, 4: 0.45 };

// Posicionamiento automático por jerarquía como fallback
const POSICIONES_JERARQUIA = {
  1: (idx, total) => ({ x: 0,            y: 0,    z: 0  }),
  2: (idx, total) => ({ x: idx%2===0?-5:5, y: -0.5, z: 2 }),
  3: (idx, total) => ({ x: -8+idx*4,     y: -1,   z: 4  }),
  4: (idx, total) => ({ x: -10+idx*5,    y: -1.5, z: 6  }),
};

// Módulos que usan cantidad como tercer arg
// Módulos donde el tercer parámetro es cantidad (n), no coordenada
const MODULOS_CANTIDAD = new Set(['multitud','manifestantes','monedas','billetes','llamas','nube','granizo']);

function instanciarObjeto(defObj, scene, acento) {
  if (!defObj || !MODULOS[defObj.tipo]) return null;
  const col = defObj.color || acento;
  const n   = defObj.cantidad || 3;
  if (MODULOS_CANTIDAD.has(defObj.tipo)) return MODULOS[defObj.tipo](scene, col, n);
  return MODULOS[defObj.tipo](scene, col);
}

function useEscena3D(datos, acento) {
  const objetos = Array.isArray(datos.objetos) ? datos.objetos : [];
  // Para compatibilidad con formato viejo
  const objetosCompat = objetos.length === 0 ? [
    datos.objeto_principal  ? { ...datos.objeto_principal,  jerarquia:1 } : null,
    datos.objeto_secundario ? { ...datos.objeto_secundario, jerarquia:2 } : null,
  ].filter(Boolean) : objetos;

  const memoKey = objetosCompat.map(o=>o.tipo).join('-');

  return useMemo(() => {
    const atmKey = datos.atmosfera || 'atardecer';
    const atmCfg = ATMOSFERAS[atmKey] || ATMOSFERAS.atardecer;
    const scene  = new THREE.Scene();

    // Luces — sistema del v7 que funciona
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    scene.add(new THREE.HemisphereLight(atmCfg.luz2.col, atmCfg.suelo, 0.9));
    const dir = new THREE.DirectionalLight(atmCfg.luz1.col, 1.2);
    dir.position.set(...atmCfg.luz1.pos); scene.add(dir);
    const pL1 = new THREE.PointLight(atmCfg.luz1.col, atmCfg.luz1.int, 0, 0);
    pL1.position.set(...atmCfg.luz1.pos); pL1.castShadow=true; scene.add(pL1);
    const pL2 = new THREE.PointLight(atmCfg.luz2.col, atmCfg.luz2.int, 0, 0);
    pL2.position.set(...atmCfg.luz2.pos); scene.add(pL2);

    // Fondo bogotano
    const { sol } = buildFondoBogota(scene, atmKey, atmCfg, `esc${datos._idx}`);
    const particulas = buildParticulas(scene, acento, `esc${datos._idx}`);

    // Instanciar objetos por jerarquía
    const contadorJ = { 1:0, 2:0, 3:0, 4:0 };
    const totalJ    = { 1:0, 2:0, 3:0, 4:0 };
    objetosCompat.forEach(o => { totalJ[o.jerarquia||4]++; });

    const objInstanciados = objetosCompat.map((defObj) => {
      const j   = defObj.jerarquia || 4;
      const idx = contadorJ[j]++;
      const mesh = instanciarObjeto(defObj, scene, acento);
      if (!mesh) return null;

      // Posición: usar nombre si Claude lo especificó, fallback a jerarquía
      let pos;
      if (defObj.posicion && MAPA_POSICION[defObj.posicion]) {
        pos = MAPA_POSICION[defObj.posicion];
        // Si hay varios objetos en la misma posición, desplazar ligeramente
        pos = { x: pos.x + idx * 0.8, y: pos.y, z: pos.z };
      } else {
        const posF = POSICIONES_JERARQUIA[j] || POSICIONES_JERARQUIA[4];
        pos = posF(idx, totalJ[j]);
      }

      mesh.position.set(pos.x, pos.y, pos.z);
      mesh.scale.setScalar(ESCALA_JERARQUIA[j] || 0.5);

      return { mesh, movimiento: defObj.movimiento || null, jerarquia: j };
    }).filter(Boolean);

    return { scene, pL1, pL2, particulas, sol, objInstanciados };
  }, [datos._idx, datos.atmosfera, memoKey]);
}

// ─── Movimientos por tipo ─────────────────────────────────────────────────
// Posiciones base por objeto — se guardan en la primera llamada
const _posBase = new Map();

function aplicarMovimiento(obj, movimiento, f, idx, objKey) {
  if (!obj) return;

  // Guardar posición base la primera vez (frame 0 o primera vez que aparece)
  if (!_posBase.has(objKey)) {
    _posBase.set(objKey, { x: obj.position.x, y: obj.position.y, z: obj.position.z, sc: obj.scale.x });
  }
  const base = _posBase.get(objKey);

  if (!movimiento) {
    // Flotado sutil determinista por frame — sin acumulación
    obj.position.y = base.y + Math.sin(f * 0.04 + idx * 0.8) * 0.08;
    return;
  }

  switch(movimiento) {
    case 'caer': {
      // Posición calculada desde f — cíclica y fluida
      const rango = 18;
      const velocidad = 0.06;
      const offset = idx * (rango / 3);
      obj.position.y = base.y + rango/2 - ((f * velocidad + offset) % rango);
      break;
    }
    case 'pasar': {
      // Cruza de derecha a izquierda suavemente
      const ancho = 24;
      const vel = 0.08;
      const off = idx * (ancho / 3);
      obj.position.x = base.x + ancho/2 - ((f * vel + off) % ancho);
      break;
    }
    case 'caminar': {
      const ancho = 20;
      const vel = 0.04;
      const off = idx * (ancho / 4);
      obj.position.x = base.x + ancho/2 - ((f * vel + off) % ancho);
      // Leve oscilación vertical al caminar
      obj.position.y = base.y + Math.sin(f * 0.25 + idx) * 0.05;
      break;
    }
    case 'flotar':
      obj.position.y = base.y + Math.sin(f * 0.035 + idx * 1.2) * 0.25;
      obj.position.x = base.x + Math.cos(f * 0.025 + idx) * 0.15;
      break;
    case 'pulso': {
      const sc = base.sc * (1 + Math.sin(f * 0.12 + idx) * 0.06);
      obj.scale.setScalar(sc);
      break;
    }
    case 'ondear':
      obj.rotation.z = Math.sin(f * 0.08 + idx) * 0.08;
      obj.position.y = base.y + Math.sin(f * 0.06 + idx) * 0.12;
      break;
    default:
      obj.position.y = base.y + Math.sin(f * 0.04 + idx * 0.8) * 0.08;
  }
}

// ─── Componente de una escena completa ───────────────────────────────────
const EscenaThree = ({ datos, encuadreIdx, f, fps, dur }) => {
  const { width, height } = useVideoConfig();
  const escenaIdx = datos._idx || 0;
  const encDefs = ENCUADRES_POR_ESCENA[escenaIdx] || ENCUADRES_POR_ESCENA[0];
  const encDef = encDefs[encuadreIdx] || encDefs[0];
  const acento = datos.color_acento || C.naranja;
  const { scene, pL1, particulas, sol, objInstanciados } = useEscena3D(datos, acento);

  // Posición de cámara determinista por frame
  const camPos = camaraPos(encDef, f, dur);
  const camLook = camaraLook(encDef, f, dur);

  // Animar partículas
  const pPos = particulas.pos;
  for (let k=0; k<particulas.N; k++) {
    pPos[k*3+1] = ((particulas.baseY[k] + 3 + f*0.004*30) % 22) - 3;
  }
  particulas.geo.attributes.position.needsUpdate=true;

  // Latido de la luz
  pL1.intensity = (ATMOSFERAS[datos.atmosfera||'atardecer'].luz1.int) * (1+Math.sin(f*0.08)*0.15);

  // Sol pulsando
  if (sol) sol.scale.setScalar(1+Math.sin(f*0.05)*0.03);

  // Movimientos por objeto según tipo asignado — deterministas por frame
  objInstanciados.forEach((o, idx) => {
    if (o && o.mesh) aplicarMovimiento(o.mesh, o.movimiento, f, idx, `${datos._idx}-${idx}`);
  });

  // Actualizar cámara directamente en la escena Three.js
  // En render headless onCreated solo se llama una vez, así que
  // mutamos la cámara de la escena directamente cada frame
  const camRef = useMemo(() => {
    const cam = new THREE.PerspectiveCamera(55, width/height, 0.1, 200);
    cam.manual = true;
    return cam;
  }, [width, height]);
  
  camRef.position.set(camPos.x, camPos.y, camPos.z);
  camRef.lookAt(camLook.x, camLook.y, camLook.z);
  camRef.updateProjectionMatrix();

  return (
    <ThreeCanvas width={width} height={height} style={{position:'absolute',left:0,top:0}}
      camera={camRef} flat linear
    >
      <color attach="background" args={[ATMOSFERAS[datos.atmosfera||'atardecer'].fondo]}/>
      <fog attach="fog" args={[ATMOSFERAS[datos.atmosfera||'atardecer'].niebla, 25, 90]}/>
      <primitive object={scene}/>
    </ThreeCanvas>
  );
};

// ─── Cierre de marca ──────────────────────────────────────────────────────
const CierreVisual = ({ acento, f, fps, dur }) => {
  const col = acento || C.verde;
  const rayos = interpolate(f,[8,60],[0,1],EO(Easing.out(Easing.cubic)));
  const lat   = 1+Math.sin(f*0.08)*0.06;
  const p     = interpolate(f,[0,Math.max(1,dur)],[0,1],EO(Easing.inOut(Easing.cubic)));
  const LIENZO = {position:'absolute',left:0,top:0,width:1080,height:1920};
  return (
    <AbsoluteFill style={{
      transform:`scale(${interpolate(p,[0,1],[1.0,1.4])}) translateY(${interpolate(p,[0,1],[0,40])}px)`,
      transformOrigin:'540px 850px', overflow:'hidden',
      background:`radial-gradient(ellipse at 50% 55%, ${col}14 0%, #000 70%)`,
    }}>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={LIENZO}>
        {Array.from({length:18},(_,k)=>{
          const ang=(k/18)*Math.PI*2+f*0.0025,ini=170,fin=170+1000*rayos;
          return <line key={`r${k}`} x1={540+Math.cos(ang)*ini} y1={860+Math.sin(ang)*ini} x2={540+Math.cos(ang)*fin} y2={860+Math.sin(ang)*fin} stroke={k%3===0?C.lima:col} strokeWidth={k%3===0?3:1.5} opacity={0.22}/>;
        })}
        {Array.from({length:5},(_,k)=>{
          const t=((f*0.7+k*52)%260)/260;
          return <circle key={`o${k}`} cx={540} cy={860} r={120+t*900} fill="none" stroke={col} strokeWidth={3-t*2.2} opacity={(1-t)*0.5}/>;
        })}
        <circle cx={540} cy={860} r={260*lat} fill={col} opacity="0.08"/>
        <circle cx={540} cy={860} r={70*lat} fill="none" stroke={col} strokeWidth={4} opacity={interpolate(f,[0,20],[0,0.8],CL)}/>
      </svg>
    </AbsoluteFill>
  );
};

// ─── Flash ────────────────────────────────────────────────────────────────
const Flash = ({f}) => <AbsoluteFill style={{backgroundColor:'#000',opacity:interpolate(f,[0,6],[0.6,0],CL),zIndex:40,pointerEvents:'none'}}/>;

// ─── Overlay + Gancho ─────────────────────────────────────────────────────
const spr = (f,fps,delay=0,cfg={damping:14,stiffness:85}) => spring({frame:Math.max(0,f-delay),fps,config:cfg});

const GanchoTexto = ({lineas, acento, f, fps}) => {
  const ls=(Array.isArray(lineas)?lineas:[]).filter(Boolean).slice(0,3);
  const sacudida=f<10?Math.sin(f*2.4)*interpolate(f,[0,10],[8,0],CL):0;
  return (
    <div style={{position:'absolute',left:0,right:0,bottom:300,padding:'0 80px',zIndex:10,transform:`translateX(${sacudida}px)`}}>
      {ls.map((l,i)=>{
        const ultima=i===ls.length-1&&ls.length>1,accentLine=i===1;
        const s=spr(f,fps,8+i*10);
        return (
          <div key={i} style={{opacity:interpolate(f-(8+i*10),[0,7],[0,1],CL),transform:`translateY(${interpolate(s,[0,1],[70,0])}px)`,marginBottom:6}}>
            <span style={{fontFamily:ROBOTO,fontWeight:900,fontSize:108,lineHeight:1.0,letterSpacing:-2,display:'inline-block',color:ultima?C.negro:accentLine?C.verde:C.blanco,backgroundColor:ultima?acento:'transparent',padding:ultima?'4px 22px 10px':0,textShadow:ultima?'none':'0 3px 25px rgba(0,0,0,0.95)'}}>{l}</span>
          </div>
        );
      })}
      <div style={{marginTop:20,height:4,borderRadius:2,width:interpolate(Math.max(0,f-24),[0,28],[0,420],EO(Easing.out(Easing.cubic))),background:`linear-gradient(90deg,${acento},${C.verde})`}}/>
    </div>
  );
};

const Overlay = () => <div style={{position:'absolute',left:0,right:0,bottom:0,height:900,zIndex:5,background:'linear-gradient(180deg,rgba(10,10,10,0) 0%,rgba(10,10,10,0.6) 35%,rgba(10,10,10,0.95) 100%)'}}/>;
const Marca = ({f}) => <img src={`data:image/svg+xml;base64,${LOGO_B64}`} style={{position:'absolute',left:796,top:1558,width:75,zIndex:20,filter:'brightness(0) invert(1)',opacity:interpolate(f,[0,12],[0,0.9],CL)}}/>;
const BarraProgreso = ({f,dur}) => <div style={{position:'absolute',bottom:0,left:0,zIndex:60,height:5,width:interpolate(f,[0,Math.max(1,dur)],[0,1080],CL),background:`linear-gradient(90deg,${C.rojo},#ff6b6b)`}}/>;

// ─── Componente principal ─────────────────────────────────────────────────
export const EEVideo = ({ audioUrl, escenas }) => {
  const { durationInFrames, fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const data = escenas && typeof escenas==='object' ? escenas : {};
  const escenas4 = Array.isArray(data.escenas) ? data.escenas : [];
  const gancho   = data.gancho || {};
  const acento   = data.color_acento || C.naranja;

  // 4 escenas × 3 encuadres = 12 + cierre = 13
  const TOTAL  = 13;
  const durIl  = Math.floor(durationInFrames / TOTAL);

  const secuencia = [
    {esc:0,enc:0},{esc:0,enc:1},{esc:0,enc:2},
    {esc:1,enc:0},{esc:1,enc:1},{esc:1,enc:2},
    {esc:2,enc:0},{esc:2,enc:1},{esc:2,enc:2},
    {esc:3,enc:0},{esc:3,enc:1},{esc:3,enc:2},
  ];

  return (
    <AbsoluteFill style={{backgroundColor:C.negro,fontFamily:ROBOTO}}>
      {audioUrl ? <Audio src={audioUrl}/> : null}

      {secuencia.map(({esc,enc},idx) => {
        const desde   = idx * durIl;
        const duracion = durIl;
        const datoEsc  = escenas4[esc] ? {...escenas4[esc], _idx:esc} : {_idx:esc, atmosfera:'atardecer', color_acento:acento};
        const esGancho = idx===0;

        return (
          <Sequence key={`il${idx}`} from={desde} durationInFrames={duracion}>
            <AbsoluteFill>
              <EscenaThree datos={datoEsc} encuadreIdx={enc} f={frame-desde} fps={fps} dur={duracion}/>
              {esGancho && <Overlay/>}
              {esGancho && <GanchoTexto lineas={gancho.lineas||[]} acento={acento} f={frame-desde} fps={fps}/>}
              <Marca f={frame-desde}/>
              <BarraProgreso f={frame} dur={durationInFrames}/>
            </AbsoluteFill>
          </Sequence>
        );
      })}

      {/* Cierre */}
      {(()=>{
        const desde=12*durIl, duracion=durationInFrames-desde;
        return (
          <Sequence key="cierre" from={desde} durationInFrames={duracion}>
            <AbsoluteFill>
              <CierreVisual acento={acento} f={frame-desde} fps={fps} dur={duracion}/>
              <Marca f={frame-desde}/>
              <BarraProgreso f={frame} dur={durationInFrames}/>
            </AbsoluteFill>
          </Sequence>
        );
      })()}

      {/* Flashes */}
      {secuencia.map((_,idx)=>{
        const desde=(idx+1)*durIl-3;
        return (
          <Sequence key={`fl${idx}`} from={Math.max(0,desde)} durationInFrames={8}>
            <Flash f={frame-Math.max(0,desde)}/>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
