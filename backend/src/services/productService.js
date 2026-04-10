
const productRepository = require('../repositories/productRepository');
const { AppError } = require('../middleware/errorHandler');
class ProductService {
  async getProducts({ page = 1, limit = 20 } = {}) {
    const safePage = Math.max(1, parseInt(page, 10));
    const safeLimit = Math.min(100, Math.max(1, parseInt(limit, 10)));
    const offset = (safePage - 1) * safeLimit;
    const [products, total] = await Promise.all([
      productRepository.findAll({ limit: safeLimit, offset }),
      productRepository.count(),
    ]);
    return {
      products,
      meta: {
        total,
        page: safePage,
        limit: safeLimit,
        totalPages: Math.ceil(total / safeLimit),
      },
    };
  }
  async getProductById(id) {
    const product = await productRepository.findById(id);
    if (!product) {
      throw new AppError(`Product with id ${id} not found`, 404);
    }
    return product;
  }
  async createProduct({ name, price, stock_quantity }) {
    const product = await productRepository.create({ name, price, stock_quantity });
    return product;
  }
}
module.exports = new ProductService();
