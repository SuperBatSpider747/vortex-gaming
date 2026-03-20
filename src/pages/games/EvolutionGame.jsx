import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { K } from "../../components/VortexData";

const TRAITS = [
  { id:"speed",    label:"Speed",      emoji:"⚡", desc:"Faster creatures escape predators and catch food." },
  { id:"armor",    label:"Armor",      emoji:"🛡️", desc:"Hard shells protect against attacks." },
  { id:"camoufl",  label:"Camouflage", emoji:"🌿", desc:"Blend in to avoid being seen by predators." },
  { id:"size",     label:"Size",       emoji:"💪", desc:"Larger creatures dominate rivals." },
  { id:"venom",    label:"Venom",      emoji:"☠️", desc:"Poison attacks weaken prey instantly." },
  { id:"flight",   label:"Flight",     emoji:"🦋", desc:"Wings open new environments and escape routes." },
  { id:"intel",    label:"Intelligence",emoji:"🧠", desc:"Smart creatures use tools and strategy." },
  { id:"colony",   label:"Colony",     emoji:"🐜", desc:"Strength in numbers — social behaviour." },
];

const CHALLENGES = [
  { id:1, label:"Ice Age ❄️",        emoji:"❄️",  bg:"#bfdbfe", survives:["armor","size","colony"],     kills:["flight","camoufl"], desc:"Temperatures drop. Only hardy creatures survive." },
  { id:2, label:"Predator Surge 🦁",  emoji:"🦁",  bg:"#fecaca", survives:["speed","flight","venom"],    kills:["size"],            desc:"A new apex predator appears. Slow creatures don't last." },
  { id:3, label:"Drought 🏜️",        emoji:"🏜️",  bg:"#fef9c3", survives:["camoufl","intel","speed"],   kills:["colony","armor"],  desc:"Food becomes scarce. Efficient foragers win." },
  { id:4, label:"Disease Outbreak 🦠",emoji:"🦠",  bg:"#f3e8ff", survives:["venom","intel","armor"],     kills:["colony","size"],   desc:"A plague spreads. Isolated or immune creatures survive." },
  { id:5, label:"Resource Boom 🌿",   emoji:"🌿",  bg:"#dcfce7", survives:["colony","intel","size"],     kills:[],                  desc:"Food is abundant! Social and smart species thrive." },
];

const CREATURE_EMOJIS = ["🐛","🦎","🐸","🦖","🦕","🐊","🐉","🦅","🐬","🦁","🐺","🦊"];

const EvolutionGame = ({ onBack }) => {
  const [phase,    setPhase]    = useState("build");  // build | simulate | results
  const [traits,   setTraits]   = useState([]);
  const [name,     setName]     = useState("Vortexus");
  const [gen,      setGen]      = useState(0);
  const [history,  setHistory]  = useState([]);
  const [current,  setCurrent]  = useState(null);
  const [pop,      setPop]      = useState(100);
  const [log,      setLog]      = useState([]);

  const toggleTrait = (t) => {
    if (traits.includes(t.id)) {
      setTraits(prev => prev.filter(x => x !== t.id));
    } else if (traits.length < 4) {
      setTraits(prev => [...prev, t.id]);
    }
  };

  const simulate = () => {
    if (traits.length === 0) return;
    setPhase("simulate");
    setGen(0); setPop(100); setHistory([]); setLog([]);

    let population = 100;
    const results  = [];
    const logs     = [];

    CHALLENGES.forEach((ch, i) => {
      const survivalTraits = ch.survives.filter(t => traits.includes(t));
      const killTraits     = ch.kills.filter(t => traits.includes(t));

      const bonus  = survivalTraits.length * 15;
      const malus  = killTraits.length     * 20;
      const base   = -10 + bonus - malus;
      const change = Math.max(-40, Math.min(30, base));
      population   = Math.max(5, Math.min(200, population + change));

      const survived = survivalTraits.map(t => TRAITS.find(x=>x.id===t)?.label).join(", ");
      const hurt     = killTraits.map(t => TRAITS.find(x=>x.id===t)?.label).join(", ");

      logs.push({
        gen: i+1, event: ch.label, emoji: ch.emoji, pop: population,
        good: survived, bad: hurt, change,
      });
      results.push({ gen:i+1, pop:population, event:ch.emoji });
    });

    // Animate generation by generation
    results.forEach((r, i) => {
      setTimeout(() => {
        setGen(r.gen);
        setPop(r.pop);
        setHistory(prev => [...prev, r]);
        setCurrent(logs[i]);
        if (i === results.length-1) setTimeout(() => setPhase("results"), 1500);
      }, i * 1800);
    });

    setLog(logs);
  };

  const creatureEmoji = CREATURE_EMOJIS[Math.min(traits.length * 3, CREATURE_EMOJIS.length-1)];

  return (
    <div className="min-h-screen" style={{ background:"linear-gradient(160deg,#0a1628 0%,#0d2416 100%)" }}>

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <button onClick={onBack} className="text-white/40 hover:text-white text-sm font-semibold transition-colors">← Back</button>
        <h1 className="text-xl font-bold text-white">🧬 Evolution Simulator</h1>
        <div />
      </div>

      {/* ── PHASE: BUILD ── */}
      <AnimatePresence mode="wait">
        {phase === "build" && (
          <motion.div key="build" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="max-w-2xl mx-auto px-6 py-10">
            <div className="text-center mb-8">
              <div className="text-6xl mb-3">{creatureEmoji}</div>
              <h2 className="text-2xl font-bold text-white">Design Your Species</h2>
              <p className="text-white/50 text-sm mt-2">Choose up to 4 traits. Then face 5 evolutionary challenges.</p>
            </div>

            {/* Name input */}
            <div className="mb-6">
              <label className="text-xs font-semibold text-white/40 uppercase tracking-widest block mb-2">Species Name</label>
              <input value={name} onChange={e=>setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl text-sm text-white bg-white/10 border border-white/10 focus:outline-none focus:border-teal-400" />
            </div>

            {/* Traits grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {TRAITS.map(t => {
                const selected = traits.includes(t.id);
                const maxed    = traits.length >= 4 && !selected;
                return (
                  <motion.button key={t.id} whileHover={{ scale:maxed?1:1.04 }} whileTap={{ scale:0.96 }}
                    onClick={() => toggleTrait(t)}
                    disabled={maxed}
                    className="p-3 rounded-2xl text-center transition-all"
                    style={{ backgroundColor: selected ? K.teal+"30" : "rgba(255,255,255,0.05)", border:`1.5px solid ${selected ? K.teal : "rgba(255,255,255,0.1)"}`, opacity:maxed?0.4:1 }}>
                    <div className="text-2xl mb-1">{t.emoji}</div>
                    <div className="text-xs font-bold text-white">{t.label}</div>
                    {selected && <div className="text-[9px] text-teal-400 mt-0.5">Selected ✓</div>}
                  </motion.button>
                );
              })}
            </div>

            {/* Selected trait desc */}
            {traits.length > 0 && (
              <div className="mb-6 p-4 rounded-2xl" style={{ backgroundColor:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)" }}>
                <p className="text-white/40 text-xs uppercase tracking-widest mb-2">Your traits</p>
                <div className="flex flex-wrap gap-2">
                  {traits.map(tid => {
                    const t = TRAITS.find(x=>x.id===tid);
                    return <span key={tid} className="px-2 py-1 rounded-full text-xs font-semibold text-white" style={{ backgroundColor:K.teal+"40" }}>{t.emoji} {t.label}</span>;
                  })}
                </div>
              </div>
            )}

            <motion.button whileTap={{ scale:0.97 }} onClick={simulate}
              disabled={traits.length === 0}
              className="w-full py-3.5 rounded-xl font-bold text-white text-sm disabled:opacity-40"
              style={{ background:`linear-gradient(135deg,${K.teal},${K.purple})` }}>
              🧬 Begin Evolution ({traits.length} trait{traits.length!==1?"s":""} selected)
            </motion.button>
          </motion.div>
        )}

        {/* ── PHASE: SIMULATE ── */}
        {phase === "simulate" && (
          <motion.div key="simulate" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="max-w-xl mx-auto px-6 py-10">
            <div className="text-center mb-8">
              <motion.div animate={{ scale:[1,1.2,1] }} transition={{ duration:0.5,repeat:Infinity,repeatDelay:1.3 }}
                className="text-7xl mb-4">{creatureEmoji}</motion.div>
              <h2 className="text-2xl font-bold text-white">{name}</h2>
              <p className="text-white/50 text-sm">Generation {gen}/{CHALLENGES.length}</p>
            </div>

            {/* Population bar */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-white/60 mb-2">
                <span>Population</span>
                <span className="font-bold text-white">{pop}</span>
              </div>
              <div className="h-4 rounded-full bg-white/10 overflow-hidden">
                <motion.div className="h-full rounded-full" animate={{ width:`${Math.min(pop,200)/2}%` }}
                  style={{ background:`linear-gradient(90deg,${K.teal},${K.purple})` }} />
              </div>
            </div>

            {/* Current event */}
            {current && (
              <motion.div key={current.gen} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }}
                className="p-5 rounded-2xl text-center" style={{ backgroundColor:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.1)" }}>
                <div className="text-4xl mb-2">{current.emoji}</div>
                <h3 className="font-bold text-white text-lg mb-1">{current.event}</h3>
                <p className="text-white/40 text-sm">
                  {CHALLENGES[current.gen-1]?.desc}
                </p>
                {current.good && <p className="text-green-400 text-xs mt-2">✓ {current.good} helped survive</p>}
                {current.bad  && <p className="text-red-400 text-xs mt-1">✗ {current.bad} was a disadvantage</p>}
                <div className="mt-3 font-bold text-lg" style={{ color: current.change >= 0 ? K.teal : "#ef4444" }}>
                  {current.change >= 0 ? `+${current.change}` : current.change} population
                </div>
              </motion.div>
            )}

            {/* Gen history */}
            <div className="flex gap-2 mt-6 justify-center">
              {history.map(h => (
                <div key={h.gen} className="flex flex-col items-center gap-1">
                  <div className="text-lg">{h.event}</div>
                  <div className="w-1 rounded-full" style={{ height:`${h.pop/3}px`, backgroundColor:K.teal, maxHeight:40 }} />
                  <div className="text-[10px] text-white/30">{h.pop}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── PHASE: RESULTS ── */}
        {phase === "results" && (
          <motion.div key="results" initial={{ opacity:0 }} animate={{ opacity:1 }}
            className="max-w-xl mx-auto px-6 py-10">
            <div className="text-center mb-8">
              <div className="text-7xl mb-3">{pop > 50 ? "🏆" : pop > 20 ? "😅" : "💀"}</div>
              <h2 className="text-3xl font-bold text-white">{name}</h2>
              <p className="text-white/50 mt-1">Survived {CHALLENGES.length} evolutionary events</p>
              <div className="text-4xl font-bold mt-3" style={{ color: pop > 50 ? K.teal : pop > 20 ? K.amber : "#ef4444" }}>
                Population: {pop}
              </div>
              <p className="text-white/40 text-sm mt-1">
                {pop > 100 ? "Dominant species! 🌍" : pop > 50 ? "Thriving! 🌿" : pop > 20 ? "Barely surviving... 😬" : "Near extinction! ☠️"}
              </p>
            </div>

            {/* Trait performance */}
            <div className="mb-6 p-4 rounded-2xl" style={{ backgroundColor:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)" }}>
              <p className="text-white/40 text-xs uppercase tracking-widest mb-3">Trait Performance</p>
              {traits.map(tid => {
                const t    = TRAITS.find(x=>x.id===tid);
                const helped = log.filter(l => l.good?.includes(t.label)).length;
                const hurt   = log.filter(l => l.bad?.includes(t.label)).length;
                return (
                  <div key={tid} className="flex items-center gap-3 mb-2">
                    <span className="text-xl w-8">{t.emoji}</span>
                    <span className="text-sm text-white flex-1">{t.label}</span>
                    <span className="text-green-400 text-xs">+{helped}</span>
                    <span className="text-red-400 text-xs">-{hurt}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3">
              <button onClick={() => { setPhase("build"); setTraits([]); }}
                className="flex-1 py-3 rounded-xl font-bold text-white text-sm"
                style={{ backgroundColor:K.teal }}>
                New Species 🧬
              </button>
              <button onClick={() => { setPhase("build"); }}
                className="flex-1 py-3 rounded-xl font-bold text-sm border border-white/20 text-white hover:bg-white/10 transition-all">
                Same Traits 🔄
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EvolutionGame;
