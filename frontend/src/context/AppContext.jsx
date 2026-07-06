import React, { createContext, useState, useEffect, useContext } from 'react';

const AppContext = createContext();

const API_BASE_URL = 'http://localhost:5000/api';

// High-fidelity fallback dishes if API is unreachable
const fallbackMeals = [
  {
    _id: "fall_1",
    name: "Golden Crusted Ribeye",
    description: "400g prime USDA beef ribeye with truffle herb butter, microgreens, and gold leaf finish. Served with roasted asparagus.",
    price: 36500,
    category: "Intercontinental Dishes",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=60",
    rating: 4.9,
    prepTime: "30-40 mins",
    isChefSpecial: true,
    isTodaySpecial: true
  },
  {
    _id: "fall_2",
    name: "Truffle Butter Lobster",
    description: "Fresh Atlantic lobster tail poached in slow-churned black truffle butter, finished with edible gold leaf and lemon-herb foam.",
    price: 48000,
    category: "Intercontinental Dishes",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&auto=format&fit=crop&q=60",
    rating: 5.0,
    prepTime: "35-45 mins",
    isChefSpecial: true,
    isTodaySpecial: false
  },
  {
    _id: "fall_3",
    name: "Gusto Emperor Suya Platter",
    description: "Premium cuts of wagyu-style beef, chicken thighs, and lamb slow-smoked over open flame, dusted with high-end yaji spice and served with red onions.",
    price: 18500,
    category: "Nigerian Specials",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=60",
    rating: 4.9,
    prepTime: "20-30 mins",
    isChefSpecial: false,
    isTodaySpecial: true
  },
  {
    _id: "fall_4",
    name: "Maitama Goat Meat Pepper Soup",
    description: "Slow-simmered tender goat head and loin cuts in a rich aromatic broth of native Nigerian spices, lemongrass, and scent leaves.",
    price: 12500,
    category: "Nigerian Specials",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&auto=format&fit=crop&q=60",
    rating: 4.8,
    prepTime: "15-25 mins",
    isChefSpecial: false,
    isTodaySpecial: false
  },
  {
    _id: "fall_5",
    name: "Luxury Seafood Okra",
    description: "Premium jumbo tiger prawns, calamari, crabs, and snails poached in fresh local okra broth, seasoned with native iru and palm oil.",
    price: 24000,
    category: "Nigerian Specials",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&auto=format&fit=crop&q=60",
    rating: 4.9,
    prepTime: "25-35 mins",
    isChefSpecial: true,
    isTodaySpecial: false
  },
  {
    _id: "fall_6",
    name: "Herb Crusted Salmon Loin",
    description: "Pan-seared Norwegian salmon with wild herb crust, roasted saffron cauliflower mash, and champagne butter reduction sauce.",
    price: 29500,
    category: "Seafood",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&auto=format&fit=crop&q=60",
    rating: 4.8,
    prepTime: "20-30 mins",
    isChefSpecial: false,
    isTodaySpecial: true
  },
  {
    _id: "fall_7",
    name: "Seafood Tagliatelle Carbonara",
    description: "Fresh house-made tagliatelle tossed in a silky egg-yolk and pecorino sauce, loaded with sauteed scallops, prawns, and black truffles.",
    price: 21500,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=60",
    rating: 4.7,
    prepTime: "20-30 mins",
    isChefSpecial: false,
    isTodaySpecial: false
  },
  {
    _id: "fall_8",
    name: "Spiced Lamb Chops Royale",
    description: "Premium French-cut lamb chops marinated in rosemary garlic paste, grilled to juicy pink, and glazed with wild pomegranate reduction.",
    price: 32000,
    category: "Grills",
    image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?w=600&auto=format&fit=crop&q=60",
    rating: 4.9,
    prepTime: "25-35 mins",
    isChefSpecial: true,
    isTodaySpecial: false
  },
  {
    _id: "fall_9",
    name: "Gold-Plated Old Fashioned",
    description: "Premium 18-year Kentucky bourbon, custom aromatic bitters, organic brown sugar syrup, cold-pressed orange oils, topped with 24k gold leaf.",
    price: 8500,
    category: "Cocktails",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&auto=format&fit=crop&q=60",
    rating: 5.0,
    prepTime: "5-10 mins",
    isChefSpecial: true,
    isTodaySpecial: true
  },
  {
    _id: "fall_10",
    name: "Salted Caramel Dome",
    description: "Dark Belgian chocolate shell melted at your table with warm salted caramel sauce, revealing Madagascan vanilla bean gelato.",
    price: 9500,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&auto=format&fit=crop&q=60",
    rating: 4.9,
    prepTime: "10-15 mins",
    isChefSpecial: false,
    isTodaySpecial: true
  },
  {
    _id: "fall_11",
    name: "Château Lafite 2015",
    description: "Exquisite Bordeaux vintage with dark berry profile, silky graphite tannins, and long complex toasted cedar finish. Served by the bottle.",
    price: 450000,
    category: "Wines",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600&auto=format&fit=crop&q=60",
    rating: 5.0,
    prepTime: "5-10 mins",
    isChefSpecial: true,
    isTodaySpecial: false
  }
];

export const AppProvider = ({ children }) => {
  // Auth State
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('gusto_token') || null);
  const [authError, setAuthError] = useState(null);

  // Menu State
  const [meals, setMeals] = useState(fallbackMeals);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoadingMeals, setIsLoadingMeals] = useState(false);

  // Cart State
  const [cart, setCart] = useState([]);
  
  // Orders & Reservations State
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [eventBookings, setEventBookings] = useState([]);
  const [activeTrackedOrder, setActiveTrackedOrder] = useState(null);

  // QR Table Session State
  const [tableSession, setTableSession] = useState(null); // { tableId, tableNumber, bindTime }
  const [tableCart, setTableCart] = useState([]); // separate from delivery cart

  // System Notifications
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Welcome to Gusto", text: "Reserve a VIP table and receive 50 loyalty points!", unread: true, time: "Just now" }
  ]);

  const addNotification = (title, text) => {
    setNotifications(prev => [
      { id: Date.now(), title, text, unread: true, time: "Just now" },
      ...prev
    ]);
  };

  // Helper to fetch user details with token
  const fetchUserProfile = async (authToken) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/profile`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      if (res.ok) {
        const userData = await res.json();
        setUser(userData);
      } else {
        logout();
      }
    } catch (e) {
      console.warn("Backend profile fetch failed, operating in decoupled client mode.");
      // Seed a client-side mock user if logged in locally
      setUser({
        id: "mock_user",
        name: "Luxe Guest",
        email: "guest@gusto.com",
        phone: "+234 803 123 4567",
        loyaltyPoints: 340,
        savedAddresses: ["Plot 492, Wuse II, Abuja", "Transcorp Hilton, Maitama"],
        favorites: ["fall_1", "fall_3"],
        isAdmin: false
      });
    }
  };

  // Login
  const login = async (email, password) => {
    setAuthError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (!res.ok) {
        setAuthError(data.message);
        return false;
      }
      
      setToken(data.token);
      localStorage.setItem('gusto_token', data.token);
      setUser(data.user);
      addNotification("Login Successful", `Welcome back, ${data.user.name}!`);
      
      // Load user specifics
      fetchOrders(data.token);
      fetchReservations(data.token);
      return true;
    } catch (e) {
      console.warn("Backend auth failed, simulation mode active.");
      // Admin simulation bypass
      if (email === 'admin@gusto.com' && password === 'admin123') {
        const dummyAdmin = {
          id: "admin_user",
          name: "Gusto Admin",
          email: "admin@gusto.com",
          phone: "+234 803 987 6543",
          loyaltyPoints: 5000,
          savedAddresses: ["Maitama Club Road, Plot 10, Abuja"],
          favorites: [],
          isAdmin: true
        };
        setUser(dummyAdmin);
        setToken("simulated_admin_token");
        localStorage.setItem('gusto_token', "simulated_admin_token");
        addNotification("Admin Connected", "Logged into Investor-Grade Management Hub.");
        return true;
      }
      
      // Normal guest mock login
      const dummyUser = {
        id: "mock_user",
        name: "Luxe Guest",
        email: email,
        phone: "+234 803 123 4567",
        loyaltyPoints: 340,
        savedAddresses: ["Plot 492, Wuse II, Abuja", "Transcorp Hilton, Maitama"],
        favorites: ["fall_1", "fall_3"],
        isAdmin: false
      };
      setUser(dummyUser);
      setToken("simulated_user_token");
      localStorage.setItem('gusto_token', "simulated_user_token");
      addNotification("Login Successful", `Welcome back, ${dummyUser.name}! (Simulated)`);
      return true;
    }
  };

  // Signup
  const signup = async (name, email, password, phone) => {
    setAuthError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, phone })
      });
      const data = await res.json();
      
      if (!res.ok) {
        setAuthError(data.message);
        return false;
      }
      
      setToken(data.token);
      localStorage.setItem('gusto_token', data.token);
      setUser(data.user);
      addNotification("Welcome to Gusto", `Account created successfully. Happy dining, ${name}!`);
      return true;
    } catch (e) {
      console.warn("Backend signup failed, simulating account creation.");
      const dummyUser = {
        id: "mock_" + Math.random().toString(36).substr(2, 5),
        name,
        email,
        phone: phone || "+234 803 123 4567",
        loyaltyPoints: 120,
        savedAddresses: [],
        favorites: [],
        isAdmin: false
      };
      setUser(dummyUser);
      setToken("simulated_token_" + Date.now());
      localStorage.setItem('gusto_token', "simulated_token");
      addNotification("Account Created", `Welcome to Gusto, ${name}! (Simulated)`);
      return true;
    }
  };

  // Logout
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('gusto_token');
    setOrders([]);
    setReservations([]);
    setActiveTrackedOrder(null);
    addNotification("Logged Out", "You have successfully signed out of Gusto.");
  };

  // Fetch Menu
  const fetchMenu = async () => {
    setIsLoadingMeals(true);
    try {
      const res = await fetch(`${API_BASE_URL}/meals`);
      if (res.ok) {
        const data = await res.json();
        if (data.length > 0) setMeals(data);
      }
    } catch (e) {
      console.warn("Backend Menu loading failed, using luxury local database seeds.");
      setMeals(fallbackMeals);
    } finally {
      setIsLoadingMeals(false);
    }
  };

  // Fetch reservations
  const fetchReservations = async (authToken = token) => {
    if (!authToken) return;
    try {
      const headers = { 'Authorization': `Bearer ${authToken}` };
      const url = user?.isAdmin ? `${API_BASE_URL}/reservations` : `${API_BASE_URL}/reservations/user`;
      const res = await fetch(url, { headers });
      if (res.ok) {
        const data = await res.json();
        setReservations(data);
      }
    } catch (e) {
      console.warn("Could not load reservations from server.");
    }
  };

  // Fetch Orders
  const fetchOrders = async (authToken = token) => {
    if (!authToken) return;
    try {
      const headers = { 'Authorization': `Bearer ${authToken}` };
      const url = user?.isAdmin ? `${API_BASE_URL}/orders` : `${API_BASE_URL}/orders/user`;
      const res = await fetch(url, { headers });
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
        // Sync active tracking order
        const tracking = data.find(o => o.status !== 'Delivered');
        if (tracking) setActiveTrackedOrder(tracking);
      }
    } catch (e) {
      console.warn("Could not load orders from server.");
    }
  };

  // Toggle favorite
  const toggleFavorite = async (mealId) => {
    if (!user) return;
    
    // Optimistic UI update
    const updatedFavorites = user.favorites.includes(mealId)
      ? user.favorites.filter(id => id !== mealId)
      : [...user.favorites, mealId];
      
    setUser(prev => ({ ...prev, favorites: updatedFavorites }));

    try {
      await fetch(`${API_BASE_URL}/auth/favorites`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ mealId })
      });
    } catch (e) {
      console.warn("Server favorites toggle deferred.");
    }
  };

  // Save address
  const saveAddress = async (address) => {
    if (!user) return;
    if (user.savedAddresses.includes(address)) return;

    const updatedAddresses = [...user.savedAddresses, address];
    setUser(prev => ({ ...prev, savedAddresses: updatedAddresses }));

    try {
      await fetch(`${API_BASE_URL}/auth/addresses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ address })
      });
    } catch (e) {
      console.warn("Server address save deferred.");
    }
  };

  // Add/Remove Cart Items
  const addToCart = (item, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i._id === item._id);
      if (existing) {
        return prev.map(i => i._id === item._id ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, { ...item, quantity }];
    });
    addNotification("Added to Cart", `${item.name} added to your selection.`);
  };

  const removeFromCart = (itemId) => {
    const item = cart.find(i => i._id === itemId);
    setCart(prev => prev.filter(i => i._id !== itemId));
    if (item) {
      addNotification("Removed from Selection", `${item.name} removed from cart.`);
    }
  };

  const updateCartQty = (itemId, qty) => {
    if (qty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev => prev.map(i => i._id === itemId ? { ...i, quantity: qty } : i));
  };

  const clearCart = () => setCart([]);

  // Totals calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartDeliveryFee = cart.length > 0 ? 3500 : 0; // Flat luxury delivery fee inside Abuja zones
  const cartTotal = cartSubtotal + cartDeliveryFee;

  // Book Reservation
  const bookTable = async (resData) => {
    if (!user) {
      addNotification("Authentication Required", "Please login to place a dining reservation.");
      return false;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/reservations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(resData)
      });
      const data = await res.json();
      if (res.ok) {
        setReservations(prev => [data.reservation, ...prev]);
        addNotification("Reservation Confirmed", `Table for ${resData.guestCount} booked on ${resData.date} at ${resData.time}.`);
        return true;
      }
      return false;
    } catch (e) {
      console.warn("Backend reservation failed, adding mock reservation.");
      const mockRes = {
        _id: "res_" + Math.random().toString(36).substr(2, 5),
        createdAt: new Date(),
        userName: user.name,
        guestCount: Number(resData.guestCount),
        date: resData.date,
        time: resData.time,
        seatingArea: resData.seatingArea,
        specialRequests: resData.specialRequests || "",
        status: "Confirmed"
      };
      setReservations(prev => [mockRes, ...prev]);
      
      // Update User loyalty points for table reservation
      setUser(prev => ({ ...prev, loyaltyPoints: (prev.loyaltyPoints || 0) + 50 }));
      
      addNotification("Reservation Confirmed", `Table for ${resData.guestCount} booked on ${resData.date} at ${resData.time} (Simulated).`);
      return true;
    }
  };

  // Submit Order
  const submitOrder = async (orderForm) => {
    if (!user) {
      addNotification("Authentication Required", "Please login to place an order.");
      return false;
    }

    const orderPayload = {
      items: cart.map(i => ({ mealId: i._id, name: i.name, quantity: i.quantity, price: i.price })),
      subtotal: cartSubtotal,
      deliveryFee: cartDeliveryFee,
      total: cartTotal,
      deliveryAddress: orderForm.address,
      deliveryZone: orderForm.deliveryZone,
      paymentMethod: orderForm.paymentMethod
    };

    try {
      const res = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderPayload)
      });
      const data = await res.json();
      
      if (res.ok) {
        setOrders(prev => [data.order, ...prev]);
        setActiveTrackedOrder(data.order);
        clearCart();
        addNotification("Order Dispatched", `Your culinary order ${data.order.orderNumber} is now being prepared!`);
        
        // Sync user rewards points
        fetchUserProfile(token);
        return true;
      }
      return false;
    } catch (e) {
      console.warn("Backend order creation failed, placing local simulated order.");
      const mockOrder = {
        _id: "order_" + Math.random().toString(36).substr(2, 6),
        orderNumber: "GST-" + Math.floor(100000 + Math.random() * 900000),
        createdAt: new Date(),
        userName: user.name,
        items: orderPayload.items,
        subtotal: orderPayload.subtotal,
        deliveryFee: orderPayload.deliveryFee,
        total: orderPayload.total,
        deliveryAddress: orderPayload.deliveryAddress,
        deliveryZone: orderPayload.deliveryZone,
        paymentMethod: orderPayload.paymentMethod,
        status: "Preparing",
        paymentStatus: "Paid",
        riderProgress: 0,
        riderName: "",
        riderPhone: ""
      };
      
      setOrders(prev => [mockOrder, ...prev]);
      setActiveTrackedOrder(mockOrder);
      clearCart();
      
      // Award loyalty points locally
      const points = Math.floor(cartTotal / 1000);
      setUser(prev => ({ ...prev, loyaltyPoints: (prev.loyaltyPoints || 0) + points }));
      
      addNotification("Order Placed", `Your order ${mockOrder.orderNumber} has been received! (Simulated)`);
      return true;
    }
  };

  // Submit Event Enquiry
  const submitEventEnquiry = async (enquiryData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enquiryData)
      });
      const data = await res.json();
      if (res.ok) {
        setEventBookings(prev => [data.event, ...prev]);
        addNotification("Event Inquiry Filed", "Our event coordinator will review your banquet request.");
        return true;
      }
      return false;
    } catch (e) {
      console.warn("Event booking simulation mode triggered.");
      const mockEvent = {
        _id: "eb_" + Math.random().toString(36).substr(2, 5),
        createdAt: new Date(),
        ...enquiryData,
        status: "Pending"
      };
      setEventBookings(prev => [mockEvent, ...prev]);
      addNotification("Event Inquiry Sent", "Gusto Coordinator notified. WhatsApp chat activated!");
      return true;
    }
  };

  // ─── QR TABLE SESSION METHODS ────────────────────────────────────────────

  const bindTable = (tableId) => {
    const tableNumber = parseInt(tableId, 10);
    const session = { tableId: String(tableId), tableNumber, bindTime: new Date() };
    setTableSession(session);
    setTableCart([]);
    addNotification("Table Bound", `Your device is now linked to Table #${tableNumber}. Place orders directly from your seat!`);
  };

  const unbindTable = () => {
    setTableSession(null);
    setTableCart([]);
    addNotification("Session Ended", "You have left Table ordering mode.");
  };

  const addToTableCart = (item, quantity = 1) => {
    setTableCart(prev => {
      const existing = prev.find(i => i._id === item._id);
      if (existing) {
        return prev.map(i => i._id === item._id ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, { ...item, quantity }];
    });
  };

  const removeFromTableCart = (itemId) => {
    setTableCart(prev => prev.filter(i => i._id !== itemId));
  };

  const updateTableCartQty = (itemId, qty) => {
    if (qty <= 0) { removeFromTableCart(itemId); return; }
    setTableCart(prev => prev.map(i => i._id === itemId ? { ...i, quantity: qty } : i));
  };

  const clearTableCart = () => setTableCart([]);

  const tableSubtotal = tableCart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tableServiceCharge = tableCart.length > 0 ? Math.round(tableSubtotal * 0.05) : 0;
  const tableTotal = tableSubtotal + tableServiceCharge;

  const submitDineInOrder = async () => {
    if (!tableSession) return false;
    const orderPayload = {
      items: tableCart.map(i => ({ mealId: i._id, name: i.name, quantity: i.quantity, price: i.price })),
      subtotal: tableSubtotal,
      serviceCharge: tableServiceCharge,
      total: tableTotal,
      tableNumber: tableSession.tableNumber,
      orderType: 'dine-in',
      paymentMethod: 'Paystack'
    };

    try {
      const res = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(orderPayload)
      });
      if (res.ok) {
        const data = await res.json();
        setOrders(prev => [data.order, ...prev]);
        clearTableCart();
        const points = Math.floor(tableTotal / 1000);
        if (user) setUser(prev => ({ ...prev, loyaltyPoints: (prev.loyaltyPoints || 0) + points }));
        addNotification("Bill Settled", `Table #${tableSession.tableNumber} order paid. +${points} loyalty points!`);
        return { success: true, points };
      }
      return false;
    } catch (e) {
      // Simulated settlement
      const mockOrder = {
        _id: 'dine_' + Math.random().toString(36).substr(2, 6),
        orderNumber: 'GST-DIN-' + Math.floor(10000 + Math.random() * 90000),
        createdAt: new Date(),
        userName: user?.name || 'Dine-In Guest',
        ...orderPayload,
        status: 'Delivered',
        paymentStatus: 'Paid'
      };
      setOrders(prev => [mockOrder, ...prev]);
      clearTableCart();
      const points = Math.floor(tableTotal / 1000);
      if (user) setUser(prev => ({ ...prev, loyaltyPoints: (prev.loyaltyPoints || 0) + points }));
      addNotification("Bill Settled", `Table #${tableSession.tableNumber} — payment confirmed! +${points} pts`);
      return { success: true, points, orderNumber: mockOrder.orderNumber };
    }
  };

  // ─── END QR TABLE SESSION METHODS ────────────────────────────────────────

  // Load Menu and Auth on Startup
  useEffect(() => {
    fetchMenu();
    if (token) {
      fetchUserProfile(token);
    }
  }, [token]);

  // Sync historical details once user profile is active
  useEffect(() => {
    if (user && token) {
      fetchOrders();
      fetchReservations();
    }
  }, [user?.isAdmin]);

  // Dispatch Simulator: Rider Coordinate / Status Auto-Tick!
  useEffect(() => {
    const interval = setInterval(() => {
      // Auto-tick in-memory progress for active orders (if any) to animate riders
      let hasChange = false;
      
      setOrders(prevOrders => {
        const updated = prevOrders.map(order => {
          if (order.status === 'Out for Delivery') {
            hasChange = true;
            const nextProgress = (order.riderProgress || 0) + 10;
            if (nextProgress >= 100) {
              addNotification("Order Delivered", `Rider has delivered your order ${order.orderNumber}! Enjoy!`);
              return { ...order, riderProgress: 100, status: 'Delivered' };
            }
            return { ...order, riderProgress: nextProgress };
          }
          return order;
        });
        
        // Sync active tracker
        const active = updated.find(o => o.status !== 'Delivered');
        if (active) setActiveTrackedOrder(active);
        
        return updated;
      });

      // Attempt to invoke server-side simulator tick
      if (token && !user?.isAdmin) {
        fetch(`${API_BASE_URL}/orders/simulate-tracker`, { method: 'POST' }).catch(() => {});
      }
    }, 15000); // Check and advance rider progress every 15s

    return () => clearInterval(interval);
  }, [token]);

  return (
    <AppContext.Provider value={{
      user,
      token,
      authError,
      login,
      signup,
      logout,
      
      meals,
      selectedCategory,
      setSelectedCategory,
      searchQuery,
      setSearchQuery,
      isLoadingMeals,
      fetchMenu,
      toggleFavorite,
      saveAddress,

      cart,
      addToCart,
      removeFromCart,
      updateCartQty,
      clearCart,
      cartSubtotal,
      cartDeliveryFee,
      cartTotal,

      orders,
      reservations,
      eventBookings,
      setEventBookings,
      setReservations,
      setOrders,
      activeTrackedOrder,
      setActiveTrackedOrder,
      bookTable,
      submitOrder,
      submitEventEnquiry,
      fetchOrders,
      fetchReservations,

      // QR Table Session
      tableSession,
      tableCart,
      addToTableCart,
      removeFromTableCart,
      updateTableCartQty,
      clearTableCart,
      tableSubtotal,
      tableServiceCharge,
      tableTotal,
      bindTable,
      unbindTable,
      submitDineInOrder,

      notifications,
      setNotifications,
      addNotification
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
