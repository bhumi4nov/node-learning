const mongoose = require("mongoose")
mongoose.connect("mongodb://localhost:27017/InsertImage")

const InsertImageSchema = mongoose.Schema({
    image:String,

})

const insertModel = mongoose.model("insertImages", InsertImageSchema)
module.exports = insertModel