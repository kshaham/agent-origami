/**
 * CSS animated hopping frog — pure CSS, zero images.
 *
 * Green circle frog that hops across the banner with squash/stretch.
 * Multiple frogs at different sizes, speeds, and positions.
 * All class names use `fr-` prefix to avoid collisions.
 */

const styles = `
/* ════════════ SCENE ════════════ */
.fr-s {
  position: absolute; inset: 0;
  overflow: hidden; pointer-events: none;
}

/* ════════════ FROG PATH — horizontal back-and-forth ════════════ */
.fr-path {
  position: absolute;
  bottom: 20%;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
.fr-path-1 {
  animation: fr-lr1 16s linear infinite;
}
.fr-path-2 {
  animation: fr-lr2 20s linear infinite;
  bottom: 30%;
}
.fr-path-3 {
  animation: fr-lr1 22s linear infinite;
  animation-delay: -8s;
  bottom: 15%;
}

@keyframes fr-lr1 {
  0%   { left: 108%; transform: scaleX(-1); }
  48%  { left: -8%;  transform: scaleX(-1); }
  50%  { left: -8%;  transform: scaleX(1); }
  98%  { left: 108%; transform: scaleX(1); }
  100% { left: 108%; transform: scaleX(-1); }
}
@keyframes fr-lr2 {
  0%   { left: -8%;  transform: scaleX(1); }
  48%  { left: 108%; transform: scaleX(1); }
  50%  { left: 108%; transform: scaleX(-1); }
  98%  { left: -8%;  transform: scaleX(-1); }
  100% { left: -8%;  transform: scaleX(1); }
}

/* ════════════ FROG ════════════ */
.fr-frog {
  width: 40px;
  height: 40px;
  background-color: #32cd32;
  border-radius: 50%;
  position: relative;
  animation: fr-hop 1.6s ease-in-out infinite;
  box-shadow:
    inset -6px -6px 0 rgba(0,0,0,0.1),
    inset 4px 4px 0 rgba(255,255,255,0.15),
    0 2px 8px rgba(0,0,0,0.15);
}

/* ── eyes ── */
.fr-frog::before {
  content: '';
  position: absolute;
  top: -6px; left: 6px;
  width: 12px; height: 12px;
  border-radius: 50%;
  background: radial-gradient(circle at 45% 40%, #111 35%, #32cd32 36%);
  box-shadow:
    16px 0 0 0 #32cd32,
    16px -1px 0 0 #32cd32,
    5px -1px 0 5px #32cd32;
}
/* eye highlights + right eye */
.fr-frog::after {
  content: '';
  position: absolute;
  top: -6px; right: 6px;
  width: 12px; height: 12px;
  border-radius: 50%;
  background: radial-gradient(circle at 55% 40%, #111 35%, #32cd32 36%);
  box-shadow: 0 0 0 1px rgba(0,100,0,0.2);
}

@keyframes fr-hop {
  0% {
    transform: translateY(0) scale(1);
  }
  12% {
    transform: translateY(4px) scale(1.15, 0.85);
  }
  25% {
    transform: translateY(-55px) scale(0.9, 1.1);
  }
  40% {
    transform: translateY(-60px) scale(0.95, 1.05);
  }
  55% {
    transform: translateY(0) scale(1.1, 0.9);
  }
  65% {
    transform: translateY(0) scale(1);
  }
  72% {
    transform: translateY(2px) scale(1.08, 0.92);
  }
  82% {
    transform: translateY(-25px) scale(0.95, 1.05);
  }
  92% {
    transform: translateY(0) scale(1.08, 0.92);
  }
  100% {
    transform: translateY(0) scale(1);
  }
}

/* ── size/color variants ── */
.fr-v1 {
  width: 40px; height: 40px;
  background-color: #32cd32;
}
.fr-v2 {
  width: 30px; height: 30px;
  background-color: #28b828;
  animation-duration: 1.4s;
  animation-delay: -0.3s;
}
.fr-v2::before, .fr-v2::after {
  top: -5px;
  width: 10px; height: 10px;
}
.fr-v2::before { left: 4px; }
.fr-v2::after  { right: 4px; }

.fr-v3 {
  width: 35px; height: 35px;
  background-color: #3ad43a;
  animation-duration: 1.8s;
  animation-delay: -0.7s;
}
.fr-v3::before, .fr-v3::after {
  top: -5px;
  width: 11px; height: 11px;
}
.fr-v3::before { left: 5px; }
.fr-v3::after  { right: 5px; }

/* ════════════ PARTICLES — water drops ════════════ */
.fr-s .fr-dp { position: absolute; border-radius: 50%; opacity: 0;
  background: radial-gradient(circle, rgba(100,220,160,0.4) 0%, transparent 70%); }
.fr-s .fr-dp1 { width:3px;height:3px;top:30%;left:18%; animation: fr-dp 10s ease-in-out infinite; }
.fr-s .fr-dp2 { width:2px;height:2px;top:68%;left:55%; animation: fr-dp 13s ease-in-out 4s infinite; }
.fr-s .fr-dp3 { width:2px;height:2px;top:42%;left:82%; animation: fr-dp 9s ease-in-out 7s infinite; }
.fr-s .fr-dp4 { width:3px;height:3px;top:55%;left:35%; animation: fr-dp 14s ease-in-out 2s infinite; }
.fr-s .fr-dp5 { width:2px;height:2px;top:20%;left:65%; animation: fr-dp 11s ease-in-out 9s infinite; }
@keyframes fr-dp { 0%{opacity:0;transform:translate(0,0)} 18%{opacity:.35} 80%{opacity:.1} 100%{opacity:0;transform:translate(-18px,-22px)} }
`;

export default function CSSFrog({ className = '', style = {} }) {
  return (
    <div className={`fr-s ${className}`} style={style}>
      <style>{styles}</style>

      {/* Particles */}
      <div className="fr-dp fr-dp1" /><div className="fr-dp fr-dp2" />
      <div className="fr-dp fr-dp3" /><div className="fr-dp fr-dp4" />
      <div className="fr-dp fr-dp5" />

      {/* Frog 1 — largest, right to left */}
      <div className="fr-path fr-path-1">
        <div className="fr-frog fr-v1" />
      </div>

      {/* Frog 2 — smaller, left to right */}
      <div className="fr-path fr-path-2">
        <div className="fr-frog fr-v2" />
      </div>

      {/* Frog 3 — medium, right to left offset */}
      <div className="fr-path fr-path-3">
        <div className="fr-frog fr-v3" />
      </div>
    </div>
  );
}
