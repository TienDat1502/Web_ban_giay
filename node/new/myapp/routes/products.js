var express = require('express');
// const product = require('../models/product');
var router = express.Router();
var ProductC = require('../controllers/products');

router.get('/', ProductC.getAllProducts);
//get localhost:3000/products/:id => getProductById => edit + detail
router.get('/:id', ProductC.getProductbyId);
// get localhost:3000/products/category/:categoryID => getProductsByCategoryID
// get localhost:3000/products/brand/:brandID => getProductsByBrandID
// get localhost:3000/products/search/:keyword => searchProductsByKeyword
// get localhost:3000/products/price-range/:min/:max => getProductsByPriceRange
// get localhost:3000/products/filter => filterProducts
// get localhost:3000/products/new => getNewProducts
// get localhost:3000/products/best-sellers => getBestSellingProducts
// get localhost:3000/products/discounted => getDiscountedProducts
// get localhost:3000/products/similar/:productID => getSimilarProducts
// get localhost:3000/products/hot => getTopRatedProducts
// post localhost:3000/products/ => createProduct
router.post('/', ProductC.createProduct);
// put localhost:3000/products/:id => updateProduct
router.put('/:id', ProductC.updateProduct);
// patch localhost:3000/products/status/:status => updateProductStatus
router.patch('/status/:id/:status', ProductC.updateProductStatus);
// delete localhost:3000/products/:id => deleteProduct
router.delete('/:id', ProductC.deleteProduct);
module.exports = router;
