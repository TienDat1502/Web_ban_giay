var express = require('express');

var router = express.Router();
var BrandC = require('../controllers/brands');
 
router.get('/', BrandC.getAllBrands);
// router.get('/:id', BrandC.getBrandById);
// router.post('/', BrandC.createBrand);
module.exports = router;