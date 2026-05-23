import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar as CalendarIcon, Clock, Users, MapPin, Award, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Reservations() {
  const { bookTable } = useApp();
  
  // Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-05-22');
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState('2');
  const [preference, setPreference] = useState('Indoor Main Hall'); // Indoor Main Hall, Outdoor Fountain Terrace, VIP Private Salon
  const [requests, setRequests] = useState('');
  
  // Interactive Seating Map State
  const [selectedTable, setSelectedTable] = useState(null);
  const [isBooked, setIsBooked] = useState(false);
  const [bookedDetails, setBookedDetails] = useState(null);

  // Pre-configured mock tables for the floor plan
  const tables = [
    { id: 'T1', name: 'Table 1', seats: 2, status: 'Available', x: 20, y: 25 },
    { id: 'T2', name: 'Table 2', seats: 4, status: 'Available', x: 50, y: 25 },
    { id: 'T3', name: 'Table 3', seats: 6, status: 'Occupied', x: 80, y: 25 },
    { id: 'T4', name: 'Table 4', seats: 2, status: 'Available', x: 20, y: 65 },
    { id: 'T5', name: 'Table 5', seats: 4, status: 'Available', x: 50, y: 65 },
    { id: 'T6', name: 'Table 6 (VIP)', seats: 8, status: 'Available', x: 80, y: 65 }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    const res = bookTable({
      name,
      email,
      phone,
      date,
      time,
      guests,
      preference: selectedTable ? `${preference} (${selectedTable})` : preference,
      requests
    });

    setBookedDetails(res);
    setIsBooked(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setRequests('');
    setSelectedTable(null);
    setIsBooked(false);
    setBookedDetails(null);
  };

  return (
    <div className="min-h-screen bg-luxury-black pt-28 pb-20 relative">
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-gold-dark/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <span className="text-gold uppercase tracking-widest text-xs font-semibold">Gusto Sanctuary</span>
          <h1 className="font-playfair text-4xl md:text-6xl text-white font-bold">Reserve A Table</h1>
          <p className="text-xs md:text-sm text-zinc-500 font-light max-w-xl mx-auto leading-relaxed">
            Secure your presence in Abuja's finest dining room. Plan your visit, view table availability, and request special services.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isBooked ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
              {/* Left Column: Form Details (8 cols on lg) */}
              <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8 bg-luxury-card p-6 md:p-8 rounded-3xl border border-zinc-800">
                <h3 className="font-playfair text-xl text-white font-bold pb-4 border-b border-zinc-800">Reservation Credentials</h3>
                
                {/* Credentials */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Leonardo Da Vinci"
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
                      placeholder="leonardo@gusto.com"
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
                      placeholder="+234 803 123 4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-luxury-black border border-zinc-800 text-xs px-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white"
                    />
                  </div>
                </div>

                {/* Logistics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Date</label>
                    <div className="relative">
                      <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                      <input 
                        type="date" 
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-luxury-black border border-zinc-800 text-xs pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Time Slot</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                      <select 
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-luxury-black border border-zinc-800 text-xs pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white appearance-none"
                      >
                        {['12:00', '13:30', '15:00', '17:00', '18:30', '19:00', '20:30', '21:00', '22:30'].map(t => (
                          <option key={t} value={t} className="bg-luxury-charcoal">{t} PM</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Guests Count</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                      <select 
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full bg-luxury-black border border-zinc-800 text-xs pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white appearance-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10, 12].map(g => (
                          <option key={g} value={g} className="bg-luxury-charcoal">{g} Guests</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Preference</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                      <select 
                        value={preference}
                        onChange={(e) => setPreference(e.target.value)}
                        className="w-full bg-luxury-black border border-zinc-800 text-xs pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-gold text-white appearance-none"
                      >
                        <option value="Indoor Main Hall" className="bg-luxury-charcoal">Indoor Main Hall</option>
                        <option value="Outdoor Fountain Terrace" className="bg-luxury-charcoal">Outdoor Terrace</option>
                        <option value="VIP Private Salon" className="bg-luxury-charcoal">VIP Private Salon</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Special Requests (VIP, Diet, Anniversary, Notes)</label>
                  <textarea
                    rows="3"
                    placeholder="E.g. Table layout for anniversary dinner, allergy to shellfish..."
                    value={requests}
                    onChange={(e) => setRequests(e.target.value)}
                    className="w-full bg-luxury-black border border-zinc-800 text-xs p-4 rounded-lg focus:outline-none focus:border-gold text-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold-gradient hover:bg-gold-gradient-hover text-luxury-black font-bold text-sm uppercase tracking-widest py-4 rounded-full transition-colors flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(212,175,55,0.25)]"
                >
                  <span>CONFIRM RESERVATION</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </form>

              {/* Right Column: Seating Map Selector (5 cols on lg) */}
              <div className="lg:col-span-5 bg-luxury-card p-6 rounded-3xl border border-zinc-800 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="border-b border-zinc-800 pb-3 flex justify-between items-center">
                    <h3 className="font-playfair text-lg text-white font-bold">Interactive Seat Planner</h3>
                    <span className="text-[9px] bg-gold/15 text-gold border border-gold/20 px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider font-semibold">
                      VIP Floor Plan
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
                    Select a table below to lock your preferred physical space in our dining area. Green tables are fully available.
                  </p>
                </div>

                {/* Seating Map Canvas */}
                <div className="w-full h-[240px] bg-luxury-black border border-zinc-900 rounded-xl my-6 relative overflow-hidden flex items-center justify-center">
                  
                  {/* Dining Room Walls Outline */}
                  <div className="absolute inset-2 border border-zinc-900 rounded-lg pointer-events-none" />
                  
                  {/* Stage/Fountain Marker */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-zinc-900 border border-zinc-800 text-[8px] text-zinc-500 font-mono tracking-widest py-1 px-4 rounded-b uppercase">
                    Central Glass Fountain
                  </div>

                  {/* Render Tables */}
                  {tables.map((t) => {
                    const isOccupied = t.status === 'Occupied';
                    const isSelected = selectedTable === t.id;

                    return (
                      <button
                        type="button"
                        key={t.id}
                        onClick={() => !isOccupied && setSelectedTable(t.id)}
                        style={{ left: `${t.x}%`, top: `${t.y}%` }}
                        disabled={isOccupied}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 p-2.5 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                          isOccupied 
                            ? 'border-red-950 bg-red-950/20 text-red-500 cursor-not-allowed'
                            : isSelected
                            ? 'border-gold bg-gold text-luxury-black scale-110 shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                            : 'border-emerald-800 bg-emerald-950/10 text-emerald-400 hover:border-emerald-500 hover:scale-105'
                        }`}
                      >
                        <span className="text-[9px] font-bold font-mono">{t.id}</span>
                        <span className="text-[7px] opacity-80 whitespace-nowrap">{t.seats} Seats</span>
                      </button>
                    );
                  })}

                  <div className="absolute bottom-2 left-4 text-[7px] text-zinc-500 font-mono uppercase">Maitama Sanctuary Room</div>
                </div>

                {/* Map Legend */}
                <div className="flex justify-around text-[10px] text-zinc-400 font-mono border-t border-zinc-800 pt-4">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm bg-emerald-950/30 border border-emerald-500" />
                    <span>Available</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm bg-red-950/30 border border-red-500" />
                    <span>Occupied</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm bg-gold border border-gold" />
                    <span>Selected</span>
                  </div>
                </div>
              </div>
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
                <h3 className="font-playfair text-2xl text-white font-bold">Booking Confirmed!</h3>
                <p className="text-xs text-zinc-400">Your table has been reserved under name <span className="text-white font-semibold">{bookedDetails?.guestName}</span>.</p>
              </div>

              {/* Receipt details */}
              <div className="p-4 bg-luxury-black rounded-xl border border-zinc-800 text-left text-xs font-mono text-zinc-300 space-y-2.5">
                <div className="flex justify-between border-b border-zinc-800 pb-2">
                  <span>Reservation ID</span>
                  <span className="text-gold font-bold">{bookedDetails?.id}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date & Time</span>
                  <span>{bookedDetails?.date} at {bookedDetails?.time} PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Guests count</span>
                  <span>{bookedDetails?.guests} Guests</span>
                </div>
                <div className="flex justify-between">
                  <span>Area Preference</span>
                  <span>{bookedDetails?.preference}</span>
                </div>
                {bookedDetails?.specialRequests && (
                  <div className="pt-2 border-t border-zinc-800">
                    <p className="text-[10px] text-zinc-500 uppercase font-semibold">Special Request</p>
                    <p className="text-zinc-400 mt-1 italic font-sans">"{bookedDetails?.specialRequests}"</p>
                  </div>
                )}
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  onClick={handleReset}
                  className="flex-1 bg-luxury-black border border-zinc-800 hover:border-gold hover:text-gold text-xs font-semibold uppercase tracking-widest py-3 rounded-xl transition-colors"
                >
                  Book Another Table
                </button>
                <button
                  onClick={() => navigate('/menu')}
                  className="flex-1 bg-gold text-luxury-black text-xs font-semibold uppercase tracking-widest py-3 rounded-xl hover:bg-gold-dark transition-colors"
                >
                  View Digital Menu
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
