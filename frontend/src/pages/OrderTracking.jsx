import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Clock, Truck, ShieldCheck, CheckCircle2, ChevronRight, Phone, MessageSquare, ArrowLeft, RefreshCw, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

export default function OrderTracking() {
  const { orders, activeTrackingOrder, setActiveTrackingOrder, riders } = useApp();
  const navigate = useNavigate();

  // Find the order currently tracked
  const trackedOrder = orders.find(o => o.id === activeTrackingOrder) || orders[0];
  
  // Simulated map coordinates state for rider motion
  const [riderPosition, setRiderPosition] = useState({ x: 30, y: 70 });
  const [mapScale, setMapScale] = useState(1);

  // Animate the rider on the map during "Out for Delivery" phase
  useEffect(() => {
    if (!trackedOrder || trackedOrder.status !== 'Out for Delivery') {
      if (trackedOrder?.status === 'Delivered') {
        setRiderPosition({ x: 80, y: 25 }); // Destination reached
      } else {
        setRiderPosition({ x: 30, y: 70 }); // Starting kitchen point
      }
      return;
    }

    const interval = setInterval(() => {
      setRiderPosition(prev => {
        const nextX = prev.x + (80 - 30) / 10;
        const nextY = prev.y + (25 - 70) / 10;
        
        if (nextX >= 80) {
          clearInterval(interval);
          return { x: 80, y: 25 };
        }
        return { x: nextX, y: nextY };
      });
    }, 1500); // Progress rider every 1.5s

    return () => clearInterval(interval);
  }, [trackedOrder?.status]);

  if (!trackedOrder) {
    return (
      <div className="min-h-screen bg-luxury-black pt-28 flex flex-col items-center justify-center text-center p-6">
        <ShoppingBag className="text-zinc-600 w-12 h-12 mb-4" />
        <h2 className="font-playfair text-xl text-white font-bold">No Active Tracking Order</h2>
        <p className="text-xs text-zinc-500 max-w-sm mt-1">Place an order or check your profile history to track previous orders.</p>
        <button 
          onClick={() => navigate('/menu')}
          className="bg-gold text-luxury-black text-xs font-semibold px-6 py-2.5 rounded-full mt-4"
        >
          BROWSE DIGITAL MENU
        </button>
      </div>
    );
  }

  // Get assigned rider details
  const riderInfo = riders.find(r => r.id === trackedOrder.rider);

  const statuses = [
    { id: 'Preparing', label: 'Preparing', desc: 'Crafting culinary delicacies', icon: Clock },
    { id: 'Ready', label: 'Ready', desc: 'Quality checked & packed', icon: ShieldCheck },
    { id: 'Out for Delivery', label: 'On Route', desc: 'Rider dispatch in transit', icon: Truck },
    { id: 'Delivered', label: 'Delivered', desc: 'Delivered to your address', icon: CheckCircle2 }
  ];

  // Helper to determine active index
  const getActiveIndex = (status) => {
    if (status === 'Preparing') return 0;
    if (status === 'Ready') return 1;
    if (status === 'Out for Delivery') return 2;
    if (status === 'Delivered') return 3;
    return 0;
  };

  const activeIndex = getActiveIndex(trackedOrder.status);

  return (
    <div className="min-h-screen bg-luxury-black pt-28 pb-20 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Top bar with back option */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 border-b border-zinc-800 pb-5">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('/menu')}
              className="p-2 rounded-full bg-luxury-charcoal hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-playfair text-xl md:text-2xl text-white font-bold">Track Order</h1>
                <span className="text-gold font-mono text-sm font-semibold">{trackedOrder.id}</span>
              </div>
              <p className="text-[10px] text-zinc-500">Placed: {new Date(trackedOrder.createdAt).toLocaleTimeString()}</p>
            </div>
          </div>

          {/* Quick status check for dashboard simulation */}
          <div className="flex gap-2 text-xs font-semibold bg-luxury-charcoal p-1.5 rounded-lg border border-zinc-800">
            {orders.slice(0, 3).map((o) => (
              <button
                key={o.id}
                onClick={() => setActiveTrackingOrder(o.id)}
                className={`px-3 py-1 rounded-md transition-all ${
                  trackedOrder.id === o.id ? 'bg-gold text-luxury-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {o.id} ({o.status})
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left Side: Order Progress and Details */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Timeline Progress */}
            <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 space-y-6">
              <h3 className="font-playfair text-lg text-white font-bold">Fulfillment Timeline</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                {statuses.map((s, idx) => {
                  const Icon = s.icon;
                  const isCompleted = idx < activeIndex;
                  const isCurrent = idx === activeIndex;
                  const isPending = idx > activeIndex;

                  return (
                    <div 
                      key={s.id}
                      className={`flex md:flex-col items-center gap-3 p-3.5 rounded-xl border transition-all duration-300 relative ${
                        isCurrent 
                          ? 'border-gold bg-gold/5 shadow-[0_0_15px_rgba(212,175,55,0.15)] text-white'
                          : isCompleted
                          ? 'border-zinc-800 bg-zinc-900/40 text-zinc-400'
                          : 'border-zinc-900 bg-zinc-950/20 text-zinc-600'
                      }`}
                    >
                      <div className={`p-2 rounded-lg border shrink-0 ${
                        isCurrent 
                          ? 'bg-gold text-luxury-black border-transparent animate-pulse'
                          : isCompleted 
                          ? 'bg-zinc-800 text-gold-light border-gold-light/20' 
                          : 'bg-zinc-950 text-zinc-600 border-zinc-900'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      
                      <div className="md:text-center space-y-0.5 min-w-0">
                        <p className={`text-xs font-semibold uppercase tracking-wider ${isCurrent ? 'text-gold' : 'text-white'}`}>{s.label}</p>
                        <p className="text-[10px] text-zinc-500 font-light truncate">{s.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Simulated Live Route Map */}
            {trackedOrder.type === 'Delivery' && (
              <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-playfair text-lg text-white font-bold">Live GPS Transit Map</h3>
                  <span className="text-[10px] text-zinc-400 font-mono flex items-center gap-1">
                    <RefreshCw className="w-3 h-3 animate-spin text-gold" />
                    <span>Real-time tracking Maitama</span>
                  </span>
                </div>

                {/* SVG Abuja Map Container */}
                <div className="w-full h-[280px] bg-luxury-black rounded-xl border border-zinc-800 relative overflow-hidden flex items-center justify-center">
                  
                  {/* Styled Grid/Map Lines representing roads */}
                  <svg className="absolute inset-0 w-full h-full stroke-zinc-900/60" xmlns="http://www.w3.org/2000/svg">
                    {/* Grid lines */}
                    <line x1="0" y1="50" x2="100%" y2="50" strokeWidth="1" />
                    <line x1="0" y1="120" x2="100%" y2="120" strokeWidth="1" />
                    <line x1="0" y1="200" x2="100%" y2="200" strokeWidth="1" />
                    <line x1="30%" y1="0" x2="30%" y2="100%" strokeWidth="1" />
                    <line x1="60%" y1="0" x2="60%" y2="100%" strokeWidth="1" />
                    <line x1="80%" y1="0" x2="80%" y2="100%" strokeWidth="1" />

                    {/* Elite Gana Street Diagonal Road */}
                    <path d="M 30,210 L 150,150 L 300,100 L 500,60" fill="none" stroke="#222" strokeWidth="8" />
                    <path d="M 30,210 L 150,150 L 300,100 L 500,60" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="5,5" className="opacity-40" />

                    {/* Rider Transit Route Line */}
                    <path 
                      d="M 120,196 C 180,180 230,120 320,70" 
                      fill="none" 
                      stroke="url(#routeGradient)" 
                      strokeWidth="3.5" 
                      strokeLinecap="round" 
                      className="opacity-75"
                    />

                    <defs>
                      <linearGradient id="routeGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#4A3B1B" />
                        <stop offset="100%" stopColor="#D4AF37" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Kitchen Node (Start) */}
                  <div className="absolute left-[30%] top-[70%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-luxury-charcoal border border-gold/40 flex items-center justify-center shadow-lg">
                      <span className="text-[10px] font-bold text-gold">HQ</span>
                    </div>
                    <span className="text-[8px] text-zinc-500 uppercase tracking-widest font-bold mt-1">Gusto Kitchen</span>
                  </div>

                  {/* Customer Node (Destination) */}
                  <div className="absolute left-[80%] top-[25%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-gold-gradient flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                      <span className="text-[10px] font-bold text-luxury-black font-mono">YOU</span>
                    </div>
                    <span className="text-[8px] text-zinc-400 uppercase tracking-widest font-bold mt-1">Maitama Villa</span>
                  </div>

                  {/* Rider Dot */}
                  <motion.div 
                    style={{ 
                      left: `${riderPosition.x}%`, 
                      top: `${riderPosition.y}%` 
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
                  >
                    <div className="w-7 h-7 rounded-full bg-gold border-2 border-luxury-black flex items-center justify-center shadow-xl animate-bounce">
                      <Truck className="w-3.5 h-3.5 text-luxury-black" />
                    </div>
                    <span className="text-[7px] bg-luxury-black text-gold border border-gold/30 px-1 py-0.5 rounded font-mono font-bold whitespace-nowrap mt-1">
                      {riderInfo?.name || 'Rider Emeka'}
                    </span>
                  </motion.div>

                  {/* Floating map labels */}
                  <div className="absolute top-4 left-4 text-[9px] text-zinc-500 uppercase font-mono tracking-widest">Abuja Diplomatic Area</div>
                  <div className="absolute bottom-4 right-4 text-[9px] text-zinc-500 uppercase font-mono tracking-widest">Scale: 1 : 5,000</div>
                </div>
              </div>
            )}
          </div>

          {/* Right Side: Rider Details and Receipt */}
          <div className="space-y-6">
            
            {/* Courier Box (If Delivery) */}
            {trackedOrder.type === 'Delivery' && riderInfo && (
              <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 space-y-4">
                <h3 className="font-playfair text-lg text-white font-bold border-b border-zinc-800 pb-3">Your Courier</h3>
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-full bg-gold-dark/40 flex items-center justify-center font-playfair font-bold text-lg text-gold border border-gold/20">
                    {riderInfo.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{riderInfo.name}</h4>
                    <p className="text-[10px] text-zinc-400 mt-0.5">{riderInfo.vehicle}</p>
                    <p className="text-[9px] text-gold font-mono mt-0.5">Rating: {riderInfo.rating} ★</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a
                    href={`tel:${riderInfo.phone}`}
                    className="flex justify-center items-center gap-2 bg-luxury-black border border-zinc-800 text-zinc-300 text-xs py-2 rounded-lg hover:border-gold hover:text-gold transition-colors font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Rider</span>
                  </a>
                  <button
                    className="flex justify-center items-center gap-2 bg-luxury-black border border-zinc-800 text-zinc-300 text-xs py-2 rounded-lg hover:border-gold hover:text-gold transition-colors font-semibold"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>
            )}

            {/* Receipt Summary Box */}
            <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 space-y-4">
              <h3 className="font-playfair text-lg text-white font-bold border-b border-zinc-800 pb-3">Bill Receipt</h3>
              
              <div className="space-y-3 font-light text-xs text-zinc-400">
                {trackedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span>{item.quantity}x {item.menuItem.name}</span>
                    <span className="font-mono text-white">₦{(item.menuItem.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}

                <div className="pt-3 border-t border-zinc-800 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono text-white">₦{trackedOrder.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Charge</span>
                    <span className="font-mono text-white">₦{trackedOrder.deliveryFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Payment Method</span>
                    <span className="font-semibold text-zinc-300">{trackedOrder.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between text-white font-bold text-sm pt-2 border-t border-zinc-800">
                    <span>Total Paid</span>
                    <span className="font-mono text-gold text-base">₦{trackedOrder.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
