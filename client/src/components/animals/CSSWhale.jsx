/**
 * Pure CSS blue whale v6 — zero images, zero SVG.
 *
 * KEY FIX: The body hull is now ONE continuous shape from snout
 * all the way through the peduncle taper to the narrow tail stock.
 * No separate peduncle shape = no seam possible.
 * The flukes are the ONLY separate piece, attached via nested
 * transform chain with heavy overlap.
 *
 * Swims fully offscreen before turning around.
 */

const styles = `
/* ════════════ SCENE ════════════ */
.ws {
  position: absolute; inset: 0;
  overflow: hidden; pointer-events: none;
}

/* particles */
.ws .dp { position: absolute; border-radius: 50%; opacity: 0;
  background: radial-gradient(circle, rgba(120,205,240,0.35) 0%, transparent 70%); }
.ws .dp1 { width:3px;height:3px;top:20%;left:15%; animation: dp 12s ease-in-out infinite; }
.ws .dp2 { width:2px;height:2px;top:70%;left:52%; animation: dp 16s ease-in-out 5s infinite; }
.ws .dp3 { width:2px;height:2px;top:38%;left:80%; animation: dp 14s ease-in-out 9s infinite; }
.ws .dp4 { width:3px;height:3px;top:55%;left:30%; animation: dp 18s ease-in-out 3s infinite; }
.ws .dp5 { width:2px;height:2px;top:15%;left:68%; animation: dp 15s ease-in-out 11s infinite; }
@keyframes dp { 0%{opacity:0;transform:translate(0,0)} 15%{opacity:.35} 80%{opacity:.1} 100%{opacity:0;transform:translate(-30px,-15px)} }

/* ════════════ SWIM PATH ════════════
   Goes fully offscreen (left:-22%, left:105%) so the
   whale disappears before the scaleX flip turns it around.
   ════════════════════════════════════ */
.ws-path {
  position: absolute; top: 50%;
  animation: sw-lr 90s ease-in-out infinite, sw-ud 14s ease-in-out infinite;
}
@keyframes sw-lr {
  0%   { left:105%; transform: translateY(-50%) scaleX(1); }
  47%  { left:-22%; transform: translateY(-50%) scaleX(1); }
  50%  { left:-22%; transform: translateY(-50%) scaleX(-1); }
  97%  { left:105%; transform: translateY(-50%) scaleX(-1); }
  100% { left:105%; transform: translateY(-50%) scaleX(1); }
}
@keyframes sw-ud {
  0%,100%{margin-top:0} 25%{margin-top:-4px} 50%{margin-top:2px} 75%{margin-top:-3px}
}

/* ════════════ WHALE ROOT ════════════ */
.wh {
  position: relative; width: 440px; height: 130px;
  animation: wh-sway 6s ease-in-out infinite;
  transform-origin: 20% 50%;
  filter: drop-shadow(0 3px 16px rgba(0,20,50,.2));
}
@keyframes wh-sway {
  0%,100%{transform:rotate(0)} 30%{transform:rotate(.4deg)} 70%{transform:rotate(-.35deg)}
}

/* ══════════════════════════════════════════════════════════════
   BODY HULL — ONE CONTINUOUS SHAPE from snout all the way
   through the peduncle taper. 80+ point polygon.
   The narrow exit at the right is where the flukes attach.
   This eliminates the body-to-peduncle seam entirely.
   ══════════════════════════════════════════════════════════════ */
.wh-hull {
  position: absolute; left:0; top:0;
  width: 400px; height: 130px;
  background:
    radial-gradient(ellipse at 12% 34%, rgba(110,190,225,.3) 0%, transparent 38%),
    radial-gradient(ellipse at 48% 28%, rgba(80,155,200,.15) 0%, transparent 32%),
    radial-gradient(ellipse at 78% 55%, rgba(30,75,110,.14) 0%, transparent 28%),
    linear-gradient(178deg,
      #7fc4dc 0%, #6db8d2 3%, #5daac6 6%, #4e9cba 10%,
      #4290ae 14%, #3884a2 18%, #2f7896 23%, #286e8c 28%,
      #236484 34%, #1f5c7c 40%, #1c5674 46%,
      #1f5c7c 52%, #236484 58%, #286e8c 64%,
      #2f7896 70%, #3884a2 76%, #4290ae 82%,
      #4e9cba 86%, #5daac6 90%, #70b8d4 94%, #88cce4 100%
    );
  clip-path: polygon(
    /* ── SNOUT → forehead → crown ── */
    0% 46%, .3% 40%, .7% 34%, 1.4% 28%, 2.2% 23%, 3.4% 18.5%,
    5% 14.5%, 7% 11%, 9.5% 8%, 12.5% 5.8%, 16% 4%, 19.5% 2.8%,
    23.5% 1.8%, 27.5% 1%, 32% .4%, 37% 0%,
    /* ── Crown → dorsal run ── */
    43% .2%, 49% .7%, 54% 1.4%, 59% 2.4%, 63% 3.4%,
    /* ── Pre-dorsal dip ── */
    66.5% 3.2%, 69% 2.8%, 71.5% 2.5%,
    /* ── Post-dorsal → gradual taper into peduncle ── */
    74% 3%, 76.5% 4.5%, 79% 7%, 81% 10%,
    83% 14%, 85% 18.5%, 86.5% 23%,
    /* ── Peduncle taper TOP (gradual, stays thick) ── */
    88% 28%, 89.5% 30%, 91% 32%, 92.5% 34%,
    94% 35.5%, 95.5% 36.5%, 97% 37.5%, 98.5% 38%,
    100% 38.5%,
    /* ── Tail stock exit (wide, realistic) ── */
    100% 61.5%,
    /* ── Peduncle taper BOTTOM ── */
    98.5% 62%, 97% 62.5%, 95.5% 63.5%, 94% 64.5%,
    92.5% 66%, 91% 68%, 89.5% 70%,
    88% 72%,
    /* ── Body taper BOTTOM → belly ── */
    86.5% 76%, 85% 79.5%, 83% 82.5%,
    81% 85%, 79% 87.5%, 76.5% 89.5%, 74% 91%,
    /* ── Belly run ── */
    71.5% 92%, 69% 92.8%, 66.5% 93.5%, 63% 94.3%,
    59% 95.2%, 54% 96.2%, 49% 97.2%, 43% 98.2%,
    37% 99%, 32% 99.6%,
    /* ── Chin → jaw → snout bottom ── */
    27.5% 99.3%, 23.5% 98.6%, 19.5% 97.2%, 16% 95.2%,
    12.5% 92.8%, 9.5% 89.5%, 7% 85.5%, 5% 81%,
    3.4% 76%, 2.2% 70%, 1.4% 64%, .7% 58%, .3% 52%, 0% 48%
  );
  animation: wh-breathe 8s ease-in-out infinite;
}
@keyframes wh-breathe {
  0%,100%{transform:scaleY(1) scaleX(1)}
  40%{transform:scaleY(1.005) scaleX(.998)}
  75%{transform:scaleY(.997) scaleX(1.001)}
}

/* ── SSS glow ── */
.wh-sss {
  position: absolute; left:16px; top:20px; width:200px; height:85px;
  background: radial-gradient(ellipse at 26% 40%, rgba(120,200,235,.2) 0%, rgba(80,170,210,.06) 48%, transparent 72%);
  border-radius: 50%; mix-blend-mode: screen;
  animation: wh-sss 9s ease-in-out infinite;
}
@keyframes wh-sss { 0%,100%{opacity:.4;transform:scale(1)} 50%{opacity:.8;transform:scale(1.04)} }

.wh-sss2 {
  position: absolute; left:60px; top:55px; width:160px; height:60px;
  background: radial-gradient(ellipse at 40% 50%, rgba(140,210,240,.12) 0%, transparent 65%);
  border-radius: 50%; mix-blend-mode: screen;
  animation: wh-sss2 12s ease-in-out infinite;
}
@keyframes wh-sss2 { 0%,100%{opacity:.3;transform:scale(1)} 50%{opacity:.6;transform:scale(1.06)} }

/* ── Belly countershading ── */
.wh-belly {
  position: absolute; left:5px; top:54px; width:260px; height:78px;
  background: linear-gradient(183deg,
    rgba(168,228,245,0) 0%, rgba(185,235,250,.22) 15%,
    rgba(200,242,252,.42) 35%, rgba(218,248,255,.58) 55%,
    rgba(230,252,255,.68) 75%, rgba(240,254,255,.75) 100%
  );
  clip-path: ellipse(46% 38% at 38% 20%);
}

/* ── Ventral grooves ── */
.wh-grooves {
  position: absolute; left:14px; top:66px; width:140px; height:52px;
  background: repeating-linear-gradient(93deg, transparent 0 5px, rgba(40,100,140,.07) 5px 6px);
  clip-path: ellipse(46% 40% at 36% 26%); opacity:.5;
}

/* ════════════ FACETS ════════════ */
.wh-f { position: absolute; left:0; top:0; width:400px; height:130px; }
.wh-f1 { background: linear-gradient(142deg, rgba(130,205,232,.24) 0%, transparent 50%);
  clip-path: polygon(23% 1%, 49% .7%, 63% 3.4%, 46% 25%, 27% 16%); }
.wh-f2 { background: rgba(22,58,88,.12);
  clip-path: polygon(74% 3%, 85% 18%, 94% 41%, 88% 35%, 76% 10%); }
.wh-f3 { background: rgba(75,150,190,.08);
  clip-path: polygon(27% 16%, 46% 25%, 76% 10%, 88% 35%, 56% 44%, 24% 36%); }
.wh-f4 { background: rgba(18,48,72,.11);
  clip-path: polygon(0% 46%, 7% 11%, 23% 1%, 27% 16%, 24% 36%, 1.4% 46%); }
.wh-f5 { background: rgba(145,220,242,.12);
  clip-path: polygon(23% 98.6%, 49% 97.2%, 63% 94.3%, 46% 72%, 27% 76%); }
.wh-f6 { background: rgba(30,75,112,.07);
  clip-path: polygon(56% 44%, 88% 35%, 94% 52.5%, 91% 64.5%, 83% 82.5%, 66.5% 93.5%, 54% 66%); }
.wh-f7 { background: rgba(90,172,210,.06);
  clip-path: polygon(1.4% 46%, 24% 36%, 56% 44%, 54% 66%, 27% 76%, 7% 85.5%, 1% 60%); }

/* ════════════ HEAD ════════════ */
.wh-head {
  position: absolute; left:0; top:18px; width:88px; height:90px;
  background: radial-gradient(ellipse at 20% 38%, rgba(135,210,238,.22) 0%, transparent 55%);
  border-radius: 54% 44% 44% 54%;
}
.wh-melon {
  position: absolute; left:2px; top:12px; width:60px; height:48px;
  background: radial-gradient(ellipse at 28% 34%, rgba(150,220,242,.18) 0%, transparent 55%);
  border-radius: 58% 46% 38% 56%;
}
.wh-rostrum {
  position: absolute; left:0px; top:72px; width:72px; height:22px;
  background: linear-gradient(183deg, rgba(45,105,145,.08) 0%, rgba(65,140,175,.04) 100%);
  clip-path: polygon(0% 0%, 100% 10%, 90% 100%, 4% 90%);
}

/* Eye */
.wh-eye {
  position: absolute; left:44px; top:54px; width:11px; height:13px;
  background: radial-gradient(ellipse at 42% 36%, #040a0e 48%, #0c1822 78%, #162838 100%);
  border-radius: 42% 52% 48% 42% / 44% 50% 50% 44%;
  box-shadow: 0 0 6px rgba(0,0,0,.4), 0 0 2px rgba(0,0,0,.6);
  animation: wh-blink 12s ease-in-out infinite;
}
.wh-eye::before {
  content:''; position:absolute; top:2px; left:3px; width:4.5px; height:3.5px;
  background: radial-gradient(circle, rgba(255,255,255,.92) 0%, rgba(205,240,255,.2) 60%, transparent 100%);
  border-radius:50%;
}
.wh-eye::after {
  content:''; position:absolute; top:-3px; left:-2px; width:15px; height:7px;
  background: linear-gradient(183deg, rgba(35,90,125,.35) 0%, transparent 100%);
  border-radius: 50% 50% 12% 12%;
}
@keyframes wh-blink { 0%,43%,47%,100%{transform:scaleY(1)} 45%{transform:scaleY(.04)} }

/* Mouth + blowhole */
.wh-mouth {
  position: absolute; left:6px; top:84px; width:62px; height:15px;
  border-bottom: 1.5px solid rgba(20,52,78,.18); border-radius: 0 0 48% 18%;
}
.wh-blow {
  position: absolute; left:68px; top:10px; width:10px; height:4px;
  background: rgba(20,52,78,.18); border-radius:50%; transform:rotate(-10deg);
}

/* ════════════ DORSAL FIN ════════════ */
.wh-dorsal {
  position: absolute; left:240px; top:-2px; width:28px; height:18px;
  background: linear-gradient(168deg, #508fb2 0%, #3478a0 42%, #286585 100%);
  clip-path: polygon(15% 100%, 32% 28%, 48% 8%, 66% 0%, 82% 8%, 100% 100%);
  transform-origin: 52% 100%;
  animation: wh-dors 6s ease-in-out infinite;
}
.wh-dorsal::before {
  content:''; position:absolute; inset:0;
  background: linear-gradient(172deg, rgba(110,192,222,.22) 0%, transparent 40%);
  clip-path: polygon(32% 28%, 48% 8%, 58% 18%, 44% 50%);
}
@keyframes wh-dors { 0%,100%{transform:rotate(0)} 30%{transform:rotate(.8deg)} 70%{transform:rotate(-.6deg)} }

/* ════════════ PECTORAL FINS ════════════ */
.wh-pec {
  position: absolute; left:118px; top:102px; width:58px; height:30px;
  background: linear-gradient(178deg, #4088aa 0%, #52a0be 42%, #3878a0 100%);
  clip-path: polygon(
    0% 14%, 6% 4%, 22% 0%, 42% 4%, 62% 12%, 80% 24%, 94% 42%,
    100% 58%, 92% 76%, 76% 90%, 56% 98%, 36% 100%, 18% 92%, 6% 76%, 0% 54%
  );
  transform-origin: 4% 20%; animation: wh-pec 6s ease-in-out infinite;
}
.wh-pec::before { content:''; position:absolute; inset:0;
  background: linear-gradient(162deg, rgba(120,200,230,.22) 0%, transparent 45%);
  clip-path: polygon(6% 4%, 42% 4%, 38% 30%, 16% 34%, 0% 18%); }
@keyframes wh-pec { 0%,100%{transform:rotate(0) scaleY(1)} 35%{transform:rotate(8deg) scaleY(.97)} 65%{transform:rotate(-4deg) scaleY(1.01)} 85%{transform:rotate(2deg) scaleY(.99)} }

.wh-pecf {
  position: absolute; left:124px; top:14px; width:42px; height:17px;
  background: linear-gradient(2deg, #2e6888 0%, #4088aa 100%);
  clip-path: polygon(0% 60%, 10% 16%, 45% 0%, 85% 25%, 100% 68%, 52% 100%, 14% 88%);
  transform-origin: 8% 74%; opacity:.35;
  animation: wh-pecf 6s ease-in-out infinite;
}
@keyframes wh-pecf { 0%,100%{transform:rotate(0)} 35%{transform:rotate(-5deg)} 65%{transform:rotate(2.5deg)} }

/* ══════════════════════════════════════════════════════════════
   TAIL FLUKES — the ONLY separate piece.

   The fluke wrapper is positioned at the narrow tail-stock exit
   of the body hull. It overlaps the body by 10px so the
   connection is hidden behind the tapered body edge.

   .wh-flk-wrap is a CHILD of .wh → inherits body sway.
   The flukes undulate via their own animation.
   ══════════════════════════════════════════════════════════════ */
.wh-flk-wrap {
  position: absolute;
  left: 386px; top: 14px;
  width: 56px; height: 102px;
  transform-origin: 0% 50%;
  animation: wh-flk-wrap 4s ease-in-out infinite;
}
@keyframes wh-flk-wrap {
  0%,100% { transform: rotate(0deg); }
  25% { transform: rotate(6deg); }
  50% { transform: rotate(0deg); }
  75% { transform: rotate(-6deg); }
}

/* Upper fluke — large, sweeping shape */
.wh-flk-wrap::before {
  content: '';
  position: absolute; top: -16px; left: 0;
  width: 56px; height: 62px;
  background: linear-gradient(155deg,
    #5daac6 0%, #4e9cba 15%, #4290ae 30%, #3884a2 50%,
    #2e7896 70%, #3a86a4 85%, #4a98b6 100%
  );
  clip-path: polygon(
    0% 68%, 3% 56%, 7% 45%, 12% 36%, 18% 28%, 26% 20%,
    35% 14%, 45% 8%, 56% 4%, 66% 1%, 76% 0%, 85% 1%,
    92% 4%, 96% 10%, 100% 18%, 99% 28%,
    96% 38%, 90% 48%, 82% 56%, 72% 64%, 60% 72%,
    48% 78%, 34% 85%, 22% 90%, 10% 96%, 0% 92%
  );
  transform-origin: 0% 78%;
  animation: wh-flk-u 4s ease-in-out infinite;
}

/* Lower fluke — large, sweeping shape */
.wh-flk-wrap::after {
  content: '';
  position: absolute; bottom: -16px; left: 0;
  width: 56px; height: 62px;
  background: linear-gradient(205deg,
    #3884a2 0%, #2e7896 15%, #286e8c 30%, #236484 50%,
    #2e7896 70%, #3884a2 85%, #4a98b6 100%
  );
  clip-path: polygon(
    0% 32%, 10% 4%, 22% 10%, 34% 15%, 48% 22%,
    60% 28%, 72% 36%, 82% 44%, 90% 52%,
    96% 62%, 100% 72%, 99% 82%,
    96% 90%, 92% 96%, 85% 99%, 76% 100%,
    66% 99%, 56% 96%, 45% 92%, 35% 86%,
    26% 80%, 18% 72%, 12% 64%, 7% 55%,
    3% 44%, 0% 36%
  );
  transform-origin: 0% 22%;
  animation: wh-flk-d 4s ease-in-out infinite;
}

@keyframes wh-flk-u {
  0%,100% { transform: rotate(0deg) scaleY(1); }
  25% { transform: rotate(-3deg) scaleY(.97); }
  75% { transform: rotate(2.5deg) scaleY(1.01); }
}
@keyframes wh-flk-d {
  0%,100% { transform: rotate(0deg) scaleY(1); }
  25% { transform: rotate(3deg) scaleY(.97); }
  75% { transform: rotate(-2.5deg) scaleY(1.01); }
}

/* ════════════ LIGHTING ════════════ */

.wh::before {
  content:''; position:absolute; left:0; top:0; width:400px; height:130px;
  background: linear-gradient(118deg,
    transparent 8%, rgba(255,255,255,.025) 18%,
    rgba(255,255,255,.055) 22%, rgba(200,238,255,.035) 26%,
    transparent 34%, rgba(255,255,255,.02) 48%,
    rgba(200,238,255,.04) 52%, transparent 60%,
    rgba(255,255,255,.015) 72%, transparent 80%
  );
  clip-path: polygon(
    0% 46%, .3% 40%, .7% 34%, 1.4% 28%, 2.2% 23%, 3.4% 18.5%, 5% 14.5%, 7% 11%,
    9.5% 8%, 12.5% 5.8%, 16% 4%, 19.5% 2.8%, 23.5% 1.8%, 27.5% 1%, 32% .4%, 37% 0%,
    43% .2%, 49% .7%, 54% 1.4%, 59% 2.4%, 63% 3.4%, 66.5% 3.2%, 69% 2.8%, 71.5% 2.5%,
    74% 3%, 76.5% 4.5%, 79% 7%, 81% 10%, 83% 14%, 85% 18.5%, 86.5% 23%,
    88% 28%, 89.5% 32%, 91% 35.5%, 92.5% 38.5%, 94% 41%, 95.5% 43%, 97% 44.5%,
    98.5% 38%, 100% 38.5%, 100% 61.5%,
    98.5% 62%, 97% 62.5%, 95.5% 63.5%, 94% 64.5%, 92.5% 66%, 91% 68%, 89.5% 70%,
    88% 72%, 86.5% 76%, 85% 79.5%, 83% 82.5%, 81% 85%, 79% 87.5%, 76.5% 89.5%, 74% 91%,
    71.5% 92%, 69% 92.8%, 66.5% 93.5%, 63% 94.3%, 59% 95.2%, 54% 96.2%, 49% 97.2%,
    43% 98.2%, 37% 99%, 32% 99.6%,
    27.5% 99.3%, 23.5% 98.6%, 19.5% 97.2%, 16% 95.2%, 12.5% 92.8%, 9.5% 89.5%,
    7% 85.5%, 5% 81%, 3.4% 76%, 2.2% 70%, 1.4% 64%, .7% 58%, .3% 52%, 0% 48%
  );
  animation: wh-caust 10s ease-in-out infinite;
  pointer-events:none; z-index:5;
}
@keyframes wh-caust {
  0%,100%{opacity:.15;transform:translateX(-10px) scaleX(.97)} 50%{opacity:.7;transform:translateX(10px) scaleX(1.03)}
}

.wh::after {
  content:''; position:absolute; left:0; top:0; width:400px; height:130px;
  clip-path: polygon(
    0% 46%, .3% 40%, .7% 34%, 1.4% 28%, 2.2% 23%, 3.4% 18.5%, 5% 14.5%, 7% 11%,
    9.5% 8%, 12.5% 5.8%, 16% 4%, 19.5% 2.8%, 23.5% 1.8%, 27.5% 1%, 32% .4%, 37% 0%,
    43% .2%, 49% .7%, 54% 1.4%, 59% 2.4%, 63% 3.4%, 66.5% 3.2%, 69% 2.8%, 71.5% 2.5%,
    74% 3%, 76.5% 4.5%, 79% 7%, 81% 10%, 83% 14%, 85% 18.5%, 86.5% 23%,
    88% 28%, 89.5% 32%, 91% 35.5%, 92.5% 38.5%, 94% 41%, 95.5% 43%, 97% 44.5%,
    98.5% 38%, 100% 38.5%, 100% 61.5%,
    98.5% 62%, 97% 62.5%, 95.5% 63.5%, 94% 64.5%, 92.5% 66%, 91% 68%, 89.5% 70%,
    88% 72%, 86.5% 76%, 85% 79.5%, 83% 82.5%, 81% 85%, 79% 87.5%, 76.5% 89.5%, 74% 91%,
    71.5% 92%, 69% 92.8%, 66.5% 93.5%, 63% 94.3%, 59% 95.2%, 54% 96.2%, 49% 97.2%,
    43% 98.2%, 37% 99%, 32% 99.6%,
    27.5% 99.3%, 23.5% 98.6%, 19.5% 97.2%, 16% 95.2%, 12.5% 92.8%, 9.5% 89.5%,
    7% 85.5%, 5% 81%, 3.4% 76%, 2.2% 70%, 1.4% 64%, .7% 58%, .3% 52%, 0% 48%
  );
  box-shadow: inset 1.5px -2px 16px rgba(140,218,245,.06), inset -1px 1.5px 12px rgba(255,255,255,.03);
  pointer-events:none; z-index:4;
}

/* ════════════ BUBBLES ════════════ */
.wh-bub { position:absolute; left:-22px; top:26px; width:40px; height:66px; }
.wh-b { position:absolute; border-radius:50%; opacity:0;
  background: radial-gradient(circle at 28% 22%, rgba(198,238,252,.5) 0%, rgba(148,220,242,.1) 62%, transparent 100%);
  border: 1px solid rgba(185,230,250,.12);
  animation: wh-bb 8s ease-out infinite; }
.wh-b1{width:5px;height:5px;left:10px;bottom:12px}
.wh-b2{width:3px;height:3px;left:24px;bottom:6px;animation-delay:2.5s}
.wh-b3{width:4px;height:4px;left:16px;bottom:24px;animation-delay:4s}
.wh-b4{width:3px;height:3px;left:28px;bottom:20px;animation-delay:5.5s}
.wh-b5{width:4px;height:4px;left:5px;bottom:32px;animation-delay:3.2s}
@keyframes wh-bb {
  0%{transform:translateY(0) translateX(0) scale(.3);opacity:0} 5%{opacity:.45}
  50%{transform:translateY(-28px) translateX(-10px) scale(.7);opacity:.2}
  100%{transform:translateY(-60px) translateX(-16px) scale(1.1);opacity:0}
}
`;

export default function CSSWhale({ className = '', style = {} }) {
  return (
    <div className={`ws ${className}`} style={style}>
      <style>{styles}</style>
      <div className="dp dp1" /><div className="dp dp2" /><div className="dp dp3" />
      <div className="dp dp4" /><div className="dp dp5" />

      <div className="ws-path">
        <div className="wh">
          {/* Body hull — ONE continuous shape including peduncle */}
          <div className="wh-hull" />
          <div className="wh-sss" />
          <div className="wh-sss2" />

          {/* Facets */}
          <div className="wh-f wh-f1" /><div className="wh-f wh-f2" /><div className="wh-f wh-f3" />
          <div className="wh-f wh-f4" /><div className="wh-f wh-f5" /><div className="wh-f wh-f6" />
          <div className="wh-f wh-f7" />

          {/* Belly */}
          <div className="wh-belly" /><div className="wh-grooves" />

          {/* Head */}
          <div className="wh-head" /><div className="wh-melon" /><div className="wh-rostrum" />
          <div className="wh-eye" /><div className="wh-mouth" /><div className="wh-blow" />

          {/* Fins */}
          <div className="wh-dorsal" /><div className="wh-pec" /><div className="wh-pecf" />

          {/* FLUKES — the only separate piece.
              Positioned at the narrow tail-stock exit of the
              continuous body hull. Overlaps by 10px.
              Child of .wh so it inherits body sway. */}
          <div className="wh-flk-wrap" />

          {/* Bubbles */}
          <div className="wh-bub">
            <div className="wh-b wh-b1" /><div className="wh-b wh-b2" /><div className="wh-b wh-b3" />
            <div className="wh-b wh-b4" /><div className="wh-b wh-b5" />
          </div>
        </div>
      </div>
    </div>
  );
}
