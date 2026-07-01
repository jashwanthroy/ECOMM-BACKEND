const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    title:{
        type: String,
        required:[true,"Title is Required"],
        minlength: 3
    },
    description:{
        type: String,
        required:[true,"Description is Required"]
    },
    price:{
        type: Number,
        required: true,
        min: 0
    },
    stock:{
        type: Number,
        min: 0
    },
    category:{
        type: String,
        required: true
    },
    images:[{
        url:{
            type:String,
            required:true
        },
        alt:{
            type:String,
            default:"Product Image"
        }
    }]
},{timestamps: true})

module.exports = mongoose.model("Product",productSchema)