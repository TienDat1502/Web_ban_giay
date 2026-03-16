var express = require('express');

var router = express.Router();
var Order_itemC = require('../controllers/order_items');

router.get('/', Order_itemC.getAllOrder_item);
module.exports = router;
