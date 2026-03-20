import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { K } from "../components/VortexData";
import { supabase } from "../lib/supabase";

// Floating planet component
const Planet = ({ size, color, ring, x, y, duration, delay }) => (
  <motion.div className="absolute pointer-events-none"
    style={{ left: x, top: y, width: size, height: size }}
    animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
    transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}>
    <div className="relative w-full h-full rounded-full flex items-center justify-center"
      style={{ backgroundColor: color, boxShadow: `0 0 ${size/2}px ${color}55` }}>
      {ring && (
        <div className="absolute w-[160%] h-[30%] rounded-full border-4 opacity-60"
          style={{ borderColor: color, transform: "rotateX(75deg)" }} />
      )}
    </div>
  </motion.div>
);

const SignUpPage = ({ setPage }) => {
  const [mode,     setMode]     = useState("signup"); // "signup" | "login"
  const [name,     setName]     = useState("");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [loading,  setLoading]  = useState(false);
  const [message,  setMessage]  = useState(null);
  const [success,  setSuccess]  = useState(false);

  const handleSubmit = async () => {
    if (!email || !password) { setMessage("Please fill in all fields! 🦆"); return; }
    setLoading(true); setMessage(null);

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email, password,
        options: { data: { full_name: name } }
      });
      if (error) setMessage(error.message);
      else { setSuccess(true); setMessage("Welcome to Vortex! 🚀 Check your email to confirm."); }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMessage(error.message);
      else { setSuccess(true); setMessage("Welcome back! 🦆"); setTimeout(() => setPage("Home"), 1500); }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center"
      style={{ background: "radial-gradient(ellipse at center, #0d1b4b 0%, #060a1a 60%, #000 100%)" }}>

      {/* ── Stars background ── */}
      {[...Array(80)].map((_, i) => (
        <motion.div key={i} className="absolute rounded-full bg-white pointer-events-none"
          style={{ width: Math.random() * 3 + 1, height: Math.random() * 3 + 1, left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, opacity: Math.random() * 0.7 + 0.1 }}
          animate={{ opacity: [0.1, 0.9, 0.1] }}
          transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 4 }} />
      ))}

      {/* ── Floating planets ── */}
      <Planet size={80}  color="#e74c3c" ring={false} x="5%"  y="10%" duration={7}  delay={0} />
      <Planet size={120} color="#3498db" ring={true}  x="80%" y="5%"  duration={9}  delay={1} />
      <Planet size={60}  color="#f39c12" ring={false} x="88%" y="60%" duration={6}  delay={2} />
      <Planet size={90}  color="#9b59b6" ring={true}  x="2%"  y="65%" duration={11} delay={0.5} />
      <Planet size={45}  color="#2ec4b6" ring={false} x="45%" y="85%" duration={8}  delay={1.5} />
      <Planet size={55}  color="#e67e22" ring={false} x="70%" y="80%" duration={10} delay={3} />

      {/* ── Nebula glow ── */}
      <div className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ background: K.teal, top: "20%", left: "60%" }} />
      <div className="absolute w-[400px] h-[400px] rounded-full blur-[100px] opacity-15 pointer-events-none"
        style={{ background: K.purple, bottom: "10%", left: "10%" }} />

      {/* ── Card ── */}
      <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md mx-4">

        {/* Glowing border */}
        <div className="absolute -inset-0.5 rounded-3xl blur opacity-60"
          style={{ background: `linear-gradient(135deg, ${K.teal}, ${K.purple})` }} />

        <div className="relative rounded-3xl overflow-hidden"
          style={{ backgroundColor: "rgba(8,14,40,0.95)", border: "1px solid rgba(255,255,255,0.1)" }}>

          {/* Header */}
          <div className="px-8 pt-8 pb-4 text-center">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl"
              style={{ background: `linear-gradient(135deg, ${K.teal}, ${K.purple})` }}>
              🚀
            </motion.div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              {mode === "signup" ? "Join the Universe" : "Welcome Back"}
            </h1>
            <p className="text-white/50 text-sm mt-2">
              {mode === "signup" ? "Create your Vortex account" : "Sign in to your Vortex account"}
            </p>
          </div>

          {/* Mode toggle */}
          <div className="flex mx-8 mb-6 rounded-xl overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
            {["signup", "login"].map(m => (
              <button key={m} onClick={() => { setMode(m); setMessage(null); }}
                className="flex-1 py-2.5 text-sm font-semibold transition-all"
                style={{ backgroundColor: mode === m ? K.teal : "transparent", color: mode === m ? "white" : "rgba(255,255,255,0.5)", borderRadius: "10px" }}>
                {m === "signup" ? "Sign Up" : "Log In"}
              </button>
            ))}
          </div>

          {/* Form */}
          <div className="px-8 pb-8 flex flex-col gap-4">
            <AnimatePresence mode="wait">
              {mode === "signup" && (
                <motion.div key="name" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                  <label className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-1.5">Your Name</label>
                  <input value={name} onChange={e => setName(e.target.value)}
                    placeholder="Space Explorer"
                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none transition-all"
                    style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }} />
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-1.5">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@cosmos.space"
                className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none transition-all"
                style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }} />
            </div>

            <div>
              <label className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-1.5">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none transition-all"
                style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
                onKeyDown={e => e.key === "Enter" && handleSubmit()} />
            </div>

            {/* Message */}
            <AnimatePresence>
              {message && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="px-4 py-3 rounded-xl text-sm font-semibold"
                  style={{ backgroundColor: success ? "rgba(46,196,182,0.15)" : "rgba(231,76,60,0.15)", color: success ? K.teal : "#e74c3c", border: `1px solid ${success ? K.teal + "40" : "#e74c3c40"}` }}>
                  {message}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit */}
            <motion.button whileTap={{ scale: 0.97 }} onClick={handleSubmit}
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-50"
              style={{ background: `linear-gradient(135deg, ${K.teal}, ${K.purple})` }}>
              {loading ? "Launching..." : mode === "signup" ? "🚀 Create Account" : "🌌 Sign In"}
            </motion.button>

            {/* Back to home */}
            <button onClick={() => setPage("Home")}
              className="text-center text-xs text-white/30 hover:text-white/60 transition-colors mt-2">
              ← Back to Home
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SignUpPage;
