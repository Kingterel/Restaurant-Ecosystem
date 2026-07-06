import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import HeroSection from '../components/HeroSection';
import TableReservation from '../components/TableReservation';
import CelebrateEvents from '../components/CelebrateEvents';
import LoyaltyPromos from '../components/LoyaltyPromos';
import MobileSimulator from '../components/MobileSimulator';
import { Star, Shield, ArrowRight, Heart } from 'lucide-react';

export default function ClientHome({ activePage, setActivePage }) {
  const { 
    meals, 
    selectedCategory, 
    setSelectedCategory, 
    searchQuery, 
    setSearchQuery, 
    addToCart,
    toggleFavorite,
    user
  } = useApp();

  const categories = [
    'All',
    'Intercontinental Dishes',
    'Nigerian Specials',
    'Seafood',
    'Pasta',
    'Grills',
    'Cocktails',
    'Desserts',
    'Wines',
    'Beverages'
  ];

  // Filtering based on UI states
  const filteredMeals = meals.filter(meal => {
    const categoryMatches = selectedCategory === 'All' || meal.category === selectedCategory;
    const queryMatches = meal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         meal.description.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatches && queryMatches;
  });

  const formattedNaira = (num) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0 }).format(num);
  };

  return (
    <div className="w-full space-y-16 pb-12 font-sans">
      
      {/* 1. CINEMATIC HERO SECTION */}
      {activePage === 'home' && (
        <>
          <HeroSection setActivePage={setActivePage} />
          
          {/* Chef Special Highlights Panel */}
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
            <div className="flex justify-between items-end border-b border-white/10 pb-4 mb-8">
              <div>
                <span className="text-[10px] text-gold uppercase tracking-widest font-bold">CULINARY EXCLUSIVES</span>
                <h2 className="font-serif text-2xl sm:text-4xl text-white font-bold tracking-wide mt-1">Today's Royal Specials</h2>
              </div>
              <button 
                onClick={() => setActivePage('menu')}
                className="text-xs text-gold font-semibold uppercase tracking-wider flex items-center gap-1 hover:opacity-85 transition-opacity"
              >
                View Full Menu <ArrowRight size={13} />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {meals.filter(m => m.isTodaySpecial).slice(0, 3).map((item) => (
                <div key={item._id} className="glass-card rounded-2xl overflow-hidden flex flex-col group border border-gold-muted/20 relative">
                  <div className="w-full h-56 overflow-hidden relative">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute top-3 right-3 bg-obsidian-light/80 backdrop-blur-md border border-gold/40 text-gold text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                      Chef Recommended
                    </div>
                  </div>
                  
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-serif text-base text-white font-bold tracking-wide truncate max-w-[200px]" title={item.name}>{item.name}</h4>
                        <span className="text-xs font-bold text-gold tracking-wide shrink-0">{formattedNaira(item.price)}</span>
                      </div>
                      <p className="text-[11px] text-neutral-400 font-light leading-relaxed h-12 overflow-hidden">{item.description}</p>
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-white/5">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-neutral-400">
                        <Star size={11} className="text-gold fill-gold" />
                        <span>{item.rating}</span>
                      </div>
                      <button 
                        onClick={() => addToCart(item, 1)}
                        className="bg-gold-gradient text-obsidian px-4 py-2 rounded font-bold text-[10px] uppercase tracking-wider shadow-gold-glow cursor-pointer"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* 2. INTERACTIVE DIGITAL MENU VIEW */}
      {activePage === 'menu' && (
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-10 animate-fade-in">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[10px] text-gold uppercase tracking-widest font-bold">DIGITAL MENU CARD</span>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-bold tracking-tight">Our Curated Gastronomy</h2>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Explore an intercontinental and traditional catalog crafted daily by our culinary artists. Add selections to checkout.
            </p>
          </div>

          {/* Search and category filters */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              
              {/* Category Filter Swiper */}
              <div className="flex gap-2 overflow-x-auto pb-2 w-full max-w-full text-xs font-bold uppercase tracking-widest pr-4">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2.5 rounded-full shrink-0 transition-all cursor-pointer border ${
                      selectedCategory === cat 
                        ? 'border-gold bg-gold/10 text-white shadow-gold-glow' 
                        : 'border-white/5 bg-white/5 text-neutral-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Bar Input */}
              <input
                type="text"
                placeholder="Search culinary dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 bg-obsidian-light border border-gold-muted/40 rounded-full px-5 py-2.5 text-xs text-white focus:outline-none focus:border-gold placeholder-neutral-500 shrink-0"
              />
            </div>

            {/* Results Grid */}
            {filteredMeals.length === 0 ? (
              <div className="text-center py-20 text-neutral-500 font-serif text-base font-bold uppercase tracking-widest">
                No matching dishes found. Try adjusting filters.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredMeals.map((item) => (
                  <div key={item._id} className="glass-card rounded-2xl overflow-hidden flex flex-col group border border-gold-muted/20 relative">
                    <div className="w-full h-52 overflow-hidden relative">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      
                      {/* Favorite button toggle */}
                      {user && (
                        <button
                          onClick={() => toggleFavorite(item._id)}
                          className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 border border-white/10 text-neutral-300 hover:text-red-500 transition-colors"
                        >
                          <Heart size={14} className={user.favorites.includes(item._id) ? 'text-red-500 fill-red-500' : ''} />
                        </button>
                      )}
                    </div>
                    
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-serif text-sm sm:text-base text-white font-bold tracking-wide truncate max-w-[200px]" title={item.name}>{item.name}</h4>
                          <span className="text-xs font-bold text-gold tracking-wide shrink-0">{formattedNaira(item.price)}</span>
                        </div>
                        <p className="text-[11px] text-neutral-400 font-light leading-relaxed h-12 overflow-hidden">{item.description}</p>
                      </div>

                      <div className="flex justify-between items-center pt-3 border-t border-white/5">
                        <div className="flex items-center gap-3">
                          <span className="text-[9px] bg-white/5 border border-white/5 text-neutral-400 font-bold px-2 py-0.5 rounded leading-none">
                            {item.prepTime}
                          </span>
                          <div className="flex items-center gap-0.5 text-[9px] font-bold text-neutral-400">
                            <Star size={10} className="text-gold fill-gold" />
                            <span>{item.rating}</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => addToCart(item, 1)}
                          className="bg-gold-gradient text-obsidian px-3.5 py-1.5 rounded font-bold text-[10px] uppercase tracking-wider shadow-gold-glow cursor-pointer"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

      {/* 3. TABLE RESERVATIONS VIEW */}
      {activePage === 'reservations' && (
        <div className="py-10">
          <TableReservation />
        </div>
      )}

      {/* 4. PRIVATE EVENTS & MOBILE APP SIMULATOR COMBINED VIEW */}
      {activePage === 'celebrate' && (
        <div className="space-y-20 py-10">
          <CelebrateEvents />
          
          <div className="h-px bg-white/5 max-w-7xl mx-auto w-full my-8"></div>
          
          {/* Side by side preview showing Mobile Experience */}
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-[10px] text-gold uppercase tracking-widest font-bold">DIGITAL PLATFORM</span>
              <h3 className="font-serif text-2xl sm:text-4xl text-white font-bold tracking-wide leading-tight">
                Designed for Abuja's <br /> Mobile-First Elite
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                Gusto matches the elite performance of major food delivery suites. Try the physical smartphone simulator to the right to see our mobile menu lists, custom seating calendar triggers, and live order tracking vectors!
              </p>
              <div className="space-y-4 text-xs text-neutral-300">
                <p className="flex gap-2 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold glow-gold"></span>
                  Visual cart slides & Abuja zone delivery logic
                </p>
                <p className="flex gap-2 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold glow-gold"></span>
                  Instant table scanner credentials
                </p>
                <p className="flex gap-2 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold glow-gold"></span>
                  Real-time rider coordinate route tracers
                </p>
              </div>
            </div>
            
            {/* The physical simulator */}
            <MobileSimulator />
          </div>
        </div>
      )}

      {/* Lower Home sections containing AI Sommelier Recommender */}
      {activePage === 'home' && (
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-16">
          <div className="h-px bg-white/5 w-full my-8"></div>
          
          {/* Loyalty rewards and AI Pairing sommelier */}
          <LoyaltyPromos setActivePage={setActivePage} />
          
          <div className="h-px bg-white/5 w-full my-8"></div>
          
          {/* Mobile Simulator highlight on Home page */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <MobileSimulator />
            
            <div className="space-y-6">
              <span className="text-[10px] text-gold uppercase tracking-widest font-bold">INTEGRATED ECOSYSTEM</span>
              <h3 className="font-serif text-3xl sm:text-4xl text-white font-bold tracking-wide">
                A Unified Restaurant Ecosystem
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                Whether you dine in, order Maitama dispatch delivery, scan table QR codes, or review sales metrics as an administrator — Gusto links every touchpoint securely.
              </p>
              <div className="grid grid-cols-2 gap-4 text-xs text-neutral-300">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <h4 className="font-serif text-gold font-bold text-sm">Investor Analytics</h4>
                  <p className="text-[10px] text-neutral-500 mt-1">Full Express backend reporting & Recharts monthly curves.</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <h4 className="font-serif text-gold font-bold text-sm">Rider Dispatch</h4>
                  <p className="text-[10px] text-neutral-500 mt-1">Simulated coordinate tracking vectors inside Abuja zones.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
