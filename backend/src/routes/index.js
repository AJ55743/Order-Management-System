
const { Router } = require('express');
const productRoutes = require('./productRoutes');
const orderRoutes = require('./orderRoutes');
const router = Router();
router.use('/products', productRoutes);
router.use('/orders', orderRoutes);
router.get('/health', (req, res) => {
  res.json({ success: true, message: 'OMS API is running', timestamp: new Date().toISOString() });
});
module.exports = router;
