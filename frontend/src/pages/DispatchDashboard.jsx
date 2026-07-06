import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Map, Compass, Bike, Plus, AlertCircle, Clock, CheckCircle } from 'lucide-react';

export default function DispatchDashboard() {
  const { orders, setOrders, addNotification } = useApp();
  const canvasRef = useRef(null);

  // List of active Abuja dispatch riders
  const [riders, setRiders] = useState([
    { id: 'rider_1', name: "Bashir Maitama", status: "Active", earnings: 45000, deliveries: 12 },
    { id: 'rider_2', name: "Emeka Wuse", status: "Active", earnings: 38000, deliveries: 10 },
    { id: 'rider_3', name: "Tunde Asokoro", status: "Idle", earnings: 51000, deliveries: 15 },
    { id: 'rider_4', name: "Gideon Gwarinpa", status: "Idle", earnings: 28000, deliveries: 8 }
  ]);

  // Abuja Coordinates for canvas map drawing
  const zones = {
    Kitchen: { x: 140, y: 140, name: "Gusto Kitchen" },
    "Wuse II": { x: 70, y: 80, name: "Wuse II Zone" },
    Maitama: { x: 220, y: 60, name: "Maitama Zone" },
    Asokoro: { x: 230, y: 220, name: "Asokoro Zone" },
    Gwarinpa: { x: 40, y: 200, name: "Gwarinpa Zone" },
    "Central Area": { x: 120, y: 240, name: "Central Area" }
  };

  // Draw Abuja simulated dispatch map on the canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Set map styles
    ctx.strokeStyle = 'rgba(197, 168, 128, 0.1)';
    ctx.lineWidth = 1;
    
    // Draw background grid lines
    const gridSize = 20;
    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Draw route vectors connecting zones to Kitchen
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(197, 168, 128, 0.25)';
    ctx.setLineDash([4, 4]);
    
    Object.keys(zones).forEach(key => {
      if (key !== 'Kitchen') {
        const dest = zones[key];
        ctx.beginPath();
        ctx.moveTo(zones.Kitchen.x, zones.Kitchen.y);
        ctx.lineTo(dest.x, dest.y);
        ctx.stroke();
      }
    });
    ctx.setLineDash([]); // Reset line dash

    // Draw zone pins
    Object.keys(zones).forEach(key => {
      const z = zones[key];
      const isKitchen = key === 'Kitchen';

      // Pin glow
      ctx.beginPath();
      ctx.arc(z.x, z.y, isKitchen ? 8 : 6, 0, Math.PI * 2);
      ctx.fillStyle = isKitchen ? 'rgba(197, 168, 128, 0.2)' : 'rgba(239, 68, 68, 0.2)';
      ctx.fill();

      // Pin core
      ctx.beginPath();
      ctx.arc(z.x, z.y, isKitchen ? 4 : 3, 0, Math.PI * 2);
      ctx.fillStyle = isKitchen ? '#C5A880' : '#ef4444';
      ctx.fill();

      // Zone label text
      ctx.fillStyle = '#a3a3a3';
      ctx.font = '8px monospace';
      ctx.fillText(z.name, z.x - 20, z.y - 10);
    });

    // Draw active moving riders
    orders.forEach(order => {
      if (order.status === 'Out for Delivery') {
        const destZoneName = order.deliveryZone;
        const dest = zones[destZoneName];
        if (dest) {
          const progress = (order.riderProgress || 0) / 100;
          
          // Calculate linear interpolation coordinates
          const rx = zones.Kitchen.x + (dest.x - zones.Kitchen.x) * progress;
          const ry = zones.Kitchen.y + (dest.y - zones.Kitchen.y) * progress;

          // Draw rider path glowing trace line
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#C5A880';
          ctx.beginPath();
          ctx.moveTo(zones.Kitchen.x, zones.Kitchen.y);
          ctx.lineTo(rx, ry);
          ctx.stroke();

          // Draw rider dot
          ctx.beginPath();
          ctx.arc(rx, ry, 6, 0, Math.PI * 2);
          ctx.fillStyle = '#C5A880';
          ctx.fill();
          ctx.strokeStyle = '#070708';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Label bike id
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 7px sans-serif';
          ctx.fillText(order.orderNumber, rx - 12, ry - 10);
        }
      }
    });

  }, [orders]);

  // Assign dispatcher rider
  const handleAssignRider = (orderId, rider) => {
    // 1. Local update
    setOrders(prev => prev.map(o => {
      if (o._id === orderId) {
        return {
          ...o,
          riderName: rider.name,
          riderPhone: "+234 812 345 6789",
          status: 'Out for Delivery',
          riderProgress: 15
        };
      }
      return o;
    }));

    // 2. Adjust rider status
    setRiders(prev => prev.map(r => r.id === rider.id ? { ...r, status: 'Active' } : r));
    
    addNotification("Rider Dispatched", `${rider.name} is on transit to Wuse/Maitama with order.`);

    // 3. API update
    try {
      fetch(`http://localhost:5000/api/orders/${orderId}/rider`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('gusto_token')}`
        },
        body: JSON.stringify({ riderName: rider.name })
      });
    } catch (e) {
      console.warn("Rider dispatch endpoint call deferred.");
    }
  };

  const incomingOrders = orders.filter(o => o.status === 'Preparing' || o.status === 'Ready');
  const activeDeliveries = orders.filter(o => o.status === 'Out for Delivery');

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-10 font-sans text-neutral-300">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-1 bg-gold/5 border border-gold/30 px-3 py-1 rounded text-[9px] text-gold font-bold tracking-widest uppercase shadow-gold-glow w-max">
          <Compass size={10} />
          LIVE DISPATCH HUB
        </div>
        <h2 className="font-serif text-3xl text-white font-bold tracking-wide mt-1.5">Delivery & Dispatch</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Column 1 & 2: Map & Queue controls */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Dispatch map visualizer */}
          <div className="glass-panel p-6 rounded-2xl border border-gold-muted/20 relative">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-serif text-lg text-white font-bold tracking-wide flex items-center gap-2">
                <Map size={18} className="text-gold" />
                Active Abuja Routing Map
              </h4>
              <span className="text-[9px] text-gold font-bold uppercase tracking-widest leading-none">Wuse / Maitama Tracker</span>
            </div>

            <div className="w-full flex justify-center bg-obsidian-light/50 border border-white/5 rounded-xl overflow-hidden p-2">
              <canvas 
                ref={canvasRef} 
                width={300} 
                height={260} 
                className="w-full max-w-[450px] aspect-[300/260]" 
              />
            </div>
          </div>

          {/* Incoming orders queue */}
          <div className="glass-panel p-6 rounded-2xl border border-gold-muted/20 space-y-4">
            <h4 className="font-serif text-lg text-white font-bold tracking-wide">Pending Dispatch Assignment</h4>
            
            {incomingOrders.length === 0 ? (
              <div className="text-center py-10 text-neutral-500 text-xs">No pending orders waiting for rider dispatch.</div>
            ) : (
              <div className="space-y-4">
                {incomingOrders.map((o) => (
                  <div key={o._id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gold tracking-wide">{o.orderNumber}</span>
                        <span className="text-[9px] bg-white/5 px-2 py-0.5 rounded text-neutral-400 font-semibold">{o.deliveryZone}</span>
                      </div>
                      <p className="text-[10px] text-neutral-400 font-light truncate max-w-[260px]">{o.deliveryAddress}</p>
                    </div>

                    {/* Rider Assign Trigger dropdown */}
                    <div className="flex gap-2 w-full sm:w-auto">
                      <select 
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val) {
                            const riderObj = riders.find(r => r.id === val);
                            if (riderObj) handleAssignRider(o._id, riderObj);
                          }
                        }}
                        defaultValue=""
                        className="bg-obsidian border border-gold-muted/40 text-neutral-300 p-2 text-[10px] uppercase font-bold tracking-wider rounded focus:outline-none focus:border-gold w-full sm:w-auto"
                      >
                        <option value="" disabled>Assign Rider</option>
                        {riders.filter(r => r.status === 'Idle').map(r => (
                          <option key={r.id} value={r.id}>{r.name} (Idle)</option>
                        ))}
                        {riders.filter(r => r.status === 'Active').map(r => (
                          <option key={r.id} value={r.id}>{r.name} (Active)</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Column 3: Active deliveries and Riders lists */}
        <div className="space-y-8">
          
          {/* Active transit deliveries */}
          <div className="glass-panel p-6 rounded-2xl border border-gold-muted/20 space-y-4 max-h-[300px] overflow-y-auto">
            <h4 className="font-serif text-base text-white font-bold tracking-wide flex items-center gap-2">
              <Bike size={16} className="text-gold" />
              Active Transits
            </h4>

            {activeDeliveries.length === 0 ? (
              <div className="text-center py-10 text-neutral-500 text-xs">No riders currently on Abuja streets.</div>
            ) : (
              <div className="space-y-3">
                {activeDeliveries.map((ad) => (
                  <div key={ad._id} className="p-3 bg-white/5 rounded-lg border border-white/5 text-xs leading-relaxed space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-gold">{ad.orderNumber}</span>
                      <span className="text-[8px] bg-gold/15 text-gold px-2 py-0.5 rounded font-bold uppercase tracking-wider">{ad.status}</span>
                    </div>
                    <div className="space-y-1">
                      <p className="flex justify-between text-[10px] text-neutral-400"><span>Rider:</span> <span className="text-white font-semibold">{ad.riderName}</span></p>
                      <p className="flex justify-between text-[10px] text-neutral-400"><span>Zone:</span> <span className="text-white font-semibold">{ad.deliveryZone}</span></p>
                    </div>

                    {/* Progress slider bar */}
                    <div className="w-full bg-obsidian rounded-full h-1.5 overflow-hidden">
                      <div className="bg-gold h-full rounded-full" style={{ width: `${ad.riderProgress}%`, transition: 'width 0.5s ease' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Riders catalog dashboard */}
          <div className="glass-panel p-6 rounded-2xl border border-gold-muted/20 space-y-4">
            <h4 className="font-serif text-base text-white font-bold tracking-wide">Rider Queue Status</h4>
            <div className="space-y-3">
              {riders.map((r) => (
                <div key={r.id} className="flex justify-between items-center p-2.5 rounded-lg bg-white/5 border border-white/5 text-xs">
                  <div className="leading-tight">
                    <p className="font-bold text-white tracking-wide">{r.name}</p>
                    <span className="text-[9px] text-neutral-500 block mt-1">Deliveries: {r.deliveries} | Earnings: ₦{r.earnings.toLocaleString()}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                    r.status === 'Idle' 
                      ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' 
                      : 'bg-gold/15 text-gold border border-gold/40'
                  }`}>
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
