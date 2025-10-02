
const express = require("express")
const userrouter = express.Router()
const { userSignup, userLogin, verifytoken, verifyemail, UpdateProfile, UploadProduct } = require("../controller/user.controller")
const authtoken = require("../middleware/sesssionservice")
const validatepayload = require("../middleware/Validator")
const validationaSchema = require("../middleware/user.validation")


userrouter.post("/signup", validatepayload(validationaSchema), userSignup)
userrouter.post("/login", userLogin)
userrouter.get("/verify/token", verifytoken)
userrouter.get("/verify/email/:email", verifyemail)
userrouter.patch("/upload/profile", authtoken, UpdateProfile)
userrouter.post("/uploadProduct", UploadProduct)



module.exports = userrouter
