var Order_item = require('../models/order_item');
const getAllOrder_item = async function(req, res, next) {
    try{
        let data = await Order_item.find();
        let order_item = data.map(item =>{
            return{
                id: item._id,
                product_name: item.product_name,
                size: item.size,
                price: item.price,
                quantity: item.quantity
            }
        })
        res.json(order_item)
    }catch(err){
        res.status(500).json({message: err.message});
    }
}
module.exports={getAllOrder_item}