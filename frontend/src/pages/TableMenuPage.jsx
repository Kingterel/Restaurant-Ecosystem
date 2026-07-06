import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  QrCode, Star, Plus, Minus, Trash2, CheckCircle, X,
  Bell, CreditCard, Sparkles, LogOut, Utensils, Receipt,
  ChevronUp, ChevronDown, Wallet, Shield
} from 'lucide-react';

// ─── Table Binding Animation ─────────────────────────────────────────────────
function TableBindingScreen({ tableSession, onDone }) {
  const [phase, setPhase] = useState('scanning'); // 'scanning' | 'binding' | 'bound'

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('binding'), 900);
    const t2 = setTimeout(() => setPhase('bound'), 2000);
    const t3 = setTimeout(() => onDone(), 2900);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-obsidian flex items-center justify-center">
      <div className="flex flex-col items-center gap-8 text-center px-8">

        {/* Animated QR Ring */}
        <div className="relative w-32 h-32">
          <div className={`absolute inset-0 rounded-full border-2 transition-all duration-700 ${
            phase === 'bound' ? 'border-emerald-500 scale-110' : 'border-gold animate-ping opacity-40'
          }`} />
          <div className={`w-32 h-32 rounded-full border-2 flex items-center justify-center transition-all duration-700 ${
            phase === 'bound'
              ? 'border-emerald-500 bg-emerald-500/10'
              : 'border-gold/60 bg-gold/5'
          }`}>
            {phase === 'bound'
              ? <CheckCircle size={48} className="text-emerald-400 animate-bounce" />
              : <QrCode size={48} className="text-gold animate-pulse" />
            }
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-widest font-bold text-gold">
            {phase === 'scanning' && 'Reading QR Code...'}
            {phase === 'binding' && 'Binding Device to Table...'}
            {phase === 'bound' && 'Table Successfully Bound'}
          </p>
          <h2 className="font-serif text-3xl text-white font-bold tracking-wide">
            {phase === 'bound'
              ? `Table #${tableSession.tableNumber}`
              : 'Gusto Dine-In'}
          </h2>
          {phase !== 'bound' && (
            <div className="flex gap-1.5 justify-center mt-3">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-2 h-2 rounded-full bg-gold/60 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          )}
          {phase === 'bound' && (
            <p className="text-xs text-neutral-400 font-light mt-2">
              Your device is linked. Order directly from your seat.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Live Bill Drawer ─────────────────────────────────────────────────────────
function LiveBillDrawer({ isOpen, onClose, onCallWaiter, tableSession }) {
  const {
    tableCart, updateTableCartQty, removeFromTableCart,
    tableSubtotal, tableServiceCharge, tableTotal,
    submitDineInOrder
  } = useApp();

  const [billStep, setBillStep] = useState('bill'); // 'bill' | 'pay' | 'processing' | 'success'
  const [payMethod, setPayMethod] = useState('Paystack');
  const [result, setResult] = useState(null);

  const formattedNaira = (n) =>
    new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0 }).format(n);

  const handleSettle = async () => {
    setBillStep('processing');
    setTimeout(async () => {
      const res = await submitDineInOrder();
      if (res?.success) {
        setResult(res);
        setBillStep('success');
      } else {
        setBillStep('pay');
      }
    }, 2200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      <div onClick={onClose} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="absolute inset-y-0 right-0 w-full max-w-md glass-panel flex flex-col shadow-2xl">

        {/* Header */}
        <div className="px-6 py-5 border-b border-gold/15 flex justify-between items-center bg-obsidian-light">
          <div className="flex items-center gap-2">
            <Receipt size={18} className="text-gold" />
            <h3 className="font-serif text-lg text-white font-semibold">Table Bill</h3>
            <span className="text-[10px] bg-gold/10 border border-gold/30 text-gold px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              Table #{tableSession?.tableNumber}
            </span>
          </div>
          <button onClick={onClose} className="text-neutral-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">

          {/* BILL VIEW */}
          {billStep === 'bill' && (
            <>
              {tableCart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center gap-4 text-center py-20">
                  <Utensils size={44} className="text-neutral-600 animate-pulse" />
                  <div>
                    <p className="font-serif text-base text-neutral-400 font-bold">No items yet</p>
                    <p className="text-xs text-neutral-500 mt-1">Browse the menu and add dishes to your table order.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {tableCart.map(item => (
                    <div key={item._id} className="flex gap-3 p-3 rounded-lg bg-white/5 border border-white/5 items-center justify-between">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded object-cover border border-gold/15 shrink-0" />
                      <div className="flex-1 leading-tight min-w-0">
                        <h4 className="text-xs font-semibold text-white tracking-wide truncate">{item.name}</h4>
                        <span className="text-[10px] text-gold mt-0.5 block">{formattedNaira(item.price)}</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-obsidian border border-white/10 rounded p-1">
                        <button onClick={() => updateTableCartQty(item._id, item.quantity - 1)} className="p-0.5 text-neutral-400 hover:text-white">
                          <Minus size={10} />
                        </button>
                        <span className="text-xs font-bold text-white w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateTableCartQty(item._id, item.quantity + 1)} className="p-0.5 text-neutral-400 hover:text-white">
                          <Plus size={10} />
                        </button>
                      </div>
                      <button onClick={() => removeFromTableCart(item._id)} className="text-neutral-500 hover:text-red-400 transition-colors p-1 ml-1">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* PAYMENT VIEW */}
          {billStep === 'pay' && (
            <div className="space-y-5 text-neutral-200">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <h4 className="font-serif text-gold font-bold">Settle Bill</h4>
                <button type="button" onClick={() => setBillStep('bill')} className="text-[10px] text-neutral-500 hover:text-gold uppercase">
                  Back
                </button>
              </div>

              <div className="rounded-xl border border-white/5 bg-white/5 p-4 space-y-2 text-xs">
                <div className="flex justify-between text-neutral-400">
                  <span>Subtotal</span><span>{formattedNaira(tableSubtotal)}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Service Charge (5%)</span><span>{formattedNaira(tableServiceCharge)}</span>
                </div>
                <div className="h-px bg-white/10 w-full my-1" />
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-white font-serif">Total Due</span>
                  <span className="text-gold">{formattedNaira(tableTotal)}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold">Payment Method</span>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'Paystack', icon: <Sparkles size={15} />, label: 'Paystack' },
                    { id: 'Card', icon: <CreditCard size={15} />, label: 'Card' },
                  ].map(m => (
                    <button key={m.id} type="button" onClick={() => setPayMethod(m.id)}
                      className={`flex flex-col items-center justify-center p-3.5 border rounded-lg gap-2 transition-all cursor-pointer ${
                        payMethod === m.id
                          ? 'border-gold bg-gold/10 text-white shadow-gold-glow'
                          : 'border-white/5 bg-white/5 text-neutral-400 hover:bg-white/10'
                      }`}>
                      <span className={payMethod === m.id ? 'text-gold' : 'text-neutral-500'}>{m.icon}</span>
                      <span className="text-[10px] font-bold uppercase tracking-widest">{m.label}</span>
                    </button>
                  ))}
                  <button type="button" onClick={() => setPayMethod('Flutterwave')}
                    className={`col-span-2 flex items-center justify-center gap-2 p-3.5 border rounded-lg transition-all cursor-pointer ${
                      payMethod === 'Flutterwave'
                        ? 'border-gold bg-gold/10 text-white shadow-gold-glow'
                        : 'border-white/5 bg-white/5 text-neutral-400 hover:bg-white/10'
                    }`}>
                    <Wallet size={15} className="text-gold" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Flutterwave / Bank Transfer</span>
                  </button>
                </div>
              </div>

              <button onClick={handleSettle}
                className="w-full bg-gold-gradient text-obsidian py-3.5 rounded font-bold uppercase tracking-widest text-xs shadow-gold-glow-lg hover:opacity-90 transition-all mt-4 cursor-pointer">
                Confirm & Pay {formattedNaira(tableTotal)}
              </button>
            </div>
          )}

          {/* PROCESSING */}
          {billStep === 'processing' && (
            <div className="h-full flex flex-col items-center justify-center gap-5 text-center py-24">
              <div className="w-12 h-12 rounded-full border-2 border-gold/20 border-t-gold animate-spin" />
              <div>
                <h4 className="font-serif text-lg text-gold font-bold">Verifying Payment</h4>
                <p className="text-xs text-neutral-500 mt-1 max-w-[240px] mx-auto leading-relaxed">
                  Authorizing {payMethod} transaction. Please do not close.
                </p>
              </div>
            </div>
          )}

          {/* SUCCESS */}
          {billStep === 'success' && result && (
            <div className="h-full flex flex-col items-center justify-center gap-6 text-center py-12">
              <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold glow-gold animate-bounce">
                <CheckCircle size={32} />
              </div>
              <div>
                <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold">Payment Confirmed</span>
                <h4 className="font-serif text-2xl text-white font-semibold mt-1">Bill Settled!</h4>
                {result.orderNumber && (
                  <span className="text-gold font-bold text-xs mt-1 block">Ref: {result.orderNumber}</span>
                )}
              </div>
              <div className="flex items-center gap-1.5 border border-emerald-500/20 bg-emerald-500/5 px-4 py-2.5 rounded-full text-emerald-400 text-[10px] uppercase font-bold tracking-wider">
                <Sparkles size={12} className="animate-spin" />
                +{result.points || 0} loyalty points awarded!
              </div>
              <button onClick={onClose}
                className="w-full bg-gold-gradient text-obsidian py-3 rounded font-bold uppercase tracking-widest text-xs shadow-gold-glow cursor-pointer mt-2">
                Continue Dining
              </button>
            </div>
          )}
        </div>

        {/* Footer — settle CTA */}
        {billStep === 'bill' && tableCart.length > 0 && (
          <div className="px-6 py-5 border-t border-gold/15 bg-obsidian-light space-y-3">
            <div className="flex justify-between text-sm font-bold">
              <span className="text-white font-serif">Bill Total</span>
              <span className="text-gold">{formattedNaira(tableTotal)}</span>
            </div>
            <p className="text-[10px] text-neutral-500">Includes 5% service charge</p>
            <button onClick={() => setBillStep('pay')}
              className="w-full bg-gold-gradient text-obsidian py-3.5 rounded font-bold uppercase tracking-widest text-xs shadow-gold-glow-lg hover:opacity-90 transition-all cursor-pointer">
              Settle Bill
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Table Menu Page ─────────────────────────────────────────────────────
export default function TableMenuPage({ setActivePage }) {
  const {
    meals,
    tableSession, unbindTable,
    tableCart, addToTableCart, tableTotal,
    addNotification
  } = useApp();

  const [showBinding, setShowBinding] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [billOpen, setBillOpen] = useState(false);
  const [waiterCalled, setWaiterCalled] = useState(false);
  const [addedIds, setAddedIds] = useState({});

  const categories = ['All','Intercontinental Dishes','Nigerian Specials','Seafood','Pasta','Grills','Cocktails','Desserts','Wines','Beverages'];

  const filteredMeals = meals.filter(m => {
    const catOk = selectedCategory === 'All' || m.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const searchOk = m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q);
    return catOk && searchOk;
  });

  const formattedNaira = (n) =>
    new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0 }).format(n);

  const handleAdd = (item) => {
    addToTableCart(item, 1);
    setAddedIds(prev => ({ ...prev, [item._id]: true }));
    setTimeout(() => setAddedIds(prev => ({ ...prev, [item._id]: false })), 1500);
  };

  const handleCallWaiter = () => {
    setWaiterCalled(true);
    addNotification('Waiter Notified', `A Gusto server is on their way to Table #${tableSession?.tableNumber}.`);
    setTimeout(() => setWaiterCalled(false), 4000);
  };

  if (!tableSession) return (
    <div className="max-w-xl mx-auto px-6 py-20 text-center space-y-6 font-sans">
      <QrCode size={64} className="text-gold mx-auto opacity-40" />
      <h2 className="font-serif text-2xl text-white font-bold">No Table Session Active</h2>
      <p className="text-xs text-neutral-500">Scan a Gusto table QR code or use the Demo button to start a dine-in session.</p>
      <button onClick={() => setActivePage('home')} className="border border-gold/40 text-gold px-6 py-2.5 rounded text-xs font-bold uppercase tracking-widest hover:bg-gold/10 transition-colors">
        Back to Home
      </button>
    </div>
  );

  return (
    <div className="min-h-screen font-sans relative">

      {/* Binding Animation Overlay */}
      {showBinding && (
        <TableBindingScreen tableSession={tableSession} onDone={() => setShowBinding(false)} />
      )}

      {/* ── Page Header ─────────────────────────────────────── */}
      <div className="sticky top-16 z-30 bg-obsidian/95 backdrop-blur-md border-b border-gold/15 px-6 md:px-12 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">

          {/* Table badge */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gold/10 border border-gold/40 px-4 py-2 rounded-full shadow-gold-glow">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold text-white tracking-wide">Table #{tableSession.tableNumber}</span>
              <span className="text-[10px] text-gold font-bold uppercase">Dine-In</span>
            </div>
            <button
              onClick={handleCallWaiter}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                waiterCalled
                  ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/40'
                  : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-amber-500/10 hover:border-amber-500/40 hover:text-amber-300'
              }`}
            >
              <Bell size={12} />
              {waiterCalled ? 'Waiter Coming!' : 'Call Waiter'}
            </button>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Bill summary pill */}
            {tableCart.length > 0 && (
              <button
                onClick={() => setBillOpen(true)}
                className="flex items-center gap-2 bg-gold/10 border border-gold/40 px-4 py-2 rounded-full text-xs font-bold text-gold shadow-gold-glow hover:bg-gold/20 transition-colors cursor-pointer"
              >
                <Receipt size={13} />
                {tableCart.length} item{tableCart.length !== 1 ? 's' : ''} · {formattedNaira(tableTotal)}
              </button>
            )}
            <button
              onClick={() => { unbindTable(); setActivePage('home'); }}
              className="flex items-center gap-1.5 text-[10px] text-neutral-500 hover:text-red-400 transition-colors uppercase font-bold tracking-wider cursor-pointer px-2"
            >
              <LogOut size={12} />
              Leave Table
            </button>
          </div>
        </div>
      </div>

      {/* ── Page Content ─────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-8">

        {/* Page intro */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[10px] text-gold uppercase tracking-widest font-bold">IN-RESTAURANT DIGITAL MENU</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-white font-bold tracking-tight">
            Table #{tableSession.tableNumber} — Order Directly
          </h1>
          <p className="text-xs text-neutral-400 font-light leading-relaxed">
            Browse Gusto's full menu, add to your table, and settle the bill — all from your seat. No waiting.
          </p>
        </div>

        {/* Category Pills + Search */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex gap-2 overflow-x-auto pb-2 text-xs font-bold uppercase tracking-widest">
            {categories.map(cat => (
              <button key={cat} onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full shrink-0 transition-all cursor-pointer border ${
                  selectedCategory === cat
                    ? 'border-gold bg-gold/10 text-white shadow-gold-glow'
                    : 'border-white/5 bg-white/5 text-neutral-400 hover:bg-white/10 hover:text-white'
                }`}>
                {cat}
              </button>
            ))}
          </div>
          <input
            type="text"
            placeholder="Search dishes..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full sm:w-56 bg-obsidian-light border border-gold-muted/40 rounded-full px-5 py-2.5 text-xs text-white focus:outline-none focus:border-gold placeholder-neutral-500 shrink-0"
          />
        </div>

        {/* Menu Grid */}
        {filteredMeals.length === 0 ? (
          <div className="text-center py-20 text-neutral-500 font-serif text-base font-bold uppercase tracking-widest">
            No matching dishes found.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredMeals.map(item => (
              <div key={item._id} className="glass-card rounded-2xl overflow-hidden flex flex-col group border border-gold-muted/20 relative">
                <div className="w-full h-52 overflow-hidden relative">
                  <img src={item.image} alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {item.isChefSpecial && (
                    <div className="absolute top-3 left-3 bg-gold/80 text-obsidian text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded">
                      Chef's Pick
                    </div>
                  )}
                  {/* QR Dine-in badge */}
                  <div className="absolute top-3 right-3 bg-obsidian-light/90 backdrop-blur border border-gold/30 text-gold text-[8px] font-bold uppercase px-2 py-0.5 rounded flex items-center gap-1">
                    <QrCode size={8} /> Dine-In
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-serif text-sm text-white font-bold tracking-wide truncate max-w-[190px]" title={item.name}>{item.name}</h4>
                      <span className="text-xs font-bold text-gold shrink-0">{formattedNaira(item.price)}</span>
                    </div>
                    <p className="text-[11px] text-neutral-400 font-light leading-relaxed h-12 overflow-hidden">{item.description}</p>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] bg-white/5 border border-white/5 text-neutral-400 font-bold px-2 py-0.5 rounded">{item.prepTime}</span>
                      <div className="flex items-center gap-0.5 text-[9px] font-bold text-neutral-400">
                        <Star size={10} className="text-gold fill-gold" />
                        <span>{item.rating}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleAdd(item)}
                      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded font-bold text-[10px] uppercase tracking-wider cursor-pointer transition-all duration-300 ${
                        addedIds[item._id]
                          ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/40'
                          : 'bg-gold-gradient text-obsidian shadow-gold-glow hover:opacity-90'
                      }`}
                    >
                      <Plus size={11} />
                      {addedIds[item._id] ? 'Added!' : 'Add to Table'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Floating Bill Button ─────────────────────────────── */}
      {tableCart.length > 0 && !billOpen && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
          <button
            onClick={() => setBillOpen(true)}
            className="flex items-center gap-3 bg-gold-gradient text-obsidian px-6 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest shadow-gold-glow-lg hover:scale-105 transition-all cursor-pointer"
          >
            <Receipt size={16} />
            View Bill · {formattedNaira(tableTotal)}
            <span className="bg-obsidian/30 text-obsidian px-2 py-0.5 rounded-full text-[10px] font-bold">
              {tableCart.length}
            </span>
          </button>
        </div>
      )}

      {/* ── Live Bill Drawer ─────────────────────────────────── */}
      <LiveBillDrawer
        isOpen={billOpen}
        onClose={() => setBillOpen(false)}
        onCallWaiter={handleCallWaiter}
        tableSession={tableSession}
      />
    </div>
  );
}
