import React, { createContext, useContext, useState, useEffect } from 'react';

// Create a Context for theme settings (colors, logo)
const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Load persisted theme from localStorage if available
  const stored = localStorage.getItem('gustoTheme');
  const initialTheme = stored ? JSON.parse(stored) : {
    primaryColor: '#ff6600',
    secondaryColor: '#ffcc00',
    logo: ''
  };

  const [theme, setTheme] = useState(initialTheme);

  // Whenever theme changes, update CSS variables and persist
  useEffect(() => {
    document.documentElement.style.setProperty('--primary-color', theme.primaryColor);
    document.documentElement.style.setProperty('--secondary-color', theme.secondaryColor);
    // Optionally set a CSS variable for the logo background if desired
  }, [theme]);

  // Persist to localStorage on each change
  useEffect(() => {
    localStorage.setItem('gustoTheme', JSON.stringify(theme));
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Convenience hook for components
export const useTheme = () => useContext(ThemeContext);
