const express = require('express');
const productController = require('../controllers/productController');
const { authMiddleware, roleCheck } = require('../middlewares/auth');

const router = express.Router();

router.use(authMiddleware);

router.get('/', productController.getAll);
router.get('/:id', productController.getOne);

router.post('/', roleCheck(['ADMIN', 'GERENTE']), productController.create);
router.put('/:id', roleCheck(['ADMIN', 'GERENTE']), productController.update);
router.delete('/:id', roleCheck(['ADMIN']), productController.delete);

module.exports = router;
