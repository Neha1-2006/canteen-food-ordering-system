const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{ foodItem: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodItem' }, quantity: Number }],
  total: Number,
  status: { type: String, default: 'pending' }, // 'preparing', 'ready', 'delivered'
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Order', orderSchema);
