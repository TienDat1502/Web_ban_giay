var mongoose = require("mongoose");
var Schema = mongoose.Schema;
var ObjectID = Schema.ObjectId;
var cart = new Schema({
    id:{type:ObjectID},
    user_email:{
        type:String,
        required:true,
    },
    created_at:{
        type:Date,
        default: Date.now,
    }
});
module.exports = mongoose.model('cart', cart);