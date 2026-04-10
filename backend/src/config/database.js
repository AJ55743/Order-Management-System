
const { Sequelize } = require('sequelize');
const env = require('./env');
const sequelize = new Sequelize(env.DB.database, env.DB.user, env.DB.password, {
  host: env.DB.host,
  port: env.DB.port,
  dialect: 'mysql',
  logging: false,
  pool: {
    max: 20,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});
module.exports = sequelize;
