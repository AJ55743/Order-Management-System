
const { sequelize } = require('../models');
const productRepository = require('../repositories/productRepository');
const orderRepository = require('../repositories/orderRepository');
const { AppError } = require('../middleware/errorHandler');
class OrderService {
  async getOrders({ page = 1, limit = 20 } = {}) {
    const safePage = Math.max(1, parseInt(page, 10));
    const safeLimit = Math.min(100, Math.max(1, parseInt(limit, 10)));
    const offset = (safePage - 1) * safeLimit;
    const [orders, total] = await Promise.all([
      orderRepository.findAll({ limit: safeLimit, offset }),
      orderRepository.count(),
    ]);
    return {
      orders,
      meta: {
        total,
        page: safePage,
        limit: safeLimit,
        totalPages: Math.ceil(total / safeLimit),
      },
    };
  }
  async createOrder({ product_id, quantity }) {
    try {
      const result = await sequelize.transaction(async (t) => {
        const product = await productRepository.findByIdForUpdate(product_id, t);
        if (!product) {
          throw new AppError(`Product with id ${product_id} not found`, 404);
        }
        if (product.stock_quantity < quantity) {
          throw new AppError(
            `Insufficient stock. Requested: ${quantity}, Available: ${product.stock_quantity}`,
            422
          );
        }
        const updated = await productRepository.decrementStock(product_id, quantity, t);
        if (!updated) {
          throw new AppError('Stock update failed due to a race condition. Please retry.', 409);
        }
        const total_price = parseFloat(product.price) * quantity;
        const order = await orderRepository.create({ product_id, quantity, total_price }, t);
        return {
          id: order.id,
          product_id: order.product_id,
          quantity: order.quantity,
          total_price: order.total_price,
          status: order.status,
          created_at: order.created_at,
          product_name: product.name,
          remaining_stock: updated.stock_quantity,
        };
      });
      return result;
    } catch (err) {
      if (err.isOperational) throw err;
      console.error('[OrderService] Transaction error:', err);
      throw new AppError('Order creation failed. Please try again.', 500);
    }
  }
}
module.exports = new OrderService();
