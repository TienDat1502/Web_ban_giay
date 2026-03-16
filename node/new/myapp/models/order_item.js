var mongoose = require("mongoose");
var Schema = mongoose.Schema;
var ObjectID = Schema.ObjectId;
var order_item = new Schema({
    id:{type:ObjectID},
    product_name:{
        type:String,
        required:true,
        unique:true,
        default: "no code",
    },
    size:{
        type:String,
        required:true,
        default: "0",
    },
    price:{
        type:Number,
        required:true,
        default:0,
    },
    quantity:{
        type:Number,
        required:true,
        default:0,
    }

});
module.exports = mongoose.model('order_item', order_item);