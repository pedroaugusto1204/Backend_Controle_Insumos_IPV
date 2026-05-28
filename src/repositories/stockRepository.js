const { Stock, sequelize } = require('../models');

class StockRepository {
  async findByProductId(product_id) {
    return await Stock.findOne({ where: { product_id } });
  }

  async updateQuantity(product_id, quantityChange, transaction = null) {
    const stock = await Stock.findOne({ where: { product_id }, transaction });
    
    if (!stock) {
      // Create stock if it doesn't exist
      if (quantityChange < 0) throw new Error('Cannot decrease quantity of non-existent stock');
      return await Stock.create({ product_id, quantity: quantityChange }, { transaction });
    }

    const newQuantity = stock.quantity + quantityChange;
    if (newQuantity < 0) throw new Error('Insufficient stock');

    return await stock.update({ 
      quantity: newQuantity,
      last_update: new Date()
    }, { transaction });
  }

  async updateLocation(product_id, location) {
    const stock = await Stock.findOne({ where: { product_id } });
    if (!stock) {
      return await Stock.create({ product_id, quantity: 0, location });
    }
    return await stock.update({ location });
  }

  async getLowStockItems() {
    // This would ideally join with Product to check min_stock
    const { Product } = require('../models');
    return await Stock.findAll({
      include: [{
        model: Product,
        as: 'product',
        required: true,
      }],
      where: sequelize.literal('Stock.quantity <= "product"."min_stock"')
    });
  }
}

module.exports = new StockRepository();
