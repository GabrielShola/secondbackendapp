const mongoose = require("mongoose")
const productSchema = new mongoose.Schema(
    {
        productName: {type:String, require:true},
        texture: {type:String, require:true},
        design: {type:String, require: true},
        company: {type:String, require: true},
        location: {type:String, require: true},
        price: {type:Number, require:true},
        createdBy:{type:mongoose.Schema.Types.ObjectId, ref:"user"}


    }, {timestamps: true, strict: "throw"}

)
const productModel = mongoose.model("product", productSchema)
module.exports = productModel
