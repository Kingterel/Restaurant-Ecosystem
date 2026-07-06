import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShieldAlert, Mail, Lock, User, Key, KeyRound, Sparkles, UtensilsCrossed } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Auth() {
  const { login, register, user } = useApp();
  const navigate = useNavigate();

  // Redirect if already logged in
  React.useEffect(() => {
    if (user) {
      navigate('/profile');
    }
  }, [user, navigate]);

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [recoverySent, setRecoverySent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      const res = login(email, password);
      if (res.success) {
        navigate('/profile');
      }
    } else {
      const res = register(name, email, password);
      if (res.success) {
        navigate('/profile');
      }
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setRecoverySent(true);
    setTimeout(() => {
      setShowForgot(false);
      setRecoverySent(false);
      setForgotEmail('');
    }, 3000);
  };

  const prefillAdmin = () => {
    setEmail('admin@gusto.com');
    setPassword('admin123');
    setIsLogin(true);
  };

  const prefillCustomer = () => {
    setEmail('leonardo@gusto.com');
    setPassword('customer123');
    setIsLogin(true);
  };

  return (
    <div className="min-h-screen bg-luxury-black pt-28 pb-20 flex items-center justify-center relative">
      {/* Background visual details */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-gold-dark/5 rounded-full filter blur-[100px]" />

      <div className="w-full max-w-md px-6 relative z-10">
        
        {/* Logo Card */}
        <div className="text-center mb-8 space-y-2">
          <div className="w-12 h-12 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center mx-auto text-gold">
            <UtensilsCrossed className="w-6 h-6 animate-pulse" />
          </div>
          <h2 className="font-playfair text-2xl text-white font-bold tracking-widest uppercase">Gusto Membership</h2>
          <p className="text-xs text-zinc-500 font-light">Join the Gusto Inner Circle for premium reservations, loyalty bonuses, and quick dispatch tracking.</p>
        </div>

        {/* Credentials Form Box */}
        <div className="bg-luxury-card rounded-2xl border border-zinc-800 p-6 md:p-8 space-y-6 shadow-2xl relative overflow-hidden">
          {/* Top accent */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gold-gradient" />
          
          <div className="flex border-b border-zinc-800 pb-3 justify-center gap-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`text-sm uppercase tracking-wider font-semibold transition-colors ${
                isLogin ? 'text-gold' : 'text-zinc-500 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`text-sm uppercase tracking-wider font-semibold transition-colors ${
                !isLogin ? 'text-gold' : 'text-zinc-500 hover:text-white'
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold block">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Leonardo Gusto"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-luxury-black border border-zinc-800 text-xs pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
                <input
                  type="email"
                  required
                  placeholder="e.g. yourname@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-luxury-black border border-zinc-800 text-xs pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Password</label>
                {isLogin && (
                  <button
                    type="button"
                    onClick={() => setShowForgot(true)}
                    className="text-[10px] text-gold hover:underline font-semibold"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-luxury-black border border-zinc-800 text-xs pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gold-gradient hover:bg-gold-gradient-hover text-luxury-black font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all duration-300 mt-2 shadow-[0_4px_15px_rgba(212,175,55,0.25)] flex items-center justify-center gap-1.5"
            >
              <span>{isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}</span>
            </button>
          </form>

          {/* Quick Demo Pre-fill tools */}
          <div className="border-t border-zinc-800 pt-4 text-center space-y-2">
            <span className="text-[10px] text-zinc-500 font-mono block">QUICK ACCESS PRESETS:</span>
            <div className="flex gap-2 justify-center">
              <button
                onClick={prefillAdmin}
                className="text-[9px] px-2.5 py-1.5 rounded bg-zinc-900 border border-zinc-850 hover:border-gold text-gold font-semibold uppercase tracking-wider"
              >
                Admin Preset
              </button>
              <button
                onClick={prefillCustomer}
                className="text-[9px] px-2.5 py-1.5 rounded bg-zinc-900 border border-zinc-850 hover:border-gold text-zinc-300 font-semibold uppercase tracking-wider"
              >
                Customer Preset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {showForgot && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowForgot(false)}
              className="fixed inset-0 bg-black cursor-pointer"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-sm glassmorphism rounded-2xl border border-gold/20 p-6 z-10 space-y-4"
            >
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
                <KeyRound className="text-gold w-5 h-5" />
                <h4 className="font-playfair text-lg text-white font-bold">Password Recovery</h4>
              </div>

              {!recoverySent ? (
                <form onSubmit={handleForgotSubmit} className="space-y-4">
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    Provide the email associated with your Gusto VIP profile. We will forward a secure validation link.
                  </p>
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold block">Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. customer@example.com"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      className="w-full bg-luxury-black border border-zinc-850 text-xs px-3 py-2.5 rounded-lg focus:outline-none focus:border-gold text-white" 
                    />
                  </div>
                  <div className="flex gap-2 justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setShowForgot(false)}
                      className="text-xs px-3 py-2 text-zinc-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-gold text-luxury-black text-xs font-semibold px-4 py-2 rounded-lg"
                    >
                      Send Link
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-4 space-y-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center mx-auto text-gold">
                    <Sparkles className="w-5 h-5 animate-spin" />
                  </div>
                  <p className="text-xs text-gold font-semibold">Recovery link dispatched!</p>
                  <p className="text-[10px] text-zinc-500">Please check your inbox (including spam folder) for instructions.</p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
