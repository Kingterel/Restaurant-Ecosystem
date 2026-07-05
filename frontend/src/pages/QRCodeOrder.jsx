import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { QrCode, Smartphone, Utensils, ShieldCheck, ArrowRight, Sparkles, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QRCodeOrder() {
  const navigate = useNavigate();
  const { triggerNotification } = useApp();
  
  const [scanStep, setScanStep] = useState('landing'); // landing, scanning, connected
  const [scannedTable, setScannedTable] = useState(null);

  const startScanSimulation = () => {
    setScanStep('scanning');
    
    // Simulate camera scanning latency
    setTimeout(() => {
      setScannedTable('Table 12 (VIP Lounge)');
      setScanStep('connected');
      triggerNotification('Dine-In Connected', 'Your device is now synced with Gusto Table 12.');
    }, 2500);
  };

  const handleProceedToMenu = () => {
    // Navigate back to menu with parameters or simply go to menu
    navigate('/menu');
  };

  return (
    <div className="min-h-screen bg-luxury-black pt-28 pb-20 flex items-center justify-center relative">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-gold-dark/5 rounded-full filter blur-[100px]" />

      <div className="w-full max-w-md px-6 relative z-10">
        
        <AnimatePresence mode="wait">
          {scanStep === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-luxury-card rounded-3xl border border-zinc-800 p-8 text-center space-y-6 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gold-gradient" />
              
              <div className="w-16 h-16 bg-gold/10 border border-gold/20 rounded-full flex items-center justify-center mx-auto text-gold">
                <QrCode className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h2 className="font-playfair text-2xl text-white font-bold tracking-wide uppercase">Table QR Ordering</h2>
                <p className="text-xs text-zinc-400 leading-relaxed font-light">
                  Skip the lines. Scan the QR code located on your table to instantly view the menu, place orders, and pay directly from your smartphone.
                </p>
              </div>

              {/* Graphic showing mockup scan */}
              <div className="p-4 bg-luxury-black border border-zinc-900 rounded-2xl flex items-center justify-center relative">
                {/* Simulated QR Code Graphic */}
                <div className="w-36 h-36 bg-white p-2 rounded-xl flex flex-col justify-between items-center relative border border-gold">
                  <div className="w-full h-full bg-[radial-gradient(#111_1px,transparent_1px)] [background-size:10px_10px] opacity-80" />
                  <div className="absolute inset-4 border border-zinc-800 border-dashed animate-pulse flex items-center justify-center">
                    <Smartphone className="w-8 h-8 text-gold animate-bounce" />
                  </div>
                </div>
              </div>

              <button
                onClick={startScanSimulation}
                className="w-full bg-gold-gradient hover:bg-gold-gradient-hover text-luxury-black font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.25)] flex items-center justify-center gap-1.5"
              >
                <span>SIMULATE QR SCAN</span>
              </button>
            </motion.div>
          )}

          {scanStep === 'scanning' && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-luxury-card rounded-3xl border border-zinc-800 p-8 text-center space-y-6 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gold-gradient" />
              
              <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center mx-auto text-gold animate-spin">
                <RefreshCcw className="w-6 h-6 text-gold" />
              </div>

              <div className="space-y-2">
                <h2 className="font-playfair text-xl text-white font-bold uppercase tracking-wide">Syncing Table Device</h2>
                <p className="text-[10px] text-zinc-500 font-mono">Initializing camera scan... capturing table index...</p>
              </div>

              {/* Scanning visual overlay */}
              <div className="w-48 h-48 bg-luxury-black border border-zinc-900 rounded-2xl mx-auto flex items-center justify-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gold shadow-[0_0_10px_#D4AF37] animate-[slide_2s_infinite]" style={{
                  animation: 'scanLine 2s linear infinite'
                }} />
                <QrCode className="w-20 h-20 text-zinc-800 opacity-60" />
              </div>

              <style>{`
                @keyframes scanLine {
                  0% { top: 0%; }
                  50% { top: 100%; }
                  100% { top: 0%; }
                }
              `}</style>
            </motion.div>
          )}

          {scanStep === 'connected' && (
            <motion.div
              key="connected"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-luxury-card rounded-3xl border border-gold-light/20 p-8 text-center space-y-6 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gold-gradient" />
              
              <div className="w-16 h-16 bg-gold/10 border border-gold/20 rounded-full flex items-center justify-center mx-auto text-gold">
                <ShieldCheck className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h2 className="font-playfair text-2xl text-white font-bold uppercase tracking-wide">Table Connected!</h2>
                <p className="text-xs text-zinc-400">Successfully connected to</p>
                <p className="text-base text-gold font-mono font-bold">{scannedTable}</p>
              </div>

              <div className="p-4 bg-luxury-black rounded-xl border border-zinc-900 text-xs font-light text-zinc-400 leading-relaxed max-w-xs mx-auto">
                Any meals added to the cart will be automatically flagged for dine-in delivery to <span className="text-white font-semibold">Table 12</span>. Payment can be settled instantly online or via waiter.
              </div>

              <button
                onClick={handleProceedToMenu}
                className="w-full bg-gold-gradient hover:bg-gold-gradient-hover text-luxury-black font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5"
              >
                <span>OPEN DIGITAL MENU</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
