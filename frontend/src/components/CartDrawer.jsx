import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, ShoppingBag, Plus, Minus, CreditCard, Landmark, CheckCircle, MapPin, Sparkles } from 'lucide-react';

export default function CartDrawer({ isOpen, toggleCart, setActivePage }) {
  const { 
    cart, 
    updateCartQty, 
    removeFromCart, 
    cartSubtotal, 
    cartDeliveryFee, 
    cartTotal,
    submitOrder,
    user
  } = useApp();

  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' | 'details' | 'processing' | 'success'
  const [address, setAddress] = useState(user?.savedAddresses?.[0] || '');
  const [deliveryZone, setDeliveryZone] = useState('Wuse II');
  const [paymentMethod, setPaymentMethod] = useState('Paystack');
  const [placedOrderDetails, setPlacedOrderDetails] = useState(null);
  const [pointsAwarded, setPointsAwarded] = useState(0);

  const abujaZones = [
    { name: 'Wuse II', fee: 3500 },
    { name: 'Maitama', fee: 3500 },
    { name: 'Asokoro', fee: 4000 },
    { name: 'Gwarinpa', fee: 4500 },
    { name: 'Central Area', fee: 3000 }
  ];

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first to place your order!");
      setActivePage('auth');
      toggleCart();
      return;
    }
    if (!address) {
      alert("Please specify a delivery address!");
      return;
    }

    setCheckoutStep('processing');
    
    // Simulate premium payment processing delay
    setTimeout(async () => {
      const selectedZone = abujaZones.find(z => z.name === deliveryZone);
      const deliveryFee = selectedZone ? selectedZone.fee : 3500;
      const total = cartSubtotal + deliveryFee;

      const success = await submitOrder({
        address,
        deliveryZone,
        paymentMethod
      });

      if (success) {
        const generatedNum = 'GST-' + Math.floor(100000 + Math.random() * 900000);
        setPointsAwarded(Math.floor(total / 1000));
        setPlacedOrderDetails({
          orderNumber: generatedNum,
          total,
          deliveryAddress: address,
          deliveryZone
        });
        setCheckoutStep('success');
      } else {
        setCheckoutStep('cart');
        alert("Checkout failed. Please try again.");
      }
    }, 2000);
  };

  const formattedNaira = (num) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0 }).format(num);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Background black dim overlay */}
      <div 
        onClick={toggleCart} 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity" 
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md glass-panel flex flex-col shadow-2xl relative">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-gold/15 flex justify-between items-center bg-obsidian-light">
            <div className="flex items-center gap-2">
              <ShoppingBag size={18} className="text-gold" />
              <h3 className="font-serif text-lg text-white font-semibold">Gusto Selection</h3>
            </div>
            <button 
              onClick={toggleCart} 
              className="text-neutral-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            
            {/* STEP 1: CART OVERVIEW */}
            {checkoutStep === 'cart' && (
              <>
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-20 text-neutral-500">
                    <ShoppingBag size={48} className="text-neutral-600 animate-bounce" />
                    <div>
                      <p className="font-serif text-base text-neutral-400 font-bold">Your Selection is Empty</p>
                      <p className="text-xs text-neutral-500 mt-1">Explore our digital menu to select premium dishes.</p>
                    </div>
                    <button 
                      onClick={() => { setActivePage('menu'); toggleCart(); }} 
                      className="border border-gold text-gold hover:bg-gold/15 px-6 py-2 rounded text-xs uppercase font-bold tracking-widest transition-colors mt-2"
                    >
                      Browse Menu
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item._id} className="flex gap-4 p-3 rounded-lg bg-white/5 border border-white/5 items-center justify-between">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-14 h-14 rounded-md object-cover border border-gold/15" 
                        />
                        <div className="flex-1 leading-tight">
                          <h4 className="text-xs font-semibold text-white tracking-wide">{item.name}</h4>
                          <span className="text-[10px] text-gold mt-1 block">{formattedNaira(item.price)}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-obsidian-light border border-white/10 rounded-md p-1">
                          <button 
                            onClick={() => updateCartQty(item._id, item.quantity - 1)}
                            className="p-1 text-neutral-400 hover:text-white"
                          >
                            <Minus size={11} />
                          </button>
                          <span className="text-xs font-semibold text-white w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateCartQty(item._id, item.quantity + 1)}
                            className="p-1 text-neutral-400 hover:text-white"
                          >
                            <Plus size={11} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* STEP 2: SHIPPING DETAILS & BILLING FLOW */}
            {checkoutStep === 'details' && (
              <form onSubmit={handleCheckoutSubmit} className="space-y-5 text-neutral-200">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <h4 className="font-serif text-gold font-bold">Delivery Details</h4>
                  <button 
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="text-[10px] text-neutral-500 hover:text-gold uppercase"
                  >
                    Back to cart
                  </button>
                </div>

                {/* Abuja Delivery Zones */}
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold">Select Delivery Zone</label>
                  <select 
                    value={deliveryZone}
                    onChange={(e) => setDeliveryZone(e.target.value)}
                    className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
                  >
                    {abujaZones.map(z => (
                      <option key={z.name} value={z.name}>{z.name} ({formattedNaira(z.fee)} dispatch)</option>
                    ))}
                  </select>
                </div>

                {/* Exact Address input */}
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold">Delivery Address</label>
                  <textarea 
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                    placeholder="Enter house/office number, street address, and landmarks in Abuja"
                    className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold h-20 resize-none"
                  />
                </div>

                {/* Select Premium Payment Gateways */}
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold mb-1">Select Payment System</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Paystack')}
                      className={`flex flex-col items-center justify-center p-3.5 border rounded-lg transition-all duration-300 gap-2 cursor-pointer ${
                        paymentMethod === 'Paystack' 
                          ? 'border-gold bg-gold/10 text-white shadow-gold-glow' 
                          : 'border-white/5 bg-white/5 text-neutral-400 hover:bg-white/10'
                      }`}
                    >
                      <Sparkles size={16} className={paymentMethod === 'Paystack' ? 'text-gold' : 'text-neutral-500'} />
                      <span className="text-[10px] font-bold tracking-widest uppercase">Paystack</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Card')}
                      className={`flex flex-col items-center justify-center p-3.5 border rounded-lg transition-all duration-300 gap-2 cursor-pointer ${
                        paymentMethod === 'Card' 
                          ? 'border-gold bg-gold/10 text-white shadow-gold-glow' 
                          : 'border-white/5 bg-white/5 text-neutral-400 hover:bg-white/10'
                      }`}
                    >
                      <CreditCard size={16} className={paymentMethod === 'Card' ? 'text-gold' : 'text-neutral-500'} />
                      <span className="text-[10px] font-bold tracking-widest uppercase">Card Payment</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Flutterwave')}
                      className={`col-span-2 flex items-center justify-center gap-2 p-3.5 border rounded-lg transition-all duration-300 cursor-pointer ${
                        paymentMethod === 'Flutterwave' 
                          ? 'border-gold bg-gold/10 text-white shadow-gold-glow' 
                          : 'border-white/5 bg-white/5 text-neutral-400 hover:bg-white/10'
                      }`}
                    >
                      <Landmark size={15} className="text-gold" />
                      <span className="text-[10px] font-bold tracking-widest uppercase">Flutterwave / Bank Transfer</span>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold-gradient text-obsidian py-3.5 rounded font-bold uppercase tracking-widest text-xs shadow-gold-glow-lg hover:opacity-90 transition-opacity mt-4 cursor-pointer"
                >
                  Pay & Place Order
                </button>
              </form>
            )}

            {/* STEP 3: TRANSACTION SPINNING */}
            {checkoutStep === 'processing' && (
              <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-24 text-neutral-300">
                <div className="w-12 h-12 rounded-full border-2 border-gold/20 border-t-gold animate-spin"></div>
                <div>
                  <h4 className="font-serif text-lg text-gold font-bold">Verifying Payment</h4>
                  <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                    Authorizing security transaction using secure {paymentMethod} API gateways. Please do not close or reload.
                  </p>
                </div>
              </div>
            )}

            {/* STEP 4: SUCCESS SPLASH SCREEN */}
            {checkoutStep === 'success' && placedOrderDetails && (
              <div className="h-full flex flex-col items-center justify-center text-center gap-6 py-12 text-neutral-300">
                <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold glow-gold animate-bounce">
                  <CheckCircle size={32} />
                </div>
                
                <div className="leading-tight">
                  <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold">Transaction Success</span>
                  <h4 className="font-serif text-2xl text-white font-semibold mt-1">Order Confirmed!</h4>
                  <span className="text-gold font-bold text-xs mt-1 block">Invoice: {placedOrderDetails.orderNumber}</span>
                </div>

                <div className="w-full border border-gold/10 bg-white/5 rounded-xl p-4 text-left text-xs leading-loose space-y-1">
                  <div className="flex justify-between border-b border-white/5 pb-2 mb-2">
                    <span className="text-neutral-500 font-semibold uppercase text-[9px] tracking-wider">Details</span>
                    <span className="text-neutral-500 font-semibold uppercase text-[9px] tracking-wider">Status: Preparing</span>
                  </div>
                  <p className="flex justify-between">
                    <span className="text-neutral-400">Total Charged:</span>
                    <span className="text-white font-bold">{formattedNaira(placedOrderDetails.total)}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-neutral-400">Abuja Zone:</span>
                    <span className="text-white font-semibold">{placedOrderDetails.deliveryZone}</span>
                  </p>
                  <p className="flex justify-between items-start leading-tight mt-1">
                    <span className="text-neutral-400 shrink-0 mt-0.5">Address:</span>
                    <span className="text-white font-light text-right text-[11px] truncate max-w-[200px]" title={placedOrderDetails.deliveryAddress}>
                      {placedOrderDetails.deliveryAddress}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-1.5 border border-emerald-500/20 bg-emerald-500/5 px-4 py-2.5 rounded-full text-emerald-400 text-[10px] uppercase font-bold tracking-wider leading-none">
                  <Sparkles size={12} className="animate-spin" />
                  Loyalty rewards: +{pointsAwarded} points accrued!
                </div>

                <div className="flex flex-col gap-2.5 w-full mt-4">
                  <button 
                    onClick={() => {
                      setCheckoutStep('cart');
                      setActivePage('dispatch'); // Switch to delivery tracking screen!
                      toggleCart();
                    }}
                    className="w-full bg-gold-gradient text-obsidian py-3 rounded font-bold uppercase tracking-widest text-xs shadow-gold-glow cursor-pointer"
                  >
                    Track Delivery Live
                  </button>
                  <button 
                    onClick={() => {
                      setCheckoutStep('cart');
                      toggleCart();
                    }}
                    className="w-full border border-white/10 hover:bg-white/5 py-3 rounded text-xs uppercase tracking-widest font-semibold cursor-pointer"
                  >
                    Continue Dining
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Footer Billing Total Column */}
          {cart.length > 0 && checkoutStep === 'cart' && (
            <div className="px-6 py-6 border-t border-gold/15 bg-obsidian-light text-neutral-200">
              <div className="space-y-2 text-xs leading-loose">
                <div className="flex justify-between">
                  <span className="text-neutral-500 font-semibold">Subtotal</span>
                  <span className="text-neutral-300">{formattedNaira(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500 font-semibold">Abuja Delivery</span>
                  <span className="text-neutral-300">{formattedNaira(cartDeliveryFee)}</span>
                </div>
                <div className="h-px bg-white/10 w-full my-2"></div>
                <div className="flex justify-between text-sm">
                  <span className="text-white font-bold font-serif">Total Payment</span>
                  <span className="text-gold font-bold tracking-wide">{formattedNaira(cartTotal)}</span>
                </div>
              </div>

              <button
                onClick={() => setCheckoutStep('details')}
                className="w-full bg-gold-gradient text-obsidian py-3.5 rounded font-bold uppercase tracking-widest text-xs shadow-gold-glow-lg hover:opacity-90 transition-all duration-300 mt-5 cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
