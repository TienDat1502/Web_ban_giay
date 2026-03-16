var Brand = require('../models/brand');
const getAllBrands = async function(req, res, next) {
    try{
        let data = await Brand.find();
        let brands = data.map(item => {
            return{
                id: item._id,
                name: item.name

            }
        })
        res.json(brands);
    }catch(err){
        res.status(500).json({message: err.message});
    }
}
// const createBrand = async function(req, res, next) {
//     try{
//         let {name} = req.body;
//         let newBrand = new Brand({
//             name: name
//         });
//         await newBrand.save();
//         if(!newBrand){
//             return res.status(501).json({message: 'Cannot create brand'});
//         }
//         res.status(201).json({
//             id: newBrand._id,
//             name: newBrand.name
//         });
//     }catch(err){
//         res.status(500).json({message: err.message});
//     }
// }
module.exports ={
    getAllBrands
}