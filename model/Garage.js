const mongoose = require('mongoose');

const garageSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  address: { type: String, required: true },
  contactNumber: { type: String, required: true },
  services: [String], // ["Oil Change", "Tire Replacement"]
  rating: { type: Number, default: 0 }
});

module.exports = mongoose.model('Garage', garageSchema);
