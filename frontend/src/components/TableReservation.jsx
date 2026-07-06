import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Clock, Users, ShieldAlert, CheckCircle, Sparkles } from 'lucide-react';

export default function TableReservation() {
  const { user, bookTable, addNotification } = useApp();
  
  const [date, setDate] = useState('2026-05-25');
  const [time, setTime] = useState('19:00');
  const [guestCount, setGuestCount] = useState(2);
  const [seatingArea, setSeatingArea] = useState('Indoor Fine-Dining');
  const [specialRequests, setSpecialRequests] = useState('');
  const [selectedTable, setSelectedTable] = useState(3);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  // Abuja seating details
  const tables = [
    { id: 1, number: "T-01", status: "Occupied", area: "Indoor Fine-Dining" },
    { id: 2, number: "T-02", status: "Available", area: "Indoor Fine-Dining" },
    { id: 3, number: "T-03", status: "Available", area: "Indoor Fine-Dining" },
    { id: 4, number: "T-04", status: "Occupied", area: "Outdoor Garden Terrace" },
    { id: 5, number: "T-05", status: "Available", area: "Outdoor Garden Terrace" },
    { id: 6, number: "T-06", status: "Available", area: "Outdoor Garden Terrace" },
    { id: 7, number: "VIP-1", status: "Available", area: "VIP Wine Room" },
    { id: 8, number: "VIP-2", status: "Occupied", area: "VIP Wine Room" }
  ];

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      addNotification("Authentication Required", "Please login to book a table.");
      alert("Please login first to place a reservation!");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate luxury booking delay
    setTimeout(async () => {
      const success = await bookTable({
        date,
        time,
        guestCount,
        seatingArea,
        specialRequests: specialRequests + ` (Table: ${tables.find(t => t.id === selectedTable)?.number || 'Any'})`
      });

      setIsSubmitting(false);
      if (success) {
        setIsBooked(true);
      }
    }, 1500);
  };

  const activeTables = tables.filter(t => t.area === seatingArea);

  return (
    <div className="w-full max-w-4xl mx-auto glass-panel p-6 md:p-10 rounded-2xl border border-gold-muted/30 shadow-2xl relative overflow-hidden font-sans">
      
      {/* Visual Vector Glows */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-gold/5 rounded-full blur-2xl" />
      <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-gold/5 rounded-full blur-2xl" />

      {isBooked ? (
        <div className="flex flex-col items-center justify-center text-center gap-6 py-12">
          <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold glow-gold animate-bounce">
            <CheckCircle size={32} />
          </div>
          <div>
            <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold font-sans">Verification Confirmed</span>
            <h3 className="font-serif text-2xl text-white font-bold tracking-wide mt-1">Your Table is Ready!</h3>
            <p className="text-neutral-400 text-xs mt-2 max-w-md leading-relaxed">
              Table {tables.find(t => t.id === selectedTable)?.number} is reserved for {guestCount} guests at Gusto {seatingArea} on {date} at {time}. A digital confirmation pass has been sent to your profile.
            </p>
          </div>
          <div className="flex items-center gap-1.5 border border-emerald-500/20 bg-emerald-500/5 px-4 py-2.5 rounded-full text-emerald-400 text-[10px] uppercase font-bold tracking-wider leading-none">
            <Sparkles size={12} className="animate-pulse" />
            Bronze rewards: +50 loyalty points accrued!
          </div>
          <button
            onClick={() => {
              setIsBooked(false);
              setSpecialRequests('');
            }}
            className="border border-gold text-gold hover:bg-gold/15 px-8 py-3 rounded uppercase font-bold tracking-widest text-xs transition-all duration-300"
          >
            Book Another Table
          </button>
        </div>
      ) : (
        <form onSubmit={handleBookingSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Column 1: Reservation Details */}
          <div className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <span className="text-[10px] text-gold uppercase tracking-widest font-bold">RESERVATIONS HUB</span>
              <h3 className="font-serif text-2xl text-white font-bold tracking-wide mt-1">Book Your Sanctuary</h3>
            </div>

            {/* Date Pick */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                <Calendar size={13} className="text-gold" /> Select Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-3 text-xs text-white focus:outline-none focus:border-gold cursor-pointer"
              />
            </div>

            {/* Guest Count */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                <Users size={13} className="text-gold" /> Guest Count
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 4, 6].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setGuestCount(num)}
                    className={`p-2.5 rounded border text-xs font-bold transition-all duration-300 ${
                      guestCount === num 
                        ? 'border-gold bg-gold/10 text-white shadow-gold-glow' 
                        : 'border-white/5 bg-white/5 text-neutral-400 hover:bg-white/10'
                    }`}
                  >
                    {num === 6 ? '6+' : num} {num === 1 ? 'Guest' : 'Guests'}
                  </button>
                ))}
              </div>
            </div>

            {/* Seating Area */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                <Clock size={13} className="text-gold" /> Dining Area
              </label>
              <select
                value={seatingArea}
                onChange={(e) => {
                  setSeatingArea(e.target.value);
                  const firstAvail = tables.find(t => t.area === e.target.value && t.status === 'Available');
                  if (firstAvail) setSelectedTable(firstAvail.id);
                }}
                className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-3 text-xs text-white focus:outline-none focus:border-gold"
              >
                <option value="Indoor Fine-Dining">Indoor Fine-Dining Salon</option>
                <option value="Outdoor Garden Terrace">Outdoor Garden Terrace</option>
                <option value="VIP Wine Room">VIP Private Wine Room</option>
              </select>
            </div>

            {/* Special Requests */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold">Dietary notes or special occasions</label>
              <textarea
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Anniversary, allergy notes, surprise requests..."
                className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-3 text-xs text-white focus:outline-none focus:border-gold h-16 resize-none"
              />
            </div>

            {!user && (
              <div className="flex items-center gap-2 border border-red-500/20 bg-red-500/5 p-3 rounded text-red-400 text-xs">
                <ShieldAlert size={15} />
                Please log in to finalize table credentials.
              </div>
            )}
          </div>

          {/* Column 2: Visual Table seating layout planner */}
          <div className="flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-10">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold font-sans">VISUAL CHANGER</span>
                <h4 className="font-serif text-lg text-white font-bold tracking-wide mt-0.5">Select Seating Pin</h4>
                <p className="text-[11px] text-neutral-500 mt-1 leading-normal font-light">
                  Pick a golden spot. Gray spots represent luxury private guests already logged in for this hour.
                </p>
              </div>

              {/* Seating Grid */}
              <div className="w-full bg-obsidian-light border border-white/5 rounded-xl p-5 aspect-square max-h-[250px] flex flex-col justify-center gap-4">
                
                {/* Visual stage marker */}
                <div className="w-2/3 mx-auto h-3 bg-neutral-800 rounded-full flex items-center justify-center text-[7px] text-neutral-500 uppercase tracking-widest font-bold">
                  Ambient Pianist Stage
                </div>

                <div className="grid grid-cols-3 gap-3 flex-1 mt-2">
                  {activeTables.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      disabled={t.status === 'Occupied'}
                      onClick={() => setSelectedTable(t.id)}
                      className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all duration-300 relative ${
                        t.status === 'Occupied' 
                          ? 'border-white/5 bg-neutral-900/40 text-neutral-600 cursor-not-allowed'
                          : selectedTable === t.id
                            ? 'border-gold bg-gold/15 text-gold shadow-gold-glow glow-gold'
                            : 'border-gold/30 bg-gold/5 text-neutral-400 hover:bg-gold/10'
                      }`}
                    >
                      <span className="text-[10px] font-bold tracking-wider">{t.number}</span>
                      <span className="text-[7px] uppercase mt-1 leading-none tracking-widest font-semibold opacity-70">
                        {t.status}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 text-[10px] uppercase font-bold text-neutral-500 justify-center">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gold"></span> Available</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-neutral-800"></span> Occupied</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gold-gradient text-obsidian py-4 rounded-md font-bold uppercase tracking-widest text-xs shadow-gold-glow-lg transition-opacity hover:opacity-90 mt-8 cursor-pointer"
            >
              {isSubmitting ? 'Verifying Spot...' : 'Confirm Table Seating'}
            </button>
          </div>

        </form>
      )}

    </div>
  );
}
