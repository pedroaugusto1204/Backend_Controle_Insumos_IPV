const express = require('express');
const inventoryController = require('../controllers/inventoryController');
const { authMiddleware, roleCheck } = require('../middlewares/auth');

const router = express.Router();

router.use(authMiddleware);

router.post('/movimentacoes', roleCheck(['ADMIN', 'GERENTE', 'OPERADOR']), inventoryController.registerMovement);
router.get('/dashboard/stats', roleCheck(['ADMIN', 'GERENTE']), inventoryController.getDashboardStats);

module.exports = router;
