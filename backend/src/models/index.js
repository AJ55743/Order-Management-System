
const sequelize = require('../config/database');
const Product = require('./Product');
const Order = require('./Order');
Product.hasMany(Order, { foreignKey: 'product_id', as: 'orders' });
Order.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });
module.exports = {
  sequelize,
  Product,
  Order,
};
