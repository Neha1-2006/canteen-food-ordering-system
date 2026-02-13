const express = require('express');
const router = express.Router();
const User = require('../models/User');
const FoodItem = require('./models/FoodItem');
const Order = require('../models/Order');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// User registration/login (simplified)
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ name, email, password: hashedPassword });
  await user.save();
  res.json({ message: 'User registered' });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ token });
});

// Middleware for auth
const auth = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) { res.status(401).json({ error: 'Invalid token' }); }
};

// Food items CRUD
router.get('/food', async (req, res) => {
  const items = await FoodItem.find();
  res.json(items);
});

router.post('/food', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  const item = new FoodItem(req.body);
  await item.save();
  res.json(item);
});

// Orders
router.post('/orders', auth, async (req, res) => {
  const { items } = req.body;
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = new Order({ user: req.user.id, items, total });
  await order.save();
  res.json(order);
});

router.get('/orders', auth, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate('items.foodItem');
  res.json(orders);
});

module.exports = router;