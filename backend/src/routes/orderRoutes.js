const { Router } = require('express');
const orderController = require('../controllers/orderController');
const { createOrderSchema } = require('../validators/orderValidator');
const { validate } = require('../middleware/validationMiddleware');
const asyncHandler = require('../middleware/asyncHandler');

const router = Router();

router.get('/', asyncHandler(orderController.getOrders));

router.post(
  '/',
  validate(createOrderSchema, 'body'),
  asyncHandler(orderController.createOrder)
);

module.exports = router;
