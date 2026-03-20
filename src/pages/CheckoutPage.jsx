import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { K } from "../components/VortexData";
import { DuckSVG } from "../components/DuckSVG";

const CheckoutPage = ({ cart, onClearCart, setPage }) => {
  const [step, setStep] = useState(1); // 1=details, 2=payment, 3=success
  const [form, setForm] = useState({ name:"", email:"", address:"", city:"", zip:"", card:"", expiry:"", cvv:"" });
  const [loading, setLoading] = useState(false);

  const total    = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const subtotal = total;
  const shipping = total > 50 ? 0 : 5;
  const grand    = subtotal + shipping;

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleOrder = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(3); onClearCart(); }, 2000);
  };

  if (cart.length === 0 && step !== 3) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6" style={{ backgroundColor: K.bg }}>
      <motion.div animate={{ y: [0,-10,0] }} transition={{ repeat:Infinity, duration:2 }}>
        <DuckSVG size={100} mood="worried" />
      </motion.div>
      <h2 className="text-2xl font-bold text-gray-700">Your cart is empty!</h2>
      <button onClick={() => setPage("Products")}
        className="text-sm font-semibold px-6 py-3 rounded-full text-white" style={{ backgroundColor: K.teal }}>
        Go Shopping →
      </button>
    </div>
  );

  return (
    <div style={{ backgroundColor: K.bg, minHeight: "100vh" }}>

      {/* Header */}
      <div className="py-12 px-6" style={{ background: `linear-gradient(135deg, ${K.navy}, #0f1b35)` }}>
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: K.teal }}>Checkout</p>
          <h1 className="text-4xl font-bold text-white tracking-tight">Complete Your Order</h1>
          {/* Step indicator */}
          <div className="flex items-center gap-3 mt-6">
            {["Details", "Payment", "Done"].map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ backgroundColor: step > i ? K.teal : step === i+1 ? K.teal : "rgba(255,255,255,0.15)", color: "white" }}>
                  {step > i+1 ? "✓" : i+1}
                </div>
                <span className="text-sm font-semibold" style={{ color: step === i+1 ? "white" : "rgba(255,255,255,0.4)" }}>{s}</span>
                {i < 2 && <div className="w-8 h-0.5 rounded" style={{ backgroundColor: step > i+1 ? K.teal : "rgba(255,255,255,0.15)" }} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">

        {/* ── Left: form ── */}
        <div className="md:col-span-2">
          <AnimatePresence mode="wait">

            {/* Step 1 — Details */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }}
                className="bg-white rounded-2xl p-6" style={{ boxShadow:"0 2px 16px rgba(0,0,0,0.07)", border:"1px solid #f0f0ee" }}>
                <h2 className="text-lg font-bold text-gray-900 mb-5">Shipping Details</h2>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { key:"name",    label:"Full Name",       placeholder:"Leon Kennedy",       col:2 },
                    { key:"email",   label:"Email",           placeholder:"leon@stars.com",     col:2 },
                    { key:"address", label:"Street Address",  placeholder:"123 Science Ave",    col:2 },
                    { key:"city",    label:"City",            placeholder:"Raccoon City",        col:1 },
                    { key:"zip",     label:"ZIP Code",        placeholder:"10001",               col:1 },
                  ].map(f => (
                    <div key={f.key} className={f.col === 2 ? "col-span-2" : "col-span-1"}>
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest block mb-1.5">{f.label}</label>
                      <input value={form[f.key]} onChange={e => update(f.key, e.target.value)}
                        placeholder={f.placeholder}
                        className="w-full px-4 py-2.5 rounded-xl text-sm border border-gray-200 focus:outline-none focus:border-teal-400 transition-all" />
                    </div>
                  ))}
                </div>
                <button onClick={() => setStep(2)}
                  className="mt-6 w-full py-3 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-all"
                  style={{ backgroundColor: K.teal }}>
                  Continue to Payment →
                </button>
              </motion.div>
            )}

            {/* Step 2 — Payment */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }}
                className="bg-white rounded-2xl p-6" style={{ boxShadow:"0 2px 16px rgba(0,0,0,0.07)", border:"1px solid #f0f0ee" }}>
                <h2 className="text-lg font-bold text-gray-900 mb-5">Payment Details</h2>
                <div className="p-3 rounded-xl mb-5 text-sm font-semibold text-center"
                  style={{ backgroundColor: K.teal + "15", color: K.teal }}>
                  🔒 This is a demo — no real payment is processed
                </div>
                <div className="flex flex-col gap-4">
                  {[
                    { key:"card",   label:"Card Number",  placeholder:"4242 4242 4242 4242", type:"text" },
                    { key:"expiry", label:"Expiry Date",  placeholder:"MM/YY",               type:"text" },
                    { key:"cvv",    label:"CVV",          placeholder:"123",                  type:"password" },
                  ].map(f => (
                    <div key={f.key}>
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest block mb-1.5">{f.label}</label>
                      <input type={f.type} value={form[f.key]} onChange={e => update(f.key, e.target.value)}
                        placeholder={f.placeholder}
                        className="w-full px-4 py-2.5 rounded-xl text-sm border border-gray-200 focus:outline-none focus:border-teal-400 transition-all" />
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(1)}
                    className="flex-1 py-3 rounded-xl font-bold text-sm border border-gray-200 hover:bg-gray-50 transition-all">
                    ← Back
                  </button>
                  <motion.button whileTap={{ scale:0.97 }} onClick={handleOrder} disabled={loading}
                    className="flex-1 py-3 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-all"
                    style={{ backgroundColor: K.navy }}>
                    {loading ? "Processing... 🚀" : `Place Order — $${grand}`}
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step 3 — Success */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}
                className="bg-white rounded-2xl p-10 text-center" style={{ boxShadow:"0 2px 16px rgba(0,0,0,0.07)", border:"1px solid #f0f0ee" }}>
                <motion.div animate={{ y:[0,-12,0] }} transition={{ repeat:Infinity, duration:2 }} className="mb-6">
                  <DuckSVG size={90} mood="excited" />
                </motion.div>
                <h2 className="text-3xl font-bold text-gray-900 mb-3">Order Placed! 🎉</h2>
                <p className="text-gray-500 mb-6">Your science merch is on its way to the cosmos. Check your email for confirmation.</p>
                <div className="flex flex-col gap-3">
                  <button onClick={() => setPage("Home")}
                    className="w-full py-3 rounded-xl text-white font-bold text-sm" style={{ backgroundColor: K.teal }}>
                    Back to Home 🚀
                  </button>
                  <button onClick={() => setPage("Products")}
                    className="w-full py-3 rounded-xl font-bold text-sm border border-gray-200 hover:bg-gray-50 transition-all">
                    Keep Shopping →
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Right: order summary ── */}
        {step !== 3 && (
          <div className="bg-white rounded-2xl p-5 h-fit" style={{ boxShadow:"0 2px 16px rgba(0,0,0,0.07)", border:"1px solid #f0f0ee" }}>
            <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
            <div className="flex flex-col gap-3 mb-4">
              {cart.map(item => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0"
                    style={{ backgroundColor: item.bg }}>{item.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-900 truncate">{item.name}</p>
                    <p className="text-xs text-gray-400">x{item.qty}</p>
                  </div>
                  <span className="text-xs font-bold text-gray-900">${item.price * item.qty}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-3 flex flex-col gap-1.5">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span><span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Shipping</span><span>{shipping === 0 ? "Free 🎉" : `$${shipping}`}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-900 mt-2 pt-2 border-t border-gray-100">
                <span>Total</span><span>${grand}</span>
              </div>
            </div>
            {shipping === 0 && (
              <p className="text-[11px] text-center mt-3 font-semibold" style={{ color: K.teal }}>
                ✓ Free shipping on orders over $50!
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
