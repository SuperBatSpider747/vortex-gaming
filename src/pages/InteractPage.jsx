import { useState } from "react";
import { motion } from "framer-motion";
import { K, INTERACT_ITEMS } from "../components/VortexData";
import { SpaceMarineSVG } from "../components/Characters";
import { DuckGuide } from "../components/DuckSVG";
import ScaleGame      from "./games/ScaleGame";
import CellDefenseGame from "./games/CellDefenseGame";
import SolarSystemGame from "./games/SolarSystemGame";
import EvolutionGame  from "./games/EvolutionGame";

const GAME_MAP = {
  Scale:       ScaleGame,
  CellDefense: CellDefenseGame,
  SolarSystem: SolarSystemGame,
  Evolution:   EvolutionGame,
};

const InteractPage = () => {
  const [activeGame, setActiveGame] = useState(null);

  // If a game is active, render it full screen with a back callback
  if (activeGame) {
    const GameComponent = GAME_MAP[activeGame];
    return <GameComponent onBack={() => setActiveGame(null)} />;
  }

  return (
    <div style={{ backgroundColor: K.bg, minHeight: "100vh" }}>

      {/* Header */}
      <div className="py-16 px-6" style={{ backgroundColor: "#052e16" }}>
        <div className="max-w-5xl mx-auto flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: K.teal }}>Interactive Labs</p>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-none">Play Science</h1>
            <p className="mt-4 text-green-100/50 text-lg">Science you can touch, drag, click, and break.</p>
          </div>
          <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="hidden md:flex flex-col items-center">
            <SpaceMarineSVG size={88} />
            <span className="text-green-200/50 text-[11px] mt-1 font-semibold italic">"The lab is protected."</span>
          </motion.div>
        </div>
      </div>

      {/* Game cards */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-6">
          {INTERACT_ITEMS.map((item, i) => (
            <motion.div key={item.id}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6, boxShadow: `0 20px 40px ${item.color}33` }}
              onClick={() => setActiveGame(item.game)}
              className="rounded-2xl overflow-hidden cursor-pointer"
              style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.08)", border: `1px solid ${item.color}25` }}>

              {/* Top band */}
              <div className="h-36 flex items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: item.bg }}>
                <motion.span animate={{ y:[0,-10,0], rotate:[0,5,-5,0] }}
                  transition={{ repeat:Infinity, duration:3+i*0.5, ease:"easeInOut" }}
                  className="text-7xl select-none">{item.emoji}</motion.span>
                {/* Play button overlay */}
                <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-all flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl opacity-0 hover:opacity-100 transition-opacity bg-white/20 backdrop-blur-sm">▶</div>
                </div>
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
                  style={{ backgroundColor: item.color }}>{item.tag}</div>
              </div>

              {/* Info */}
              <div className="p-5 bg-white">
                <h3 className="font-bold text-lg text-gray-900">{item.title}</h3>
                <p className="text-gray-500 text-sm mt-1 leading-relaxed">{item.desc}</p>
                <motion.button whileTap={{ scale: 0.97 }}
                  className="mt-4 w-full py-2.5 rounded-xl text-white text-sm font-bold transition-all"
                  style={{ backgroundColor: item.color }}>
                  Play Now →
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <DuckGuide message="The Space Marine says: click to play! 🎮" mood="excited" bgColor="#052e16" />
    </div>
  );
};

export default InteractPage;
