import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { K } from "./components/VortexData";
import Navbar        from "./components/Navbar";
import CartDrawer    from "./components/CartDrawer";
import Footer        from "./components/Footer";
import HomePage      from "./pages/HomePage";
import VideosPage    from "./pages/VideosPage";
import ProductsPage  from "./pages/ProductsPage";
import InteractPage  from "./pages/InteractPage";
import CommunityPage from "./pages/CommunityPage";
import SignUpPage    from "./pages/SignUpPage";
import CheckoutPage  from "./pages/CheckoutPage";

const VortexSite = () => {
  const [page,     setPage]     = useState("Home");
  const [cart,     setCart]     = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [page]);

  const addToCart = (product) =>
    setCart(c => {
      const existing = c.find(i => i.id === product.id);
      return existing
        ? c.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
        : [...c, { ...product, qty: 1 }];
    });

  const removeFromCart = (id) => setCart(c => c.filter(i => i.id !== id));
  const clearCart      = ()   => setCart([]);
  const cartCount      = cart.reduce((s, i) => s + i.qty, 0);

  const pages = {
    Home:      <HomePage      setPage={setPage} />,
    Videos:    <VideosPage />,
    Products:  <ProductsPage  onAddToCart={addToCart} />,
    Interact:  <InteractPage />,
    Community: <CommunityPage />,
    SignUp:    <SignUpPage     setPage={setPage} />,
    Checkout:  <CheckoutPage  cart={cart} onClearCart={clearCart} setPage={setPage} />,
  };

  // Hide navbar + footer on SignUp page for full immersion
  const hideChrome = page === "SignUp";

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", color: K.text }}
      className="flex flex-col h-screen overflow-hidden">

      {!hideChrome && (
        <div className="shrink-0 z-[300] relative">
          <Navbar page={page} setPage={setPage} cartCount={cartCount}
            onCartOpen={() => setCartOpen(true)}
            onCheckout={() => setPage("Checkout")} />
        </div>
      )}

      <div className="flex-1 overflow-y-auto" ref={scrollRef} style={{ backgroundColor: K.bg }}>
        <AnimatePresence mode="wait">
          <motion.div key={page} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}>
            {pages[page] ?? pages.Home}
          </motion.div>
        </AnimatePresence>
        {!hideChrome && <Footer setPage={setPage} />}
      </div>

      <AnimatePresence>
        {cartOpen && (
          <CartDrawer cart={cart} onClose={() => setCartOpen(false)}
            onRemove={removeFromCart} onClear={clearCart}
            onCheckout={() => { setCartOpen(false); setPage("Checkout"); }} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default VortexSite;
