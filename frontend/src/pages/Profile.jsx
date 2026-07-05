import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Award, MapPin, ClipboardList, Heart, Plus, LogOut, ChevronRight, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Profile() {
  const { user, logout, saveAddress, toggleFavorite, menuItems, addToCart, setActiveTrackingOrder } = useApp();
  const navigate = useNavigate();

  // Redirect if not logged in
  React.useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  const [newAddress, setNewAddress] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);

  if (!user) return null;

  // Determine Loyalty Tier
  const getTier = (pts) => {
    if (pts >= 500) return { name: 'Platinum Elite', color: 'text-zinc-300 border-zinc-500 bg-zinc-900/50', desc: 'Complimentary champagne bottle on arrival + free delivery on all orders.' };
    if (pts >= 150) return { name: 'Gusto Gold Member', color: 'text-gold border-gold bg-gold/10', desc: '10% point cash-back on checkout + priority reservation allocation.' };
    return { name: 'Gusto Bronze Member', color: 'text-orange-400 border-orange-500/20 bg-orange-950/10', desc: 'Earn 1 point per ₦1,000 spent. Convert points to bills discounts.' };
  };

  const tier = getTier(user.loyaltyPoints);

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress) return;
    saveAddress(newAddress);
    setNewAddress('');
    setShowAddressForm(false);
  };

  const handleReorder = (orderItems) => {
    orderItems.forEach(item => {
      addToCart(item.menuItem, item.quantity, item.selectedSides || '', item.selectedSpiciness || '');
    });
  };

  // Get favorite menu items details
  const favoriteItems = menuItems.filter(item => user.favorites.includes(item.id));

  return (
    <div className="min-h-screen bg-luxury-black pt-28 pb-20 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Grid */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-zinc-800 pb-8 mb-10">
          <div className="space-y-1.5">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Welcome Back</span>
            <h1 className="font-playfair text-3xl md:text-5xl text-white font-bold leading-tight">{user.name}</h1>
            <p className="text-xs text-zinc-400 font-light">{user.email}</p>
          </div>

          <button 
            onClick={() => {
              logout();
              navigate('/auth');
            }}
            className="flex items-center gap-2 border border-red-950 bg-red-950/10 text-red-400 hover:text-red-300 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Dash Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left Column (Loyalty & Addresses) */}
          <div className="space-y-8">
            
            {/* Loyalty tier Card */}
            <div className="p-6 bg-luxury-card rounded-2xl border border-gold/15 relative overflow-hidden space-y-4">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-dark/5 rounded-full filter blur-xl pointer-events-none" />
              
              <div className="flex justify-between items-start">
                <h3 className="font-playfair text-lg text-white font-bold">Loyalty Membership</h3>
                <Award className="text-gold w-6 h-6 animate-pulse" />
              </div>

              <div className={`p-4 rounded-xl border text-center font-mono py-6 ${tier.color}`}>
                <p className="text-sm font-bold tracking-widest uppercase">{tier.name}</p>
                <p className="text-2xl font-bold mt-2 text-white">{user.loyaltyPoints} PTS</p>
                <p className="text-[9px] text-zinc-500 uppercase tracking-wider mt-1">1 point = ₦10 deduction</p>
              </div>

              <div className="space-y-1">
                <p className="text-[11px] text-zinc-300 font-bold uppercase tracking-wider">Tier Privileges:</p>
                <p className="text-[10px] text-zinc-400 leading-relaxed font-light">{tier.desc}</p>
              </div>
            </div>

            {/* Address Management */}
            <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                <h3 className="font-playfair text-lg text-white font-bold flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-gold" />
                  <span>Saved Addresses</span>
                </h3>
                <button
                  onClick={() => setShowAddressForm(!showAddressForm)}
                  className="p-1 rounded-full bg-zinc-900 border border-zinc-800 text-gold hover:bg-zinc-800"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {showAddressForm && (
                <form onSubmit={handleAddAddress} className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Enter Maitama / Wuse address..."
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    className="flex-1 bg-luxury-black border border-zinc-800 text-xs px-3 py-2 rounded-lg text-white"
                  />
                  <button
                    type="submit"
                    className="bg-gold text-luxury-black font-semibold text-xs px-4 py-2 rounded-lg"
                  >
                    Save
                  </button>
                </form>
              )}

              {user.addresses.length === 0 ? (
                <p className="text-xs text-zinc-500 font-light">No saved addresses. Add address to expedite checkout deliveries.</p>
              ) : (
                <div className="space-y-2.5">
                  {user.addresses.map((addr) => (
                    <div key={addr} className="flex gap-2 items-start p-3 bg-luxury-black rounded-xl border border-zinc-900 text-xs text-zinc-300">
                      <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>{addr}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Middle & Right (Order History & Favorites) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Order History */}
            <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 space-y-6">
              <h3 className="font-playfair text-xl text-white font-bold flex items-center gap-2 border-b border-zinc-800 pb-3">
                <ClipboardList className="w-5 h-5 text-gold" />
                <span>Dining Order History</span>
              </h3>

              {user.orderHistory.length === 0 ? (
                <div className="py-12 text-center text-zinc-500 space-y-4">
                  <ShoppingBag className="w-10 h-10 mx-auto opacity-30" />
                  <p className="text-xs font-light">No orders found on your profile history. Your gastronomic journey awaits!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {user.orderHistory.map((order) => (
                    <div 
                      key={order.id}
                      className="p-4 bg-luxury-black rounded-xl border border-zinc-900 flex flex-col md:flex-row justify-between md:items-center gap-4 transition-all hover:border-gold-light/10"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-white font-bold text-sm font-mono">{order.id}</span>
                          <span className={`text-[9px] px-2 py-0.5 rounded font-mono uppercase ${
                            order.status === 'Delivered' ? 'bg-emerald-950/20 text-emerald-400' : 'bg-gold/10 text-gold'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <p className="text-[10px] text-zinc-500 font-mono">Date: {new Date(order.date).toLocaleDateString()}</p>
                        
                        <div className="text-xs text-zinc-400 pt-1 font-light">
                          {order.items.map((item, idx) => (
                            <span key={idx} className="inline-block mr-2">
                              {item.quantity}x {item.menuItem.name}{idx < order.items.length - 1 ? ',' : ''}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0 justify-between md:justify-end">
                        <span className="font-mono text-gold font-bold text-sm">₦{order.total.toLocaleString()}</span>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setActiveTrackingOrder(order.id);
                              navigate('/order-tracking');
                            }}
                            className="text-[10px] bg-zinc-900 border border-zinc-800 hover:border-gold hover:text-gold text-zinc-300 font-semibold px-3 py-1.5 rounded-lg transition-colors uppercase tracking-wider"
                          >
                            Track
                          </button>
                          
                          <button
                            onClick={() => handleReorder(order.items)}
                            className="text-[10px] bg-gold hover:bg-gold-dark text-luxury-black font-semibold px-3 py-1.5 rounded-lg transition-colors uppercase tracking-wider"
                          >
                            Reorder
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Favorite Meals */}
            <div className="p-6 bg-luxury-card rounded-2xl border border-zinc-800 space-y-6">
              <h3 className="font-playfair text-xl text-white font-bold flex items-center gap-2 border-b border-zinc-800 pb-3">
                <Heart className="w-5 h-5 text-gold" />
                <span>My Gastronomic Favorites</span>
              </h3>

              {favoriteItems.length === 0 ? (
                <p className="text-xs text-zinc-500 py-6 text-center font-light">Flag meals as favorite in the menu to access them quickly here.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {favoriteItems.map((item) => (
                    <div 
                      key={item.id}
                      className="flex gap-3 p-3 bg-luxury-black rounded-xl border border-zinc-900 group hover:border-gold-light/10 transition-colors"
                    >
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-16 h-16 rounded-lg object-cover border border-zinc-800"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <h4 className="font-playfair text-xs font-bold text-white group-hover:text-gold transition-colors truncate">{item.name}</h4>
                          <span className="text-[10px] text-gold font-mono">₦{item.price.toLocaleString()}</span>
                        </div>
                        
                        <div className="flex justify-between items-center mt-1">
                          <button
                            onClick={() => toggleFavorite(item.id)}
                            className="text-[9px] text-red-400 hover:underline"
                          >
                            Remove
                          </button>
                          <button
                            onClick={() => addToCart(item, 1)}
                            className="bg-gold hover:bg-gold-dark text-luxury-black text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded"
                          >
                            ADD TO CART
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
