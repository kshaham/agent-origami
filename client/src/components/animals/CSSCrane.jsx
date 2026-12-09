/**
 * CSS animated red crane birds — sprite-based wing animation.
 *
 * Uses a bird sprite sheet for realistic flapping cycle.
 * Multiple birds fly back and forth across the banner at
 * different speeds, sizes, and vertical paths.
 * All class names use `cr-` prefix to avoid collisions.
 */

const styles = `
/* ════════════ SCENE ════════════ */
.cr-s {
  position: absolute; inset: 0;
  overflow: hidden; pointer-events: none;
}

/* ════════════ BIRD SPRITE ════════════ */
.cr-bird {
  background-image: url('https://s3-us-west-2.amazonaws.com/s.cdpn.io/174479/bird-cells-new.svg');
  /* Red crane color — hue-rotate to warm red, boost saturation */
  filter: invert(15%) sepia(90%) saturate(6000%) hue-rotate(350deg) brightness(95%) contrast(95%);
  background-size: auto 100%;
  width: 264px;
  height: 375px;
  will-change: background-position;
  animation-name: cr-fly-cycle;
  animation-timing-function: steps(10);
  animation-iteration-count: infinite;
}

.cr-bird-1 { animation-duration: 1s;    animation-delay: -0.5s; }
.cr-bird-2 { animation-duration: 0.9s;  animation-delay: -0.75s; }
.cr-bird-3 { animation-duration: 1.25s; animation-delay: -0.25s; }
.cr-bird-4 { animation-duration: 1.1s;  animation-delay: -0.5s; }
.cr-bird-5 { animation-duration: 0.95s; animation-delay: -0.6s; }
.cr-bird-6 { animation-duration: 1.15s; animation-delay: -0.35s; }

@keyframes cr-fly-cycle {
  100% { background-position: -2700px 0; }
}

/* ════════════ BIRD CONTAINERS ════════════ */
.cr-bc {
  position: absolute;
  top: 10%;
  left: -3%;
  will-change: transform;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

/* ── Right-bound birds ── */
.cr-bc-1 {
  top: 50%; margin-top: -188px;
  animation-name: cr-fly-r1;
  animation-duration: 60s;
  animation-delay: -60s;
}
.cr-bc-2 {
  top: 50%; margin-top: -200px;
  animation-name: cr-fly-r2;
  animation-duration: 64s;
  animation-delay: -44s;
}
.cr-bc-3 {
  top: 50%; margin-top: -170px;
  animation-name: cr-fly-r1;
  animation-duration: 58s;
  animation-delay: -20s;
}

/* ── Left-bound birds (flying back) ── */
.cr-bc-4 {
  top: 50%; margin-top: -195px;
  animation-name: cr-fly-l1;
  animation-duration: 68s;
  animation-delay: -52s;
}
.cr-bc-5 {
  top: 50%; margin-top: -175px;
  animation-name: cr-fly-l2;
  animation-duration: 62s;
  animation-delay: -32s;
}
.cr-bc-6 {
  top: 50%; margin-top: -190px;
  animation-name: cr-fly-l1;
  animation-duration: 72s;
  animation-delay: -10s;
}

/* ════════════ FLIGHT PATHS — RIGHT ════════════ */
@keyframes cr-fly-r1 {
  0%   { transform: scale(0.3) translateX(-10vw); }
  10%  { transform: translateY(2vh) translateX(10vw) scale(0.4); }
  20%  { transform: translateY(0vh) translateX(30vw) scale(0.5); }
  30%  { transform: translateY(4vh) translateX(50vw) scale(0.6); }
  40%  { transform: translateY(2vh) translateX(70vw) scale(0.6); }
  50%  { transform: translateY(0vh) translateX(90vw) scale(0.6); }
  60%  { transform: translateY(0vh) translateX(110vw) scale(0.6); }
  100% { transform: translateY(0vh) translateX(110vw) scale(0.6); }
}

@keyframes cr-fly-r2 {
  0%   { transform: translateY(-2vh) translateX(-10vw) scale(0.5); }
  10%  { transform: translateY(0vh) translateX(10vw) scale(0.4); }
  20%  { transform: translateY(-4vh) translateX(30vw) scale(0.6); }
  30%  { transform: translateY(1vh) translateX(50vw) scale(0.45); }
  40%  { transform: translateY(-2.5vh) translateX(70vw) scale(0.5); }
  50%  { transform: translateY(0vh) translateX(90vw) scale(0.45); }
  51%  { transform: translateY(0vh) translateX(110vw) scale(0.45); }
  100% { transform: translateY(0vh) translateX(110vw) scale(0.45); }
}

/* ════════════ FLIGHT PATHS — LEFT (return) ════════════ */
@keyframes cr-fly-l1 {
  0%   { transform: scale(0.3) translateX(110vw) scaleX(-1); }
  10%  { transform: translateY(-2vh) translateX(90vw) scale(0.4) scaleX(-1); }
  20%  { transform: translateY(1vh) translateX(70vw) scale(0.5) scaleX(-1); }
  30%  { transform: translateY(-3vh) translateX(50vw) scale(0.55) scaleX(-1); }
  40%  { transform: translateY(0vh) translateX(30vw) scale(0.55) scaleX(-1); }
  50%  { transform: translateY(2vh) translateX(10vw) scale(0.5) scaleX(-1); }
  60%  { transform: translateY(0vh) translateX(-10vw) scale(0.45) scaleX(-1); }
  100% { transform: translateY(0vh) translateX(-10vw) scale(0.45) scaleX(-1); }
}

@keyframes cr-fly-l2 {
  0%   { transform: translateY(2vh) translateX(110vw) scale(0.45) scaleX(-1); }
  10%  { transform: translateY(0vh) translateX(90vw) scale(0.35) scaleX(-1); }
  20%  { transform: translateY(3vh) translateX(70vw) scale(0.5) scaleX(-1); }
  30%  { transform: translateY(-1vh) translateX(50vw) scale(0.55) scaleX(-1); }
  40%  { transform: translateY(2vh) translateX(30vw) scale(0.5) scaleX(-1); }
  50%  { transform: translateY(0vh) translateX(10vw) scale(0.4) scaleX(-1); }
  51%  { transform: translateY(0vh) translateX(-10vw) scale(0.4) scaleX(-1); }
  100% { transform: translateY(0vh) translateX(-10vw) scale(0.4) scaleX(-1); }
}
`;

export default function CSSCrane({ className = '', style = {} }) {
  return (
    <div className={`cr-s ${className}`} style={style}>
      <style>{styles}</style>

      {/* Right-bound birds */}
      <div className="cr-bc cr-bc-1"><div className="cr-bird cr-bird-1" /></div>
      <div className="cr-bc cr-bc-2"><div className="cr-bird cr-bird-2" /></div>
      <div className="cr-bc cr-bc-3"><div className="cr-bird cr-bird-3" /></div>

      {/* Left-bound birds (returning) */}
      <div className="cr-bc cr-bc-4"><div className="cr-bird cr-bird-4" /></div>
      <div className="cr-bc cr-bc-5"><div className="cr-bird cr-bird-5" /></div>
      <div className="cr-bc cr-bc-6"><div className="cr-bird cr-bird-6" /></div>
    </div>
  );
}
