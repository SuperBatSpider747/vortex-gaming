import { motion } from "framer-motion";

// ─── LeonSVG ──────────────────────────────────────────────────────────────────
export const LeonSVG = ({ size = 100 }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 80 110" overflow="visible">
    <ellipse cx="40" cy="106" rx="16" ry="4" fill="rgba(0,0,0,0.12)" />
    <rect x="24" y="84" width="14" height="18" rx="4" fill="#1a2a3a" />
    <rect x="42" y="84" width="14" height="18" rx="4" fill="#1a2a3a" />
    <ellipse cx="31" cy="102" rx="9" ry="5" fill="#111" />
    <ellipse cx="49" cy="102" rx="9" ry="5" fill="#111" />
    <rect x="16" y="48" width="48" height="40" rx="7" fill="#2d4a1e" />
    <rect x="20" y="54" width="13" height="7" rx="1" fill="#6aaa30" />
    <text x="21" y="60" fontSize="4" fill="#1a2e0a" fontWeight="bold">S.T.A.R</text>
    <rect x="29" y="46" width="22" height="11" rx="4" fill="#111827" />
    <rect x="4"  y="50" width="14" height="32" rx="6" fill="#2d4a1e" />
    <rect x="62" y="50" width="14" height="32" rx="6" fill="#2d4a1e" />
    <ellipse cx="11" cy="84" rx="7" ry="6" fill="#f5c8a0" />
    <ellipse cx="69" cy="84" rx="7" ry="6" fill="#f5c8a0" />
    <rect x="63" y="80" width="15" height="7" rx="2" fill="#222" />
    <rect x="72" y="84" width="4"  height="11" rx="1" fill="#333" />
    <rect x="32" y="32" width="16" height="17" rx="5" fill="#f5c8a0" />
    {/* Head */}
    <ellipse cx="40" cy="26" rx="19" ry="21" fill="#f5c8a0" />
    {/* Hair — solid chunky bush */}
    <path d="M15,26 Q14,2 40,1 Q66,2 65,26 Q62,12 40,10 Q18,12 15,26Z" fill="#b07808" />
    <path d="M17,27 Q16,4 40,3 Q64,4 63,27 Q60,14 40,12 Q20,14 17,27Z" fill="#f5c010" />
    <path d="M22,20 Q22,6 40,5 Q58,6 58,20 Q55,10 40,9 Q25,10 22,20Z" fill="#ffd830" />
    <ellipse cx="36" cy="10" rx="7" ry="4" fill="#fff176" opacity="0.45" />
    {/* Face */}
    <circle cx="33" cy="25" r="5.5" fill="white" />
    <circle cx="47" cy="25" r="5.5" fill="white" />
    <circle cx="34" cy="26" r="3"   fill="#4a7ab0" />
    <circle cx="48" cy="26" r="3"   fill="#4a7ab0" />
    <circle cx="34" cy="25.5" r="1.5" fill="#111" />
    <circle cx="48" cy="25.5" r="1.5" fill="#111" />
    <circle cx="33" cy="24" r="1" fill="white" />
    <circle cx="47" cy="24" r="1" fill="white" />
    <path d="M27,19 Q31,17 36,19" stroke="#96700a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M44,19 Q49,17 53,19" stroke="#96700a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <ellipse cx="40" cy="31" rx="2.5" ry="2" fill="#e0a070" />
    <path d="M35,37 Q40,41 45,37" stroke="#b07050" strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </svg>
);

// ─── SpaceMarineSVG ───────────────────────────────────────────────────────────
export const SpaceMarineSVG = ({ size = 100 }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 80 104">
    <ellipse cx="40" cy="100" rx="20" ry="5" fill="rgba(0,0,0,0.15)" />
    <rect x="18" y="72" width="18" height="24" rx="4" fill="#1c3a6e" />
    <rect x="44" y="72" width="18" height="24" rx="4" fill="#1c3a6e" />
    <ellipse cx="27" cy="82" rx="7" ry="5" fill="#2a5298" />
    <ellipse cx="53" cy="82" rx="7" ry="5" fill="#2a5298" />
    <ellipse cx="27" cy="96" rx="9" ry="5" fill="#0f2040" />
    <ellipse cx="53" cy="96" rx="9" ry="5" fill="#0f2040" />
    <rect x="14" y="40" width="52" height="36" rx="8" fill="#1c3a6e" />
    <circle cx="40" cy="56" r="9" fill="#2a5298" />
    <text x="35" y="61" fontSize="10" fill="#f0c040" fontWeight="bold">Ω</text>
    <rect x="16" y="44" width="8" height="3" rx="1" fill="#0f2040" />
    <rect x="16" y="50" width="8" height="3" rx="1" fill="#0f2040" />
    <rect x="56" y="44" width="8" height="3" rx="1" fill="#0f2040" />
    <rect x="56" y="50" width="8" height="3" rx="1" fill="#0f2040" />
    <ellipse cx="10" cy="46" rx="12" ry="10" fill="#2a5298" />
    <ellipse cx="70" cy="46" rx="12" ry="10" fill="#2a5298" />
    <ellipse cx="10" cy="44" rx="10" ry="7"  fill="#3a6ec8" />
    <ellipse cx="70" cy="44" rx="10" ry="7"  fill="#3a6ec8" />
    <rect x="30" y="38" width="20" height="14" rx="4" fill="#0f2040" />
    <rect x="33" y="40" width="4"  height="10" rx="1" fill="#2ec4b6" />
    <rect x="43" y="40" width="4"  height="10" rx="1" fill="#2ec4b6" />
    <rect x="2"  y="46" width="14" height="24" rx="5" fill="#1c3a6e" />
    <rect x="64" y="46" width="14" height="24" rx="5" fill="#1c3a6e" />
    <ellipse cx="9"  cy="72" rx="7" ry="5" fill="#0f2040" />
    <ellipse cx="71" cy="72" rx="7" ry="5" fill="#0f2040" />
    <rect x="62" y="65" width="20" height="8" rx="2" fill="#1a1a1a" />
    <rect x="78" y="67" width="4"  height="12" rx="1" fill="#333" />
    <rect x="62" y="63" width="8"  height="4"  rx="1" fill="#2a2a2a" />
    <ellipse cx="40" cy="28" rx="19" ry="18" fill="#1c3a6e" />
    <rect x="34" y="10" width="12" height="8" rx="2" fill="#2a5298" />
    <rect x="26" y="24" width="28" height="10" rx="3" fill="#0f2040" />
    <rect x="36" y="18" width="8"  height="18" rx="2" fill="#0f2040" />
    <rect x="28" y="26" width="24" height="6"  rx="2" fill="#f59e0b" opacity="0.9" />
    <rect x="37" y="20" width="6"  height="14" rx="1" fill="#f59e0b" opacity="0.7" />
    <ellipse cx="29" cy="33" rx="4" ry="3" fill="#0f2040" />
    <ellipse cx="51" cy="33" rx="4" ry="3" fill="#0f2040" />
  </svg>
);

// ─── TransformerSVG ───────────────────────────────────────────────────────────
export const TransformerSVG = ({ size = 100 }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 80 104">
    <ellipse cx="40" cy="100" rx="18" ry="5" fill="rgba(0,0,0,0.15)" />
    <rect x="20" y="76" width="16" height="22" rx="3" fill="#c0392b" />
    <rect x="44" y="76" width="16" height="22" rx="3" fill="#c0392b" />
    <circle cx="28" cy="92" r="5" fill="#1a1a1a" /><circle cx="52" cy="92" r="5" fill="#1a1a1a" />
    <circle cx="28" cy="92" r="2" fill="#555"    /><circle cx="52" cy="92" r="2" fill="#555" />
    <rect x="22" y="68" width="36" height="12" rx="4" fill="#1a1a2e" />
    <polygon points="40,70 44,76 36,76" fill="#e74c3c" />
    <text x="36" y="75" fontSize="5" fill="white" fontWeight="bold">A</text>
    <rect x="12" y="40" width="56" height="32" rx="6" fill="#e74c3c" />
    <rect x="18" y="42" width="44" height="20" rx="4" fill="#87ceeb" opacity="0.8" />
    <line x1="40" y1="42" x2="40" y2="62" stroke="rgba(0,0,0,0.2)" strokeWidth="1" />
    <rect x="14" y="64" width="10" height="4" rx="1" fill="#c0392b" />
    <rect x="56" y="64" width="10" height="4" rx="1" fill="#c0392b" />
    <circle cx="40" cy="52" r="6" fill="#2ec4b6" />
    <circle cx="40" cy="52" r="3" fill="white" />
    <circle cx="40" cy="52" r="1.5" fill="#2ec4b6" />
    <rect x="0"  y="38" width="14" height="30" rx="4" fill="#e74c3c" />
    <rect x="66" y="38" width="14" height="30" rx="4" fill="#e74c3c" />
    <rect x="2"  y="62" width="10" height="14" rx="3" fill="#c0392b" />
    <rect x="68" y="62" width="10" height="14" rx="3" fill="#c0392b" />
    <ellipse cx="7"  cy="77" rx="6" ry="5" fill="#1a1a1a" />
    <ellipse cx="73" cy="77" rx="6" ry="5" fill="#1a1a1a" />
    <circle cx="7"  cy="77" r="3" fill="#f59e0b" opacity="0.8" />
    <circle cx="73" cy="77" r="3" fill="#f59e0b" opacity="0.8" />
    <rect x="6"  y="34" width="16" height="8" rx="3" fill="#c0392b" />
    <rect x="58" y="34" width="16" height="8" rx="3" fill="#c0392b" />
    <rect x="26" y="16" width="28" height="28" rx="6" fill="#c0392b" />
    <rect x="28" y="20" width="24" height="20" rx="4" fill="#1a1a2e" />
    <rect x="30" y="23" width="20" height="7"  rx="3" fill="#2ec4b6" />
    <circle cx="35" cy="26" r="2.5" fill="white" opacity="0.6" />
    <circle cx="45" cy="26" r="2.5" fill="white" opacity="0.6" />
    <rect x="31" y="33" width="18" height="4" rx="2" fill="#333" />
    <rect x="33" y="34" width="2" height="2" fill="#555" />
    <rect x="37" y="34" width="2" height="2" fill="#555" />
    <rect x="41" y="34" width="2" height="2" fill="#555" />
    <rect x="45" y="34" width="2" height="2" fill="#555" />
    <line x1="40" y1="16" x2="40" y2="8" stroke="#c0392b" strokeWidth="2" />
    <circle cx="40" cy="7" r="3" fill="#f59e0b" />
    <rect x="24" y="14" width="6" height="14" rx="2" fill="#c0392b" transform="rotate(-10,27,21)" />
    <rect x="50" y="14" width="6" height="14" rx="2" fill="#c0392b" transform="rotate(10,53,21)" />
  </svg>
);

// ─── CharacterCard ─────────────────────────────────────────────────────────────
export const CharacterCard = ({ children, name, quote, game, accentColor, bg }) => (
  <motion.div
    whileHover={{ y: -6, boxShadow: `0 20px 40px ${accentColor}33` }}
    className="rounded-2xl overflow-hidden bg-white relative"
    style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.08)", border: `1px solid ${accentColor}30` }}
  >
    <div className="h-48 flex items-end justify-center pb-4 relative overflow-hidden"
      style={{ background: `linear-gradient(160deg, ${bg} 0%, ${accentColor}40 100%)` }}>
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: `repeating-linear-gradient(0deg,${accentColor} 0px,${accentColor} 1px,transparent 1px,transparent 32px),repeating-linear-gradient(90deg,${accentColor} 0px,${accentColor} 1px,transparent 1px,transparent 32px)` }} />
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}>
        {children}
      </motion.div>
    </div>
    <div className="p-5">
      <div className="flex items-center gap-2 mb-1">
        <span className="font-bold text-lg text-gray-900">{name}</span>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
          style={{ backgroundColor: accentColor }}>{game}</span>
      </div>
      <p className="text-gray-500 text-sm italic leading-relaxed">"{quote}"</p>
    </div>
  </motion.div>
);
