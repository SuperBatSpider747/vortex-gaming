import { motion } from "framer-motion";

// ─── Chip — coloured pill badge ───────────────────────────────────────────────
export const Chip = ({ label, color }) => (
  <span
    className="inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full"
    style={{ color, backgroundColor: color + "18" }}
  >
    {label}
  </span>
);

// ─── IlluCard — animated floating emoji card ──────────────────────────────────
export const IlluCard = ({ item, onClick, showMeta }) => (
  <motion.div
    whileHover={{ y: -5, boxShadow: "0 16px 40px rgba(0,0,0,0.10)" }}
    onClick={onClick}
    className="rounded-2xl overflow-hidden cursor-pointer bg-white"
    style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f0f0ee" }}
  >
    <div
      className="h-44 flex items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: item.bg }}
    >
      <motion.span
        animate={{ y: [0, -10, 0], rotate: [0, 3, -3, 0] }}
        transition={{ repeat: Infinity, duration: 3.5 + item.id * 0.4, ease: "easeInOut" }}
        className="text-8xl select-none"
      >
        {item.emoji}
      </motion.span>
    </div>
    <div className="p-5">
      <Chip label={item.tag} color={item.color} />
      <h3 className="font-semibold text-[15px] mt-2 leading-snug text-gray-900">
        {item.title || item.name}
      </h3>
      <p className="text-gray-500 text-sm mt-1 leading-relaxed">{item.desc}</p>
      {showMeta && (
        <div className="flex gap-2 mt-3 text-xs text-gray-400 font-medium">
          <span>▶ {item.duration}</span>
          <span>·</span>
          <span>{item.views} views</span>
        </div>
      )}
    </div>
  </motion.div>
);
