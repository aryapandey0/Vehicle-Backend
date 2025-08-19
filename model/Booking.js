const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  garage: { type: mongoose.Schema.Types.ObjectId, ref: 'Garage', required: true },
  serviceType: { type: String, required: true }, // e.g., Oil Change
  preferredDate: { type: Date, required: true },
  status: { type: String, enum: ['PENDING', 'CONFIRMED', 'COMPLETED'], default: 'PENDING' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
