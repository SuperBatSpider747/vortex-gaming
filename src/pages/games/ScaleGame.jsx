import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SCALES = [
  { v:0,   label:"Quantum Foam",        emoji:"⚛️",  size:"10⁻³⁵ m",      fact:"The smallest possible length — the Planck scale. Space itself is foamy here.", color:"#a855f7" },
  { v:10,  label:"Quark",               emoji:"🔮",  size:"10⁻¹⁸ m",      fact:"Quarks are building blocks of protons. They can never be isolated.", color:"#8b5cf6" },
  { v:20,  label:"Proton",              emoji:"⚡",  size:"10⁻¹⁵ m",      fact:"A proton is 1,000x larger than a quark. Your body has 7 × 10²⁷ protons.", color:"#6366f1" },
  { v:30,  label:"Atom",                emoji:"🔬",  size:"10⁻¹⁰ m",      fact:"If an atom were a stadium, its nucleus would be a marble.", color:"#3b82f6" },
  { v:40,  label:"DNA Strand",          emoji:"🧬",  size:"2 × 10⁻⁹ m",   fact:"Your DNA stretched out would reach the Sun and back 600 times.", color:"#10b981" },
  { v:50,  label:"Human Cell",          emoji:"🦠",  size:"10⁻⁵ m",       fact:"You have 37 trillion cells. Each contains 6 feet of DNA.", color:"#f59e0b" },
  { v:60,  label:"Human",               emoji:"🧍",  size:"1.8 m",         fact:"Every atom in your body was forged inside a dying star.", color:"#ef4444" },
  { v:70,  label:"Earth",               emoji:"🌍",  size:"12,742 km",     fact:"Every human who ever lived was born on this pale blue dot.", color:"#3b82f6" },
  { v:80,  label:"Solar System",        emoji:"☀️",  size:"287 billion km", fact:"Light takes 8 min to reach Earth, 5.5 hours to reach Pluto.", color:"#f59e0b" },
  { v:90,  label:"Milky Way",           emoji:"🌌",  size:"100,000 ly",    fact:"400 billion stars. We're 26,000 light-years from the centre.", color:"#8b5cf6" },
  { v:100, label:"Observable Universe", emoji:"🔭",  size:"93 billion ly",  fact:"2 trillion galaxies. We've barely begun to look.", color:"#2ec4b6" },
];

// Stars computed once — never re-randomises on render
const STARS = Array.from({ length: 100 }, (_, i) => ({
  id: i, w: Math.random() * 2 + 0.5,
  x: Math.random() * 100, y: Math.random() * 100, o: Math.random() * 0.6 + 0.1,
}));

const ScaleGame = ({ onBack }) => {
  const [value,    setValue]    = useState(50);
  const [revealed, setRevealed] = useState(() => new Set([50]));
  const [score,    setScore]    = useState(0);

  const closest = useMemo(() =>
    SCALES.reduce((a, b) => Math.abs(b.v - value) < Math.abs(a.v - value) ? b : a),
    [value]
  );

  const handleChange = (v) => {
    setValue(v);
    const scale = SCALES.find(s => s.v === v) ?? SCALES.reduce((a, b) => Math.abs(b.v - v) < Math.abs(a.v - v) ? b : a);
    if (!revealed.has(scale.v)) {
      setRevealed(r => new Set([...r, scale.v]));
      setScore(s => s + 10);
    }
  };

  return (
    // h-screen + overflow-hidden: no scroll, no layout bleed
    <div className="h-screen overflow-hidden flex flex-col"
      style={{ background: "radial-gradient(ellipse at center, #080d2a 0%, #030510 100%)" }}>

      {/* Stars — static */}
      {STARS.map(s => (
        <div key={s.id} className="absolute rounded-full bg-white pointer-events-none"
          style={{ width: s.w, height: s.w, left: `${s.x}%`, top: `${s.y}%`, opacity: s.o }} />
      ))}

      {/* Nebula */}
      <div className="absolute w-[500px] h-[200px] rounded-full blur-[80px] opacity-15 pointer-events-none"
        style={{ background: "#4f46e5", top: "20%", left: "50%", transform: "translateX(-50%)" }} />

      {/* Scrollable content inside the fixed height screen */}
      <div className="relative z-10 flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-6 py-8">

          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <button onClick={onBack} className="text-white/40 hover:text-white text-sm font-semibold transition-colors mb-2 block">
                ← Back
              </button>
              <h1 className="text-3xl font-bold text-white tracking-tight">Scale of the Universe</h1>
              <p className="text-white/40 text-sm mt-1">Drag to explore · discover all {SCALES.length} scales</p>
            </div>
            <div className="text-right shrink-0">
              <div className="text-3xl font-bold" style={{ color: "#2ec4b6" }}>{score}</div>
              <div className="text-white/30 text-xs">{revealed.size}/{SCALES.length} found</div>
            </div>
          </div>

          {/* Main card */}
          <AnimatePresence mode="wait">
            <motion.div key={closest.v}
              initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.2 }}
              className="rounded-2xl p-6 text-center mb-6 relative overflow-hidden"
              style={{ backgroundColor: "rgba(255,255,255,0.04)", border: `1px solid ${closest.color}35`,
                boxShadow: `0 0 40px ${closest.color}15` }}>
              <div className="text-7xl mb-3">{closest.emoji}</div>
              <h2 className="text-2xl font-bold text-white mb-1">{closest.label}</h2>
              <p className="text-sm font-semibold mb-3" style={{ color: closest.color }}>{closest.size}</p>
              <p className="text-white/55 text-sm leading-relaxed max-w-sm mx-auto">{closest.fact}</p>
            </motion.div>
          </AnimatePresence>

          {/* Slider */}
          <div className="mb-6">
            <input type="range" min={0} max={100} step={10} value={value}
              onChange={e => handleChange(+e.target.value)}
              className="w-full h-2 rounded-full cursor-pointer appearance-none"
              style={{ background: `linear-gradient(to right, ${closest.color} 0%, ${closest.color} ${value}%, rgba(255,255,255,0.08) ${value}%, rgba(255,255,255,0.08) 100%)` }} />
            <div className="flex justify-between text-[10px] text-white/25 mt-1.5 font-semibold uppercase tracking-widest">
              <span>Smallest</span><span>← Drag →</span><span>Largest</span>
            </div>
          </div>

          {/* Discovery dots — NO transform scale, use ring + bg change instead */}
          <div className="grid grid-cols-11 gap-1.5 mb-6">
            {SCALES.map(s => {
              const isActive   = s.v === closest.v;
              const isRevealed = revealed.has(s.v);
              return (
                <button key={s.v} onClick={() => handleChange(s.v)}
                  className="aspect-square rounded-full flex items-center justify-center text-xs font-bold transition-all"
                  style={{
                    backgroundColor: isRevealed ? s.color + "30" : "rgba(255,255,255,0.04)",
                    // Use a thick ring for active state — no transform that causes overlap
                    outline: isActive ? `3px solid ${s.color}` : "3px solid transparent",
                    outlineOffset: "2px",
                    border: `1px solid ${isRevealed ? s.color + "60" : "rgba(255,255,255,0.08)"}`,
                  }}>
                  {isRevealed ? s.emoji : "?"}
                </button>
              );
            })}
          </div>

          {/* Completion banner */}
          {revealed.size === SCALES.length && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              className="p-5 rounded-2xl text-center"
              style={{ background: "linear-gradient(135deg,rgba(46,196,182,0.15),rgba(99,102,241,0.15))", border: "1px solid rgba(46,196,182,0.4)" }}>
              <div className="text-3xl mb-2">🏆</div>
              <h3 className="text-lg font-bold text-white">Universe Fully Explored!</h3>
              <p className="text-white/40 text-sm mt-1">From Quantum Foam to the Observable Universe</p>
              <div className="text-2xl font-bold mt-2" style={{ color: "#2ec4b6" }}>{score} pts</div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScaleGame;
