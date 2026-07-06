import express from 'express';
import { MealModel } from '../models/Meal.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all meals
router.get('/', async (req, res) => {
  try {
    const meals = await MealModel.find();
    res.json(meals);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving menu.' });
  }
});

// Get single meal
router.get('/:id', async (req, res) => {
  try {
    const meal = await MealModel.findById(req.params.id);
    if (!meal) return res.status(404).json({ message: 'Meal not found.' });
    res.json(meal);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving meal.' });
  }
});

// Admin: Create meal
router.post('/', verifyToken, isAdmin, async (req, res) => {
  const { name, description, price, category, image, rating, prepTime, isChefSpecial, isTodaySpecial } = req.body;
  try {
    if (!name || !description || !price || !category || !image) {
      return res.status(400).json({ message: 'Please provide all required fields.' });
    }

    const newMeal = await MealModel.create({
      name,
      description,
      price: Number(price),
      category,
      image,
      rating: Number(rating || 4.8),
      prepTime: prepTime || "20-30 mins",
      isChefSpecial: isChefSpecial === true || isChefSpecial === 'true',
      isTodaySpecial: isTodaySpecial === true || isTodaySpecial === 'true'
    });

    res.status(201).json(newMeal);
  } catch (error) {
    console.error('Error creating meal:', error);
    res.status(500).json({ message: 'Error creating menu item.' });
  }
});

// Admin: Update meal
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const updatedMeal = await MealModel.findByIdAndUpdate(req.params.id, req.body);
    if (!updatedMeal) return res.status(404).json({ message: 'Meal not found.' });
    res.json(updatedMeal);
  } catch (error) {
    res.status(500).json({ message: 'Error updating menu item.' });
  }
});

// Admin: Delete meal
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const deletedMeal = await MealModel.findByIdAndDelete(req.params.id);
    if (!deletedMeal) return res.status(404).json({ message: 'Meal not found.' });
    res.json({ message: 'Menu item deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting menu item.' });
  }
});

export default router;
