var Cart = require('../models/cart');
const getAllCart = async function(req, res, next) {
    try{
        let data = await Cart.find();
        let cart = data.map(item =>{
            return{
                id: item._id,
                user_email: item.user_email,
                created_at: item.created_at
            }
        })
        res.json(cart)
    }catch(err){
        res.status(500).json({message: err.message});
    }
}
module.exports={getAllCart}