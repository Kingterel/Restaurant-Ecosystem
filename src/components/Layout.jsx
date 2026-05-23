import React, { useEffect } from 'react';
import Navbar from './Navbar';

export default function Layout({ children }) {
  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-luxury-black text-white">
        {children}
      </main>
    </>
  );
}
