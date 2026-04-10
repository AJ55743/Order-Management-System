const productService = require('../services/productService');
const { sendSuccess } = require('../middleware/responseFormatter');

const getProducts = async (req, res) => {
  const { page, limit } = req.query;
  const result = await productService.getProducts({ page, limit });
  return sendSuccess(res, result.products, 'Products fetched successfully', 200, result.meta);
};

const getProductById = async (req, res) => {
  const product = await productService.getProductById(parseInt(req.params.id, 10));
  return sendSuccess(res, product, 'Product fetched successfully');
};

const createProduct = async (req, res) => {
  const { name, price, stock_quantity } = req.body;
  const product = await productService.createProduct({ name, price, stock_quantity });
  return sendSuccess(res, product, 'Product created successfully', 201);
};

module.exports = {
  getProducts,
  getProductById,
  createProduct
};
