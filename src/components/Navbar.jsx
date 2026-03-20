import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { K, NAV_H, NAV_LINKS } from "./VortexData";

// Nav links to actually show (exclude SignUp and Checkout from main bar)
const SHOW_LINKS = ["Home", "Videos", "Products", "Interact", "Community"];

const Navbar = ({ page, setPage, cartCount, onCartOpen, onCheckout }) => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-[300] bg-white border-b border-gray-200"
      style={{ boxShadow: "0 1px 0 rgba(0,0,0,0.07)", height: NAV_H }}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 h-full">

        {/* Logo */}
        <button onClick={() => setPage("Home")} className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
            style={{ backgroundColor: K.teal }}>🚀</div>
          <span className="font-bold text-[17px] tracking-tight text-gray-900">vortex</span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {SHOW_LINKS.map(l => (
            <button key={l} onClick={() => setPage(l)}
              className="relative text-[13px] font-semibold tracking-wide transition-colors pb-1"
              style={{ color: page === l ? K.navy : K.muted }}>
              {l.toUpperCase()}
              {page === l && (
                <motion.div layoutId="underline"
                  className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full"
                  style={{ backgroundColor: K.teal }} />
              )}
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <button onClick={onCartOpen} className="relative text-xl">
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white text-[9px] font-bold flex items-center justify-center"
                style={{ backgroundColor: K.teal }}>{cartCount}</span>
            )}
          </button>

          {/* Sign Up CTA */}
          <button onClick={() => setPage("SignUp")}
            className="hidden md:flex items-center gap-1.5 text-[12px] font-bold px-4 py-2 rounded-full text-white hover:opacity-90 transition-all"
            style={{ backgroundColor: K.navy }}>
            Sign Up ★
          </button>

          {/* Mobile hamburger */}
          <button className="md:hidden text-xl text-gray-500" onClick={() => setOpen(!open)}>☰</button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-gray-100 bg-white md:hidden absolute left-0 right-0 z-[300]"
            style={{ top: NAV_H }}>
            <div className="flex flex-col px-6 py-4 gap-4">
              {SHOW_LINKS.map(l => (
                <button key={l} onClick={() => { setPage(l); setOpen(false); }}
                  className="text-left text-sm font-semibold tracking-wide"
                  style={{ color: page === l ? K.teal : K.muted }}>
                  {l.toUpperCase()}
                </button>
              ))}
              <button onClick={() => { setPage("SignUp"); setOpen(false); }}
                className="text-left text-sm font-semibold tracking-wide" style={{ color: K.teal }}>
                SIGN UP ★
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
