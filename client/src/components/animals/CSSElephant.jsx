/**
 * CSS animated yellow elephant — walking back and forth.
 *
 * Converted from SCSS elephant pen to plain CSS React component.
 * Purple color palette, walking legs, swaying trunk, flapping ear,
 * blinking eyes, wagging tail, tusks.
 * All class names use `el-` prefix to avoid collisions.
 */

const styles = `
/* ════════════ SCENE ════════════ */
.el-s {
  position: absolute; inset: 0;
  overflow: hidden; pointer-events: none;
}

/* ════════════ WALK PATH — horizontal back-and-forth ════════════
   Smooth linear movement. Goes fully offscreen to hide the turn.
   ═══════════════════════════════════════════════════════════════ */
.el-path {
  position: absolute;
  top: 80%;
  transform-origin: center center;
  animation: el-lr 180s linear infinite;
}
@keyframes el-lr {
  0%   { left: 105%; transform: translateY(-100%) scaleX(-1); }
  47%  { left: -18%; transform: translateY(-100%) scaleX(-1); }
  50%  { left: -18%; transform: translateY(-100%) scaleX(1); }
  97%  { left: 105%; transform: translateY(-100%) scaleX(1); }
  100% { left: 105%; transform: translateY(-100%) scaleX(-1); }
}

/* ════════════ ELEPHANT WRAPPER ════════════ */
.el-wrap {
  position: relative;
  width: 200px;
  transform: scale(0.52);
  transform-origin: center bottom;
}

.el-wrap * { position: absolute; }

/* ════════════ BODY ════════════ */
.el-body {
  animation: el-body-move 1s infinite cubic-bezier(0.63,0.15,0.49,0.93);
  background: linear-gradient(to bottom, #e8c84a 0%, #b89830 70%);
  border: 1px solid #9a7e22;
  border-radius: 100px 50px 70px 60px;
  height: 165px;
  position: relative;
  width: 100%;
  z-index: 1;
}
@keyframes el-body-move {
  0%   { height: 160px; margin-top: 5px; }
  50%  { height: 162.5px; margin-top: 2.5px; }
  100% { height: 160px; margin-top: 5px; }
}

/* ════════════ TAIL ════════════ */
.el-tail {
  animation: el-tail-move 1s infinite cubic-bezier(0.63,0.15,0.49,0.93);
  border-top: 7px solid #9a7e22;
  border-radius: 50%;
  height: 50px;
  position: absolute;
  transform: translate3d(-3%, 69%, 0) rotateZ(-20deg);
  width: 64px;
}
.el-tail::before {
  content: '';
  border-top: 5px solid #d4b43c;
  border-radius: 50%;
  height: 50px;
  position: absolute;
  width: 64px;
  top: -6px;
}
@keyframes el-tail-move {
  0%   { transform: translate3d(-3%, 69%, 0) rotateZ(-20deg); }
  50%  { transform: translate3d(-5%, 65%, 0) rotateZ(-18deg); }
  100% { transform: translate3d(-3%, 69%, 0) rotateZ(-20deg); }
}

/* ════════════ HEAD ════════════ */
.el-head {
  animation: el-head-move 2s infinite linear;
  background: #d4b43c;
  border-radius: 50%;
  border-top: 1px solid #9a7e22;
  box-shadow: -1px 1px 2px #9a7e22;
  height: 150px;
  position: absolute;
  transform: translate3d(80%, -25%, 0);
  width: 155px;
}
@keyframes el-head-move {
  0%   { transform: translate3d(80%, -22%, 0) rotateZ(3deg); }
  25%  { transform: translate3d(80%, -22.5%, 0) rotateZ(0deg); }
  50%  { transform: translate3d(80%, -23%, 0) rotateZ(-3deg); }
  75%  { transform: translate3d(80%, -22.5%, 0) rotateZ(0deg); }
  100% { transform: translate3d(80%, -22%, 0) rotateZ(3deg); }
}

/* ════════════ EAR ════════════ */
.el-ear {
  animation: el-ear-move 1s infinite linear;
  background: linear-gradient(to left, #d4b43c 10%, #b89830 100%);
  border-bottom: 1px solid #9a7e22;
  border-left: 1px solid #9a7e22;
  border-top: 1px solid #9a7e22;
  border-radius: 60px 0 0 50%;
  height: 110px;
  left: -22px;
  position: absolute;
  top: 25px;
  transform: rotateZ(-10deg);
  width: 60px;
}
@keyframes el-ear-move {
  0%   { height: 115px; }
  50%  { height: 110px; }
  100% { height: 115px; }
}

/* ════════════ EYEBROWS ════════════ */
.el-eyebrows {
  animation: el-brow-move 1s infinite cubic-bezier(0.63,0.15,0.49,0.93);
  background: linear-gradient(to top, #d4b43c 20%, #b89830 100%);
  border-radius: 10px;
  border-top: 1px solid #9a7e22;
  bottom: 88px;
  height: 20px;
  left: 92px;
  position: absolute;
  width: 60px;
}
@keyframes el-brow-move {
  0%   { height: 18px; }
  50%  { height: 20px; }
  100% { height: 18px; }
}

/* ════════════ EYES ════════════ */
.el-eyes {
  left: 60%;
  position: absolute;
  top: 6%;
}
.el-eyes::before,
.el-eyes::after {
  animation: el-blink 3.5s infinite linear;
  background-color: #FDFDFD;
  border-radius: 50%;
  bottom: -48px;
  content: '';
  height: 10px;
  position: absolute;
  width: 10px;
}
.el-eyes::before { left: 41px; }
.el-eyes::after  { left: 10px; }
@keyframes el-blink {
  0%   { height: 10px; }
  3%   { height: 1px; }
  5%   { height: 10px; }
  100% { height: 10px; }
}

/* ════════════ TRUNK (mouth) ════════════ */
.el-mouth {
  animation: el-mouth-move 1s infinite linear;
  background: linear-gradient(to bottom, #d4b43c 50%, #b89830 100%);
  border-radius: 0px 100% 0px 0px;
  border-top: 2px solid #9a7e22;
  height: 160px;
  left: 83%;
  position: absolute;
  top: 35%;
  width: 30px;
}
.el-mouth::before {
  animation: el-mouth-tip 1s infinite linear;
  background-color: #b89830;
  border-bottom: 1px solid #9a7e22;
  border-left: 1px solid #9a7e22;
  border-radius: 8px;
  bottom: 0;
  content: '';
  height: 15px;
  left: -5px;
  position: absolute;
  width: 40px;
}
@keyframes el-mouth-move {
  0%   { height: 160px; width: 28px; }
  50%  { height: 150px; width: 30px; }
  100% { height: 160px; width: 28px; }
}
@keyframes el-mouth-tip {
  0%   { width: 37px; }
  50%  { width: 40px; }
  100% { width: 37px; }
}

/* ════════════ TUSKS ════════════ */
.el-fang-front,
.el-fang-back {
  border-bottom: 12px solid #FFF;
  border-radius: 50%;
  height: 40px;
  position: absolute;
  transform: rotateZ(20deg);
  width: 50px;
}
.el-fang-front {
  box-shadow: 0px 1px 0px #9a7e22;
  left: 100px; top: 100px;
}
.el-fang-front::before {
  content: '';
  background-color: #d4b43c;
  bottom: -10px;
  height: 45px; left: -5px;
  position: absolute; width: 15px;
}
.el-fang-front::after {
  content: '';
  background-color: #d4b43c;
  border-radius: 0 50% 50% 0;
  bottom: -14px;
  box-shadow: 1px 1px 0px #9a7e22;
  height: 21px; left: 6px;
  position: absolute;
  transform: rotateZ(20deg);
  width: 15px;
}
.el-fang-back {
  border-bottom-color: #e8e8e8;
  left: 115px; top: 95px;
  z-index: -1;
}
.el-fang-back::before {
  content: '';
  background-color: #d4b43c;
  bottom: -10px;
  height: 25px;
  position: absolute; width: 30px;
}

/* ════════════ LEGS ════════════ */
.el-leg {
  border-left: 1px solid #9a7e22;
  height: 88px;
  position: absolute;
  width: 50px;
}
/* foot shadow */
.el-leg::before {
  content: '';
  background-color: rgba(74,74,74,0.53);
  border-radius: 50%;
  bottom: -30px;
  box-shadow: 0 0 2px rgba(74,74,74,0.53);
  height: 10px;
  left: 50%;
  position: absolute;
  transform: translateX(-50%);
  width: 50px;
}

/* front legs (lighter) */
.el-leg-front {
  background-color: #b89830;
  top: 100%; z-index: 1;
}
.el-leg-front .el-foot {
  background-color: #b89830;
}

/* back legs (darker) */
.el-leg-back {
  background-color: #8a6e1a;
  top: 95%;
}
.el-leg-back .el-foot {
  background-color: #8a6e1a;
}
.el-leg-back .el-foot::before,
.el-leg-back .el-foot::after {
  background-color: #e8d888;
}

/* leg positions */
.el-leg-1 { right: 57.5%; }
.el-leg-2 { right: 67.5%; }
.el-leg-3 { right: 5%; }
.el-leg-4 { right: 15%; }

/* walk animations — diagonal pairs */
.el-leg-1, .el-leg-4 {
  animation: el-leg 2s infinite cubic-bezier(0.63,0.15,0.49,0.93) 0s;
}
.el-leg-1::before, .el-leg-4::before {
  animation: el-shadow 2s infinite cubic-bezier(0.63,0.15,0.49,0.93) 0s;
}
.el-leg-1 .el-foot, .el-leg-4 .el-foot {
  animation: el-foot 2s infinite cubic-bezier(0.63,0.15,0.49,0.93) 0s;
}

.el-leg-2, .el-leg-3 {
  animation: el-leg 2s infinite cubic-bezier(0.63,0.15,0.49,0.93) -1s;
}
.el-leg-2::before, .el-leg-3::before {
  animation: el-shadow 2s infinite cubic-bezier(0.63,0.15,0.49,0.93) -1s;
}
.el-leg-2 .el-foot, .el-leg-3 .el-foot {
  animation: el-foot 2s infinite cubic-bezier(0.63,0.15,0.49,0.93) -1s;
}

/* ════════════ FOOT ════════════ */
.el-foot {
  border-radius: 25px 25px 35% 40%;
  bottom: -17.5px;
  box-shadow: -1px 1px 0px #9a7e22;
  height: 35px;
  left: 50%;
  overflow: hidden;
  position: absolute;
  transform: translateX(-49%);
  width: 55px;
}
/* nails */
.el-foot::before {
  content: '';
  background-color: #f0e0a0;
  border-radius: 10px 10px 0 0;
  bottom: 0;
  height: 15px;
  position: absolute;
  width: 11px;
  right: -7.5px;
}
.el-foot::after {
  content: '';
  background-color: #f0e0a0;
  border-radius: 10px 10px 0 0;
  bottom: -3px;
  height: 15px;
  position: absolute;
  width: 11px;
  right: 5px;
}

/* ════════════ LEG KEYFRAMES ════════════ */
@keyframes el-leg {
  0%   { height: 65px; transform: translate3d(0,-90%,0) rotate3d(0,0,1,10deg) translate3d(0,30%,0); }
  25%  { height: 40px; }
  50%  { height: 65px; transform: translate3d(0,-90%,0) rotate3d(0,0,1,-15deg) translate3d(0,30%,0); }
  75%  { height: 65px; }
  100% { height: 65px; transform: translate3d(0,-90%,0) rotate3d(0,0,1,10deg) translate3d(0,30%,0); }
}
@keyframes el-foot {
  0%   { transform: translateX(-49%) rotateZ(-10deg); }
  15%  { transform: translateX(-49%) rotateZ(5deg); }
  40%  { transform: translateX(-49%) rotateZ(0deg); }
  50%  { transform: translateX(-49%) rotateZ(15deg); }
  100% { transform: translateX(-49%) rotateZ(-10deg); }
}
@keyframes el-shadow {
  0%   { transform: translateX(-50%) rotateZ(-8deg); bottom: -20px; width: 50px; }
  25%  { bottom: -30px; width: 40px; }
  50%  { transform: translateX(-50%) rotateZ(13deg); bottom: -20px; width: 50px; }
  100% { transform: translateX(-50%) rotateZ(-8deg); bottom: -20px; width: 50px; }
}
`;

export default function CSSElephant({ className = '', style = {} }) {
  return (
    <div className={`el-s ${className}`} style={style}>
      <style>{styles}</style>

      <div className="el-path">
        <div className="el-wrap">
          {/* Tail */}
          <div className="el-tail" />

          {/* Body */}
          <div className="el-body">
            {/* Head */}
            <div className="el-head">
              <div className="el-eyebrows" />
              <div className="el-eyes" />
              <div className="el-mouth" />
              <div className="el-fang-front" />
              <div className="el-fang-back" />
              <div className="el-ear" />
            </div>
          </div>

          {/* Legs — back pair behind, front pair in front */}
          <div className="el-leg el-leg-back el-leg-1">
            <div className="el-foot" />
          </div>
          <div className="el-leg el-leg-front el-leg-2">
            <div className="el-foot" />
          </div>
          <div className="el-leg el-leg-back el-leg-3">
            <div className="el-foot" />
          </div>
          <div className="el-leg el-leg-front el-leg-4">
            <div className="el-foot" />
          </div>
        </div>
      </div>
    </div>
  );
}
