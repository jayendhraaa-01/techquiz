export const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Space+Mono:wght@400;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.tq-app {
  min-height: 100vh;
  background: #030712;
  color: #e2e8f0;
  font-family: 'Space Mono', monospace;
  position: relative;
  overflow-x: hidden;
}
.tq-app::before {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(ellipse at 15% 15%, rgba(0,200,255,.07) 0%, transparent 50%),
    radial-gradient(ellipse at 85% 85%, rgba(139,92,246,.07) 0%, transparent 50%),
    linear-gradient(rgba(0,200,255,.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,200,255,.025) 1px, transparent 1px);
  background-size: auto, auto, 50px 50px, 50px 50px;
}
.tq-content { position: relative; z-index: 1; }

/* Scanline animation */
.scanline {
  position: fixed; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(0,200,255,.5), transparent);
  animation: scan 7s linear infinite;
  z-index: 9999; pointer-events: none;
}

/* Orbitron font helper */
.orb { font-family: 'Orbitron', sans-serif; }

/* Keyframe animations */
@keyframes scan     { 0% { top: 0; } 100% { top: 100vh; } }
@keyframes fadeUp   { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
@keyframes popIn    { from { opacity: 0; transform: scale(.9); } to { opacity: 1; transform: scale(1); } }
@keyframes fadeIn   { from { opacity: 0; } to { opacity: 1; } }
@keyframes pulse    { 0%,100% { opacity: 1; } 50% { opacity: .5; } }
@keyframes glow     { 0%,100% { text-shadow: 0 0 20px rgba(0,200,255,.4); } 50% { text-shadow: 0 0 50px rgba(0,200,255,.8); } }

.fade-up    { animation: fadeUp .4s ease forwards; }
.fade-up-d1 { animation: fadeUp .4s .1s ease both; }
.fade-up-d2 { animation: fadeUp .4s .2s ease both; }
.fade-up-d3 { animation: fadeUp .4s .3s ease both; }
.pop-in     { animation: popIn  .35s ease forwards; }
.fade-in    { animation: fadeIn .3s  ease forwards; }

/* Layout helpers */
.center  { display: flex; align-items: center; justify-content: center; }
.col     { display: flex; flex-direction: column; }
.full    { min-height: 100vh; }
.p4      { padding: 1rem; }
.p6      { padding: 1.5rem; }
.p8      { padding: 2rem; }
.mx-auto { margin-left: auto; margin-right: auto; }
.text-center { text-align: center; }
.w-full  { width: 100%; }
.max-md  { max-width: 28rem; }
.max-2xl { max-width: 42rem; }
.max-3xl { max-width: 56rem; }
.gap2    { gap: .5rem; }
.gap3    { gap: .75rem; }
.gap4    { gap: 1rem; }
.gap5    { gap: 1.25rem; }
.gap6    { gap: 1.5rem; }
.gap8    { gap: 2rem; }
.mb1     { margin-bottom: .25rem; }
.mb2     { margin-bottom: .5rem; }
.mb3     { margin-bottom: .75rem; }
.mb4     { margin-bottom: 1rem; }
.mb6     { margin-bottom: 1.5rem; }
.mb8     { margin-bottom: 2rem; }
.mt1     { margin-top: .25rem; }
.mt2     { margin-top: .5rem; }
.mt4     { margin-top: 1rem; }
.mt6     { margin-top: 1.5rem; }

/* Card */
.card {
  background: rgba(15,23,42,.85);
  border: 1px solid rgba(0,200,255,.14);
  border-radius: 12px;
  backdrop-filter: blur(12px);
  padding: 2rem;
}
.card-sm { padding: 1.25rem; }

/* Buttons */
.btn {
  font-family: 'Orbitron', sans-serif;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all .2s;
  font-size: 13px;
  padding: 13px 28px;
}
.btn-p  { background: linear-gradient(135deg,#00c8ff,#0080ff); color: #030712; box-shadow: 0 4px 20px rgba(0,200,255,.35); }
.btn-p:hover    { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(0,200,255,.5); }
.btn-p:disabled { opacity: .35; cursor: not-allowed; transform: none; }
.btn-g  { background: transparent; border: 1px solid rgba(0,200,255,.3); color: #00c8ff; font-size: 11px; padding: 9px 20px; }
.btn-g:hover { background: rgba(0,200,255,.08); border-color: rgba(0,200,255,.6); }
.btn-s  { background: linear-gradient(135deg,#00ff9f,#00cc7f); color: #030712; box-shadow: 0 4px 20px rgba(0,255,159,.35); }
.btn-s:hover { transform: translateY(-2px); }
.btn-d  { background: linear-gradient(135deg,#ff4560,#cc2244); color: #fff; box-shadow: 0 4px 20px rgba(255,69,96,.35); }
.btn-d:hover { transform: translateY(-2px); }

/* Input */
.input {
  background: rgba(0,200,255,.04);
  border: 1px solid rgba(0,200,255,.2);
  border-radius: 6px;
  color: #e2e8f0;
  font-family: 'Space Mono', monospace;
  font-size: 14px;
  padding: 12px 16px;
  width: 100%;
  outline: none;
  transition: all .2s;
}
.input:focus       { border-color: #00c8ff; box-shadow: 0 0 0 3px rgba(0,200,255,.1); }
.input::placeholder { color: rgba(226,232,240,.25); }

/* Tag badge */
.tag {
  display: inline-block;
  background: rgba(0,200,255,.1);
  border: 1px solid rgba(0,200,255,.25);
  color: #00c8ff;
  font-size: 10px;
  letter-spacing: 2px;
  padding: 3px 10px;
  border-radius: 3px;
  font-family: 'Orbitron', sans-serif;
}

/* Colour helpers */
.cyan   { color: #00c8ff; }
.purple { color: #a78bfa; }
.green  { color: #00ff9f; }
.red    { color: #ff4560; }
.gold   { color: #fbbf24; }
.silver { color: #94a3b8; }
.bronze { color: #cd7f32; }
.dim    { color: rgba(226,232,240,.4); }

/* Label */
.label-xs {
  font-family: 'Orbitron', sans-serif;
  font-size: 10px;
  letter-spacing: 2px;
  color: rgba(226,232,240,.45);
  display: block;
  margin-bottom: 6px;
}

/* Answer buttons */
.a-btn {
  background: rgba(15,23,42,.6);
  border: 1px solid rgba(0,200,255,.14);
  border-radius: 8px;
  color: #e2e8f0;
  font-family: 'Space Mono', monospace;
  font-size: 14px;
  padding: 14px 18px;
  text-align: left;
  cursor: pointer;
  transition: all .2s;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
}
.a-btn:hover:not(:disabled) { background: rgba(0,200,255,.08); border-color: rgba(0,200,255,.4); transform: translateX(4px); }
.a-btn:disabled { cursor: default; }
.a-btn.sel          { border-color: #00c8ff; background: rgba(0,200,255,.12); }
.a-btn.correct      { border-color: #00ff9f !important; background: rgba(0,255,159,.12) !important; color: #00ff9f; }
.a-btn.wrong        { border-color: #ff4560 !important; background: rgba(255,69,96,.12)  !important; color: #ff4560; }
.a-btn.show-correct { border-color: #00ff9f !important; background: rgba(0,255,159,.07)  !important; color: #00ff9f; }

.a-lbl {
  min-width: 26px; height: 26px; border-radius: 4px;
  background: rgba(0,200,255,.1); border: 1px solid rgba(0,200,255,.2);
  display: flex; align-items: center; justify-content: center;
  font-family: 'Orbitron', sans-serif; font-size: 11px; font-weight: 700; color: #00c8ff;
  flex-shrink: 0;
}

/* Leaderboard rows */
.lb-row {
  display: flex; align-items: center; gap: 12px;
  padding: 10px 16px; border-radius: 8px;
  background: rgba(15,23,42,.5);
  border: 1px solid rgba(0,200,255,.07);
  transition: all .2s;
}
.lb-row:hover       { border-color: rgba(0,200,255,.2); transform: translateX(3px); }
.lb-row.me          { border-color: rgba(0,200,255,.35) !important; background: rgba(0,200,255,.07) !important; }
.lb-row.gold-row    { border-color: rgba(251,191,36,.35); background: rgba(251,191,36,.05); }

/* Progress bar */
.prog-wrap { height: 4px; background: rgba(0,200,255,.08); border-radius: 2px; overflow: hidden; }
.prog-fill { height: 100%; border-radius: 2px; background: linear-gradient(90deg,#00c8ff,#a78bfa); transition: width 1.2s ease; }

/* Round badge */
.r-badge {
  font-family: 'Orbitron', sans-serif; font-size: 10px; letter-spacing: 2px;
  padding: 4px 12px; border-radius: 20px; border: 1px solid; display: inline-block;
}
.r1 { color: #00c8ff; border-color: rgba(0,200,255,.35); background: rgba(0,200,255,.07); }
.r2 { color: #a78bfa; border-color: rgba(167,139,250,.35); background: rgba(167,139,250,.07); }
.r3 { color: #fbbf24; border-color: rgba(251,191,36,.35); background: rgba(251,191,36,.07); }

/* Visual (emoji) box for Round 1 */
.vis-box {
  font-size: 5rem; line-height: 1;
  background: rgba(0,200,255,.04);
  border: 1px solid rgba(0,200,255,.12);
  border-radius: 16px; padding: 1.5rem 2rem;
  text-align: center; margin-bottom: .5rem;
}

/* Admin pill */
.admin-pill {
  position: fixed; top: 14px; right: 14px;
  background: rgba(255,69,96,.12); border: 1px solid rgba(255,69,96,.35);
  color: #ff4560; font-family: 'Orbitron', sans-serif;
  font-size: 10px; letter-spacing: 2px; padding: 5px 12px;
  border-radius: 4px; z-index: 100;
}

/* Checkbox */
.chk {
  width: 18px; height: 18px; border-radius: 4px;
  border: 2px solid rgba(0,200,255,.4); background: transparent;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  transition: all .15s; flex-shrink: 0; font-size: 11px;
}
.chk.on { background: #00c8ff; border-color: #00c8ff; color: #030712; }

/* Divider */
hr.divide { border: none; border-top: 1px solid rgba(0,200,255,.1); margin: 1rem 0; }

/* Responsive tweaks */
@media (max-width: 600px) {
  .card  { padding: 1.25rem; }
  .card-sm { padding: 1rem; }
  h1.orb { font-size: 1.8rem !important; }
}
`;
