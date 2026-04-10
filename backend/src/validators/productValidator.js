const Joi = require('joi');

const createProductSchema = Joi.object({
  name: Joi.string().trim().min(2).max(255).required().messages({
    'string.empty': 'Product name cannot be empty',
    'string.min': 'Product name must be at least 2 characters long',
    'string.max': 'Product name cannot exceed 255 characters',
    'any.required': 'Product name is required'
  }),
  price: Joi.number().min(0).required().messages({
    'number.base': 'Price must be a valid number',
    'number.min': 'Price cannot be negative',
    'any.required': 'Price is required'
  }),
  stock_quantity: Joi.number().integer().min(0).optional().default(0).messages({
    'number.base': 'Stock quantity must be an integer',
    'number.min': 'Stock quantity cannot be negative'
  })
});

module.exports = {
  createProductSchema
};
