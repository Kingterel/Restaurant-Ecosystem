import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const initialMenuItems = [
  {
    id: 'menu-1',
    name: 'Abuja Royal Jollof with Grilled Lamb Chops',
    description: 'Smokey party Jollof rice infused with local spices, served with tender, rosemary-infused grilled lamb chops, sweet plantains, and premium coleslaw.',
    price: 32000,
    category: 'Nigerian Specials',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=800&auto=format&fit=crop&q=60',
    rating: 4.9,
    prepTime: 25,
    isChefRecommended: true,
    isMostOrdered: true,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-2',
    name: 'Pan-Seared Wagyu Ribeye Steak',
    description: 'Grade A5 Wagyu beef ribeye seared with garlic herb butter, served with truffle mashed potatoes, asparagus spears, and a rich red wine reduction.',
    price: 95000,
    category: 'Grills',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=60',
    rating: 5.0,
    prepTime: 30,
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaysSpecial: true,
  },
  {
    id: 'menu-3',
    name: 'Gourmet Seafood Okra Royale',
    description: 'Traditional Nigerian fresh okra soup loaded with jumbo prawns, calamari, crabs, fresh fish, and snails, served with premium pounded yam or eba.',
    price: 45000,
    category: 'Nigerian Specials',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&auto=format&fit=crop&q=60',
    rating: 4.8,
    prepTime: 35,
    isChefRecommended: false,
    isMostOrdered: true,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-4',
    name: 'Creamy White Truffle Tagliatelle',
    description: 'Handmade artisanal pasta tossed in a velvety cream of porcini mushrooms, parmigiano-reggiano, and freshly shaved Italian white truffles.',
    price: 38000,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800&auto=format&fit=crop&q=60',
    rating: 4.7,
    prepTime: 20,
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-5',
    name: 'Seafood Platter Gusto',
    description: 'Grilled lobster tail, king prawns, butterflied calamari, and pan-seared red snapper, served with saffron rice and garlic butter dip.',
    price: 75000,
    category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?w=800&auto=format&fit=crop&q=60',
    rating: 4.9,
    prepTime: 40,
    isChefRecommended: false,
    isMostOrdered: true,
    isTodaysSpecial: true,
  },
  {
    id: 'menu-6',
    name: 'Luxury Herb-Crusted Lamb Rack',
    description: 'New Zealand rack of lamb roasted with a Dijon mustard and fresh herb crust, served with baby potatoes and mint chimichurri.',
    price: 52000,
    category: 'Grills',
    image: 'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=800&auto=format&fit=crop&q=60',
    rating: 4.8,
    prepTime: 30,
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-7',
    name: 'Golden Spicy Suya Skewers',
    description: 'Thinly sliced choice beef dry-rubbed in traditional Hausa yaji spice, fire-grilled, garnished with red onions, cabbage, and gold leaf highlights.',
    price: 18000,
    category: 'Grills',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop&q=60',
    rating: 4.9,
    prepTime: 15,
    isChefRecommended: false,
    isMostOrdered: true,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-8',
    name: 'Truffle Lobster Mac & Cheese',
    description: 'Decadent baked elbow pasta in a three-cheese blend (Gruyère, sharp cheddar, fontina) loaded with fresh butter-poached Maine lobster chunks.',
    price: 42000,
    category: 'Intercontinental Dishes',
    image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=800&auto=format&fit=crop&q=60',
    rating: 4.6,
    prepTime: 25,
    isChefRecommended: false,
    isMostOrdered: false,
    isTodaysSpecial: true,
  },
  {
    id: 'menu-9',
    name: 'Smoked Salmon Carpaccio',
    description: 'Wafer-thin slices of premium Atlantic smoked salmon, topped with capers, baby arugula, extra virgin olive oil, lemon zest, and dill cream.',
    price: 24000,
    category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=60',
    rating: 4.8,
    prepTime: 15,
    isChefRecommended: false,
    isMostOrdered: false,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-10',
    name: 'Signature Gusto Old Fashioned',
    description: 'A premium mix of 12-year-old single malt scotch, angostura bitters, orange peel, and gold-dust infused custom ice sphere.',
    price: 12000,
    category: 'Cocktails',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&auto=format&fit=crop&q=60',
    rating: 4.9,
    prepTime: 5,
    isChefRecommended: true,
    isMostOrdered: true,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-11',
    name: 'Château Margaux Grand Vin 2015',
    description: 'An exceptional Bordeaux red wine with elegant aromas of blackcurrant, violets, and sweet cedar wood, served at cellar temperature.',
    price: 450000,
    category: 'Wines',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=60',
    rating: 5.0,
    prepTime: 3,
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-12',
    name: 'Decadent 24K Gold Chocolate Fondant',
    description: 'Rich dark Belgian chocolate lava cake with a molten center, topped with pure 24-karat edible gold leaf, served with Madagascar vanilla bean ice cream.',
    price: 22000,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&auto=format&fit=crop&q=60',
    rating: 4.9,
    prepTime: 20,
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaysSpecial: true,
  },
  {
    id: 'menu-13',
    name: 'Gusto Hibiscus Champagne Sparkler',
    description: 'French champagne poured over candied wild hibiscus flowers, splashed with organic lime juice and wild berry liqueur.',
    price: 15000,
    category: 'Cocktails',
    image: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=800&auto=format&fit=crop&q=60',
    rating: 4.7,
    prepTime: 5,
    isChefRecommended: false,
    isMostOrdered: false,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-14',
    name: 'Pan-Seared Sea Bass with Saffron Cream',
    description: 'Crispy skin Chilean sea bass served over parsnip puree, surrounded by a luxurious saffron-infused shellfish velouté.',
    price: 48000,
    category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&auto=format&fit=crop&q=60',
    rating: 4.9,
    prepTime: 25,
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-15',
    name: 'Spicy Prawn Penne Arrabiata',
    description: 'Penne pasta tossed in an intense, slow-simmered spicy San Marzano tomato sauce, loaded with fresh pan-seared jumbo tiger prawns.',
    price: 28000,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=60',
    rating: 4.6,
    prepTime: 18,
    isChefRecommended: false,
    isMostOrdered: true,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-16',
    name: 'Abuja Gourmet Pepper Soup (Catfish)',
    description: 'Fresh catfish cooked in a rich broth of wild Nigerian herbs, scent leaves, and native chili, serving authentic spice and absolute warmth.',
    price: 26000,
    category: 'Nigerian Specials',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&auto=format&fit=crop&q=60',
    rating: 4.8,
    prepTime: 20,
    isChefRecommended: false,
    isMostOrdered: false,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-17',
    name: 'Dom Pérignon Rosé Vintage',
    description: 'A highly prestigious champagne boasting rich copper highlights, offering aromas of wild strawberries, cocoa, and smoky mineral notes.',
    price: 680000,
    category: 'Wines',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=60',
    rating: 5.0,
    prepTime: 3,
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-18',
    name: 'Warm Pistachio Lava Cake',
    description: 'Molten cake filled with sweet premium pistachio cream, dusted with crushed pistachios, served with creamy organic fior di latte gelato.',
    price: 18000,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=60',
    rating: 4.8,
    prepTime: 15,
    isChefRecommended: false,
    isMostOrdered: false,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-19',
    name: 'San Pellegrino Sparkling Water',
    description: 'Imported Italian premium sparkling water served chilled with custom sliced citrus.',
    price: 4500,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1608885898957-a599fb1b1a44?w=800&auto=format&fit=crop&q=60',
    rating: 4.9,
    prepTime: 2,
    isChefRecommended: false,
    isMostOrdered: false,
    isTodaysSpecial: false,
  },
  {
    id: 'menu-20',
    name: 'Freshly Pressed Pineapple Ginger & Mint Juice',
    description: 'Refreshing cold-pressed blend of organic sweet pineapples, local ginger root, and fresh garden mint leaves.',
    price: 6500,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=800&auto=format&fit=crop&q=60',
    rating: 4.8,
    prepTime: 5,
    isChefRecommended: false,
    isMostOrdered: true,
    isTodaysSpecial: false,
  }
];

const initialRiders = [
  { id: 'rider-1', name: 'Emeka Okafor', phone: '+234 812 345 6789', status: 'Available', rating: 4.9, vehicle: 'Yamaha TMAX (Gold)' },
  { id: 'rider-2', name: 'Musa Ibrahim', phone: '+234 703 987 6543', status: 'Available', rating: 4.8, vehicle: 'Vespa GTS 300' },
  { id: 'rider-3', name: 'Tunde Balogun', phone: '+234 905 444 3322', status: 'Busy', rating: 4.7, vehicle: 'Suzuki Burgman' }
];

const defaultUser = {
  name: 'Leonardo Gusto',
  email: 'leonardo@gusto.com',
  role: 'admin', // defaulted to admin to let user explore both customer and admin panels seamlessly
  addresses: ['Maitama District, Abuja', 'Wuse II, Abuja'],
  loyaltyPoints: 480,
  favorites: ['menu-1', 'menu-3', 'menu-12'],
  orderHistory: [
    {
      id: 'ORD-9821',
      date: '2026-05-18T19:30:00Z',
      items: [
        { menuItem: initialMenuItems[0], quantity: 1 },
        { menuItem: initialMenuItems[9], quantity: 2 }
      ],
      total: 56000,
      status: 'Delivered',
      type: 'Delivery',
      address: 'Maitama District, Abuja'
    },
    {
      id: 'ORD-7210',
      date: '2026-05-10T14:15:00Z',
      items: [
        { menuItem: initialMenuItems[2], quantity: 1 }
      ],
      total: 45000,
      status: 'Delivered',
      type: 'Pickup'
    }
  ]
};

const initialOrders = [
  {
    id: 'ORD-1024',
    user: { name: 'Alhaji Dangote', email: 'dangote@gmail.com', phone: '+234 803 111 2233' },
    items: [
      { menuItem: initialMenuItems[1], quantity: 1, selectedSides: 'Truffle Fries', selectedSpiciness: 'Medium' },
      { menuItem: initialMenuItems[10], quantity: 4 }
    ],
    subtotal: 143000,
    deliveryFee: 3500,
    total: 146500,
    status: 'Preparing',
    type: 'Delivery',
    address: 'Maitama District, Abuja',
    paymentMethod: 'Card',
    paymentStatus: 'Paid',
    rider: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(), // 12 mins ago
  },
  {
    id: 'ORD-1025',
    user: { name: 'Dr. Chioma Nwachukwu', email: 'chioma.n@yahoo.com', phone: '+234 809 999 8888' },
    items: [
      { menuItem: initialMenuItems[2], quantity: 2, selectedSides: 'Pounded Yam' }
    ],
    subtotal: 90000,
    deliveryFee: 4000,
    total: 94000,
    status: 'Ready',
    type: 'Delivery',
    address: 'Asokoro, Abuja',
    paymentMethod: 'Paystack',
    paymentStatus: 'Paid',
    rider: 'rider-2',
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(), // 35 mins ago
  },
  {
    id: 'ORD-1026',
    user: { name: 'Senator Adeleke', email: 'senator.adeleke@gmail.com', phone: '+234 811 000 1111' },
    items: [
      { menuItem: initialMenuItems[4], quantity: 1 },
      { menuItem: initialMenuItems[11], quantity: 1 }
    ],
    subtotal: 525000,
    deliveryFee: 0,
    total: 525000,
    status: 'Delivered',
    type: 'Pickup',
    paymentMethod: 'Bank Transfer',
    paymentStatus: 'Paid',
    rider: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
  }
];

const initialReservations = [
  {
    id: 'RES-3819',
    guestName: 'Chief Kunle Fayemi',
    email: 'k.fayemi@gmail.com',
    phone: '+234 802 222 3333',
    date: '2026-05-22',
    time: '20:00',
    guests: 4,
    preference: 'VIP Room',
    specialRequests: 'Anniversary cake and live violinist.',
    status: 'Confirmed'
  },
  {
    id: 'RES-4190',
    guestName: 'Zainab Bello',
    email: 'zainab.b@gmail.com',
    phone: '+234 803 777 6666',
    date: '2026-05-23',
    time: '19:00',
    guests: 2,
    preference: 'Outdoor Terrace',
    specialRequests: 'Window seat facing the fountain.',
    status: 'Confirmed'
  }
];

const initialEvents = [
  {
    id: 'EVT-481',
    name: 'Femi Birthday Gala',
    email: 'femi@example.com',
    phone: '+234 809 111 2222',
    eventType: 'Birthdays',
    date: '2026-06-15',
    guests: 50,
    packageSelected: 'Royal Imperial Banquet',
    notes: 'Require complete audio visual setup and gold table cloths.',
    status: 'Pending'
  }
];

export const AppProvider = ({ children }) => {
  const [menuItems, setMenuItems] = useState(() => {
    const saved = localStorage.getItem('gusto_menu_items');
    return saved ? JSON.parse(saved) : initialMenuItems;
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('gusto_user');
    return saved ? JSON.parse(saved) : defaultUser;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('gusto_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('gusto_orders');
    return saved ? JSON.parse(saved) : initialOrders;
  });

  const [reservations, setReservations] = useState(() => {
    const saved = localStorage.getItem('gusto_reservations');
    return saved ? JSON.parse(saved) : initialReservations;
  });

  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('gusto_events');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  const [riders, setRiders] = useState(() => {
    const saved = localStorage.getItem('gusto_riders');
    return saved ? JSON.parse(saved) : initialRiders;
  });

  const [notifications, setNotifications] = useState([]);
  const [activeTrackingOrder, setActiveTrackingOrder] = useState(null);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('gusto_menu_items', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('gusto_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('gusto_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('gusto_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('gusto_reservations', JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    localStorage.setItem('gusto_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('gusto_riders', JSON.stringify(riders));
  }, [riders]);

  // Toast Notification Trigger
  const triggerNotification = (title, message) => {
    const newNotif = {
      id: Date.now(),
      title,
      message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setNotifications((prev) => [newNotif, ...prev.slice(0, 4)]);
  };

  // Auth Operations
  const login = (email, password) => {
    // Basic mock authentication
    if (email === 'admin@gusto.com') {
      const adminUser = { ...defaultUser, name: 'Gusto Admin', email, role: 'admin' };
      setUser(adminUser);
      triggerNotification('Welcome Back', 'Logged in successfully as Administrator.');
      return { success: true, user: adminUser };
    }
    const customerUser = { ...defaultUser, name: email.split('@')[0], email, role: 'user', loyaltyPoints: 100 };
    setUser(customerUser);
    triggerNotification('Welcome', 'Logged in successfully.');
    return { success: true, user: customerUser };
  };

  const register = (name, email, password) => {
    const newUser = {
      name,
      email,
      role: 'user',
      addresses: [],
      loyaltyPoints: 50, // Sign up bonus
      favorites: [],
      orderHistory: []
    };
    setUser(newUser);
    triggerNotification('Account Created', `Welcome to Gusto, ${name}! You earned 50 loyalty points.`);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    triggerNotification('Logged Out', 'Logged out from your Gusto account.');
  };

  const saveAddress = (newAddress) => {
    if (!user) return;
    const updated = {
      ...user,
      addresses: user.addresses.includes(newAddress) ? user.addresses : [...user.addresses, newAddress]
    };
    setUser(updated);
    triggerNotification('Address Saved', 'Added address to your luxury profile.');
  };

  const toggleFavorite = (itemId) => {
    if (!user) return;
    const isFav = user.favorites.includes(itemId);
    const updatedFavorites = isFav
      ? user.favorites.filter(id => id !== itemId)
      : [...user.favorites, itemId];
    
    setUser({ ...user, favorites: updatedFavorites });
    triggerNotification(
      isFav ? 'Removed from Favorites' : 'Added to Favorites',
      isFav ? 'Item removed from favorites list.' : 'Item flagged as favorite!'
    );
  };

  // Menu Operations (Admin CRUD)
  const addMenuItem = (item) => {
    const newItem = {
      ...item,
      id: `menu-${Date.now()}`,
      rating: 5.0,
      prepTime: parseInt(item.prepTime) || 20,
      price: parseFloat(item.price) || 0
    };
    setMenuItems([newItem, ...menuItems]);
    triggerNotification('Menu Updated', `Successfully added "${item.name}" to menu.`);
  };

  const updateMenuItem = (updatedItem) => {
    setMenuItems(menuItems.map(item => item.id === updatedItem.id ? updatedItem : item));
    triggerNotification('Menu Updated', `Successfully updated item "${updatedItem.name}".`);
  };

  const deleteMenuItem = (itemId) => {
    const item = menuItems.find(i => i.id === itemId);
    setMenuItems(menuItems.filter(i => i.id !== itemId));
    if (item) {
      triggerNotification('Menu Updated', `Removed "${item.name}" from digital menu.`);
    }
  };

  // Cart Operations
  const addToCart = (item, quantity = 1, selectedSides = '', selectedSpiciness = '') => {
    const existingIndex = cart.findIndex(
      cartItem =>
        cartItem.menuItem.id === item.id &&
        cartItem.selectedSides === selectedSides &&
        cartItem.selectedSpiciness === selectedSpiciness
    );

    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += quantity;
      setCart(updatedCart);
    } else {
      setCart([...cart, { menuItem: item, quantity, selectedSides, selectedSpiciness }]);
    }
    triggerNotification('Cart Updated', `Added ${quantity}x ${item.name} to order.`);
  };

  const removeFromCart = (index) => {
    const item = cart[index];
    setCart(cart.filter((_, idx) => idx !== index));
    if (item) {
      triggerNotification('Cart Updated', `Removed ${item.menuItem.name} from order.`);
    }
  };

  const updateCartQty = (index, qty) => {
    if (qty <= 0) {
      removeFromCart(index);
      return;
    }
    const updatedCart = [...cart];
    updatedCart[index].quantity = qty;
    setCart(updatedCart);
  };

  const clearCart = () => {
    setCart([]);
  };

  // Order Operations
  const placeOrder = (details) => {
    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      user: user ? { name: user.name, email: user.email, phone: details.phone } : { name: details.name, email: details.email, phone: details.phone },
      items: [...cart],
      subtotal: details.subtotal,
      deliveryFee: details.type === 'Delivery' ? 3500 : 0,
      total: details.total,
      status: 'Preparing',
      type: details.type,
      address: details.type === 'Delivery' ? details.address : null,
      paymentMethod: details.paymentMethod,
      paymentStatus: 'Paid',
      rider: null,
      createdAt: new Date().toISOString()
    };

    // Update global list
    setOrders([newOrder, ...orders]);
    
    // Add to user history if logged in
    if (user) {
      const pointsEarned = Math.floor(details.subtotal / 1000); // 1 point per N1000 spent
      const updatedHistory = [
        {
          id: newOrder.id,
          date: newOrder.createdAt,
          items: newOrder.items,
          total: newOrder.total,
          status: newOrder.status,
          type: newOrder.type,
          address: newOrder.address
        },
        ...user.orderHistory
      ];
      setUser({
        ...user,
        loyaltyPoints: user.loyaltyPoints + pointsEarned - (details.pointsRedeemed || 0),
        orderHistory: updatedHistory
      });
      triggerNotification('Order Placed', `Successfully order ${newOrder.id} placed. Earned ${pointsEarned} loyalty points!`);
    } else {
      triggerNotification('Order Placed', `Order ${newOrder.id} placed successfully.`);
    }

    setActiveTrackingOrder(newOrder.id);
    clearCart();

    // Start live tracking simulation
    simulateOrderLife(newOrder.id);

    return newOrder.id;
  };

  // Live order status updates simulation
  const simulateOrderLife = (orderId) => {
    // Timeline intervals:
    // 1. Preparing (10s) -> Ready for pickup/dispatch (15s)
    // 2. Ready -> Assigned to Rider (if Delivery)
    // 3. Out for delivery (15s)
    // 4. Delivered
    
    setTimeout(() => {
      setOrders(prev => prev.map(o => {
        if (o.id === orderId) {
          triggerNotification('Kitchen Update', `Order ${orderId} is now preparing in the Gusto kitchen.`);
          return { ...o, status: 'Preparing' };
        }
        return o;
      }));
    }, 5000);

    setTimeout(() => {
      setOrders(prev => prev.map(o => {
        if (o.id === orderId) {
          const isDelivery = o.type === 'Delivery';
          const assignedRider = isDelivery ? 'rider-1' : null;
          if (isDelivery) {
            setRiders(r => r.map(rider => rider.id === 'rider-1' ? { ...rider, status: 'Busy' } : rider));
            triggerNotification('Order Ready', `Order ${orderId} is ready and assigned to rider Emeka Okafor.`);
          } else {
            triggerNotification('Order Ready', `Order ${orderId} is ready for pick up!`);
          }
          return { ...o, status: 'Ready', rider: assignedRider };
        }
        return o;
      }));
    }, 15000);

    setTimeout(() => {
      setOrders(prev => prev.map(o => {
        if (o.id === orderId && o.type === 'Delivery') {
          triggerNotification('Out for Delivery', `Rider Emeka is out with your order ${orderId}. Track it live!`);
          return { ...o, status: 'Out for Delivery' };
        }
        return o;
      }));
    }, 30000);

    setTimeout(() => {
      setOrders(prev => prev.map(o => {
        if (o.id === orderId) {
          if (o.type === 'Delivery') {
            setRiders(r => r.map(rider => rider.id === 'rider-1' ? { ...rider, status: 'Available' } : rider));
            triggerNotification('Delivered', `Order ${orderId} has been successfully delivered! Bon Appetit.`);
          } else {
            triggerNotification('Picked Up', `Order ${orderId} has been collected. Thank you!`);
          }
          return { ...o, status: 'Delivered', paymentStatus: 'Paid' };
        }
        return o;
      }));
    }, 50000);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        triggerNotification('Order Status Change', `Order ${orderId} status set to ${newStatus}.`);
        return { ...o, status: newStatus };
      }
      return o;
    }));
  };

  const assignRiderToOrder = (orderId, riderId) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const riderName = riders.find(r => r.id === riderId)?.name || 'rider';
        triggerNotification('Rider Assigned', `Order ${orderId} assigned to driver ${riderName}.`);
        return { ...o, rider: riderId };
      }
      return o;
    }));
    if (riderId) {
      setRiders(prev => prev.map(r => r.id === riderId ? { ...r, status: 'Busy' } : r));
    }
  };

  // Table Booking
  const bookTable = (details) => {
    const newRes = {
      id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      guestName: details.name,
      email: details.email,
      phone: details.phone,
      date: details.date,
      time: details.time,
      guests: parseInt(details.guests) || 2,
      preference: details.preference || 'Indoor',
      specialRequests: details.requests || '',
      status: 'Confirmed'
    };
    setReservations([newRes, ...reservations]);
    triggerNotification('Reservation Confirmed', `Table booked for ${details.guests} guests on ${details.date} at ${details.time}.`);
    return newRes;
  };

  // Event booking inquiry
  const bookEvent = (details) => {
    const newEvent = {
      id: `EVT-${Math.floor(100 + Math.random() * 900)}`,
      name: details.name,
      email: details.email,
      phone: details.phone,
      eventType: details.eventType,
      date: details.date,
      guests: details.guests,
      packageSelected: details.packageSelected,
      notes: details.notes || '',
      status: 'Pending'
    };
    setEvents([newEvent, ...events]);
    triggerNotification('Inquiry Submitted', 'Our event planner will contact you on WhatsApp shortly.');
    return newEvent;
  };

  // AI Meal Recommendation System
  const getAIRecommendation = (budget, taste, category) => {
    let list = menuItems;
    if (category && category !== 'All') {
      list = list.filter(item => item.category === category);
    }
    if (budget) {
      list = list.filter(item => item.price <= budget);
    }
    
    // Sort by matches or simple ratings/relevance
    if (list.length === 0) return [];
    
    // Return top 3 recommendations
    return list.slice(0, 3);
  };

  return (
    <AppContext.Provider value={{
      menuItems,
      user,
      cart,
      orders,
      reservations,
      events,
      riders,
      notifications,
      activeTrackingOrder,
      setActiveTrackingOrder,
      login,
      register,
      logout,
      saveAddress,
      toggleFavorite,
      addMenuItem,
      updateMenuItem,
      deleteMenuItem,
      addToCart,
      removeFromCart,
      updateCartQty,
      clearCart,
      placeOrder,
      updateOrderStatus,
      assignRiderToOrder,
      bookTable,
      bookEvent,
      getAIRecommendation,
      triggerNotification,
      setRiders
    }}>
      {children}
      
      {/* Premium Stacked Floating Push Notification UI */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full">
        {notifications.map((n) => (
          <div key={n.id} className="glassmorphism rounded-lg p-4 border border-gold-light/20 shadow-2xl relative overflow-hidden transition-all duration-300 transform hover:scale-102 flex flex-col">
            <div className="absolute top-0 left-0 w-1 h-full bg-gold-gradient" />
            <div className="flex justify-between items-start mb-1 pl-2">
              <h4 className="font-playfair text-gold font-semibold text-sm tracking-wide">{n.title}</h4>
              <span className="text-xs text-zinc-500 font-mono">{n.time}</span>
            </div>
            <p className="text-xs text-zinc-300 pl-2 leading-relaxed">{n.message}</p>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
