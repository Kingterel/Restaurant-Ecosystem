import Order from '../models/Order.js';

// @desc    Initialize a payment transaction
// @route   POST /api/payments/initialize
// @access  Private
export const initializePayment = async (req, res, next) => {
  try {
    const { orderId, amount, email } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Generate a mock payment reference and mock checkout URL
    const reference = `REF-${Math.floor(100000 + Math.random() * 900000)}`;
    const authorizationUrl = `https://checkout.paystack.com/mock-gateway/${reference}`;

    res.json({
      success: true,
      data: {
        reference,
        authorizationUrl,
        amount,
        email,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify a payment reference
// @route   POST /api/payments/verify
// @access  Private
export const verifyPayment = async (req, res, next) => {
  try {
    const { reference, orderId } = req.body;

    // Simulate verification
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Update order state
    // Note: in our simplified Order model we do not have a paymentStatus field,
    // but in case the developer adds it or for compatibility, we can log it
    // and transition the order status to 'Preparing' if it was 'Pending'.
    if (order.status === 'Pending') {
      order.status = 'Preparing';
    }
    await order.save();

    res.json({
      success: true,
      message: 'Payment verified successfully',
      data: {
        reference,
        status: 'success',
      },
    });
  } catch (error) {
    next(error);
  }
};
