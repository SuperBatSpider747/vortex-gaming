import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PLANETS = [
  { id:1, name:"Mercury", emoji:"⚫", size:16, color:"#9ca3af", speed:4.1,  desc:"Closest to Sun. Scorching days, freezing nights." },
  { id:2, name:"Venus",   emoji:"🟡", size:22, color:"#fcd34d", speed:1.6,  desc:"Hottest planet. Toxic atmosphere, rains sulfuric acid." },
  { id:3, name:"Earth",   emoji:"🌍", size:24, color:"#3b82f6", speed:1.0,  desc:"Our home. The only known planet with life." },
  { id:4, name:"Mars",    emoji:"🔴", size:20, color:"#ef4444", speed:0.53, desc:"The Red Planet. Has the tallest volcano in the solar system." },
  { id:5, name:"Jupiter", emoji:"🟠", size:48, color:"#f97316", speed:0.08, desc:"Largest planet. Its Great Red Spot is a storm older than Earth." },
  { id:6, name:"Saturn",  emoji:"🪐", size:44, color:"#fbbf24", speed:0.03, desc:"Has rings made of ice and rock. Could float in water." },
  { id:7, name:"Uranus",  emoji:"🔵", size:36, color:"#67e8f9", speed:0.01, desc:"Rotates on its side. Its rings are vertical." },
  { id:8, name:"Neptune", emoji:"💙", size:34, color:"#6366f1", speed:0.006,desc:"Strongest winds in the solar system. Supersonic hurricanes." },
];

// Orbit radii in px — kept small enough to always fit on screen
const ORBIT_SLOTS = [65, 100, 135, 175, 220, 265, 305, 340];

let uid = 0;

// Stars — computed once outside component so they never re-randomise
const STARS = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  w:  Math.random() * 2 + 0.5,
  x:  Math.random() * 100,
  y:  Math.random() * 100,
  o:  Math.random() * 0.5 + 0.1,
}));

const SolarSystemGame = ({ onBack }) => {
  const [placed,   setPlaced]   = useState([]);
  const [selected, setSelected] = useState(null);
  const [running,  setRunning]  = useState(true);
  const timeRef = useRef(0);
  const rafRef  = useRef(null);
  // Store planet DOM refs to animate via CSS transform — no React re-renders per tick
  const planetRefs = useRef({});

  // Animation loop — uses requestAnimationFrame, touches only DOM transforms
  useEffect(() => {
    const tick = () => {
      if (running) timeRef.current += 0.4;
      placed.forEach(p => {
        const el = planetRefs.current[p.uid];
        if (!el) return;
        const rad = ((p.angle + timeRef.current * p.speed) * Math.PI) / 180;
        const x   = Math.cos(rad) * p.orbit;
        const y   = Math.sin(rad) * p.orbit;
        el.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [placed, running]);

  const addPlanet = (planet) => {
    const usedOrbits = placed.map(p => p.orbit);
    const slot = ORBIT_SLOTS.find(o => !usedOrbits.includes(o));
    if (!slot) return;
    setPlaced(prev => [...prev, { ...planet, uid: ++uid, orbit: slot, angle: Math.random() * 360 }]);
    setSelected(null);
  };

  const removePlanet = (pUid) => {
    setPlaced(prev => prev.filter(p => p.uid !== pUid));
    setSelected(null);
  };

  return (
    // h-screen + overflow-hidden = never causes page scroll
    <div className="h-screen overflow-hidden flex flex-col md:flex-row select-none"
      style={{ background: "radial-gradient(ellipse at 30% 50%, #080d2a 0%, #030510 100%)" }}>

      {/* Stars — static divs, no animation */}
      {STARS.map(s => (
        <div key={s.id} className="absolute rounded-full bg-white pointer-events-none"
          style={{ width: s.w, height: s.w, left: `${s.x}%`, top: `${s.y}%`, opacity: s.o }} />
      ))}

      {/* ── Left sidebar ── */}
      <div className="relative z-10 w-full md:w-56 shrink-0 p-4 border-r border-white/10 flex flex-col gap-2 overflow-y-auto"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
        <div className="flex items-center justify-between mb-1">
          <button onClick={onBack} className="text-white/40 hover:text-white text-sm font-semibold transition-colors">← Back</button>
          <button onClick={() => setRunning(r => !r)}
            className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{ backgroundColor: running ? "rgba(46,196,182,0.2)" : "rgba(255,255,255,0.1)", color: running ? "#2ec4b6" : "white" }}>
            {running ? "⏸" : "▶"}
          </button>
        </div>
        <p className="text-white/40 text-[10px] uppercase tracking-widest font-semibold mb-1">Click to add / remove</p>

        <div className="grid grid-cols-2 gap-1.5">
          {PLANETS.map(p => {
            const inOrbit = placed.find(x => x.id === p.id);
            return (
              <button key={p.id}
                onClick={() => inOrbit ? removePlanet(inOrbit.uid) : addPlanet(p)}
                className="p-2 rounded-xl flex flex-col items-center gap-0.5 transition-all hover:opacity-90"
                style={{ backgroundColor: inOrbit ? p.color + "25" : "rgba(255,255,255,0.05)", border: `1px solid ${inOrbit ? p.color : "rgba(255,255,255,0.1)"}` }}>
                <span className="text-xl leading-none">{p.emoji}</span>
                <span className="text-[9px] font-semibold text-white/60">{p.name}</span>
                {inOrbit && <span className="text-[8px] text-green-400">✓</span>}
              </button>
            );
          })}
        </div>

        <div className="mt-auto pt-2 border-t border-white/10">
          <p className="text-white/30 text-[10px] uppercase tracking-widest">In orbit</p>
          <p className="text-xl font-bold text-white mt-0.5">{placed.length}<span className="text-white/30 text-sm">/{PLANETS.length}</span></p>
          {placed.length === PLANETS.length && (
            <p className="text-[10px] font-bold mt-1" style={{ color: "#2ec4b6" }}>🏆 Complete!</p>
          )}
        </div>
      </div>

      {/* ── Canvas — overflow:hidden stops any bleed ── */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center">

        {/* Orbit rings — purely decorative, no layout impact */}
        {ORBIT_SLOTS.map((r, i) => (
          <div key={i} className="absolute rounded-full border border-white/5 pointer-events-none"
            style={{ width: r * 2, height: r * 2, marginLeft: -r, marginTop: -r, top: "50%", left: "50%" }} />
        ))}

        {/* Sun */}
        <div className="absolute z-10 rounded-full flex items-center justify-center"
          style={{ width: 52, height: 52, marginLeft: -26, marginTop: -26, top: "50%", left: "50%",
            background: "radial-gradient(circle, #fef08a, #f59e0b)",
            boxShadow: "0 0 40px #f59e0b, 0 0 80px #f59e0b50" }}>
          ☀️
        </div>

        {/* Planets — positioned at center, moved by CSS transform in RAF loop */}
        {placed.map(p => (
          <button key={p.uid}
            ref={el => { planetRefs.current[p.uid] = el; }}
            onClick={() => setSelected(sel => sel?.uid === p.uid ? null : p)}
            className="absolute z-20 rounded-full flex items-center justify-center cursor-pointer transition-shadow"
            style={{ width: p.size, height: p.size, top: "50%", left: "50%",
              fontSize: p.size * 0.72, backgroundColor: p.color + "25",
              boxShadow: `0 0 ${p.size}px ${p.color}50`,
              border: `1px solid ${p.color}70`,
              transform: "translate(-50%, -50%)" // initial; overwritten by RAF
            }}>
            {p.emoji}
          </button>
        ))}

        {/* Planet tooltip */}
        <AnimatePresence>
          {selected && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="absolute bottom-6 left-1/2 z-30 p-4 rounded-2xl text-center w-56"
              style={{ transform: "translateX(-50%)", backgroundColor: "rgba(8,14,40,0.96)",
                border: `1px solid ${selected.color}50`, backdropFilter: "blur(10px)" }}>
              <div className="text-3xl mb-1">{selected.emoji}</div>
              <h3 className="font-bold text-white text-base">{selected.name}</h3>
              <p className="text-white/50 text-xs mt-1 leading-relaxed">{selected.desc}</p>
              <button onClick={() => removePlanet(selected.uid)}
                className="mt-2 text-[10px] text-red-400 hover:text-red-300 font-semibold">
                Remove ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {placed.length === 0 && (
          <p className="absolute bottom-8 text-white/20 text-sm font-semibold pointer-events-none">
            ← Select planets from the panel
          </p>
        )}
      </div>
    </div>
  );
};

export default SolarSystemGame;
