const mongoose = require("mongoose")
mongoose.connect("mongodb://localhost:27017/crud")

const subSchema = mongoose.Schema({
    name:String,
    email:String,
    password:String
})

const subModel = mongoose.model("subs", subSchema)
module.exports = subModel