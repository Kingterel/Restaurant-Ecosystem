import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Sparkles, MapPin, ClipboardList, CalendarCheck, Heart, LogOut } from 'lucide-react';

export default function AuthPage({ setActivePage }) {
  const { 
    user, 
    login, 
    signup, 
    logout, 
    authError,
    orders,
    reservations,
    meals
  } = useApp();

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    let success = false;
    if (isLogin) {
      success = await login(email, password);
    } else {
      success = await signup(name, email, password, phone);
    }

    setIsSubmitting(false);
    if (success) {
      setEmail('');
      setPassword('');
      setName('');
      setPhone('');
      setActivePage('home'); // Go to home after login
    }
  };

  const formattedNaira = (num) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0 }).format(num);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 font-sans text-neutral-300 min-h-[70vh] flex flex-col justify-center">
      
      {user ? (
        /* LOGGED IN VIEW: USER DASHBOARD PROFILE PLATFORM */
        <div className="space-y-10 animate-fade-in">
          {/* Dashboard Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gold/15 pb-6 gap-4">
            <div>
              <div className="flex items-center gap-1 bg-gold/5 border border-gold/30 px-3 py-1 rounded text-[9px] text-gold font-bold tracking-widest uppercase shadow-gold-glow w-max">
                <Sparkles size={10} />
                GOLD MEMBERSHIP HUB
              </div>
              <h2 className="font-serif text-3xl text-white font-bold tracking-wide mt-1.5">Welcome, {user.name}</h2>
            </div>
            
            <button
              onClick={() => { logout(); setActivePage('home'); }}
              className="flex items-center gap-1.5 border border-red-500/40 px-4 py-2 rounded text-red-400 bg-red-500/5 hover:bg-red-500/10 transition-all font-semibold uppercase text-xs cursor-pointer"
            >
              <LogOut size={13} />
              Logout
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Box: Profile summaries & Saved Addresses */}
            <div className="space-y-6">
              {/* Profile Card details */}
              <div className="glass-panel p-6 rounded-2xl border border-gold/15 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-bl-full filter blur-xl" />
                <h4 className="font-serif text-lg text-white font-bold tracking-wide mb-4">Loyalty Status</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-500 font-bold uppercase tracking-wider">Level Class</span>
                    <span className="text-gold font-bold uppercase tracking-widest">Obsidian Gold Club</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-500 font-bold uppercase tracking-wider">Accrued Points</span>
                    <span className="text-white font-bold">{user.loyaltyPoints} Club Points</span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-t border-white/5 pt-3 mt-1">
                    <span className="text-neutral-500 font-bold uppercase tracking-wider">VIP Priority Queue</span>
                    <span className="text-emerald-400 font-bold uppercase tracking-widest">Active</span>
                  </div>
                </div>
              </div>

              {/* Saved Addresses list */}
              <div className="glass-panel p-6 rounded-2xl border border-gold/15">
                <h4 className="font-serif text-lg text-white font-bold tracking-wide mb-4 flex items-center gap-2">
                  <MapPin size={18} className="text-gold" />
                  Saved Addresses
                </h4>
                {user.savedAddresses && user.savedAddresses.length === 0 ? (
                  <p className="text-xs text-neutral-500 leading-normal">No addresses saved yet. Placed orders add addresses automatically.</p>
                ) : (
                  <div className="space-y-2">
                    {user.savedAddresses?.map((addr, idx) => (
                      <div key={idx} className="p-2.5 rounded bg-white/5 border border-white/5 text-[11px] text-neutral-300 font-light truncate">
                        {addr}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Box: Order History & Reservation logs */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Order History */}
              <div className="glass-panel p-6 rounded-2xl border border-gold/15 max-h-[300px] overflow-y-auto pr-1">
                <h4 className="font-serif text-lg text-white font-bold tracking-wide mb-4 flex items-center gap-2">
                  <ClipboardList size={18} className="text-gold" />
                  Your Dining Orders History
                </h4>
                {orders.length === 0 ? (
                  <div className="text-center py-10 text-neutral-500 text-xs">You haven't ordered yet. Placed orders will display here.</div>
                ) : (
                  <div className="space-y-3.5">
                    {orders.filter(o => o.userId === user.id || o.userId === 'mock_user').map((o) => (
                      <div key={o._id} className="p-3 bg-white/5 border border-white/5 rounded-lg flex justify-between items-center text-xs">
                        <div className="space-y-0.5 leading-normal">
                          <div className="flex gap-2 items-center">
                            <span className="font-bold text-gold">{o.orderNumber}</span>
                            <span className="text-[8px] bg-gold/15 text-gold px-2 py-0.5 rounded font-bold uppercase tracking-wider">{o.status}</span>
                          </div>
                          <p className="text-[10px] text-neutral-500 truncate max-w-[280px]">
                            {o.items.map(i => `${i.name} (${i.quantity}x)`).join(', ')}
                          </p>
                        </div>
                        <span className="font-bold text-gold tracking-wide shrink-0 pl-4">{formattedNaira(o.total)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Reservation History */}
              <div className="glass-panel p-6 rounded-2xl border border-gold/15 max-h-[300px] overflow-y-auto pr-1">
                <h4 className="font-serif text-lg text-white font-bold tracking-wide mb-4 flex items-center gap-2">
                  <CalendarCheck size={18} className="text-gold" />
                  Your Table Reservations
                </h4>
                {reservations.length === 0 ? (
                  <div className="text-center py-10 text-neutral-500 text-xs">No table bookings recorded yet.</div>
                ) : (
                  <div className="space-y-3.5">
                    {reservations.filter(r => r.userId === user.id || r.userId === 'mock_user').map((r) => (
                      <div key={r._id} className="p-3 bg-white/5 border border-white/5 rounded-lg flex justify-between items-center text-xs">
                        <div className="space-y-0.5 leading-normal">
                          <div className="flex gap-2 items-center">
                            <span className="font-serif font-bold text-white tracking-wide">{r.seatingArea}</span>
                            <span className="text-[8px] bg-emerald-600/20 text-emerald-400 px-2 py-0.5 rounded font-bold uppercase tracking-wider border border-emerald-500/20">{r.status}</span>
                          </div>
                          <p className="text-[10px] text-neutral-500">Date: {r.date} | Time: {r.time} | Guests: {r.guestCount}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Favorites Dishes */}
              <div className="glass-panel p-6 rounded-2xl border border-gold/15">
                <h4 className="font-serif text-lg text-white font-bold tracking-wide mb-4 flex items-center gap-2">
                  <Heart size={18} className="text-gold" />
                  Your Culinary Favorites
                </h4>
                {user.favorites && user.favorites.length === 0 ? (
                  <p className="text-xs text-neutral-500 leading-normal">Explore the menu and click heart to favorite select dishes!</p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {meals.filter(m => user.favorites?.includes(m._id)).map((meal) => (
                      <div key={meal._id} className="p-2 bg-white/5 border border-white/5 rounded-lg flex items-center gap-2 text-xs truncate">
                        <img src={meal.image} alt={meal.name} className="w-8 h-8 object-cover rounded border border-gold/10 shrink-0" />
                        <span className="font-serif text-white truncate font-semibold" title={meal.name}>{meal.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>
      ) : (
        /* LOGGED OUT VIEW: SIGN IN / SIGN UP FORMS */
        <div className="w-full max-w-md mx-auto glass-panel p-6 sm:p-10 rounded-2xl border border-gold-muted/30 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-bl-full filter blur-xl" />
          
          <div className="text-center space-y-2 border-b border-white/10 pb-4 mb-6">
            <span className="text-[10px] text-gold uppercase tracking-widest font-bold flex items-center justify-center gap-1">
              <Shield size={10} />
              GUSTO SECURE SYSTEM
            </span>
            <h3 className="font-serif text-2xl text-white font-bold tracking-wide">
              {isLogin ? 'Executive Login' : 'Guest Registration'}
            </h3>
            <p className="text-[10px] text-neutral-500 font-light">
              {isLogin ? 'Sign in to access VIP point clubs and order records.' : 'Create an account to accrue priority loyalty rewards.'}
            </p>
          </div>

          {authError && (
            <div className="mb-4 p-2.5 bg-red-600/10 border border-red-500/40 rounded text-red-400 text-xs text-center font-semibold">
              {authError}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-4 text-xs text-neutral-200">
            {/* Name (Signup only) */}
            {!isLogin && (
              <div className="flex flex-col gap-1.5">
                <label className="uppercase tracking-wider text-neutral-400 font-bold text-[9px]">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
                />
              </div>
            )}

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="uppercase tracking-wider text-neutral-400 font-bold text-[9px]">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@gmail.com"
                className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
              />
            </div>

            {/* Phone (Signup only) */}
            {!isLogin && (
              <div className="flex flex-col gap-1.5">
                <label className="uppercase tracking-wider text-neutral-400 font-bold text-[9px]">VIP Contact Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234..."
                  className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
                />
              </div>
            )}

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="uppercase tracking-wider text-neutral-400 font-bold text-[9px]">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gold-gradient text-obsidian py-3.5 rounded font-bold uppercase tracking-widest text-xs shadow-gold-glow-lg transition-opacity hover:opacity-90 mt-4 cursor-pointer"
            >
              {isSubmitting ? 'Authenticating VIP Token...' : isLogin ? 'Access Account' : 'Register Guest'}
            </button>
          </form>

          {/* Toggle login/signup */}
          <div className="text-center mt-5 text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
            {isLogin ? (
              <p>
                Don't have an account?{' '}
                <button onClick={() => setIsLogin(false)} className="text-gold font-bold hover:underline cursor-pointer">
                  Register Guest
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button onClick={() => setIsLogin(true)} className="text-gold font-bold hover:underline cursor-pointer">
                  Login VIP
                </button>
              </p>
            )}
          </div>

          <div className="border-t border-white/5 pt-4 mt-6 text-center text-[9px] text-neutral-600 font-bold uppercase tracking-widest">
            *Demo admin login: admin@gusto.com / admin123
          </div>
        </div>
      )}

    </div>
  );
}
