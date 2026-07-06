import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function BrandingSettings({ isOpen, onClose }) {
  const { theme, setTheme } = useTheme();
  const [primary, setPrimary] = useState(theme.primaryColor || '#ff6600');
  const [secondary, setSecondary] = useState(theme.secondaryColor || '#ffcc00');
  const [logo, setLogo] = useState(theme.logo || '');

  // Update CSS vars when theme changes
  useEffect(() => {
    document.documentElement.style.setProperty('--primary-color', theme.primaryColor || '#ff6600');
    document.documentElement.style.setProperty('--secondary-color', theme.secondaryColor || '#ffcc00');
  }, [theme]);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setLogo(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    const newTheme = { primaryColor: primary, secondaryColor: secondary, logo };
    setTheme(newTheme);
    // Persist to localStorage
    localStorage.setItem('gustoTheme', JSON.stringify(newTheme));
    onClose();
  };

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 w-96 border border-gold-muted shadow-lg">
        <h2 className="text-lg font-bold mb-4 text-white">Branding Settings</h2>
        <div className="mb-4">
          <label className="block text-sm text-white mb-1">Primary Color</label>
          <input type="color" value={primary} onChange={(e) => setPrimary(e.target.value)} className="w-full" />
        </div>
        <div className="mb-4">
          <label className="block text-sm text-white mb-1">Secondary Color</label>
          <input type="color" value={secondary} onChange={(e) => setSecondary(e.target.value)} className="w-full" />
        </div>
        <div className="mb-4">
          <label className="block text-sm text-white mb-1">Logo Upload</label>
          <input type="file" accept="image/*" onChange={handleLogoUpload} className="w-full" />
          {logo && <img src={logo} alt="Logo Preview" className="mt-2 w-16 h-16 object-contain" />}
        </div>
        <div className="flex justify-end space-x-2">
          <button onClick={onClose} className="px-3 py-1 rounded bg-gray-600 text-white">Cancel</button>
          <button onClick={handleSave} className="px-3 py-1 rounded bg-indigo-600 text-white">Save</button>
        </div>
      </div>
    </div>
  );
}
