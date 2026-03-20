import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { K } from "../components/VortexData";
import { DuckSVG, DuckGuide } from "../components/DuckSVG";
import { LeonSVG } from "../components/Characters";
import { Chip } from "../components/Primitives";
import { supabase } from "../lib/supabase";

const AVATARS = ["😎","🧑‍🚀","👩‍🔬","🌠","⚛️","🦊","🐉","🌌","🔭","🦋","🎮","🧬"];

// ─── Username Sign Up Modal ───────────────────────────────────────────────────
const UsernameModal = ({ onJoin }) => {
  const [username, setUsername] = useState("");
  const [avatar,   setAvatar]   = useState("😎");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  const handleJoin = async () => {
    const name = username.trim();
    if (!name)          { setError("Please enter a username!"); return; }
    if (name.length < 3) { setError("Username must be at least 3 characters."); return; }
    if (name.length > 20){ setError("Username must be under 20 characters."); return; }
    setLoading(true); setError("");

    // Check if username already exists
    const { data: existing } = await supabase
      .from("community_users")
      .select("username, avatar")
      .eq("username", name)
      .single();

    if (existing) {
      // Already registered — log them in
      const u = { username: existing.username, avatar: existing.avatar };
      localStorage.setItem("vortex_community_user", JSON.stringify(u));
      onJoin(u);
      setLoading(false);
      return;
    }

    // New user — save to Supabase
    const { error: insertError } = await supabase
      .from("community_users")
      .insert([{ username: name, avatar }]);

    if (insertError) {
      setError("That username is taken — try another!");
      setLoading(false);
      return;
    }

    const u = { username: name, avatar };
    localStorage.setItem("vortex_community_user", JSON.stringify(u));
    onJoin(u);
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="fixed inset-0 z-[400] flex items-center justify-center p-6"
      style={{ backgroundColor: "rgba(5,10,25,0.85)", backdropFilter: "blur(8px)" }}>
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl">

        {/* Modal header */}
        <div className="px-7 pt-7 pb-5 text-center" style={{ backgroundColor: "#0c1a3a" }}>
          <motion.div animate={{ y: [0,-8,0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <DuckSVG size={60} mood="excited" />
          </motion.div>
          <h2 className="text-2xl font-bold text-white mt-3">Join the Community</h2>
          <p className="text-white/50 text-sm mt-1">Pick a username to post and like messages</p>
        </div>

        <div className="p-6 flex flex-col gap-4 bg-white">
          {/* Avatar picker */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">
              Pick your avatar
            </label>
            <div className="grid grid-cols-6 gap-2">
              {AVATARS.map(a => (
                <button key={a} onClick={() => setAvatar(a)}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xl transition-all"
                  style={{ backgroundColor: avatar === a ? K.teal+"25" : "#f3f4f6",
                           border: `2px solid ${avatar === a ? K.teal : "transparent"}` }}>
                  {a}
                </button>
              ))}
            </div>
          </div>

          {/* Username */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1.5">
              Username
            </label>
            <input value={username} onChange={e => setUsername(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleJoin()}
              placeholder="e.g. AstroNerd42" maxLength={20}
              className="w-full px-4 py-2.5 text-sm text-gray-700 border border-gray-200 rounded-xl focus:outline-none focus:border-teal-400 transition-all" />
            <p className="text-[10px] text-gray-300 mt-1">{username.length}/20</p>
          </div>

          {error && (
            <p className="text-xs text-red-500 font-semibold bg-red-50 px-3 py-2 rounded-lg">{error}</p>
          )}

          <motion.button whileTap={{ scale: 0.97 }} onClick={handleJoin} disabled={loading}
            className="w-full py-3 rounded-xl text-white font-bold text-sm disabled:opacity-50"
            style={{ backgroundColor: K.teal }}>
            {loading ? "Joining..." : `${avatar} Join as ${username || "..."}`}
          </motion.button>

          <p className="text-[10px] text-center text-gray-300">
            Already have a username? Just type it in and you'll be logged back in.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─── Main CommunityPage ───────────────────────────────────────────────────────
const CommunityPage = () => {
  const [posts,     setPosts]     = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [liked,     setLiked]     = useState({});
  const [newPost,   setNewPost]   = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [posting,   setPosting]   = useState(false);
  const [error,     setError]     = useState("");
  const [user,      setUser]      = useState(null);
  const [showModal, setShowModal] = useState(false);
  const feedRef = useRef(null);

  // Restore user from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("vortex_community_user");
    if (saved) { try { setUser(JSON.parse(saved)); } catch {} }
  }, []);

  // Fetch posts + realtime subscription
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("community_posts")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) console.error("Fetch error:", error.message);
      else setPosts(data.map(p => ({ ...p, user: p.username })));
      setLoading(false);
    };
    fetchPosts();

    // Realtime — INSERT events push new posts instantly
    const channel = supabase
      .channel("community_feed")
      .on("postgres_changes",
        { event: "INSERT", schema: "public", table: "community_posts" },
        payload => {
          setPosts(prev => {
            // Skip if we already added it optimistically
            if (prev.find(p => p.id === payload.new.id)) return prev;
            return [{ ...payload.new, user: payload.new.username }, ...prev];
          });
        }
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  // Like
  const handleLike = async (post) => {
    if (!user) { setShowModal(true); return; }
    if (liked[post.id]) return;
    const newLikes = post.likes + 1;
    setLiked(l => ({ ...l, [post.id]: true }));
    setPosts(ps => ps.map(p => p.id === post.id ? { ...p, likes: newLikes } : p));
    await supabase.from("community_posts").update({ likes: newLikes }).eq("id", post.id);
  };

  // Post
  const handlePost = async () => {
    if (!user) { setShowModal(true); return; }
    if (!newPost.trim()) return;
    setPosting(true); setError("");

    const payload = {
      username: user.username,
      avatar:   user.avatar,
      text:     newPost.trim(),
      likes:    0,
      tag:      "Community",
    };

    // .select().single() returns the inserted row so we can show it immediately
    const { data, error: insertError } = await supabase
      .from("community_posts")
      .insert([payload])
      .select()
      .single();

    if (insertError) {
      setError("Could not post — " + insertError.message);
    } else {
      // Add to top immediately — don't wait for realtime
      setPosts(prev => [{ ...data, user: data.username }, ...prev]);
      setNewPost("");
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 2000);
      // Scroll feed to top
      if (feedRef.current) feedRef.current.scrollTop = 0;
    }
    setPosting(false);
  };

  const handleSignOut = () => {
    localStorage.removeItem("vortex_community_user");
    setUser(null);
  };

  // Delete post — only if logged in user owns it
  const handleDelete = async (postId) => {
    // Optimistic remove
    setPosts(prev => prev.filter(p => p.id !== postId));
    const { error } = await supabase
      .from("community_posts")
      .delete()
      .eq("id", postId);
    if (error) {
      console.error("Delete error:", error.message);
      // Refetch if delete failed
      const { data } = await supabase.from("community_posts").select("*").order("created_at", { ascending: false });
      if (data) setPosts(data.map(p => ({ ...p, user: p.username })));
    }
  };

  return (
    <div style={{ backgroundColor: K.bg, minHeight: "100vh" }}>

      {/* Username modal */}
      <AnimatePresence>
        {showModal && (
          <UsernameModal onJoin={u => { setUser(u); setShowModal(false); }} />
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="py-16 px-6" style={{ backgroundColor: "#0c1a3a" }}>
        <div className="max-w-5xl mx-auto flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: K.teal }}>Community</p>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-none">Curious Minds</h1>
            <p className="mt-4 text-white/45 text-lg">Ask big questions. Share big discoveries.</p>
          </div>
          <div className="hidden md:flex items-end gap-4">
            {/* Logged in badge or join button */}
            {user ? (
              <div className="flex flex-col items-center gap-2 mb-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                  style={{ backgroundColor:"rgba(46,196,182,0.15)", border:"1px solid rgba(46,196,182,0.3)" }}>
                  <span className="text-lg">{user.avatar}</span>
                  <span className="text-white text-sm font-semibold">{user.username}</span>
                </div>
                <button onClick={handleSignOut}
                  className="text-white/30 text-[10px] hover:text-white/60 transition-colors">
                  Sign out
                </button>
              </div>
            ) : (
              <motion.button onClick={() => setShowModal(true)} whileTap={{ scale: 0.95 }}
                className="px-5 py-2 rounded-full text-sm font-bold text-white mb-2"
                style={{ backgroundColor: K.teal }}>
                Join Community →
              </motion.button>
            )}
            <motion.div animate={{ y:[0,-6,0] }} transition={{ repeat:Infinity, duration:2.5, ease:"easeInOut" }}>
              <DuckSVG size={64} mood="happy" />
            </motion.div>
            <motion.div animate={{ y:[0,-4,0] }} transition={{ repeat:Infinity, duration:3, delay:0.4, ease:"easeInOut" }}>
              <LeonSVG size={72} />
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8">

        {/* ── Composer — only visible when logged in ── */}
        {user ? (
          <div className="bg-white rounded-2xl overflow-hidden mb-5"
            style={{ boxShadow:"0 2px 12px rgba(0,0,0,0.06)", border:"1px solid #f0f0ee" }}>
            <div className="px-5 py-3 border-b border-gray-100 bg-gray-50 flex items-center gap-3">
              <span className="text-xl">{user.avatar}</span>
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Posting as <strong className="text-gray-600">{user.username}</strong>
              </span>
            </div>
            <div className="p-4 flex flex-col gap-3">
              <textarea value={newPost} onChange={e => setNewPost(e.target.value)}
                placeholder="What did you just discover? What blew your mind?"
                className="w-full h-20 px-4 py-2 text-sm text-gray-700 leading-relaxed resize-none focus:outline-none placeholder-gray-400 border border-gray-200 rounded-xl focus:border-teal-400 transition-all" />
              {error && <p className="text-xs text-red-500 font-semibold">{error}</p>}
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-300">{newPost.length}/500</span>
                <motion.button whileTap={{ scale:0.97 }} onClick={handlePost} disabled={posting}
                  className="text-sm font-semibold px-6 py-2 rounded-full text-white transition-all disabled:opacity-50"
                  style={{ backgroundColor: submitted ? "#16a34a" : K.teal }}>
                  {posting ? "Posting..." : submitted ? "✓ Posted!" : "Share →"}
                </motion.button>
              </div>
            </div>
          </div>
        ) : (
          /* Locked state — click to open modal */
          <motion.div whileTap={{ scale:0.98 }} onClick={() => setShowModal(true)}
            className="bg-white rounded-2xl p-5 mb-5 cursor-pointer flex items-center gap-4 hover:shadow-md transition-all"
            style={{ boxShadow:"0 2px 12px rgba(0,0,0,0.06)", border:`1.5px dashed ${K.teal}` }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl shrink-0"
              style={{ backgroundColor: K.teal+"15" }}>🔒</div>
            <div>
              <p className="font-semibold text-gray-700 text-sm">Join to post & like</p>
              <p className="text-gray-400 text-xs mt-0.5">Pick a username — takes 5 seconds</p>
            </div>
            <span className="ml-auto text-sm font-bold px-4 py-1.5 rounded-full text-white"
              style={{ backgroundColor: K.teal }}>Join →</span>
          </motion.div>
        )}

        {/* ── Feed header ── */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            {posts.length} Post{posts.length !== 1 ? "s" : ""}
          </h3>
          {!user && (
            <button onClick={() => setShowModal(true)}
              className="text-xs font-semibold" style={{ color: K.teal }}>
              Sign in to like →
            </button>
          )}
        </div>

        {/* ── Scrollable feed ── */}
        {loading ? (
          <div className="flex flex-col gap-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 animate-pulse"
                style={{ boxShadow:"0 2px 10px rgba(0,0,0,0.05)" }}>
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 shrink-0" />
                  <div className="flex-1 space-y-2 pt-1">
                    <div className="h-3 bg-gray-200 rounded w-1/4" />
                    <div className="h-4 bg-gray-200 rounded w-full" />
                    <div className="h-3 bg-gray-200 rounded w-3/4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div ref={feedRef}
            className="flex flex-col gap-3 overflow-y-auto"
            style={{ maxHeight:"55vh", paddingRight:"4px" }}>

            {posts.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <div className="text-4xl mb-3">🦆</div>
                <p className="font-semibold">No posts yet — be the first!</p>
              </div>
            )}

            {posts.map(post => {
              const isOwner = user && user.username === post.username;
              return (
                <motion.div key={post.id}
                  initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
                  className="bg-white rounded-2xl p-5 shrink-0"
                  style={{ boxShadow:"0 2px 10px rgba(0,0,0,0.05)", border:"1px solid #f0f0ee" }}>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-lg shrink-0">
                      {post.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span className="font-semibold text-sm text-gray-900">{post.user}</span>
                        <Chip label={post.tag} color={K.teal} />
                        {post.created_at && (
                          <span className="text-[10px] font-medium text-gray-700 ml-auto">
                            {new Date(post.created_at).toLocaleDateString()}
                          </span>
                        )}
                        {/* Delete button — only visible to post owner */}
                        {isOwner && (
                          <motion.button whileTap={{ scale:0.9 }}
                            onClick={() => handleDelete(post.id)}
                            className="w-5 h-5 rounded-full bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-400 text-[10px] font-bold transition-all"
                            title="Delete post">
                            ✕
                          </motion.button>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed break-words">{post.text}</p>
                      <div className="flex items-center gap-5 mt-3">
                        <motion.button whileTap={{ scale:0.9 }} onClick={() => handleLike(post)}
                          className="flex items-center gap-1.5 text-xs font-semibold transition-colors"
                          style={{ color: liked[post.id] ? "#e53935" : K.muted }}>
                          {liked[post.id] ? "❤️" : "🤍"} {post.likes}
                        </motion.button>
                        <button className="text-xs font-semibold text-gray-400 hover:text-gray-700 transition-colors">
                          💬 Reply
                        </button>
                        <button className="text-xs font-semibold text-gray-400 hover:text-gray-700 transition-colors">
                          🔗 Share
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      <DuckGuide message="Leon says: say something nice! 🌟" mood="happy" bgColor="#0c1a3a" position="bottom-left" />
    </div>
  );
};

export default CommunityPage;
