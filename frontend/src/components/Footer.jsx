import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Phone, Mail, MapPin, Link as LucideLink } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { triggerNotification } = useApp();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    triggerNotification('Subscription Active', 'Thank you for subscribing to Gusto elite culinary updates.');
  };

  return (
    <footer className="bg-luxury-black border-t border-gold/10 mt-20 relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gold-dark/5 rounded-full filter blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <UtensilsCrossed className="text-gold w-6 h-6" />
              <span className="font-playfair text-2xl font-bold tracking-widest text-gold-gradient">GUSTO</span>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed font-light">
              Experience the pinnacle of intercontinental and modern Nigerian fine dining in the heart of Abuja. Where gastronomy meets luxury.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2.5 rounded-full bg-luxury-charcoal border border-zinc-800 text-zinc-400 hover:text-gold hover:border-gold transition-all duration-300">
                <LucideLink className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-luxury-charcoal border border-zinc-800 text-zinc-400 hover:text-gold hover:border-gold transition-all duration-300">
                <LucideLink className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-luxury-charcoal border border-zinc-800 text-zinc-400 hover:text-gold hover:border-gold transition-all duration-300">
                <LucideLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-white text-lg font-bold mb-6 tracking-wide">EXPERIENCE</h4>
            <ul className="space-y-3.5 text-sm text-zinc-400 font-light">
              <li>
                <Link to="/menu" className="hover:text-gold transition-colors">Our Digital Menu</Link>
              </li>
              <li>
                <Link to="/reservations" className="hover:text-gold transition-colors">Reserve a Table</Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-gold transition-colors">Private Events</Link>
              </li>
              <li>
                <Link to="/qr-order" className="hover:text-gold transition-colors">Table QR Ordering</Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-gold transition-colors">Loyalty Rewards</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-playfair text-white text-lg font-bold mb-6 tracking-wide">VISIT US</h4>
            <ul className="space-y-4 text-sm text-zinc-400 font-light">
              <li className="flex gap-3">
                <MapPin className="text-gold w-5 h-5 shrink-0" />
                <span>42 Gana Street, Maitama District, Abuja, Nigeria</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="text-gold w-4 h-4 shrink-0" />
                <a href="tel:+2348031234567" className="hover:text-gold transition-colors">+234 803 123 4567</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="text-gold w-4 h-4 shrink-0" />
                <a href="mailto:reservations@gustoabuja.com" className="hover:text-gold transition-colors">reservations@gusto.com</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-playfair text-white text-lg font-bold mb-6 tracking-wide">GUSTO NEWSLETTER</h4>
            <p className="text-xs text-zinc-400 mb-4 leading-relaxed font-light">
              Subscribe to receive invitations to exclusive chef tastings, wine paring galas, and VIP rewards.
            </p>
            {subscribed ? (
              <div className="p-3 bg-gold/10 border border-gold/20 rounded-xl text-center">
                <p className="text-xs text-gold font-semibold">You're on the Guest List!</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your elite email"
                  required
                  className="flex-1 bg-luxury-charcoal border border-zinc-800 text-xs px-4 py-2.5 rounded-lg text-white focus:outline-none focus:border-gold transition-colors"
                />
                <button 
                  type="submit"
                  className="bg-gold hover:bg-gold-dark text-luxury-black font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors duration-300"
                >
                  JOIN
                </button>
              </form>
            )}
            <div className="mt-6 text-xs text-zinc-500 font-light">
              <span className="block">Monday - Thursday: 12:00 PM - 11:00 PM</span>
              <span className="block mt-1">Friday - Sunday: 12:00 PM - 02:00 AM</span>
            </div>
          </div>
        </div>

        {/* Lower Banner */}
        <div className="border-t border-zinc-800/60 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} Gusto Restaurant Abuja. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
