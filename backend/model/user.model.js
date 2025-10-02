const mongoose = require('mongoose')

const userschema = mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profilepicture: { type: String },
    verified: { type: Boolean, default: false }
})

const productSchema = mongoose.Schema({
    productName: { type: String, required: true },
    price: { type: Number, required: true },  
    productPic: { type: String }
})

const usermodel = mongoose.model("users_collection", userschema)
const ProductModel = mongoose.model("products_collection", productSchema)

module.exports = { usermodel, ProductModel }