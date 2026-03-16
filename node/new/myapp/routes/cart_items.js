var express = require('express');
// const product = require('../models/product');
var router = express.Router();
var Cart_itemC = require('../controllers/cart_items');

router.get('/', Cart_itemC.getAllCartItems);
module.exports = router;
