import bcrypt from 'bcryptjs';
import { MealModel } from '../models/Meal.js';
import { UserModel } from '../models/User.js';
import { inMemoryDb } from '../config/db.js';

const meals = [
  // Intercontinental Dishes
  {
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
  
  // Nigerian Specials
  {
    name: "Gusto Emperor Suya Platter",
    description: "Premium cuts of wagyu-style beef, chicken thighs, and lamb slow-smoked over open flame, dusted with high-end yaji spice and served with red onions.",
    price: 18500,
    category: "Nigerian Specials",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=60", // using quality meats
    rating: 4.9,
    prepTime: "20-30 mins",
    isChefSpecial: false,
    isTodaySpecial: true
  },
  {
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

  // Seafood
  {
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

  // Pasta
  {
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

  // Grills
  {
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

  // Cocktails
  {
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
    name: "Hibiscus Luxury Mojito",
    description: "Aged white rum, freshly muddled local zobo (hibiscus) extract, fresh garden mint, raw lime juice, topped with sparkling luxury club soda.",
    price: 6500,
    category: "Cocktails",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=60",
    rating: 4.8,
    prepTime: "5-10 mins",
    isChefSpecial: false,
    isTodaySpecial: false
  },

  // Desserts
  {
    name: "Salted Caramel Chocolate Dome",
    description: "Dark Belgian chocolate shell melted at your table with warm salted caramel sauce, revealing Madagascan vanilla bean gelato.",
    price: 9500,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&auto=format&fit=crop&q=60",
    rating: 4.9,
    prepTime: "10-15 mins",
    isChefSpecial: false,
    isTodaySpecial: true
  },

  // Wines
  {
    name: "Château Lafite Rothschild 2015",
    description: "Exquisite Bordeaux vintage with dark berry profile, silky graphite tannins, and long complex toasted cedar finish. Served by the bottle.",
    price: 450000,
    category: "Wines",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600&auto=format&fit=crop&q=60",
    rating: 5.0,
    prepTime: "5-10 mins",
    isChefSpecial: true,
    isTodaySpecial: false
  },
  {
    name: "Dom Pérignon Brut Champagne",
    description: "World-class vintage French champagne. Balanced, notes of dried flower, white peach, toasted almonds and warm brioche.",
    price: 280000,
    category: "Wines",
    image: "https://images.unsplash.com/photo-1594488210350-f958f2170363?w=600&auto=format&fit=crop&q=60",
    rating: 4.9,
    prepTime: "5-10 mins",
    isChefSpecial: false,
    isTodaySpecial: true
  },

  // Beverages
  {
    name: "Surgiva Sparkling Water",
    description: "Premium Italian glacial spring water, light mineral profile, extremely crisp. Served chilled in glass container.",
    price: 4500,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1608885898957-a599fb1863fc?w=600&auto=format&fit=crop&q=60",
    rating: 4.7,
    prepTime: "2-5 mins",
    isChefSpecial: false,
    isTodaySpecial: false
  }
];

export async function seedDatabase() {
  try {
    // 1. Seed Meals
    const count = await MealModel.find();
    if (count.length === 0) {
      console.log('🌱 [Database] Seeding premium dishes to the database...');
      for (const meal of meals) {
        await MealModel.create(meal);
      }
      console.log(`✨ [Database] Seeded ${meals.length} premium dishes.`);
    }

    // 2. Seed Default Admin User
    const adminEmail = 'admin@gusto.com';
    const adminUser = await UserModel.findOne({ email: adminEmail });
    if (!adminUser) {
      console.log('🌱 [Database] Seeding default administrator account...');
      const hashedPassword = await bcrypt.hash('admin123', 10);
      
      const adminData = {
        name: "Gusto Admin",
        email: adminEmail,
        password: hashedPassword,
        phone: "+2348039876543",
        isAdmin: true,
        loyaltyPoints: 5000,
        savedAddresses: ["Maitama Club Road, Plot 10, Abuja"],
        favorites: []
      };
      
      await UserModel.create(adminData);
      console.log('✨ [Database] Administrator seeded. Login: admin@gusto.com / admin123');
    }
  } catch (error) {
    console.error('❌ [Database] Error seeding database:', error.message);
  }
}
