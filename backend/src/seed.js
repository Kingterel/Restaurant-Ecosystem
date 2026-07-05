import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Meal from './models/Meal.js';

dotenv.config();

const initialMeals = [
  {
    name: 'Abuja Royal Jollof with Grilled Lamb Chops',
    description: 'Smokey party Jollof rice infused with local spices, served with tender, rosemary-infused grilled lamb chops, sweet plantains, and premium coleslaw.',
    price: 32000,
    category: 'Nigerian',
    imageUrl: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: true,
    isMostOrdered: true,
    isTodaySpecial: false,
  },
  {
    name: 'Pan-Seared Wagyu Ribeye Steak',
    description: 'Grade A5 Wagyu beef ribeye seared with garlic herb butter, served with truffle mashed potatoes, asparagus spears, and a rich red wine reduction.',
    price: 95000,
    category: 'Grills',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaySpecial: true,
  },
  {
    name: 'Gourmet Seafood Okra Royale',
    description: 'Traditional Nigerian fresh okra soup loaded with jumbo prawns, calamari, crabs, fresh fish, and snails, served with premium pounded yam or eba.',
    price: 45000,
    category: 'Nigerian',
    imageUrl: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: false,
    isMostOrdered: true,
    isTodaySpecial: false,
  },
  {
    name: 'Creamy White Truffle Tagliatelle',
    description: 'Handmade artisanal pasta tossed in a velvety cream of porcini mushrooms, parmigiano-reggiano, and freshly shaved Italian white truffles.',
    price: 38000,
    category: 'Pasta',
    imageUrl: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaySpecial: false,
  },
  {
    name: 'Seafood Platter Gusto',
    description: 'Grilled lobster tail, king prawns, butterflied calamari, and pan-seared red snapper, served with saffron rice and garlic butter dip.',
    price: 75000,
    category: 'Seafood',
    imageUrl: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: false,
    isMostOrdered: true,
    isTodaySpecial: true,
  },
  {
    name: 'Luxury Herb-Crusted Lamb Rack',
    description: 'New Zealand rack of lamb roasted with a Dijon mustard and fresh herb crust, served with baby potatoes and mint chimichurri.',
    price: 52000,
    category: 'Grills',
    imageUrl: 'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaySpecial: false,
  },
  {
    name: 'Golden Spicy Suya Skewers',
    description: 'Thinly sliced choice beef dry-rubbed in traditional Hausa yaji spice, fire-grilled, garnished with red onions, cabbage, and gold leaf highlights.',
    price: 18000,
    category: 'Grills',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: false,
    isMostOrdered: true,
    isTodaySpecial: false,
  },
  {
    name: 'Truffle Lobster Mac & Cheese',
    description: 'Decadent baked elbow pasta in a three-cheese blend (Gruyère, sharp cheddar, fontina) loaded with fresh butter-poached Maine lobster chunks.',
    price: 42000,
    category: 'Intercontinental',
    imageUrl: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: false,
    isMostOrdered: false,
    isTodaySpecial: true,
  },
  {
    name: 'Smoked Salmon Carpaccio',
    description: 'Wafer-thin slices of premium Atlantic smoked salmon, topped with capers, baby arugula, extra virgin olive oil, lemon zest, and dill cream.',
    price: 24000,
    category: 'Seafood',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: false,
    isMostOrdered: false,
    isTodaySpecial: false,
  },
  {
    name: 'Signature Gusto Old Fashioned',
    description: 'A premium mix of 12-year-old single malt scotch, angostura bitters, orange peel, and gold-dust infused custom ice sphere.',
    price: 12000,
    category: 'Cocktails',
    imageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: true,
    isMostOrdered: true,
    isTodaySpecial: false,
  },
  {
    name: 'Château Margaux Grand Vin 2015',
    description: 'An exceptional Bordeaux red wine with elegant aromas of blackcurrant, violets, and sweet cedar wood, served at cellar temperature.',
    price: 450000,
    category: 'Wines',
    imageUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaySpecial: false,
  },
  {
    name: 'Decadent 24K Gold Chocolate Fondant',
    description: 'Rich dark Belgian chocolate lava cake with a molten center, topped with pure 24-karat edible gold leaf, served with Madagascar vanilla bean ice cream.',
    price: 22000,
    category: 'Desserts',
    imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaySpecial: true,
  },
  {
    name: 'Gusto Hibiscus Champagne Sparkler',
    description: 'French champagne poured over candied wild hibiscus flowers, splashed with organic lime juice and wild berry liqueur.',
    price: 15000,
    category: 'Cocktails',
    imageUrl: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: false,
    isMostOrdered: false,
    isTodaySpecial: false,
  },
  {
    name: 'Pan-Seared Sea Bass with Saffron Cream',
    description: 'Crispy skin Chilean sea bass served over parsnip puree, surrounded by a luxurious saffron-infused shellfish velouté.',
    price: 48000,
    category: 'Seafood',
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaySpecial: false,
  },
  {
    name: 'Spicy Prawn Penne Arrabiata',
    description: 'Penne pasta tossed in an intense, slow-simmered spicy San Marzano tomato sauce, loaded with fresh pan-seared jumbo tiger prawns.',
    price: 28000,
    category: 'Pasta',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: false,
    isMostOrdered: true,
    isTodaySpecial: false,
  },
  {
    name: 'Abuja Gourmet Pepper Soup (Catfish)',
    description: 'Fresh catfish cooked in a rich broth of wild Nigerian herbs, scent leaves, and native chili, serving authentic spice and absolute warmth.',
    price: 26000,
    category: 'Nigerian',
    imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: false,
    isMostOrdered: false,
    isTodaySpecial: false,
  },
  {
    name: 'Dom Pérignon Rosé Vintage',
    description: 'A highly prestigious champagne boasting rich copper highlights, offering aromas of wild strawberries, cocoa, and smoky mineral notes.',
    price: 680000,
    category: 'Wines',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: true,
    isMostOrdered: false,
    isTodaySpecial: false,
  },
  {
    name: 'Warm Pistachio Lava Cake',
    description: 'Molten cake filled with sweet premium pistachio cream, dusted with crushed pistachios, served with creamy organic fior di latte gelato.',
    price: 18000,
    category: 'Desserts',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: false,
    isMostOrdered: false,
    isTodaySpecial: false,
  },
  {
    name: 'San Pellegrino Sparkling Water',
    description: 'Imported Italian premium sparkling water served chilled with custom sliced citrus.',
    price: 4500,
    category: 'Beverages',
    imageUrl: 'https://images.unsplash.com/photo-1608885898957-a599fb1b1a44?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: false,
    isMostOrdered: false,
    isTodaySpecial: false,
  },
  {
    name: 'Freshly Pressed Pineapple Ginger & Mint Juice',
    description: 'Refreshing cold-pressed blend of organic sweet pineapples, local ginger root, and fresh garden mint leaves.',
    price: 6500,
    category: 'Beverages',
    imageUrl: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=800&auto=format&fit=crop&q=60',
    isChefRecommended: false,
    isMostOrdered: true,
    isTodaySpecial: false,
  }
];

const seedDB = async () => {
  try {
    await connectDB();
    await Meal.deleteMany({});
    console.log('🧹 Old meals deleted');
    await Meal.insertMany(initialMeals);
    console.log('🌱 Seeded new meals successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
