var express = require('express');

var router = express.Router();
var DiscountC = require('../controllers/discounts');

router.get('/', DiscountC.getAllDiscount);
module.exports = router;
