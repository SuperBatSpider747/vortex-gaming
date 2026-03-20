import { motion } from "framer-motion";
import { K, NAV_LINKS } from "./VortexData";
import { DuckSVG } from "./DuckSVG";

const FOOTER_COLS = [
  { title: "Explore", links: ["Home", "Videos", "Products", "Interact", "Community"] },
  { title: "Company", links: ["About", "Team", "Press", "Careers"] },
  { title: "Legal",   links: ["Privacy", "Terms", "Cookies", "Contact"] },
];

const Footer = ({ setPage }) => (
  <footer style={{ backgroundColor: K.navy }}>
    <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 grid grid-cols-2 md:grid-cols-5 gap-10">
      {/* Brand */}
      <div className="col-span-2 md:col-span-2">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
            style={{ backgroundColor: K.teal }}>🚀</div>
          <span className="font-bold text-white text-lg tracking-tight">vortex</span>
        </div>
        <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.38)" }}>
          Making the universe make sense — one animated video at a time.
        </p>
        <div className="flex items-end gap-2">
          <motion.div animate={{ rotate: [-5, 5, -5] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
            <DuckSVG size={48} mood="happy" />
          </motion.div>
          <span className="text-[11px] italic mb-3" style={{ color: "rgba(255,255,255,0.3)" }}>See you next time! 🦆</span>
        </div>
      </div>

      {/* Link columns */}
      {FOOTER_COLS.map((col, i) => (
        <div key={i}>
          <h4 className="text-[10px] font-bold uppercase tracking-widest mb-4" style={{ color: K.teal }}>
            {col.title}
          </h4>
          <ul className="flex flex-col gap-2.5">
            {col.links.map(l => (
              <li key={l}>
                <button onClick={() => NAV_LINKS.includes(l) && setPage(l)}
                  className="text-sm transition-colors text-left hover:text-white"
                  style={{ color: "rgba(255,255,255,0.38)" }}>
                  {l}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div className="border-t px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3"
      style={{ borderColor: "rgba(255,255,255,0.07)" }}>
      <p className="text-[11px] font-medium" style={{ color: "rgba(255,255,255,0.22)" }}>
        © 2026 Vortex · BMSCE Hackathon
      </p>
      <div className="flex gap-5">
        {["🐦 Twitter", "📺 YouTube", "📸 Instagram"].map(s => (
          <button key={s} className="text-[11px] font-medium hover:text-white transition-colors"
            style={{ color: "rgba(255,255,255,0.32)" }}>{s}</button>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
