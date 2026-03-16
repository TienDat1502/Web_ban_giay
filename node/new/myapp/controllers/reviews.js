
var Review = require('../models/review');
const getAllReviews = async function(req, res, next) {
    try{
        let data = await Review.find();
        let reviews = data.map(item => {
            return{
                id: item._id,
                user_email: item.user_email,
                product_name: item.product_name,
                rating: item.rating,
                comment: item.comment,
                created_at: item.created_at
        }})
        res.json(reviews);
    }catch(err){
        res.status(500).json({message: err.message});
    }
}

module.exports ={
    getAllReviews
}