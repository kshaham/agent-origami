/**
 * CSS animated dalmatian dog — pure CSS, zero images.
 *
 * Realistic side-view dalmatian walking smoothly across the banner.
 * Styled similarly to the elephant: linear movement, grounded walk,
 * articulated legs with proper gait cycle, detailed anatomy.
 * All class names use `dg-` prefix to avoid collisions.
 */

const styles = `
/* ════════════ SCENE ════════════ */
.dg-s {
  position: absolute; inset: 0;
  overflow: hidden; pointer-events: none;
}

/* ════════════ WALK PATH ════════════
   Smooth linear walk like the elephant.
   Goes fully offscreen before flipping.
   ══════════════════════════════════════ */
.dg-path {
  position: absolute;
  top: 92%;
  animation: dg-lr 120s linear infinite;
}
@keyframes dg-lr {
  0%   { left: -16%; transform: translateY(-100%) scaleX(-1); }
  47%  { left: 110%; transform: translateY(-100%) scaleX(-1); }
  50%  { left: 110%; transform: translateY(-100%) scaleX(1); }
  97%  { left: -16%; transform: translateY(-100%) scaleX(1); }
  100% { left: -16%; transform: translateY(-100%) scaleX(-1); }
}

/* ════════════ DOG WRAPPER ════════════ */
.dg-dog {
  position: relative;
  width: 180px;
  height: 120px;
  transform: scale(0.7);
  transform-origin: center bottom;
  filter: drop-shadow(0 2px 6px rgba(0,0,0,.12));
}
.dg-dog * { position: absolute; }

/* ════════════ BODY ════════════ */
.dg-body {
  left: 35px; top: 18px;
  width: 100px; height: 55px;
  background: linear-gradient(175deg, #fafafa 0%, #f4f4f4 30%, #ededed 60%, #e5e5e5 100%);
  border-radius: 48% 42% 40% 48%;
  box-shadow: inset 0 6px 0 0 rgba(255,255,255,.4), inset 0 -6px 0 0 #d5d5d5;
  animation: dg-body-bob 1s cubic-bezier(0.63,0.15,0.49,0.93) infinite;
}
@keyframes dg-body-bob {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-1px); }
}

/* dalmatian spots on body */
.dg-spots {
  left: 35px; top: 18px;
  width: 100px; height: 55px;
  border-radius: 48% 42% 40% 48%;
  overflow: hidden;
  z-index: 1;
  pointer-events: none;
}
.dg-spots::before {
  content: '';
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse at 22% 35%, #1a1a1a 0%, #1a1a1a 7px, transparent 7px),
    radial-gradient(ellipse at 50% 20%, #1a1a1a 0%, #1a1a1a 9px, transparent 9px),
    radial-gradient(ellipse at 75% 42%, #1a1a1a 0%, #1a1a1a 6px, transparent 6px),
    radial-gradient(ellipse at 38% 60%, #1a1a1a 0%, #1a1a1a 8px, transparent 8px),
    radial-gradient(ellipse at 62% 68%, #1a1a1a 0%, #1a1a1a 5px, transparent 5px),
    radial-gradient(ellipse at 85% 22%, #1a1a1a 0%, #1a1a1a 5px, transparent 5px),
    radial-gradient(ellipse at 15% 65%, #1a1a1a 0%, #1a1a1a 4px, transparent 4px),
    radial-gradient(ellipse at 90% 60%, #1a1a1a 0%, #1a1a1a 6px, transparent 6px),
    radial-gradient(ellipse at 30% 80%, #1a1a1a 0%, #1a1a1a 4px, transparent 4px);
}

/* chest — lighter area at front */
.dg-chest {
  left: 28px; top: 28px;
  width: 30px; height: 40px;
  background: radial-gradient(ellipse at 60% 40%, rgba(255,255,255,.5) 0%, transparent 70%);
  border-radius: 50%;
  z-index: 1;
}

/* ════════════ HEAD ════════════ */
.dg-head {
  left: 6px; top: 4px;
  width: 48px; height: 48px;
  background:
    radial-gradient(circle at 60% 30%, #1a1a1a 0%, #1a1a1a 6px, transparent 6px),
    radial-gradient(circle at 30% 55%, #1a1a1a 0%, #1a1a1a 4px, transparent 4px),
    linear-gradient(175deg, #fafafa 0%, #f4f4f4 40%, #ededed 100%);
  border-radius: 52% 48% 44% 50%;
  z-index: 4;
  animation: dg-head-bob 1s cubic-bezier(0.63,0.15,0.49,0.93) infinite;
}
@keyframes dg-head-bob {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50%      { transform: translateY(-1px) rotate(-1deg); }
}

/* ── Muzzle ── */
.dg-muzzle {
  left: -10px; top: 18px;
  width: 28px; height: 22px;
  background: linear-gradient(175deg, #fefefe 0%, #f6f6f6 50%, #eee 100%);
  border-radius: 48% 28% 38% 48%;
  z-index: 5;
}
/* nose */
.dg-muzzle::after {
  content: '';
  position: absolute;
  left: -1px; top: 5px;
  width: 12px; height: 8px;
  background: radial-gradient(ellipse at 42% 36%, #555 0%, #333 35%, #111 70%, #000 100%);
  border-radius: 38% 38% 50% 50%;
  box-shadow: inset 2px 1px 2px rgba(255,255,255,.1), 0 1px 2px rgba(0,0,0,.2);
}
/* mouth line */
.dg-muzzle::before {
  content: '';
  position: absolute;
  left: 6px; bottom: 2px;
  width: 10px; height: 0;
  border-bottom: 1px solid rgba(0,0,0,.12);
  border-radius: 50%;
}

/* ── Tongue ── */
.dg-tongue {
  left: -2px; top: 34px;
  width: 10px; height: 16px;
  z-index: 4;
  transform-origin: 50% 0%;
  animation: dg-tongue-swing 2s ease-in-out infinite;
}
.dg-tongue::before {
  content: '';
  position: absolute;
  width: 100%; height: 100%;
  background: linear-gradient(180deg, #ff6080 0%, #ff4466 40%, #e83355 100%);
  border-radius: 35% 35% 50% 50%;
  animation: dg-tongue-pant 250ms ease-in-out infinite alternate;
}
@keyframes dg-tongue-swing {
  0%, 100% { transform: rotate(0deg); }
  30%      { transform: rotate(6deg); }
  60%      { transform: rotate(-4deg); }
}
@keyframes dg-tongue-pant {
  from { transform: translateY(0) scaleY(1); }
  to   { transform: translateY(2px) scaleY(1.08); }
}

/* ── Eyes — brown ── */
.dg-eye {
  width: 9px; height: 10px;
  background: radial-gradient(ellipse at 44% 40%,
    #080604 30%, #3d2212 33%, #7a4a22 48%, #9b6030 58%, #7a4a22 60%, #3d2212 62%, #151008 100%
  );
  border-radius: 50%;
  z-index: 6;
  box-shadow: 0 0 3px rgba(0,0,0,.35);
  animation: dg-blink 4s infinite;
}
/* specular */
.dg-eye::before {
  content: '';
  position: absolute;
  top: 1.5px; left: 2.5px;
  width: 3.5px; height: 3px;
  background: radial-gradient(circle, rgba(255,255,255,.88) 0%, transparent 100%);
  border-radius: 50%;
}
/* lower lid subtle */
.dg-eye::after {
  content: '';
  position: absolute;
  bottom: -1px; left: 0;
  width: 100%; height: 3px;
  background: linear-gradient(180deg, transparent 0%, rgba(240,240,240,.4) 100%);
  border-radius: 0 0 50% 50%;
}
.dg-eye-near { left: 10px; top: 16px; }
.dg-eye-far  { left: 18px; top: 14px; width: 7px; height: 8px; opacity: 0.45; }
@keyframes dg-blink {
  0%, 43%, 47%, 100% { transform: scaleY(1); }
  45% { transform: scaleY(0.06); }
}

/* ── Ears — black (dalmatian trait) ── */
.dg-ear {
  width: 22px; height: 30px;
  background: linear-gradient(180deg, #1a1a1a 0%, #111 50%, #080808 100%);
  z-index: 3;
}
.dg-ear-near {
  left: 18px; top: -8px;
  border-radius: 50% 50% 28% 60%;
  transform-origin: 50% 100%;
  animation: dg-ear-flop 1s cubic-bezier(0.63,0.15,0.49,0.93) infinite;
}
.dg-ear-far {
  left: 28px; top: -5px;
  width: 18px; height: 24px;
  border-radius: 50% 50% 60% 28%;
  transform-origin: 50% 100%;
  opacity: 0.4;
  animation: dg-ear-flop 1s 50ms cubic-bezier(0.63,0.15,0.49,0.93) infinite;
}
@keyframes dg-ear-flop {
  0%, 100% { transform: rotate(-3deg); }
  50%      { transform: rotate(3deg); }
}

/* ════════════ LEGS ════════════
   Proper walking gait synced to body bob.
   Front pair and back pair alternate.
   Each leg has upper + lower segment for knee bend.
   ════════════════════════════════════ */

/* Upper leg — slim, tapered like a real dog */
.dg-leg-upper {
  width: 13px;
  background: linear-gradient(90deg, #eee 0%, #f4f4f4 40%, #e8e8e8 100%);
  border-radius: 6px 6px 4px 4px;
  transform-origin: 50% 0%;
  z-index: 2;
}
/* muscle highlight on upper leg */
.dg-leg-upper::before {
  content: '';
  position: absolute;
  top: 2px; left: 2px; right: 4px; height: 40%;
  background: linear-gradient(180deg, rgba(255,255,255,.3) 0%, transparent 100%);
  border-radius: 4px;
}

/* Lower leg (child of upper) — thinner, angular */
.dg-leg-lower {
  left: 1px; bottom: -12px;
  width: 11px; height: 18px;
  background: linear-gradient(90deg, #e4e4e4 0%, #ededed 40%, #ddd 100%);
  border-radius: 5px 5px 3px 3px;
  transform-origin: 50% 0%;
}
/* paw — compact, angled, with toe bumps */
.dg-leg-lower::after {
  content: '';
  position: absolute;
  bottom: -3px; left: -1px;
  width: 14px; height: 6px;
  background: radial-gradient(circle at 25% 50%, #d8d8d8 0%, #d8d8d8 3px, transparent 3px),
    radial-gradient(circle at 50% 50%, #d8d8d8 0%, #d8d8d8 3px, transparent 3px),
    radial-gradient(circle at 75% 50%, #d8d8d8 0%, #d8d8d8 3px, transparent 3px),
    linear-gradient(180deg, #e0e0e0 0%, #d2d2d2 100%);
  border-radius: 6px 6px 8px 8px;
}

/* Front-left (near) — attached to chest */
.dg-leg-fl { left: 42px; top: 60px; height: 28px; animation: dg-gait-a 1s cubic-bezier(0.63,0.15,0.49,0.93) infinite; }
.dg-leg-fl .dg-leg-lower { animation: dg-knee-a 1s cubic-bezier(0.63,0.15,0.49,0.93) infinite; }

/* Front-right (far) — slightly inset */
.dg-leg-fr { left: 46px; top: 60px; height: 26px; opacity: 0.45; animation: dg-gait-b 1s cubic-bezier(0.63,0.15,0.49,0.93) infinite; }
.dg-leg-fr .dg-leg-lower { animation: dg-knee-b 1s cubic-bezier(0.63,0.15,0.49,0.93) infinite; }

/* Back-left (near) — attached to rump */
.dg-leg-bl { left: 112px; top: 58px; height: 30px; animation: dg-gait-b 1s cubic-bezier(0.63,0.15,0.49,0.93) infinite; }
.dg-leg-bl .dg-leg-lower { animation: dg-knee-b 1s cubic-bezier(0.63,0.15,0.49,0.93) infinite; }

/* Back-right (far) — slightly inset */
.dg-leg-br { left: 116px; top: 58px; height: 28px; opacity: 0.45; animation: dg-gait-a 1s cubic-bezier(0.63,0.15,0.49,0.93) infinite; }
.dg-leg-br .dg-leg-lower { animation: dg-knee-a 1s cubic-bezier(0.63,0.15,0.49,0.93) infinite; }

/* Gait: upper leg swings — positive = forward (head is left, so forward = left = negative angle visually) */
@keyframes dg-gait-a {
  0%   { transform: rotate(20deg); }
  25%  { transform: rotate(0deg); }
  50%  { transform: rotate(-20deg); }
  75%  { transform: rotate(0deg); }
  100% { transform: rotate(20deg); }
}
@keyframes dg-gait-b {
  0%   { transform: rotate(-20deg); }
  25%  { transform: rotate(0deg); }
  50%  { transform: rotate(20deg); }
  75%  { transform: rotate(0deg); }
  100% { transform: rotate(-20deg); }
}
/* Knee: lower leg bends on lift, extends on plant */
@keyframes dg-knee-a {
  0%   { transform: rotate(-10deg); }
  25%  { transform: rotate(15deg); }
  50%  { transform: rotate(-5deg); }
  75%  { transform: rotate(-15deg); }
  100% { transform: rotate(-10deg); }
}
@keyframes dg-knee-b {
  0%   { transform: rotate(-5deg); }
  25%  { transform: rotate(-15deg); }
  50%  { transform: rotate(-10deg); }
  75%  { transform: rotate(15deg); }
  100% { transform: rotate(-5deg); }
}

/* ════════════ TAIL — connected to rump ════════════ */
.dg-tail {
  left: 131px; top: 10px;
  width: 8px; height: 38px;
  background:
    radial-gradient(circle at 50% 35%, #1a1a1a 0%, #1a1a1a 3px, transparent 3px),
    linear-gradient(180deg, #fafafa 0%, #f0f0f0 50%, #e8e8e8 100%);
  border-radius: 4px 4px 6px 6px;
  transform-origin: 50% 100%;
  z-index: 0;
  animation: dg-tail-wag 400ms ease-in-out infinite alternate;
}
.dg-tail-tip {
  left: 0; top: -16px;
  width: 8px; height: 20px;
  background: linear-gradient(180deg, #1a1a1a 0%, #111 100%);
  border-radius: 4px 4px 6px 6px;
  transform-origin: 50% 100%;
  animation: dg-tail-tip-wag 400ms 40ms ease-in-out infinite alternate;
}
@keyframes dg-tail-wag {
  from { transform: rotate(-25deg); }
  to   { transform: rotate(25deg); }
}
@keyframes dg-tail-tip-wag {
  from { transform: rotate(-12deg); }
  to   { transform: rotate(12deg); }
}

/* ════════════ BALL — always ahead of the dog ════════════ */
.dg-ball {
  position: absolute;
  width: 12px; height: 12px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #8878ff 0%, #6E64F0 60%, #5a50d8 100%);
  box-shadow: inset 0 -3px 0 0 rgba(0,0,0,0.2), 0 2px 5px rgba(0,0,0,.1);
  top: 70%;
  margin-top: -18px;
  animation: dg-ball-lr 120s linear infinite;
}
@keyframes dg-ball-lr {
  /* Ball runs ahead: dog goes -16%→110%, ball leads at -8%→118% */
  0%   { left: -8%; }
  47%  { left: 118%; }
  /* Return: dog goes 110%→-16%, ball leads at 102%→-24% */
  50%  { left: 102%; }
  97%  { left: -24%; }
  100% { left: -8%; }
}
`;

export default function CSSDog({ className = '', style = {} }) {
  return (
    <div className={`dg-s ${className}`} style={style}>
      <style>{styles}</style>

      {/* Ball */}
      <div className="dg-ball" />

      {/* Dog on walk path */}
      <div className="dg-path">
        <div className="dg-dog">
          {/* Far legs */}
          <div className="dg-leg-upper dg-leg-fr"><div className="dg-leg-lower" /></div>
          <div className="dg-leg-upper dg-leg-br"><div className="dg-leg-lower" /></div>

          {/* Body + spots */}
          <div className="dg-body" />
          <div className="dg-spots" />
          <div className="dg-chest" />

          {/* Near legs */}
          <div className="dg-leg-upper dg-leg-fl"><div className="dg-leg-lower" /></div>
          <div className="dg-leg-upper dg-leg-bl"><div className="dg-leg-lower" /></div>

          {/* Tail */}
          <div className="dg-tail">
            <div className="dg-tail-tip" />
          </div>

          {/* Head */}
          <div className="dg-head">
            <div className="dg-ear dg-ear-far" />
            <div className="dg-ear dg-ear-near" />
            <div className="dg-eye dg-eye-far" />
            <div className="dg-eye dg-eye-near" />
            <div className="dg-muzzle" />
            <div className="dg-tongue" />
          </div>
        </div>
      </div>
    </div>
  );
}
