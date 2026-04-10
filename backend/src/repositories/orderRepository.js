
const { Order, Product } = require('../models');
class OrderRepository {
  async findAll({ limit = 50, offset = 0 } = {}) {
    const orders = await Order.findAll({
      limit: parseInt(limit, 10),
      offset: parseInt(offset, 10),
      order: [['created_at', 'DESC']],
      include: [{
        model: Product,
        as: 'product',
        attributes: ['name', 'price']
      }]
    });
    return orders.map(o => ({
      id: o.id,
      product_id: o.product_id,
      product_name: o.product ? o.product.name : 'Unknown',
      unit_price: o.product ? o.product.price : null,
      quantity: o.quantity,
      total_price: o.total_price,
      status: o.status,
      created_at: o.created_at
    }));
  }
  async count() {
    return await Order.count();
  }
  async findById(id) {
    const o = await Order.findByPk(id, {
      include: [{
        model: Product,
        as: 'product',
        attributes: ['name', 'price']
      }]
    });
    if (!o) return null;
    return {
      id: o.id,
      product_id: o.product_id,
      product_name: o.product ? o.product.name : 'Unknown',
      quantity: o.quantity,
      total_price: o.total_price,
      status: o.status,
      created_at: o.created_at
    };
  }
  async create({ product_id, quantity, total_price }, transaction) {
    return await Order.create(
      { product_id, quantity, total_price },
      { transaction }
    );
  }
}
module.exports = new OrderRepository();
