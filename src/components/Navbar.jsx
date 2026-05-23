import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  ShoppingBag, User, Menu, X, LogOut, LayoutDashboard, 
  Truck, Sparkles, UtensilsCrossed, Calendar, Heart, Trash2,
  Moon, Sun
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onOpenAI }) {
  const { cart, user, logout, updateCartQty, removeFromCart } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.menuItem.price * item.quantity), 0);

  const isActive = (path) => location.pathname === path;

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  const menuLinks = [
    { label: 'Menu', path: '/menu' },
    { label: 'Reservations', path: '/reservations' },
    { label: 'Events', path: '/events' },
    { label: 'QR Order', path: '/qr-order' }
  ];

  return (
    <>
      {/* Navbar Container */}
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl z-40 glassmorphism rounded-full px-6 py-3 flex justify-between items-center shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <UtensilsCrossed className="text-gold w-6 h-6 transition-transform group-hover:rotate-12 duration-300" />
          <span className="font-playfair text-xl md:text-2xl font-bold tracking-widest text-gold-gradient">
            GUSTO
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {menuLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm tracking-widest uppercase transition-colors duration-300 ${
                isActive(link.path) 
                  ? 'text-gold font-medium' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* AI Trigger */}
          <button 
            onClick={onOpenAI}
            className="flex items-center gap-1 bg-gradient-to-r from-gold-dark/40 to-gold/30 hover:from-gold/50 hover:to-gold-light/40 border border-gold/40 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider text-gold-light hover:text-white transition-all duration-300 shadow-[0_0_10px_rgba(212,175,55,0.2)] hover:shadow-[0_0_15px_rgba(212,175,55,0.4)]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">AI MATCH</span>
          </button>
          {/* Dark Mode Toggle */}
          <button
            onClick={() => {
              const html = document.documentElement;
              const isDark = html.classList.toggle('dark');
              localStorage.setItem('theme', isDark ? 'dark' : 'light');
            }}
            className="p-2 rounded-full bg-luxury-black hover:bg-luxury-card border border-gold-light/20 hover:border-gold transition-colors"
            aria-label="Toggle dark mode"
          >
            {document.documentElement.classList.contains('dark') ? <Sun className="w-5 h-5 text-gold" /> : <Moon className="w-5 h-5 text-gold" />}
          </button>

          {/* Cart Icon */}
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-zinc-300 hover:text-gold transition-colors duration-300"
          >
            <ShoppingBag className="w-5.5 h-5.5" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-luxury-black font-semibold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border border-luxury-black animate-pulse">
                {cartItemsCount}
              </span>
            )}
          </button>

          {/* User Profile */}
          <div className="relative">
            {user ? (
              <>
                <button 
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-1.5 p-1 rounded-full border border-gold-light/20 hover:border-gold transition-colors duration-300"
                >
                  <div className="w-8 h-8 rounded-full bg-gold-dark/50 flex items-center justify-center font-playfair font-bold text-gold-light">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                </button>

                <AnimatePresence>
                  {isProfileDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-3 w-56 glassmorphism rounded-xl py-2 border border-gold-light/20 shadow-2xl overflow-hidden"
                    >
                      <div className="px-4 py-2 border-b border-zinc-800">
                        <p className="text-xs text-zinc-500 uppercase tracking-wider">Account</p>
                        <p className="text-sm font-semibold truncate text-white">{user.name}</p>
                      </div>
                      
                      <Link 
                        to="/profile" 
                        onClick={() => setIsProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-zinc-300 hover:bg-gold/10 hover:text-gold transition-colors duration-200"
                      >
                        <User className="w-4 h-4" />
                        My Profile
                      </Link>

                      {user.role === 'admin' && (
                        <>
                          <Link 
                            to="/admin" 
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-sm text-zinc-300 hover:bg-gold/10 hover:text-gold transition-colors duration-200"
                          >
                            <LayoutDashboard className="w-4 h-4" />
                            Admin Panel
                          </Link>
                          <Link 
                            to="/dispatch" 
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-sm text-zinc-300 hover:bg-gold/10 hover:text-gold transition-colors duration-200"
                          >
                            <Truck className="w-4 h-4" />
                            Dispatch Desk
                          </Link>
                        </>
                      )}

                      <button 
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          logout();
                          navigate('/');
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-400 hover:bg-red-950/20 hover:text-red-300 transition-colors duration-200 border-t border-zinc-800"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <Link 
                to="/auth" 
                className="p-2 text-zinc-300 hover:text-gold transition-colors duration-300"
              >
                <User className="w-5.5 h-5.5" />
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-zinc-300 hover:text-gold transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Sliding Cart Drawer Panel */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            {/* Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="fixed top-0 right-0 h-full w-full sm:max-w-md bg-luxury-charcoal border-l border-gold/10 z-50 flex flex-col shadow-2xl"
            >
              {/* Header */}
              <div className="p-5 border-b border-zinc-800 flex justify-between items-center bg-luxury-black">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="text-gold w-5 h-5" />
                  <h3 className="font-playfair text-lg font-bold text-white uppercase tracking-wider">Your Order</h3>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-zinc-900 border border-gold-light/10 flex items-center justify-center text-zinc-500">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="font-playfair text-lg text-white font-semibold">Your cart is empty</p>
                      <p className="text-xs text-zinc-400 mt-1 max-w-[200px]">Fill it with the exquisite flavors of Gusto.</p>
                    </div>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        navigate('/menu');
                      }}
                      className="bg-gold hover:bg-gold-dark text-luxury-black text-xs font-semibold uppercase tracking-widest px-6 py-2.5 rounded-full transition-colors duration-300"
                    >
                      BROWSE MENU
                    </button>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <motion.div 
                      key={`${item.menuItem.id}-${idx}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-4 p-3 bg-luxury-card rounded-xl border border-zinc-800/60 hover:border-gold-light/20 transition-all duration-300"
                    >
                      <img 
                        src={item.menuItem.image} 
                        alt={item.menuItem.name} 
                        className="w-16 h-16 rounded-lg object-cover border border-zinc-800"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-playfair text-sm text-white font-bold truncate">{item.menuItem.name}</h4>
                        <p className="text-xs text-gold font-mono mt-0.5">₦{item.menuItem.price.toLocaleString()}</p>
                        
                        {(item.selectedSides || item.selectedSpiciness) && (
                          <div className="text-[10px] text-zinc-400 mt-1 space-x-2">
                            {item.selectedSpiciness && <span>Spiciness: {item.selectedSpiciness}</span>}
                            {item.selectedSides && <span>Side: {item.selectedSides}</span>}
                          </div>
                        )}

                        <div className="flex justify-between items-center mt-2.5">
                          {/* Qty controller */}
                          <div className="flex items-center gap-2.5 bg-luxury-black border border-zinc-800 px-2 py-1 rounded-md">
                            <button 
                              onClick={() => updateCartQty(idx, item.quantity - 1)}
                              className="text-zinc-500 hover:text-white text-xs font-bold px-1"
                            >
                              -
                            </button>
                            <span className="text-xs font-mono text-white w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateCartQty(idx, item.quantity + 1)}
                              className="text-zinc-500 hover:text-white text-xs font-bold px-1"
                            >
                              +
                            </button>
                          </div>
                          
                          {/* Trash */}
                          <button 
                            onClick={() => removeFromCart(idx)}
                            className="p-1.5 text-zinc-500 hover:text-red-400 rounded-md transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Checkout Sticky Panel */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-zinc-800 bg-luxury-black space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Subtotal</span>
                    <span className="font-mono text-white font-semibold">₦{cartSubtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-zinc-500">
                    <span>VAT & Service (Included)</span>
                    <span>₦0</span>
                  </div>
                  <button 
                    onClick={handleCheckoutClick}
                    className="w-full bg-gold hover:bg-gold-dark text-luxury-black font-semibold text-sm uppercase tracking-widest py-3.5 rounded-full transition-all duration-300 shadow-[0_4px_20px_rgba(212,175,55,0.25)] flex items-center justify-center gap-2"
                  >
                    PROCEED TO CHECKOUT
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-[92%] z-30 glassmorphism rounded-2xl p-6 md:hidden shadow-2xl flex flex-col gap-4 border border-gold-light/20"
          >
            {menuLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-sm tracking-widest uppercase py-2 border-b border-zinc-800/50 transition-colors ${
                  isActive(link.path) ? 'text-gold' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
