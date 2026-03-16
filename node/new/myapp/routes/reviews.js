var express = require('express');
// const product = require('../models/product');
var router = express.Router();
var ReviewC = require('../controllers/reviews');

router.get('/', ReviewC.getAllReviews);
module.exports = router;
