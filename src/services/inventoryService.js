const productRepository = require('../repositories/productRepository');
const stockRepository = require('../repositories/stockRepository');
const { Movement, sequelize } = require('../models');

class InventoryService {
  async registerMovement(movementData) {
    const t = await sequelize.transaction();

    try {
      const { product_id, type, quantity, reason, user_id, printer_id, department, notes } = movementData;

      // 1. Verify product exists
      const product = await productRepository.findById(product_id);
      if (!product) throw new Error('Product not found');

      // 2. Calculate quantity change
      // ENTRADA (+), SAIDA (-), TRANSFERENCIA (depends), AJUSTE (depends)
      let quantityChange = 0;
      if (type === 'ENTRADA') quantityChange = Math.abs(quantity);
      else if (type === 'SAIDA') quantityChange = -Math.abs(quantity);
      else if (type === 'AJUSTE') quantityChange = quantity; // can be positive or negative
      
      // 3. Update stock
      await stockRepository.updateQuantity(product_id, quantityChange, t);

      // 4. Record movement
      const movement = await Movement.create({
        product_id,
        user_id,
        printer_id,
        type,
        quantity,
        reason,
        department,
        notes
      }, { transaction: t });

      await t.commit();
      return movement;
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  async getStockStats() {
    const lowStock = await stockRepository.getLowStockItems();
    // More stats can be added here
    return {
      lowStockCount: lowStock.length,
      lowStockItems: lowStock
    };
  }
}

module.exports = new InventoryService();
