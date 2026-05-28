const { Sequelize, DataTypes } = require('sequelize');
const config = require('../config/database');
const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  dbConfig
);

const User = require('./user')(sequelize, DataTypes);
const Product = require('./product')(sequelize, DataTypes);
const Printer = require('./printer')(sequelize, DataTypes);
const Movement = require('./movement')(sequelize, DataTypes);
const Stock = require('./stock')(sequelize, DataTypes);

const db = {
  sequelize,
  Sequelize,
  User,
  Product,
  Printer,
  Movement,
  Stock
};

// Define Associations
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

module.exports = db;
