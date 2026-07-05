import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CreditCard, ShoppingBag, MapPin, Truck, Award, ShieldCheck, ArrowLeft, ArrowRight, Building, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Checkout() {
  const { cart, user, placeOrder } = useApp();
  const navigate = useNavigate();

  // Redirect if cart is empty
  React.useEffect(() => {
    if (cart.length === 0) {
      navigate('/menu');
    }
  }, [cart, navigate]);

  // Form State
  const [deliveryType, setDeliveryType] = useState('Delivery'); // Delivery, Pickup
  const [selectedAddress, setSelectedAddress] = useState(user?.addresses[0] || '');
  const [customAddress, setCustomAddress] = useState('');
  const [phone, setPhone] = useState('+234 803 123 4567');
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [notes, setNotes] = useState('');

  // Loyalty Points State
  const [redeemPoints, setRedeemPoints] = useState(false);
  
  // Payment State
  const [paymentMethod, setPaymentMethod] = useState('Paystack'); // Paystack, Flutterwave, Card, Bank
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [bankReceiptUploaded, setBankReceiptUploaded] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  if (cart.length === 0) return null;

  // Cost Calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.menuItem.price * item.quantity), 0);
  const deliveryFee = deliveryType === 'Delivery' ? 3500 : 0;
  
  // 1 point = N10 discount
  const pointsAvailable = user?.loyaltyPoints || 0;
  const maxPointsDiscount = pointsAvailable * 10;
  const pointsDiscountRedeemed = redeemPoints ? Math.min(maxPointsDiscount, subtotal) : 0;
  const pointsUsed = redeemPoints ? Math.min(pointsAvailable, Math.ceil(subtotal / 10)) : 0;

  const total = subtotal + deliveryFee - pointsDiscountRedeemed;

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    
    // Simulate payment processor latency
    setTimeout(() => {
      const finalAddress = deliveryType === 'Delivery' 
        ? (selectedAddress === 'custom' || !selectedAddress ? customAddress : selectedAddress)
        : 'Pickup at Gana St, Maitama';

      const orderId = placeOrder({
        phone,
        name,
        email,
        subtotal,
        total,
        type: deliveryType,
        address: finalAddress,
        paymentMethod,
        pointsRedeemed: pointsUsed
      });

      setIsProcessing(false);
      navigate('/order-tracking');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-luxury-black pt-28 pb-20 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Back navigation */}
        <button 
          onClick={() => navigate('/menu')}
          className="flex items-center gap-2 text-zinc-400 hover:text-gold text-xs uppercase tracking-widest mb-8 font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Menu</span>
        </button>

        {/* Title */}
        <h1 className="font-playfair text-3xl md:text-5xl text-white font-bold mb-10">Secure Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left Columns (Form Controls) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* 1. Fulfillment Selection */}
            <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 space-y-4">
              <h3 className="font-playfair text-lg text-white font-bold flex items-center gap-2">
                <Truck className="w-5 h-5 text-gold" />
                <span>1. Fulfillment Mode</span>
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setDeliveryType('Delivery')}
                  className={`p-4 rounded-xl border text-center flex flex-col items-center gap-2 transition-all ${
                    deliveryType === 'Delivery'
                      ? 'border-gold bg-gold/5 text-white'
                      : 'border-zinc-800 bg-luxury-black text-zinc-400'
                  }`}
                >
                  <Truck className="w-5 h-5 text-gold" />
                  <span className="text-xs font-semibold uppercase tracking-wider">White-Glove Delivery</span>
                  <span className="text-[10px] text-zinc-500">Maitama, Asokoro, Wuse, Jabi (₦3,500)</span>
                </button>

                <button
                  onClick={() => setDeliveryType('Pickup')}
                  className={`p-4 rounded-xl border text-center flex flex-col items-center gap-2 transition-all ${
                    deliveryType === 'Pickup'
                      ? 'border-gold bg-gold/5 text-white'
                      : 'border-zinc-800 bg-luxury-black text-zinc-400'
                  }`}
                >
                  <Building className="w-5 h-5 text-gold" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Self Collection</span>
                  <span className="text-[10px] text-zinc-500">Gana St, Maitama (Free)</span>
                </button>
              </div>
            </div>

            {/* 2. Delivery Address / Details */}
            <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 space-y-6">
              <h3 className="font-playfair text-lg text-white font-bold flex items-center gap-2">
                <MapPin className="w-5 h-5 text-gold" />
                <span>2. Delivery Destination</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Contact Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-luxury-black border border-zinc-800 text-xs px-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Contact Phone</label>
                  <input 
                    type="text" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full bg-luxury-black border border-zinc-800 text-xs px-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white"
                  />
                </div>
              </div>

              {deliveryType === 'Delivery' && (
                <div className="space-y-4">
                  {user && user.addresses.length > 0 && (
                    <div className="space-y-2">
                      <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold block">Select Saved Address</label>
                      <div className="space-y-2">
                        {user.addresses.map((addr) => (
                          <label 
                            key={addr}
                            className={`flex items-center gap-3 p-3 rounded-lg border text-xs cursor-pointer ${
                              selectedAddress === addr ? 'border-gold bg-gold/5 text-white' : 'border-zinc-800 bg-luxury-black text-zinc-400'
                            }`}
                          >
                            <input 
                              type="radio" 
                              name="address" 
                              checked={selectedAddress === addr}
                              onChange={() => setSelectedAddress(addr)}
                              className="accent-gold hidden"
                            />
                            <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${selectedAddress === addr ? 'border-gold' : 'border-zinc-600'}`}>
                              {selectedAddress === addr && <div className="w-1.5 h-1.5 rounded-full bg-gold" />}
                            </div>
                            <span>{addr}</span>
                          </label>
                        ))}
                        <label 
                          className={`flex items-center gap-3 p-3 rounded-lg border text-xs cursor-pointer ${
                            selectedAddress === 'custom' ? 'border-gold bg-gold/5 text-white' : 'border-zinc-800 bg-luxury-black text-zinc-400'
                          }`}
                        >
                          <input 
                            type="radio" 
                            name="address" 
                            checked={selectedAddress === 'custom'}
                            onChange={() => setSelectedAddress('custom')}
                            className="accent-gold hidden"
                          />
                          <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${selectedAddress === 'custom' ? 'border-gold' : 'border-zinc-600'}`}>
                            {selectedAddress === 'custom' && <div className="w-1.5 h-1.5 rounded-full bg-gold" />}
                          </div>
                          <span>Enter Custom Address</span>
                        </label>
                      </div>
                    </div>
                  )}

                  {(selectedAddress === 'custom' || !user || user.addresses.length === 0) && (
                    <div className="space-y-2">
                      <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Delivery Address (Abuja)</label>
                      <textarea
                        rows="3"
                        placeholder="Suite/Apartment No, Street Address, District..."
                        value={customAddress}
                        onChange={(e) => setCustomAddress(e.target.value)}
                        className="w-full bg-luxury-black border border-zinc-800 text-xs p-4 rounded-lg focus:outline-none focus:border-gold text-white resize-none"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Special Delivery Instructions</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Ring bell, Leave with gate security..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-luxury-black border border-zinc-800 text-xs px-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* 3. Payment Integrations */}
            <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 space-y-6">
              <h3 className="font-playfair text-lg text-white font-bold flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-gold" />
                <span>3. Payment Integration</span>
              </h3>

              {/* Processor Selection Tabs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 border-b border-zinc-800 pb-4">
                {[
                  { id: 'Paystack', label: 'Paystack' },
                  { id: 'Flutterwave', label: 'Flutterwave' },
                  { id: 'Card', label: 'Credit/Debit Card' },
                  { id: 'Bank', label: 'Bank Transfer' }
                ].map((pm) => (
                  <button
                    key={pm.id}
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`text-xs py-2.5 rounded-lg border text-center transition-all ${
                      paymentMethod === pm.id
                        ? 'border-gold bg-gold/10 text-gold font-semibold'
                        : 'border-zinc-800 bg-luxury-black text-zinc-400'
                    }`}
                  >
                    {pm.label}
                  </button>
                ))}
              </div>

              {/* Payment Details Container */}
              <div className="p-4 bg-luxury-black rounded-xl border border-zinc-800">
                {paymentMethod === 'Paystack' && (
                  <div className="text-center py-6 space-y-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-950/40 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h4 className="text-sm font-semibold text-white">Paystack Secured WebPay</h4>
                    <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                      You will pay ₦{total.toLocaleString()} using the Paystack portal. Cards, Bank app, and USSD transfers supported.
                    </p>
                  </div>
                )}

                {paymentMethod === 'Flutterwave' && (
                  <div className="text-center py-6 space-y-3">
                    <div className="w-12 h-12 rounded-full bg-orange-950/40 border border-orange-500/20 flex items-center justify-center mx-auto text-orange-400">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h4 className="text-sm font-semibold text-white">Flutterwave Rave Portal</h4>
                    <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                      Redirect to Flutterwave to securely process payments using local card channels, Barter, and Mobile Money.
                    </p>
                  </div>
                )}

                {paymentMethod === 'Card' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[9px] text-zinc-500 uppercase tracking-widest">Cardholder Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="w-full bg-luxury-charcoal border border-zinc-850 text-xs px-3 py-2.5 rounded-lg text-white" 
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-2 space-y-2">
                        <label className="text-[9px] text-zinc-500 uppercase tracking-widest">Card Number</label>
                        <input 
                          type="text" 
                          placeholder="4000 1234 5678 9010" 
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full bg-luxury-charcoal border border-zinc-850 text-xs px-3 py-2.5 rounded-lg text-white" 
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-2">
                          <label className="text-[9px] text-zinc-500 uppercase tracking-widest">Expiry</label>
                          <input 
                            type="text" 
                            placeholder="MM/YY" 
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full bg-luxury-charcoal border border-zinc-850 text-xs px-3 py-2.5 rounded-lg text-white" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] text-zinc-500 uppercase tracking-widest">CVV</label>
                          <input 
                            type="text" 
                            placeholder="123" 
                            value={cardCVV}
                            onChange={(e) => setCardCVV(e.target.value)}
                            className="w-full bg-luxury-charcoal border border-zinc-850 text-xs px-3 py-2.5 rounded-lg text-white" 
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'Bank' && (
                  <div className="space-y-4 py-2">
                    <div className="p-4 bg-luxury-charcoal rounded-lg border border-zinc-800 text-xs space-y-2">
                      <p className="text-zinc-400">Transfer total amount to Gusto Abuja corporate vault:</p>
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800 font-mono text-white">
                        <div>Bank Name:</div>
                        <div className="font-semibold">Guaranty Trust Bank (GTB)</div>
                        <div>Account Name:</div>
                        <div className="font-semibold">Gusto Restaurant Abuja</div>
                        <div>Account Number:</div>
                        <div className="font-semibold text-gold text-sm">0123456789</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setBankReceiptUploaded(!bankReceiptUploaded)}
                        className={`text-xs px-4 py-2 rounded-lg border transition-colors flex items-center gap-2 ${
                          bankReceiptUploaded ? 'border-emerald-500 bg-emerald-950/20 text-emerald-400' : 'border-gold text-gold hover:bg-gold/10'
                        }`}
                      >
                        {bankReceiptUploaded ? <CheckCircle2 className="w-4 h-4" /> : null}
                        <span>{bankReceiptUploaded ? 'Receipt Uploaded' : 'Upload Transfer Receipt'}</span>
                      </button>
                      <span className="text-[10px] text-zinc-500">Fast-tracks kitchen approval.</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column (Summary sticky sidebar) */}
          <div className="space-y-6">
            
            {/* Order Review List */}
            <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 space-y-4">
              <h3 className="font-playfair text-lg text-white font-bold flex items-center gap-2 border-b border-zinc-800 pb-3">
                <ShoppingBag className="w-5 h-5 text-gold" />
                <span>Order Summary</span>
              </h3>

              <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-start gap-4 text-xs">
                    <div className="min-w-0">
                      <p className="text-white font-semibold truncate">{item.quantity}x {item.menuItem.name}</p>
                      {item.selectedSides && <p className="text-[10px] text-zinc-500 font-light mt-0.5">Side: {item.selectedSides}</p>}
                    </div>
                    <span className="font-mono text-zinc-400 shrink-0">₦{(item.menuItem.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              {/* Loyalty Reward redemption logic */}
              {user && pointsAvailable > 0 && (
                <div className="p-3 bg-luxury-black border border-gold-light/20 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="flex items-center gap-1 text-gold font-semibold">
                      <Award className="w-3.5 h-3.5" />
                      <span>Gusto Loyalty Rewards</span>
                    </span>
                    <span className="font-mono text-zinc-400">{pointsAvailable} Points</span>
                  </div>
                  <p className="text-[10px] text-zinc-500 font-light leading-relaxed">
                    Redeem your points to save up to ₦{Math.min(maxPointsDiscount, subtotal).toLocaleString()} off your bill.
                  </p>
                  <label className="flex items-center gap-2 text-xs text-white font-semibold cursor-pointer pt-1">
                    <input 
                      type="checkbox" 
                      checked={redeemPoints}
                      onChange={(e) => setRedeemPoints(e.target.checked)}
                      className="accent-gold w-4 h-4"
                    />
                    <span>Redeem points for discount</span>
                  </label>
                </div>
              )}

              {/* Detailed Breakdown */}
              <div className="pt-4 border-t border-zinc-800 space-y-2 text-xs text-zinc-400 font-light">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono text-white font-semibold">₦{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-mono text-white font-semibold">₦{deliveryFee.toLocaleString()}</span>
                </div>
                {pointsDiscountRedeemed > 0 && (
                  <div className="flex justify-between text-gold">
                    <span>Loyalty Points Discount</span>
                    <span className="font-mono font-semibold">-₦{pointsDiscountRedeemed.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-white font-bold pt-3 border-t border-zinc-800">
                  <span>Total Amount</span>
                  <span className="font-mono text-gold text-base">₦{total.toLocaleString()}</span>
                </div>
              </div>

              {/* Place Order Trigger */}
              <button
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="w-full bg-gold-gradient hover:bg-gold-gradient-hover text-luxury-black font-bold text-sm uppercase tracking-widest py-4 rounded-full transition-all duration-300 shadow-[0_4px_25px_rgba(212,175,55,0.3)] mt-2 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-luxury-black border-t-transparent rounded-full animate-spin" />
                    <span>Processing Payment...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm & Pay Bill</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
