import { motion, AnimatePresence } from "framer-motion";
import { K } from "./VortexData";
import { DuckSVG } from "./DuckSVG";

const CartDrawer = ({ cart, onClose, onRemove, onClear, onCheckout }) => {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[500] flex justify-end"
        style={{ backgroundColor: "rgba(10,15,30,0.55)", backdropFilter: "blur(4px)" }}
        onClick={onClose}>
        <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="w-full max-w-sm bg-white h-full flex flex-col shadow-2xl"
          onClick={e => e.stopPropagation()}>

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🛒</span>
              <span className="font-bold text-lg text-gray-900">Your Cart</span>
              {cart.length > 0 && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: K.teal }}>
                  {cart.reduce((s, i) => s + i.qty, 0)}
                </span>
              )}
            </div>
            <button onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-all text-sm font-bold">
              ✕
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3">
            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 py-16">
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
                  <DuckSVG size={80} mood="worried" />
                </motion.div>
                <p className="font-semibold text-gray-400 text-center">
                  Your cart is empty!<br /><span className="text-sm">The duck is concerned.</span>
                </p>
              </div>
            ) : cart.map(item => (
              <motion.div key={item.id} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-4 p-3 rounded-2xl border border-gray-100 bg-gray-50">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl shrink-0"
                  style={{ backgroundColor: item.bg }}>
                  {item.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-gray-900 truncate">{item.name}</p>
                  <p className="text-xs text-gray-500">${item.price} × {item.qty}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-bold text-sm text-gray-900">${item.price * item.qty}</span>
                  <button onClick={() => onRemove(item.id)}
                    className="w-7 h-7 rounded-full bg-red-50 text-red-400 hover:bg-red-100 flex items-center justify-center text-sm transition-all font-bold">
                    ×
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="px-6 py-5 border-t border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-gray-600">Total</span>
                <span className="font-bold text-2xl text-gray-900">${total}</span>
              </div>
              <button onClick={onCheckout}
                className="w-full py-3 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-all mb-2"
                style={{ backgroundColor: K.teal }}>
                Checkout →
              </button>
              <button onClick={onClear}
                className="w-full py-2 rounded-xl text-gray-400 font-semibold text-xs hover:text-gray-600 hover:bg-gray-100 transition-all">
                Clear cart
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CartDrawer;
