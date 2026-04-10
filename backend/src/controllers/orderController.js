const orderService = require('../services/orderService');
const { sendSuccess } = require('../middleware/responseFormatter');

const getOrders = async (req, res) => {
  const { page, limit } = req.query;
  const result = await orderService.getOrders({ page, limit });
  return sendSuccess(res, result.orders, 'Orders fetched successfully', 200, result.meta);
};

const createOrder = async (req, res) => {
  const { product_id, quantity } = req.body;
  const order = await orderService.createOrder({
    product_id: parseInt(product_id, 10),
    quantity: parseInt(quantity, 10),
  });
  return sendSuccess(res, order, 'Order created successfully', 201);
};

module.exports = {
  getOrders,
  createOrder
};
