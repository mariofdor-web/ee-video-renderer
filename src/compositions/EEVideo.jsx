import {
  AbsoluteFill, Audio, useCurrentFrame, useVideoConfig,
  interpolate, spring, Sequence, Easing, random,
} from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useRef } from 'react';
import * as THREE from 'three';
import { loadFont as loadRoboto } from '@remotion/google-fonts/Roboto';

const { fontFamily: ROBOTO } = loadRoboto('normal', { weights: ['700','900'], subsets: ['latin'] });

const C = { negro:'#0a0a0a', verde:'#B8F259', lima:'#E1FD6D', naranja:'#FE883C', gris:'#E0E0E0', blanco:'#FFFFFF', rojo:'#EA0A0A' };
const CL = { extrapolateLeft:'clamp', extrapolateRight:'clamp' };
const EO = (e) => ({ ...CL, easing: e });
const spr = (f, fps, delay=0, cfg={damping:12,stiffness:60}) =>
  spring({ frame: Math.max(0, f-delay), fps, config: cfg });

const LOGO_B64 = 'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4NCjxzdmcgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NCA0NC4xIj4NCjxwYXRoIGZpbGw9IiMxNDE0MTQiIGQ9Ik0yMC4zLDQzLjhjMCwwLjItMC4xLDAuMy0wLjQsMC4zSDAuNEMwLjEsNDQuMSwwLDQ0LDAsNDMuOGMwLTAuMiwwLjEtMC4yLDAuNC0wLjJoMS44YzAuMywwLDAuNS0wLjcsMC41LTJWMTEuN2MwLTEuMy0wLjItMi0wLjUtMkgwLjRDMC4xLDkuNywwLDkuNywwLDkuNWMwLTAuMiwwLjEtMC4zLDAuNC0wLjNoMThjMC4zLDAsMC40LDAuMSwwLjQsMC4zdjEwLjZjMCwwLjMtMC4xLDAuNC0wLjQsMC40Yy0wLjIsMC0wLjMtMC4xLTAuMy0wLjR2LTAuN2MwLjEtMi4zLTAuNS00LjUtMS41LTYuNWMtMC45LTEuOS0yLjktMy4xLTUtMy4xSDguNEM4LjEsOS44LDgsOS45LDgsMTB2MTUuM2MwLDAuMiwwLjEsMC4yLDAuNCwwLjJoMS43YzEuMSwwLDIuMi0wLjYsMi44LTEuNmMwLjgtMSwxLjItMi4zLDEuMS0zLjZ2LTAuNWMwLTAuMiwwLjEtMC40LDAuMy0wLjRjMC4yLDAsMC4zLDAuMSwwLjMsMC40djExLjljMCwwLjMtMC4xLDAuNC0wLjMsMC40Yy0wLjIsMC0wLjQtMC4xLTAuNC0wLjN2LTAuNmMwLTEuMy0wLjQtMi42LTEuMS0zLjdjLTAuNi0xLTEuNi0xLjYtMi44LTEuNkg4LjRjLTAuMywwLTAuNSwwLjEtMC41LDAuM3YxNi45YzAsMC4yLDAuMSwwLjIsMC40LDAuMmgyLjljMi44LDAuMSw1LjUtMS40LDYuOC00YzEtMS45LDEuNi00LDEuNS02LjF2LTAuNmMwLTAuMywwLjEtMC40LDAuNC0wLjRzMC40LDAuMSwwLjQsMC40TDIwLjMsNDMuOHoiLz4NCjxwYXRoIGZpbGw9IiMxNDE0MTQiIGQ9Ik00NCw0My44YzAsMC4yLTAuMSwwLjMtMC40LDAuM0gyNGMtMC4zLDAtMC40LTAuMS0wLjQtMC4zYzAtMC4yLDAuMS0wLjIsMC40LTAuMmgxLjhjMC4zLDAsMC41LTAuNywwLjUtMlYxMS43YzAtMS4zLTAuMi0yLTAuNS0ySDI0Yy0wLjMsMC0wLjQtMC4xLTAuNC0wLjJjMC0wLjIsMC4xLTAuMywwLjQtMC4zaDE4YzAuMywwLDAuNCwwLjEsMC40LDAuM3YxMC42YzAsMC4zLTAuMSwwLjQtMC40LDAuNGMtMC4yLDAtMC4zLTAuMS0wLjMtMC40di0wLjdjMC4xLTIuMy0wLjUtNC41LTEuNS02LjVjLTAuOS0xLjktMi45LTMuMS01LTMuMWgtMy4xYy0wLjMsMC0wLjUsMC4xLTAuNSwwLjJ2MTUuM2MwLDAuMiwwLjEsMC4yLDAuNCwwLjJoMS43YzEuMSwwLDIuMi0wLjYsMi44LTEuNmMwLjgtMSwxLjItMi4zLDEuMS0zLjZ2LTAuNWMwLTAuMiwwLjEtMC40LDAuMy0wLjRjMC4yLDAsMC4zLDAuMSwwLjMsMC40djExLjljMCwwLjMtMC4xLDAuNC0wLjMsMC40Yy0wLjIsMC0wLjQtMC4xLTAuNC0wLjN2LTAuNmMwLTEuMy0wLjQtMi42LTEuMS0zLjdjLTAuNi0xLTEuNi0xLjYtMi44LTEuNmgtMS43Yy0wLjMsMC0wLjUsMC4xLTAuNSwwLjN2MTYuOWMwLDAuMiwwLjEsMC4yLDAuNCwwLjJoMi45YzIuOCwwLjEsNS41LTEuNCw2LjgtNGMxLTEuOSwxLjYtNCwxLjUtNi4xdi0wLjZjMC0wLjMsMC4xLTAuNCwwLjQtMC40czAuNCwwLjEsMC40LDAuNEw0NCw0My44eiIvPg0KPHJlY3QgZmlsbD0iI0VBMEEwQSIgd2lkdGg9IjQ0IiBoZWlnaHQ9IjUuNiIvPg0KPC9zdmc+DQo=';

// ─── Color utils ──────────────────────────────────────────────────────────
const hexRgb = (h) => {
  const s = String(h||'#000000').replace('#','');
  const v = s.length===3 ? s.split('').map(c=>c+c).join('') : s.padEnd(6,'0').slice(0,6);
  return [0,2,4].map(k=>parseInt(v.slice(k,k+2),16)||0);
};
const mezclar = (a,b,t) => { const A=hexRgb(a),B=hexRgb(b); return '#'+A.map((x,k)=>Math.round(x+(B[k]-x)*t).toString(16).padStart(2,'0')).join(''); };
const alfa = (h,a) => { const [r,g,b]=hexRgb(h); return `rgba(${r},${g},${b},${a})`; };
const hex3 = (h) => { const [r,g,b]=hexRgb(h); return new THREE.Color(r/255,g/255,b/255); };

// ─── SVG defs compartidas ─────────────────────────────────────────────────
const VOLUMENES = { verde:C.verde, naranja:C.naranja, lima:C.lima, rojo:C.rojo, blanco:C.blanco, gris:'#6a6a6a', oscuro:'#3a3a3a' };
const LUCES     = { verde:C.verde, naranja:C.naranja, lima:C.lima, rojo:C.rojo, blanco:C.blanco };
const RG = { x:'-40%', y:'-40%', width:'180%', height:'180%' };

const Defs = () => (
  <svg width="0" height="0" aria-hidden="true" style={{position:'absolute',width:0,height:0,overflow:'hidden'}}>
    <defs>
      {Object.entries(VOLUMENES).map(([k,c])=>(
        <linearGradient key={`v${k}`} id={`ee_vol_${k}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mezclar(c,'#ffffff',0.35)}/>
          <stop offset="0.45" stopColor={c}/>
          <stop offset="1" stopColor={mezclar(c,'#000000',0.62)}/>
        </linearGradient>
      ))}
      {Object.entries(LUCES).map(([k,c])=>(
        <radialGradient key={`l${k}`} id={`ee_luz_${k}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={c} stopOpacity="0.9"/>
          <stop offset="0.4" stopColor={c} stopOpacity="0.35"/>
          <stop offset="1" stopColor={c} stopOpacity="0"/>
        </radialGradient>
      ))}
      <linearGradient id="ee_brillo" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.7"/>
        <stop offset="1" stopColor="#ffffff" stopOpacity="0"/>
      </linearGradient>
      <radialGradient id="ee_sombra_suelo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#000000" stopOpacity="0.65"/>
        <stop offset="1" stopColor="#000000" stopOpacity="0"/>
      </radialGradient>
      <filter id="ee_sombra" {...RG}><feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#000000" floodOpacity="0.55"/></filter>
      <filter id="ee_desenfoque" {...RG}><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="ee_glow" {...RG}>
        <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="ee_glow_fuerte" {...RG}>
        <feGaussianBlur in="SourceGraphic" stdDeviation="24" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
  </svg>
);

// ─── Fondo 3D con Three.js ────────────────────────────────────────────────
const PARTICULAS_N = 280;

const Fondo3D = ({ acento, fondo, f }) => {
  const { width, height } = useVideoConfig();
  const col = hex3(acento);
  const fog = hex3(fondo);

  // Posiciones fijas (deterministas con random())
  const pos = Array.from({length: PARTICULAS_N}, (_,k) => ({
    x: (random(`px-${k}`) - 0.5) * 1800,
    y: (random(`py-${k}`) - 0.5) * 3200,
    z: (random(`pz-${k}`) - 0.5) * 800 - 200,
    r: 1.5 + random(`pr-${k}`) * 5,
    fase: random(`pf-${k}`) * Math.PI * 2,
    vel: 0.4 + random(`pv-${k}`) * 0.8,
    tipo: random(`pt-${k}`) < 0.25 ? 'blanco' : 'acento',
  }));

  return (
    <ThreeCanvas width={width} height={height} style={{position:'absolute',left:0,top:0}}>
      {/* Niebla */}
      <fog attach="fog" args={[fog, 400, 1400]}/>
      {/* Iluminación */}
      <ambientLight intensity={0.08}/>
      <pointLight position={[0, 600, 300]} intensity={1.8} color={col} distance={2200} decay={2}/>
      <pointLight position={[-400, -400, 100]} intensity={0.6} color={new THREE.Color(0.1,0.1,0.15)} distance={1500} decay={2}/>
      {/* Partículas volumétricas */}
      {pos.map((p, k) => {
        const yOff = ((p.y - f * p.vel * 2 + 1600) % 3200) - 1600;
        const xOff = p.x + Math.sin(f * 0.018 + p.fase) * 55;
        const zOff = p.z + Math.cos(f * 0.012 + p.fase) * 30;
        const brillo = 0.4 + 0.6 * (Math.sin(f * 0.07 + p.fase) * 0.5 + 0.5);
        const c = p.tipo === 'blanco' ? new THREE.Color(0.9, 0.9, 0.9) : col;
        return (
          <mesh key={k} position={[xOff, yOff, zOff]}>
            <sphereGeometry args={[p.r, 5, 5]}/>
            <meshStandardMaterial color={c} emissive={c} emissiveIntensity={brillo * 0.6} transparent opacity={brillo * 0.75}/>
          </mesh>
        );
      })}
      {/* Halo central de luz */}
      <mesh position={[0, 0, -300]}>
        <planeGeometry args={[2400, 2400]}/>
        <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.04} transparent opacity={0.18} depthWrite={false}/>
      </mesh>
    </ThreeCanvas>
  );
};

// ─── Movimiento por capa SVG ──────────────────────────────────────────────
const mover = (tipo, f, fps, dur, i) => {
  const delay = i * 6;
  const s1 = spr(f, fps, delay);
  const p = interpolate(f,[0,Math.max(1,dur)],[0,1],CL);
  let tx=0, ty=0, sc=1, r=0, op=interpolate(f-delay,[0,10],[0,1],CL), trazo=1;
  switch(tipo) {
    case 'fondo':       op=1; sc=interpolate(p,[0,1],[1.18,1.0]); ty=interpolate(p,[0,1],[30,-60]); break;
    case 'fondo-lateral': op=1; sc=interpolate(p,[0,1],[1.12,1.0]); tx=interpolate(p,[0,1],[-40,40]); break;
    case 'medio':       sc=interpolate(p,[0,1],[1.2,1.04]); ty=interpolate(p,[0,1],[80,-120]); tx=interpolate(p,[0,1],[-30,30]); break;
    case 'principal':   sc=interpolate(s1,[0,1],[0.72,1])*interpolate(p,[0,1],[1,1.08]); ty=interpolate(s1,[0,1],[200,0])+Math.sin(f*0.04)*12; break;
    case 'zoom-golpe':  sc=interpolate(s1,[0,1],[1.9,1])*interpolate(p,[0,1],[1,1.06]); op=interpolate(f-delay,[0,4],[0,1],CL); break;
    case 'revelacion':  sc=interpolate(s1,[0,1],[0.5,1]); op=interpolate(f-delay,[0,8],[0,1],CL); ty=interpolate(s1,[0,1],[120,0]); break;
    case 'flotar':      ty=Math.sin(f*0.055+i*2.1)*26; tx=Math.cos(f*0.038+i)*14; break;
    case 'flotar-lento':ty=Math.sin(f*0.028+i*1.3)*18; tx=Math.cos(f*0.022+i)*8; break;
    case 'rotar':       r=f*1.1; op=interpolate(f-delay,[0,8],[0,1],CL); break;
    case 'girar-lento': r=f*0.3; break;
    case 'manecilla':   r=f*4.8; break;
    case 'pulso':       sc=1+Math.sin(f*0.14)*0.07; op=op*(0.65+0.35*(Math.sin(f*0.14)*0.5+0.5)); break;
    case 'pulso-lento': sc=1+Math.sin(f*0.07)*0.04; op=op*(0.7+0.3*(Math.sin(f*0.07)*0.5+0.5)); break;
    case 'deslizar-izq':tx=interpolate(s1,[0,1],[-750,0]); op=interpolate(f-delay,[0,6],[0,1],CL); break;
    case 'deslizar-der':tx=interpolate(s1,[0,1],[750,0]); op=interpolate(f-delay,[0,6],[0,1],CL); break;
    case 'deslizar-arriba':ty=interpolate(s1,[0,1],[-700,0]); op=interpolate(f-delay,[0,6],[0,1],CL); break;
    case 'caer':        ty=interpolate(s1,[0,1],[-900,0]); op=interpolate(f-delay,[0,5],[0,1],CL); break;
    case 'subir':       ty=interpolate(s1,[0,1],[900,0])+Math.sin(f*0.05)*8; op=interpolate(f-delay,[0,5],[0,1],CL); break;
    case 'trazar':      trazo=interpolate(f-delay,[0,55],[0,1],EO(Easing.out(Easing.cubic))); op=interpolate(f-delay,[0,8],[0,1],CL); break;
    case 'parpadeo':    op=(Math.round(Math.sin(f*0.5)*0.5+0.5))*interpolate(f-delay,[0,8],[0,1],CL); break;
    case 'ondear':      ty=Math.sin(f*0.08)*35; r=Math.sin(f*0.06)*3; break;
    case 'zoom-out':    sc=interpolate(p,[0,1],[1.5,1.0]); op=interpolate(f-delay,[0,10],[0,1],CL); break;
    default:            sc=interpolate(s1,[0,1],[0.88,1]);
  }
  return {tx,ty,sc,r,op,trazo};
};

const leer = (s,a,d) => { const m=String(s||'').match(new RegExp(a+'="([^"]*)"')); return m?m[1]:d; };
const RAIZ = '<svg viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg">';
const envolver = (s) => /^\s*<svg/i.test(s) ? s : `${RAIZ}${s}</svg>`;
const LIENZO = {position:'absolute',left:0,top:0,width:1080,height:1920};

const Capa = ({svg,f,fps,dur,i}) => {
  const tipo = leer(svg,'data-anim','principal');
  const origen = leer(svg,'data-origen','540 960').split(/\s+/).map(Number);
  const a = mover(tipo,f,fps,dur,i);
  return (
    <div
      className={tipo==='trazar'?'capa-trazar':undefined}
      style={{...LIENZO, transform:`translate(${a.tx}px,${a.ty}px) rotate(${a.r}deg) scale(${a.sc})`, transformOrigin:`${origen[0]||540}px ${origen[1]||960}px`, opacity:a.op, '--p':a.trazo}}
      dangerouslySetInnerHTML={{__html:envolver(svg)}}
    />
  );
};

// ─── Cámara cinematográfica ───────────────────────────────────────────────
const CAMARAS = ['alejar','acercar','paneo-arriba','paneo-abajo','paneo-lado','paneo-diagonal','orbita','zoom-reverso'];

const Camara = ({tipo,f,fps,dur,children}) => {
  const p = interpolate(f,[0,Math.max(1,dur)],[0,1],EO(Easing.inOut(Easing.cubic)));
  let sc=1,tx=0,ty=0;
  switch(tipo) {
    case 'alejar':        sc=interpolate(f,[0,50],[1.5,1.05],EO(Easing.out(Easing.cubic)))*interpolate(p,[0,1],[1,1.06]); break;
    case 'acercar':       sc=interpolate(p,[0,0.6,1],[1.0,1.18,1.14],EO(Easing.inOut(Easing.cubic))); ty=interpolate(p,[0,1],[0,-60]); break;
    case 'paneo-arriba':  sc=1.14; ty=interpolate(p,[0,1],[130,-130]); break;
    case 'paneo-abajo':   sc=1.14; ty=interpolate(p,[0,1],[-130,130]); break;
    case 'paneo-lado':    sc=1.14; tx=interpolate(p,[0,1],[-80,80]); break;
    case 'paneo-diagonal':sc=1.18; tx=interpolate(p,[0,1],[-70,70]); ty=interpolate(p,[0,1],[90,-90]); break;
    case 'orbita':        sc=1.1; tx=Math.sin(f*0.025)*55; ty=Math.cos(f*0.018)*35; break;
    case 'zoom-reverso':  sc=interpolate(p,[0,1],[1.0,1.4]); ty=interpolate(p,[0,1],[0,80]); break;
    default:              sc=interpolate(p,[0,1],[1.0,1.1]);
  }
  return (
    <AbsoluteFill style={{transform:`translate(${tx}px,${ty}px) scale(${sc})`,transformOrigin:'540px 850px',overflow:'hidden'}}>
      {children}
    </AbsoluteFill>
  );
};

// ─── Una ilustración completa ─────────────────────────────────────────────
const DURACION_IL = 100; // frames por ilustración (~3.3s a 30fps)

const Ilustracion = ({capas, acento, fondo, idx, f, fps, dur}) => {
  const cam = CAMARAS[idx % CAMARAS.length];
  return (
    <Camara tipo={cam} f={f} fps={fps} dur={dur}>
      <Fondo3D acento={acento} fondo={fondo} f={f}/>
      {(capas||[]).map((svg,i) => <Capa key={i} svg={svg} f={f} fps={fps} dur={dur} i={i+1}/>)}
    </Camara>
  );
};

// ─── Cierre visual de marca (ilustración 14) ──────────────────────────────
const CierreVisual = ({acento, fondo, f, fps, dur}) => {
  const rayos = interpolate(f,[8,60],[0,1],EO(Easing.out(Easing.cubic)));
  const lat = 1 + Math.sin(f*0.08)*0.06;
  const col = hex3(acento);
  return (
    <Camara tipo="zoom-reverso" f={f} fps={fps} dur={dur}>
      <Fondo3D acento={acento} fondo={fondo} f={f}/>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={LIENZO}>
        {Array.from({length:18},(_,k)=>{
          const ang=(k/18)*Math.PI*2+f*0.0025, ini=170, fin=170+1000*rayos;
          return <line key={`r${k}`} x1={540+Math.cos(ang)*ini} y1={860+Math.sin(ang)*ini} x2={540+Math.cos(ang)*fin} y2={860+Math.sin(ang)*fin} stroke={k%3===0?C.lima:C.verde} strokeWidth={k%3===0?3:1.5} opacity={0.22}/>;
        })}
        {Array.from({length:5},(_,k)=>{
          const t=((f*0.7+k*52)%260)/260;
          return <circle key={`o${k}`} cx={540} cy={860} r={120+t*900} fill="none" stroke={C.verde} strokeWidth={3-t*2.2} opacity={(1-t)*0.5}/>;
        })}
        <circle cx={540} cy={860} r={260*lat} fill="url(#ee_luz_verde)" opacity={0.55}/>
        <circle cx={540} cy={860} r={70*lat} fill="none" stroke={C.verde} strokeWidth={4} filter="url(#ee_glow)" opacity={interpolate(f,[0,20],[0,0.9],CL)}/>
      </svg>
    </Camara>
  );
};

// ─── Transición entre ilustraciones ──────────────────────────────────────
const Flash = ({f}) => {
  const op = interpolate(f,[0,6],[0.55,0],CL);
  return <AbsoluteFill style={{backgroundColor:'#000',opacity:op,zIndex:40,pointerEvents:'none'}}/>;
};

// ─── Gancho con texto ─────────────────────────────────────────────────────
const spr2 = (f,fps,delay=0) => spr(f,fps,delay,{damping:14,stiffness:85});

const GanchoTexto = ({lineas, acento, f, fps}) => {
  const ls = (Array.isArray(lineas)?lineas:[]).filter(Boolean).slice(0,3);
  const sacudida = f<10 ? Math.sin(f*2.4)*interpolate(f,[0,10],[8,0],CL) : 0;
  return (
    <div style={{position:'absolute',left:0,right:0,bottom:300,padding:'0 80px',zIndex:10,transform:`translateX(${sacudida}px)`}}>
      {ls.map((l,i)=>{
        const ultima=i===ls.length-1&&ls.length>1, accentLine=i===1;
        const s=spr2(f,fps,8+i*10);
        return (
          <div key={i} style={{opacity:interpolate(f-(8+i*10),[0,7],[0,1],CL),transform:`translateY(${interpolate(s,[0,1],[70,0])}px)`,marginBottom:6}}>
            <span style={{
              fontFamily:ROBOTO, fontWeight:900, fontSize:108, lineHeight:1.0, letterSpacing:-2, display:'inline-block',
              color: ultima?C.negro:accentLine?C.verde:C.blanco,
              backgroundColor: ultima?acento:'transparent',
              padding: ultima?'4px 22px 10px':0,
              textShadow: ultima?'none':'0 3px 25px rgba(0,0,0,0.95)',
            }}>{l}</span>
          </div>
        );
      })}
      <div style={{
        marginTop:20, height:4, borderRadius:2,
        width:interpolate(Math.max(0,f-24),[0,28],[0,420],EO(Easing.out(Easing.cubic))),
        background:`linear-gradient(90deg,${acento},${C.verde})`,
      }}/>
    </div>
  );
};

// ─── Overlay degradado ────────────────────────────────────────────────────
const Overlay = () => (
  <div style={{
    position:'absolute',left:0,right:0,bottom:0,height:900,zIndex:5,
    background:'linear-gradient(180deg,rgba(10,10,10,0) 0%,rgba(10,10,10,0.6) 35%,rgba(10,10,10,0.95) 100%)',
  }}/>
);

// ─── UI persistente ───────────────────────────────────────────────────────
const Marca = ({f}) => (
  <img src={`data:image/svg+xml;base64,${LOGO_B64}`} style={{
    position:'absolute',left:796,top:1558,width:75,zIndex:20,
    filter:'brightness(0) invert(1)',
    opacity:interpolate(f,[0,12],[0,0.9],CL),
  }}/>
);

const BarraProgreso = ({f,dur}) => (
  <div style={{
    position:'absolute',bottom:0,left:0,zIndex:60,height:5,
    width:interpolate(f,[0,Math.max(1,dur)],[0,1080],CL),
    background:`linear-gradient(90deg,${C.rojo},#ff6b6b)`,
  }}/>
);

const ESTILOS = `
.capa-trazar path,.capa-trazar line,.capa-trazar polyline,.capa-trazar polygon,.capa-trazar circle,.capa-trazar ellipse,.capa-trazar rect {
  stroke-dasharray:4000; stroke-dashoffset:calc((1 - var(--p,0)) * 4000px);
}`;

// ─── Componente principal ─────────────────────────────────────────────────
export const EEVideo = ({ audioUrl, escenas }) => {
  const { durationInFrames, fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // Soporte legacy (escenas con claves) y nuevo (ilustraciones[])
  const data = escenas && typeof escenas === 'object' ? escenas : {};
  const ilu  = Array.isArray(data.ilustraciones) ? data.ilustraciones : [];
  const acento = data.color_acento || C.naranja;
  const fondo  = data.color_fondo  || C.negro;
  const gancho = data.gancho || {};

  // 13 ilustraciones de Claude + 1 cierre de código = 14 total
  const TOTAL = 14;
  const durIl  = Math.floor(durationInFrames / TOTAL);

  return (
    <AbsoluteFill style={{backgroundColor:fondo,fontFamily:ROBOTO}}>
      <style>{ESTILOS}</style>
      <Defs/>
      {audioUrl ? <Audio src={audioUrl}/> : null}

      {/* Ilustraciones 1-13 de Claude */}
      {Array.from({length:13}, (_,i) => {
        const desde = i * durIl;
        const hasta = i === 12 ? durationInFrames - durIl : (i+1) * durIl;
        const duracion = hasta - desde;
        const capas = ilu[i]?.capas || [];
        return (
          <Sequence key={`il${i}`} from={desde} durationInFrames={duracion}>
            <AbsoluteFill>
              <Ilustracion capas={capas} acento={acento} fondo={fondo} idx={i} f={frame-desde} fps={fps} dur={duracion}/>
              {/* Overlay solo en gancho (ilustración 1) */}
              {i === 0 && <Overlay/>}
              {/* Texto del gancho solo en ilustración 1 */}
              {i === 0 && <GanchoTexto lineas={gancho.lineas||[]} acento={acento} f={frame-desde} fps={fps}/>}
              <Marca f={frame-desde}/>
              <BarraProgreso f={frame} dur={durationInFrames}/>
            </AbsoluteFill>
          </Sequence>
        );
      })}

      {/* Ilustración 14: cierre de marca */}
      {(() => {
        const desde = 13 * durIl;
        const duracion = durationInFrames - desde;
        return (
          <Sequence key="cierre" from={desde} durationInFrames={duracion}>
            <AbsoluteFill>
              <CierreVisual acento={acento} fondo={fondo} f={frame-desde} fps={fps} dur={duracion}/>
              <Marca f={frame-desde}/>
              <BarraProgreso f={frame} dur={durationInFrames}/>
            </AbsoluteFill>
          </Sequence>
        );
      })()}

      {/* Flash de corte entre ilustraciones */}
      {Array.from({length:13}, (_,i) => {
        const desde = (i+1) * durIl - 3;
        return (
          <Sequence key={`fl${i}`} from={Math.max(0,desde)} durationInFrames={8}>
            <Flash f={frame-Math.max(0,desde)}/>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
