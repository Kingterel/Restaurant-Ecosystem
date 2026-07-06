import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Truck, MapPin, CheckCircle, Clock, Navigation, ShieldCheck, AlertCircle, Plus, RefreshCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DispatchDashboard() {
  const { orders, riders, setRiders, updateOrderStatus, assignRiderToOrder } = useApp();

  const [zones, setZones] = useState([
    { name: 'Maitama District', fee: 3500, time: 20 },
    { name: 'Asokoro District', fee: 4000, time: 25 },
    { name: 'Wuse II District', fee: 3000, time: 15 },
    { name: 'Jabi District', fee: 4500, time: 30 },
    { name: 'Guzape District', fee: 4000, time: 25 }
  ]);

  const [newZoneName, setNewZoneName] = useState('');
  const [newZoneFee, setNewZoneFee] = useState('');
  const [newZoneTime, setNewZoneTime] = useState('');

  const handleAddZone = (e) => {
    e.preventDefault();
    if (!newZoneName || !newZoneFee) return;

    setZones([
      ...zones,
      { name: newZoneName, fee: parseFloat(newZoneFee), time: parseInt(newZoneTime) || 20 }
    ]);
    setNewZoneName('');
    setNewZoneFee('');
    setNewZoneTime('');
  };

  const toggleRiderStatus = (riderId) => {
    setRiders(prev => prev.map(r => {
      if (r.id === riderId) {
        const nextStatus = r.status === 'Available' ? 'Offline' : r.status === 'Offline' ? 'Available' : 'Busy';
        return { ...r, status: nextStatus };
      }
      return r;
    }));
  };

  // Filter orders related to delivery
  const deliveryOrders = orders.filter(o => o.type === 'Delivery');

  return (
    <div className="min-h-screen bg-luxury-black pt-28 pb-20 relative">
      <div className="max-w-[94%] mx-auto relative z-10">
        
        {/* Header */}
        <div className="border-b border-zinc-800 pb-6 mb-10">
          <div className="flex items-center gap-1.5 text-gold text-xs font-mono font-semibold uppercase tracking-widest">
            <Truck className="w-3.5 h-3.5" />
            <span>Gusto Dispatch Center</span>
          </div>
          <h1 className="font-playfair text-3xl md:text-5xl text-white font-bold mt-1">Dispatch & Courier Operations</h1>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Rider Fleet List & Zones (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Courier Fleet status */}
            <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 space-y-4">
              <h3 className="font-playfair text-lg text-white font-bold flex justify-between items-center">
                <span>Courier Fleet Status</span>
                <span className="text-[10px] text-zinc-500 font-mono">Total: {riders.length} Riders</span>
              </h3>

              <div className="space-y-3.5">
                {riders.map((r) => (
                  <div 
                    key={r.id}
                    className="p-4 bg-luxury-black rounded-xl border border-zinc-900 flex justify-between items-center transition-all hover:border-gold-light/10"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-white">{r.name}</p>
                      <p className="text-[9px] text-zinc-500 font-mono">{r.vehicle} • {r.phone}</p>
                      <p className="text-[9px] text-gold font-mono">Rating: {r.rating} ★</p>
                    </div>

                    <button
                      onClick={() => toggleRiderStatus(r.id)}
                      className={`text-[9px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border transition-all ${
                        r.status === 'Available'
                          ? 'border-emerald-500 bg-emerald-950/20 text-emerald-400'
                          : r.status === 'Busy'
                          ? 'border-gold bg-gold/10 text-gold'
                          : 'border-zinc-800 bg-zinc-900 text-zinc-500'
                      }`}
                    >
                      {r.status}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Zones and Fees */}
            <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 space-y-4">
              <h3 className="font-playfair text-lg text-white font-bold border-b border-zinc-800 pb-3">Delivery Zones Settings</h3>
              
              <div className="space-y-3.5">
                {zones.map((zone) => (
                  <div key={zone.name} className="flex justify-between items-center text-xs">
                    <span className="text-zinc-300 font-medium">{zone.name}</span>
                    <div className="flex gap-4 font-mono text-zinc-400">
                      <span>Est. {zone.time} mins</span>
                      <span className="text-gold font-bold">₦{zone.fee.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Zone Inline Form */}
              <form onSubmit={handleAddZone} className="space-y-3 pt-4 border-t border-zinc-800">
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold font-mono">Add Custom Zone</p>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Zone Name"
                    value={newZoneName}
                    onChange={(e) => setNewZoneName(e.target.value)}
                    className="bg-luxury-black border border-zinc-850 text-xs px-2.5 py-2 rounded-lg text-white"
                  />
                  <input
                    type="number"
                    required
                    placeholder="Fee (₦)"
                    value={newZoneFee}
                    onChange={(e) => setNewZoneFee(e.target.value)}
                    className="bg-luxury-black border border-zinc-850 text-xs px-2.5 py-2 rounded-lg text-white"
                  />
                  <input
                    type="number"
                    placeholder="Time (mins)"
                    value={newZoneTime}
                    onChange={(e) => setNewZoneTime(e.target.value)}
                    className="bg-luxury-black border border-zinc-850 text-xs px-2.5 py-2 rounded-lg text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gold text-luxury-black font-semibold text-xs py-2 rounded-lg hover:bg-gold-dark transition-colors"
                >
                  Save Zone Modifier
                </button>
              </form>
            </div>

          </div>

          {/* Right Column: Live Deliveries Feed (7 cols) */}
          <div className="lg:col-span-7 bg-luxury-card p-6 rounded-2xl border border-zinc-800 space-y-6">
            <h3 className="font-playfair text-xl text-white font-bold border-b border-zinc-800 pb-3">Active Deliveries</h3>

            {deliveryOrders.length === 0 ? (
              <p className="text-xs text-zinc-500 font-light py-10 text-center">No active delivery orders found. When customers place white-glove orders, they appear here.</p>
            ) : (
              <div className="space-y-4">
                {deliveryOrders.map((o) => {
                  const assignedRider = riders.find(r => r.id === o.rider);
                  return (
                    <div 
                      key={o.id}
                      className="p-5 bg-luxury-black border border-zinc-900 rounded-xl space-y-4 hover:border-gold-light/10 transition-all"
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-white font-bold text-sm font-mono">{o.id}</span>
                            <span className={`text-[9px] px-2 py-0.5 rounded font-mono uppercase ${
                              o.status === 'Delivered' ? 'bg-emerald-950/20 text-emerald-400' : 'bg-gold/10 text-gold'
                            }`}>
                              {o.status}
                            </span>
                          </div>
                          <p className="text-[10px] text-zinc-400 font-mono mt-1 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-gold" />
                            <span>Destination: {o.address}</span>
                          </p>
                        </div>

                        <div className="text-right">
                          <span className="font-mono text-gold font-bold text-xs">₦{o.total.toLocaleString()}</span>
                          <p className="text-[9px] text-zinc-500 font-mono mt-0.5">{new Date(o.createdAt).toLocaleTimeString()}</p>
                        </div>
                      </div>

                      {/* Items summaries */}
                      <div className="text-xs text-zinc-400 font-light border-y border-zinc-800/40 py-2">
                        {o.items.map((it, idx) => (
                          <span key={idx} className="inline-block mr-2 font-mono">
                            {it.quantity}x {it.menuItem.name}
                          </span>
                        ))}
                      </div>

                      {/* Dispatch controls */}
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-zinc-500 font-mono uppercase">Rider:</span>
                          <select
                            value={o.rider || ''}
                            onChange={(e) => assignRiderToOrder(o.id, e.target.value || null)}
                            className="bg-luxury-charcoal border border-zinc-800 text-[11px] px-2.5 py-1.5 rounded text-gold font-semibold focus:outline-none focus:border-gold appearance-none cursor-pointer"
                          >
                            <option value="" className="text-zinc-500">Unassigned</option>
                            {riders.map(r => (
                              <option key={r.id} value={r.id} className="text-white">
                                {r.name} ({r.status})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-zinc-500 font-mono uppercase">Update Status:</span>
                          <select
                            value={o.status}
                            onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                            className="bg-luxury-charcoal border border-zinc-800 text-[11px] px-2.5 py-1.5 rounded text-white font-semibold focus:outline-none focus:border-gold appearance-none cursor-pointer"
                          >
                            {['Preparing', 'Ready', 'Out for Delivery', 'Delivered'].map(st => (
                              <option key={st} value={st} className="text-white">{st}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
