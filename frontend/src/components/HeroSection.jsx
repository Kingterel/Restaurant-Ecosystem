import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Calendar, Compass, ArrowRight } from 'lucide-react';

export default function HeroSection({ setActivePage }) {
  return (
    <div className="relative w-full min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-obsidian">
      {/* Background Cinematic Food Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 transform scale-105"
        style={{ 
          backgroundImage: `linear-gradient(to bottom, rgba(7, 7, 8, 0.65) 0%, rgba(7, 7, 8, 0.95) 100%), url('https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&auto=format&fit=crop&q=80')` 
        }}
      />
      
      {/* Abuja Grid Background */}
      <div className="absolute inset-0 bg-abuja-grid opacity-20 pointer-events-none" />

      {/* Main Hero Elements */}
      <div className="relative z-10 text-center max-w-4xl px-6 md:px-12 flex flex-col items-center gap-6 mt-10">
        
        {/* Fine Dining Crest */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 border border-gold/30 px-4 py-1.5 rounded-full bg-gold/5 text-gold text-[10px] tracking-widest uppercase font-bold shadow-gold-glow animate-pulse-slow"
        >
          <ChefHat size={12} />
          FINE DINING EXPERIENCE IN NIGERIA
        </motion.div>

        {/* Cinematic Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1] max-w-3xl"
        >
          Experience Culinary <br />
          <span className="text-gold-gradient font-serif italic">Excellence</span> in Abuja
        </motion.h1>

        {/* Luxury Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-neutral-400 text-sm sm:text-base md:text-lg max-w-2xl font-light leading-relaxed font-sans"
        >
          Embark on a refined gastronomic odyssey at Gusto. Melding classic continental luxury with majestic, rich Nigerian ingredients in a breathtaking glassmorphic ambiance.
        </motion.p>

        {/* Hero CTA Button Layout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto"
        >
          {/* Order Now (Opens Digital Menu) */}
          <button
            onClick={() => setActivePage('menu')}
            className="flex items-center justify-center gap-2 bg-gold-gradient hover:opacity-90 text-obsidian px-8 py-3.5 rounded-md font-bold tracking-wider text-xs uppercase shadow-gold-glow-lg transition-all duration-300 transform hover:scale-103 cursor-pointer"
          >
            Order Now
            <ArrowRight size={14} />
          </button>

          {/* Reserve Table (Opens Reservations) */}
          <button
            onClick={() => setActivePage('reservations')}
            className="flex items-center justify-center gap-2 border border-gold hover:bg-gold/15 text-gold px-8 py-3.5 rounded-md font-bold tracking-wider text-xs uppercase transition-all duration-300 transform hover:scale-103 cursor-pointer"
          >
            <Calendar size={14} />
            Reserve Table
          </button>

          {/* Book Event (Opens Celebrate Page) */}
          <button
            onClick={() => setActivePage('celebrate')}
            className="flex items-center justify-center gap-2 border border-white/10 hover:border-gold/30 hover:bg-white/5 text-neutral-300 px-8 py-3.5 rounded-md font-bold tracking-wider text-xs uppercase transition-all duration-300 transform hover:scale-103 cursor-pointer"
          >
            <Compass size={14} />
            Book Event
          </button>
        </motion.div>
      </div>

      {/* Floating indicators matching the blueprint bottom row hero tiles */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6 md:px-12 mt-20 md:mt-24 pb-8">
        
        {/* Chef Specials Tile */}
        <motion.div 
          onClick={() => setActivePage('menu')}
          whileHover={{ y: -5 }}
          className="glass-card p-6 rounded-xl cursor-pointer flex flex-col gap-2 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-bl-full flex items-center justify-center group-hover:bg-gold/10 transition-colors" />
          <span className="text-[10px] text-gold uppercase tracking-widest font-bold">Signature</span>
          <h3 className="font-serif text-lg text-white font-bold tracking-wide">Chef's Specials</h3>
          <p className="text-xs text-neutral-400 leading-relaxed font-light">
            Indulge in 24k gold leaf steaks, lobster tail in black truffle broth, and exotic local delicacies.
          </p>
        </motion.div>

        {/* Popular Dishes Tile */}
        <motion.div 
          onClick={() => setActivePage('menu')}
          whileHover={{ y: -5 }}
          className="glass-card p-6 rounded-xl cursor-pointer flex flex-col gap-2 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-bl-full flex items-center justify-center group-hover:bg-gold/10 transition-colors" />
          <span className="text-[10px] text-gold uppercase tracking-widest font-bold">Abuja's Favorites</span>
          <h3 className="font-serif text-lg text-white font-bold tracking-wide">Popular Dishes</h3>
          <p className="text-xs text-neutral-400 leading-relaxed font-light">
            Savor the iconic Gusto Emperor Suya Platter and charcoal roasted spiced lamb chops.
          </p>
        </motion.div>

        {/* Customer Reviews Tile */}
        <motion.div 
          onClick={() => setActivePage('home')}
          whileHover={{ y: -5 }}
          className="glass-card p-6 rounded-xl cursor-pointer flex flex-col gap-2 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-bl-full flex items-center justify-center group-hover:bg-gold/10 transition-colors" />
          <span className="text-[10px] text-gold uppercase tracking-widest font-bold">Gastronomy Reviews</span>
          <h3 className="font-serif text-lg text-white font-bold tracking-wide">Customer Testimonials</h3>
          <p className="text-xs text-neutral-400 leading-relaxed font-light">
            &ldquo;An extraordinary dining theater. Gusto Wuse II is unmatched in luxurious delivery and hospitality.&rdquo;
          </p>
        </motion.div>
        
      </div>
    </div>
  );
}
