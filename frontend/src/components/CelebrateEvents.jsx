import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Users, MessageSquare, Check, HelpCircle } from 'lucide-react';

export default function CelebrateEvents() {
  const { submitEventEnquiry, user } = useApp();
  
  const [userName, setUserName] = useState(user?.name || '');
  const [userEmail, setUserEmail] = useState(user?.email || '');
  const [userPhone, setUserPhone] = useState(user?.phone || '');
  const [eventType, setEventType] = useState('Birthdays');
  const [date, setDate] = useState('2026-06-20');
  const [guestCount, setGuestCount] = useState(15);
  const [packageSelected, setPackageSelected] = useState('Gusto Royal');
  const [specialRequests, setSpecialRequests] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const packages = [
    { name: "Gusto Royal", price: "₦45,000 / guest", desc: "Premium 3-course customized menu, welcome hibiscus cocktails, and elegant candle lit table card designs." },
    { name: "Gold Premium", price: "₦75,000 / guest", desc: "5-course Michelin-inspired fusion, unlimited gold old fashioneds, luxury floral decors, and dedicated valet." },
    { name: "Obsidian Gala", price: "₦120,000 / guest", desc: "Private access to the Obsidian suite, 7-course lobster & ribeye pairings, vintage Rothschild wines, and classical pianist." }
  ];

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    if (!userName || !userEmail || !userPhone) {
      alert("Please fill out your contact details first!");
      return;
    }

    setIsSubmitting(true);

    const success = await submitEventEnquiry({
      userName,
      userEmail,
      userPhone,
      eventType,
      date,
      guestCount,
      packageSelected,
      specialRequests
    });

    setIsSubmitting(false);
    if (success) {
      setIsSent(true);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-12 font-sans text-neutral-300">
      
      {/* Introduction */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[10px] text-gold uppercase tracking-widest font-bold">CELEBRATE WITH GUSTO</span>
        <h2 className="font-serif text-3xl sm:text-5xl text-white font-bold tracking-tight">Luxury Private Banquets</h2>
        <p className="text-sm text-neutral-400 font-light leading-relaxed">
          Crafting unforgettable dining theater in Abuja. From romantic engagements on the garden terrace to high-end corporate gala dinners in our Obsidian Suite.
        </p>
      </div>

      {/* Package cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {packages.map((pkg) => (
          <div key={pkg.name} className="glass-card p-6 sm:p-8 rounded-2xl border border-gold-muted/30 flex flex-col justify-between min-h-[320px] relative group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gold/5 rounded-bl-full group-hover:bg-gold/10 transition-colors" />
            <div className="space-y-4">
              <span className="text-[10px] text-gold uppercase tracking-widest font-bold">Banquet Package</span>
              <h3 className="font-serif text-2xl text-white font-bold tracking-wide mt-1">{pkg.name}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light mt-2">{pkg.desc}</p>
            </div>
            <div className="border-t border-white/5 pt-4 mt-6 flex justify-between items-center">
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Investment</span>
              <span className="text-sm font-bold text-gold tracking-wide">{pkg.price}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Form & Consultation Hub */}
      <div className="glass-panel p-6 sm:p-10 rounded-2xl border border-gold-muted/30 shadow-2xl relative overflow-hidden">
        {isSent ? (
          <div className="text-center py-10 space-y-4 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full border border-gold text-gold flex items-center justify-center glow-gold animate-bounce">
              <Check size={24} />
            </div>
            <div>
              <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold block">Inquiry Submitted</span>
              <h3 className="font-serif text-2xl text-white font-bold tracking-wide mt-1">Request Received</h3>
              <p className="text-neutral-400 text-xs mt-2 max-w-md mx-auto leading-relaxed">
                Thank you, {userName}. A luxury Gusto event coordinator will review your request for the {packageSelected} package on {date} and contact you shortly.
              </p>
            </div>
            
            {/* WhatsApp VIP Clicker */}
            <a
              href="https://wa.me/2348039876543?text=Hi%20Gusto%20Abuja%2C%20I%20just%20filed%20a%20luxury%20banquet%20inquiry%20online!"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase tracking-widest text-xs px-6 py-3.5 rounded shadow-lg transition-colors mt-2"
            >
              <MessageSquare size={14} />
              WhatsApp VIP Coordinator
            </a>
          </div>
        ) : (
          <form onSubmit={handleEnquirySubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* Form details */}
            <div className="space-y-6">
              <div>
                <span className="text-[10px] text-gold uppercase tracking-widest font-bold">VIP REGISTRATION</span>
                <h3 className="font-serif text-xl text-white font-bold tracking-wide mt-0.5">Banquet Coordinator Form</h3>
              </div>

              {/* User inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="uppercase tracking-wider text-neutral-500 font-bold text-[10px]">Your Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                    placeholder="Enter full name"
                    className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="uppercase tracking-wider text-neutral-500 font-bold text-[10px]">VIP Contact Phone</label>
                  <input
                    type="tel"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    required
                    placeholder="+234..."
                    className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="col-span-2 flex flex-col gap-1.5 text-xs">
                  <label className="uppercase tracking-wider text-neutral-500 font-bold text-[10px]">Email Address</label>
                  <input
                    type="email"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    required
                    placeholder="name@gmail.com"
                    className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              {/* Event Type & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="uppercase tracking-wider text-neutral-500 font-bold text-[10px]">Event Type</label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
                  >
                    <option>Birthdays</option>
                    <option>Engagements</option>
                    <option>Anniversaries</option>
                    <option>Bridal Showers</option>
                    <option>Corporate Events</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="uppercase tracking-wider text-neutral-500 font-bold text-[10px]">Estimated Guests</label>
                  <input
                    type="number"
                    min="10"
                    max="300"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    required
                    className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
                  />
                </div>
              </div>
            </div>

            {/* Selection Column */}
            <div className="flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-10">
              <div className="space-y-6">
                {/* Package select */}
                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="uppercase tracking-wider text-neutral-500 font-bold text-[10px] flex items-center gap-1">
                    <Calendar size={12} className="text-gold" /> Event Date & Package Selection
                  </label>
                  <div className="grid grid-cols-2 gap-3 mt-1">
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="col-span-2 w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
                    />
                    {packages.map((pkg) => (
                      <button
                        key={pkg.name}
                        type="button"
                        onClick={() => setPackageSelected(pkg.name)}
                        className={`p-2.5 border rounded text-[10px] font-bold uppercase transition-all duration-300 ${
                          packageSelected === pkg.name 
                            ? 'border-gold bg-gold/10 text-white shadow-gold-glow' 
                            : 'border-white/5 bg-white/5 text-neutral-400 hover:bg-white/10'
                        }`}
                      >
                        {pkg.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Special Requests */}
                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="uppercase tracking-wider text-neutral-500 font-bold text-[10px]">Ambience notes or specific desires</label>
                  <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Custom flower arrangements, kosher menu modifications, acoustic violin requests..."
                    className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold h-16 resize-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-8">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gold-gradient text-obsidian py-3.5 rounded font-bold uppercase tracking-widest text-xs shadow-gold-glow-lg transition-opacity hover:opacity-90 cursor-pointer"
                >
                  {isSubmitting ? 'Scheduling Coordinates...' : 'Submit Banquet Inquiry'}
                </button>
                <a
                  href="https://wa.me/2348039876543?text=Hi%20Gusto%20Abuja%2C%20I'd%20like%20to%20consult%20about%20a%20luxury%20event!"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 border border-white/10 hover:bg-white/5 text-neutral-300 py-3 rounded text-[10px] uppercase font-bold tracking-widest"
                >
                  <MessageSquare size={13} className="text-gold" />
                  Direct Consultation
                </a>
              </div>
            </div>

          </form>
        )}
      </div>

    </div>
  );
}
