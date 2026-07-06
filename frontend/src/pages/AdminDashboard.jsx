import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Shield, Plus, Trash2, Edit2, CheckCircle2, XCircle, DollarSign, Calendar, Compass, ShoppingBag, QrCode, Download, Copy, Check, Wrench, Users } from 'lucide-react';
import QRCode from 'qrcode';

export default function AdminDashboard() {
  const {
    orders,
    reservations,
    eventBookings,
    meals,
    setOrders,
    setReservations,
    setEventBookings,
    token
  } = useApp();

  const [activeTab, setActiveTab] = useState('analytics'); // 'analytics' | 'meals' | 'orders' | 'reservations' | 'events' | 'qr'

  // QR Manager State
  const [tables, setTables] = useState(
    Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      seats: [2, 4, 4, 6, 6, 8, 2, 4, 4, 6, 8, 2][i],
      status: 'available', // 'available' | 'occupied' | 'maintenance'
      qrDataUrl: null
    }))
  );
  const [qrGenerated, setQrGenerated] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  // CRUD Meal Form States
  const [mealForm, setMealForm] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Intercontinental Dishes',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=60',
    rating: 4.8,
    prepTime: '20-30 mins',
    isChefSpecial: false,
    isTodaySpecial: false
  });
  const [isEditingMeal, setIsEditingMeal] = useState(false);
  const [editingMealId, setEditingMealId] = useState(null);

  // Mock Sales Analytics Chart Data
  const salesData = [
    { month: 'Jan', revenue: 4200000 },
    { month: 'Feb', revenue: 5800000 },
    { month: 'Mar', revenue: 7200000 },
    { month: 'Apr', revenue: 6900000 },
    { month: 'May', revenue: 8900000 }
  ];

  // Pie Chart Category Distributions
  const categoryData = [
    { name: 'Nigerian Specials', value: 34 },
    { name: 'Intercontinental', value: 28 },
    { name: 'Wines & Drinks', value: 23 },
    { name: 'Seafood & Grills', value: 15 }
  ];
  const COLORS = ['#C5A880', '#E8C89C', '#A68A5E', '#D4AF37'];

  // Total Metrics Calculations
  const totalRevenue = orders.reduce((acc, o) => acc + (o.status === 'Delivered' ? o.total : 0), 2450000); // Seeding baseline
  const activeOrdersCount = orders.filter(o => o.status !== 'Delivered').length;
  const confirmedReservations = reservations.filter(r => r.status === 'Confirmed').length;
  const activeInquiries = eventBookings.filter(eb => eb.status === 'Pending').length;

  // Toggle order status
  const handleOrderStatusToggle = async (orderId, currentStatus) => {
    let nextStatus = 'Preparing';
    if (currentStatus === 'Preparing') nextStatus = 'Ready';
    else if (currentStatus === 'Ready') nextStatus = 'Out for Delivery';
    else if (currentStatus === 'Out for Delivery') nextStatus = 'Delivered';
    else nextStatus = 'Delivered';

    setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status: nextStatus } : o));

    try {
      await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: nextStatus })
      });
    } catch (e) {
      console.warn("Server order status sync deferred.");
    }
  };

  // Approve Reservation
  const handleReservationStatus = async (resId, newStatus) => {
    setReservations(prev => prev.map(r => r._id === resId ? { ...r, status: newStatus } : r));
    try {
      await fetch(`http://localhost:5000/api/reservations/${resId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (e) {
      console.warn("Reservation approval sync deferred.");
    }
  };

  // Approve Event Inquiry
  const handleEventStatus = async (ebId, newStatus) => {
    setEventBookings(prev => prev.map(eb => eb._id === ebId ? { ...eb, status: newStatus } : eb));
    try {
      await fetch(`http://localhost:5000/api/events/${ebId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (e) {
      console.warn("Event status sync deferred.");
    }
  };

  // CRUD Meals operations helper
  const handleMealSubmit = (e) => {
    e.preventDefault();
    if (isEditingMeal) {
      // Local sync
      const idx = meals.findIndex(m => m._id === editingMealId);
      if (idx !== -1) {
        meals[idx] = { ...meals[idx], ...mealForm };
      }
      setIsEditingMeal(false);
      setEditingMealId(null);
      alert("Meal updated successfully! (Local)");
    } else {
      const newMeal = {
        _id: 'meal_' + Math.random().toString(36).substr(2, 9),
        ...mealForm,
        price: Number(mealForm.price)
      };
      meals.push(newMeal);
      alert("New Premium Meal added reactive to menu list!");
    }

    setMealForm({
      name: '',
      description: '',
      price: '',
      category: 'Intercontinental Dishes',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=60',
      rating: 4.8,
      prepTime: '20-30 mins',
      isChefSpecial: false,
      isTodaySpecial: false
    });
  };

  const startEditMeal = (meal) => {
    setIsEditingMeal(true);
    setEditingMealId(meal._id);
    setMealForm({
      name: meal.name,
      description: meal.description,
      price: meal.price,
      category: meal.category,
      image: meal.image,
      rating: meal.rating,
      prepTime: meal.prepTime,
      isChefSpecial: meal.isChefSpecial,
      isTodaySpecial: item => item.isTodaySpecial
    });
    setActiveTab('meals');
  };

  const deleteMeal = (mealId) => {
    const idx = meals.findIndex(m => m._id === mealId);
    if (idx !== -1) {
      meals.splice(idx, 1);
      alert("Meal removed from menu!");
    }
  };

  const formattedNaira = (num) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0 }).format(num);
  };

  // ── QR Code Generation ──────────────────────────────────────────────────────
  const getTableUrl = (tableId) => {
    const base = window.location.origin + window.location.pathname;
    return `${base}?table=${tableId}`;
  };

  const generateAllQRCodes = async () => {
    const updated = await Promise.all(
      tables.map(async (t) => {
        try {
          const dataUrl = await QRCode.toDataURL(getTableUrl(t.id), {
            width: 300,
            margin: 2,
            color: { dark: '#1a1814', light: '#f9f3e8' },
            errorCorrectionLevel: 'H'
          });
          return { ...t, qrDataUrl: dataUrl };
        } catch (e) {
          return t;
        }
      })
    );
    setTables(updated);
    setQrGenerated(true);
  };

  const downloadQR = (table) => {
    if (!table.qrDataUrl) return;
    const a = document.createElement('a');
    a.href = table.qrDataUrl;
    a.download = `gusto-table-${table.id}-qr.png`;
    a.click();
  };

  const copyLink = (tableId) => {
    navigator.clipboard.writeText(getTableUrl(tableId));
    setCopiedId(tableId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const cycleTableStatus = (tableId) => {
    setTables(prev => prev.map(t => {
      if (t.id !== tableId) return t;
      const next = t.status === 'available' ? 'occupied' : t.status === 'occupied' ? 'maintenance' : 'available';
      return { ...t, status: next };
    }));
  };
  // ── End QR Code Generation ──────────────────────────────────────────────────

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-10 font-sans text-neutral-300">

      {/* Executive Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gold/15 pb-6 gap-4">
        <div>
          <div className="flex items-center gap-1 bg-gold/5 border border-gold/30 px-3 py-1 rounded text-[9px] text-gold font-bold tracking-widest uppercase shadow-gold-glow w-max">
            <Shield size={10} />
            EXECUTIVE SAAS CONSOLE
          </div>
          <h2 className="font-serif text-3xl text-white font-bold tracking-wide mt-1.5">Gusto Admin Hub</h2>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex gap-2 text-xs font-bold uppercase tracking-widest overflow-x-auto w-full sm:w-auto">
          {['analytics', 'meals', 'orders', 'reservations', 'events', 'qr'].map(tab => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                if (tab === 'qr' && !qrGenerated) generateAllQRCodes();
              }}
              className={`px-4 py-2 rounded-lg cursor-pointer flex items-center gap-1.5 ${activeTab === tab
                  ? 'bg-gold-gradient text-obsidian shadow-gold-glow font-bold'
                  : 'bg-white/5 border border-white/5 text-neutral-400 hover:bg-white/10 hover:text-white'
                }`}
            >
              {tab === 'qr' && <QrCode size={11} />}
              {tab === 'qr' ? 'QR Codes' : tab}
            </button>
          ))}
        </div>
      </div>

      {/* METRICS HEADER CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Metric 1 */}
        <div className="glass-panel p-5 rounded-xl border border-gold/10 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[9px] text-neutral-500 uppercase font-bold tracking-wider">Obsidian Revenue</span>
            <p className="text-xl font-bold text-white tracking-wide">{formattedNaira(totalRevenue)}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold shadow-gold-glow">
            <DollarSign size={18} />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-panel p-5 rounded-xl border border-gold/10 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[9px] text-neutral-500 uppercase font-bold tracking-wider">Active Culinary Orders</span>
            <p className="text-xl font-bold text-white tracking-wide">{activeOrdersCount} Active</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold shadow-gold-glow">
            <ShoppingBag size={18} />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-panel p-5 rounded-xl border border-gold/10 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[9px] text-neutral-500 uppercase font-bold tracking-wider">Table Reservations</span>
            <p className="text-xl font-bold text-white tracking-wide">{confirmedReservations} Confirmed</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold shadow-gold-glow">
            <Calendar size={18} />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass-panel p-5 rounded-xl border border-gold/10 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[9px] text-neutral-500 uppercase font-bold tracking-wider">Active Banquet Queries</span>
            <p className="text-xl font-bold text-white tracking-wide">{activeInquiries} Pending</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold shadow-gold-glow">
            <Compass size={18} />
          </div>
        </div>

      </div>

      {/* ACTIVE VIEW GRID */}

      {/* TAB 1: ANALYTICS VISUALS */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-gold-muted/20 min-h-[320px]">
            <h4 className="font-serif text-lg text-white font-bold tracking-wide mb-4">Monthly Revenue curve (₦)</h4>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C5A880" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#C5A880" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#737373" fontSize={10} tickLine={false} />
                  <YAxis stroke="#737373" fontSize={10} tickLine={false} tickFormatter={(v) => `₦${v / 1000000}M`} />
                  <Tooltip contentStyle={{ backgroundColor: '#0D0D0F', border: '1px solid rgba(197, 168, 128, 0.25)', color: '#f3f4f6' }} />
                  <Area type="monotone" dataKey="revenue" stroke="#C5A880" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Categories distribution */}
          <div className="glass-panel p-6 rounded-2xl border border-gold-muted/20 flex flex-col justify-between">
            <h4 className="font-serif text-lg text-white font-bold tracking-wide mb-2">Category Distributions</h4>
            <div className="w-full h-44 flex justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={4} dataKey="value">
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] uppercase font-bold text-neutral-400 mt-2">
              {categoryData.map((cat, idx) => (
                <div key={cat.name} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx] }}></span>
                  <span>{cat.name} ({cat.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MENU CRUD EDITOR */}
      {activeTab === 'meals' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* CRUD Form */}
          <form onSubmit={handleMealSubmit} className="glass-panel p-6 rounded-2xl border border-gold-muted/30 space-y-4">
            <h4 className="font-serif text-lg text-white font-bold tracking-wide border-b border-white/10 pb-2">
              {isEditingMeal ? 'Edit Culinary Meal' : 'Add Premium Dish'}
            </h4>

            {/* Name */}
            <div className="flex flex-col gap-1.5 text-xs">
              <label className="text-neutral-500 font-bold uppercase tracking-wider text-[9px]">Meal Title</label>
              <input
                type="text"
                required
                value={mealForm.name}
                onChange={(e) => setMealForm({ ...mealForm, name: e.target.value })}
                placeholder="Dishes title"
                className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5 text-xs">
              <label className="text-neutral-500 font-bold uppercase tracking-wider text-[9px]">Description</label>
              <textarea
                required
                value={mealForm.description}
                onChange={(e) => setMealForm({ ...mealForm, description: e.target.value })}
                placeholder="Gold-plated ribeye with organic microgreens..."
                className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold h-20 resize-none"
              />
            </div>

            {/* Price & Category */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5 text-xs">
                <label className="text-neutral-500 font-bold uppercase tracking-wider text-[9px]">Price (₦)</label>
                <input
                  type="number"
                  required
                  value={mealForm.price}
                  onChange={(e) => setMealForm({ ...mealForm, price: e.target.value })}
                  placeholder="35000"
                  className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
                />
              </div>

              <div className="flex flex-col gap-1.5 text-xs">
                <label className="text-neutral-500 font-bold uppercase tracking-wider text-[9px]">Category</label>
                <select
                  value={mealForm.category}
                  onChange={(e) => setMealForm({ ...mealForm, category: e.target.value })}
                  className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
                >
                  <option>Intercontinental Dishes</option>
                  <option>Nigerian Specials</option>
                  <option>Seafood</option>
                  <option>Pasta</option>
                  <option>Grills</option>
                  <option>Cocktails</option>
                  <option>Desserts</option>
                  <option>Wines</option>
                  <option>Beverages</option>
                </select>
              </div>
            </div>

            {/* Image link */}
            <div className="flex flex-col gap-1.5 text-xs">
              <label className="text-neutral-500 font-bold uppercase tracking-wider text-[9px]">Image URL Link</label>
              <input
                type="text"
                required
                value={mealForm.image}
                onChange={(e) => setMealForm({ ...mealForm, image: e.target.value })}
                className="w-full bg-obsidian-light border border-gold-muted/40 rounded p-2.5 text-xs text-white focus:outline-none focus:border-gold"
              />
            </div>

            {/* Switches */}
            <div className="flex gap-4 pt-1">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-neutral-300">
                <input
                  type="checkbox"
                  checked={mealForm.isChefSpecial}
                  onChange={(e) => setMealForm({ ...mealForm, isChefSpecial: e.target.checked })}
                  className="accent-gold"
                />
                Chef Special
              </label>

              <label className="flex items-center gap-1.5 text-xs font-semibold text-neutral-300">
                <input
                  type="checkbox"
                  checked={mealForm.isTodaySpecial}
                  onChange={(e) => setMealForm({ ...mealForm, isTodaySpecial: e.target.checked })}
                  className="accent-gold"
                />
                Today's Special
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-gold-gradient text-obsidian py-3 rounded font-bold uppercase tracking-widest text-xs shadow-gold-glow cursor-pointer mt-4"
            >
              {isEditingMeal ? 'Update Menu Item' : 'Publish Menu Item'}
            </button>

            {isEditingMeal && (
              <button
                type="button"
                onClick={() => {
                  setIsEditingMeal(false);
                  setEditingMealId(null);
                  setMealForm({
                    name: '',
                    description: '',
                    price: '',
                    category: 'Intercontinental Dishes',
                    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=60',
                    rating: 4.8,
                    prepTime: '20-30 mins',
                    isChefSpecial: false,
                    isTodaySpecial: false
                  });
                }}
                className="w-full border border-white/10 hover:bg-white/5 py-2.5 rounded text-[10px] font-bold uppercase tracking-widest text-neutral-400 mt-1 cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </form>

          {/* Meals list manager */}
          <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-gold-muted/20 max-h-[500px] overflow-y-auto pr-1">
            <h4 className="font-serif text-lg text-white font-bold tracking-wide mb-4">Current Menu Catalog ({meals.length} items)</h4>
            <div className="space-y-3.5">
              {meals.map((meal) => (
                <div key={meal._id} className="flex gap-4 p-3 rounded-lg bg-white/5 border border-white/5 justify-between items-center">
                  <img src={meal.image} alt={meal.name} className="w-12 h-12 object-cover rounded border border-gold/10 shrink-0" />
                  <div className="flex-1 min-w-0 leading-tight">
                    <span className="text-[8px] bg-gold/15 text-gold px-2 py-0.5 rounded font-bold uppercase tracking-wider">{meal.category}</span>
                    <h5 className="text-xs text-white font-bold tracking-wide truncate mt-1.5">{meal.name}</h5>
                    <p className="text-[10px] text-neutral-500 mt-0.5 truncate">{meal.description}</p>
                  </div>
                  <span className="text-xs font-bold text-gold shrink-0 pl-2">{formattedNaira(meal.price)}</span>

                  <div className="flex gap-2 pl-2">
                    <button
                      onClick={() => startEditMeal(meal)}
                      className="p-1 text-neutral-400 hover:text-gold transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      onClick={() => deleteMeal(meal._id)}
                      className="p-1 text-neutral-400 hover:text-red-400 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ORDER MANAGER */}
      {activeTab === 'orders' && (
        <div className="glass-panel p-6 rounded-2xl border border-gold-muted/20 max-h-[550px] overflow-y-auto pr-1">
          <h4 className="font-serif text-lg text-white font-bold tracking-wide mb-4">Live Delivery Queue</h4>
          {orders.length === 0 ? (
            <div className="text-center py-20 text-neutral-500">No active dining orders logged yet.</div>
          ) : (
            <div className="space-y-4">
              {orders.map((o) => (
                <div key={o._id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gold tracking-wide">{o.orderNumber}</span>
                      <span className="text-[9px] text-neutral-500 uppercase font-semibold">— {o.userName}</span>
                    </div>
                    <p className="text-[10px] text-neutral-400">
                      Items: {o.items.map(i => `${i.name} (${i.quantity}x)`).join(', ')}
                    </p>
                    <p className="text-[10px] text-neutral-500">Address: {o.deliveryAddress} ({o.deliveryZone})</p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 justify-between md:justify-end">
                    <div className="text-right">
                      <span className="text-[8px] uppercase font-bold text-neutral-500 block">Total Total</span>
                      <span className="text-xs font-bold text-gold">{formattedNaira(o.total)}</span>
                    </div>

                    <button
                      onClick={() => handleOrderStatusToggle(o._id, o.status)}
                      className={`px-4 py-2 rounded text-[10px] uppercase font-bold tracking-wider cursor-pointer transition-colors ${o.status === 'Preparing' ? 'bg-amber-600/20 text-amber-400 border border-amber-500/40 hover:bg-amber-600/30' :
                          o.status === 'Ready' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40 hover:bg-blue-600/30' :
                            o.status === 'Out for Delivery' ? 'bg-purple-600/20 text-purple-400 border border-purple-500/40 hover:bg-purple-600/30' :
                              'bg-emerald-600/20 text-emerald-400 border border-emerald-500/40 cursor-default'
                        }`}
                    >
                      Status: {o.status} {o.status !== 'Delivered' && '➔'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: DINING RESERVATION LOGS */}
      {activeTab === 'reservations' && (
        <div className="glass-panel p-6 rounded-2xl border border-gold-muted/20 max-h-[550px] overflow-y-auto pr-1">
          <h4 className="font-serif text-lg text-white font-bold tracking-wide mb-4">Table Reservations Log</h4>
          {reservations.length === 0 ? (
            <div className="text-center py-20 text-neutral-500">No table bookings filed yet.</div>
          ) : (
            <div className="space-y-4">
              {reservations.map((r) => (
                <div key={r._id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1 leading-normal">
                    <div className="flex items-center gap-2">
                      <h5 className="text-xs text-white font-bold tracking-wide">{r.userName}</h5>
                      <span className="text-[9px] bg-gold/10 text-gold px-2 py-0.5 rounded font-bold uppercase tracking-wider">{r.seatingArea}</span>
                    </div>
                    <p className="text-[10px] text-neutral-400">Date: {r.date} | Time Slot: {r.time} | Guests: {r.guestCount}</p>
                    <p className="text-[10px] text-neutral-500">Phone: {r.userPhone} | Request: {r.specialRequests || 'None'}</p>
                  </div>

                  <div className="flex gap-2">
                    {r.status === 'Confirmed' ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 uppercase bg-emerald-500/5 border border-emerald-500/20 px-3 py-1.5 rounded-full">
                        <CheckCircle2 size={12} /> Approved
                      </span>
                    ) : r.status === 'Cancelled' ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-red-400 uppercase bg-red-500/5 border border-red-500/20 px-3 py-1.5 rounded-full">
                        <XCircle size={12} /> Cancelled
                      </span>
                    ) : (
                      <>
                        <button
                          onClick={() => handleReservationStatus(r._id, 'Confirmed')}
                          className="flex items-center gap-1 bg-emerald-600/10 text-emerald-400 border border-emerald-500/40 px-3.5 py-1.5 rounded text-[9px] uppercase font-bold tracking-wider hover:bg-emerald-600/20 cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReservationStatus(r._id, 'Cancelled')}
                          className="flex items-center gap-1 bg-red-600/10 text-red-400 border border-red-500/40 px-3.5 py-1.5 rounded text-[9px] uppercase font-bold tracking-wider hover:bg-red-600/20 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: EVENT INQUIRY APPROVALS */}
      {activeTab === 'events' && (
        <div className="glass-panel p-6 rounded-2xl border border-gold-muted/20 max-h-[550px] overflow-y-auto pr-1">
          <h4 className="font-serif text-lg text-white font-bold tracking-wide mb-4">Celebrate Banquets coordinator</h4>
          {eventBookings.length === 0 ? (
            <div className="text-center py-20 text-neutral-500">No banquet inquiries reported yet.</div>
          ) : (
            <div className="space-y-4">
              {eventBookings.map((eb) => (
                <div key={eb._id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5 leading-normal">
                    <div className="flex items-center gap-2">
                      <h5 className="text-xs text-white font-bold tracking-wide">{eb.userName}</h5>
                      <span className="text-[9px] bg-gold/15 text-gold px-2 py-0.5 rounded font-bold uppercase tracking-wider">{eb.packageSelected}</span>
                    </div>
                    <p className="text-[10px] text-neutral-400">Event: {eb.eventType} | Date: {eb.date} | Guests: {eb.guestCount}</p>
                    <p className="text-[10px] text-neutral-500">Phone: {eb.userPhone} | Requests: {eb.specialRequests || 'None'}</p>
                  </div>

                  <div className="flex gap-2">
                    {eb.status === 'Approved' ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 uppercase bg-emerald-500/5 border border-emerald-500/20 px-3 py-1.5 rounded-full">
                        <CheckCircle2 size={12} /> Coordinated
                      </span>
                    ) : eb.status === 'Cancelled' ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-red-400 uppercase bg-red-500/5 border border-red-500/20 px-3 py-1.5 rounded-full">
                        <XCircle size={12} /> Refused
                      </span>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEventStatus(eb._id, 'Approved')}
                          className="flex items-center gap-1 bg-emerald-600/10 text-emerald-400 border border-emerald-500/40 px-3.5 py-1.5 rounded text-[9px] uppercase font-bold tracking-wider hover:bg-emerald-600/20 cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleEventStatus(eb._id, 'Cancelled')}
                          className="flex items-center gap-1 bg-red-600/10 text-red-400 border border-red-500/40 px-3.5 py-1.5 rounded text-[9px] uppercase font-bold tracking-wider hover:bg-red-600/20 cursor-pointer"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 6: QR TABLE MANAGER */}
      {activeTab === 'qr' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-serif text-lg text-white font-bold tracking-wide">QR Table Manager</h4>
              <p className="text-[11px] text-neutral-500 mt-0.5">Generate, print and manage QR codes for each table. Guests scan to order directly from their seat.</p>
            </div>
            <button
              onClick={generateAllQRCodes}
              className="flex items-center gap-1.5 bg-gold-gradient text-obsidian px-4 py-2.5 rounded font-bold text-xs uppercase tracking-widest shadow-gold-glow cursor-pointer hover:opacity-90"
            >
              <QrCode size={13} />
              Regenerate All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {tables.map(table => (
              <div key={table.id} className={`glass-panel p-5 rounded-2xl border flex flex-col gap-4 ${table.status === 'occupied' ? 'border-amber-500/30' :
                  table.status === 'maintenance' ? 'border-red-500/20' :
                    'border-gold/15'
                }`}>

                {/* Table header */}
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[9px] text-neutral-500 uppercase font-bold tracking-widest">Gusto Table</span>
                    <h5 className="font-serif text-xl text-white font-bold tracking-wide mt-0.5">#{table.id}</h5>
                    <div className="flex items-center gap-1 text-[10px] text-neutral-400 mt-1">
                      <Users size={10} />
                      <span>{table.seats} seats</span>
                    </div>
                  </div>
                  <button
                    onClick={() => cycleTableStatus(table.id)}
                    className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border cursor-pointer transition-colors ${table.status === 'available' ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400' :
                        table.status === 'occupied' ? 'border-amber-500/40 bg-amber-500/10 text-amber-400' :
                          'border-red-500/40 bg-red-500/10 text-red-400'
                      }`}
                  >
                    {table.status}
                  </button>
                </div>

                {/* QR Code display */}
                <div className="flex justify-center">
                  {table.qrDataUrl ? (
                    <div className="relative group">
                      <img
                        src={table.qrDataUrl}
                        alt={`QR Table ${table.id}`}
                        className="w-36 h-36 rounded-xl border border-gold/20 shadow-lg"
                      />
                      <div className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-[9px] text-gold font-bold uppercase tracking-widest text-center leading-relaxed px-2">
                          Table #{table.id}<br />Scan to Order
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="w-36 h-36 rounded-xl border border-gold/10 bg-white/5 flex flex-col items-center justify-center gap-2">
                      <div className="w-6 h-6 rounded-full border-2 border-gold/30 border-t-gold animate-spin" />
                      <span className="text-[9px] text-neutral-500 uppercase font-bold">Generating...</span>
                    </div>
                  )}
                </div>

                {/* Table URL */}
                <div className="text-[9px] text-neutral-600 text-center truncate px-1 font-mono">
                  {getTableUrl(table.id).replace('http://', '').replace('https://', '')}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => downloadQR(table)}
                    disabled={!table.qrDataUrl}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 hover:bg-gold/10 hover:border-gold/40 hover:text-gold text-neutral-400 py-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <Download size={11} />
                    Download
                  </button>
                  <button
                    onClick={() => copyLink(table.id)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${copiedId === table.id
                        ? 'bg-emerald-600/20 border-emerald-500/40 text-emerald-400'
                        : 'bg-white/5 border-white/10 text-neutral-400 hover:bg-gold/10 hover:border-gold/40 hover:text-gold'
                      }`}
                  >
                    {copiedId === table.id ? <Check size={11} /> : <Copy size={11} />}
                    {copiedId === table.id ? 'Copied!' : 'Copy Link'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-neutral-500 pt-2">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400"></span>Available</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-400"></span>Occupied</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-400"></span>Maintenance</span>
            <span className="ml-auto text-neutral-600">Click status badge to cycle</span>
          </div>
        </div>
      )}

    </div>
  );
}
