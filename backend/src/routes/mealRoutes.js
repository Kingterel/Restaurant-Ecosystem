import express from 'express';
import { getMeals, getMealById, createMeal, updateMeal, deleteMeal } from '../controllers/mealController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Meal:
 *       type: object
 *       required:
 *         - name
 *         - category
 *         - price
 *       properties:
 *         _id:
 *           type: string
 *           description: The auto-generated id of the meal
 *         name:
 *           type: string
 *           description: Name of the meal
 *         description:
 *           type: string
 *           description: Detailed description of the meal
 *         category:
 *           type: string
 *           enum: [Intercontinental, Nigerian, Grills, Pasta, Seafood, Cocktails, Wines, Desserts, Beverages]
 *           description: Culinary category
 *         price:
 *           type: number
 *           description: Price in NGN
 *         imageUrl:
 *           type: string
 *           description: URL path to meal image asset
 *         isChefRecommended:
 *           type: boolean
 *           default: false
 *         isMostOrdered:
 *           type: boolean
 *           default: false
 *         isTodaySpecial:
 *           type: boolean
 *           default: false
 */

/**
 * @swagger
 * /api/meals:
 *   get:
 *     summary: Retrieve list of all meals
 *     tags: [Meals]
 *     responses:
 *       200:
 *         description: A list of meals
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Meal'
 *   post:
 *     summary: Create a new meal (Admin only)
 *     tags: [Meals]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Meal'
 *     responses:
 *       201:
 *         description: Meal created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Meal'
 *       401:
 *         description: Not authorized
 *       403:
 *         description: Forbidden - Admin only
 */
router.route('/')
  .get(getMeals)
  .post(protect, admin, createMeal);

/**
 * @swagger
 * /api/meals/{id}:
 *   get:
 *     summary: Get a meal by ID
 *     tags: [Meals]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The meal ID
 *     responses:
 *       200:
 *         description: Meal details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Meal'
 *       404:
 *         description: Meal not found
 *   put:
 *     summary: Update an existing meal (Admin only)
 *     tags: [Meals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The meal ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Meal'
 *     responses:
 *       200:
 *         description: Meal updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Meal'
 *       401:
 *         description: Not authorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Meal not found
 *   delete:
 *     summary: Delete a meal (Admin only)
 *     tags: [Meals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The meal ID
 *     responses:
 *       200:
 *         description: Meal deleted successfully
 *       401:
 *         description: Not authorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Meal not found
 */
router.route('/:id')
  .get(getMealById)
  .put(protect, admin, updateMeal)
  .delete(protect, admin, deleteMeal);

export default router;

