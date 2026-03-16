var mongoose = require("mongoose"); //bắt buộc
var Schema = mongoose.Schema;
var ObjectID = Schema.ObjectId;
var brand = new Schema({
    id:{type:ObjectID}, 
    name:{
        type:String,
        required:true,
        unique:true,
        default: "no name",
    }
});
module.exports = mongoose.model('brand', brand);