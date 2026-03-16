var mongoose = require("mongoose"); //bắt buộc
var Schema = mongoose.Schema;
var ObjectID = Schema.ObjectId;
var bill = new Schema({
    id: {type:ObjectID},
    products:[{
        product:{
            type: ObjectID,
            ref: product,
            required: true
        },
        quantity:{
            type:Number,
            required: true,
            default: 1
        },
    }],
    totalprice:{
        type:Number,
        required: true,
        default: 0
    }

});
module.exports = mongoose.model('bill', bill);