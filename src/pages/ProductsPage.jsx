import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { K } from "../components/VortexData";
import { TransformerSVG } from "../components/Characters";
import { Chip } from "../components/Primitives";
import { DuckGuide } from "../components/DuckSVG";
import { supabase } from "../lib/supabase";

const TAGS = ["All", "Art", "Apparel", "Merch", "Books", "Toys"];

const ProductsPage = ({ onAddToCart }) => {
  const [filter,   setFilter]   = useState("All");
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [added,    setAdded]    = useState({});
  const [favs,     setFavs]     = useState({});
  const [thumbs,   setThumbs]   = useState({});

  // ── Fetch products from Supabase ────────────────────────────
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("id");
      if (error) console.error("Products fetch error:", error.message);
      else setProducts(data.map(p => ({ ...p, desc: p.description })));
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const filtered = filter === "All" ? products : products.filter(p => p.tag === filter);

  // ── Add to cart ──────────────────────────────────────────────
  const handleAdd = (p) => {
    onAddToCart(p);
    setAdded(a => ({ ...a, [p.id]: true }));
    setTimeout(() => setAdded(a => ({ ...a, [p.id]: false })), 1600);
  };

  // ── Toggle fav — optimistic update + persist to Supabase ────
  const toggleFav = async (p) => {
    const wasFav   = favs[p.id];
    const newCount = (p.favs || 0) + (wasFav ? -1 : 1);
    // optimistic UI
    setFavs(f => ({ ...f, [p.id]: !f[p.id] }));
    setProducts(ps => ps.map(x => x.id === p.id ? { ...x, favs: newCount } : x));
    // persist
    await supabase.from("products").update({ favs: newCount }).eq("id", p.id);
  };

  // ── Toggle thumb — optimistic update + persist to Supabase ──
  const toggleThumb = async (p) => {
    const wasThumb = thumbs[p.id];
    const newCount = (p.thumbs || 0) + (wasThumb ? -1 : 1);
    setThumbs(t => ({ ...t, [p.id]: !t[p.id] }));
    setProducts(ps => ps.map(x => x.id === p.id ? { ...x, thumbs: newCount } : x));
    await supabase.from("products").update({ thumbs: newCount }).eq("id", p.id);
  };

  return (
    <div style={{ backgroundColor: K.bg, minHeight: "100vh" }}>

      {/* ── Header ── */}
      <div className="px-6 pt-16 pb-8" style={{ backgroundColor: "#3b0764" }}>
        <div className="max-w-5xl mx-auto flex items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase mb-3 text-purple-300/70">Vortex Shop</p>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-none">Own the Science</h1>
            <p className="mt-4 text-purple-200/55 text-lg">Merch for people who think too much about the cosmos.</p>
          </div>
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
            className="hidden md:flex flex-col items-center">
            <TransformerSVG size={88} />
            <span className="text-purple-200/60 text-[11px] mt-1 font-semibold italic">"Science. Roll out."</span>
          </motion.div>
        </div>
        {/* Filter tabs */}
        <div className="max-w-7xl mx-auto flex gap-2 overflow-x-auto pb-1">
          {TAGS.map(t => (
            <button key={t} onClick={() => setFilter(t)}
              className="shrink-0 text-xs font-semibold px-4 py-1.5 rounded-full transition-all"
              style={{ backgroundColor: filter === t ? "white" : "transparent", color: filter === t ? "#3b0764" : "rgba(255,255,255,0.7)", border: `1.5px solid ${filter === t ? "white" : "rgba(255,255,255,0.35)"}` }}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* ── Grid ── */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden bg-white animate-pulse"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                <div className="h-44 bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="h-3 bg-gray-200 rounded w-1/4" />
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                  <div className="h-8 bg-gray-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filtered.map((p, i) => (
                <motion.div key={p.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }} transition={{ delay: i * 0.06 }}
                  className="bg-white rounded-2xl overflow-hidden"
                  style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f0f0ee" }}>

                  {/* Image + fav button */}
                  <div className="h-44 flex items-center justify-center text-8xl relative" style={{ backgroundColor: p.bg }}>
                    {p.emoji}
                    <motion.button whileTap={{ scale: 0.8 }} onClick={() => toggleFav(p)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-sm transition-all"
                      style={{ backgroundColor: favs[p.id] ? "#fee2e2" : "rgba(255,255,255,0.9)" }}>
                      {favs[p.id] ? "❤️" : "🤍"}
                    </motion.button>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <Chip label={p.tag} color={p.color} />
                      <span className="font-bold text-lg text-gray-900">${p.price}</span>
                    </div>
                    <h3 className="font-semibold text-[15px] text-gray-900">{p.name}</h3>
                    <p className="text-gray-500 text-sm mt-1 leading-relaxed">{p.desc}</p>

                    {/* Reactions row */}
                    <div className="flex items-center gap-4 mt-3 pb-3 border-b border-gray-100">
                      <motion.button whileTap={{ scale: 0.85 }} onClick={() => toggleThumb(p)}
                        className="flex items-center gap-1.5 text-xs font-semibold transition-all px-3 py-1.5 rounded-full"
                        style={{ backgroundColor: thumbs[p.id] ? p.color + "18" : "#f3f4f6", color: thumbs[p.id] ? p.color : K.muted }}>
                        👍 <span>{p.thumbs || 0}</span>
                      </motion.button>
                      <button onClick={() => toggleFav(p)}
                        className="flex items-center gap-1.5 text-xs font-semibold text-gray-400">
                        {favs[p.id] ? "❤️" : "🤍"} <span>{p.favs || 0}</span>
                      </button>
                      <span className="text-[10px] text-gray-300 ml-auto font-medium">★★★★☆</span>
                    </div>

                    <motion.button whileTap={{ scale: 0.97 }} onClick={() => handleAdd(p)}
                      className="mt-3 w-full text-sm font-semibold py-2.5 rounded-xl text-white transition-all"
                      style={{ backgroundColor: added[p.id] ? "#16a34a" : p.color }}>
                      {added[p.id] ? "✓ Added to Cart!" : "Add to Cart 🛒"}
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <DuckGuide message="Space Hoodie is my fav 🧥❤️" mood="excited" bgColor="#6d28d9" position="bottom-left" />
    </div>
  );
};

export default ProductsPage;
