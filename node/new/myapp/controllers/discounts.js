var Discount = require('../models/discount');
const getAllDiscount = async function(req, res, next) {
    try{
        let data = await Discount.find();
        let discount = data.map(item =>{
            return{
                id: item._id,
                code: item.code,
                type: item.type,
                value: item.value,
                expires_at: item.expires_at
            }
        })
        res.json(discount)
    }catch(err){
        res.status(500).json({message: err.message});
    }
}
module.exports={getAllDiscount}