import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIMealAssistant from './components/AIMealAssistant';

// Pages
import Home from './pages/Home';
import Menu from './pages/Menu';
import Checkout from './pages/Checkout';
import OrderTracking from './pages/OrderTracking';
import Reservations from './pages/Reservations';
import Events from './pages/Events';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import DispatchDashboard from './pages/DispatchDashboard';
import QRCodeOrder from './pages/QRCodeOrder';

export default function App() {
  const [isAIOpen, setIsAIOpen] = useState(false);

  const openAI = () => setIsAIOpen(true);
  const closeAI = () => setIsAIOpen(false);

  return (
    <AppProvider>
      <Router>
        <div className="bg-luxury-black text-white min-h-screen flex flex-col justify-between selection:bg-gold selection:text-luxury-black">
          
          {/* Luxury Floating Header */}
          <Navbar onOpenAI={openAI} />

          {/* AI Recommendation Modal */}
          <AIMealAssistant isOpen={isAIOpen} onClose={closeAI} />

          {/* Core App View Pages */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home onOpenAI={openAI} />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-tracking" element={<OrderTracking />} />
              <Route path="/reservations" element={<Reservations />} />
              <Route path="/events" element={<Events />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/dispatch" element={<DispatchDashboard />} />
              <Route path="/qr-order" element={<QRCodeOrder />} />
            </Routes>
          </main>

          {/* Luxury Footer */}
          <Footer />
          
        </div>
      </Router>
    </AppProvider>
  );
}
