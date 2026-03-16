var express = require('express');
var router = express.Router();
var CategoryC = require('../controllers/categories')
var authen = require('../middleware/authen');
/* GET users listing. */
// get http://localhost:3000/categories/
router.get('/', CategoryC.getAllCategories);


router.get('/:id', authen,CategoryC.getCategoryById); 
router.post('/', authen, CategoryC.createCategory);
router.put('/:id', authen, CategoryC.updateCategory);
router.patch('/status/:id/:status', authen, CategoryC.updateCategoryStatus);
router.delete('/:id',authen, CategoryC.deleteCategory);
module.exports = router;
