var mongoose = require("mongoose");
var Schema = mongoose.Schema;
var ObjectID = Schema.ObjectId;
var discount = new Schema({
    id:{type:ObjectID},
    code:{
        type:String,
        required:true,
        unique:true,
        default: "no code",
    },
    type:{
        type:String,
        required:true,
        default: "percent", // percent || amount
    },
    value:{
        type:Number,
        required:true,
        default:0,
    },
    expires_at:{
        type:Date,
        required:true,
    }
});
module.exports = mongoose.model('discount', discount);