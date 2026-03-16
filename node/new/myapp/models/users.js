var mongoose = require("mongoose"); //bắt buộc
var Schema = mongoose.Schema;
var ObjectID = Schema.ObjectId;
var user = new Schema({
    // id:{type:ObjectID}, 
    full_name: {
        type:String,
        required:true,
        unique:true,
        default: "no name",
    },
    email: {
        type:String,
        required:true,
        unique:true,
        default: "no email",
    },
    password:{
        type:String,
        required:true,
        unique:true,
        default: "no password",
    },
    phone:{
        type:String,
        required:true,
    },
    address:{
        type:String,
        required:true,
        default: "no address",
    },
    role:{
        type:String,
        required:true,
        enum:['admin', 'user'],
        default: 'user',
    },
    create_at:{
        type:Date,
        default: Date.now,
    }
    
});
module.exports = mongoose.model('user', user); 