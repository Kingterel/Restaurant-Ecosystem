import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Bell, User, LogOut, Shield, Compass, MapPin, Menu, X, Settings } from 'lucide-react';
import BrandingSettings from '../components/BrandingSettings';

export default function Navbar({ activePage, setActivePage, toggleCart }) {
  const { user, logout, notifications, setNotifications } = useApp();
  const [showBranding, setShowBranding] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Our Menu' },
    { id: 'reservations', label: 'Reservations' },
    { id: 'celebrate', label: 'Celebrate with Gusto' },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-gold-muted glass-panel py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
      {/* Brand Logo */}
      <div 
        onClick={() => { setActivePage('home'); setShowMobileMenu(false); }} 
        className="flex items-center gap-2 cursor-pointer group"
      >
        <span className="font-serif text-3xl font-bold tracking-widest text-gold group-hover:scale-105 transition-transform duration-300">
          Gusto
        </span>
        <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse glow-gold"></div>
      </div>

      {/* Desktop Navigation Links */}
      <div className="hidden lg:flex items-center gap-8 font-sans font-medium text-neutral-300 text-sm tracking-wider uppercase">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => setActivePage(link.id)}
            className={`hover:text-gold transition-colors duration-300 relative py-1 ${
              activePage === link.id ? 'text-gold font-semibold' : ''
            }`}
          >
            {link.label}
            {activePage === link.id && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gold-gradient rounded shadow-[0_0_8px_#c5a880]"></span>
            )}
          </button>
        ))}

        {/* Dashboard entries */}
        {user?.isAdmin && (
          <button
            onClick={() => setActivePage('admin')}
            className={`flex items-center gap-1.5 border border-gold/40 px-3.5 py-1.5 rounded-full text-gold bg-gold/5 hover:bg-gold/20 transition-all duration-300 font-semibold uppercase text-xs ${
              activePage === 'admin' ? 'bg-gold/20 border-gold shadow-gold-glow' : ''
            }`}
          >
            <Shield size={13} />
            Admin
          </button>
        )}

        {/* Dispatch Entry */}
        <button
          onClick={() => setActivePage('dispatch')}
          className={`flex items-center gap-1.5 border border-gold/40 px-3.5 py-1.5 rounded-full text-gold bg-gold/5 hover:bg-gold/20 transition-all duration-300 font-semibold uppercase text-xs ${
            activePage === 'dispatch' ? 'bg-gold/20 border-gold shadow-gold-glow' : ''
          }`}
        >
          <Compass size={13} />
          Dispatch
        </button>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-4 md:gap-6">
        {/* Notifications Dropdown Toggle */}
        <div className="relative">
          <button 
            onClick={() => { setShowNotifications(!showNotifications); markAllRead(); }}
            className="text-neutral-300 hover:text-gold transition-colors duration-300 relative p-1.5 rounded-full hover:bg-white/5"
          >
            <Bell size={21} />
            {unreadCount > 0 && (
              <span className="absolute top-0.5 right-0.5 bg-red-600 text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold border border-obsidian">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications slide-out container */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 glass-card p-4 rounded-xl z-50 text-neutral-200">
              <div className="flex justify-between items-center border-b border-white/10 pb-2 mb-2">
                <span className="font-serif font-semibold text-gold">Notifications</span>
                <span className="text-[10px] text-neutral-400">Abuja Headquarters</span>
              </div>
              <div className="max-h-60 overflow-y-auto space-y-2.5 pr-1">
                {notifications.length === 0 ? (
                  <div className="text-center text-xs text-neutral-500 py-4">No new notifications</div>
                ) : (
                  notifications.map((notif) => (
                    <div key={notif.id} className="text-xs p-2 rounded bg-white/5 hover:bg-white/10 border-l-2 border-gold/60 transition-colors">
                      <div className="flex justify-between font-medium text-gold/90 mb-0.5">
                        <span>{notif.title}</span>
                        <span className="text-[9px] text-neutral-500 font-normal">{notif.time}</span>
                      </div>
                      <p className="text-neutral-300 text-[11px] leading-relaxed">{notif.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Shopping Cart Trigger */}
        <button 
          onClick={toggleCart}
          className="flex items-center justify-center p-2 rounded-full border border-gold/20 text-gold bg-gold/5 hover:bg-gold/20 transition-all duration-300 cursor-pointer shadow-gold-glow"
        >
          <ShoppingBag size={18} />
        </button>
          <button onClick={() => setShowBranding(true)} className="flex items-center justify-center p-2 rounded-full border border-gold/20 text-gold bg-gold/5 hover:bg-gold/20 transition-all duration-300 cursor-pointer shadow-gold-glow"><Settings size={18} /></button>
        {/* User Account Controls */}
        {user ? (
          <div className="hidden md:flex items-center gap-3 pl-3 border-l border-white/10">
            <button 
              onClick={() => setActivePage('profile')}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center bg-gold/10 text-gold font-bold text-xs uppercase group-hover:border-gold transition-colors duration-300">
                {user.name.substring(0, 2)}
              </div>
              <div className="flex flex-col items-start leading-tight">
                <span className="text-xs font-semibold text-neutral-300 group-hover:text-gold transition-colors duration-300">{user.name}</span>
                <span className="text-[9px] text-gold/80">{user.loyaltyPoints || 0} Club Points</span>
              </div>
            </button>
            <button 
              onClick={logout}
              title="Sign Out"
              className="text-neutral-500 hover:text-red-400 transition-colors p-1.5"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setActivePage('auth')}
            className="hidden md:flex items-center gap-1.5 border border-gold bg-gold/10 hover:bg-gold-gradient hover:text-obsidian text-gold px-4 py-2 rounded-md font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-gold-glow"
          >
            <User size={13} />
            Sign In
          </button>
        )}

        {/* Mobile Navigation Toggle Button */}
        <button
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          className="lg:hidden text-neutral-300 hover:text-gold transition-colors duration-300"
        >
          {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu Drawer */}
      {showMobileMenu && (
        <div className="absolute top-18 left-0 w-full glass-panel py-6 px-8 flex flex-col gap-5 z-40 border-b border-gold-muted lg:hidden animate-fade-in shadow-2xl">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActivePage(link.id);
                setShowMobileMenu(false);
              }}
              className={`text-left uppercase font-semibold text-sm tracking-wider hover:text-gold transition-colors ${
                activePage === link.id ? 'text-gold' : 'text-neutral-300'
              }`}
            >
              {link.label}
            </button>
          ))}
          
          <div className="h-px bg-white/10 w-full my-1"></div>

          {/* Admin & Dispatch for Mobile */}
          {user?.isAdmin && (
            <button
              onClick={() => { setActivePage('admin'); setShowMobileMenu(false); }}
              className="text-left font-semibold text-sm uppercase text-gold hover:opacity-85"
            >
              👑 Admin Console
            </button>
          )}
          <button
            onClick={() => { setActivePage('dispatch'); setShowMobileMenu(false); }}
            className="text-left font-semibold text-sm uppercase text-gold hover:opacity-85"
          >
            🚴 Delivery Dispatch
          </button>

          {/* Mobile Auth Button */}
          {user ? (
            <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-2">
              <button 
                onClick={() => { setActivePage('profile'); setShowMobileMenu(false); }}
                className="flex items-center gap-3 text-left"
              >
                <div className="w-9 h-9 rounded-full border border-gold/40 flex items-center justify-center bg-gold/10 text-gold font-bold text-xs uppercase">
                  {user.name.substring(0, 2)}
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-xs font-semibold text-neutral-300">{user.name}</span>
                  <span className="text-[9px] text-gold">{user.loyaltyPoints} Rewards Points</span>
                </div>
              </button>
              <button 
                onClick={() => { logout(); setShowMobileMenu(false); }}
                className="flex items-center gap-1 text-red-400 font-semibold text-xs uppercase"
              >
                <LogOut size={14} />
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => { setActivePage('auth'); setShowMobileMenu(false); }}
              className="flex items-center justify-center gap-1.5 border border-gold bg-gold/15 hover:bg-gold-gradient hover:text-obsidian text-gold w-full py-3 rounded-md font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-gold-glow"
            >
              <User size={13} />
              Sign In
            </button>
          )}
        </div>
      )}
              <BrandingSettings isOpen={showBranding} onClose={() => setShowBranding(false)} />
        </nav>
  );
}
