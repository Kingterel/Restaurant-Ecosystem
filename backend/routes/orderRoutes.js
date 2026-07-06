import express from 'express';
import { OrderModel } from '../models/Order.js';
import { UserModel } from '../models/User.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all orders (Admin / Dispatcher Dashboard)
router.get('/', verifyToken, async (req, res) => {
  try {
    // Both admin and dispatcher can fetch orders
    const orders = await OrderModel.find({});
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving orders.' });
  }
});

// Get user specific orders
router.get('/user', verifyToken, async (req, res) => {
  try {
    const orders = await OrderModel.find({ userId: req.user._id });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving user orders.' });
  }
});

// Place new order
router.post('/', verifyToken, async (req, res) => {
  const { items, subtotal, deliveryFee, total, deliveryAddress, deliveryZone, paymentMethod } = req.body;
  try {
    if (!items || items.length === 0 || !deliveryAddress || !deliveryZone || !paymentMethod) {
      return res.status(400).json({ message: 'Missing order details.' });
    }

    const orderNumber = 'GST-' + Math.floor(100000 + Math.random() * 900000);
    
    const newOrder = await OrderModel.create({
      userId: req.user._id,
      userName: req.user.name,
      items,
      subtotal: Number(subtotal),
      deliveryFee: Number(deliveryFee),
      total: Number(total),
      deliveryAddress,
      deliveryZone,
      paymentMethod,
      orderNumber,
      status: 'Preparing',
      paymentStatus: 'Paid'
    });

    // Award loyalty rewards! E.g. 1 point for every ₦1000 spent
    const pointsAwarded = Math.floor(Number(total) / 1000);
    const user = await UserModel.findById(req.user._id);
    const newPoints = (user.loyaltyPoints || 0) + pointsAwarded;
    await UserModel.findByIdAndUpdate(req.user._id, { loyaltyPoints: newPoints });

    res.status(201).json({
      message: 'Order placed successfully',
      order: newOrder,
      pointsAwarded
    });
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({ message: 'Error placing order.' });
  }
});

// Update order status (Preparing, Ready, Out for Delivery, Delivered)
router.put('/:id/status', verifyToken, async (req, res) => {
  const { status } = req.body;
  try {
    if (!status) return res.status(400).json({ message: 'Status is required' });
    
    // Simulate coordinates or progress for dispatch rider tracking
    let updateFields = { status };
    if (status === 'Out for Delivery') {
      updateFields.riderProgress = 10; // Start progress animation
    } else if (status === 'Delivered') {
      updateFields.riderProgress = 100;
    }
    
    const updatedOrder = await OrderModel.findByIdAndUpdate(req.params.id, updateFields);
    if (!updatedOrder) return res.status(404).json({ message: 'Order not found.' });
    
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Error updating order status.' });
  }
});

// Assign Dispatch Rider
router.put('/:id/rider', verifyToken, async (req, res) => {
  const { riderName, riderPhone } = req.body;
  try {
    if (!riderName) return res.status(400).json({ message: 'Rider Name is required' });
    
    const updatedOrder = await OrderModel.findByIdAndUpdate(req.params.id, {
      riderName,
      riderPhone: riderPhone || "+234 812 345 6789",
      status: 'Out for Delivery',
      riderProgress: 15
    });
    
    if (!updatedOrder) return res.status(404).json({ message: 'Order not found.' });
    
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Error assigning dispatcher.' });
  }
});

// Simulate live rider movement (increments progress)
router.post('/simulate-tracker', async (req, res) => {
  try {
    // We increment riderProgress for all 'Out for Delivery' orders for real-time dashboard visualization
    const activeOrders = await OrderModel.find({ status: 'Out for Delivery' });
    
    for (const order of activeOrders) {
      let nextProgress = (order.riderProgress || 0) + 15;
      let nextStatus = order.status;
      if (nextProgress >= 100) {
        nextProgress = 100;
        nextStatus = 'Delivered';
      }
      
      await OrderModel.findByIdAndUpdate(order._id, {
        riderProgress: nextProgress,
        status: nextStatus
      });
    }
    
    res.json({ message: 'Simulated tracking step updated.' });
  } catch (error) {
    res.status(500).json({ message: 'Tracking simulation failed.' });
  }
});

export default router;
