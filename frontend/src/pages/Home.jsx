import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { 
  ChevronRight, Calendar, ShoppingBag, Clock, ShieldCheck, 
  Sparkles, Star, MapPin, Phone, Award, Compass 
} from 'lucide-react';

export default function Home({ onOpenAI }) {
  const navigate = useNavigate();
  const { menuItems, addToCart } = useApp();

  // Get some featured dishes (chef recommended items)
  const featuredDishes = menuItems.filter(item => item.isChefRecommended).slice(0, 4);

  // Animation variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <div className="min-h-screen bg-luxury-black relative">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax Background Image with Dark Vignette */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&auto=format&fit=crop&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-black/80" />
        
        {/* Animated Light Beams */}
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-gold-dark/10 rounded-full filter blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gold/5 rounded-full filter blur-[120px] animate-pulse" style={{ animationDuration: '6s' }} />

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl px-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-2 text-gold tracking-widest text-xs uppercase bg-gold/10 px-4 py-1.5 rounded-full border border-gold/30 w-fit mx-auto"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Abuja's Premier Fine Dining Destination</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-7xl font-bold tracking-tight text-white leading-[1.1] font-playfair"
          >
            Where Culinary Art <br />
            Meets <span className="text-gold-gradient">Luxury Living</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-zinc-400 text-sm md:text-lg font-light max-w-2xl mx-auto leading-relaxed"
          >
            Savor an exceptional collection of intercontinental delicacies and elevated local classics, crafted by world-class chefs.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4"
          >
            <button 
              onClick={() => navigate('/menu')}
              className="w-full sm:w-auto bg-gold-gradient hover:bg-gold-gradient-hover text-luxury-black font-semibold text-sm uppercase tracking-widest px-8 py-4 rounded-full shadow-[0_4px_20px_rgba(212,175,55,0.3)] transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Order Delivery</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            
            <button 
              onClick={() => navigate('/reservations')}
              className="w-full sm:w-auto bg-transparent hover:bg-gold/10 text-white font-semibold text-sm uppercase tracking-widest px-8 py-4 rounded-full border border-gold/50 hover:border-gold transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-gold" />
              <span>Reserve Table</span>
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-zinc-500 cursor-pointer"
          onClick={() => window.scrollTo({ top: window.innerHeight - 80, behavior: 'smooth' })}
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll Down</span>
          <div className="w-1 h-8 bg-zinc-800 rounded-full relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gold rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* 2. PROMO / BANNER */}
      <section className="py-12 bg-luxury-charcoal border-y border-gold/10 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <p className="font-playfair text-2xl md:text-3xl font-bold text-gold">22</p>
            <p className="text-[10px] md:text-xs text-zinc-400 uppercase tracking-widest">Global Master Chefs</p>
          </div>
          <div className="space-y-1">
            <p className="font-playfair text-2xl md:text-3xl font-bold text-gold">100%</p>
            <p className="text-[10px] md:text-xs text-zinc-400 uppercase tracking-widest">Luxury Sourced Ingredients</p>
          </div>
          <div className="space-y-1">
            <p className="font-playfair text-2xl md:text-3xl font-bold text-gold">25 Mins</p>
            <p className="text-[10px] md:text-xs text-zinc-400 uppercase tracking-widest">Average Abuja Delivery</p>
          </div>
          <div className="space-y-1">
            <p className="font-playfair text-2xl md:text-3xl font-bold text-gold">4.9/5</p>
            <p className="text-[10px] md:text-xs text-zinc-400 uppercase tracking-widest">Elite Customer Reviews</p>
          </div>
        </div>
      </section>

      {/* 3. FEATURED DISHES (CAROUSEL / GRID) */}
      <section className="py-24 max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-gold uppercase tracking-widest text-xs font-semibold">Exquisite Flavors</span>
            <h2 className="font-playfair text-3xl md:text-5xl text-white font-bold mt-2">Chef Recommended Specials</h2>
          </div>
          <button 
            onClick={() => navigate('/menu')}
            className="text-gold hover:text-gold-light font-semibold text-sm uppercase tracking-widest flex items-center gap-1 group w-fit"
          >
            <span>View Full Menu</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {featuredDishes.map((item) => (
            <motion.div 
              key={item.id}
              variants={fadeInUp}
              className="bg-luxury-card rounded-2xl border border-zinc-800/80 overflow-hidden hover:border-gold-light/30 transition-all duration-300 flex flex-col justify-between group gold-glow-hover"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover img-zoom"
                />
                <div className="absolute top-3 left-3 bg-luxury-black/85 text-gold border border-gold/30 px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider">
                  ₦{item.price.toLocaleString()}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-playfair text-lg text-white font-bold group-hover:text-gold-light transition-colors">{item.name}</h3>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed line-clamp-2">{item.description}</p>
                </div>

                <div className="flex justify-between items-center mt-6 pt-4 border-t border-zinc-800/40">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                    <span className="text-xs text-zinc-300 font-semibold">{item.rating}</span>
                  </div>
                  <button 
                    onClick={() => addToCart(item, 1)}
                    className="bg-gold hover:bg-gold-dark text-luxury-black font-semibold text-[10px] uppercase tracking-widest px-4 py-2 rounded-lg transition-colors"
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. THE EXPERIENCE & AMBIENCE GALLERY */}
      <section className="py-24 bg-luxury-charcoal/30 border-y border-gold/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-gold uppercase tracking-widest text-xs font-semibold">Celebrate With Us</span>
            <h2 className="font-playfair text-3xl md:text-5xl text-white font-bold">Unmatched Dining Ambience</h2>
            <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
              Nestled in the upscale diplomatic zone of Maitama, Gusto Abuja offers a visual and sensory feast. From the cascading lights of our indoor dining hall to the serene, fountain-kissed outdoor terrace, every square inch is designed for luxury.
            </p>
            <ul className="grid grid-cols-2 gap-4 text-xs font-semibold tracking-wider text-zinc-300 uppercase font-mono">
              <li className="flex items-center gap-2">
                <Compass className="text-gold w-4 h-4" />
                <span>Indoor Gold Dining Room</span>
              </li>
              <li className="flex items-center gap-2">
                <Compass className="text-gold w-4 h-4" />
                <span>Terrace Garden Lounge</span>
              </li>
              <li className="flex items-center gap-2">
                <Compass className="text-gold w-4 h-4" />
                <span>Exclusive VIP Salons</span>
              </li>
              <li className="flex items-center gap-2">
                <Compass className="text-gold w-4 h-4" />
                <span>Premium Wine Vault</span>
              </li>
            </ul>
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => navigate('/events')}
                className="bg-gold text-luxury-black font-semibold text-xs uppercase tracking-widest px-6 py-3.5 rounded-full hover:bg-gold-dark transition-colors"
              >
                BOOK PRIVATE EVENT
              </button>
              <button 
                onClick={onOpenAI}
                className="flex items-center gap-1.5 border border-gold text-gold font-semibold text-xs uppercase tracking-widest px-6 py-3.5 rounded-full hover:bg-gold/10 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>RECOMMEND A MEAL</span>
              </button>
            </div>
          </div>

          {/* Ambience Images Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=60" 
                alt="Ambience Indoor" 
                className="rounded-2xl w-full h-[220px] object-cover border border-zinc-800 hover:border-gold/30 transition-all duration-500"
              />
              <img 
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&auto=format&fit=crop&q=60" 
                alt="Chefs Gourmet" 
                className="rounded-2xl w-full h-[150px] object-cover border border-zinc-800 hover:border-gold/30 transition-all duration-500"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img 
                src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=800&auto=format&fit=crop&q=60" 
                alt="Wine Cellar" 
                className="rounded-2xl w-full h-[150px] object-cover border border-zinc-800 hover:border-gold/30 transition-all duration-500"
              />
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=60" 
                alt="Ambience Outdoor" 
                className="rounded-2xl w-full h-[220px] object-cover border border-zinc-800 hover:border-gold/30 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. CHEF SPECALS & PHILOSOPHY */}
      <section className="py-24 max-w-7xl mx-auto px-6 relative z-10">
        <div className="glassmorphism rounded-3xl p-8 md:p-16 border border-gold/10 relative overflow-hidden flex flex-col md:flex-row items-center gap-12">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold-dark/5 rounded-full filter blur-3xl pointer-events-none" />
          
          <div className="w-48 h-48 rounded-full border-2 border-gold p-1 shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&auto=format&fit=crop&q=60" 
              alt="Executive Chef" 
              className="w-full h-full rounded-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <span className="text-gold tracking-widest text-xs font-mono font-semibold uppercase">The Philosophy</span>
            <blockquote className="font-playfair text-xl md:text-3xl text-zinc-200 italic leading-relaxed">
              "Cooking is not just about feeding people. It is about creating memories that linger on the palate. At Gusto, we fuse classic French culinary rigor with the rich, deep spices of Nigerian heritage to create dishes that tell a story of two worlds."
            </blockquote>
            <div>
              <p className="font-playfair text-white text-lg font-bold">Chef Kingsley Adeniyi</p>
              <p className="text-xs text-zinc-500 uppercase tracking-widest mt-0.5">Executive Culinary Director</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INFO CARDS: HOURS & DELIVERY */}
      <section className="py-12 bg-luxury-charcoal/50 border-t border-gold/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex gap-4 p-5 bg-luxury-card rounded-2xl border border-zinc-800/80">
            <Clock className="text-gold w-6 h-6 shrink-0" />
            <div className="space-y-1">
              <h4 className="font-playfair text-white font-bold">Fine Dining Hours</h4>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Mon - Thu: 12:00 PM - 11:00 PM <br />
                Fri - Sun: 12:00 PM - 02:00 AM
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-5 bg-luxury-card rounded-2xl border border-zinc-800/80">
            <ShieldCheck className="text-gold w-6 h-6 shrink-0" />
            <div className="space-y-1">
              <h4 className="font-playfair text-white font-bold">Secure White-Glove Delivery</h4>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Orders sealed in thermal tamper-proof containers. Handled by professional dispatch.
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-5 bg-luxury-card rounded-2xl border border-zinc-800/80">
            <MapPin className="text-gold w-6 h-6 shrink-0" />
            <div className="space-y-1">
              <h4 className="font-playfair text-white font-bold">Abuja Delivery Zones</h4>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Maitama, Wuse II, Asokoro, Garki, Jabi, Guzape. Standard flat rates apply.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. MAP / CONTACT LOCATION SECTION */}
      <section className="h-[350px] relative w-full border-t border-gold/10 overflow-hidden">
        {/* Custom luxury-themed dark vector map visual overlay instead of generic iframe map */}
        <div className="absolute inset-0 bg-luxury-black flex items-center justify-center relative">
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&auto=format&fit=crop&q=80')] bg-cover bg-center filter grayscale contrast-150" />
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/90 to-transparent" />
          
          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2">
            <div className="space-y-4 max-w-sm">
              <div className="flex items-center gap-1.5 text-gold text-xs font-semibold font-mono tracking-widest uppercase">
                <Compass className="w-3.5 h-3.5" />
                <span>Locate Gusto</span>
              </div>
              <h3 className="font-playfair text-2xl md:text-3xl text-white font-bold">Maitama Sanctuary</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Gusto Abuja is located in the serene residential avenue of Maitama. We offer valet parking and 24/7 security.
              </p>
              <div className="space-y-2 text-xs text-zinc-300 font-mono">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  <span>42 Gana Street, Maitama, Abuja</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  <span>+234 803 123 4567</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Animated pulsing locator pin on map */}
          <div className="hidden md:flex absolute right-1/4 top-1/2 -translate-y-1/2 flex-col items-center">
            <div className="w-5 h-5 rounded-full bg-gold animate-ping absolute" />
            <div className="w-5 h-5 rounded-full bg-gold border-4 border-luxury-black z-10 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-luxury-black rounded-full" />
            </div>
            <div className="bg-luxury-charcoal text-gold-light border border-gold/30 px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wider uppercase font-mono shadow-2xl mt-3 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-gold" />
              Gusto Abuja
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
