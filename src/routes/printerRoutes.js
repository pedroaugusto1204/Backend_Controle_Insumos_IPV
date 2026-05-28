const express = require('express');
const printerController = require('../controllers/printerController');
const { authMiddleware, roleCheck } = require('../middlewares/auth');

const router = express.Router();

router.use(authMiddleware);

router.get('/', printerController.getAll);
router.get('/:id', printerController.getOne);

router.post('/', roleCheck(['ADMIN', 'GERENTE']), printerController.create);
router.put('/:id', roleCheck(['ADMIN', 'GERENTE']), printerController.update);
router.delete('/:id', roleCheck(['ADMIN']), printerController.delete);

module.exports = router;
