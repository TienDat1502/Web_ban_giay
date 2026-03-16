
var Size = require('../models/size');
const getAllSizes = async function(req, res, next) {
    try{
        let data = await Size.find();
        let sizes = data.map(item => {
            return{
                id: item._id,
                size: item.size
        }})
        res.json(sizes);
    }catch(err){
        res.status(500).json({message: err.message});
    }
}

module.exports ={
    getAllSizes
}