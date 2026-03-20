import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const K_TEAL   = "#2ec4b6";
const K_PURPLE = "#7c3aed";

const ENEMY_TYPES = [
  { type:0, emoji:"🦠", name:"Bacteria",  hp:1, speed:0.8, size:28, color:"#ef4444", points:10 },
  { type:1, emoji:"🧫", name:"Virus",     hp:2, speed:1.2, size:24, color:"#f97316", points:20 },
  { type:2, emoji:"☠️", name:"Toxin",     hp:3, speed:1.8, size:20, color:"#dc2626", points:30 },
  { type:3, emoji:"👾", name:"Parasite",  hp:4, speed:0.7, size:34, color:"#7c3aed", points:50 },
];

const WAVES_DEF = [
  [0,0,0],
  [0,0,1,1],
  [0,1,1,2],
  [0,1,2,2,3],
  [1,1,2,2,3,3],
];

// Mutable game state stored in a ref — no React re-renders per frame
const makeState = () => ({
  enemies:    [],
  bullets:    [],
  score:      0,
  health:     100,
  kills:      0,
  wave:       0,
  spawning:   false,
  phase:      "idle",   // idle | playing | gameover | win
  eid:        0,
});

const SolarSystemGame = null; // unused import guard

const CellDefenseGame = ({ onBack }) => {
  // Only these trigger React re-renders (UI updates ~10fps via interval)
  const [display, setDisplay] = useState({ score:0, health:100, kills:0, wave:0, phase:"idle" });
  const [waveMsg, setWaveMsg] = useState("");

  const gsRef    = useRef(makeState());   // mutable game state
  const rafRef   = useRef(null);
  const fieldRef = useRef(null);
  const canvasRef= useRef(null);
  const uiRef    = useRef(null);          // setInterval for UI sync

  // ── Render game onto a canvas — no DOM per entity ──────────────
  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx  = canvas.getContext("2d");
    const W    = canvas.width;
    const H    = canvas.height;
    const cx   = W / 2;
    const cy   = H / 2;
    const gs   = gsRef.current;

    ctx.clearRect(0, 0, W, H);

    // Cell body
    ctx.save();
    const grad = ctx.createRadialGradient(cx, cy, 5, cx, cy, 35);
    grad.addColorStop(0, "rgba(46,196,182,0.4)");
    grad.addColorStop(1, "rgba(46,196,182,0.05)");
    ctx.beginPath(); ctx.arc(cx, cy, 35, 0, Math.PI*2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = K_TEAL + "80"; ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    ctx.font = "28px serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("🫀", cx, cy);

    // Bullets
    gs.bullets.forEach(b => {
      ctx.beginPath(); ctx.arc(b.x, b.y, 4, 0, Math.PI*2);
      ctx.fillStyle = K_TEAL;
      ctx.shadowColor = K_TEAL; ctx.shadowBlur = 8;
      ctx.fill(); ctx.shadowBlur = 0;
    });

    // Enemies
    gs.enemies.forEach(e => {
      const ex = e.x * W, ey = e.y * H;
      ctx.font = `${e.size}px serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(e.emoji, ex, ey);
      // HP bar
      const bw = e.size; const bh = 4;
      ctx.fillStyle = "rgba(0,0,0,0.4)";
      ctx.fillRect(ex - bw/2, ey + e.size/2 + 2, bw, bh);
      ctx.fillStyle = e.color;
      ctx.fillRect(ex - bw/2, ey + e.size/2 + 2, bw * (e.hp / e.maxHp), bh);
    });
  }, []);

  // ── Game tick — pure logic, no React state ──────────────────────
  const tick = useCallback(() => {
    const gs = gsRef.current;
    if (gs.phase !== "playing") { render(); rafRef.current = requestAnimationFrame(tick); return; }

    const canvas = canvasRef.current;
    if (!canvas) { rafRef.current = requestAnimationFrame(tick); return; }
    const W = canvas.width, H = canvas.height;
    const cx = 0.5, cy = 0.5; // normalised center

    // Move bullets (normalised coords)
    gs.bullets = gs.bullets
      .map(b => ({ ...b, x: b.x + b.vx * 0.012, y: b.y + b.vy * 0.012 }))
      .filter(b => b.x > -0.05 && b.x < 1.05 && b.y > -0.05 && b.y < 1.05);

    // Move enemies (normalised)
    let dmg = 0;
    gs.enemies = gs.enemies.map(e => {
      const dx = cx - e.x, dy = cy - e.y;
      const dist = Math.sqrt(dx*dx + dy*dy) || 1;
      return { ...e, x: e.x + (dx/dist)*e.speed*0.003, y: e.y + (dy/dist)*e.speed*0.003 };
    });

    // Enemies reaching center
    gs.enemies = gs.enemies.filter(e => {
      const dx = e.x - cx, dy = e.y - cy;
      if (Math.sqrt(dx*dx+dy*dy) < 0.05) { dmg += 10; return false; }
      return true;
    });
    if (dmg > 0) gs.health = Math.max(0, gs.health - dmg);

    // Bullet ↔ enemy collisions (normalised)
    const bulletAr = gs.bullets;
    const toRemove = new Set();
    gs.enemies = gs.enemies.map(e => {
      let newHp = e.hp;
      bulletAr.forEach((b, bi) => {
        if (toRemove.has(bi)) return;
        const dx = b.x - e.x, dy = b.y - e.y;
        if (Math.sqrt(dx*dx+dy*dy) < 0.06) { newHp--; toRemove.add(bi); }
      });
      return { ...e, hp: newHp };
    });
    gs.bullets = gs.bullets.filter((_, i) => !toRemove.has(i));

    // Remove dead enemies
    gs.enemies = gs.enemies.filter(e => {
      if (e.hp <= 0) { gs.score += e.points; gs.kills++; return false; }
      return true;
    });

    // Check health
    if (gs.health <= 0) { gs.phase = "gameover"; render(); rafRef.current = requestAnimationFrame(tick); return; }

    // Wave clear
    if (gs.enemies.length === 0 && !gs.spawning) {
      const next = gs.wave + 1;
      if (next >= WAVES_DEF.length) { gs.phase = "win"; render(); rafRef.current = requestAnimationFrame(tick); return; }
      gs.wave = next; gs.spawning = true;
      const wDef = WAVES_DEF[next];
      setWaveMsg(`Wave ${next+1} — ${["Bacteria","Viruses","Toxins","Parasites"][wDef[wDef.length-1]]}!`);
      setTimeout(() => { setWaveMsg(""); }, 2500);
      wDef.forEach((typeIdx, i) => {
        setTimeout(() => {
          const t    = ENEMY_TYPES[typeIdx];
          const side = Math.floor(Math.random() * 4);
          const e = {
            id: ++gs.eid, ...t, hp: t.hp, maxHp: t.hp,
            x: side===0?-0.05 : side===1?1.05 : Math.random(),
            y: side===2?-0.05 : side===3?1.05 : Math.random(),
          };
          gs.enemies.push(e);
          if (i === wDef.length - 1) gs.spawning = false;
        }, i * 600);
      });
    }

    render();
    rafRef.current = requestAnimationFrame(tick);
  }, [render]);

  // Start/stop RAF
  useEffect(() => {
    rafRef.current = requestAnimationFrame(tick);
    // UI sync every 100ms — much slower than game loop
    uiRef.current = setInterval(() => {
      const gs = gsRef.current;
      setDisplay({ score:gs.score, health:gs.health, kills:gs.kills, wave:gs.wave, phase:gs.phase });
    }, 100);
    return () => { cancelAnimationFrame(rafRef.current); clearInterval(uiRef.current); };
  }, [tick]);

  // Resize canvas to match container
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas || !fieldRef.current) return;
      canvas.width  = fieldRef.current.clientWidth;
      canvas.height = fieldRef.current.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const shoot = useCallback((e) => {
    const gs = gsRef.current;
    if (gs.phase !== "playing") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top)  / rect.height;
    const dx = px - 0.5, dy = py - 0.5;
    const dist = Math.sqrt(dx*dx+dy*dy) || 1;
    for (let i = 0; i < 4; i++) {
      const sp = (Math.random()-0.5)*0.3;
      gs.bullets.push({ id: ++gs.eid, x:0.5, y:0.5, vx:(dx/dist)+sp, vy:(dy/dist)+sp });
    }
  }, []);

  const startGame = useCallback(() => {
    const gs = gsRef.current;
    Object.assign(gs, makeState());
    gs.phase = "playing";
    // Spawn wave 0
    const wDef = WAVES_DEF[0];
    gs.spawning = true;
    setWaveMsg("Wave 1 — Bacteria incoming!");
    setTimeout(() => setWaveMsg(""), 2500);
    wDef.forEach((typeIdx, i) => {
      setTimeout(() => {
        const t = ENEMY_TYPES[typeIdx];
        const side = Math.floor(Math.random()*4);
        gs.enemies.push({ id: ++gs.eid, ...t, hp:t.hp, maxHp:t.hp,
          x: side===0?-0.05:side===1?1.05:Math.random(),
          y: side===2?-0.05:side===3?1.05:Math.random() });
        if (i === wDef.length-1) gs.spawning = false;
      }, i*600);
    });
    setDisplay({ score:0, health:100, kills:0, wave:0, phase:"playing" });
  }, []);

  return (
    <div className="h-screen overflow-hidden flex flex-col"
      style={{ background: "linear-gradient(135deg,#0a1628 0%,#1a0a2e 100%)" }}>

      {/* Header */}
      <div className="shrink-0 flex items-center justify-between px-5 py-3 border-b border-white/10"
        style={{ backgroundColor:"rgba(0,0,0,0.4)" }}>
        <button onClick={onBack} className="text-white/40 hover:text-white text-sm font-semibold transition-colors">← Back</button>
        <h1 className="text-lg font-bold text-white">🦠 Cell Defense</h1>
        <div className="flex gap-4 text-sm">
          <span className="text-white/50">Score <strong className="text-white">{display.score}</strong></span>
          <span className="text-white/50">Kills <strong style={{color:K_TEAL}}>{display.kills}</strong></span>
        </div>
      </div>

      {/* Health bar */}
      {display.phase === "playing" && (
        <div className="shrink-0 flex items-center gap-3 px-5 py-2" style={{ backgroundColor:"rgba(0,0,0,0.25)" }}>
          <span className="text-white/40 text-xs font-semibold w-14">HP {display.health}%</span>
          <div className="flex-1 h-2.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full rounded-full transition-all"
              style={{ width:`${display.health}%`, backgroundColor: display.health>50?"#22c55e":display.health>25?"#f59e0b":"#ef4444" }} />
          </div>
          <span className="text-white/40 text-xs">Wave {display.wave+1}/5</span>
        </div>
      )}

      {/* Wave announcement */}
      <AnimatePresence>
        {waveMsg && (
          <motion.div initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
            className="shrink-0 text-center py-2 text-sm font-bold text-white"
            style={{ backgroundColor: K_TEAL + "30", borderBottom:`1px solid ${K_TEAL}40` }}>
            ⚔️ {waveMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Canvas */}
      <div className="flex-1 relative overflow-hidden cursor-crosshair"
        ref={fieldRef} onClick={shoot}>
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Overlays */}
        <AnimatePresence>
          {display.phase === "idle" && (
            <motion.div initial={{opacity:0}} animate={{opacity:1}}
              className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-black/60">
              <div className="text-center">
                <div className="text-5xl mb-3">🦠</div>
                <h2 className="text-2xl font-bold text-white mb-2">Cell Defense</h2>
                <p className="text-white/50 text-sm max-w-xs">Click to shoot antibodies. Protect your cell through 5 waves!</p>
              </div>
              <button onClick={startGame}
                className="px-8 py-3 rounded-full font-bold text-white text-base"
                style={{ background:`linear-gradient(135deg,${K_TEAL},${K_PURPLE})` }}>
                Start 🛡️
              </button>
            </motion.div>
          )}
          {display.phase === "gameover" && (
            <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}}
              className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-black/75">
              <div className="text-5xl">💀</div>
              <h2 className="text-2xl font-bold text-white">Cell Destroyed!</h2>
              <p className="text-white/50">Score: <strong className="text-white">{display.score}</strong> · {display.kills} kills · Wave {display.wave+1}</p>
              <button onClick={startGame} className="px-7 py-3 rounded-full font-bold text-white" style={{backgroundColor:K_TEAL}}>Try Again 🔄</button>
            </motion.div>
          )}
          {display.phase === "win" && (
            <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}}
              className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-black/75">
              <div className="text-5xl">🏆</div>
              <h2 className="text-2xl font-bold text-white">Immune System Wins!</h2>
              <p className="text-white/50 text-xl font-bold" style={{color:K_TEAL}}>{display.score} pts</p>
              <p className="text-white/40">{display.kills} enemies across all 5 waves</p>
              <button onClick={startGame} className="px-7 py-3 rounded-full font-bold text-white" style={{backgroundColor:K_TEAL}}>Play Again 🛡️</button>
            </motion.div>
          )}
        </AnimatePresence>

        {display.phase === "playing" && (
          <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white/20 text-xs pointer-events-none">
            Click to shoot
          </p>
        )}
      </div>
    </div>
  );
};

export default CellDefenseGame;
