import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, X, ShoppingCart, ThumbsUp, DollarSign, Flame, Utensils } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AIMealAssistant({ isOpen, onClose }) {
  const { menuItems, addToCart } = useApp();
  const [budget, setBudget] = useState(50000);
  const [mood, setMood] = useState('Sophisticated'); // Sophisticated, Spicy, Local, Sweet, Light
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [recommendations, setRecommendations] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const moodsList = [
    { name: 'Sophisticated', label: 'Sophisticated Gourmet', icon: Utensils },
    { name: 'Spicy', label: 'Fiery & Local', icon: Flame },
    { name: 'Sweet', label: 'Sweet Indulgence', icon: ThumbsUp },
    { name: 'Budget Luxury', label: 'Curated Elegance (Under ₦30k)', icon: DollarSign }
  ];

  const categories = ['All', 'Nigerian Specials', 'Intercontinental Dishes', 'Grills', 'Seafood', 'Pasta', 'Cocktails', 'Wines', 'Desserts'];

  const handleGenerate = () => {
    let list = [...menuItems];

    // Category Filter
    if (categoryFilter !== 'All') {
      list = list.filter(item => item.category === categoryFilter);
    }

    // Budget Filter
    list = list.filter(item => item.price <= budget);

    // Mood Filter
    if (mood === 'Sophisticated') {
      list = list.filter(item => item.isChefRecommended || item.price > 40000);
    } else if (mood === 'Spicy') {
      list = list.filter(item => item.description.toLowerCase().includes('spicy') || item.description.toLowerCase().includes('yaji') || item.description.toLowerCase().includes('pepper'));
    } else if (mood === 'Sweet') {
      list = list.filter(item => item.category === 'Desserts' || item.category === 'Cocktails');
    } else if (mood === 'Budget Luxury') {
      list = list.filter(item => item.price <= 30000);
    }

    // Sort by rating desc
    list.sort((a, b) => b.rating - a.rating);

    // Take top 3
    setRecommendations(list.slice(0, 3));
    setHasSearched(true);
  };

  const resetAssistant = () => {
    setBudget(50000);
    setMood('Sophisticated');
    setCategoryFilter('All');
    setRecommendations([]);
    setHasSearched(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black"
        />

        {/* Modal Box */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 180 }}
          className="w-full max-w-2xl glassmorphism rounded-2xl border border-gold/20 shadow-2xl relative overflow-hidden flex flex-col z-10 my-8"
        >
          {/* Top Gold Border Accent */}
          <div className="h-1 bg-gold-gradient w-full absolute top-0 left-0" />

          {/* Header */}
          <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-luxury-black/90">
            <div className="flex items-center gap-2">
              <div className="bg-gold/15 p-2 rounded-lg border border-gold/30">
                <Sparkles className="text-gold w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-playfair text-xl font-bold text-white tracking-wide">Gusto AI Sommelier</h3>
                <p className="text-xs text-zinc-500 font-light mt-0.5">Let artificial intelligence curate your perfect dinner experience.</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-1 rounded-full bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto bg-luxury-charcoal/40">
            {!hasSearched ? (
              <>
                {/* Step 1: Budget */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-semibold tracking-wider uppercase text-zinc-300">Set Max Budget (₦)</label>
                    <span className="font-mono text-gold font-bold text-base">₦{budget.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min={10000} 
                    max={500000} 
                    step={5000}
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full accent-gold bg-zinc-800 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                    <span>₦10,000</span>
                    <span>₦250,000</span>
                    <span>₦500,000</span>
                  </div>
                </div>

                {/* Step 2: Mood Selection */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold tracking-wider uppercase text-zinc-300 block">Select Your Flavor Mood</label>
                  <div className="grid grid-cols-2 gap-3">
                    {moodsList.map((m) => {
                      const Icon = m.icon;
                      const isSelected = mood === m.name;
                      return (
                        <button
                          key={m.name}
                          onClick={() => setMood(m.name)}
                          className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-300 ${
                            isSelected 
                              ? 'border-gold bg-gold/10 shadow-[0_0_15px_rgba(212,175,55,0.15)] text-white' 
                              : 'border-zinc-800 bg-luxury-card text-zinc-400 hover:border-zinc-700 hover:text-white'
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${isSelected ? 'text-gold' : 'text-zinc-500'}`} />
                          <span className="text-xs font-semibold tracking-wide">{m.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Category Preference */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold tracking-wider uppercase text-zinc-300 block">Preferred Course Category</label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((c) => {
                      const isSelected = categoryFilter === c;
                      return (
                        <button
                          key={c}
                          onClick={() => setCategoryFilter(c)}
                          className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-300 ${
                            isSelected 
                              ? 'bg-gold border-gold text-luxury-black font-semibold' 
                              : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white'
                          }`}
                        >
                          {c}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              /* Recommendation Results screen */
              <div className="space-y-5">
                <div className="flex justify-between items-center">
                  <p className="text-sm font-semibold text-zinc-400 uppercase tracking-widest">
                    Your Curated Suggestions ({recommendations.length})
                  </p>
                  <button 
                    onClick={resetAssistant}
                    className="text-xs text-gold hover:underline font-semibold"
                  >
                    Adjust Filters
                  </button>
                </div>

                {recommendations.length === 0 ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-12 h-12 bg-zinc-900 border border-gold/15 rounded-full flex items-center justify-center mx-auto text-zinc-500">
                      <Utensils className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-playfair text-lg text-white font-semibold">No Gastronomic Matches</p>
                      <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">No dishes fit your specific combination of budget, category, and mood. Try expanding your budget range or choosing "All" categories.</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recommendations.map((item, idx) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.15 }}
                        className="flex gap-4 p-4 bg-luxury-card rounded-xl border border-gold-light/10 hover:border-gold/30 transition-all duration-300 relative overflow-hidden group"
                      >
                        <div className="absolute top-0 right-0 bg-gold/10 px-2 py-0.5 text-[9px] font-mono text-gold border-b border-l border-gold/20">
                          {idx === 0 ? 'Best Match' : 'Highly Recommended'}
                        </div>
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover border border-zinc-800 group-hover:scale-102 transition-transform duration-300 shrink-0"
                        />
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <h4 className="font-playfair text-sm md:text-base text-white font-bold tracking-wide truncate group-hover:text-gold-light transition-colors">{item.name}</h4>
                            <p className="text-[11px] text-zinc-400 mt-1 line-clamp-2 leading-relaxed font-light">{item.description}</p>
                          </div>
                          
                          <div className="flex justify-between items-center mt-3 pt-2 border-t border-zinc-800/40">
                            <span className="text-gold font-mono font-bold text-sm">₦{item.price.toLocaleString()}</span>
                            
                            <button
                              onClick={() => {
                                addToCart(item, 1);
                                // Show instant confirmation feedback inside the card
                              }}
                              className="bg-gold-gradient hover:bg-gold-gradient-hover text-luxury-black font-semibold text-xs px-3.5 py-1.5 rounded-lg transition-all duration-300 flex items-center gap-1.5"
                            >
                              <ShoppingCart className="w-3.5 h-3.5" />
                              ADD
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className="p-6 border-t border-zinc-800 flex justify-end gap-3 bg-luxury-black/90">
            {!hasSearched ? (
              <>
                <button 
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-lg border border-zinc-800 hover:border-zinc-700 text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-white transition-all duration-300"
                >
                  CANCEL
                </button>
                <button 
                  onClick={handleGenerate}
                  className="bg-gold-gradient hover:bg-gold-gradient-hover text-luxury-black font-bold text-xs uppercase tracking-widest px-8 py-2.5 rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  CURATE MY DINNER
                </button>
              </>
            ) : (
              <button 
                onClick={resetAssistant}
                className="bg-gold hover:bg-gold-dark text-luxury-black font-bold text-xs uppercase tracking-widest px-8 py-2.5 rounded-lg transition-all duration-300"
              >
                RESET FILTERS
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
