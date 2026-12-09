/**
 * Pure CSS green sea turtle v2 — zero images, zero SVG.
 *
 * Award-winning anatomically detailed Chelonia mydas.
 * 50+ point shell polygon, 9 scutes (5 vertebral + 4 costal),
 * marginal scute ring, 20+ point front flippers with finger ridges,
 * dual eyes, head markings, plastron scute lines, 5 bordered bubbles.
 * Nested transform chains for seamless flipper animation.
 * Slower, more majestic timing — the ancient mariner of the sea.
 */

const styles = `
/* ════════════ SCENE ════════════ */
.tu-s {
  position: absolute; inset: 0;
  overflow: hidden; pointer-events: none;
}

/* particles (ambient deep-water motes) */
.tu-s .tu-dp { position: absolute; border-radius: 50%; opacity: 0;
  background: radial-gradient(circle, rgba(80,200,140,0.3) 0%, transparent 70%); }
.tu-s .tu-dp1 { width:3px;height:3px;top:18%;left:22%; animation: tu-dp 14s ease-in-out infinite; }
.tu-s .tu-dp2 { width:2px;height:2px;top:72%;left:48%; animation: tu-dp 18s ease-in-out 7s infinite; }
.tu-s .tu-dp3 { width:2px;height:2px;top:35%;left:75%; animation: tu-dp 16s ease-in-out 11s infinite; }
@keyframes tu-dp { 0%{opacity:0;transform:translate(0,0)} 20%{opacity:.28} 80%{opacity:.08} 100%{opacity:0;transform:translate(-18px,-26px)} }

/* ════════════ SWIM PATH ════════════ */
.tu-path {
  position: absolute; top: 50%;
  animation: tu-lr 42s ease-in-out infinite, tu-ud 14s ease-in-out infinite;
}
@keyframes tu-lr {
  0%   { left:75%;  transform: translateY(-50%) scaleX(1); }
  48%  { left:-14%; transform: translateY(-50%) scaleX(1); }
  50%  { left:-14%; transform: translateY(-50%) scaleX(-1); }
  98%  { left:75%;  transform: translateY(-50%) scaleX(-1); }
  100% { left:75%;  transform: translateY(-50%) scaleX(1); }
}
@keyframes tu-ud {
  0%,100%{margin-top:0} 25%{margin-top:-6px} 55%{margin-top:5px} 80%{margin-top:-3px}
}

/* ════════════ TURTLE ROOT ════════════ */
.tu {
  position: relative; width: 320px; height: 190px;
  animation: tu-sway 7s ease-in-out infinite;
  transform-origin: 40% 50%;
  transform: scale(0.72);
  filter: drop-shadow(0 3px 16px rgba(0,40,20,.14));
}
@keyframes tu-sway {
  0%,100%{transform:scale(0.72) rotate(0)} 25%{transform:scale(0.72) rotate(.3deg)} 75%{transform:scale(0.72) rotate(-.3deg)}
}

/* ════════════════════════════════════════════════════
   SHELL (CARAPACE) — domed shape, 52-point polygon.
   Three-layer gradient: two radial overlays for SSS
   and depth, plus a 16-stop linear for rich color.
   ════════════════════════════════════════════════════ */
.tu-shell {
  position: absolute; left:62px; top:8px;
  width: 210px; height: 155px;
  background:
    /* Layer 1: warm green highlight on dome peak */
    radial-gradient(ellipse at 42% 28%, rgba(52,210,120,.22) 0%, transparent 38%),
    /* Layer 2: deep shadow on lower rear */
    radial-gradient(ellipse at 68% 72%, rgba(10,60,32,.22) 0%, transparent 36%),
    /* Layer 3: 16-stop rich green-to-teal */
    linear-gradient(178deg,
      #34d278 0%, #2bc96e 5%, #24b862 10%, #1da858 16%,
      #189a4e 22%, #148c44 30%, #0d7a3a 38%, #0d5e3a 46%,
      #0e6b3e 54%, #117a42 60%, #158c48 66%, #1a9e7a 72%,
      #1eb882 78%, #24c688 84%, #2cd490 90%, #38e09c 96%,
      #44ea9e 100%
    );
  clip-path: polygon(
    /* Front edge → dome rise (left side) */
    0% 50%, .5% 44%, 1.2% 38%, 2% 33%, 3% 28%, 4.5% 23%,
    6.5% 18%, 9% 14%, 12% 10%, 15.5% 7%, 20% 4.5%, 25% 2.5%,
    30% 1.2%, 36% .3%,
    /* Dome crown */
    42% 0%, 48% 0%, 54% 0%, 58% .3%,
    /* Dome descent → rear */
    64% 1.2%, 70% 2.5%, 75% 4.5%, 80% 7%, 84% 10%,
    87.5% 14%, 90.5% 18%, 93% 23%, 95% 28%, 96.5% 33%,
    97.8% 38%, 99% 44%, 99.5% 50%,
    /* Rear → underside (right side) */
    99.5% 54%, 99% 58%, 97.8% 63%, 96.5% 68%,
    95% 72%, 93% 76%, 90.5% 80%, 87.5% 84%,
    84% 87%, 80% 90%, 75% 92.5%, 70% 94.5%,
    64% 96%, 58% 97.5%, 54% 98.5%, 48% 99%,
    42% 99%, 36% 98.5%,
    /* Underside → front (left side) */
    30% 97%, 25% 95%, 20% 92.5%, 15.5% 90%,
    12% 87%, 9% 84%, 6.5% 80%, 4.5% 76%,
    3% 72%, 2% 68%, 1.2% 63%, .5% 58%, 0% 54%
  );
  animation: tu-breathe 8s ease-in-out infinite;
}
@keyframes tu-breathe {
  0%,100%{transform:scaleY(1) scaleX(1)} 45%{transform:scaleY(1.005) scaleX(.997)} 80%{transform:scaleY(.998) scaleX(1.001)}
}

/* ── Shell texture overlay (subtle repeating pattern) ── */
.tu-shell-tex {
  position: absolute; left:62px; top:8px;
  width: 210px; height: 155px;
  background: repeating-linear-gradient(
    38deg,
    transparent 0 4px,
    rgba(10,50,28,.04) 4px 5px
  );
  clip-path: polygon(
    0% 50%, .5% 44%, 1.2% 38%, 2% 33%, 3% 28%, 4.5% 23%,
    6.5% 18%, 9% 14%, 12% 10%, 15.5% 7%, 20% 4.5%, 25% 2.5%,
    30% 1.2%, 36% .3%, 42% 0%, 48% 0%, 54% 0%, 58% .3%,
    64% 1.2%, 70% 2.5%, 75% 4.5%, 80% 7%, 84% 10%,
    87.5% 14%, 90.5% 18%, 93% 23%, 95% 28%, 96.5% 33%,
    97.8% 38%, 99% 44%, 99.5% 50%,
    99.5% 54%, 99% 58%, 97.8% 63%, 96.5% 68%,
    95% 72%, 93% 76%, 90.5% 80%, 87.5% 84%,
    84% 87%, 80% 90%, 75% 92.5%, 70% 94.5%,
    64% 96%, 58% 97.5%, 54% 98.5%, 48% 99%,
    42% 99%, 36% 98.5%,
    30% 97%, 25% 95%, 20% 92.5%, 15.5% 90%,
    12% 87%, 9% 84%, 6.5% 80%, 4.5% 76%,
    3% 72%, 2% 68%, 1.2% 63%, .5% 58%, 0% 54%
  );
  opacity: .6; pointer-events: none;
}

/* ── SSS glow on shell dome ── */
.tu-sss {
  position: absolute; left:84px; top:18px; width:160px; height:105px;
  background: radial-gradient(ellipse at 38% 32%, rgba(80,230,140,.16) 0%, rgba(50,180,100,.05) 48%, transparent 72%);
  border-radius: 50%; mix-blend-mode: screen;
  animation: tu-sss 10s ease-in-out infinite;
}
@keyframes tu-sss { 0%,100%{opacity:.35;transform:scale(1)} 50%{opacity:.72;transform:scale(1.04)} }

/* ── Secondary SSS glow on shell peak ── */
.tu-sss2 {
  position: absolute; left:120px; top:14px; width:80px; height:50px;
  background: radial-gradient(ellipse at 50% 40%, rgba(52,210,120,.12) 0%, transparent 65%);
  border-radius: 50%; mix-blend-mode: screen;
  animation: tu-sss2 12s ease-in-out 3s infinite;
}
@keyframes tu-sss2 { 0%,100%{opacity:.2;transform:scale(1)} 50%{opacity:.55;transform:scale(1.06)} }

/* ── Shell rim with golden-brown tint ── */
.tu-rim {
  position: absolute; left:60px; top:6px;
  width: 214px; height: 159px;
  border: 2.5px solid rgba(120,90,30,.1);
  clip-path: polygon(
    0% 50%, .5% 44%, 1.2% 38%, 2% 33%, 3% 28%, 4.5% 23%,
    6.5% 18%, 9% 14%, 12% 10%, 15.5% 7%, 20% 4.5%, 25% 2.5%,
    30% 1.2%, 36% .3%, 42% 0%, 48% 0%, 54% 0%, 58% .3%,
    64% 1.2%, 70% 2.5%, 75% 4.5%, 80% 7%, 84% 10%,
    87.5% 14%, 90.5% 18%, 93% 23%, 95% 28%, 96.5% 33%,
    97.8% 38%, 99% 44%, 99.5% 50%,
    99.5% 54%, 99% 58%, 97.8% 63%, 96.5% 68%,
    95% 72%, 93% 76%, 90.5% 80%, 87.5% 84%,
    84% 87%, 80% 90%, 75% 92.5%, 70% 94.5%,
    64% 96%, 58% 97.5%, 54% 98.5%, 48% 99%,
    42% 99%, 36% 98.5%,
    30% 97%, 25% 95%, 20% 92.5%, 15.5% 90%,
    12% 87%, 9% 84%, 6.5% 80%, 4.5% 76%,
    3% 72%, 2% 68%, 1.2% 63%, .5% 58%, 0% 54%
  );
  box-shadow: inset 0 0 6px rgba(140,100,30,.06);
}

/* ── Vertebral ridge (thin highlight line center of shell) ── */
.tu-ridge {
  position: absolute; left:162px; top:12px;
  width: 3px; height: 148px;
  background: linear-gradient(180deg,
    transparent 0%, rgba(80,230,140,.12) 8%, rgba(60,200,110,.18) 20%,
    rgba(80,230,140,.2) 40%, rgba(60,200,110,.18) 60%,
    rgba(80,230,140,.12) 80%, transparent 92%
  );
  clip-path: polygon(
    0% 4%, 100% 2%, 100% 98%, 0% 96%
  );
  opacity: .7;
}

/* ════════════════════════════════════════════
   SCUTE PATTERN — anatomically correct layout.
   5 vertebral scutes (center column),
   4 costal scutes (flanking near-side).
   Each has its own subtle gradient with
   lighter center and darker edges.
   ════════════════════════════════════════════ */
.tu-sc { position: absolute; left:62px; top:8px; width:210px; height:155px; }

/* ── Vertebral Scutes (center column, 5 scutes) ── */

/* V1: frontmost vertebral */
.tu-v1 {
  background: linear-gradient(155deg, rgba(52,210,120,.14) 10%, rgba(13,94,58,.08) 60%, rgba(10,70,40,.12) 100%);
  clip-path: polygon(42% 6%, 50% 4%, 58% 6%, 56% 18%, 50% 20%, 44% 18%);
  box-shadow: inset 0 0 3px rgba(10,50,30,.15);
}

/* V2 */
.tu-v2 {
  background: linear-gradient(148deg, rgba(40,190,105,.12) 8%, rgba(13,94,58,.06) 55%, rgba(10,70,40,.1) 100%);
  clip-path: polygon(44% 18%, 50% 16%, 56% 18%, 58% 34%, 50% 36%, 42% 34%);
}

/* V3: center/largest vertebral */
.tu-v3 {
  background: linear-gradient(142deg, rgba(52,210,120,.16) 5%, rgba(13,94,58,.04) 50%, rgba(10,70,40,.1) 100%);
  clip-path: polygon(42% 34%, 50% 32%, 58% 34%, 60% 52%, 50% 55%, 40% 52%);
}

/* V4 */
.tu-v4 {
  background: linear-gradient(138deg, rgba(40,190,105,.1) 10%, rgba(13,94,58,.06) 55%, rgba(10,70,40,.12) 100%);
  clip-path: polygon(40% 52%, 50% 50%, 60% 52%, 58% 68%, 50% 70%, 42% 68%);
}

/* V5: rearmost vertebral */
.tu-v5 {
  background: linear-gradient(135deg, rgba(52,210,120,.12) 8%, rgba(13,94,58,.08) 60%, rgba(10,70,40,.1) 100%);
  clip-path: polygon(42% 68%, 50% 66%, 58% 68%, 56% 82%, 50% 84%, 44% 82%);
}

/* ── Costal Scutes (near-side, 4 scutes flanking vertebrals) ── */

/* C1: front-upper costal */
.tu-c1 {
  background: linear-gradient(165deg, rgba(26,158,122,.12) 5%, rgba(13,94,58,.05) 50%, rgba(10,60,35,.1) 100%);
  clip-path: polygon(44% 18%, 42% 34%, 30% 38%, 22% 26%, 26% 14%, 36% 8%);
}

/* C2: front-lower costal */
.tu-c2 {
  background: linear-gradient(158deg, rgba(40,190,105,.1) 8%, rgba(13,94,58,.04) 48%, rgba(10,60,35,.08) 100%);
  clip-path: polygon(42% 34%, 40% 52%, 26% 56%, 16% 44%, 18% 32%, 30% 38%);
}

/* C3: rear-upper costal */
.tu-c3 {
  background: linear-gradient(145deg, rgba(26,158,122,.1) 5%, rgba(13,94,58,.06) 55%, rgba(10,60,35,.1) 100%);
  clip-path: polygon(40% 52%, 42% 68%, 32% 74%, 20% 64%, 18% 50%, 26% 56%);
}

/* C4: rear-lower costal */
.tu-c4 {
  background: linear-gradient(140deg, rgba(40,190,105,.08) 10%, rgba(13,94,58,.04) 50%, rgba(10,60,35,.1) 100%);
  clip-path: polygon(42% 68%, 44% 82%, 36% 88%, 24% 80%, 20% 68%, 32% 74%);
}

/* ── Scute border lines (subtle edges via box-shadow) ── */
.tu-sc-borders {
  position: absolute; left:62px; top:8px; width:210px; height:155px;
  pointer-events: none;
}
.tu-sc-borders::before {
  content: ''; position: absolute; inset: 0;
  background:
    /* Vertebral dividers — horizontal lines */
    linear-gradient(180deg,
      transparent 0%, transparent 17%, rgba(10,50,28,.08) 17.5%, transparent 18%,
      transparent 33%, rgba(10,50,28,.07) 33.5%, transparent 34%,
      transparent 50%, rgba(10,50,28,.06) 50.5%, transparent 51%,
      transparent 67%, rgba(10,50,28,.07) 67.5%, transparent 68%,
      transparent 82%, rgba(10,50,28,.06) 82.5%, transparent 83%,
      transparent 100%
    );
  clip-path: polygon(
    38% 4%, 62% 4%, 62% 88%, 38% 88%
  );
}
.tu-sc-borders::after {
  content: ''; position: absolute; inset: 0;
  background:
    /* Costal dividers — angled lines */
    linear-gradient(125deg,
      transparent 0%, transparent 30%, rgba(10,50,28,.05) 30.3%, transparent 30.6%,
      transparent 48%, rgba(10,50,28,.05) 48.3%, transparent 48.6%,
      transparent 65%, rgba(10,50,28,.05) 65.3%, transparent 65.6%,
      transparent 100%
    );
  clip-path: polygon(
    14% 10%, 44% 10%, 44% 90%, 14% 90%
  );
}

/* ── Marginal scute ring (tiny shapes around shell edge) ── */
.tu-marg {
  position: absolute; left:62px; top:8px; width:210px; height:155px;
  pointer-events: none;
}
.tu-marg::before {
  content: ''; position: absolute; inset: 0;
  background: repeating-conic-gradient(
    from 0deg,
    rgba(120,90,30,.04) 0deg 8deg,
    transparent 8deg 16deg
  );
  clip-path: polygon(
    /* Outer ring */
    0% 50%, .5% 44%, 1.2% 38%, 2% 33%, 3% 28%, 4.5% 23%,
    6.5% 18%, 9% 14%, 12% 10%, 15.5% 7%, 20% 4.5%, 25% 2.5%,
    30% 1.2%, 36% .3%, 42% 0%, 48% 0%, 54% 0%, 58% .3%,
    64% 1.2%, 70% 2.5%, 75% 4.5%, 80% 7%, 84% 10%,
    87.5% 14%, 90.5% 18%, 93% 23%, 95% 28%, 96.5% 33%,
    97.8% 38%, 99% 44%, 99.5% 50%,
    99.5% 54%, 99% 58%, 97.8% 63%, 96.5% 68%,
    95% 72%, 93% 76%, 90.5% 80%, 87.5% 84%,
    84% 87%, 80% 90%, 75% 92.5%, 70% 94.5%,
    64% 96%, 58% 97.5%, 54% 98.5%, 48% 99%,
    42% 99%, 36% 98.5%,
    30% 97%, 25% 95%, 20% 92.5%, 15.5% 90%,
    12% 87%, 9% 84%, 6.5% 80%, 4.5% 76%,
    3% 72%, 2% 68%, 1.2% 63%, .5% 58%, 0% 54%
  );
  opacity: .6;
}
/* Marginal notch lines */
.tu-marg::after {
  content: ''; position: absolute; inset: 0;
  background:
    repeating-linear-gradient(92deg,
      transparent 0 8px, rgba(100,80,20,.04) 8px 9px
    );
  clip-path: polygon(
    0% 50%, 2% 30%, 6.5% 18%, 15.5% 7%, 30% 1.2%, 48% 0%, 64% 1.2%,
    80% 7%, 90.5% 18%, 97.8% 38%, 99.5% 50%,
    99.5% 54%, 97.8% 63%, 90.5% 80%, 80% 90%, 64% 96%, 48% 99%,
    36% 98.5%, 20% 92.5%, 9% 84%, 3% 72%, .5% 58%, 0% 54%,
    /* Inner cut */
    4% 56%, 6% 66%, 12% 78%, 20% 86%, 30% 91%, 42% 94%,
    54% 94%, 64% 91%, 74% 86%, 82% 78%, 88% 66%, 93% 56%,
    95% 50%, 93% 42%, 88% 32%, 82% 22%, 74% 14%, 64% 9%,
    54% 6%, 42% 6%, 30% 9%, 20% 14%, 12% 22%, 6% 32%, 4% 44%
  );
  opacity: .5;
}

/* ════════════ HEAD ════════════ */
.tu-head-wrap {
  position: absolute; left:12px; top:48px;
  width: 68px; height: 72px;
  transform-origin: 100% 50%;
  animation: tu-head-sway 8s ease-in-out infinite;
}
@keyframes tu-head-sway {
  0%,100%{transform:rotate(0) translateX(0)} 30%{transform:rotate(1.2deg) translateX(.8px)} 70%{transform:rotate(-1.2deg) translateX(-.8px)}
}

/* Main head shape — broader with cheek/jaw anatomy */
.tu-head {
  position: absolute; left:0; top:0;
  width: 68px; height: 72px;
  background:
    /* SSS glow on forehead */
    radial-gradient(ellipse at 28% 36%, rgba(80,200,120,.18) 0%, transparent 50%),
    /* Head pattern markings */
    radial-gradient(ellipse at 50% 50%, rgba(26,158,122,.08) 0%, transparent 40%),
    /* Base gradient */
    linear-gradient(178deg,
      #27ae60 0%, #229954 15%, #1e8449 30%, #196f3d 50%,
      #1a7a40 65%, #229954 80%, #27ae60 95%, #2ecc71 100%
    );
  clip-path: polygon(
    /* Snout tip → forehead → crown */
    0% 46%, 1% 38%, 2.5% 30%, 5% 22%, 8% 16%, 12% 10%,
    18% 5%, 25% 2%, 34% 0%, 44% 0%, 54% 1%,
    /* Crown → back of head (connects to neck) */
    64% 3%, 72% 7%, 80% 12%, 86% 18%, 91% 26%,
    95% 34%, 98% 42%, 100% 48%,
    /* Jaw connection → chin → cheek */
    100% 52%, 98% 58%, 95% 66%, 91% 74%,
    86% 80%, 80% 86%, 72% 90%, 64% 94%,
    54% 97%, 44% 99%, 34% 100%,
    /* Chin → lower jaw → snout bottom */
    25% 98%, 18% 94%, 12% 88%, 8% 82%,
    5% 76%, 2.5% 68%, 1% 60%, 0% 54%
  );
}

/* Head pattern markings (green lines on head) */
.tu-head-marks {
  position: absolute; left:6px; top:8px;
  width: 48px; height: 50px;
  background:
    repeating-linear-gradient(145deg,
      transparent 0 3px, rgba(26,158,122,.08) 3px 4px
    ),
    repeating-linear-gradient(35deg,
      transparent 0 5px, rgba(13,94,58,.06) 5px 6px
    );
  clip-path: polygon(
    20% 10%, 60% 5%, 80% 20%, 85% 50%, 75% 80%, 50% 90%, 20% 85%, 10% 50%
  );
  opacity: .7;
}

/* Beak/snout — more defined with smile line */
.tu-beak {
  position: absolute; left:-6px; top:22px; width:22px; height:24px;
  background:
    radial-gradient(ellipse at 20% 45%, rgba(30,132,73,.3) 0%, transparent 60%),
    linear-gradient(180deg, #1e8449 0%, #196f3d 40%, #145a32 70%, #117a42 100%);
  clip-path: polygon(
    100% 8%, 100% 92%, 68% 88%, 40% 78%, 18% 65%, 0% 50%,
    18% 35%, 40% 22%, 68% 12%
  );
}
/* Smile line / mouth curve */
.tu-smile {
  position: absolute; left:-2px; top:36px; width:16px; height:8px;
  border-bottom: 1.2px solid rgba(10,50,28,.18);
  border-radius: 0 0 48% 20%;
}

/* ── Near eye (primary, larger) ── */
.tu-eye {
  position: absolute; left:30px; top:22px; width:10px; height:11px;
  background: radial-gradient(ellipse at 42% 36%, #060a04 42%, #0e1a0c 72%, #182e18 100%);
  border-radius: 44% 50% 50% 44% / 46% 50% 50% 46%;
  box-shadow: 0 0 5px rgba(0,0,0,.35), 0 0 2px rgba(0,0,0,.5);
  animation: tu-blink 12s ease-in-out infinite;
}
.tu-eye::before { /* specular highlight */
  content:''; position:absolute; top:2px; left:3px; width:4px; height:3px;
  background: radial-gradient(circle, rgba(255,255,255,.88) 0%, rgba(200,255,220,.2) 60%, transparent 100%);
  border-radius:50%;
}
.tu-eye::after { /* brow ridge */
  content:''; position:absolute; top:-3px; left:-2.5px; width:14px; height:6px;
  background: linear-gradient(180deg, rgba(20,70,35,.35) 0%, transparent 100%);
  border-radius: 50% 50% 12% 12%;
}
@keyframes tu-blink { 0%,44%,48%,100%{transform:scaleY(1)} 46%{transform:scaleY(.05)} }

/* ── Far eye (partially occluded, smaller) ── */
.tu-eye-far {
  position: absolute; left:36px; top:10px; width:6px; height:7px;
  background: radial-gradient(ellipse at 50% 40%, #0a120a 50%, #182e18 100%);
  border-radius: 44% 50% 50% 44% / 46% 50% 50% 46%;
  box-shadow: 0 0 3px rgba(0,0,0,.25);
  opacity: .35;
  animation: tu-blink 12s ease-in-out infinite;
}
.tu-eye-far::before { /* small specular */
  content:''; position:absolute; top:1px; left:2px; width:2.5px; height:2px;
  background: radial-gradient(circle, rgba(255,255,255,.6) 0%, transparent 80%);
  border-radius:50%;
}

/* ════════════════════════════════════════════════
   FRONT FLIPPERS — graceful underwater flight.
   20+ polygon points for smooth organic curves.
   Asymmetric power stroke: fluid ease curves
   with scaleY changes for "cupping" the water.
   ════════════════════════════════════════════════ */

/* Near (bottom) front flipper */
.tu-flip-fn {
  position: absolute; left:48px; top:130px;
  width: 110px; height: 38px;
  transform-origin: 6% 18%;
  animation: tu-flip-n 5s cubic-bezier(.42,0,.58,1) infinite;
}
.tu-flip-fn-fill {
  position: absolute; inset:0;
  background:
    linear-gradient(178deg,
      #229954 0%, #1e8449 20%, #1a9e7a 40%,
      #1e8449 55%, #229954 70%, #27ae60 85%, #2ecc71 100%
    );
  clip-path: polygon(
    /* Shoulder → leading edge sweep */
    0% 22%, 2% 14%, 5% 8%, 9% 4%, 14% 1%, 20% 0%,
    /* Wrist curve */
    28% 1%, 36% 4%, 44% 8%, 52% 14%, 60% 20%,
    /* Finger tips — long elegant sweep */
    68% 28%, 76% 36%, 82% 42%, 88% 48%, 93% 55%,
    96% 62%, 98% 68%, 100% 74%,
    /* Trailing edge return */
    98% 78%, 94% 82%, 88% 86%, 80% 90%,
    70% 94%, 60% 97%, 50% 99%, 40% 100%,
    30% 98%, 22% 94%, 14% 86%, 8% 74%, 4% 58%, 2% 42%
  );
}
/* Leading edge highlight */
.tu-flip-fn-fill::before {
  content:''; position:absolute; inset:0;
  background: linear-gradient(155deg, rgba(80,200,120,.22) 0%, transparent 35%);
  clip-path: polygon(5% 8%, 20% 0%, 44% 8%, 36% 24%, 14% 20%, 2% 14%);
}
/* Flipper finger ridges via repeating gradient */
.tu-flip-fn-fill::after {
  content:''; position:absolute; inset:0;
  background: repeating-linear-gradient(
    128deg,
    transparent 0 5px,
    rgba(10,50,28,.06) 5px 6px
  );
  clip-path: polygon(52% 14%, 100% 74%, 88% 86%, 40% 100%, 30% 98%, 14% 86%, 8% 60%, 28% 20%);
  opacity: .7;
}

@keyframes tu-flip-n {
  /* Power stroke: fluid down-back (0→35%) */
  0%   { transform: rotate(0deg) scaleY(1); }
  12%  { transform: rotate(22deg) scaleY(.96); }
  25%  { transform: rotate(38deg) scaleY(.93); }
  35%  { transform: rotate(44deg) scaleY(.92); }
  /* Recovery: slow graceful up-forward (35→100%) */
  50%  { transform: rotate(28deg) scaleY(.97); }
  65%  { transform: rotate(8deg) scaleY(1); }
  80%  { transform: rotate(-8deg) scaleY(1.02); }
  92%  { transform: rotate(-12deg) scaleY(1.01); }
  100% { transform: rotate(0deg) scaleY(1); }
}

/* Far (top) front flipper */
.tu-flip-ff {
  position: absolute; left:54px; top:14px;
  width: 80px; height: 26px;
  transform-origin: 6% 78%;
  opacity:.32;
  animation: tu-flip-f 5s cubic-bezier(.42,0,.58,1) infinite;
}
.tu-flip-ff-fill {
  position: absolute; inset:0;
  background: linear-gradient(2deg, #145a32 0%, #196f3d 35%, #1e8449 65%, #229954 100%);
  clip-path: polygon(
    0% 58%, 2% 38%, 6% 22%, 12% 10%, 20% 3%, 30% 0%,
    40% 2%, 50% 6%, 60% 14%, 70% 24%, 78% 36%,
    86% 48%, 92% 60%, 96% 70%, 100% 78%,
    96% 84%, 90% 90%, 82% 94%, 72% 97%, 60% 100%,
    48% 98%, 36% 92%, 24% 82%, 14% 70%, 6% 58%
  );
}
@keyframes tu-flip-f {
  0%   { transform: rotate(0deg) scaleY(1); }
  12%  { transform: rotate(-18deg) scaleY(.96); }
  25%  { transform: rotate(-28deg) scaleY(.94); }
  35%  { transform: rotate(-32deg) scaleY(.93); }
  50%  { transform: rotate(-18deg) scaleY(.97); }
  65%  { transform: rotate(-4deg) scaleY(1); }
  80%  { transform: rotate(6deg) scaleY(1.01); }
  92%  { transform: rotate(8deg) scaleY(1); }
  100% { transform: rotate(0deg) scaleY(1); }
}

/* ════════════ REAR FLIPPERS ════════════ */

/* Near rear flipper — detailed with webbing */
.tu-flip-rn {
  position: absolute; left:232px; top:132px;
  width: 42px; height: 24px;
  transform-origin: 6% 28%;
  animation: tu-flip-rn-a 6s ease-in-out infinite;
  opacity:.82;
}
.tu-flip-rn-fill {
  position: absolute; inset:0;
  background: linear-gradient(178deg, #229954 0%, #1e8449 35%, #1a9e7a 65%, #27ae60 100%);
  clip-path: polygon(
    0% 28%, 4% 14%, 10% 5%, 20% 0%, 32% 2%, 46% 8%,
    60% 18%, 74% 30%, 86% 44%, 94% 58%, 100% 68%,
    96% 78%, 88% 88%, 76% 95%, 62% 100%, 46% 98%,
    32% 90%, 18% 78%, 8% 60%, 2% 42%
  );
}
/* Webbing texture */
.tu-flip-rn-fill::before {
  content:''; position:absolute; inset:0;
  background: repeating-linear-gradient(135deg, transparent 0 3px, rgba(10,50,28,.06) 3px 4px);
  clip-path: polygon(46% 8%, 100% 68%, 76% 95%, 32% 90%, 18% 78%, 32% 30%);
  opacity: .6;
}
@keyframes tu-flip-rn-a { 0%,100%{transform:rotate(0)} 40%{transform:rotate(10deg)} 70%{transform:rotate(-5deg)} }

/* Far rear flipper */
.tu-flip-rf {
  position: absolute; left:236px; top:24px;
  width: 32px; height: 16px;
  background: linear-gradient(2deg, #145a32 0%, #196f3d 50%, #1e8449 100%);
  clip-path: polygon(
    0% 52%, 6% 22%, 18% 4%, 36% 0%, 58% 8%, 78% 24%,
    92% 42%, 100% 62%, 92% 80%, 76% 94%, 56% 100%,
    36% 96%, 18% 82%, 6% 62%
  );
  transform-origin: 6% 68%;
  opacity:.26;
  animation: tu-flip-rf-a 6s ease-in-out infinite;
}
@keyframes tu-flip-rf-a { 0%,100%{transform:rotate(0)} 40%{transform:rotate(-7deg)} 70%{transform:rotate(3deg)} }

/* ════════════ TAIL ════════════ */
.tu-tail {
  position: absolute; left:258px; top:70px;
  width: 36px; height: 30px;
  background: linear-gradient(178deg,
    #229954 0%, #1e8449 30%, #1a9e7a 60%, #196f3d 100%
  );
  clip-path: polygon(
    /* Base connection */
    0% 28%, 0% 72%,
    /* Taper out with slight fin edge */
    10% 68%, 22% 62%, 36% 56%, 50% 52%, 64% 48%,
    78% 44%, 90% 42%, 100% 40%,
    /* Fin tip edge */
    100% 38%, 98% 36%,
    /* Return along top */
    90% 38%, 78% 40%, 64% 44%, 50% 48%,
    36% 50%, 22% 48%, 10% 40%
  );
  transform-origin: 0% 50%;
  animation: tu-tail-a 5s ease-in-out infinite;
}
/* Subtle fin edge highlight */
.tu-tail::before {
  content:''; position:absolute; inset:0;
  background: linear-gradient(90deg, transparent 50%, rgba(80,200,120,.12) 80%, rgba(52,210,120,.08) 100%);
  clip-path: polygon(64% 44%, 100% 40%, 100% 38%, 64% 48%);
}
@keyframes tu-tail-a { 0%,100%{transform:rotate(0)} 30%{transform:rotate(2.5deg)} 70%{transform:rotate(-2.5deg)} }

/* ════════════ PLASTRON (belly) ════════════
   Extended, pale yellow/cream tint like a real
   sea turtle's belly, with plastron scute lines.
   ════════════════════════════════════════════ */
.tu-plast {
  position: absolute; left:55px; top:78px;
  width: 205px; height: 90px;
  background: linear-gradient(183deg,
    rgba(220,210,160,0) 0%,
    rgba(230,220,170,.12) 12%,
    rgba(240,232,180,.22) 24%,
    rgba(248,240,190,.32) 36%,
    rgba(252,245,200,.4) 48%,
    rgba(255,248,205,.48) 60%,
    rgba(252,245,200,.42) 72%,
    rgba(245,238,190,.35) 84%,
    rgba(235,228,175,.25) 100%
  );
  clip-path: ellipse(46% 40% at 50% 18%);
}

/* Plastron scute lines (grid-like pattern underneath) */
.tu-plast-lines {
  position: absolute; left:72px; top:84px;
  width: 175px; height: 70px;
  background:
    repeating-linear-gradient(93deg,
      transparent 0 12px, rgba(160,140,80,.06) 12px 13px
    ),
    repeating-linear-gradient(3deg,
      transparent 0 10px, rgba(160,140,80,.05) 10px 11px
    );
  clip-path: ellipse(42% 36% at 48% 18%);
  opacity: .6;
}

/* ════════════ LIGHTING ════════════ */

/* Caustic sweep across shell */
.tu::before {
  content:''; position:absolute; left:62px; top:8px; width:210px; height:155px;
  background: linear-gradient(118deg,
    transparent 8%,
    rgba(255,255,255,.025) 18%, rgba(255,255,255,.05) 22%,
    rgba(200,255,220,.04) 26%, rgba(255,255,255,.065) 30%,
    rgba(200,255,220,.035) 34%, transparent 40%,
    rgba(255,255,255,.02) 50%, rgba(200,255,220,.04) 54%,
    rgba(255,255,255,.05) 58%, transparent 66%
  );
  clip-path: polygon(
    0% 50%, .5% 44%, 1.2% 38%, 2% 33%, 3% 28%, 4.5% 23%,
    6.5% 18%, 9% 14%, 12% 10%, 15.5% 7%, 20% 4.5%, 25% 2.5%,
    30% 1.2%, 36% .3%, 42% 0%, 48% 0%, 54% 0%, 58% .3%,
    64% 1.2%, 70% 2.5%, 75% 4.5%, 80% 7%, 84% 10%,
    87.5% 14%, 90.5% 18%, 93% 23%, 95% 28%, 96.5% 33%,
    97.8% 38%, 99% 44%, 99.5% 50%,
    99.5% 54%, 99% 58%, 97.8% 63%, 96.5% 68%,
    95% 72%, 93% 76%, 90.5% 80%, 87.5% 84%,
    84% 87%, 80% 90%, 75% 92.5%, 70% 94.5%,
    64% 96%, 58% 97.5%, 54% 98.5%, 48% 99%,
    42% 99%, 36% 98.5%,
    30% 97%, 25% 95%, 20% 92.5%, 15.5% 90%,
    12% 87%, 9% 84%, 6.5% 80%, 4.5% 76%,
    3% 72%, 2% 68%, 1.2% 63%, .5% 58%, 0% 54%
  );
  animation: tu-caust 10s ease-in-out infinite;
  pointer-events:none; z-index:5;
}
@keyframes tu-caust {
  0%,100%{opacity:.15;transform:translateX(-5px) scaleX(.97)} 50%{opacity:.65;transform:translateX(5px) scaleX(1.03)}
}

/* Rim highlight on shell */
.tu::after {
  content:''; position:absolute; left:62px; top:8px; width:210px; height:155px;
  clip-path: polygon(
    0% 50%, .5% 44%, 1.2% 38%, 2% 33%, 3% 28%, 4.5% 23%,
    6.5% 18%, 9% 14%, 12% 10%, 15.5% 7%, 20% 4.5%, 25% 2.5%,
    30% 1.2%, 36% .3%, 42% 0%, 48% 0%, 54% 0%, 58% .3%,
    64% 1.2%, 70% 2.5%, 75% 4.5%, 80% 7%, 84% 10%,
    87.5% 14%, 90.5% 18%, 93% 23%, 95% 28%, 96.5% 33%,
    97.8% 38%, 99% 44%, 99.5% 50%,
    99.5% 54%, 99% 58%, 97.8% 63%, 96.5% 68%,
    95% 72%, 93% 76%, 90.5% 80%, 87.5% 84%,
    84% 87%, 80% 90%, 75% 92.5%, 70% 94.5%,
    64% 96%, 58% 97.5%, 54% 98.5%, 48% 99%,
    42% 99%, 36% 98.5%,
    30% 97%, 25% 95%, 20% 92.5%, 15.5% 90%,
    12% 87%, 9% 84%, 6.5% 80%, 4.5% 76%,
    3% 72%, 2% 68%, 1.2% 63%, .5% 58%, 0% 54%
  );
  box-shadow: inset 1.5px -2px 16px rgba(100,230,160,.08), inset -1px 1.5px 12px rgba(255,255,255,.04);
  pointer-events:none; z-index:4;
}

/* ════════════ BUBBLES (5 bordered, peaceful drift) ════════════ */
.tu-bub { position:absolute; left:-16px; top:24px; width:36px; height:58px; }
.tu-b { position:absolute; border-radius:50%; opacity:0;
  background: radial-gradient(circle at 28% 22%, rgba(180,240,210,.5) 0%, rgba(120,220,170,.1) 60%, transparent 100%);
  border: 1px solid rgba(160,230,195,.15);
  animation: tu-bb 8s ease-out infinite; }
.tu-b1{width:5px;height:5px;left:10px;bottom:10px}
.tu-b2{width:3px;height:3px;left:22px;bottom:4px;animation-delay:2.5s}
.tu-b3{width:4px;height:4px;left:14px;bottom:20px;animation-delay:4s}
.tu-b4{width:2px;height:2px;left:26px;bottom:16px;animation-delay:5.5s}
.tu-b5{width:4px;height:4px;left:6px;bottom:28px;animation-delay:3.2s}
@keyframes tu-bb {
  0%{transform:translateY(0) translateX(0) scale(.3);opacity:0} 6%{opacity:.45}
  50%{transform:translateY(-22px) translateX(-6px) scale(.7);opacity:.2}
  100%{transform:translateY(-48px) translateX(-12px) scale(1.1);opacity:0}
}
`;

export default function CSSTurtle({ className = '', style = {} }) {
  return (
    <div className={`tu-s ${className}`} style={style}>
      <style>{styles}</style>
      <div className="tu-dp tu-dp1" /><div className="tu-dp tu-dp2" /><div className="tu-dp tu-dp3" />

      <div className="tu-path">
        <div className="tu">
          {/* Far (top) front flipper — behind body */}
          <div className="tu-flip-ff">
            <div className="tu-flip-ff-fill" />
          </div>

          {/* Far rear flipper — behind body */}
          <div className="tu-flip-rf" />

          {/* Shell (carapace) */}
          <div className="tu-shell" />
          <div className="tu-shell-tex" />
          <div className="tu-sss" />
          <div className="tu-sss2" />
          <div className="tu-rim" />
          <div className="tu-ridge" />

          {/* Scute pattern — 5 vertebral + 4 costal */}
          <div className="tu-sc tu-v1" />
          <div className="tu-sc tu-v2" />
          <div className="tu-sc tu-v3" />
          <div className="tu-sc tu-v4" />
          <div className="tu-sc tu-v5" />
          <div className="tu-sc tu-c1" />
          <div className="tu-sc tu-c2" />
          <div className="tu-sc tu-c3" />
          <div className="tu-sc tu-c4" />

          {/* Scute border lines and marginal ring */}
          <div className="tu-sc-borders" />
          <div className="tu-marg" />

          {/* Plastron (belly) */}
          <div className="tu-plast" />
          <div className="tu-plast-lines" />

          {/* Head — nested for sway */}
          <div className="tu-head-wrap">
            <div className="tu-head" />
            <div className="tu-head-marks" />
            <div className="tu-beak" />
            <div className="tu-smile" />
            <div className="tu-eye-far" />
            <div className="tu-eye" />
          </div>

          {/* Near (bottom) front flipper */}
          <div className="tu-flip-fn">
            <div className="tu-flip-fn-fill" />
          </div>

          {/* Near rear flipper */}
          <div className="tu-flip-rn">
            <div className="tu-flip-rn-fill" />
          </div>

          {/* Tail */}
          <div className="tu-tail" />

          {/* Bubbles */}
          <div className="tu-bub">
            <div className="tu-b tu-b1" /><div className="tu-b tu-b2" /><div className="tu-b tu-b3" />
            <div className="tu-b tu-b4" /><div className="tu-b tu-b5" />
          </div>
        </div>
      </div>
    </div>
  );
}
