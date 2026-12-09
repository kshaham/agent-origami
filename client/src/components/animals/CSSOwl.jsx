/**
 * Pure CSS great horned owl in silent gliding flight — zero images, zero SVG.
 *
 * Nocturnal predator rendered with 50+ point body polygon, 5-ring amber eyes
 * with pupil dilation, layered feather barring, concentric facial disc,
 * dramatic ear tufts with sway, fan tail with barring, and moonlight
 * particle system. Wings use nested transform chains (body → shoulder →
 * wing → primary feathers). Head has independent rotation animation.
 *
 * Color palette: true blacks (#0a0a0f), deep charcoals (#1a1e28),
 * blue-grey highlights (#5a7a8a), warm amber eyes (#f0a030).
 */

const styles = `
/* ════════════ SCENE ════════════ */
.ow-s {
  position: absolute; inset: 0;
  overflow: hidden; pointer-events: none;
}

/* ── Moonlight particles — silver/blue motes ── */
.ow-s .ow-dp { position: absolute; border-radius: 50%; opacity: 0;
  background: radial-gradient(circle, rgba(160,185,220,0.35) 0%, rgba(140,170,210,0.15) 40%, transparent 70%); }
.ow-s .ow-dp1 { width:3px;height:3px;top:14%;left:18%;
  animation: ow-dp 13s ease-in-out infinite; }
.ow-s .ow-dp2 { width:2px;height:2px;top:68%;left:55%;
  animation: ow-dp 16s ease-in-out 6s infinite; }
.ow-s .ow-dp3 { width:2px;height:2px;top:28%;left:82%;
  animation: ow-dp 14s ease-in-out 3s infinite; }
.ow-s .ow-dp4 { width:2px;height:2px;top:78%;left:25%;
  animation: ow-dp 18s ease-in-out 9s infinite; }
/* Star particle — slightly larger, brighter */
.ow-s .ow-dp5 { width:4px;height:4px;top:10%;left:65%;
  background: radial-gradient(circle, rgba(200,215,240,0.5) 0%, rgba(170,195,230,0.2) 35%, transparent 70%);
  animation: ow-dp 20s ease-in-out 12s infinite; }
@keyframes ow-dp {
  0%   { opacity:0; transform:translate(0,0) scale(0.6); }
  15%  { opacity:.35; transform:translate(-4px,-5px) scale(0.9); }
  50%  { opacity:.2; transform:translate(-12px,-14px) scale(1); }
  85%  { opacity:.08; transform:translate(-18px,-20px) scale(0.85); }
  100% { opacity:0; transform:translate(-24px,-28px) scale(0.5); }
}

/* ════════════ FLIGHT PATH ════════════ */
.ow-path {
  position: absolute; top: 50%;
  animation: ow-lr 34s ease-in-out infinite, ow-ud 11s ease-in-out infinite;
}
@keyframes ow-lr {
  0%   { left:84%;  transform: translateY(-50%) scaleX(1); }
  48%  { left:-18%; transform: translateY(-50%) scaleX(1); }
  50%  { left:-18%; transform: translateY(-50%) scaleX(-1); }
  98%  { left:84%;  transform: translateY(-50%) scaleX(-1); }
  100% { left:84%;  transform: translateY(-50%) scaleX(1); }
}
@keyframes ow-ud {
  0%,100%{margin-top:0} 25%{margin-top:-7px} 55%{margin-top:6px} 80%{margin-top:-4px}
}

/* ════════════ OWL ROOT ════════════ */
.ow {
  position: relative; width: 290px; height: 210px;
  animation: ow-sway 5.5s ease-in-out infinite;
  transform-origin: 42% 44%;
  transform: scale(0.68);
  filter: drop-shadow(0 4px 18px rgba(0,0,0,.35));
}
@keyframes ow-sway {
  0%,100%{transform:scale(0.68) rotate(0)} 25%{transform:scale(0.68) rotate(.7deg)} 75%{transform:scale(0.68) rotate(-.6deg)}
}

/* ══════════════════════════════════════════════════════════
   BODY HULL — one continuous shape, 56-point polygon
   for smooth organic owl silhouette. Three gradient layers:
   two radial overlays for subsurface scattering depth,
   plus a 14-stop linear-gradient for tonal variation.
   ══════════════════════════════════════════════════════════ */
.ow-hull {
  position: absolute; left: 52px; top: 48px;
  width: 178px; height: 118px;
  background:
    /* Layer 1: warm subsurface glow on breast */
    radial-gradient(ellipse at 26% 34%, rgba(58,72,88,.35) 0%, transparent 48%),
    /* Layer 2: deep shadow on rump */
    radial-gradient(ellipse at 74% 70%, rgba(10,10,15,.28) 0%, transparent 38%),
    /* Layer 3: cool moonlight on crown */
    radial-gradient(ellipse at 40% 8%, rgba(90,122,138,.18) 0%, transparent 35%),
    /* Layer 4: primary 14-stop linear gradient */
    linear-gradient(178deg,
      #2a3442 0%, #252e3a 5%, #202832 10%, #1d242e 16%,
      #1a2028 24%, #171c24 32%, #141820 40%, #121620 48%,
      #141820 56%, #171c24 64%, #1a2028 72%, #1d242e 80%,
      #222a36 90%, #2a3442 100%
    );
  clip-path: polygon(
    /* chest leading edge → forehead curve */
    0% 46%, 0.4% 40%, 1% 34%, 1.8% 28%, 3% 23%, 4.5% 18%,
    6.5% 14%, 9% 10%, 12% 7%, 15.5% 4.5%, 19.5% 2.5%,
    24% 1.2%, 29% 0.4%, 34.5% 0%,
    /* crown arc */
    40% 0%, 46% 0.2%, 52% 1%, 57% 2%,
    /* back slope begins */
    62% 3.5%, 67% 5.5%, 71% 8%, 75% 11%,
    /* back → rump taper */
    79% 15%, 82.5% 20%, 85.5% 26%, 88% 32%,
    90% 38%, 92% 44%, 94% 50%, 95.5% 56%,
    97% 62%, 98% 66%,
    /* rump → undertail */
    99% 70%, 99.5% 74%, 100% 78%,
    /* belly run back to front */
    99.5% 82%, 98.5% 86%, 97% 89%, 95% 91.5%,
    92.5% 93.5%, 89.5% 95%, 86% 96.5%, 82% 97.5%,
    77% 98.5%, 72% 99%, 66% 99.5%, 60% 100%,
    54% 100%, 48% 99.5%, 42% 99%,
    /* belly → chest bottom */
    36% 98%, 30% 96.5%, 25% 94.5%, 20% 92%,
    15.5% 88.5%, 12% 84%, 9% 78.5%, 6.5% 72.5%,
    4.5% 66%, 3% 60%, 1.8% 54%, 0.8% 50%
  );
  animation: ow-breathe 6.5s ease-in-out infinite;
}
@keyframes ow-breathe {
  0%,100%{transform:scaleY(1) scaleX(1)}
  45%{transform:scaleY(1.006) scaleX(.997)}
  80%{transform:scaleY(.996) scaleX(1.002)}
}

/* ── Belly countershading — lighter charcoal underneath ── */
.ow-belly {
  position: absolute; left:62px; top:100px; width:150px; height:68px;
  background: linear-gradient(183deg,
    rgba(42,52,66,0) 0%, rgba(48,60,76,.22) 15%,
    rgba(56,70,88,.38) 32%, rgba(62,78,96,.48) 50%,
    rgba(68,84,102,.42) 70%, rgba(56,70,88,.28) 100%
  );
  clip-path: ellipse(42% 36% at 42% 20%);
}

/* ── SSS glow — subsurface scatter ── */
.ow-sss {
  position: absolute; left:72px; top:58px; width:140px; height:78px;
  background: radial-gradient(ellipse at 28% 36%,
    rgba(90,122,138,.16) 0%, rgba(58,82,105,.06) 45%, transparent 72%
  );
  border-radius: 50%; mix-blend-mode: screen;
  animation: ow-sss 8.5s ease-in-out infinite;
}
@keyframes ow-sss {
  0%,100%{opacity:.3;transform:scale(1)}
  50%{opacity:.65;transform:scale(1.05)}
}

/* ── Secondary SSS glow — different phase ── */
.ow-sss2 {
  position: absolute; left:100px; top:80px; width:100px; height:60px;
  background: radial-gradient(ellipse at 60% 50%,
    rgba(70,100,130,.12) 0%, rgba(50,72,95,.04) 50%, transparent 75%
  );
  border-radius: 50%; mix-blend-mode: screen;
  animation: ow-sss2 11s ease-in-out 3s infinite;
}
@keyframes ow-sss2 {
  0%,100%{opacity:.2;transform:scale(1)}
  50%{opacity:.5;transform:scale(1.06)}
}

/* ── Breast feather scallop texture — overlapping arcs ── */
.ow-breast {
  position: absolute; left:64px; top:86px; width:128px; height:72px;
  background:
    /* Scallop pattern using repeating radial gradients */
    repeating-radial-gradient(
      ellipse 12px 8px at 50% 0%,
      transparent 0%, transparent 68%,
      rgba(90,110,130,.06) 70%, rgba(90,110,130,.04) 76%,
      transparent 78%
    ),
    /* Fine horizontal barring */
    repeating-linear-gradient(88deg,
      transparent 0px, transparent 4px,
      rgba(50,68,88,.07) 4px, rgba(50,68,88,.05) 5px
    ),
    /* Vertical streaking */
    repeating-linear-gradient(178deg,
      transparent 0px, transparent 7px,
      rgba(40,55,72,.04) 7px, rgba(40,55,72,.03) 8px
    );
  clip-path: ellipse(44% 38% at 46% 22%);
  opacity:.65;
}

/* ════════════ BODY FACETS — tonal depth panels ════════════ */
.ow-f { position: absolute; left:52px; top:48px; width:178px; height:118px; }
.ow-f1 { background: linear-gradient(142deg, rgba(90,122,138,.2) 0%, transparent 48%);
  clip-path: polygon(29% 0.4%, 52% 1%, 67% 5.5%, 54% 26%, 32% 16%); }
.ow-f2 { background: rgba(10,10,15,.18);
  clip-path: polygon(79% 15%, 94% 44%, 98% 62%, 90% 50%, 82% 22%); }
.ow-f3 { background: rgba(58,78,98,.1);
  clip-path: polygon(32% 16%, 54% 26%, 82% 22%, 90% 50%, 62% 52%, 30% 42%); }
.ow-f4 { background: rgba(10,10,15,.15);
  clip-path: polygon(0% 46%, 9% 10%, 29% 0.4%, 32% 16%, 30% 42%, 1.8% 50%); }
.ow-f5 { background: rgba(68,90,112,.1);
  clip-path: polygon(30% 96.5%, 54% 100%, 72% 99%, 56% 76%, 33% 82%); }
.ow-f6 { background: rgba(10,10,15,.12);
  clip-path: polygon(62% 52%, 90% 50%, 98% 62%, 99% 74%, 89% 95%, 72% 99%, 60% 74%); }
.ow-f7 { background: rgba(48,66,84,.08);
  clip-path: polygon(1.8% 50%, 30% 42%, 62% 52%, 60% 74%, 33% 82%, 12% 84%, 3% 66%); }

/* ════════════ HEAD — with independent rotation ════════════ */
.ow-head-pivot {
  position: absolute; left: 30px; top: 16px;
  width: 92px; height: 82px;
  transform-origin: 50% 78%;
  animation: ow-head-turn 7s ease-in-out infinite;
}
@keyframes ow-head-turn {
  0%,100%{transform:rotate(0deg)}
  15%{transform:rotate(10deg)}
  35%{transform:rotate(-6deg)}
  55%{transform:rotate(14deg)}
  75%{transform:rotate(-4deg)}
  90%{transform:rotate(2deg)}
}

/* ── Head fill — 3 overlapping shapes ── */
.ow-head-fill {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse at 32% 38%, rgba(90,122,138,.2) 0%, transparent 45%),
    radial-gradient(ellipse at 70% 55%, rgba(10,10,15,.15) 0%, transparent 40%),
    linear-gradient(175deg,
      #2e3a48 0%, #28333f 10%, #232c38 22%, #1e2630 36%,
      #1a2028 50%, #171c24 65%, #1a2028 78%, #1e2630 88%,
      #232c38 95%, #2a3442 100%
    );
  clip-path: polygon(
    /* Facial disc — rounded owl face, 28 points */
    8% 44%, 9% 34%, 11% 25%, 14% 17%, 18% 11%, 23% 6%,
    29% 3%, 36% 1%, 43% 0%, 50% 0%, 57% 0%, 64% 1%,
    71% 3%, 77% 6%, 82% 11%, 86% 17%, 89% 25%, 91% 34%,
    92% 44%, 92% 54%, 91% 63%, 89% 72%, 86% 79%,
    82% 85%, 77% 90%, 71% 93%, 64% 96%, 57% 97%,
    50% 98%, 43% 97%, 36% 96%, 29% 93%, 23% 90%,
    18% 85%, 14% 79%, 11% 72%, 9% 63%, 8% 54%
  );
}

/* ── Head secondary shape — forehead dome ── */
.ow-head-dome {
  position: absolute; left: 12px; top: 2px; width: 68px; height: 40px;
  background: radial-gradient(ellipse at 50% 60%,
    rgba(42,52,66,.2) 0%, rgba(30,38,48,.1) 50%, transparent 80%
  );
  border-radius: 52% 52% 40% 40%;
}

/* ── Head tertiary shape — chin shadow ── */
.ow-head-chin {
  position: absolute; left: 18px; top: 60px; width: 56px; height: 22px;
  background: radial-gradient(ellipse at 50% 20%,
    rgba(10,10,15,.12) 0%, transparent 70%
  );
  border-radius: 40% 40% 50% 50%;
}

/* ════════════ FACIAL DISC — concentric rings ════════════ */
.ow-disc {
  position: absolute; left: 6px; top: 8px; width: 80px; height: 64px;
  background:
    /* Inner ring — warm */
    radial-gradient(ellipse at 50% 44%,
      rgba(80,96,112,.12) 0%,
      rgba(68,84,100,.08) 20%,
      transparent 28%,
      rgba(60,76,92,.06) 32%,
      transparent 40%,
      rgba(52,68,84,.05) 44%,
      transparent 52%,
      rgba(44,60,76,.04) 58%,
      transparent 68%,
      rgba(36,50,66,.03) 74%,
      transparent 82%
    ),
    /* Feather-line radial texture */
    repeating-conic-gradient(
      from 0deg at 50% 44%,
      transparent 0deg, transparent 8deg,
      rgba(90,110,130,.03) 9deg, transparent 10deg
    );
  border-radius: 50%;
}

/* ── Disc outer shadow ring ── */
.ow-disc-ring {
  position: absolute; left: 4px; top: 6px; width: 84px; height: 68px;
  border: 1px solid rgba(90,110,130,.06);
  border-radius: 50%;
  box-shadow:
    inset 0 0 8px rgba(10,10,15,.08),
    0 0 4px rgba(90,122,138,.04);
}

/* ════════════ EAR TUFTS — dramatic & feathery ════════════ */
.ow-ear-l {
  position: absolute; left: 6px; top: -14px; width: 16px; height: 22px;
  background:
    linear-gradient(162deg,
      #2a3442 0%, #232c38 25%, #1e2630 50%,
      #1a2028 75%, #151a22 100%
    );
  /* Jagged feathery edge */
  clip-path: polygon(
    25% 100%, 18% 80%, 22% 65%, 15% 50%, 20% 38%,
    28% 28%, 35% 18%, 42% 10%, 50% 3%, 58% 0%,
    62% 8%, 55% 20%, 60% 32%, 65% 45%,
    70% 58%, 72% 72%, 75% 85%, 78% 100%
  );
  transform: rotate(-18deg);
  transform-origin: 50% 100%;
  animation: ow-ear-sway 6s ease-in-out infinite;
}
.ow-ear-r {
  position: absolute; right: 6px; top: -14px; width: 16px; height: 22px;
  background:
    linear-gradient(198deg,
      #2a3442 0%, #232c38 25%, #1e2630 50%,
      #1a2028 75%, #151a22 100%
    );
  clip-path: polygon(
    75% 100%, 82% 80%, 78% 65%, 85% 50%, 80% 38%,
    72% 28%, 65% 18%, 58% 10%, 50% 3%, 42% 0%,
    38% 8%, 45% 20%, 40% 32%, 35% 45%,
    30% 58%, 28% 72%, 25% 85%, 22% 100%
  );
  transform: rotate(18deg);
  transform-origin: 50% 100%;
  animation: ow-ear-sway 6s ease-in-out 0.3s infinite reverse;
}
@keyframes ow-ear-sway {
  0%,100%{transform:rotate(-18deg)}
  30%{transform:rotate(-16deg)}
  60%{transform:rotate(-20deg)}
  85%{transform:rotate(-17deg)}
}

/* ════════════ EYES — 5 concentric rings, 22px ════════════ */
/* Left eye — the owl's defining feature */
.ow-eye-l {
  position: absolute; left: 12px; top: 22px; width: 22px; height: 22px;
  /* 5-ring radial: pupil → iris ring → amber glow → dark sclera → outer shadow */
  background: radial-gradient(circle at 44% 42%,
    /* Ring 1: tiny deep pupil */
    #0a0a0f 14%,
    #050508 17%,
    /* Ring 2: inner iris — deep amber */
    #b8780a 19%,
    #d48a10 24%,
    /* Ring 3: bright amber glow band */
    #f0a030 28%,
    #e8942a 36%,
    #d47e18 42%,
    /* Ring 4: outer iris — dark amber to brown */
    #a06008 46%,
    #785010 52%,
    #4a3010 58%,
    /* Ring 5: dark sclera into outer shadow */
    #1a1418 62%,
    #100e12 68%,
    #0a0a0f 74%,
    #080810 100%
  );
  border-radius: 50%;
  box-shadow:
    0 0 8px rgba(0,0,0,.55),
    0 0 3px rgba(0,0,0,.7),
    0 0 14px rgba(240,160,48,.06),
    inset 0 0 4px rgba(240,160,48,.12),
    inset 0 0 1px rgba(255,200,100,.08);
  animation: ow-blink 14s ease-in-out infinite, ow-pupil 8s ease-in-out infinite;
}
/* Specular highlight */
.ow-eye-l::before {
  content:''; position:absolute; top:3px; left:6px; width:6px; height:5px;
  background: radial-gradient(circle,
    rgba(255,255,255,.92) 0%,
    rgba(255,248,230,.4) 35%,
    rgba(255,240,200,.12) 60%,
    transparent 100%
  );
  border-radius: 50%;
}
/* Brow ridge — heavier shadow */
.ow-eye-l::after {
  content:''; position:absolute; top:-5px; left:-4px; width:30px; height:10px;
  background: linear-gradient(180deg,
    rgba(20,24,32,.45) 0%, rgba(26,32,40,.2) 50%, transparent 100%
  );
  border-radius: 50% 50% 15% 15%;
}

/* Iris ambient glow — separate element with mix-blend-mode */
.ow-iris-glow-l {
  position: absolute; left: 10px; top: 20px; width: 26px; height: 26px;
  background: radial-gradient(circle at 46% 44%,
    rgba(240,160,48,.08) 0%,
    rgba(220,140,30,.04) 40%,
    transparent 70%
  );
  border-radius: 50%;
  mix-blend-mode: screen;
  animation: ow-iris-glow 6s ease-in-out infinite;
}

/* Right eye */
.ow-eye-r {
  position: absolute; left: 56px; top: 22px; width: 22px; height: 22px;
  background: radial-gradient(circle at 56% 42%,
    #0a0a0f 14%, #050508 17%,
    #b8780a 19%, #d48a10 24%,
    #f0a030 28%, #e8942a 36%, #d47e18 42%,
    #a06008 46%, #785010 52%, #4a3010 58%,
    #1a1418 62%, #100e12 68%, #0a0a0f 74%, #080810 100%
  );
  border-radius: 50%;
  box-shadow:
    0 0 8px rgba(0,0,0,.55),
    0 0 3px rgba(0,0,0,.7),
    0 0 14px rgba(240,160,48,.06),
    inset 0 0 4px rgba(240,160,48,.12),
    inset 0 0 1px rgba(255,200,100,.08);
  animation: ow-blink 14s ease-in-out 0.2s infinite, ow-pupil 8s ease-in-out 2s infinite;
}
.ow-eye-r::before {
  content:''; position:absolute; top:3px; left:7px; width:6px; height:5px;
  background: radial-gradient(circle,
    rgba(255,255,255,.92) 0%,
    rgba(255,248,230,.4) 35%,
    rgba(255,240,200,.12) 60%,
    transparent 100%
  );
  border-radius: 50%;
}
.ow-eye-r::after {
  content:''; position:absolute; top:-5px; left:-4px; width:30px; height:10px;
  background: linear-gradient(180deg,
    rgba(20,24,32,.45) 0%, rgba(26,32,40,.2) 50%, transparent 100%
  );
  border-radius: 50% 50% 15% 15%;
}

.ow-iris-glow-r {
  position: absolute; left: 54px; top: 20px; width: 26px; height: 26px;
  background: radial-gradient(circle at 54% 44%,
    rgba(240,160,48,.08) 0%,
    rgba(220,140,30,.04) 40%,
    transparent 70%
  );
  border-radius: 50%;
  mix-blend-mode: screen;
  animation: ow-iris-glow 6s ease-in-out 1.5s infinite;
}

/* Blink — naturalistic, eyes close at slightly different times */
@keyframes ow-blink {
  0%,38%,43%,68%,72%,100%{transform:scaleY(1)}
  40%{transform:scaleY(.03)}
  70%{transform:scaleY(.06)}
}

/* Pupil dilation — subtle background-size pulse */
@keyframes ow-pupil {
  0%,100%{background-size:100% 100%}
  40%{background-size:108% 108%}
  70%{background-size:96% 96%}
}

/* Iris glow pulse */
@keyframes ow-iris-glow {
  0%,100%{opacity:.4;transform:scale(1)}
  50%{opacity:.8;transform:scale(1.08)}
}

/* ── Beak — hooked raptor beak ── */
.ow-beak {
  position: absolute; left: 36px; top: 44px; width: 18px; height: 16px;
  background: linear-gradient(180deg,
    #5a5040 0%, #4e473a 20%, #443e34 40%,
    #3a342e 60%, #302a24 80%, #282220 100%
  );
  clip-path: polygon(
    12% 0%, 88% 0%, 82% 18%, 75% 34%,
    68% 48%, 58% 65%, 50% 82%, 42% 100%,
    35% 82%, 28% 62%, 22% 42%, 18% 22%
  );
}

/* ════════════ WINGS — nested transform chain ════════════ */

/* Near wing: shoulder → wing → primary feathers */
.ow-shoulder {
  position: absolute; left: 78px; top: 38px;
  width: 75px; height: 65px;
  transform-origin: 22% 72%;
  animation: ow-shoulder 4.2s ease-in-out infinite;
}
@keyframes ow-shoulder {
  0%,100%{transform:rotate(-3.5deg)} 50%{transform:rotate(5.5deg)}
}

.ow-wing {
  position: absolute; left: 18px; top: -50px;
  width: 140px; height: 95px;
  transform-origin: 5% 88%;
  animation: ow-wing 4.2s ease-in-out infinite;
}
@keyframes ow-wing {
  0%,100%{transform:rotate(-14deg)} 50%{transform:rotate(18deg)}
}

.ow-wing-fill {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse at 20% 60%, rgba(42,52,66,.2) 0%, transparent 40%),
    linear-gradient(168deg,
      #2e3a48 0%, #28333f 8%, #232c38 18%, #1e2630 28%,
      #1a2028 38%, #171c24 48%, #141820 58%,
      #121620 68%, #0f1318 78%, #0c1014 88%, #0a0e12 100%
    );
  clip-path: polygon(
    0% 92%, 2% 78%, 5% 64%, 9% 50%, 14% 38%, 20% 28%,
    27% 18%, 35% 11%, 44% 6%, 54% 2%, 64% 0%, 74% 0%,
    83% 2%, 90% 6%, 95% 12%, 98% 20%, 100% 30%,
    98% 42%, 94% 54%, 88% 64%, 80% 74%,
    70% 82%, 58% 88%, 44% 92%, 30% 96%, 16% 98%, 4% 96%
  );
}
/* Wing highlight — leading edge */
.ow-wing-fill::before {
  content:''; position:absolute; inset:0;
  background: linear-gradient(155deg, rgba(90,122,138,.18) 0%, transparent 38%);
  clip-path: polygon(20% 28%, 54% 2%, 74% 0%, 72% 22%, 36% 38%);
}
/* Wing shadow — trailing edge */
.ow-wing-fill::after {
  content:''; position:absolute; inset:0;
  background: rgba(10,10,15,.1);
  clip-path: polygon(0% 92%, 4% 96%, 30% 96%, 58% 88%, 80% 74%, 70% 82%, 44% 92%, 16% 98%);
}

/* ── Wing barring — TWO overlapping patterns at different angles ── */
.ow-wing-barr {
  position: absolute; inset: 0;
  background:
    repeating-linear-gradient(162deg,
      transparent 0px, transparent 7px,
      rgba(90,110,130,.06) 7px, rgba(90,110,130,.04) 8px
    ),
    repeating-linear-gradient(170deg,
      transparent 0px, transparent 11px,
      rgba(60,80,100,.05) 11px, rgba(60,80,100,.03) 12px
    );
  clip-path: polygon(
    0% 92%, 5% 64%, 20% 28%, 54% 2%, 74% 0%, 100% 30%,
    94% 54%, 80% 74%, 58% 88%, 30% 96%, 4% 96%
  );
  opacity: .7;
}

/* ── Primary flight feathers — 5 finger shapes ── */
.ow-primaries {
  position: absolute; left: 94px; top: -18px;
  width: 60px; height: 52px;
  transform-origin: 6% 80%;
  animation: ow-tip 4.2s ease-in-out infinite;
}
@keyframes ow-tip {
  0%,100%{transform:rotate(-6deg)} 50%{transform:rotate(10deg)}
}

/* Primary feather 1 (outermost) */
.ow-prim1 {
  position: absolute; left: 0; top: 0; width: 52px; height: 14px;
  background: linear-gradient(172deg, #1a2028 0%, #141820 40%, #0f1318 80%, #0a0e12 100%);
  clip-path: polygon(0% 50%, 8% 20%, 20% 5%, 40% 0%, 65% 2%, 85% 10%, 100% 28%, 95% 55%, 80% 75%, 55% 90%, 25% 95%, 8% 80%);
  transform: rotate(-8deg);
}
.ow-prim2 {
  position: absolute; left: 4px; top: 10px; width: 48px; height: 13px;
  background: linear-gradient(170deg, #1e2630 0%, #171c24 40%, #121620 80%, #0c1014 100%);
  clip-path: polygon(0% 50%, 8% 18%, 25% 2%, 50% 0%, 78% 8%, 95% 25%, 100% 50%, 92% 72%, 70% 90%, 40% 98%, 15% 88%, 2% 70%);
  transform: rotate(-4deg);
}
.ow-prim3 {
  position: absolute; left: 6px; top: 20px; width: 46px; height: 12px;
  background: linear-gradient(168deg, #1a2028 0%, #141820 50%, #0f1318 100%);
  clip-path: polygon(0% 48%, 10% 15%, 30% 0%, 58% 4%, 82% 18%, 100% 42%, 94% 68%, 72% 88%, 42% 96%, 14% 82%, 2% 62%);
  transform: rotate(0deg);
}
.ow-prim4 {
  position: absolute; left: 5px; top: 29px; width: 44px; height: 12px;
  background: linear-gradient(166deg, #1e2630 0%, #171c24 50%, #121620 100%);
  clip-path: polygon(0% 45%, 12% 12%, 35% 0%, 62% 6%, 85% 22%, 100% 48%, 90% 72%, 65% 90%, 35% 96%, 10% 78%);
  transform: rotate(4deg);
}
.ow-prim5 {
  position: absolute; left: 3px; top: 37px; width: 40px; height: 11px;
  background: linear-gradient(164deg, #1a2028 0%, #141820 50%, #0c1014 100%);
  clip-path: polygon(0% 42%, 14% 10%, 40% 0%, 68% 8%, 90% 28%, 100% 52%, 88% 76%, 60% 92%, 28% 96%, 6% 72%);
  transform: rotate(8deg);
}

/* Far wing (behind body) */
.ow-shoulder-f {
  position: absolute; left: 88px; top: 118px;
  width: 58px; height: 48px;
  transform-origin: 22% 12%;
  opacity: .28;
  animation: ow-shoulder-f 4.2s ease-in-out infinite;
}
@keyframes ow-shoulder-f {
  0%,100%{transform:rotate(3.5deg)} 50%{transform:rotate(-4.5deg)}
}

.ow-wing-f-fill {
  position: absolute; inset: 0;
  background: linear-gradient(192deg, #141820 0%, #0f1318 50%, #0a0e12 100%);
  clip-path: polygon(
    0% 12%, 16% 0%, 42% 4%, 68% 16%, 88% 34%,
    100% 56%, 92% 78%, 68% 94%, 40% 100%, 16% 90%, 0% 64%
  );
}

/* ════════════ TAIL — fan with 5+ feather shapes ════════════ */
.ow-tail {
  position: absolute; left: 198px; top: 78px;
  width: 78px; height: 80px;
  transform-origin: 0% 42%;
  animation: ow-tail 5s ease-in-out infinite;
}
@keyframes ow-tail {
  0%,100%{transform:rotate(0)} 25%{transform:rotate(2.5deg)} 75%{transform:rotate(-2.5deg)}
}

/* Main tail fan fill */
.ow-tail-fill {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse at 20% 50%, rgba(42,52,66,.15) 0%, transparent 40%),
    linear-gradient(178deg,
      #2a3442 0%, #252e3a 8%, #202832 18%, #1d242e 28%,
      #1a2028 40%, #171c24 52%, #141820 64%,
      #121620 76%, #0f1318 88%, #0c1014 100%
    );
  clip-path: polygon(
    0% 26%, 0% 58%,
    /* Fan feather 1 — top */
    8% 18%, 18% 10%, 30% 4%, 42% 0%, 52% 2%,
    58% 8%, 60% 16%, 56% 26%,
    /* Fan feather 2 */
    62% 20%, 68% 14%, 76% 12%, 84% 14%,
    88% 22%, 86% 32%,
    /* Fan feather 3 — middle */
    92% 28%, 96% 36%, 100% 46%, 98% 56%,
    /* Fan feather 4 */
    96% 64%, 92% 72%, 86% 68%,
    88% 78%, 84% 86%, 76% 88%, 68% 86%,
    /* Fan feather 5 — bottom */
    62% 80%, 60% 84%, 56% 92%,
    52% 98%, 42% 100%, 30% 96%, 18% 90%,
    8% 82%
  );
}

/* Tail barring pattern */
.ow-tail-fill::before {
  content:''; position:absolute; inset:0;
  background:
    repeating-linear-gradient(175deg,
      transparent 0px, transparent 6px,
      rgba(90,110,130,.06) 6px, rgba(90,110,130,.04) 7px
    ),
    repeating-linear-gradient(182deg,
      transparent 0px, transparent 10px,
      rgba(60,80,100,.04) 10px, rgba(60,80,100,.02) 11px
    );
  clip-path: polygon(0% 26%, 0% 58%, 42% 100%, 100% 46%, 42% 0%);
  opacity: .6;
}
/* Tail shadow */
.ow-tail-fill::after {
  content:''; position:absolute; inset:0;
  background: rgba(10,10,15,.08);
  clip-path: polygon(0% 58%, 8% 82%, 42% 100%, 76% 88%, 98% 56%, 86% 68%, 60% 84%, 30% 96%);
}

/* Individual tail feather edges — subtle separations */
.ow-tail-edge {
  position: absolute; inset: 0;
  background:
    /* Feather separation lines */
    linear-gradient(42deg, transparent 49%, rgba(10,10,15,.06) 49.5%, rgba(10,10,15,.06) 50.5%, transparent 51%),
    linear-gradient(28deg, transparent 49%, rgba(10,10,15,.05) 49.5%, rgba(10,10,15,.05) 50.5%, transparent 51%),
    linear-gradient(56deg, transparent 49%, rgba(10,10,15,.05) 49.5%, rgba(10,10,15,.05) 50.5%, transparent 51%),
    linear-gradient(15deg, transparent 49%, rgba(10,10,15,.04) 49.5%, rgba(10,10,15,.04) 50.5%, transparent 51%),
    linear-gradient(68deg, transparent 49%, rgba(10,10,15,.04) 49.5%, rgba(10,10,15,.04) 50.5%, transparent 51%);
  clip-path: polygon(0% 26%, 0% 58%, 42% 100%, 100% 46%, 42% 0%);
  opacity: .5;
}

/* ════════════ TALONS (tucked in flight) ════════════ */
.ow-talons {
  position: absolute; left: 120px; top: 152px;
  width: 44px; height: 34px;
  transform-origin: 30% 0%;
  animation: ow-talons 5.5s ease-in-out infinite;
}
@keyframes ow-talons {
  0%,100%{transform:rotate(0)} 50%{transform:rotate(1.8deg)}
}

.ow-talon1 {
  position: absolute; left: 0; top: 0; width: 2.5px; height: 24px;
  background: linear-gradient(180deg, #3a342e 0%, #2a2420 50%, #1a1814 100%);
  transform: rotate(10deg); transform-origin: top center;
  border-radius: 0 0 1px 1px;
}
.ow-talon2 {
  position: absolute; left: 10px; top: 0; width: 2.5px; height: 22px;
  background: linear-gradient(180deg, #3a342e 0%, #2a2420 50%, #1a1814 100%);
  transform: rotate(-5deg); transform-origin: top center;
  border-radius: 0 0 1px 1px;
}
.ow-talon3 {
  position: absolute; left: 20px; top: 0; width: 2.5px; height: 23px;
  background: linear-gradient(180deg, #3a342e 0%, #2a2420 50%, #1a1814 100%);
  transform: rotate(4deg); transform-origin: top center;
  border-radius: 0 0 1px 1px;
}
.ow-talon4 {
  position: absolute; left: 30px; top: 0; width: 2.5px; height: 20px;
  background: linear-gradient(180deg, #3a342e 0%, #2a2420 50%, #1a1814 100%);
  transform: rotate(-8deg); transform-origin: top center;
  border-radius: 0 0 1px 1px;
}

/* ════════════ LIGHTING ════════════ */

/* Moonlight caustic sweep — 10-stop gradient across full body */
.ow::before {
  content:''; position:absolute; left:52px; top:48px; width:178px; height:118px;
  background: linear-gradient(118deg,
    transparent 6%,
    rgba(160,185,220,.02) 14%,
    rgba(180,200,230,.04) 20%,
    rgba(200,215,240,.06) 26%,
    rgba(180,200,230,.04) 30%,
    transparent 36%,
    rgba(160,185,220,.02) 46%,
    rgba(180,200,230,.04) 52%,
    rgba(200,215,240,.05) 58%,
    rgba(180,200,230,.03) 62%,
    transparent 70%
  );
  clip-path: polygon(
    0% 46%, 0.4% 40%, 1% 34%, 1.8% 28%, 3% 23%, 4.5% 18%,
    6.5% 14%, 9% 10%, 12% 7%, 15.5% 4.5%, 19.5% 2.5%,
    24% 1.2%, 29% 0.4%, 34.5% 0%, 40% 0%, 46% 0.2%, 52% 1%, 57% 2%,
    62% 3.5%, 67% 5.5%, 71% 8%, 75% 11%, 79% 15%, 82.5% 20%,
    85.5% 26%, 88% 32%, 90% 38%, 92% 44%, 94% 50%, 95.5% 56%,
    97% 62%, 98% 66%, 99% 70%, 99.5% 74%, 100% 78%,
    99.5% 82%, 98.5% 86%, 97% 89%, 95% 91.5%, 92.5% 93.5%,
    89.5% 95%, 86% 96.5%, 82% 97.5%, 77% 98.5%, 72% 99%,
    66% 99.5%, 60% 100%, 54% 100%, 48% 99.5%, 42% 99%,
    36% 98%, 30% 96.5%, 25% 94.5%, 20% 92%, 15.5% 88.5%,
    12% 84%, 9% 78.5%, 6.5% 72.5%, 4.5% 66%, 3% 60%,
    1.8% 54%, 0.8% 50%
  );
  animation: ow-caust 9s ease-in-out infinite;
  pointer-events:none; z-index:5;
}
@keyframes ow-caust {
  0%,100%{opacity:.12;transform:translateX(-8px) scaleX(.96)}
  50%{opacity:.7;transform:translateX(8px) scaleX(1.04)}
}

/* Rim highlight — dual inset box-shadow */
.ow::after {
  content:''; position:absolute; left:52px; top:48px; width:178px; height:118px;
  clip-path: polygon(
    0% 46%, 0.4% 40%, 1% 34%, 1.8% 28%, 3% 23%, 4.5% 18%,
    6.5% 14%, 9% 10%, 12% 7%, 15.5% 4.5%, 19.5% 2.5%,
    24% 1.2%, 29% 0.4%, 34.5% 0%, 40% 0%, 46% 0.2%, 52% 1%, 57% 2%,
    62% 3.5%, 67% 5.5%, 71% 8%, 75% 11%, 79% 15%, 82.5% 20%,
    85.5% 26%, 88% 32%, 90% 38%, 92% 44%, 94% 50%, 95.5% 56%,
    97% 62%, 98% 66%, 99% 70%, 99.5% 74%, 100% 78%,
    99.5% 82%, 98.5% 86%, 97% 89%, 95% 91.5%, 92.5% 93.5%,
    89.5% 95%, 86% 96.5%, 82% 97.5%, 77% 98.5%, 72% 99%,
    66% 99.5%, 60% 100%, 54% 100%, 48% 99.5%, 42% 99%,
    36% 98%, 30% 96.5%, 25% 94.5%, 20% 92%, 15.5% 88.5%,
    12% 84%, 9% 78.5%, 6.5% 72.5%, 4.5% 66%, 3% 60%,
    1.8% 54%, 0.8% 50%
  );
  box-shadow:
    inset 1.5px -2px 16px rgba(120,145,175,.06),
    inset -1.5px 2px 12px rgba(180,200,225,.03);
  pointer-events:none; z-index:4;
}
`;

export default function CSSOwl({ className = '', style = {} }) {
  return (
    <div className={`ow-s ${className}`} style={style}>
      <style>{styles}</style>

      {/* Moonlight particles — 5 total, silver/blue */}
      <div className="ow-dp ow-dp1" />
      <div className="ow-dp ow-dp2" />
      <div className="ow-dp ow-dp3" />
      <div className="ow-dp ow-dp4" />
      <div className="ow-dp ow-dp5" />

      <div className="ow-path">
        <div className="ow">
          {/* Far wing (behind body) */}
          <div className="ow-shoulder-f">
            <div className="ow-wing-f-fill" />
          </div>

          {/* Body hull — 56-point polygon */}
          <div className="ow-hull" />
          <div className="ow-belly" />
          <div className="ow-sss" />
          <div className="ow-sss2" />
          <div className="ow-breast" />

          {/* Tonal depth facets */}
          <div className="ow-f ow-f1" /><div className="ow-f ow-f2" />
          <div className="ow-f ow-f3" /><div className="ow-f ow-f4" />
          <div className="ow-f ow-f5" /><div className="ow-f ow-f6" />
          <div className="ow-f ow-f7" />

          {/* Head — with independent rotation */}
          <div className="ow-head-pivot">
            <div className="ow-head-fill" />
            <div className="ow-head-dome" />
            <div className="ow-head-chin" />
            <div className="ow-disc" />
            <div className="ow-disc-ring" />
            <div className="ow-ear-l" /><div className="ow-ear-r" />
            <div className="ow-iris-glow-l" />
            <div className="ow-eye-l" />
            <div className="ow-iris-glow-r" />
            <div className="ow-eye-r" />
            <div className="ow-beak" />
          </div>

          {/* Near wing — nested chain: shoulder → wing → primaries */}
          <div className="ow-shoulder">
            <div className="ow-wing">
              <div className="ow-wing-fill" />
              <div className="ow-wing-barr" />
              <div className="ow-primaries">
                <div className="ow-prim1" />
                <div className="ow-prim2" />
                <div className="ow-prim3" />
                <div className="ow-prim4" />
                <div className="ow-prim5" />
              </div>
            </div>
          </div>

          {/* Tail — fan with feather edges */}
          <div className="ow-tail">
            <div className="ow-tail-fill" />
            <div className="ow-tail-edge" />
          </div>

          {/* Talons — tucked in flight */}
          <div className="ow-talons">
            <div className="ow-talon1" /><div className="ow-talon2" />
            <div className="ow-talon3" /><div className="ow-talon4" />
          </div>
        </div>
      </div>
    </div>
  );
}
