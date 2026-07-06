import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/User.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'gusto_luxury_secret_key_2026';

// Register User
router.post('/signup', async (req, res) => {
  const { name, email, password, phone } = req.body;
  try {
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields (name, email, password) are required.' });
    }

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await UserModel.create({
      name,
      email,
      password: hashedPassword,
      phone: phone || "",
      loyaltyPoints: 120
    });

    const token = jwt.sign({ userId: newUser._id }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'Signup successful',
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        isAdmin: newUser.isAdmin,
        loyaltyPoints: newUser.loyaltyPoints,
        savedAddresses: newUser.savedAddresses,
        favorites: newUser.favorites
      }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error during registration.' });
  }
});

// Login User
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({ message: 'Please enter both email and password.' });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials. User does not exist.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials. Password incorrect.' });
    }

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        isAdmin: user.isAdmin,
        loyaltyPoints: user.loyaltyPoints,
        savedAddresses: user.savedAddresses,
        favorites: user.favorites
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login.' });
  }
});

// Get Current User Profile
router.get('/profile', verifyToken, async (req, res) => {
  try {
    const user = await UserModel.findById(req.user._id);
    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      isAdmin: user.isAdmin,
      loyaltyPoints: user.loyaltyPoints,
      savedAddresses: user.savedAddresses,
      favorites: user.favorites
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching profile.' });
  }
});

// Add/Update Saved Addresses
router.post('/addresses', verifyToken, async (req, res) => {
  const { address } = req.body;
  try {
    if (!address) return res.status(400).json({ message: 'Address string is required' });
    
    const user = await UserModel.findById(req.user._id);
    let updatedAddresses = [...user.savedAddresses];
    
    if (!updatedAddresses.includes(address)) {
      updatedAddresses.push(address);
    }
    
    const updated = await UserModel.findByIdAndUpdate(req.user._id, { savedAddresses: updatedAddresses });
    
    res.json({ savedAddresses: updated.savedAddresses });
  } catch (error) {
    res.status(500).json({ message: 'Error saving address.' });
  }
});

// Toggle Favorite Meals
router.post('/favorites', verifyToken, async (req, res) => {
  const { mealId } = req.body;
  try {
    if (!mealId) return res.status(400).json({ message: 'Meal ID is required' });
    
    const user = await UserModel.findById(req.user._id);
    let updatedFavorites = [...user.favorites];
    
    if (updatedFavorites.includes(mealId)) {
      updatedFavorites = updatedFavorites.filter(id => id !== mealId);
    } else {
      updatedFavorites.push(mealId);
    }
    
    const updated = await UserModel.findByIdAndUpdate(req.user._id, { favorites: updatedFavorites });
    res.json({ favorites: updated.favorites });
  } catch (error) {
    res.status(500).json({ message: 'Error modifying favorites.' });
  }
});

export default router;
