var Cart_item = require('../models/cart_item');
const getAllCartItems = async function(req, res, next) {
    try{
        let data = await Cart_item.find();
        let cart_items = data.map(item =>{
            return{
                id: item._id,
                cart_id: item.cart_id,
                product_id: item.product_id,
                size: item.size,
                quantity: item.quantity
            }
        })
        res.json(cart_items)
    }catch(err){
        res.status(500).json({message: err.message});
    }
}
module.exports={getAllCartItems}