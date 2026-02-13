const mongoose = require('mongoose');
const foodItemSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  category: String, // e.g., 'main', 'drink'
  available: { type: Boolean, default: true }
});
module.exports = mongoose.model('FoodItem', foodItemSchema);