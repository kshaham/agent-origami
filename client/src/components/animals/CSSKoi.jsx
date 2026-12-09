/**
 * CSS animated koi fish — offset-path coil animation.
 *
 * Three large koi swim across the banner on smooth bezier
 * curve paths. Each fish drifts in one direction with gentle
 * vertical undulation — like real koi gliding through a pond.
 * All class names use `koi-` prefix to avoid collisions.
 */

const COIL_COUNT = 15;

const styles = `
/* ════════════ SCENE ════════════ */
.koi-s {
  position: absolute; inset: 0;
  overflow: hidden; pointer-events: none;
}

.koi-s {
  --koi-coil: 18px;
  --koi-delay: 40ms;
  --koi-scale: 1;
  --koi-sflip: 1;
  --koi-pflip: 0;
}

/* ════════════ MOVEMENT WRAPPERS ════════════ */
.koi-move {
  position: absolute;
  animation-iteration-count: infinite;
}

/* ── Fish 1: large, center, drifts right→left ── */
.koi-m1 {
  top: 40%;
  animation:
    koi-drift1 50s cubic-bezier(0.42, 0, 0.58, 1) infinite,
    koi-bob1 6s ease-in-out infinite;
  animation-delay: 0s, 0s;
}

/* ── Fish 2: large, upper, drifts left→right ── */
.koi-m2 {
  top: 20%;
  animation:
    koi-drift2 58s cubic-bezier(0.42, 0, 0.58, 1) infinite,
    koi-bob2 7s ease-in-out infinite;
  animation-delay: -20s, -2s;
}

/* ── Fish 3: large, lower, drifts right→left ── */
.koi-m3 {
  top: 62%;
  animation:
    koi-drift3 54s cubic-bezier(0.42, 0, 0.58, 1) infinite,
    koi-bob3 5.5s ease-in-out infinite;
  animation-delay: -35s, -1s;
}

/* ════════════ DRIFT PATHS ════════════
   Smooth bezier easing so fish accelerate/decelerate
   gently — no sudden starts or stops.
   ═══════════════════════════════════════ */
@keyframes koi-drift1 {
  0%   { left: 115%; }
  100% { left: -22%; }
}
@keyframes koi-drift2 {
  0%   { left: -22%; }
  100% { left: 115%; }
}
@keyframes koi-drift3 {
  0%   { left: 115%; }
  100% { left: -22%; }
}

/* ════════════ VERTICAL BOB — slow, gentle, unique per fish ════════════ */
@keyframes koi-bob1 {
  0%, 100% { margin-top: 0; }
  16% { margin-top: -8px; }
  33% { margin-top: 3px; }
  50% { margin-top: -5px; }
  66% { margin-top: 6px; }
  83% { margin-top: -3px; }
}
@keyframes koi-bob2 {
  0%, 100% { margin-top: 0; }
  20% { margin-top: 7px; }
  40% { margin-top: -4px; }
  60% { margin-top: 5px; }
  80% { margin-top: -6px; }
}
@keyframes koi-bob3 {
  0%, 100% { margin-top: 0; }
  14% { margin-top: -10px; }
  28% { margin-top: 2px; }
  42% { margin-top: -4px; }
  57% { margin-top: 7px; }
  71% { margin-top: -2px; }
  85% { margin-top: 4px; }
}

/* ════════════ FISH CONTAINER ════════════ */
.koi-fish {
  position: relative;
  width: 530px;
  height: 380px;
  margin-left: -265px;
  margin-top: -190px;
  filter: drop-shadow(
    calc(var(--koi-coil) * 2) calc(var(--koi-coil) / 3) 6px rgba(0,0,0,0.12)
  );
}

/* ── Size & direction ── */
.koi-f1 { transform: rotate(90deg) scale(0.7); }
.koi-f2 { transform: rotate(90deg) scale(0.62) scaleX(-1); }
.koi-f3 { transform: rotate(90deg) scale(0.65); }

/* ════════════ COIL ════════════ */
.koi-c {
  position: absolute;
  width: var(--koi-coil);
  height: var(--koi-coil);
  border-radius: 50%;
  top: 50%;
  left: 50%;
  margin-left: calc(var(--koi-coil) / -2);
  margin-top: calc(var(--koi-coil) / -2);
  transform: scale(var(--koi-scale));
  filter: contrast(200%);
  offset-path: path(
    "M11.7692 229.5C14.552 200.052 7.51901 171.858 -42.8757 170.644C-105.869 169.128 -131.294 76.612 -101.695 51.5872C-72.0955 26.5625 -24.6607 -50.7867 70.5883 51.5872C165.837 153.961 27.7073 131.211 33.0199 183.157C38.3326 235.102 90.3211 195.669 139.274 223.727C188.226 251.785 207.959 299.56 139.274 316.243C70.5883 332.926 41.3685 398.9 81.9726 419.754C122.577 440.608 222 478.524 222 419.754C222 372.738 222 242.432 222 183.157C219.091 129.948 175.78 30.8091 25.8099 59.9288C-161.652 96.3284 -30.3529 119.837 25.8099 141.07C81.9726 162.303 171.529 204.769 126.751 260.506C81.9726 316.243 101.326 362.501 139.274 373.496C177.222 384.492 170.012 464.495 70.5883 462.979C-28.835 461.462 -42.8757 393.015 -42.8757 373.496C-42.8757 238.288 11.7692 293 11.7692 240.506C11.7692 208.05 11.7692 237.336 11.7692 229.5Z"
  );
  animation: koi-loop 20s linear infinite;
}

/* Slightly different body wiggle speeds */
.koi-f2 .koi-c { animation-duration: 23s; }
.koi-f3 .koi-c { animation-duration: 26s; animation-direction: reverse; }

/* ════════════ COLORS — rich orange spectrum ════════════ */

/* Fish 1 — vivid orange */
.koi-f1 .koi-c {
  background-color: #e86a10;
  box-shadow: calc(var(--koi-coil) / -2) calc(var(--koi-coil) / -10) 0 #ffb060 inset;
}
.koi-f1 .koi-c15, .koi-f1 .koi-c14 { background-color: #d05500; }

/* Fish 2 — golden amber */
.koi-f2 .koi-c {
  background-color: #f09028;
  box-shadow: calc(var(--koi-coil) / -2) calc(var(--koi-coil) / -10) 0 #ffd088 inset;
}
.koi-f2 .koi-c15, .koi-f2 .koi-c14 { background-color: #d87818; }

/* Fish 3 — deep burnt orange */
.koi-f3 .koi-c {
  background-color: #d05808;
  box-shadow: calc(var(--koi-coil) / -2) calc(var(--koi-coil) / -10) 0 #ffa048 inset;
}
.koi-f3 .koi-c15, .koi-f3 .koi-c14 { background-color: #b84800; }

/* ── EYES ── */
.koi-c15::after {
  content: ":";
  position: absolute;
  color: #1a0a00;
  font-weight: 800;
  text-align: center;
  line-height: 60%;
  font-size: calc(var(--koi-coil) * 1.1);
}

/* ── TAIL fin ── */
.koi-c1::before {
  content: "";
  position: absolute;
  width: 100%; height: 50%;
  top: 25%; left: -100%;
  border-radius: var(--koi-coil);
  transform-origin: center right;
  animation: koi-tail 220ms ease-in-out alternate infinite;
}
.koi-f1 .koi-c1::before { background-color: #ffb060; }
.koi-f2 .koi-c1::before { background-color: #ffd088; }
.koi-f3 .koi-c1::before { background-color: #ffa048; }

/* ── SIDE FINS ── */
.koi-c12::before,
.koi-c12::after {
  content: "";
  position: absolute;
  width: 100%; height: 20%;
  top: -10%; left: -100%;
  border-radius: var(--koi-coil);
  transform-origin: center right;
  animation: koi-fin 550ms ease-in-out alternate infinite;
}
.koi-f1 .koi-c12::before, .koi-f1 .koi-c12::after { background-color: #ffb060; }
.koi-f2 .koi-c12::before, .koi-f2 .koi-c12::after { background-color: #ffd088; }
.koi-f3 .koi-c12::before, .koi-f3 .koi-c12::after { background-color: #ffa048; }
.koi-c12::after {
  --koi-sflip: -1;
  --koi-pflip: calc(var(--koi-coil) * -1);
}

/* ════════════ BODY SCALING ════════════ */
.koi-c14 { --koi-scale: 1.2;  animation-delay: calc(var(--koi-delay) * 1); }
.koi-c13 { --koi-scale: 1.35; animation-delay: calc(var(--koi-delay) * 2); }
.koi-c12 { --koi-scale: 1.55; animation-delay: calc(var(--koi-delay) * 3); }
.koi-c11 { --koi-scale: 1.75; animation-delay: calc(var(--koi-delay) * 4); }
.koi-c10 { --koi-scale: 1.9;  animation-delay: calc(var(--koi-delay) * 5); }
.koi-c9  { --koi-scale: 2;    animation-delay: calc(var(--koi-delay) * 6); }
.koi-c8  { --koi-scale: 2;    animation-delay: calc(var(--koi-delay) * 7); }
.koi-c7  { --koi-scale: 2;    animation-delay: calc(var(--koi-delay) * 8); }
.koi-c6  { --koi-scale: 1.9;  animation-delay: calc(var(--koi-delay) * 9); }
.koi-c5  { --koi-scale: 1.75; animation-delay: calc(var(--koi-delay) * 10); }
.koi-c4  { --koi-scale: 1.55; animation-delay: calc(var(--koi-delay) * 11); }
.koi-c3  { --koi-scale: 1.35; animation-delay: calc(var(--koi-delay) * 12); }
.koi-c2  { --koi-scale: 1.2;  animation-delay: calc(var(--koi-delay) * 13); }
.koi-c1  { animation-delay: calc(var(--koi-delay) * 14); }

/* ════════════ KEYFRAMES ════════════ */
@keyframes koi-loop {
  0%   { offset-distance: 0%; }
  100% { offset-distance: 100%; }
}
@keyframes koi-tail {
  0%   { transform: rotate(45deg); }
  100% { transform: rotate(-45deg); }
}
@keyframes koi-fin {
  0%   { transform: scale(1, var(--koi-sflip)) translateY(var(--koi-pflip)) rotate(80deg); }
  100% { transform: scale(1, var(--koi-sflip)) translateY(var(--koi-pflip)) rotate(20deg); }
}
`;

function KoiFish({ fishClass }) {
  const coils = [];
  for (let i = COIL_COUNT; i >= 1; i--) {
    coils.push(<div key={i} className={`koi-c koi-c${i}`} />);
  }
  return <div className={`koi-fish ${fishClass}`}>{coils}</div>;
}

export default function CSSKoi({ className = '', style = {} }) {
  return (
    <div className={`koi-s ${className}`} style={style}>
      <style>{styles}</style>
      <div className="koi-move koi-m1"><KoiFish fishClass="koi-f1" /></div>
      <div className="koi-move koi-m2"><KoiFish fishClass="koi-f2" /></div>
      <div className="koi-move koi-m3"><KoiFish fishClass="koi-f3" /></div>
    </div>
  );
}
