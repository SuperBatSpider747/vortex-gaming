import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { K } from "./VortexData";

// ─── DuckSVG ──────────────────────────────────────────────────────────────────
export const DuckSVG = ({ mood = "happy", size = 80, flip = false }) => {
  const body = "#f5c842", dark = "#d4a017", beak = "#e8722a",
        ew = "#fff", pupil = "#1a1a2e", wing = "#e8b820", blush = "#f08060";

  const brow = mood === "worried"
    ? <path d="M -5,-4 Q 0,-8 5,-4" stroke={pupil} strokeWidth="1.5" fill="none" />
    : mood === "excited"
    ? <path d="M -5,-6 Q 0,-2 5,-6" stroke={pupil} strokeWidth="1.5" fill="none" />
    : null;

  return (
    <svg width={size} height={size} viewBox="0 0 80 80"
      style={{ transform: flip ? "scaleX(-1)" : "none", overflow: "visible" }}>
      <ellipse cx="40" cy="75" rx="18" ry="4" fill="rgba(0,0,0,0.1)" />
      <ellipse cx="40" cy="56" rx="20" ry="16" fill={body} />
      <ellipse cx="52" cy="58" rx="10" ry="7" fill={wing} transform="rotate(-15,52,58)" />
      <rect x="33" y="36" width="14" height="14" rx="5" fill={body} />
      <circle cx="40" cy="30" r="16" fill={body} />
      <rect x="26" y="20" width="28" height="6" rx="3" fill={dark} />
      <ellipse cx="55" cy="18" rx="4" ry="6" fill={dark} transform="rotate(20,55,18)" />
      <ellipse cx="25" cy="18" rx="4" ry="6" fill={dark} transform="rotate(-20,25,18)" />
      <circle cx="34" cy="29" r="6" fill={ew} /><circle cx="46" cy="29" r="6" fill={ew} />
      <circle cx={mood === "worried" ? 33 : 35} cy="30" r="3" fill={pupil} />
      <circle cx={mood === "worried" ? 45 : 47} cy="30" r="3" fill={pupil} />
      <circle cx="36" cy="28" r="1.2" fill={ew} /><circle cx="48" cy="28" r="1.2" fill={ew} />
      {brow && <><g transform="translate(34,27)">{brow}</g><g transform="translate(46,27)">{brow}</g></>}
      <ellipse cx="40" cy="38" rx="7" ry="4" fill={beak} />
      <line x1="33" y1="38" x2="47" y2="38" stroke={dark} strokeWidth="1" />
      {mood === "happy" && <>
        <ellipse cx="28" cy="33" rx="4" ry="2.5" fill={blush} opacity="0.5" />
        <ellipse cx="52" cy="33" rx="4" ry="2.5" fill={blush} opacity="0.5" />
      </>}
      <ellipse cx="33" cy="71" rx="6" ry="3" fill={beak} />
      <ellipse cx="47" cy="71" rx="6" ry="3" fill={beak} />
    </svg>
  );
};

// ─── DuckWithSign ─────────────────────────────────────────────────────────────
export const DuckWithSign = ({ message, bgColor = K.teal, mood = "happy", size = 120 }) => {
  const words = message.split(" ");
  const mid = Math.ceil(words.length / 2);
  const line1 = words.slice(0, mid).join(" ");
  const line2 = words.slice(mid).join(" ");

  return (
    <motion.svg
      width={size} height={size * 1.5}
      viewBox="0 0 140 210"
      animate={{ y: [0, -8, 0] }}
      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      style={{ overflow: "visible" }}
    >
      {/* Pole */}
      <rect x="68" y="10" width="4" height="80" rx="2" fill="#8B6914" />
      {/* Sign board */}
      <rect x="22" y="8" width="96" height="52" rx="8" fill={bgColor} />
      <rect x="22" y="8" width="96" height="52" rx="8" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="3" />
      <rect x="26" y="12" width="88" height="44" rx="6" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
      <text x="70" y={line2 ? "32" : "38"} textAnchor="middle" fontSize="11" fontWeight="bold" fill="white"
        style={{ fontFamily: "system-ui, sans-serif" }}>{line1}</text>
      {line2 && <text x="70" y="50" textAnchor="middle" fontSize="11" fontWeight="bold" fill="white"
        style={{ fontFamily: "system-ui, sans-serif" }}>{line2}</text>}
      <circle cx="35" cy="16" r="3" fill="rgba(255,255,255,0.5)" />
      <circle cx="105" cy="16" r="3" fill="rgba(255,255,255,0.5)" />
      {/* Duck body */}
      <ellipse cx="70" cy="205" rx="22" ry="5" fill="rgba(0,0,0,0.1)" />
      <ellipse cx="70" cy="178" rx="26" ry="20" fill="#f5c842" />
      <path d="M44,168 Q30,140 48,128 Q58,135 60,155Z" fill="#e8b820" />
      <path d="M96,168 Q110,140 92,128 Q82,135 80,155Z" fill="#e8b820" />
      <rect x="62" y="148" width="16" height="18" rx="6" fill="#f5c842" />
      <circle cx="70" cy="140" r="22" fill="#f5c842" />
      <rect x="52" y="126" width="36" height="7" rx="3.5" fill="#d4a017" />
      <ellipse cx="88" cy="122" rx="5" ry="7" fill="#d4a017" transform="rotate(20,88,122)" />
      <ellipse cx="52" cy="122" rx="5" ry="7" fill="#d4a017" transform="rotate(-20,52,122)" />
      <circle cx="62" cy="138" r="7" fill="white" />
      <circle cx="78" cy="138" r="7" fill="white" />
      <circle cx={mood === "worried" ? 61 : 63} cy="139" r="4" fill="#1a1a2e" />
      <circle cx={mood === "worried" ? 77 : 79} cy="139" r="4" fill="#1a1a2e" />
      <circle cx="64" cy="136" r="1.5" fill="white" />
      <circle cx="80" cy="136" r="1.5" fill="white" />
      {mood === "excited" && <>
        <path d="M57,130 Q62,126 67,130" stroke="#1a1a2e" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M73,130 Q78,126 83,130" stroke="#1a1a2e" strokeWidth="2" fill="none" strokeLinecap="round" />
      </>}
      {mood === "worried" && <>
        <path d="M57,132 Q62,128 67,132" stroke="#1a1a2e" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M73,132 Q78,128 83,132" stroke="#1a1a2e" strokeWidth="2" fill="none" strokeLinecap="round" />
      </>}
      <ellipse cx="70" cy="150" rx="9" ry="5" fill="#e8722a" />
      <line x1="61" y1="150" x2="79" y2="150" stroke="#d4a017" strokeWidth="1.5" />
      {mood === "happy" && <>
        <ellipse cx="56" cy="144" rx="5" ry="3" fill="#f08060" opacity="0.5" />
        <ellipse cx="84" cy="144" rx="5" ry="3" fill="#f08060" opacity="0.5" />
      </>}
      <ellipse cx="60" cy="198" rx="9" ry="4" fill="#e8722a" />
      <ellipse cx="80" cy="198" rx="9" ry="4" fill="#e8722a" />
      <ellipse cx="52" cy="130" rx="5" ry="4" fill="#e8722a" />
      <ellipse cx="88" cy="130" rx="5" ry="4" fill="#e8722a" />
    </motion.svg>
  );
};

// ─── DuckGuide — floating tooltip duck ───────────────────────────────────────
export const DuckGuide = ({ message, mood = "happy", position = "bottom-right", bgColor = K.teal }) => {
  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.8 }} transition={{ type: "spring", stiffness: 200 }}
          className="fixed z-[150] flex items-end gap-3"
          style={{ bottom: 32, ...(position === "bottom-left" ? { left: 32 } : { right: 32 }) }}
        >
          <div className="relative max-w-[180px] mb-3">
            <div className="rounded-2xl rounded-br-sm p-3 shadow-xl text-sm font-semibold leading-snug text-white"
              style={{ backgroundColor: bgColor, border: "2px solid rgba(0,0,0,0.1)" }}>
              {message}
            </div>
            <div className="absolute -bottom-2 right-3 w-0 h-0"
              style={{ borderLeft: "8px solid transparent", borderTop: `10px solid ${bgColor}` }} />
            <button onClick={() => setDismissed(true)}
              className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-white text-gray-500 text-[10px] font-bold flex items-center justify-center shadow hover:bg-gray-100 transition-all">
              ✕
            </button>
          </div>
          <motion.div animate={{ rotate: [-3, 3, -3] }} transition={{ repeat: Infinity, duration: 2 }}>
            <DuckSVG size={72} mood={mood} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ─── DuckSquad — three bouncing ducks ────────────────────────────────────────
export const DuckSquad = () => (
  <div className="flex items-end gap-2 justify-center">
    {[
      { mood: "happy",   delay: 0,   msg: "🔬 Science!" },
      { mood: "excited", delay: 0.2, msg: "🚀 Let's go!" },
      { mood: "happy",   delay: 0.4, msg: "🌌 Explore!" },
    ].map((d, i) => (
      <motion.div key={i} animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, delay: d.delay, ease: "easeInOut" }}>
        <div className="flex flex-col items-center gap-1">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
            style={{ backgroundColor: K.teal }}>{d.msg}</span>
          <DuckSVG size={52} mood={d.mood} flip={i === 2} />
        </div>
      </motion.div>
    ))}
  </div>
);
