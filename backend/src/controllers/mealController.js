import Meal from '../models/Meal.js';

// @desc    Get all meals
// @route   GET /api/meals
// @access  Public
export const getMeals = async (req, res, next) => {
  try {
    const { category, isChefRecommended, isTodaySpecial, isMostOrdered } = req.query;
    const query = {};

    if (category) query.category = category;
    if (isChefRecommended) query.isChefRecommended = isChefRecommended === 'true';
    if (isTodaySpecial) query.isTodaySpecial = isTodaySpecial === 'true';
    if (isMostOrdered) query.isMostOrdered = isMostOrdered === 'true';

    const meals = await Meal.find(query);
    res.json({ success: true, data: meals });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single meal
// @route   GET /api/meals/:id
// @access  Public
export const getMealById = async (req, res, next) => {
  try {
    const meal = await Meal.findById(req.params.id);
    if (!meal) {
      return res.status(404).json({ success: false, message: 'Meal not found' });
    }
    res.json({ success: true, data: meal });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a meal
// @route   POST /api/meals
// @access  Private/Admin
export const createMeal = async (req, res, next) => {
  try {
    const { name, description, category, price, imageUrl, isChefRecommended, isMostOrdered, isTodaySpecial } = req.body;

    const meal = await Meal.create({
      name,
      description,
      category,
      price,
      imageUrl,
      isChefRecommended,
      isMostOrdered,
      isTodaySpecial
    });

    res.status(201).json({ success: true, data: meal });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a meal
// @route   PUT /api/meals/:id
// @access  Private/Admin
export const updateMeal = async (req, res, next) => {
  try {
    const { name, description, category, price, imageUrl, isChefRecommended, isMostOrdered, isTodaySpecial } = req.body;

    const meal = await Meal.findById(req.params.id);
    if (!meal) {
      return res.status(404).json({ success: false, message: 'Meal not found' });
    }

    meal.name = name || meal.name;
    meal.description = description || meal.description;
    meal.category = category || meal.category;
    meal.price = price !== undefined ? price : meal.price;
    meal.imageUrl = imageUrl || meal.imageUrl;
    meal.isChefRecommended = isChefRecommended !== undefined ? isChefRecommended : meal.isChefRecommended;
    meal.isMostOrdered = isMostOrdered !== undefined ? isMostOrdered : meal.isMostOrdered;
    meal.isTodaySpecial = isTodaySpecial !== undefined ? isTodaySpecial : meal.isTodaySpecial;

    const updatedMeal = await meal.save();
    res.json({ success: true, data: updatedMeal });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a meal
// @route   DELETE /api/meals/:id
// @access  Private/Admin
export const deleteMeal = async (req, res, next) => {
  try {
    const meal = await Meal.findById(req.params.id);
    if (!meal) {
      return res.status(404).json({ success: false, message: 'Meal not found' });
    }
    await meal.deleteOne();
    res.json({ success: true, message: 'Meal removed successfully' });
  } catch (error) {
    next(error);
  }
};
