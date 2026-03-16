var mongoose = require("mongoose");
var Schema = mongoose.Schema;
var ObjectID = Schema.ObjectId;
var cart_item = new Schema({
    id:{type:ObjectID},
    cart_id:{
        type:ObjectID,
        ref:"cart",
        required:true
    },
    product_id:{
        type:ObjectID,
        ref:"product",
        required:true
    },
    size_id:{
        type:ObjectID,
        ref:"size",
        required:true
    },
    quantity:{
        type:Number,
        required:true,
        default:1
    }
});
module.exports = mongoose.model('cart_item', cart_item);