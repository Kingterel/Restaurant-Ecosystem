import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, QrCode, Brain, Star, Award, Plus, Check, Scan } from 'lucide-react';

export default function LoyaltyPromos({ setActivePage }) {
  const { user, addToCart, bindTable } = useApp();
  
  // AI Meal Recommender States
  const [craving, setCraving] = useState('Spicy');
  const [cuisine, setCuisine] = useState('Traditional');
  const [aiLoading, setAiLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  const [addedPair, setAddedPair] = useState(false);

  const getAiPairing = () => {
    setAiLoading(true);
    setAddedPair(false);
    
    // Simulate AI computing complexity
    setTimeout(() => {
      if (craving === 'Spicy' && cuisine === 'Traditional') {
        setRecommendation({
          meal: { _id: "fall_3", name: "Gusto Emperor Suya Platter", price: 18500, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=60" },
          pairing: { _id: "fall_9", name: "Gold-Plated Old Fashioned", price: 8500, image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&auto=format&fit=crop&q=60" },
          tagline: "Unleash traditional spices with premium smoke, harmonized by golden zesty bourbon notes.",
          chefQuote: "Yaji smoked meat paired with old-fashioned oak completes Abuja's premium evening."
        });
      } else if (craving === 'Savory' && cuisine === 'Luxury') {
        setRecommendation({
          meal: { _id: "fall_2", name: "Truffle Butter Lobster", price: 48000, image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&auto=format&fit=crop&q=60" },
          pairing: { _id: "fall_11", name: "Château Lafite 2015", price: 450000, image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600&auto=format&fit=crop&q=60" },
          tagline: "Silky Atlantic butter richness matched with the absolute king of vintage graphite Bordeaux.",
          chefQuote: "A continental selection that defines Abuja high society."
        });
      } else if (craving === 'Aromatic' && cuisine === 'Traditional') {
        setRecommendation({
          meal: { _id: "fall_4", name: "Goat Meat Pepper Soup", price: 12500, image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&auto=format&fit=crop&q=60" },
          pairing: { _id: "fall_9", name: "Gold-Plated Old Fashioned", price: 8500, image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&auto=format&fit=crop&q=60" },
          tagline: "Warm scent-leaf herbal infusion paired with complex bitters and 24k bourbon elements.",
          chefQuote: "An aromatic heat-balancer crafted by the Gusto Sommelier."
        });
      } else {
        // Fallback standard luxury pairing
        setRecommendation({
          meal: { _id: "fall_1", name: "Golden Crusted Ribeye", price: 36500, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=60" },
          pairing: { _id: "fall_11", name: "Château Lafite 2015", price: 450000, image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600&auto=format&fit=crop&q=60" },
          tagline: "Premium USDA ribeye fats dissolved by wild dry tannins of vintage Rothschild.",
          chefQuote: "A classic pairing of undisputed intercontinental elegance."
        });
      }
      setAiLoading(false);
    }, 1800);
  };

  const addAiPairToCart = () => {
    if (!recommendation) return;
    addToCart(recommendation.meal, 1);
    addToCart(recommendation.pairing, 1);
    setAddedPair(true);
  };

  const formattedNaira = (num) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0 }).format(num);
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-10 font-sans text-neutral-300">
      
      {/* Upper Grid: Loyalty Card & QR Seating */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Module 1: Luxury Loyalty card */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-gold-muted/30 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[300px]">
          {/* Card background styling */}
          <div className="absolute top-0 right-0 w-44 h-44 bg-gold/5 rounded-bl-full filter blur-2xl" />
          
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] text-gold uppercase tracking-widest font-bold">LOYALTY REWARDS</span>
              <h3 className="font-serif text-xl text-white font-bold tracking-wide mt-1">Obsidian Gold Club</h3>
            </div>
            <Award className="text-gold animate-pulse glow-gold" size={24} />
          </div>

          {/* Physical VIP Card Mockup */}
          <div className="w-full bg-gradient-to-tr from-neutral-900 to-[#1A1815] border border-gold/40 rounded-xl p-5 shadow-2xl mt-4 relative text-neutral-200">
            <div className="absolute top-4 right-4 text-[9px] border border-gold/40 px-2 py-0.5 rounded text-gold font-bold uppercase tracking-wider">
              VIP MEMBER
            </div>
            <span className="font-serif text-lg font-bold tracking-widest text-gold mt-2 block">Gusto</span>
            <div className="mt-8 flex justify-between items-end">
              <div>
                <p className="text-[9px] text-neutral-500 uppercase tracking-widest leading-none">Club Holder</p>
                <p className="text-xs font-semibold text-neutral-300 mt-1 uppercase tracking-wide">{user ? user.name : 'Luxe Guest'}</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-neutral-500 uppercase tracking-widest leading-none">Points Accumulated</p>
                <p className="text-base font-bold text-gold mt-1 tracking-wider">{user ? user.loyaltyPoints : 120} PTS</p>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-neutral-500 mt-4 leading-relaxed font-light">
            *Redeem points for premium chef upgrades, private wine rooms, or priority Maitama delivery slots. Placed orders accrue 1 point per ₦1000 spent automatically.
          </p>
        </div>

        {/* Module 2: QR Table Seating Ordering */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-gold-muted/30 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[300px]">
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-gold/5 rounded-tl-full filter blur-xl" />
          
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] text-gold uppercase tracking-widest font-bold">DIGITAL IN-RESTAURANT</span>
              <h3 className="font-serif text-xl text-white font-bold tracking-wide mt-1">QR Table Ordering</h3>
            </div>
            <QrCode className="text-gold" size={24} />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 mt-4">
            {/* Live Demo QR Trigger */}
            <button
              onClick={() => {
                bindTable(4);
                if (setActivePage) setActivePage('table');
              }}
              className="w-24 h-24 shrink-0 rounded-lg border-2 border-gold bg-white p-2.5 flex items-center justify-center shadow-gold-glow relative group cursor-pointer hover:scale-105 transition-transform duration-300"
              title="Click to demo Table #4 ordering"
            >
              {/* Custom SVG QR Code */}
              <svg className="w-full h-full text-obsidian" viewBox="0 0 100 100" fill="currentColor">
                <path d="M0,0h30v30h-30z M10,10h10v10h-10z M70,0h30v30h-30z M80,10h10v10h-10z M0,70h30v30h-30z M10,80h10v10h-10z M40,10h10v10h-10z M50,40h10v10h-10z M10,40h20v20h-20z M80,80h10v10h-10z M40,70h20v20h-20z" />
              </svg>
              <div className="absolute inset-0 bg-obsidian/90 rounded-md flex flex-col items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Scan size={16} className="text-gold" />
                <span className="text-[8px] text-gold font-bold text-center leading-relaxed uppercase">Tap to Demo<br/>Table #4</span>
              </div>
            </button>

            <div className="space-y-2">
              <h4 className="font-serif text-sm text-white font-bold tracking-wide">Dine-in Instant Ordering</h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                At a Gusto table? Scan the brass QR plate to bind your device. Place orders, trigger waiters, split corporate bills, and settle with Paystack directly, without waiting.
              </p>
            </div>
          </div>

          <div className="border-t border-white/5 pt-4 mt-2 flex justify-between items-center">
            <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Priority Queue Status: active</span>
            <button
              onClick={() => {
                bindTable(4);
                if (setActivePage) setActivePage('table');
              }}
              className="flex items-center gap-1.5 text-[10px] font-bold text-gold uppercase tracking-widest border border-gold/40 bg-gold/5 hover:bg-gold/15 px-3 py-1.5 rounded transition-colors cursor-pointer"
            >
              <Scan size={11} />
              Try Dine-In Demo
            </button>
          </div>
        </div>

      </div>

      {/* Lower Block: AI Meal Recommendation Pairing Companion */}
      <div className="glass-panel p-6 sm:p-10 rounded-2xl border border-gold-muted/30 shadow-2xl relative overflow-hidden">
        
        {/* Subtle decorative crest */}
        <div className="absolute top-6 right-6 flex items-center gap-1 bg-gold/5 border border-gold/20 px-3 py-1 rounded text-[9px] text-gold font-bold tracking-widest uppercase shadow-gold-glow animate-pulse">
          <Brain size={11} />
          GUSTO AI PAIRING ENGINE
        </div>

        <div className="border-b border-white/10 pb-4 mb-6">
          <span className="text-[10px] text-gold uppercase tracking-widest font-bold">AI SOMMELIER COMPANION</span>
          <h3 className="font-serif text-2xl text-white font-bold tracking-wide mt-1">Intelligent Culinary Pairing</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Controls */}
          <div className="space-y-6">
            <p className="text-xs text-neutral-400 leading-relaxed font-light">
              Not sure which intercontinental main matches our premium cocktail bar? Input your mood profiles below, and let the Gusto AI Sommelier synthesize the perfect fine-dining fusion.
            </p>

            {/* Craving Selection */}
            <div className="flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">What Flavor Notes Craving?</span>
              <div className="grid grid-cols-4 gap-2">
                {['Spicy', 'Savory', 'Aromatic', 'Sweet'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCraving(c)}
                    className={`py-2 rounded text-xs font-bold transition-all duration-300 ${
                      craving === c 
                        ? 'border border-gold bg-gold/10 text-white shadow-gold-glow' 
                        : 'border border-white/5 bg-white/5 text-neutral-400 hover:bg-white/10'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Cuisine selection */}
            <div className="flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Culinary Influence Profile</span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCuisine('Traditional')}
                  className={`py-2.5 border rounded-lg transition-all duration-300 font-bold text-xs uppercase ${
                    cuisine === 'Traditional' 
                      ? 'border-gold bg-gold/10 text-white shadow-gold-glow' 
                      : 'border-white/5 bg-white/5 text-neutral-400 hover:bg-white/10'
                  }`}
                >
                  🌶️ Nigerian Influences
                </button>
                <button
                  type="button"
                  onClick={() => setCuisine('Luxury')}
                  className={`py-2.5 border rounded-lg transition-all duration-300 font-bold text-xs uppercase ${
                    cuisine === 'Luxury' 
                      ? 'border-gold bg-gold/10 text-white shadow-gold-glow' 
                      : 'border-white/5 bg-white/5 text-neutral-400 hover:bg-white/10'
                  }`}
                >
                  🍷 Continental Luxury
                </button>
              </div>
            </div>

            <button
              onClick={getAiPairing}
              disabled={aiLoading}
              className="w-full bg-gold-gradient text-obsidian py-3.5 rounded font-bold uppercase tracking-widest text-xs shadow-gold-glow-lg transition-opacity hover:opacity-90 cursor-pointer"
            >
              {aiLoading ? 'Synthesizing Taste Profiles...' : 'Generate Sommelier Selection'}
            </button>
          </div>

          {/* Sommelier Response Box */}
          <div className="min-h-[220px] rounded-xl border border-white/5 bg-obsidian-light p-6 flex flex-col justify-center relative overflow-hidden">
            {aiLoading ? (
              <div className="flex flex-col items-center gap-3 py-8 text-neutral-400">
                <div className="w-10 h-10 rounded-full border-2 border-gold/15 border-t-gold animate-spin"></div>
                <span className="text-xs uppercase font-bold tracking-widest text-gold mt-1 animate-pulse">Running Gusto AI Sommelier...</span>
              </div>
            ) : recommendation ? (
              <div className="space-y-4 animate-fade-in">
                <div className="flex gap-4 items-center">
                  <div className="flex gap-2">
                    <img src={recommendation.meal.image} alt={recommendation.meal.name} className="w-12 h-12 object-cover rounded border border-gold/20" />
                    <img src={recommendation.pairing.image} alt={recommendation.pairing.name} className="w-12 h-12 object-cover rounded border border-gold/20" />
                  </div>
                  <div className="leading-tight">
                    <h4 className="text-xs text-white font-bold tracking-wide">{recommendation.meal.name}</h4>
                    <span className="text-[10px] text-gold">+ {recommendation.pairing.name}</span>
                  </div>
                </div>

                <div className="border-l-2 border-gold/60 pl-3">
                  <p className="text-xs text-neutral-300 italic leading-relaxed">&ldquo;{recommendation.tagline}&rdquo;</p>
                  <p className="text-[10px] text-neutral-500 font-serif tracking-wide mt-1.5">— Head Chef Executive Quote</p>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase text-neutral-500 font-bold">Package price</span>
                    <span className="text-sm font-bold text-gold">{formattedNaira(recommendation.meal.price + recommendation.pairing.price)}</span>
                  </div>
                  
                  <button
                    onClick={addAiPairToCart}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                      addedPair 
                        ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/40' 
                        : 'bg-gold/10 text-gold border border-gold hover:bg-gold-gradient hover:text-obsidian shadow-gold-glow'
                    }`}
                  >
                    {addedPair ? <Check size={11} /> : <Plus size={11} />}
                    {addedPair ? 'Added pair to cart' : 'Add pairing package'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-neutral-500 flex flex-col items-center gap-3">
                <Brain size={30} className="text-neutral-600 animate-pulse-slow" />
                <div>
                  <p className="text-xs text-neutral-400 font-bold uppercase tracking-widest font-sans">Companion Idle</p>
                  <p className="text-[10px] text-neutral-500 mt-1 max-w-[280px] mx-auto leading-normal">
                    Select your crave profile and click synthesize to load recommendations from our AI Cellar.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
