var express = require('express');

var router = express.Router();
var CartC = require('../controllers/carts');

router.get('/', CartC.getAllCart);
module.exports = router;
