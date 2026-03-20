import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { K } from "../components/VortexData";
import { LeonSVG } from "../components/Characters";
import { Chip, IlluCard } from "../components/Primitives";
import { DuckGuide } from "../components/DuckSVG";
import { supabase } from "../lib/supabase";

const TAGS = ["All", "Space", "Biology", "Cosmology", "Astrophysics"];

// Extract YouTube video ID from URL
const getYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(/(?:v=|youtu\.be\/)([^&\n?#]+)/);
  return match ? match[1] : null;
};

const VideosPage = () => {
  const [filter,  setFilter]  = useState("All");
  const [modal,   setModal]   = useState(null);
  const [videos,  setVideos]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("videos")
        .select("*")
        .order("id");
      if (error) console.error("Videos fetch error:", error.message);
      else setVideos(data.map(v => ({ ...v, desc: v.description })));
      setLoading(false);
    };
    fetchVideos();
  }, []);

  const filtered = filter === "All" ? videos : videos.filter(v => v.tag === filter);

  return (
    <div style={{ backgroundColor: K.bg, minHeight: "100vh" }}>

      {/* Header + filter tabs */}
      <div className="px-6 pt-16 pb-8" style={{ backgroundColor: "#0e7490" }}>
        <div className="max-w-5xl mx-auto flex items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase mb-3 text-white/50">All Videos</p>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-none">Watch & Learn</h1>
            <p className="mt-4 text-white/55 text-lg">Science animated with obsessive love and detail.</p>
          </div>
          <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="hidden md:flex flex-col items-center">
            <LeonSVG size={90} />
            <span className="text-white/60 text-[11px] mt-1 font-semibold italic">"Hair on point. Science on point."</span>
          </motion.div>
        </div>
        <div className="max-w-7xl mx-auto flex gap-2 overflow-x-auto pb-1">
          {TAGS.map(t => (
            <button key={t} onClick={() => setFilter(t)}
              className="shrink-0 text-xs font-semibold px-4 py-1.5 rounded-full transition-all"
              style={{ backgroundColor: filter === t ? "white" : "transparent", color: filter === t ? K.navy : "rgba(255,255,255,0.7)", border: `1.5px solid ${filter === t ? "white" : "rgba(255,255,255,0.35)"}` }}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden bg-white animate-pulse"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                <div className="h-44 bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="h-3 bg-gray-200 rounded w-1/4" />
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filtered.map((v, i) => (
                <motion.div key={v.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }} transition={{ delay: i * 0.05 }}>
                  <IlluCard item={v} showMeta onClick={() => setModal(v)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* ── Video Modal with YouTube embed ── */}
      <AnimatePresence>
        {modal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[500] flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(5,8,20,0.85)", backdropFilter: "blur(8px)" }}
            onClick={() => setModal(null)}>
            <motion.div initial={{ scale: 0.9, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }}
              className="bg-white rounded-3xl overflow-hidden w-full max-w-2xl shadow-2xl"
              onClick={e => e.stopPropagation()}>

              {/* YouTube embed */}
              {modal.youtube ? (
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${getYouTubeId(modal.youtube)}?autoplay=1&rel=0`}
                    title={modal.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="h-52 flex items-center justify-center text-8xl" style={{ backgroundColor: modal.bg }}>
                  {modal.emoji}
                </div>
              )}

              {/* Info */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Chip label={modal.tag} color={modal.color} />
                    <h2 className="text-xl font-bold mt-2 text-gray-900 leading-snug">{modal.title}</h2>
                    <p className="text-gray-500 mt-1 text-sm leading-relaxed">{modal.desc}</p>
                  </div>
                  <button onClick={() => setModal(null)}
                    className="shrink-0 w-8 h-8 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 flex items-center justify-center font-bold transition-all">
                    ✕
                  </button>
                </div>
                {modal.youtube && (
                  <a href={modal.youtube} target="_blank" rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold px-5 py-2 rounded-full text-white hover:opacity-90 transition-all"
                    style={{ backgroundColor: "#ff0000" }}>
                    ▶ Open on YouTube
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <DuckGuide message="Click any card to watch! 🎬" mood="excited" bgColor="#0e7490" />
    </div>
  );
};

export default VideosPage;
