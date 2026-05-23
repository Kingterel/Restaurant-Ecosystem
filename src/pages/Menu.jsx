import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Star, Sparkles, Filter, ChevronRight, SlidersHorizontal, Flame, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Menu() {
  const { menuItems, addToCart, user, toggleFavorite } = useApp();
  
  // Search & Filtering State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [badgeFilter, setBadgeFilter] = useState('All'); // All, Recommended, MostOrdered, Special
  const [selectedCustomItem, setSelectedCustomItem] = useState(null); // Item to customize in drawer
  
  // Customization options state
  const [selectedSpiciness, setSelectedSpiciness] = useState('Medium');
  const [selectedSides, setSelectedSides] = useState('');

  const categories = [
    'All',
    'Intercontinental Dishes',
    'Nigerian Specials',
    'Grills',
    'Pasta',
    'Seafood',
    'Cocktails',
    'Wines',
    'Desserts',
    'Beverages'
  ];

  const handleCardClick = (item) => {
    setSelectedCustomItem(item);
    // Reset options
    setSelectedSpiciness('Medium');
    setSelectedSides(item.category === 'Nigerian Specials' ? 'Pounded Yam' : 'Truffle Fries');
  };

  const handleAddToCartWithCustomizations = () => {
    if (!selectedCustomItem) return;
    
    // Determine if options apply to this category
    const showSpiciness = ['Nigerian Specials', 'Grills', 'Pasta', 'Seafood'].includes(selectedCustomItem.category);
    const showSides = ['Nigerian Specials', 'Grills', 'Intercontinental Dishes', 'Seafood'].includes(selectedCustomItem.category);

    addToCart(
      selectedCustomItem,
      1,
      showSides ? selectedSides : '',
      showSpiciness ? selectedSpiciness : ''
    );
    setSelectedCustomItem(null);
  };

  // Filter Logic
  const filteredItems = menuItems.filter(item => {
    // Search match
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category match
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    
    // Badge filter match
    let matchesBadge = true;
    if (badgeFilter === 'Recommended') matchesBadge = item.isChefRecommended;
    else if (badgeFilter === 'MostOrdered') matchesBadge = item.isMostOrdered;
    else if (badgeFilter === 'Special') matchesBadge = item.isTodaysSpecial;

    return matchesSearch && matchesCategory && matchesBadge;
  });

  return (
    <div className="min-h-screen bg-luxury-black pt-28 pb-20 relative">
      
      {/* Background Decorative */}
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-gold-dark/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Title */}
        <div className="text-center space-y-3 mb-12">
          <span className="text-gold uppercase tracking-widest text-xs font-semibold">GUSTO CULINARY DESIGNS</span>
          <h1 className="font-playfair text-4xl md:text-6xl text-white font-bold">The Digital Menu</h1>
          <p className="text-xs md:text-sm text-zinc-500 font-light max-w-xl mx-auto leading-relaxed">
            Curate your gourmet dining experience. Select categories, search by palate, and customize sides with white-glove precision.
          </p>
        </div>

        {/* Search and Quick Badges Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between p-4 bg-luxury-charcoal rounded-2xl border border-zinc-800/80 mb-8">
          {/* Search Input */}
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Search dishes, drinks, ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-luxury-black border border-zinc-800 text-sm pl-11 pr-4 py-2.5 rounded-xl text-white focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          {/* Quick Filter Badges */}
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto scrollbar-none pb-1 md:pb-0">
            {[
              { id: 'All', label: 'All Dishes' },
              { id: 'Recommended', label: 'Chef Recommended' },
              { id: 'MostOrdered', label: 'Most Ordered' },
              { id: 'Special', label: "Today's Special" }
            ].map((badge) => (
              <button
                key={badge.id}
                onClick={() => setBadgeFilter(badge.id)}
                className={`text-xs px-4 py-2 rounded-xl border shrink-0 transition-all ${
                  badgeFilter === badge.id
                    ? 'border-gold bg-gold/10 text-gold font-semibold'
                    : 'border-zinc-800 bg-luxury-black text-zinc-400 hover:border-zinc-700 hover:text-white'
                }`}
              >
                {badge.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Horizontal Bar */}
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-none mb-10 border-b border-zinc-800/60">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs uppercase tracking-widest px-6 py-3 rounded-full border shrink-0 transition-all duration-300 font-semibold ${
                activeCategory === cat
                  ? 'bg-gold-gradient text-luxury-black border-transparent shadow-[0_4px_15px_rgba(212,175,55,0.25)]'
                  : 'bg-transparent border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <p className="font-playfair text-xl text-white font-bold">No Exquisite Finds</p>
            <p className="text-xs text-zinc-400 max-w-xs mx-auto">No menu items match your current selection. Clear search filters to browse our premium collection.</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); setBadgeFilter('All'); }}
              className="bg-gold text-luxury-black font-semibold text-xs uppercase tracking-widest px-6 py-2.5 rounded-full"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={item.id}
                  className="bg-luxury-card rounded-2xl border border-zinc-800/80 overflow-hidden hover:border-gold-light/35 transition-all duration-300 flex flex-col justify-between group relative gold-glow-hover"
                >
                  {/* Favorite button */}
                  {user && (
                    <button
                      onClick={() => toggleFavorite(item.id)}
                      className="absolute top-3 right-3 p-2 rounded-full glassmorphism border border-gold-light/20 z-10 text-zinc-400 hover:text-gold transition-colors"
                    >
                      <Heart className={`w-4 h-4 ${user.favorites.includes(item.id) ? 'fill-gold text-gold' : ''}`} />
                    </button>
                  )}

                  {/* Image & Badges */}
                  <div className="relative aspect-[4/3] overflow-hidden" onClick={() => handleCardClick(item)}>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover img-zoom cursor-pointer"
                    />
                    <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
                      {item.isChefRecommended && (
                        <span className="bg-gold-gradient text-luxury-black font-semibold text-[8px] uppercase tracking-widest px-2 py-0.5 rounded">
                          Chef Choice
                        </span>
                      )}
                      {item.isMostOrdered && (
                        <span className="bg-luxury-black text-white border border-zinc-700 text-[8px] uppercase tracking-widest px-2 py-0.5 rounded">
                          Top Ordered
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-2 cursor-pointer" onClick={() => handleCardClick(item)}>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-playfair text-base md:text-lg text-white font-bold group-hover:text-gold-light transition-colors leading-snug">
                          {item.name}
                        </h3>
                        <span className="font-mono text-gold font-bold text-sm shrink-0 mt-0.5">
                          ₦{item.price.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed font-light line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-6 pt-4 border-t border-zinc-800/40">
                      <div className="text-[10px] text-zinc-500 font-mono">
                        Prep Time: {item.prepTime} Mins
                      </div>
                      
                      <button
                        onClick={() => handleCardClick(item)}
                        className="bg-gold hover:bg-gold-dark text-luxury-black font-semibold text-xs px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5"
                      >
                        <span>ADD</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

      </div>

      {/* Slide-out Customization Drawer */}
      <AnimatePresence>
        {selectedCustomItem && (
          <>
            {/* Drawer Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCustomItem(null)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            {/* Drawer Body */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-full sm:max-w-md bg-luxury-charcoal border-l border-gold/10 z-50 flex flex-col shadow-2xl"
            >
              {/* Image banner */}
              <div className="relative h-56">
                <img 
                  src={selectedCustomItem.image} 
                  alt={selectedCustomItem.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal to-transparent" />
                <button 
                  onClick={() => setSelectedCustomItem(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-luxury-black/70 hover:bg-luxury-black text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable details */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] text-gold font-mono uppercase tracking-widest">{selectedCustomItem.category}</span>
                  <h3 className="font-playfair text-xl md:text-2xl text-white font-bold leading-tight">{selectedCustomItem.name}</h3>
                  <p className="text-xs text-gold font-mono text-lg font-bold">₦{selectedCustomItem.price.toLocaleString()}</p>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">{selectedCustomItem.description}</p>
                </div>

                {/* Spiciness Level (Only for relevant items) */}
                {['Nigerian Specials', 'Grills', 'Pasta', 'Seafood'].includes(selectedCustomItem.category) && (
                  <div className="space-y-3 pt-4 border-t border-zinc-800">
                    <div className="flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-gold" />
                      <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">Spiciness Level</label>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {['Mild', 'Medium', 'Hot', 'Extra Hot'].map((lvl) => (
                        <button
                          key={lvl}
                          onClick={() => setSelectedSpiciness(lvl)}
                          className={`text-xs py-2 rounded-lg border text-center transition-colors ${
                            selectedSpiciness === lvl
                              ? 'border-gold bg-gold/10 text-gold font-semibold'
                              : 'border-zinc-800 bg-luxury-black text-zinc-400 hover:border-zinc-700'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Side Selection (Only for entrees/specialties) */}
                {['Nigerian Specials', 'Grills', 'Intercontinental Dishes', 'Seafood'].includes(selectedCustomItem.category) && (
                  <div className="space-y-3 pt-4 border-t border-zinc-800">
                    <div className="flex items-center gap-1.5">
                      <SlidersHorizontal className="w-4 h-4 text-gold" />
                      <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">Select Custom Side</label>
                    </div>
                    <div className="space-y-2">
                      {(selectedCustomItem.category === 'Nigerian Specials' 
                        ? ['Pounded Yam', 'Eba (Garri)', 'Premium Amala', 'Special Jollof Portion']
                        : ['Truffle Fries', 'Truffle Mash Potatoes', 'Saffron Rice', 'Sautéed Asparagus']
                      ).map((side) => (
                        <button
                          key={side}
                          onClick={() => setSelectedSides(side)}
                          className={`w-full flex justify-between items-center px-4 py-3 rounded-lg border text-left text-xs transition-colors ${
                            selectedSides === side
                              ? 'border-gold bg-gold/10 text-white font-semibold'
                              : 'border-zinc-800 bg-luxury-black text-zinc-400 hover:border-zinc-700'
                          }`}
                        >
                          <span>{side}</span>
                          <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${selectedSides === side ? 'border-gold' : 'border-zinc-600'}`}>
                            {selectedSides === side && <div className="w-1.5 h-1.5 rounded-full bg-gold" />}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Sticky Action */}
              <div className="p-5 border-t border-zinc-800 bg-luxury-black">
                <button
                  onClick={handleAddToCartWithCustomizations}
                  className="w-full bg-gold hover:bg-gold-dark text-luxury-black font-semibold text-sm uppercase tracking-widest py-4 rounded-full transition-colors flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(212,175,55,0.25)]"
                >
                  <span>ADD TO CART</span>
                  <span>•</span>
                  <span>₦{selectedCustomItem.price.toLocaleString()}</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
