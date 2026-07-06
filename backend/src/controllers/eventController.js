import Event from '../models/Event.js';

// @desc    Get all events / packages
// @route   GET /api/events
// @access  Public
export const getEvents = async (req, res, next) => {
  try {
    const events = await Event.find({});
    res.json({ success: true, data: events });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single event package
// @route   GET /api/events/:id
// @access  Public
export const getEventById = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event package not found' });
    }
    res.json({ success: true, data: event });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new event package
// @route   POST /api/events
// @access  Private/Admin
export const createEvent = async (req, res, next) => {
  try {
    const { title, description, date, time, packageType, price, location, images } = req.body;

    const event = await Event.create({
      title,
      description,
      date,
      time,
      packageType,
      price,
      location,
      images,
    });

    res.status(201).json({ success: true, data: event });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an event package
// @route   PUT /api/events/:id
// @access  Private/Admin
export const updateEvent = async (req, res, next) => {
  try {
    const { title, description, date, time, packageType, price, location, images } = req.body;
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ success: false, message: 'Event package not found' });
    }

    event.title = title || event.title;
    event.description = description || event.description;
    event.date = date || event.date;
    event.time = time || event.time;
    event.packageType = packageType || event.packageType;
    event.price = price !== undefined ? price : event.price;
    event.location = location || event.location;
    event.images = images || event.images;

    const updatedEvent = await event.save();
    res.json({ success: true, data: updatedEvent });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an event package
// @route   DELETE /api/events/:id
// @access  Private/Admin
export const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event package not found' });
    }
    await event.deleteOne();
    res.json({ success: true, message: 'Event package removed successfully' });
  } catch (error) {
    next(error);
  }
};
