import { motion } from "framer-motion";
import { K, VIDEOS, INTERACT_ITEMS } from "../components/VortexData";
import { DuckSVG, DuckWithSign, DuckGuide, DuckSquad } from "../components/DuckSVG";
import { LeonSVG, SpaceMarineSVG, TransformerSVG, CharacterCard } from "../components/Characters";
import { IlluCard } from "../components/Primitives";

const STATS = [
  { n: "12M+", label: "Subscribers" },
  { n: "200+", label: "Videos" },
  { n: "180+", label: "Countries" },
  { n: "4.8★", label: "Rating" },
];

const PILLARS = [
  { msg: "Outreach is our superpower! 📡", title: "OUTREACH",              desc: "25+ million people, 9 languages, 180 countries.",                   mood: "happy" },
  { msg: "We check our facts! 🔬",         title: "SCIENTIFICALLY PROVEN", desc: "All videos based on scientific papers, reviewed by experts.",        mood: "excited" },
  { msg: "Team up with us! 🤝",            title: "ENRICHING COOPERATION", desc: "Become a credited sponsor by supporting our production.",             mood: "happy" },
];

const HomePage = ({ setPage }) => (
  <div style={{ backgroundColor: K.bg }}>

    {/* ── HERO ── */}
    <section className="relative overflow-hidden flex items-center min-h-[92vh]"
      style={{ background: "linear-gradient(135deg,#0f1b35 0%,#1b2a4a 55%,#0d2236 100%)" }}>
      <div className="absolute rounded-full blur-[120px] opacity-25 pointer-events-none"
        style={{ width: 560, height: 560, background: K.teal, top: "-8%", right: "-4%" }} />
      <div className="absolute rounded-full blur-[100px] opacity-15 pointer-events-none"
        style={{ width: 380, height: 380, background: K.purple, bottom: "5%", left: "3%" }} />
      {[...Array(14)].map((_, i) => (
        <motion.div key={i} className="absolute rounded-full pointer-events-none"
          style={{ width: Math.random() * 5 + 2, height: Math.random() * 5 + 2, backgroundColor: [K.teal, K.amber, "#fff"][i % 3], top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, opacity: 0.35 }}
          animate={{ y: [0, -28, 0], opacity: [0.15, 0.55, 0.15] }}
          transition={{ duration: 4 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 5, ease: "easeInOut" }} />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full py-24 grid md:grid-cols-2 gap-16 items-center">
        {/* Left — copy */}
        <div>
          <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-block text-xs font-bold uppercase tracking-[0.22em] px-3 py-1.5 rounded-full mb-6"
            style={{ backgroundColor: K.teal + "22", color: K.teal }}>
            Science · Animation · Wonder
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-[68px] font-bold text-white leading-[1.06] tracking-tight">
            Make science<br /><span style={{ color: K.teal }}>unforgettable.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="mt-6 text-[17px] leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
            Animated videos, interactive science, and merch for the curious mind.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-3 mt-9">
            <button onClick={() => setPage("Videos")}
              className="flex items-center gap-2 text-sm font-semibold px-6 py-2.5 rounded-full text-white hover:opacity-90 transition-all"
              style={{ backgroundColor: K.teal }}>Watch Videos ▶</button>
            <button onClick={() => setPage("Products")}
              className="flex items-center gap-2 text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-white/10 transition-all"
              style={{ color: "white", border: "1.5px solid rgba(255,255,255,0.2)" }}>Visit Shop →</button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            className="grid grid-cols-4 gap-4 mt-12 pt-8 border-t" style={{ borderColor: "rgba(255,255,255,0.09)" }}>
            {STATS.map((s, i) => (
              <div key={i}>
                <div className="text-2xl font-bold text-white">{s.n}</div>
                <div className="text-[11px] font-medium mt-0.5" style={{ color: "rgba(255,255,255,0.38)" }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — portal + duck squad */}
        <motion.div initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.55 }} className="flex flex-col items-center gap-6">
          <div className="relative w-[300px] h-[300px] flex items-center justify-center">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full" style={{ border: `2px dashed ${K.teal}60` }} />
            <motion.div animate={{ rotate: -360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="absolute rounded-full" style={{ inset: "28px", border: "1px dashed rgba(255,255,255,0.12)" }} />
            <div className="relative flex items-center justify-center rounded-full"
              style={{ width: "64%", height: "64%", backgroundColor: "#0b347a" }}>
              <div className="absolute rounded-full" style={{ inset: "14%", backgroundColor: "#1558c0" }} />
              <div className="absolute rounded-full" style={{ inset: "28%", backgroundColor: "#2272e8" }} />
              <motion.div animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                className="relative z-10 flex items-center justify-center rounded-full"
                style={{ width: 56, height: 56, backgroundColor: "white", boxShadow: `0 0 28px ${K.teal}55` }}>
                <span className="text-2xl">🚀</span>
              </motion.div>
            </div>
            <motion.div className="absolute inset-0" animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
                style={{ backgroundColor: K.teal }} />
            </motion.div>
          </div>
          <DuckSquad />
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 72" className="w-full block">
          <path fill={K.bg} d="M0,36 Q360,72 720,36 T1440,36 L1440,72 L0,72 Z" />
        </svg>
      </div>
    </section>

    {/* ── WHAT WE DO ── */}
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <p className="text-xs font-bold tracking-[0.22em] uppercase mb-4" style={{ color: K.teal }}>What We Do</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900 tracking-tight">
            We tell stories that<br />change the world
          </h2>
          <p className="mt-5 text-[16px] text-gray-500 leading-relaxed">
            From black holes to immune cells — a Vortex video makes science impossible to ignore.
          </p>
          <button onClick={() => setPage("Videos")}
            className="mt-7 text-sm font-semibold px-6 py-2.5 rounded-full text-white hover:opacity-90 transition-all"
            style={{ backgroundColor: K.navy }}>Browse Videos →</button>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className="grid grid-cols-2 gap-4">
          {[
            { emoji: "🎨", title: "Beautiful Animation", desc: "Every frame hand-crafted to explain complex ideas visually." },
            { emoji: "🔬", title: "Science Verified",    desc: "All content reviewed by domain experts before publishing." },
            { emoji: "🌍", title: "25M+ Reached",        desc: "Millions of curious minds across 9 languages." },
            { emoji: "🎮", title: "Interactive Labs",    desc: "Hands-on science simulations you can play with." },
          ].map((f, i) => (
            <motion.div key={i} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white"
              style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)", border: "1px solid #f0f0ee" }}>
              <div className="text-3xl mb-3">{f.emoji}</div>
              <div className="font-semibold text-sm text-gray-900">{f.title}</div>
              <div className="text-xs text-gray-500 mt-1 leading-relaxed">{f.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* ── MEET THE CREW ── */}
    <section className="py-20 px-6" style={{ backgroundColor: "#0f1b35" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-[0.22em] uppercase mb-3" style={{ color: K.teal }}>Your Guides</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Meet the Crew</h2>
          <p className="mt-3 text-white/50 text-[16px]">They crossed universes to bring you science.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <CharacterCard name="The Ducks" quote="Quack. That means 'watch the video.'" game="Kurzgesagt" accentColor={K.teal} bg="#e0faf8">
            <div className="flex gap-1 pb-2"><DuckSVG size={60} mood="happy" /><DuckSVG size={60} mood="excited" flip /></div>
          </CharacterCard>
          <CharacterCard name="Leon S. Kennedy" quote="The hair is real. The science is realer." game="Resident Evil" accentColor="#2d6e1f" bg="#d4f0c4">
            <LeonSVG size={90} />
          </CharacterCard>
          <CharacterCard name="Brother Maximus" quote="For the Emperor — and for astrophysics." game="Warhammer 40K" accentColor="#1c3a6e" bg="#c8d8f0">
            <SpaceMarineSVG size={85} />
          </CharacterCard>
          <CharacterCard name="Sciencemus Prime" quote="Science. Roll out." game="Transformers" accentColor="#c0392b" bg="#fddede">
            <TransformerSVG size={85} />
          </CharacterCard>
        </div>
      </div>
    </section>

    {/* ── LATEST VIDEOS ── */}
    <section className="py-20 px-6" style={{ backgroundColor: "#f5f0ff" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] uppercase mb-2" style={{ color: K.purple }}>Latest Videos</p>
            <h2 className="text-4xl font-bold text-gray-900 tracking-tight">Animated science</h2>
          </div>
          <button onClick={() => setPage("Videos")}
            className="hidden md:block text-sm font-semibold px-5 py-2 rounded-full border hover:bg-purple-50 transition-all"
            style={{ borderColor: K.purple, color: K.purple }}>See all →</button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {VIDEOS.slice(0, 3).map((v, i) => (
            <motion.div key={v.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <IlluCard item={v} showMeta />
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ── THREE PILLARS ── */}
    <section className="py-20 px-6 text-white" style={{ backgroundColor: "#0e7490" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {PILLARS.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.12 }}
              className="flex flex-col items-center gap-4">
              <DuckWithSign message={p.msg} bgColor="#0a5468" size={80} mood={p.mood} />
              <div className="text-center">
                <h3 className="font-bold text-xs tracking-widest uppercase mb-2 text-white/70">{p.title}</h3>
                <p className="text-white/60 text-[15px] leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ── INTERACTIVE ── */}
    <section className="py-20 px-6" style={{ backgroundColor: K.bg }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] uppercase mb-2" style={{ color: K.teal }}>Interactive Labs</p>
            <h2 className="text-4xl font-bold text-gray-900 tracking-tight">Science you can play</h2>
          </div>
          <button onClick={() => setPage("Interact")}
            className="hidden md:block text-sm font-semibold px-5 py-2 rounded-full border hover:bg-teal-50 transition-all"
            style={{ borderColor: K.teal, color: K.teal }}>Play free →</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {INTERACT_ITEMS.map((item, i) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <IlluCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="py-24 px-6 text-center" style={{ backgroundColor: K.navy }}>
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="flex justify-center gap-4 mb-8">
          {[{ msg: "Join us!", mood: "happy" }, { msg: "It's free!", mood: "excited" }, { msg: "Do it!", mood: "happy" }]
            .map((d, i) => (
              <motion.div key={i} animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, delay: i * 0.25, ease: "easeInOut" }}
                className="flex flex-col items-center gap-1">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: K.teal }}>{d.msg}</span>
                <DuckSVG size={44} mood={d.mood} flip={i === 2} />
              </motion.div>
            ))}
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          Together, we can make<br />science unforgettable.
        </h2>
        <p className="mt-5 max-w-md mx-auto text-[16px] leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
          12 million curious minds already inside.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <button onClick={() => setPage("Community")}
            className="text-sm font-semibold px-7 py-3 rounded-full text-white hover:opacity-90 transition-all"
            style={{ backgroundColor: K.teal }}>Explore Community</button>
          <button onClick={() => setPage("Products")}
            className="text-sm font-semibold px-7 py-3 rounded-full hover:bg-white/10 transition-all"
            style={{ color: "white", border: "1.5px solid rgba(255,255,255,0.25)" }}>Visit the Shop</button>
        </div>
      </motion.div>
    </section>

    <DuckGuide message="Psst! Click a video card to watch it 🎬" mood="happy" bgColor={K.teal} />
  </div>
);

export default HomePage;
