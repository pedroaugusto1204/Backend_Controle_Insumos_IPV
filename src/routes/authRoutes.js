const express = require('express');
const authController = require('../controllers/authController');
const { validate } = require('../middlewares/validator');
const authValidators = require('../validators/authValidator');

const router = express.Router();

router.post('/register', validate(authValidators.register), authController.register);
router.post('/login', validate(authValidators.login), authController.login);

module.exports = router;
