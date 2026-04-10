const { Router } = require('express');
const productController = require('../controllers/productController');
const { createProductSchema } = require('../validators/productValidator');
const { validate } = require('../middleware/validationMiddleware');
const asyncHandler = require('../middleware/asyncHandler');

const router = Router();

router.get('/', asyncHandler(productController.getProducts));
router.get('/:id', asyncHandler(productController.getProductById));

router.post(
  '/',
  validate(createProductSchema, 'body'),
  asyncHandler(productController.createProduct)
);

module.exports = router;
