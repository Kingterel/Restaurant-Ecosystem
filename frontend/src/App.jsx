import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ClientHome from './pages/ClientHome';
import AdminDashboard from './pages/AdminDashboard';
import DispatchDashboard from './pages/DispatchDashboard';
import AuthPage from './pages/AuthPage';
import TableMenuPage from './pages/TableMenuPage';
import { useApp } from './context/AppContext';

function App() {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'menu' | 'reservations' | 'celebrate' | 'admin' | 'dispatch' | 'profile' | 'auth' | 'table'
  const [cartOpen, setCartOpen] = useState(false);
  const { bindTable } = useApp();

  // Auto-detect QR scan URL param: /?table=X
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tableId = params.get('table');
    if (tableId && /^\d+$/.test(tableId)) {
      bindTable(tableId);
      setActivePage('table');
      // Clean up URL without reload
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, '', cleanUrl);
    }
  }, []);

  const toggleCart = () => setCartOpen(!cartOpen);

  // Render active dashboard or standard client page
  const renderActivePage = () => {
    switch (activePage) {
      case 'admin':
        return <AdminDashboard />;
      case 'dispatch':
        return <DispatchDashboard />;
      case 'profile':
      case 'auth':
        return <AuthPage setActivePage={setActivePage} />;
      case 'table':
        return <TableMenuPage setActivePage={setActivePage} />;
      case 'home':
      case 'menu':
      case 'reservations':
      case 'celebrate':
      default:
        return <ClientHome activePage={activePage} setActivePage={setActivePage} />;
    }
  };

  // Hide footer on full-screen enterprise dashboards and table ordering mode
  const showFooter = activePage !== 'admin' && activePage !== 'dispatch' && activePage !== 'table';

  return (
    <div className="min-h-screen bg-obsidian text-neutral-100 flex flex-col justify-between font-sans">
      <div>
        {/* Navigation Sticky Bar */}
        <Navbar 
          activePage={activePage} 
          setActivePage={setActivePage} 
          toggleCart={toggleCart} 
        />

        {/* Dynamic Page content */}
        <main className="w-full">
          {renderActivePage()}
        </main>
      </div>

      {/* Cart Drawer Slide-Over */}
      <CartDrawer 
        isOpen={cartOpen} 
        toggleCart={toggleCart} 
        setActivePage={setActivePage}
      />

      {/* Luxury Base Footer */}
      {showFooter && (
        <Footer setActivePage={setActivePage} />
      )}
    </div>
  );
}

export default App;
