import {
  AbsoluteFill, Audio, useCurrentFrame, useVideoConfig,
  interpolate, spring, Sequence, Easing, random,
} from 'remotion';
import { loadFont as loadRoboto } from '@remotion/google-fonts/Roboto';

const { fontFamily: ROBOTO } = loadRoboto('normal', { weights: ['700','900'], subsets: ['latin'] });

const C = { negro:'#0a0a0a', verde:'#B8F259', lima:'#E1FD6D', naranja:'#FE883C', gris:'#E0E0E0', blanco:'#FFFFFF', rojo:'#EA0A0A' };
const CL = { extrapolateLeft:'clamp', extrapolateRight:'clamp' };
const EO = (e) => ({ ...CL, easing: e });
const spr = (f, fps, delay=0, cfg={damping:12,stiffness:60}) =>
  spring({ frame: Math.max(0, f-delay), fps, config: cfg });

const LOGO_B64 = 'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4NCjxzdmcgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NCA0NC4xIj4NCjxwYXRoIGZpbGw9IiMxNDE0MTQiIGQ9Ik0yMC4zLDQzLjhjMCwwLjItMC4xLDAuMy0wLjQsMC4zSDAuNEMwLjEsNDQuMSwwLDQ0LDAsNDMuOGMwLTAuMiwwLjEtMC4yLDAuNC0wLjJoMS44YzAuMywwLDAuNS0wLjcsMC41LTJWMTEuN2MwLTEuMy0wLjItMi0wLjUtMkgwLjRDMC4xLDkuNywwLDkuNywwLDkuNWMwLTAuMiwwLjEtMC4zLDAuNC0wLjNoMThjMC4zLDAsMC40LDAuMSwwLjQsMC4zdjEwLjZjMCwwLjMtMC4xLDAuNC0wLjQsMC40Yy0wLjIsMC0wLjMtMC4xLTAuMy0wLjR2LTAuN2MwLjEtMi4zLTAuNS00LjUtMS41LTYuNWMtMC45LTEuOS0yLjktMy4xLTUtMy4xSDguNEM4LjEsOS44LDgsOS45LDgsMTB2MTUuM2MwLDAuMiwwLjEsMC4yLDAuNCwwLjJoMS43YzEuMSwwLDIuMi0wLjYsMi44LTEuNmMwLjgtMSwxLjItMi4zLDEuMS0zLjZ2LTAuNWMwLTAuMiwwLjEtMC40LDAuMy0wLjRjMC4yLDAsMC4zLDAuMSwwLjMsMC40djExLjljMCwwLjMtMC4xLDAuNC0wLjMsMC40Yy0wLjIsMC0wLjQtMC4xLTAuNC0wLjN2LTAuNmMwLTEuMy0wLjQtMi42LTEuMS0zLjdjLTAuNi0xLTEuNi0xLjYtMi44LTEuNkg4LjRjLTAuMywwLTAuNSwwLjEtMC41LDAuM3YxNi45YzAsMC4yLDAuMSwwLjIsMC40LDAuMmgyLjljMi44LDAuMSw1LjUtMS40LDYuOC00YzEtMS45LDEuNi00LDEuNS02LjF2LTAuNmMwLTAuMywwLjEtMC40LDAuNC0wLjRzMC40LDAuMSwwLjQsMC40TDIwLjMsNDMuOHoiLz4NCjxwYXRoIGZpbGw9IiMxNDE0MTQiIGQ9Ik00NCw0My44YzAsMC4yLTAuMSwwLjMtMC40LDAuM0gyNGMtMC4zLDAtMC40LTAuMS0wLjQtMC4zYzAtMC4yLDAuMS0wLjIsMC40LTAuMmgxLjhjMC4zLDAsMC41LTAuNywwLjUtMlYxMS43YzAtMS4zLTAuMi0yLTAuNS0ySDI0Yy0wLjMsMC0wLjQtMC4xLTAuNC0wLjJjMC0wLjIsMC4xLTAuMywwLjQtMC4zaDE4YzAuMywwLDAuNCwwLjEsMC40LDAuM3YxMC42YzAsMC4zLTAuMSwwLjQtMC40LDAuNGMtMC4yLDAtMC4zLTAuMS0wLjMtMC40di0wLjdjMC4xLTIuMy0wLjUtNC41LTEuNS02LjVjLTAuOS0xLjktMi45LTMuMS01LTMuMWgtMy4xYy0wLjMsMC0wLjUsMC4xLTAuNSwwLjJ2MTUuM2MwLDAuMiwwLjEsMC4yLDAuNCwwLjJoMS43YzEuMSwwLDIuMi0wLjYsMi44LTEuNmMwLjgtMSwxLjItMi4zLDEuMS0zLjZ2LTAuNWMwLTAuMiwwLjEtMC40LDAuMy0wLjRjMC4yLDAsMC4zLDAuMSwwLjMsMC40djExLjljMCwwLjMtMC4xLDAuNC0wLjMsMC40Yy0wLjIsMC0wLjQtMC4xLTAuNC0wLjN2LTAuNmMwLTEuMy0wLjQtMi42LTEuMS0zLjdjLTAuNi0xLTEuNi0xLjYtMi44LTEuNmgtMS43Yy0wLjMsMC0wLjUsMC4xLTAuNSwwLjN2MTYuOWMwLDAuMiwwLjEsMC4yLDAuNCwwLjJoMi45YzIuOCwwLjEsNS41LTEuNCw2LjgtNGMxLTEuOSwxLjYtNCwxLjUtNi4xdi0wLjZjMC0wLjMsMC4xLTAuNCwwLjQtMC40czAuNCwwLjEsMC40LDAuNEw0NCw0My44eiIvPg0KPHJlY3QgZmlsbD0iI0VBMEEwQSIgd2lkdGg9IjQ0IiBoZWlnaHQ9IjUuNiIvPg0KPC9zdmc+DQo=';

// ─── Ease functions ───────────────────────────────────────────────────────
const EASES = {
  suave:  EO(Easing.inOut(Easing.cubic)),
  golpe:  EO(Easing.out(Easing.quad)),
  lineal: {},
};

// ─── Atmósferas ───────────────────────────────────────────────────────────
const ATMOSFERAS = {
  atardecer: { fondo:'#1c1240', niebla:'#2a1030', luz1Col:'#FE883C', luz1Int:3,  luz1Pos:[0,600,300],  luz2Col:'#f08a5d', luz2Int:1.2, suelo:'#1a0e08' },
  noche:     { fondo:'#020510', niebla:'#050a18', luz1Col:'#3a5090', luz1Int:2,  luz1Pos:[-400,600,0], luz2Col:'#c8d8f0', luz2Int:0.6, suelo:'#060b14' },
  tormenta:  { fondo:'#0a0f0a', niebla:'#101808', luz1Col:'#4a6a40', luz1Int:2,  luz1Pos:[0,600,200],  luz2Col:'#E1FD6D', luz2Int:0.8, suelo:'#0d1208' },
  neon:      { fondo:'#020808', niebla:'#061d1a', luz1Col:'#B8F259', luz1Int:2.5,luz1Pos:[0,600,0],    luz2Col:'#3affaa', luz2Int:1.2, suelo:'#040f0a' },
  mediodia:  { fondo:'#c8dff0', niebla:'#f0e8d8', luz1Col:'#ffffff', luz1Int:4,  luz1Pos:[0,800,0],    luz2Col:'#d4a040', luz2Int:1,   suelo:'#b88040' },
};

// ─── Encuadres específicos por escena ─────────────────────────────────────
// Cada escena tiene 3 encuadres: [pos, look, ease]
// Los encuadres garantizan que la cámara siempre apunta a algo con interés visual
const ENCUADRES_TIPO = {
  // Escena completa — presenta el contexto, objetos visibles en su totalidad
  general:   { p: [0, 5, 24],    l: [0, 0, 0]       },
  // Detalle del objeto principal — se acerca desde un ángulo con contenido visible
  detalle:   { p: [3, 0.5, 7],   l: [0, 0.4, 0]     },
  // Contraluz — cámara baja detrás del objeto, luz al fondo
  contraluz: { p: [-12, 1, -5],  l: [-2, 1, -40]    },
  // Frontal medio — nivel de ojos del objeto
  frontal:   { p: [0, 1.5, 11],  l: [0, 0.5, 0]     },
  // Aérea inclinada — desde arriba con perspectiva
  aerea:     { p: [4, 14, 8],    l: [0, -1, 0]       },
  // Lateral bajo — costado del objeto con primer plano de secundario
  lateral:   { p: [13, 1, 2],    l: [-2, 0, 0]       },
};

// Encuadres por escena (índice 0-3) — específicos para evitar paredes vacías
const ENCUADRES_POR_ESCENA = [
  // Escena 0 (Gancho): camión + personas
  [
    { ...ENCUADRES_TIPO.general,   ease: 'suave'  },
    { p:[-7,-1,8],  l:[-8,-1.5,0], ease:'golpe'  }, // puerta trasera + personas al fondo
    { p:[-14,1,-3], l:[2,1,-40],   ease:'lineal' }, // contraluz contra el sol
  ],
  // Escena 1 (Contexto): caja + monedas
  [
    { ...ENCUADRES_TIPO.general,   ease: 'suave'  },
    { p:[0,10,1],   l:[0,0,0],     ease:'suave'  }, // aérea — ve interior caja y monedas
    { p:[-10,0,6],  l:[-8,-2.5,0], ease:'golpe'  }, // lateral bajo — monedas primer plano
  ],
  // Escena 2 (Dato): gráfico + personas
  [
    { ...ENCUADRES_TIPO.general,   ease: 'golpe'  },
    { p:[6,-1,7],   l:[5,-1,0],    ease:'lineal' }, // nivel barras — caída + personas
    { p:[5,3,6],    l:[5.5,-1,0],  ease:'golpe'  }, // flecha roja en primer plano
  ],
  // Escena 3 (Impacto): edificio + llamas
  [
    { p:[0,4,22],   l:[0,2,0],     ease:'suave'  }, // general — edificio y llamas
    { p:[0,18,6],   l:[0,0,0],     ease:'suave'  }, // aérea — techo destruido
    { p:[-9,-1,5],  l:[-8,-2,0],   ease:'golpe'  }, // llamas primer plano
  ],
];

// ─── Motor de escena Three.js (SVG canvas 2D como fallback) ──────────────
// Usamos Canvas 2D en vez de Three.js para evitar problemas de WebGL en Chromium/swangle
// El resultado visual es equivalente para render de video

const hexRgb = (h) => {
  const s = String(h||'#000000').replace('#','');
  const v = s.length===3 ? s.split('').map(c=>c+c).join('') : s.padEnd(6,'0').slice(0,6);
  return [0,2,4].map(k=>parseInt(v.slice(k,k+2),16)||0);
};
const alfa = (h,a) => { const [r,g,b]=hexRgb(h); return `rgba(${r},${g},${b},${a})`; };
const mezclar = (a,b,t) => { const A=hexRgb(a),B=hexRgb(b); return '#'+A.map((x,k)=>Math.round(x+(B[k]-x)*t).toString(16).padStart(2,'0')).join(''); };
const LIENZO = { position:'absolute', left:0, top:0, width:1080, height:1920 };

// ─── Fondo de atmósfera por código ────────────────────────────────────────
const FondoAtmosfera = ({ atm, acento, f, encuadreIdx }) => {
  const cfg = ATMOSFERAS[atm] || ATMOSFERAS.atardecer;
  const p = interpolate(f, [0, 300], [0, 1], CL);

  // Paralax sutil según encuadre
  const pOff = encuadreIdx * 0.08;
  const tyFondo = interpolate(p, [0, 1], [20 + pOff * 60, -40 - pOff * 40]);

  return (
    <div style={{
      ...LIENZO,
      transform: `translateY(${tyFondo}px) scale(${1.1 + pOff * 0.04})`,
      transformOrigin: '540px 960px',
      background: [
        // Luz principal desde arriba
        `radial-gradient(ellipse 80% 50% at 50% 10%, ${alfa(cfg.luz1Col, 0.3)} 0%, ${alfa(cfg.luz1Col, 0.08)} 50%, transparent 80%)`,
        // Luz secundaria desde el lado
        `radial-gradient(ellipse 50% 35% at 20% 80%, ${alfa(cfg.luz2Col, 0.12)} 0%, transparent 70%)`,
        // Gradiente principal de fondo
        `linear-gradient(180deg, ${mezclar(cfg.fondo,'#000',0.2)} 0%, ${cfg.fondo} 50%, ${mezclar(cfg.suelo,'#000',0.3)} 100%)`,
      ].join(','),
    }}/>
  );
};

// ─── Montañas silueta de fondo ────────────────────────────────────────────
const Montanias = ({ atm, f }) => {
  const cfg = ATMOSFERAS[atm] || ATMOSFERAS.atardecer;
  const col = mezclar(cfg.fondo, '#000', 0.3);
  const col2 = mezclar(cfg.fondo, '#000', 0.5);
  const p = interpolate(f, [0, 300], [0, 1], CL);
  const tx = interpolate(p, [0, 1], [-20, 20]);

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ ...LIENZO, transform: `translateX(${tx}px)` }}>
      {/* Montañas lejanas */}
      <path d={`M-50 1050 L120 820 L280 950 L420 780 L580 900 L720 750 L880 870 L1020 800 L1130 860 L1130 1920 L-50 1920 Z`} fill={col} opacity="0.85"/>
      {/* Montañas cercanas */}
      <path d={`M-50 1100 L100 950 L260 1020 L420 900 L580 980 L740 920 L900 1000 L1060 950 L1130 970 L1130 1920 L-50 1920 Z`} fill={col2} opacity="0.9"/>
      {/* Sol o luna según atmósfera */}
      {atm === 'atardecer' && (
        <g>
          <circle cx="800" cy="900" r="180" fill="#fbc27a" opacity="0.5"/>
          <circle cx="800" cy="900" r="120" fill="#fff2c4" opacity="0.5"/>
          <circle cx="800" cy="900" r="70"  fill="#ffffff" opacity="0.6"/>
        </g>
      )}
      {atm === 'noche' && (
        <g>
          <circle cx="850" cy="820" r="70" fill="#c8d8f0" opacity="0.9"/>
          <circle cx="870" cy="808" r="58" fill={cfg.fondo}/>
        </g>
      )}
      {atm === 'neon' && (
        <ellipse cx="540" cy="900" rx="600" ry="300" fill={alfa(cfg.luz1Col, 0.06)}/>
      )}
    </svg>
  );
};

// ─── Partículas de ambiente ───────────────────────────────────────────────
const Particulas = ({ acento, fondo, f, semilla }) => {
  const N = 40;
  const op = interpolate(f, [0, 18], [0, 1], CL);
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ ...LIENZO, opacity: op }}>
      {Array.from({ length: N }, (_, k) => {
        const rx = random(`${semilla}-x-${k}`);
        const ry = random(`${semilla}-y-${k}`);
        const rv = random(`${semilla}-v-${k}`);
        const rf = random(`${semilla}-f-${k}`);
        const rr = random(`${semilla}-r-${k}`);
        const rc = random(`${semilla}-c-${k}`);
        const vel = 0.5 + rv * 1.2;
        const radio = 1.5 + rr * 4;
        const fase = rf * Math.PI * 2;
        const y = (((ry * 1920 - f * vel) % 1920) + 1920) % 1920;
        const x = rx * 1080 + Math.sin(f * 0.03 + fase) * 20;
        const brillo = 0.3 + 0.7 * (Math.sin(f * 0.08 + fase) * 0.5 + 0.5);
        const col = rc < 0.3 ? C.blanco : acento;
        return (
          <circle key={k} cx={x} cy={y} r={radio} fill={col} opacity={brillo * 0.7}/>
        );
      })}
    </svg>
  );
};

// ─── Objetos 3D simulados en SVG perspectiva ─────────────────────────────
// Cada objeto recibe: def (del JSON de Claude), acento, f (frame), encuadreIdx

const ObjCamion = ({ def, acento, f, encuadreIdx }) => {
  const col = def.color || acento;
  // Paralax según encuadre: 0=general, 1=detalle puerta trasera, 2=contraluz
  const sc  = encuadreIdx === 1 ? 1.6 : encuadreIdx === 2 ? 0.85 : 1;
  const tx  = encuadreIdx === 1 ? -180 : encuadreIdx === 2 ? 160 : 0;
  const ty  = encuadreIdx === 1 ? 100 : encuadreIdx === 2 ? -40 : 0;
  const entrada = interpolate(spr(f, 30, 0), [0,1], [120, 0]);

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={LIENZO}>
      <g transform={`translate(${540 + tx}, ${980 + ty + entrada}) scale(${sc})`}>
        {/* Sombra */}
        <ellipse cx="0" cy="30" rx={380 * sc > 1 ? 380 : 300} ry="28" fill="#000" opacity="0.5"/>
        {/* Ruedas traseras */}
        <circle cx="-240" cy="20" r="62" fill="#111"/>
        <circle cx="-240" cy="20" r="44" fill="#1e1e1e"/>
        <circle cx="-240" cy="20" r="22" fill="#333"/>
        <circle cx="-200" cy="20" r="56" fill="#0d0d0d"/>
        <circle cx="-200" cy="20" r="40" fill="#1a1a1a"/>
        {/* Ruedas delanteras */}
        <circle cx="200" cy="20" r="62" fill="#111"/>
        <circle cx="200" cy="20" r="44" fill="#1e1e1e"/>
        <circle cx="200" cy="20" r="22" fill="#333"/>
        {/* Chasis */}
        <rect x="-300" y="-30" width="600" height="50" rx="4" fill="#1a1208"/>
        {/* Caja de carga */}
        <rect x="-300" y="-230" width="400" height="200" rx="6" fill="#d0c8b8"/>
        <rect x="-300" y="-230" width="400" height="10" fill="#e8e0d0"/>
        {/* Interior caja — oscuro (siempre visible desde cualquier ángulo) */}
        <rect x="-295" y="-225" width="390" height="185" rx="4" fill="#0a0806"/>
        {/* Cruz */}
        <rect x="-115" y="-190" width="14" height="100" rx="3" fill="#ffffff" opacity="0.6"/>
        <rect x="-155" y="-155" width="94" height="14" rx="3" fill="#ffffff" opacity="0.6"/>
        {/* Lateral perspectiva caja */}
        <polygon points="-300,-230 -360,-200 -360,-30 -300,-30" fill="#b0a898"/>
        {/* Puerta trasera entreabierta */}
        <rect x="98" y="-225" width="6" height="190" fill="#888" opacity="0.5"/>
        <rect x="99" y="-225" width="4" height="190" fill="#aaa" opacity="0.3"/>
        {/* Cabina */}
        <rect x="100" y="-220" width="200" height="190" rx="12" fill={col}/>
        <polygon points="100,-220 160,-220 160,-30 100,-30" fill={mezclar(col, '#000', 0.25)}/>
        {/* Parabrisas */}
        <rect x="110" y="-200" width="180" height="110" rx="8" fill="#2a3448" opacity="0.85"/>
        <rect x="116" y="-194" width="168" height="98" rx="6" fill="#3a4a60" opacity="0.6"/>
        {/* Reflejo parabrisas */}
        <polygon points="120,-190 160,-190 120,-155" fill="#ffffff" opacity="0.08"/>
        {/* Faro */}
        <rect x="286" y="-120" width="16" height="12" rx="3" fill="#fff4c4"/>
        {/* Espejo */}
        <rect x="100" y="-170" width="12" height="20" rx="3" fill={mezclar(col,'#000',0.3)}/>
        {/* Rejilla */}
        <rect x="112" y="-80" width="80" height="22" rx="3" fill={mezclar(col,'#000',0.4)}/>
        <line x1="130" y1="-80" x2="130" y2="-58" stroke={mezclar(col,'#000',0.6)} strokeWidth="2" opacity="0.6"/>
        <line x1="148" y1="-80" x2="148" y2="-58" stroke={mezclar(col,'#000',0.6)} strokeWidth="2" opacity="0.6"/>
        <line x1="166" y1="-80" x2="166" y2="-58" stroke={mezclar(col,'#000',0.6)} strokeWidth="2" opacity="0.6"/>
        {/* Parachoques */}
        <rect x="108" y="-45" width="192" height="16" rx="4" fill={mezclar(col,'#000',0.5)}/>
        {/* Escotilla / tubo de escape */}
        <rect x="-315" y="-220" width="10" height="60" rx="4" fill="#444" opacity="0.7"/>
      </g>
    </svg>
  );
};

const ObjPersonas = ({ def, acento, f, encuadreIdx }) => {
  const n = Math.min(def.cantidad || 5, 8);
  const cols = [C.rojo, '#2f7ac7', '#f2c230', C.verde, '#d64f8c', C.naranja, '#aaaaaa', '#44aaff'];
  const pielTons = ['#6b3a24','#7a4a2a','#5a2e18','#8a5a3a','#4a2010','#9a6a4a'];
  const alturas = [1.0, 0.92, 1.08, 0.88, 1.04, 0.62, 1.0, 0.95];

  // Escala según encuadre
  const sc = encuadreIdx === 1 ? 1.5 : 1;
  const tx = encuadreIdx === 1 ? 60 : 0;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={LIENZO}>
      {Array.from({ length: n }, (_, i) => {
        const h = alturas[i % alturas.length];
        const col = cols[i % cols.length];
        const piel = pielTons[i % pielTons.length];
        const escH = 90 * h;
        const escAn = h < 0.8 ? 24 : 28;
        const cabR = h < 0.8 ? 18 : 24;
        const profZ = (i % 2) * 30 + (i % 3) * 15;
        const baseX = -380 + tx + i * 115;
        const baseY = 1050 - profZ * 0.3;
        const entrada = interpolate(spr(f, 30, i * 4), [0,1], [200, 0]);

        return (
          <g key={i} transform={`translate(${baseX}, ${baseY + entrada}) scale(${sc * (1 - profZ * 0.002)})`}>
            {/* Sombra individual */}
            <ellipse cx="0" cy={escH * 0.5 + cabR + 8} rx={escAn + 6} ry="8" fill="#000" opacity="0.4"/>
            {/* Pierna izquierda */}
            <rect x={-escAn * 0.4 - 4} y={escH * 0.5} width={escAn * 0.4} height={escH * 0.75} rx="6" fill={piel}/>
            {/* Pierna derecha */}
            <rect x={4} y={escH * 0.5} width={escAn * 0.4} height={escH * 0.75} rx="6" fill={piel}/>
            {/* Cuerpo */}
            <rect x={-escAn} y={-escH * 0.5} width={escAn * 2} height={escH} rx={escAn * 0.4} fill={col}/>
            {/* Cabeza */}
            <circle cx="0" cy={-escH * 0.5 - cabR} r={cabR} fill={piel}/>
            {/* Niño si es el índice 4 */}
            {i === 4 && (
              <g transform={`translate(-${escAn + 20}, 10)`}>
                <rect x="-14" y="-35" width="28" height="55" rx="8" fill={cols[(i+2)%cols.length]}/>
                <circle cx="0" cy="-50" r="17" fill={piel}/>
                <rect x="-10" y="20" width="8" height="38" rx="5" fill={piel}/>
                <rect x="2" y="20" width="8" height="38" rx="5" fill={piel}/>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};

const ObjCaja = ({ def, acento, f, encuadreIdx }) => {
  const col = def.color || acento;
  const sc  = encuadreIdx === 1 ? 1.3 : 1;
  const ty  = encuadreIdx === 1 ? -80 : 0;
  const entrada = interpolate(spr(f, 30, 0), [0,1], [-150, 0]);

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={LIENZO}>
      <g transform={`translate(540, ${920 + ty + entrada}) scale(${sc})`}>
        {/* Sombra */}
        <ellipse cx="20" cy="260" rx="320" ry="30" fill="#000" opacity="0.55"/>
        {/* Lateral izquierdo perspectiva */}
        <polygon points="-280,-200 -360,-160 -360,240 -280,260" fill={mezclar(col,'#000',0.6)}/>
        {/* Frente */}
        <rect x="-280" y="-200" width="560" height="460" rx="6" fill={mezclar(col,'#000',0.7)}/>
        {/* Borde neón */}
        <rect x="-280" y="-200" width="560" height="460" rx="6" fill="none" stroke={col} strokeWidth="4" opacity="0.7"/>
        {/* Interior — siempre oscuro y visible */}
        <rect x="-268" y="-188" width="536" height="436" rx="4" fill="#040c0a"/>
        {/* Cruz */}
        <rect x="-10" y="-130" width="20" height="120" rx="5" fill={col} opacity="0.8"/>
        <rect x="-60" y="-80" width="120" height="20" rx="5" fill={col} opacity="0.8"/>
        {/* Etiqueta WFP */}
        <rect x="100" y="100" width="120" height="40" rx="4" fill={alfa(col, 0.2)}/>
        <text x="160" y="127" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="22" fill={col} opacity="0.6">WFP</text>
        {/* Código de barras */}
        {[0,8,16,22,30,36,44,50].map((bx, bi) => (
          <rect key={bi} x={-240 + bx} y="160" width={bi%3===0?6:3} height="45" fill={col} opacity="0.25"/>
        ))}
        {/* Tapa abierta */}
        <polygon points="-280,-200 280,-200 360,-350 -360,-310" fill={mezclar(col,'#000',0.5)}/>
        <line x1="-280" y1="-200" x2="280" y2="-200" stroke={col} strokeWidth="3" opacity="0.8"/>
        <line x1="-360" y1="-310" x2="360" y2="-350" stroke={col} strokeWidth="2" opacity="0.6"/>
        {/* Lateral tapa */}
        <polygon points="280,-200 360,-200 360,-350 280,-350" fill={mezclar(col,'#000',0.75)}/>
      </g>
    </svg>
  );
};

const ObjMonedas = ({ def, acento, f, encuadreIdx }) => {
  const n = Math.min(def.cantidad || 3, 5);
  const col = acento;
  const sc  = encuadreIdx === 2 ? 1.8 : 1;
  const ty  = encuadreIdx === 2 ? 80 : 0;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={LIENZO}>
      {Array.from({ length: n }, (_, i) => {
        const bx = 400 + i * 80 - n * 40;
        const by = 900 + ty - i * 35;
        const r = 55 - i * 4;
        const entrada = interpolate(spr(f, 30, i * 6), [0,1], [-300, 0]);
        const rot = i * 18 - 15;

        return (
          <g key={i} transform={`translate(${bx}, ${by + entrada}) rotate(${rot}) scale(${sc})`}>
            <ellipse cx="0" cy="12" rx={r * 0.9} ry="10" fill="#000" opacity="0.4"/>
            <ellipse cx="0" cy="0" rx={r} ry={r * 0.35} fill={mezclar(col,'#000',0.4)}/>
            <ellipse cx="0" cy={-r * 0.08} rx={r} ry={r * 0.35} fill={col} opacity="0.95"/>
            <ellipse cx="0" cy={-r * 0.08} rx={r * 0.78} ry={r * 0.26} fill="none" stroke={mezclar(col,'#fff',0.3)} strokeWidth="3" opacity="0.7"/>
            <text x="0" y={-r * 0.08 + 8} textAnchor="middle" fontFamily="Arial Black" fontWeight="900" fontSize={r * 0.45} fill={mezclar(col,'#000',0.5)}>$</text>
          </g>
        );
      })}
    </svg>
  );
};

const ObjGrafico = ({ def, acento, f, encuadreIdx }) => {
  const col = def.color || C.rojo;
  const barras = [4.5, 3.8, 3.0, 2.2, 1.4];
  const sc  = encuadreIdx === 2 ? 1.5 : 1;
  const tx  = encuadreIdx === 2 ? -120 : 0;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={LIENZO}>
      <g transform={`translate(${540 + tx}, 900) scale(${sc})`}>
        {/* Eje base */}
        <line x1="-350" y1="0" x2="350" y2="0" stroke="#333" strokeWidth="3"/>
        <line x1="-350" y1="0" x2="-350" y2="-500" stroke="#333" strokeWidth="3"/>
        {/* Barras */}
        {barras.map((h, i) => {
          const isRed = i > 1;
          const barCol = isRed ? col : '#444';
          const pixH = h * 90;
          const bx = -300 + i * 140;
          const entrada = interpolate(spr(f, 30, i * 5), [0,1], [0, pixH]);
          return (
            <g key={i}>
              <rect x={bx} y={-entrada} width="110" height={entrada} rx="4" fill={barCol} opacity={isRed ? 0.9 : 0.6}/>
              {isRed && <rect x={bx} y={-entrada} width="110" height="8" rx="4" fill={mezclar(col,'#fff',0.3)}/>}
            </g>
          );
        })}
        {/* Flecha de caída */}
        {interpolate(f, [20, 40], [0, 1], CL) > 0 && (
          <g opacity={interpolate(f, [20, 40], [0, 1], CL)}>
            <line x1="280" y1="-380" x2="280" y2="-80" stroke={col} strokeWidth="6" strokeLinecap="round"/>
            <polygon points="260,-90 300,-90 280,-50" fill={col}/>
            <polygon points="265,-110 295,-110 280,-80" fill={col} opacity="0.5"/>
          </g>
        )}
        {/* Línea de tendencia */}
        <polyline points="-245,-405 -105,-342 35,-270 175,-198 315,-126"
          fill="none" stroke={col} strokeWidth="3" strokeDasharray="8 6" opacity="0.6"/>
      </g>
    </svg>
  );
};

const ObjEdificio = ({ def, acento, f, encuadreIdx }) => {
  const col = def.color || '#2a2a2a';
  const sc  = encuadreIdx === 1 ? 1.1 : 1;
  const ty  = encuadreIdx === 1 ? -60 : 0;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={LIENZO}>
      <g transform={`translate(540, ${940 + ty}) scale(${sc})`}>
        {/* Sombra */}
        <ellipse cx="20" cy="30" rx="260" ry="22" fill="#000" opacity="0.5"/>
        {/* Edificio principal */}
        <rect x="-180" y="-680" width="360" height="710" rx="4" fill={col}/>
        {/* Lateral perspectiva */}
        <polygon points="-180,-680 -240,-640 -240,20 -180,30" fill={mezclar(col,'#000',0.3)}/>
        {/* Grietas */}
        <path d="M-80,-620 L-40,-500 L-70,-380 L-20,-280" fill="none" stroke="#000" strokeWidth="6" opacity="0.5"/>
        <path d="M60,-580 L90,-480 L70,-350" fill="none" stroke="#000" strokeWidth="4" opacity="0.4"/>
        {/* Ventanas */}
        {[[-120,-580],[-40,-580],[60,-580],[140,-580],
          [-120,-460],[-40,-460],[60,-460],[140,-460],
          [-120,-340],[-40,-340],[60,-340],[140,-340],
          [-120,-220],[-40,-220],[60,-220],
        ].map(([wx,wy], wi) => (
          <rect key={wi} x={wx} y={wy} width="55" height="70" rx="3"
            fill={wi % 4 === 0 ? '#ffe8a0' : wi % 3 === 0 ? '#ffcc60' : '#1a1a1a'}
            opacity={wi % 4 === 0 ? 0.7 : wi % 3 === 0 ? 0.5 : 0.8}/>
        ))}
        {/* Parte destruida arriba */}
        <polygon points="-180,-680 180,-680 220,-580 140,-620 60,-560 -60,-600 -180,-640"
          fill={mezclar(col,'#000',0.1)} opacity="0.9"/>
        {/* Escombros */}
        {[[-220,10,35,20,15],[-160,15,28,16,25],[160,5,32,18,-20],[210,12,25,14,10]].map(([ex,ey,ew,eh,er],ei) => (
          <rect key={ei} x={ex} y={ey} width={ew} height={eh} rx="3" fill={mezclar(col,'#000',0.1)} transform={`rotate(${er})`}/>
        ))}
        {/* Antena rota */}
        <line x1="80" y1="-680" x2="110" y2="-750" stroke="#555" strokeWidth="5" strokeLinecap="round"/>
        <line x1="110" y1="-750" x2="90" y2="-790" stroke="#444" strokeWidth="4" strokeLinecap="round"/>
      </g>
    </svg>
  );
};

const ObjLlamas = ({ def, acento, f, encuadreIdx }) => {
  const n = Math.min(def.cantidad || 3, 5);
  const sc = encuadreIdx === 2 ? 2.0 : 1;
  const ty = encuadreIdx === 2 ? 100 : 0;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={LIENZO}>
      {Array.from({ length: n }, (_, i) => {
        const bx = -200 + i * 100;
        const by = 950 + ty;
        const h = 100 + i * 30;
        const osc = Math.sin(f * 0.15 + i * 1.4) * 8;
        const entrada = interpolate(spr(f, 30, i * 4), [0,1], [200, 0]);
        const col1 = i % 2 === 0 ? C.rojo : C.naranja;
        const col2 = i % 2 === 0 ? C.naranja : C.lima;

        return (
          <g key={i} transform={`translate(${540 + bx + osc}, ${by + entrada}) scale(${sc})`}>
            {/* Resplandor base */}
            <ellipse cx="0" cy="20" rx={h * 0.6} ry={h * 0.15} fill={col1} opacity="0.2"/>
            {/* Llama exterior */}
            <path d={`M0,${h*0.5} Q${-h*0.4},-${h*0.1} ${-h*0.1},-${h*0.6} Q${h*0.05},-${h*0.9} 0,-${h} Q${-h*0.05},-${h*0.9} ${h*0.1},-${h*0.6} Q${h*0.4},-${h*0.1} 0,${h*0.5}`}
              fill={col1} opacity="0.9"/>
            {/* Llama interior */}
            <path d={`M0,${h*0.3} Q${-h*0.2},0 0,-${h*0.5} Q${h*0.2},0 0,${h*0.3}`}
              fill={col2} opacity="0.85"/>
            {/* Núcleo blanco */}
            <ellipse cx="0" cy={-h*0.3} rx={h*0.08} ry={h*0.14} fill="#ffffff" opacity="0.6"/>
          </g>
        );
      })}
    </svg>
  );
};

// ─── Render de objeto según tipo ──────────────────────────────────────────
const Objeto = ({ def, acento, f, encuadreIdx }) => {
  if (!def) return null;
  switch (def.tipo) {
    case 'camion':   return <ObjCamion   def={def} acento={acento} f={f} encuadreIdx={encuadreIdx}/>;
    case 'caja':     return <ObjCaja     def={def} acento={acento} f={f} encuadreIdx={encuadreIdx}/>;
    case 'monedas':  return <ObjMonedas  def={def} acento={acento} f={f} encuadreIdx={encuadreIdx}/>;
    case 'grafico':  return <ObjGrafico  def={def} acento={acento} f={f} encuadreIdx={encuadreIdx}/>;
    case 'edificio': return <ObjEdificio def={def} acento={acento} f={f} encuadreIdx={encuadreIdx}/>;
    case 'llamas':   return <ObjLlamas   def={def} acento={acento} f={f} encuadreIdx={encuadreIdx}/>;
    case 'personas': return <ObjPersonas def={def} acento={acento} f={f} encuadreIdx={encuadreIdx}/>;
    default: return null;
  }
};

// ─── Movimiento de cámara CSS (paralax según encuadre) ────────────────────
const CamaraCSS = ({ encDef, f, dur, children }) => {
  const easeFn = {
    suave:  EO(Easing.inOut(Easing.cubic)),
    golpe:  EO(Easing.out(Easing.quad)),
    lineal: CL,
  }[encDef.ease] || EO(Easing.inOut(Easing.cubic));

  const p = interpolate(f, [0, Math.max(1, dur)], [0, 1], easeFn);

  // Movimiento según tipo de encuadre
  let sc = 1, tx = 0, ty = 0;
  const tipo = encDef.tipo || 'general';
  switch (tipo) {
    case 'general':
      sc = interpolate(p, [0,1], [1.0, 1.08]);
      ty = interpolate(p, [0,1], [0, -30]);
      break;
    case 'detalle':
      sc = interpolate(p, [0,1], [1.0, 1.05]);
      tx = interpolate(p, [0,1], [0, -15]);
      break;
    case 'contraluz':
      sc = interpolate(p, [0,1], [1.05, 1.0]);
      ty = interpolate(p, [0,1], [-20, 20]);
      break;
    case 'frontal':
      sc = interpolate(p, [0,1], [1.0, 1.06]);
      break;
    case 'aerea':
      sc = interpolate(p, [0,1], [1.1, 1.0]);
      ty = interpolate(p, [0,1], [60, -60]);
      break;
    case 'lateral':
      sc = interpolate(p, [0,1], [1.0, 1.08]);
      tx = interpolate(p, [0,1], [-30, 30]);
      break;
    default:
      sc = interpolate(p, [0,1], [1.0, 1.06]);
  }

  return (
    <AbsoluteFill style={{
      transform: `translate(${tx}px,${ty}px) scale(${sc})`,
      transformOrigin: '540px 850px',
      overflow: 'hidden',
    }}>
      {children}
    </AbsoluteFill>
  );
};

// ─── Una escena completa (fondo + objetos + cámara) ───────────────────────
const Escena = ({ datos, encuadreIdx, f, fps, dur }) => {
  const encDef = ENCUADRES_POR_ESCENA[datos._idx]?.[encuadreIdx] || { tipo:'general', ease:'suave' };
  const acento = datos.color_acento || C.naranja;
  const atm    = datos.atmosfera || 'atardecer';

  return (
    <CamaraCSS encDef={encDef} f={f} dur={dur}>
      <FondoAtmosfera atm={atm} acento={acento} f={f} encuadreIdx={encuadreIdx}/>
      <Montanias atm={atm} f={f}/>
      <Objeto def={datos.objeto_secundario} acento={acento} f={f} encuadreIdx={encuadreIdx}/>
      <Objeto def={datos.objeto_principal}  acento={acento} f={f} encuadreIdx={encuadreIdx}/>
      <Particulas acento={acento} fondo={datos.color_fondo||C.negro} f={f} semilla={`e${datos._idx}c${encuadreIdx}`}/>
    </CamaraCSS>
  );
};

// ─── Cierre de marca ──────────────────────────────────────────────────────
const CierreVisual = ({ acento, f, fps, dur }) => {
  const col = acento || C.verde;
  const rayos = interpolate(f, [8,60], [0,1], EO(Easing.out(Easing.cubic)));
  const lat   = 1 + Math.sin(f * 0.08) * 0.06;
  const p     = interpolate(f, [0, Math.max(1,dur)], [0,1], EO(Easing.inOut(Easing.cubic)));

  return (
    <AbsoluteFill style={{
      transform: `scale(${interpolate(p,[0,1],[1.0,1.4])}) translateY(${interpolate(p,[0,1],[0,40])}px)`,
      transformOrigin: '540px 850px', overflow: 'hidden',
      background: `radial-gradient(ellipse at 50% 55%, ${alfa(col,0.08)} 0%, #000 70%)`,
    }}>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={LIENZO}>
        {Array.from({length:18},(_,k)=>{
          const ang=(k/18)*Math.PI*2+f*0.0025, ini=170, fin=170+1000*rayos;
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

// ─── Flash de corte ───────────────────────────────────────────────────────
const Flash = ({f}) => (
  <AbsoluteFill style={{backgroundColor:'#000', opacity:interpolate(f,[0,6],[0.6,0],CL), zIndex:40, pointerEvents:'none'}}/>
);

// ─── Overlay degradado (solo gancho) ─────────────────────────────────────
const Overlay = () => (
  <div style={{
    position:'absolute', left:0, right:0, bottom:0, height:900, zIndex:5,
    background:'linear-gradient(180deg,rgba(10,10,10,0) 0%,rgba(10,10,10,0.6) 35%,rgba(10,10,10,0.95) 100%)',
  }}/>
);

// ─── Texto del gancho ─────────────────────────────────────────────────────
const GanchoTexto = ({lineas, acento, f, fps}) => {
  const ls = (Array.isArray(lineas)?lineas:[]).filter(Boolean).slice(0,3);
  const sacudida = f<10 ? Math.sin(f*2.4)*interpolate(f,[0,10],[8,0],CL) : 0;
  return (
    <div style={{position:'absolute',left:0,right:0,bottom:300,padding:'0 80px',zIndex:10,transform:`translateX(${sacudida}px)`}}>
      {ls.map((l,i)=>{
        const ultima=i===ls.length-1&&ls.length>1, accentLine=i===1;
        const s=spr(f,fps,8+i*10,{damping:14,stiffness:85});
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

// ─── UI persistente ───────────────────────────────────────────────────────
const Marca = ({f}) => (
  <img src={`data:image/svg+xml;base64,${LOGO_B64}`} style={{
    position:'absolute', left:796, top:1558, width:75, zIndex:20,
    filter:'brightness(0) invert(1)',
    opacity:interpolate(f,[0,12],[0,0.9],CL),
  }}/>
);

const BarraProgreso = ({f,dur}) => (
  <div style={{
    position:'absolute', bottom:0, left:0, zIndex:60, height:5,
    width:interpolate(f,[0,Math.max(1,dur)],[0,1080],CL),
    background:`linear-gradient(90deg,${C.rojo},#ff6b6b)`,
  }}/>
);

// ─── Componente principal ─────────────────────────────────────────────────
export const EEVideo = ({ audioUrl, escenas }) => {
  const { durationInFrames, fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const data = escenas && typeof escenas === 'object' ? escenas : {};

  // Nuevo formato: 4 escenas con 3 encuadres cada una
  const escenas4 = Array.isArray(data.escenas) ? data.escenas : [];
  const gancho   = data.gancho || {};
  const acento   = data.color_acento || C.naranja;

  // 4 escenas × 3 encuadres = 12 ilustraciones + 1 cierre = 13 total
  const TOTAL  = 13;
  const durIl  = Math.floor(durationInFrames / TOTAL);

  // Secuencia: e0c0, e0c1, e0c2, e1c0, e1c1, e1c2, e2c0, e2c1, e2c2, e3c0, e3c1, e3c2, cierre
  const secuencia = [
    {esc:0,enc:0},{esc:0,enc:1},{esc:0,enc:2},
    {esc:1,enc:0},{esc:1,enc:1},{esc:1,enc:2},
    {esc:2,enc:0},{esc:2,enc:1},{esc:2,enc:2},
    {esc:3,enc:0},{esc:3,enc:1},{esc:3,enc:2},
  ];

  return (
    <AbsoluteFill style={{backgroundColor:C.negro,fontFamily:ROBOTO}}>
      {audioUrl ? <Audio src={audioUrl}/> : null}

      {/* 12 ilustraciones */}
      {secuencia.map(({esc,enc}, idx) => {
        const desde   = idx * durIl;
        const duracion = idx === 11 ? durationInFrames - durIl : durIl;
        const datoEsc  = escenas4[esc] ? { ...escenas4[esc], _idx: esc } : { _idx: esc, atmosfera:'atardecer', color_acento: acento };
        const esGancho = idx === 0;

        return (
          <Sequence key={`il${idx}`} from={desde} durationInFrames={duracion}>
            <AbsoluteFill>
              <Escena datos={datoEsc} encuadreIdx={enc} f={frame-desde} fps={fps} dur={duracion}/>
              {esGancho && <Overlay/>}
              {esGancho && <GanchoTexto lineas={gancho.lineas||[]} acento={acento} f={frame-desde} fps={fps}/>}
              <Marca f={frame-desde}/>
              <BarraProgreso f={frame} dur={durationInFrames}/>
            </AbsoluteFill>
          </Sequence>
        );
      })}

      {/* Cierre de marca */}
      {(() => {
        const desde   = 12 * durIl;
        const duracion = durationInFrames - desde;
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

      {/* Flash entre ilustraciones */}
      {secuencia.map((_, idx) => {
        const desde = (idx+1) * durIl - 3;
        return (
          <Sequence key={`fl${idx}`} from={Math.max(0,desde)} durationInFrames={8}>
            <Flash f={frame-Math.max(0,desde)}/>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
