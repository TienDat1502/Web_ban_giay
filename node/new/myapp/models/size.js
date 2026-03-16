const { raw } = require("express");
var mongoose = require("mongoose"); //bắt buộc
var Schema = mongoose.Schema;
var ObjectID = Schema.ObjectId;
var size = new Schema({
    id:{type:ObjectID}, 
    size:{
        type:String,
        required:true,
        unique:true,
        default: "0",
    }
});
module.exports = mongoose.model('size', size);