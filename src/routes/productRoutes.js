const router = require('express').Router();
const controller = require('../controllers/productController');

router.post('/', controller.create);
router.get('/', controller.findAll);

module.exports = router;