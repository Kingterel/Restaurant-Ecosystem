import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Smartphone, Home, Compass, Calendar, MapPin, Bike, Check, ChefHat, Sparkles } from 'lucide-react';

export default function MobileSimulator() {
  const { meals, addToCart, activeTrackedOrder } = useApp();
  const [mobileScreen, setMobileScreen] = useState('splash'); // 'splash' | 'menu' | 'reserve' | 'track'
  
  // Mobile Reservation States
  const [mDate, setMDate] = useState('2026-05-25');
  const [mGuests, setMGuests] = useState(2);
  const [mArea, setMArea] = useState('Indoor Fine-Dining');
  const [mSuccess, setMSuccess] = useState(false);

  // Filter mobile menu items
  const mobileMeals = meals.slice(0, 4);

  // Format Naira
  const formattedNaira = (num) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0 }).format(num);
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center justify-center p-4 font-sans text-neutral-300">
      
      <div className="text-center mb-5">
        <span className="text-[10px] text-gold uppercase tracking-widest font-bold">INTERACTIVE SIMULATOR</span>
        <h4 className="font-serif text-xl text-white font-bold tracking-wide mt-0.5">Mobile App Experience</h4>
        <p className="text-[11px] text-neutral-400 mt-1 leading-normal font-light">
          Click screen tabs at the base of the physical phone frame to switch live mobile interfaces!
        </p>
      </div>

      {/* Physical Glassmorphic Phone Chassis */}
      <div className="relative w-[320px] h-[640px] rounded-[44px] border-[10px] border-neutral-900 bg-obsidian shadow-2xl overflow-hidden glass-panel flex flex-col justify-between">
        
        {/* Phone Notch */}
        <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-40">
          <div className="w-36 h-4 bg-neutral-900 rounded-b-xl flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-800 border border-neutral-700"></span>
            <span className="w-10 h-1.5 rounded-full bg-neutral-800 ml-4"></span>
          </div>
        </div>

        {/* Screen Content Frame */}
        <div className="flex-1 w-full pt-8 pb-16 overflow-y-auto px-4 relative flex flex-col justify-between">
          
          {/* SCREEN 1: SPLASH LANDING */}
          {mobileScreen === 'splash' && (
            <div className="flex-1 flex flex-col justify-between text-center py-6 animate-fade-in">
              <div className="mt-8">
                <span className="font-serif text-3xl font-bold tracking-widest text-gold block">Gusto</span>
                <div className="w-1.5 h-1.5 rounded-full bg-gold glow-gold mx-auto mt-1"></div>
              </div>

              <div className="w-full h-48 rounded-2xl overflow-hidden border border-gold/20 my-4 shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80" 
                  alt="Ambiance" 
                  className="w-full h-full object-cover scale-105"
                />
              </div>

              <div className="space-y-4">
                <h4 className="font-serif text-base text-white font-bold leading-snug">
                  Experience Culinary <br />
                  <span className="text-gold font-serif italic">Excellence</span> on-the-go
                </h4>
                <p className="text-[10px] text-neutral-400 leading-relaxed font-light px-2">
                  Order gourmet Abuja specials and reserve five-star seating directly from your handheld device.
                </p>
                <button 
                  onClick={() => setMobileScreen('menu')} 
                  className="w-full bg-gold-gradient text-obsidian py-3 rounded-full font-bold text-xs uppercase tracking-wider shadow-gold-glow transition-all"
                >
                  Enter Restaurant
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 2: MOBILE DIGITAL MENU */}
          {mobileScreen === 'menu' && (
            <div className="flex-1 flex flex-col gap-4 pt-2 animate-fade-in">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <h4 className="font-serif text-sm text-white font-bold">Gusto Mobile Menu</h4>
                <span className="text-[9px] bg-gold/10 text-gold px-2 py-0.5 rounded font-bold uppercase tracking-wider">Abuja Express</span>
              </div>

              {/* Swipable Mini Categories */}
              <div className="flex gap-2 overflow-x-auto pb-1 text-[9px] font-bold uppercase tracking-widest">
                {['Trending', 'Nigerian', 'Seafood', 'Cocktails'].map((cat) => (
                  <span key={cat} className="px-3 py-1 rounded bg-white/5 border border-gold/15 text-gold shrink-0">
                    {cat}
                  </span>
                ))}
              </div>

              {/* Mini Food list */}
              <div className="space-y-3 flex-1 overflow-y-auto pr-0.5 max-h-[360px]">
                {mobileMeals.map((item) => (
                  <div key={item._id} className="flex gap-3 p-2 rounded-xl bg-white/5 border border-white/5 items-center justify-between">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-12 h-12 rounded-lg object-cover border border-gold/15 shrink-0" 
                    />
                    <div className="flex-1 leading-tight min-w-0">
                      <h4 className="text-[10px] font-bold text-white tracking-wide truncate">{item.name}</h4>
                      <span className="text-[9px] text-gold mt-1 block font-semibold">{formattedNaira(item.price)}</span>
                    </div>
                    <button 
                      onClick={() => addToCart(item, 1)}
                      className="bg-gold text-obsidian w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs hover:bg-gold-light"
                    >
                      +
                    </button>
                  </div>
                ))}
              </div>

              <div className="text-center text-[9px] text-neutral-500 font-bold uppercase tracking-wider mt-2 border-t border-white/5 pt-2">
                Priority checkout integrated
              </div>
            </div>
          )}

          {/* SCREEN 3: MOBILE TABLE RESERVATION */}
          {mobileScreen === 'reserve' && (
            <div className="flex-1 flex flex-col justify-between pt-2 animate-fade-in">
              <div className="space-y-4">
                <div className="border-b border-white/5 pb-2">
                  <h4 className="font-serif text-sm text-white font-bold">Fast Reservations</h4>
                  <span className="text-[9px] text-neutral-500 block">Instant table bindings</span>
                </div>

                {mSuccess ? (
                  <div className="text-center py-10 space-y-4 animate-fade-in flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full border border-emerald-400 bg-emerald-500/5 text-emerald-400 flex items-center justify-center">
                      <Check size={20} />
                    </div>
                    <div>
                      <span className="text-[8px] text-emerald-400 uppercase font-bold tracking-widest block">Table Reserved</span>
                      <h5 className="font-serif text-sm text-white font-bold tracking-wide mt-1">Confirmed Seating</h5>
                      <p className="text-[10px] text-neutral-400 leading-normal mt-1.5 max-w-[200px] mx-auto">
                        Reserved for {mGuests} guests on {mDate} at {mArea}. See you soon!
                      </p>
                    </div>
                    <button 
                      onClick={() => setMSuccess(false)}
                      className="border border-gold text-gold text-[9px] uppercase px-4 py-1.5 rounded font-bold tracking-widest mt-2"
                    >
                      New Reservation
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3.5 text-xs text-neutral-300">
                    {/* Date */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[9px] uppercase font-bold text-neutral-400">Date</span>
                      <input 
                        type="date" 
                        value={mDate} 
                        onChange={(e) => setMDate(e.target.value)} 
                        className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2 text-[10px] text-white focus:outline-none focus:border-gold"
                      />
                    </div>
                    {/* Guests count */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[9px] uppercase font-bold text-neutral-400">Guests</span>
                      <input 
                        type="number" 
                        min="1" 
                        max="8" 
                        value={mGuests} 
                        onChange={(e) => setMGuests(e.target.value)} 
                        className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2 text-[10px] text-white focus:outline-none focus:border-gold"
                      />
                    </div>
                    {/* Seating Area */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[9px] uppercase font-bold text-neutral-400">Area</span>
                      <select 
                        value={mArea} 
                        onChange={(e) => setMArea(e.target.value)} 
                        className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2 text-[10px] text-white focus:outline-none focus:border-gold"
                      >
                        <option>Indoor Fine-Dining</option>
                        <option>Outdoor Garden Terrace</option>
                        <option>VIP Wine Room</option>
                      </select>
                    </div>

                    <button 
                      onClick={() => setMSuccess(true)}
                      className="w-full bg-gold-gradient text-obsidian py-3 rounded-md font-bold text-[10px] uppercase tracking-wider shadow-gold-glow-lg transition-opacity hover:opacity-90 mt-4 cursor-pointer"
                    >
                      Book Table Seating
                    </button>
                  </div>
                )}
              </div>

              {!mSuccess && (
                <div className="text-center text-[8px] text-neutral-500 font-bold uppercase tracking-wider">
                  *Provides priority gate seating bounds.
                </div>
              )}
            </div>
          )}

          {/* SCREEN 4: MOBILE LIVE ORDER TRACKING */}
          {mobileScreen === 'track' && (
            <div className="flex-1 flex flex-col justify-between pt-2 animate-fade-in">
              <div className="space-y-4">
                <div className="border-b border-white/5 pb-2">
                  <h4 className="font-serif text-sm text-white font-bold">Order Live Tracking</h4>
                  <span className="text-[9px] text-neutral-500 block">Abuja Dispatch Center</span>
                </div>

                {activeTrackedOrder ? (
                  <div className="space-y-4">
                    {/* Step tracking indicators */}
                    <div className="grid grid-cols-4 gap-1 text-[8px] font-bold text-center uppercase tracking-widest">
                      <div className={`p-1 rounded ${activeTrackedOrder.status === 'Preparing' ? 'bg-gold/20 text-gold border border-gold/50' : 'bg-white/5 text-neutral-500'}`}>
                        Prep
                      </div>
                      <div className={`p-1 rounded ${activeTrackedOrder.status === 'Ready' ? 'bg-gold/20 text-gold border border-gold/50' : 'bg-white/5 text-neutral-500'}`}>
                        Ready
                      </div>
                      <div className={`p-1 rounded ${activeTrackedOrder.status === 'Out for Delivery' ? 'bg-gold/20 text-gold border border-gold/50' : 'bg-white/5 text-neutral-500'}`}>
                        Transit
                      </div>
                      <div className={`p-1 rounded ${activeTrackedOrder.status === 'Delivered' ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/50' : 'bg-white/5 text-neutral-500'}`}>
                        Done
                      </div>
                    </div>

                    {/* Miniature live coordinate route map tracker */}
                    <div className="w-full h-32 rounded-xl border border-gold-muted/40 relative overflow-hidden bg-obsidian-light bg-abuja-grid flex items-center justify-center">
                      <MapPin size={16} className="text-red-500 absolute top-4 left-6" />
                      <span className="text-[7px] text-neutral-500 absolute top-8 left-5 font-bold uppercase">Gusto Kitchen</span>
                      
                      {/* Destination Pin */}
                      <MapPin size={16} className="text-gold absolute bottom-4 right-12 animate-pulse glow-gold" />
                      <span className="text-[7px] text-gold absolute bottom-8 right-8 font-bold uppercase">{activeTrackedOrder.deliveryZone}</span>

                      {/* Moving Rider Bike Pin */}
                      {activeTrackedOrder.status === 'Out for Delivery' && (
                        <div 
                          className="absolute w-8 h-8 rounded-full bg-gold/15 border border-gold flex items-center justify-center text-gold shadow-gold-glow"
                          style={{
                            top: `${30 + (activeTrackedOrder.riderProgress || 0) * 0.4}%`,
                            left: `${20 + (activeTrackedOrder.riderProgress || 0) * 0.5}%`,
                            transition: 'all 0.5s ease'
                          }}
                        >
                          <Bike size={13} className="animate-bounce" />
                        </div>
                      )}

                      {activeTrackedOrder.status === 'Preparing' && (
                        <div className="flex flex-col items-center gap-1.5 text-neutral-500">
                          <ChefHat size={18} className="animate-spin text-gold/60" />
                          <span className="text-[8px] font-bold uppercase tracking-wider">Chef crafting dishes...</span>
                        </div>
                      )}

                      {activeTrackedOrder.status === 'Delivered' && (
                        <div className="flex flex-col items-center gap-1.5 text-emerald-400">
                          <Check size={18} className="animate-pulse" />
                          <span className="text-[8px] font-bold uppercase tracking-wider">Order Delivered! Enjoy!</span>
                        </div>
                      )}
                    </div>

                    <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-[10px] space-y-1 leading-relaxed">
                      <p className="flex justify-between"><span className="text-neutral-500">Invoice Num:</span> <span className="text-white font-bold">{activeTrackedOrder.orderNumber}</span></p>
                      <p className="flex justify-between"><span className="text-neutral-500">Total Value:</span> <span className="text-gold font-bold">{formattedNaira(activeTrackedOrder.total)}</span></p>
                      <p className="flex justify-between"><span className="text-neutral-500">Rider Dispatch:</span> <span className="text-neutral-300 font-medium">{activeTrackedOrder.riderName || 'Assigning...'}</span></p>
                    </div>

                  </div>
                ) : (
                  <div className="text-center py-12 text-neutral-500 flex flex-col items-center gap-3">
                    <Bike size={32} className="text-neutral-600 animate-pulse-slow" />
                    <div>
                      <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">No Active Tracking</p>
                      <p className="text-[9px] text-neutral-500 mt-1 max-w-[180px] leading-relaxed mx-auto">
                        Trackers activate automatically once you place an order in the checkout cart drawer.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {activeTrackedOrder && activeTrackedOrder.status === 'Out for Delivery' && (
                <div className="flex items-center gap-1 justify-center border border-emerald-500/20 bg-emerald-500/5 py-1 px-3 rounded-full text-emerald-400 text-[8px] uppercase font-bold tracking-wider">
                  <Sparkles size={9} className="animate-pulse" /> Live Abuja Dispatch active
                </div>
              )}
            </div>
          )}

        </div>

        {/* Interactive Bottom Physical Navigation Tabs */}
        <div className="h-16 border-t border-neutral-900 bg-obsidian-light flex justify-around items-center px-2 z-40">
          
          <button 
            onClick={() => setMobileScreen('splash')}
            className={`flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
              mobileScreen === 'splash' ? 'text-gold' : 'text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <Home size={16} />
            <span className="text-[8px] font-bold uppercase tracking-widest leading-none">Home</span>
          </button>

          <button 
            onClick={() => setMobileScreen('menu')}
            className={`flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
              mobileScreen === 'menu' ? 'text-gold' : 'text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <Compass size={16} />
            <span className="text-[8px] font-bold uppercase tracking-widest leading-none">Menu</span>
          </button>

          <button 
            onClick={() => setMobileScreen('reserve')}
            className={`flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
              mobileScreen === 'reserve' ? 'text-gold' : 'text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <Calendar size={16} />
            <span className="text-[8px] font-bold uppercase tracking-widest leading-none">Book</span>
          </button>

          <button 
            onClick={() => setMobileScreen('track')}
            className={`flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
              mobileScreen === 'track' ? 'text-gold' : 'text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <Bike size={16} />
            <span className="text-[8px] font-bold uppercase tracking-widest leading-none">Track</span>
          </button>

        </div>

      </div>

    </div>
  );
}
