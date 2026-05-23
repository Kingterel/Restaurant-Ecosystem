import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell 
} from 'recharts';
import { 
  TrendingUp, Calendar, Inbox, Users, ShieldAlert, Plus, 
  Trash2, Edit, Check, X as CloseIcon, UserCheck, Settings, Sparkles 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminDashboard() {
  const { 
    menuItems, orders, reservations, events, riders, 
    addMenuItem, updateMenuItem, deleteMenuItem, 
    updateOrderStatus, assignRiderToOrder, triggerNotification 
  } = useApp();

  const [activeTab, setActiveTab] = useState('Overview'); // Overview, Menu, Orders, Reservations, Events
  
  // Menu Editor state
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  
  // Form State for Adding/Editing Menu Items
  const [itemName, setItemName] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [itemCategory, setItemCategory] = useState('Intercontinental Dishes');
  const [itemDesc, setItemDesc] = useState('');
  const [itemImage, setItemImage] = useState('');
  const [itemPrep, setItemPrep] = useState('20');
  const [itemChefRecommended, setItemChefRecommended] = useState(false);

  // Stats Calculations
  const totalSales = orders.reduce((acc, o) => o.paymentStatus === 'Paid' ? acc + o.total : acc, 0);
  const totalPendingOrders = orders.filter(o => o.status !== 'Delivered').length;
  const activeReservationsCount = reservations.filter(r => r.status === 'Confirmed').length;
  const pendingEventsCount = events.filter(e => e.status === 'Pending').length;

  // Chart Data
  const salesChartData = [
    { name: 'Mon', sales: 120000 },
    { name: 'Tue', sales: 240000 },
    { name: 'Wed', sales: 180000 },
    { name: 'Thu', sales: 320000 },
    { name: 'Fri', sales: 550000 },
    { name: 'Sat', sales: 880000 },
    { name: 'Sun', sales: 1160000 }
  ];

  const categoryChartData = [
    { name: 'Nigerian', orders: 48 },
    { name: 'Grills', orders: 36 },
    { name: 'Seafood', orders: 28 },
    { name: 'Pasta', orders: 20 },
    { name: 'Wines', orders: 15 },
    { name: 'Cocktails', orders: 40 }
  ];

  const COLORS = ['#D4AF37', '#E5C483', '#C5A880', '#996515', '#B8962E', '#F3E5AB'];

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setItemName('');
    setItemPrice('');
    setItemCategory('Intercontinental Dishes');
    setItemDesc('');
    setItemImage('https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=60');
    setItemPrep('20');
    setItemChefRecommended(false);
    setShowAddModal(true);
  };

  const handleOpenEditModal = (item) => {
    setEditingItem(item);
    setItemName(item.name);
    setItemPrice(item.price);
    setItemCategory(item.category);
    setItemDesc(item.description);
    setItemImage(item.image);
    setItemPrep(item.prepTime.toString());
    setItemChefRecommended(item.isChefRecommended);
    setShowAddModal(true);
  };

  const handleSaveItem = (e) => {
    e.preventDefault();
    if (!itemName || !itemPrice) return;

    const payload = {
      name: itemName,
      price: parseFloat(itemPrice),
      category: itemCategory,
      description: itemDesc,
      image: itemImage,
      prepTime: parseInt(itemPrep),
      isChefRecommended: itemChefRecommended
    };

    if (editingItem) {
      updateMenuItem({ ...editingItem, ...payload });
    } else {
      addMenuItem(payload);
    }
    
    setShowAddModal(false);
  };

  return (
    <div className="min-h-screen bg-luxury-black pt-28 pb-20 relative">
      <div className="max-w-[94%] mx-auto relative z-10">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-zinc-800 pb-6 mb-8 gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-gold text-xs font-mono font-semibold uppercase tracking-widest">
              <Settings className="w-3.5 h-3.5" />
              <span>Gusto Enterprise Core</span>
            </div>
            <h1 className="font-playfair text-3xl md:text-5xl text-white font-bold">Admin Headquarters</h1>
          </div>

          {/* Quick tab switchers */}
          <div className="flex flex-wrap gap-2 bg-luxury-charcoal p-1 rounded-xl border border-zinc-800">
            {['Overview', 'Menu', 'Orders', 'Reservations', 'Events'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-xs px-4 py-2 rounded-lg font-semibold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === tab 
                    ? 'bg-gold text-luxury-black font-bold' 
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* ================================================== */}
        {/* OVERVIEW PANEL */}
        {/* ================================================== */}
        {activeTab === 'Overview' && (
          <div className="space-y-8">
            {/* Stat Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 flex justify-between items-center">
                <div className="space-y-1">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Gross Revenues</span>
                  <p className="font-playfair text-2xl font-bold text-white">₦{totalSales.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 rounded-xl">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>

              <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 flex justify-between items-center">
                <div className="space-y-1">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Kitchen Orders</span>
                  <p className="font-playfair text-2xl font-bold text-white">{totalPendingOrders} Active</p>
                </div>
                <div className="p-3 bg-amber-950/20 border border-amber-500/20 text-gold rounded-xl">
                  <Inbox className="w-5 h-5" />
                </div>
              </div>

              <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 flex justify-between items-center">
                <div className="space-y-1">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Dining Bookings</span>
                  <p className="font-playfair text-2xl font-bold text-white">{activeReservationsCount} VIP</p>
                </div>
                <div className="p-3 bg-blue-950/20 border border-blue-500/20 text-blue-400 rounded-xl">
                  <Calendar className="w-5 h-5" />
                </div>
              </div>

              <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 flex justify-between items-center">
                <div className="space-y-1">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Private Banquets</span>
                  <p className="font-playfair text-2xl font-bold text-white">{pendingEventsCount} Requests</p>
                </div>
                <div className="p-3 bg-purple-950/20 border border-purple-500/20 text-purple-400 rounded-xl">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>

            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Sales progression */}
              <div className="lg:col-span-2 p-6 bg-luxury-card rounded-3xl border border-zinc-800 space-y-4">
                <h3 className="font-playfair text-lg text-white font-bold">Weekly Sales Progression (₦)</h3>
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={salesChartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                      <XAxis dataKey="name" stroke="#666" fontSize={11} />
                      <YAxis stroke="#666" fontSize={11} />
                      <Tooltip contentStyle={{ backgroundColor: '#121212', border: '1px solid #D4AF37', borderRadius: '8px' }} />
                      <Area type="monotone" dataKey="sales" stroke="#D4AF37" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Category split */}
              <div className="p-6 bg-luxury-card rounded-3xl border border-zinc-800 space-y-4">
                <h3 className="font-playfair text-lg text-white font-bold">Popular Categories</h3>
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                      <XAxis dataKey="name" stroke="#666" fontSize={10} />
                      <YAxis stroke="#666" fontSize={10} />
                      <Tooltip contentStyle={{ backgroundColor: '#121212', border: '1px solid #333' }} />
                      <Bar dataKey="orders" fill="#D4AF37" radius={[4, 4, 0, 0]}>
                        {categoryChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* MENU MANAGEMENT TAB */}
        {/* ================================================== */}
        {activeTab === 'Menu' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-playfair text-xl text-white font-bold">Menu Vault ({menuItems.length} items)</h3>
              
              <button
                onClick={handleOpenAddModal}
                className="bg-gold hover:bg-gold-dark text-luxury-black font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>ADD NEW DISH</span>
              </button>
            </div>

            {/* Menu Items Table */}
            <div className="bg-luxury-card rounded-2xl border border-zinc-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-luxury-charcoal border-b border-zinc-800 font-mono text-zinc-400 uppercase tracking-widest">
                      <th className="p-4">Dish</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Prep Time</th>
                      <th className="p-4 text-center font-sans">Recommended</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60 font-light text-zinc-300">
                    {menuItems.map((item) => (
                      <tr key={item.id} className="hover:bg-luxury-charcoal/30 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover border border-zinc-800" />
                          <div>
                            <p className="font-bold text-white">{item.name}</p>
                            <p className="text-[10px] text-zinc-500 max-w-xs truncate">{item.description}</p>
                          </div>
                        </td>
                        <td className="p-4">{item.category}</td>
                        <td className="p-4 font-mono text-gold font-bold">₦{item.price.toLocaleString()}</td>
                        <td className="p-4 font-mono">{item.prepTime} mins</td>
                        <td className="p-4 text-center">
                          {item.isChefRecommended ? (
                            <span className="text-[9px] bg-gold/15 text-gold border border-gold/20 px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">Yes</span>
                          ) : (
                            <span className="text-[9px] bg-zinc-900 text-zinc-500 px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">No</span>
                          )}
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => handleOpenEditModal(item)}
                            className="p-1.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-gold hover:border-gold"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteMenuItem(item.id)}
                            className="p-1.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-red-400 hover:border-red-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* ORDERS OPERATION TAB */}
        {/* ================================================== */}
        {activeTab === 'Orders' && (
          <div className="space-y-6">
            <h3 className="font-playfair text-xl text-white font-bold">Live Kitchen Dispatch Desk</h3>

            <div className="bg-luxury-card rounded-2xl border border-zinc-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-luxury-charcoal border-b border-zinc-800 font-mono text-zinc-400 uppercase tracking-widest">
                      <th className="p-4">Order ID</th>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Items Summary</th>
                      <th className="p-4">Bill Total</th>
                      <th className="p-4">Payment</th>
                      <th className="p-4">Fulfillment / Status</th>
                      <th className="p-4">Assign Rider</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60 font-light text-zinc-300">
                    {orders.map((o) => (
                      <tr key={o.id} className="hover:bg-luxury-charcoal/30 transition-colors">
                        <td className="p-4 font-mono font-bold text-white">{o.id}</td>
                        <td className="p-4">
                          <p className="font-semibold text-white">{o.user.name}</p>
                          <p className="text-[10px] text-zinc-500 font-mono">{o.user.phone}</p>
                        </td>
                        <td className="p-4 max-w-xs truncate">
                          {o.items.map((it, idx) => (
                            <span key={idx} className="inline-block mr-1">
                              {it.quantity}x {it.menuItem.name}{idx < o.items.length - 1 ? ',' : ''}
                            </span>
                          ))}
                        </td>
                        <td className="p-4 font-mono text-gold font-bold">₦{o.total.toLocaleString()}</td>
                        <td className="p-4 font-semibold text-emerald-400">{o.paymentStatus}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <span className="text-zinc-500 text-[10px] uppercase font-mono">{o.type}:</span>
                            <select
                              value={o.status}
                              onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                              className="bg-luxury-black border border-zinc-850 text-xs px-2.5 py-1.5 rounded-lg text-white font-semibold focus:outline-none focus:border-gold appearance-none cursor-pointer"
                            >
                              {['Preparing', 'Ready', 'Out for Delivery', 'Delivered'].map(s => (
                                <option key={s} value={s} className="bg-luxury-charcoal">{s}</option>
                              ))}
                            </select>
                          </div>
                        </td>
                        <td className="p-4">
                          {o.type === 'Delivery' ? (
                            <select
                              value={o.rider || ''}
                              onChange={(e) => assignRiderToOrder(o.id, e.target.value || null)}
                              className="bg-luxury-black border border-zinc-850 text-xs px-2.5 py-1.5 rounded-lg text-gold font-semibold focus:outline-none focus:border-gold appearance-none cursor-pointer"
                            >
                              <option value="" className="bg-luxury-charcoal text-zinc-500">Unassigned</option>
                              {riders.map(r => (
                                <option key={r.id} value={r.id} className="bg-luxury-charcoal">
                                  {r.name} ({r.status})
                                </option>
                              ))}
                            </select>
                          ) : (
                            <span className="text-[10px] text-zinc-500 font-mono uppercase">N/A (Pickup)</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* RESERVATIONS MANAGER TAB */}
        {/* ================================================== */}
        {activeTab === 'Reservations' && (
          <div className="space-y-6">
            <h3 className="font-playfair text-xl text-white font-bold">Gusto Seating Allocations</h3>

            <div className="bg-luxury-card rounded-2xl border border-zinc-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-luxury-charcoal border-b border-zinc-800 font-mono text-zinc-400 uppercase tracking-widest">
                      <th className="p-4">ID</th>
                      <th className="p-4">Guest</th>
                      <th className="p-4">Date / Time</th>
                      <th className="p-4">Guests Count</th>
                      <th className="p-4">Area Preferred</th>
                      <th className="p-4">Special Request Notes</th>
                      <th className="p-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60 font-light text-zinc-300">
                    {reservations.map((r) => (
                      <tr key={r.id} className="hover:bg-luxury-charcoal/30 transition-colors">
                        <td className="p-4 font-mono font-bold text-white">{r.id}</td>
                        <td className="p-4">
                          <p className="font-semibold text-white">{r.guestName}</p>
                          <p className="text-[10px] text-zinc-500 font-mono">{r.phone}</p>
                        </td>
                        <td className="p-4 font-mono">{r.date} @ {r.time} PM</td>
                        <td className="p-4 font-mono">{r.guests} Guests</td>
                        <td className="p-4">{r.preference}</td>
                        <td className="p-4 max-w-xs truncate italic text-zinc-400">"{r.specialRequests || 'None'}"</td>
                        <td className="p-4 text-right">
                          <span className="text-[10px] bg-emerald-950/20 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full uppercase tracking-wider font-mono font-bold">
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* EVENTS PLANNER TAB */}
        {/* ================================================== */}
        {activeTab === 'Events' && (
          <div className="space-y-6">
            <h3 className="font-playfair text-xl text-white font-bold">Celebrate Private Event Inquiries</h3>

            <div className="bg-luxury-card rounded-2xl border border-zinc-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-luxury-charcoal border-b border-zinc-800 font-mono text-zinc-400 uppercase tracking-widest">
                      <th className="p-4">Inquiry ID</th>
                      <th className="p-4">Organizer</th>
                      <th className="p-4">Event Category</th>
                      <th className="p-4">Target Date</th>
                      <th className="p-4">Expected Size</th>
                      <th className="p-4">Package</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60 font-light text-zinc-300">
                    {events.map((ev) => (
                      <tr key={ev.id} className="hover:bg-luxury-charcoal/30 transition-colors">
                        <td className="p-4 font-mono font-bold text-white">{ev.id}</td>
                        <td className="p-4">
                          <p className="font-semibold text-white">{ev.name}</p>
                          <p className="text-[10px] text-zinc-500 font-mono">{ev.phone}</p>
                        </td>
                        <td className="p-4">{ev.eventType}</td>
                        <td className="p-4 font-mono">{ev.date}</td>
                        <td className="p-4 font-mono">{ev.guests} guests</td>
                        <td className="p-4 text-gold font-semibold">{ev.packageSelected}</td>
                        <td className="p-4">
                          <span className="text-[10px] bg-amber-950/20 text-gold border border-gold/20 px-3 py-1 rounded-full uppercase tracking-wider font-mono font-bold">
                            {ev.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Menu Item Form Modal (Add / Edit) */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="fixed inset-0 bg-black cursor-pointer"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-lg glassmorphism rounded-2xl border border-gold/20 shadow-2xl relative overflow-hidden flex flex-col z-10"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gold-gradient" />
              
              <div className="p-5 border-b border-zinc-800 flex justify-between items-center bg-luxury-black">
                <h4 className="font-playfair text-lg text-white font-bold">
                  {editingItem ? 'Edit Culinary Dish' : 'Create Culinary Dish'}
                </h4>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="p-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveItem} className="p-6 space-y-4 overflow-y-auto max-h-[70vh]">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] text-zinc-400 uppercase tracking-widest font-semibold">Dish Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Royal Escargot"
                      value={itemName}
                      onChange={(e) => setItemName(e.target.value)}
                      className="w-full bg-luxury-black border border-zinc-850 text-xs px-3.5 py-2.5 rounded-lg text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] text-zinc-400 uppercase tracking-widest font-semibold">Price (₦)</label>
                    <input 
                      type="number" 
                      required
                      placeholder="e.g. 25000"
                      value={itemPrice}
                      onChange={(e) => setItemPrice(e.target.value)}
                      className="w-full bg-luxury-black border border-zinc-850 text-xs px-3.5 py-2.5 rounded-lg text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] text-zinc-400 uppercase tracking-widest font-semibold">Category</label>
                    <select
                      value={itemCategory}
                      onChange={(e) => setItemCategory(e.target.value)}
                      className="w-full bg-luxury-black border border-zinc-850 text-xs px-3.5 py-2.5 rounded-lg text-white focus:outline-none focus:border-gold cursor-pointer"
                    >
                      {['Intercontinental Dishes', 'Nigerian Specials', 'Grills', 'Pasta', 'Seafood', 'Cocktails', 'Wines', 'Desserts', 'Beverages'].map(c => (
                        <option key={c} value={c} className="bg-luxury-charcoal">{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] text-zinc-400 uppercase tracking-widest font-semibold">Prep Time (mins)</label>
                    <input 
                      type="number" 
                      required
                      value={itemPrep}
                      onChange={(e) => setItemPrep(e.target.value)}
                      className="w-full bg-luxury-black border border-zinc-850 text-xs px-3.5 py-2.5 rounded-lg text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] text-zinc-400 uppercase tracking-widest font-semibold">Food Image URL</label>
                  <input 
                    type="text" 
                    required
                    value={itemImage}
                    onChange={(e) => setItemImage(e.target.value)}
                    className="w-full bg-luxury-black border border-zinc-850 text-xs px-3.5 py-2.5 rounded-lg text-white focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] text-zinc-400 uppercase tracking-widest font-semibold">Description</label>
                  <textarea
                    rows="3"
                    required
                    placeholder="Provide a detailed culinary description of ingredients and presentations..."
                    value={itemDesc}
                    onChange={(e) => setItemDesc(e.target.value)}
                    className="w-full bg-luxury-black border border-zinc-850 text-xs p-3.5 rounded-lg text-white focus:outline-none focus:border-gold resize-none"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-zinc-300 font-semibold cursor-pointer pt-2">
                  <input 
                    type="checkbox" 
                    checked={itemChefRecommended}
                    onChange={(e) => setItemChefRecommended(e.target.checked)}
                    className="accent-gold w-4 h-4"
                  />
                  <span>Flag as Chef Recommended Special</span>
                </label>

                <div className="pt-4 border-t border-zinc-800 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="text-xs px-4 py-2.5 text-zinc-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-gold-gradient hover:bg-gold-gradient-hover text-luxury-black font-bold text-xs uppercase tracking-widest px-6 py-2.5 rounded-lg"
                  >
                    Save Dish
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
