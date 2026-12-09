/**
 * CSS animated butterfly — SVG wings with flutter + sine wave flight.
 *
 * Uses an inline SVG butterfly with two wing groups that rotate
 * on the X-axis for a fluttering effect. Multiple butterflies fly
 * across the banner on sine-wave paths with varying amplitude.
 * All class names use `bf-` prefix to avoid collisions.
 */

const styles = `
/* ════════════ SCENE ════════════ */
.bf-s {
  position: absolute; inset: 0;
  overflow: hidden; pointer-events: none;
}

/* ════════════ FLIGHT PATH CONTAINERS ════════════ */
.bf-cont {
  position: absolute;
  top: 50%;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

/* ── Butterfly 1: medium, left-to-right ── */
.bf-c1 {
  animation: bf-fly1 18s linear infinite, bf-wave1 3s ease-in-out infinite;
}

/* ── Butterfly 2: smaller, right-to-left, different vertical ── */
.bf-c2 {
  animation: bf-fly2 22s linear infinite, bf-wave2 2.5s ease-in-out infinite;
}

/* ── Butterfly 3: larger, slower, different path ── */
.bf-c3 {
  animation: bf-fly3 26s linear infinite, bf-wave3 3.5s ease-in-out infinite;
}

/* ════════════ FLIGHT PATHS ════════════ */

/* Left to right */
@keyframes bf-fly1 {
  0%   { left: -8%; }
  100% { left: 108%; }
}
@keyframes bf-wave1 {
  0%, 100% { margin-top: 0; }
  25%  { margin-top: -18px; }
  50%  { margin-top: 4px; }
  75%  { margin-top: -12px; }
}

/* Right to left */
@keyframes bf-fly2 {
  0%   { left: 108%; }
  100% { left: -8%; }
}
@keyframes bf-wave2 {
  0%, 100% { margin-top: 8px; }
  30%  { margin-top: -14px; }
  60%  { margin-top: 12px; }
  80%  { margin-top: -6px; }
}

/* Left to right, different vertical rhythm */
@keyframes bf-fly3 {
  0%   { left: -12%; }
  100% { left: 112%; }
}
@keyframes bf-wave3 {
  0%, 100% { margin-top: -4px; }
  20%  { margin-top: -22px; }
  45%  { margin-top: 8px; }
  70%  { margin-top: -16px; }
  90%  { margin-top: 2px; }
}

/* ════════════ BUTTERFLY SVG WRAPPER ════════════ */
.bf-fly {
  display: block;
  background: none;
}

/* ── Size & color variants ── */
.bf-v1 {
  width: 44px; height: 44px;
  color: #9b59b6;
  filter: drop-shadow(0 2px 6px rgba(100,40,160,.25));
  transform: scaleX(1);
}
.bf-v2 {
  width: 34px; height: 34px;
  color: #3498db;
  filter: drop-shadow(0 2px 5px rgba(40,80,160,.2));
  transform: scaleX(-1); /* faces left */
}
.bf-v3 {
  width: 52px; height: 52px;
  color: #8e44ad;
  filter: drop-shadow(0 3px 8px rgba(80,20,140,.2));
  transform: scaleX(1);
}

/* ════════════ WING FLUTTER ════════════ */
.bf-wing {
  transform-origin: center center;
  animation: bf-flutter 150ms ease-in-out alternate infinite;
}
.bf-wing--r {
  animation-delay: 20ms; /* slight offset for natural asymmetry */
}

@keyframes bf-flutter {
  from { transform: rotateX(0deg); }
  to   { transform: rotateX(75deg); }
}

/* ── SVG fill ── */
.bf-fly path, .bf-fly ellipse {
  fill: currentColor;
}
.bf-body-part {
  fill: #2c1445;
}

/* ════════════ PARTICLES — sparkle dust ════════════ */
.bf-s .bf-dp { position: absolute; border-radius: 50%; opacity: 0;
  background: radial-gradient(circle, rgba(180,140,240,0.4) 0%, transparent 70%); }
.bf-s .bf-dp1 { width:3px;height:3px;top:25%;left:20%; animation: bf-dp 9s ease-in-out infinite; }
.bf-s .bf-dp2 { width:2px;height:2px;top:65%;left:60%; animation: bf-dp 12s ease-in-out 4s infinite; }
.bf-s .bf-dp3 { width:2px;height:2px;top:40%;left:78%; animation: bf-dp 10s ease-in-out 7s infinite; }
.bf-s .bf-dp4 { width:3px;height:3px;top:55%;left:35%; animation: bf-dp 14s ease-in-out 2s infinite; }
.bf-s .bf-dp5 { width:2px;height:2px;top:18%;left:52%; animation: bf-dp 11s ease-in-out 9s infinite; }
@keyframes bf-dp { 0%{opacity:0;transform:translate(0,0)} 18%{opacity:.4} 80%{opacity:.1} 100%{opacity:0;transform:translate(-20px,-25px)} }
`;

/* SVG butterfly — two wings + body. viewBox designed so wings
   rotate around the center axis for the flutter effect. */
function ButterflyShape({ variant }) {
  return (
    <svg
      className={`bf-fly ${variant}`}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible' }}
    >
      {/* Left wing */}
      <g className="bf-wing" style={{ transformOrigin: '50px 50px' }}>
        <path d="M50,42 C42,28 22,8 10,14 C-2,20 2,40 12,48 C18,52 30,54 50,50 Z" />
        <path d="M50,52 C30,56 12,62 8,74 C4,86 18,92 30,84 C38,78 46,66 50,56 Z" opacity="0.85" />
        {/* Wing eyespot */}
        <circle cx="24" cy="34" r="6" opacity="0.3" style={{ fill: '#1a1a2e' }} />
        <circle cx="24" cy="34" r="3" opacity="0.2" style={{ fill: '#ffffff' }} />
      </g>
      {/* Right wing */}
      <g className="bf-wing bf-wing--r" style={{ transformOrigin: '50px 50px' }}>
        <path d="M50,42 C58,28 78,8 90,14 C102,20 98,40 88,48 C82,52 70,54 50,50 Z" />
        <path d="M50,52 C70,56 88,62 92,74 C96,86 82,92 70,84 C62,78 54,66 50,56 Z" opacity="0.85" />
        {/* Wing eyespot */}
        <circle cx="76" cy="34" r="6" opacity="0.3" style={{ fill: '#1a1a2e' }} />
        <circle cx="76" cy="34" r="3" opacity="0.2" style={{ fill: '#ffffff' }} />
      </g>
      {/* Body */}
      <g>
        <ellipse className="bf-body-part" cx="50" cy="48" rx="3.5" ry="14" />
        {/* Antennae */}
        <line x1="48" y1="35" x2="38" y2="22" stroke="#2c1445" strokeWidth="1" strokeLinecap="round" />
        <line x1="52" y1="35" x2="62" y2="22" stroke="#2c1445" strokeWidth="1" strokeLinecap="round" />
        <circle cx="38" cy="22" r="1.5" className="bf-body-part" />
        <circle cx="62" cy="22" r="1.5" className="bf-body-part" />
      </g>
    </svg>
  );
}

export default function CSSButterfly({ className = '', style = {} }) {
  return (
    <div className={`bf-s ${className}`} style={style}>
      <style>{styles}</style>

      {/* Particles */}
      <div className="bf-dp bf-dp1" /><div className="bf-dp bf-dp2" />
      <div className="bf-dp bf-dp3" /><div className="bf-dp bf-dp4" />
      <div className="bf-dp bf-dp5" />

      {/* Butterfly 1 — purple, left to right */}
      <div className="bf-cont bf-c1" style={{ top: '35%' }}>
        <ButterflyShape variant="bf-v1" />
      </div>

      {/* Butterfly 2 — blue, right to left, higher */}
      <div className="bf-cont bf-c2" style={{ top: '55%' }}>
        <ButterflyShape variant="bf-v2" />
      </div>

      {/* Butterfly 3 — deep purple, slow, lower */}
      <div className="bf-cont bf-c3" style={{ top: '25%' }}>
        <ButterflyShape variant="bf-v3" />
      </div>
    </div>
  );
}
