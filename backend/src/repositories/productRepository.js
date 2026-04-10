
const { Product } = require('../models');
class ProductRepository {
  async findAll({ limit = 50, offset = 0 } = {}) {
    return await Product.findAll({
      limit: parseInt(limit, 10),
      offset: parseInt(offset, 10),
      order: [['id', 'ASC']]
    });
  }
  async count() {
    return await Product.count();
  }
  async findById(id) {
    return await Product.findByPk(id);
  }
  async findByIdForUpdate(id, transaction) {
    return await Product.findByPk(id, {
      transaction,
      lock: transaction.LOCK.UPDATE
    });
  }
  async create({ name, price, stock_quantity }) {
    return await Product.create({ name, price, stock_quantity });
  }
  async decrementStock(id, quantity, transaction) {
    const product = await this.findByIdForUpdate(id, transaction);
    if (!product || product.stock_quantity < quantity) {
      return null;
    }
    product.stock_quantity -= quantity;
    await product.save({ transaction });
    return product;
  }
}
module.exports = new ProductRepository();
