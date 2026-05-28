const inventoryService = require('../services/inventoryService');

class InventoryController {
  async registerMovement(req, res, next) {
    try {
      const movementData = {
        ...req.body,
        user_id: req.user.id // From auth middleware
      };
      const movement = await inventoryService.registerMovement(movementData);
      res.status(201).json({
        success: true,
        message: 'Movement registered successfully',
        data: movement
      });
    } catch (error) {
      next(error);
    }
  }

  async getDashboardStats(req, res, next) {
    try {
      const stats = await inventoryService.getStockStats();
      res.status(200).json({
        success: true,
        data: stats
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new InventoryController();
