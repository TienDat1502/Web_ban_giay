const { raw } = require("express");
var mongoose = require("mongoose"); //bắt buộc
var Schema = mongoose.Schema;
var ObjectID = Schema.ObjectId;
var review = new Schema({
    id:{type:ObjectID}, 
    user_email:{
        type:String,
        required:true,
        default: "no email",
    },
    product_name:{
        type:String,
        required:true,
        default: "no name",
    },
    rating:{
        type:Number,
        required:true,
        default:0,
    },
    comment:{
        type:String,
        required:true,
        default: "no comment",
    },
    created_at:{
        type:Date,
        default: Date.now,
    }
});
module.exports = mongoose.model('review', review);