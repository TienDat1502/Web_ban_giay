var express = require('express');
// const product = require('../models/product');
var router = express.Router();
var SizeC = require('../controllers/sizes');

router.get('/', SizeC.getAllSizes);
module.exports = router;
