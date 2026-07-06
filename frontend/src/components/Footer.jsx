import React from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, ExternalLink } from 'lucide-react';

export default function Footer({ setActivePage }) {
  return (
    <footer className="w-full bg-obsidian-light border-t border-gold-muted/50 py-16 px-8 md:px-16 lg:px-24 text-neutral-400 font-sans tracking-wide">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/5 pb-12 mb-12">
        {/* Brand details */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => setActivePage('home')}>
            <span className="font-serif text-3xl font-bold tracking-widest text-gold">Gusto</span>
            <div className="w-1.5 h-1.5 rounded-full bg-gold glow-gold"></div>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed font-light mt-2 max-w-sm">
            Elevating the culinary landscape of Abuja. Experience an extraordinary fusion of world-class intercontinental gastronomy and deeply polished traditional Nigerian flavors.
          </p>
          <div className="flex gap-4 mt-2">
            {/* Elegant social widgets */}
            {['Instagram', 'Facebook', 'LinkedIn'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs text-gold/80 hover:text-gold hover:underline transition-colors tracking-widest uppercase font-semibold flex items-center gap-0.5"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        {/* Operating hours */}
        <div className="flex flex-col gap-4">
          <h4 className="font-serif text-lg text-gold font-semibold tracking-wide">Hours of Elegance</h4>
          <ul className="space-y-3.5 text-xs text-neutral-300">
            <li className="flex items-start gap-2.5">
              <Clock size={15} className="text-gold mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">Weekdays (Mon - Fri)</p>
                <p className="text-neutral-500 mt-0.5">11:00 AM — 11:30 PM</p>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock size={15} className="text-gold mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">Weekends (Sat - Sun)</p>
                <p className="text-neutral-500 mt-0.5">12:00 PM — 01:00 AM</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Dining locations */}
        <div className="flex flex-col gap-4">
          <h4 className="font-serif text-lg text-gold font-semibold tracking-wide">Locations</h4>
          <ul className="space-y-3.5 text-xs text-neutral-300">
            <li className="flex items-start gap-2.5">
              <MapPin size={15} className="text-gold mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">Maitama Sanctuary</p>
                <p className="text-neutral-500 mt-0.5">Plot 12, River Plaza Road, Maitama, Abuja</p>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={15} className="text-gold mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">Wuse Garden Lounge</p>
                <p className="text-neutral-500 mt-0.5">Suite 4, Aminu Kano Crescent, Wuse II, Abuja</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Contact details & Simulated Google Maps widget */}
        <div className="flex flex-col gap-4">
          <h4 className="font-serif text-lg text-gold font-semibold tracking-wide">Map & Consultation</h4>
          <div className="w-full h-24 rounded-lg overflow-hidden border border-gold-muted/40 relative group">
            {/* Visual Vector Map Simulation */}
            <div className="absolute inset-0 bg-[#0F0F12] bg-abuja-grid flex items-center justify-center">
              <div className="absolute w-2.5 h-2.5 rounded-full bg-gold animate-ping"></div>
              <div className="w-2 h-2 rounded-full bg-gold border border-obsidian z-10"></div>
              <span className="text-[10px] text-gold font-bold font-serif tracking-widest mt-6 bg-obsidian-light px-2 py-0.5 border border-gold-muted/30 rounded">
                GUSTO ABUJA
              </span>
            </div>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noreferrer"
              className="absolute bottom-1 right-1 bg-obsidian-card p-1 rounded border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-neutral-400 hover:text-gold"
            >
              <ExternalLink size={10} />
            </a>
          </div>
          <div className="flex flex-col gap-1.5 text-xs">
            <a 
              href="https://wa.me/2348039876543" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 text-emerald-400 font-semibold hover:underline"
            >
              <MessageSquare size={13} />
              WhatsApp VIP Consultation
            </a>
            <a href="tel:+2348039876543" className="flex items-center gap-2 text-neutral-300 hover:text-gold transition-colors mt-0.5">
              <Phone size={13} className="text-gold" />
              +234 803 987 6543
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-neutral-500 uppercase tracking-widest font-semibold">
        <span>© {new Date().getFullYear()} GUSTO RESTAURANT INC. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-gold transition-colors">QR Ordering Policy</a>
        </div>
      </div>
    </footer>
  );
}
