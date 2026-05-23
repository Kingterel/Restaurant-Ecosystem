import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Users, Gift, MessageCircle, CheckCircle2, ChevronRight, Sparkles, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Events() {
  const { bookEvent } = useApp();
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Birthdays');
  const [date, setDate] = useState('2026-06-15');
  const [guests, setGuests] = useState('50');
  const [packageSelected, setPackageSelected] = useState('Royal Imperial Banquet');
  const [notes, setNotes] = useState('');

  const [isInquired, setIsInquired] = useState(false);
  const [inquiryDetails, setInquiryDetails] = useState(null);

  const eventPackages = [
    {
      name: 'Royal Imperial Banquet',
      price: 25000,
      description: 'Ideal for sophisticated indoor birthdays and corporate dinners. Premium plated catering and gold tablecloth settings.',
      amenities: ['Custom 3-course plated menu', 'Dedicated private hall access', 'Premium audio-visual gear', 'Gold-plated table cutlery']
    },
    {
      name: 'Gold Fountain Gala',
      price: 40000,
      description: 'Our ultimate outdoor terrace experience. Multi-sensory food bar, pool terrace setting, and custom cocktails.',
      amenities: ['Chefs action buffet station', 'Outdoor fountain pool terrace', 'Signature mixology bar', 'Classical live strings duo']
    },
    {
      name: 'Elite Corporate Summit',
      price: 35000,
      description: 'Designed for high-profile client meetings, diplomatic summits, and premium networking affairs in Abuja.',
      amenities: ['Smart board and projections', '4-course signature tasting', 'Gusto coffee & pastries break', 'Executive VIP parking']
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    const evt = bookEvent({
      name,
      email,
      phone,
      eventType,
      date,
      guests,
      packageSelected,
      notes
    });

    setInquiryDetails(evt);
    setIsInquired(true);
  };

  const handleWhatsAppConsultation = () => {
    // Open a mock WhatsApp chat link with Gusto's booking desk
    const message = `Hello Gusto Abuja, I would like to schedule a private consultation for a ${eventType} on ${date} for ${guests} guests.`;
    window.open(`https://wa.me/2348031234567?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-luxury-black pt-28 pb-20 relative">
      {/* Parallax Top Overlay */}
      <div className="absolute top-0 left-0 w-full h-[350px] overflow-hidden pointer-events-none">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat opacity-15"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1600&auto=format&fit=crop&q=60')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-luxury-black" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-16">
          <span className="text-gold uppercase tracking-widest text-xs font-semibold">Celebrate With Gusto</span>
          <h1 className="font-playfair text-4xl md:text-6xl text-white font-bold">Luxury Event Hosting</h1>
          <p className="text-xs md:text-sm text-zinc-500 font-light max-w-xl mx-auto leading-relaxed">
            Create memories that linger forever. Host birthday galas, private engagements, corporate summits, and bridal showers in style.
          </p>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {eventPackages.map((pkg) => {
            const isSelected = packageSelected === pkg.name;
            return (
              <div 
                key={pkg.name}
                onClick={() => setPackageSelected(pkg.name)}
                className={`bg-luxury-card rounded-2xl border p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 relative group ${
                  isSelected 
                    ? 'border-gold shadow-[0_0_20px_rgba(212,175,55,0.2)]' 
                    : 'border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 bg-gold/15 text-gold border border-gold/30 px-2.5 py-0.5 rounded-full text-[9px] font-mono uppercase font-bold tracking-wide">
                    Selected
                  </div>
                )}
                
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-playfair text-xl text-white font-bold group-hover:text-gold-light transition-colors">{pkg.name}</h3>
                    <p className="text-gold font-mono font-bold text-xs uppercase tracking-widest">
                      From ₦{pkg.price.toLocaleString()} / Guest
                    </p>
                  </div>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">{pkg.description}</p>
                  
                  <ul className="space-y-2 text-xs text-zinc-300 pt-3 border-t border-zinc-800">
                    {pkg.amenities.map((am) => (
                      <li key={am} className="flex items-center gap-2">
                        <Award className="w-3 h-3 text-gold shrink-0" />
                        <span>{am}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    className={`w-full py-2.5 rounded-lg text-xs font-semibold uppercase tracking-widest transition-colors ${
                      isSelected 
                        ? 'bg-gold text-luxury-black font-bold' 
                        : 'bg-luxury-black border border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    SELECT PACKAGE
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Form or Success Display */}
        <AnimatePresence mode="wait">
          {!isInquired ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-luxury-card p-6 md:p-10 rounded-3xl border border-zinc-800"
            >
              
              {/* Info Column */}
              <div className="lg:col-span-4 space-y-6">
                <span className="text-gold uppercase tracking-widest text-[10px] font-mono font-semibold">Immediate Assistance</span>
                <h3 className="font-playfair text-2xl text-white font-bold">VIP Concierge Service</h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-light">
                  Rather talk to a live coordinator? Chat directly with our private banquet department on WhatsApp. We typically respond within 5 minutes.
                </p>
                
                <button
                  type="button"
                  onClick={handleWhatsAppConsultation}
                  className="flex items-center justify-center gap-2.5 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-widest py-4 rounded-full transition-colors shadow-[0_4px_15px_rgba(16,185,129,0.25)]"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                  <span>WHATSAPP CONSULT</span>
                </button>
              </div>

              {/* Form Input Columns */}
              <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-6 border-t lg:border-t-0 lg:border-l border-zinc-800 lg:pl-10 pt-6 lg:pt-0">
                <h3 className="font-playfair text-xl text-white font-bold">Booking Inquiry Form</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Contact Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Kola Abiola"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-luxury-black border border-zinc-800 text-xs px-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. k.abiola@outlook.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-luxury-black border border-zinc-800 text-xs px-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Phone Number</label>
                    <input 
                      type="text" 
                      required
                      placeholder="+234 803..."
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-luxury-black border border-zinc-800 text-xs px-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Event Classification</label>
                    <select 
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full bg-luxury-black border border-zinc-800 text-xs px-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white appearance-none"
                    >
                      {['Birthdays', 'Engagement Parties', 'Anniversaries', 'Corporate Dinners', 'Bridal Showers'].map(ev => (
                        <option key={ev} value={ev} className="bg-luxury-charcoal">{ev}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Event Date</label>
                    <input 
                      type="date" 
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-luxury-black border border-zinc-800 text-xs px-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Expected Guest Count</label>
                    <select 
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full bg-luxury-black border border-zinc-800 text-xs px-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white appearance-none"
                    >
                      {['10-25', '25-50', '50-100', '100-200', '200+'].map(c => (
                        <option key={c} value={c} className="bg-luxury-charcoal">{c} Guests</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Banquet Notes & Custom Requests</label>
                  <textarea
                    rows="3"
                    placeholder="Briefly describe decorations, setup preference, special culinary items needed..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-luxury-black border border-zinc-800 text-xs p-4 rounded-lg focus:outline-none focus:border-gold text-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold-gradient hover:bg-gold-gradient-hover text-luxury-black font-bold text-xs uppercase tracking-widest py-4 rounded-full transition-colors flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(212,175,55,0.25)]"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>SUBMIT EVENT INQUIRY</span>
                </button>
              </form>
            </motion.div>
          ) : (
            /* Success confirmation screen */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-xl mx-auto bg-luxury-card border border-gold-light/20 p-8 rounded-3xl text-center space-y-6 shadow-2xl"
            >
              <div className="w-16 h-16 bg-gold/15 rounded-full flex items-center justify-center mx-auto border border-gold/30">
                <CheckCircle2 className="text-gold w-8 h-8 animate-bounce" />
              </div>

              <div className="space-y-2">
                <h3 className="font-playfair text-2xl text-white font-bold">Inquiry Logged</h3>
                <p className="text-xs text-zinc-400">Our VIP events team has received your inquiry for the package <span className="text-white font-semibold">{inquiryDetails?.packageSelected}</span>.</p>
              </div>

              <div className="p-4 bg-luxury-black rounded-xl border border-zinc-800 text-left text-xs font-mono text-zinc-300 space-y-2.5">
                <div className="flex justify-between border-b border-zinc-800 pb-2">
                  <span>Inquiry Code</span>
                  <span className="text-gold font-bold">{inquiryDetails?.id}</span>
                </div>
                <div className="flex justify-between">
                  <span>Event Type</span>
                  <span>{inquiryDetails?.eventType}</span>
                </div>
                <div className="flex justify-between">
                  <span>Target Date</span>
                  <span>{inquiryDetails?.date}</span>
                </div>
                <div className="flex justify-between">
                  <span>Guest Count</span>
                  <span>{inquiryDetails?.guests} Guests</span>
                </div>
                <div className="flex justify-between">
                  <span>Status</span>
                  <span className="text-amber-400 font-semibold">{inquiryDetails?.status}</span>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  onClick={() => setIsInquired(false)}
                  className="flex-1 bg-luxury-black border border-zinc-800 hover:border-gold hover:text-gold text-xs font-semibold uppercase tracking-widest py-3 rounded-xl transition-colors"
                >
                  Adjust Booking
                </button>
                <button
                  onClick={handleWhatsAppConsultation}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-widest py-3 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                  <span>WhatsApp Concierge</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
