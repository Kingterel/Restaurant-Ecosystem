import User from '../models/User.js';

// @desc    Get all riders/staff
// @route   GET /api/riders
// @access  Private/Staff
export const getRiders = async (req, res, next) => {
  try {
    const riders = await User.find({ role: 'staff' });
    res.json({ success: true, data: riders });
  } catch (error) {
    next(error);
  }
};

// @desc    Get available riders
// @route   GET /api/riders/available
// @access  Private/Staff
export const getAvailableRiders = async (req, res, next) => {
  try {
    // In our user schema, we don't have a status field directly, but we can query staff members
    // who do not have any pending orders, or we can return all staff members for dispatch selection.
    const riders = await User.find({ role: 'staff' });
    res.json({ success: true, data: riders });
  } catch (error) {
    next(error);
  }
};

// @desc    Update rider status / profile
// @route   PUT /api/riders/:id/status
// @access  Private/Staff
export const updateRiderStatus = async (req, res, next) => {
  try {
    const rider = await User.findOne({ _id: req.params.id, role: 'staff' });
    if (!rider) {
      return res.status(404).json({ success: false, message: 'Rider/Staff member not found' });
    }

    // We can update the rider's name, phone, or other profile details here if needed.
    // Since we standardise on User models, this updates the user document.
    const { name } = req.body;
    if (name) rider.name = name;

    const updatedRider = await rider.save();
    res.json({ success: true, data: updatedRider });
  } catch (error) {
    next(error);
  }
};
