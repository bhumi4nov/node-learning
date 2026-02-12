const mongoose = require("mongoose")
mongoose.connect("mongodb://localhost:27017/crud")

const crudSchema = mongoose.Schema({
    name:String,
    email:String,
    password:String
})

const crudModel = mongoose.model("studatas", crudSchema)
module.exports = crudModel