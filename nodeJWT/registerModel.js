const mongoose = require("mongoose")
mongoose.connect("mongodb://localhost:27017/register")

const registerSchema = mongoose.Schema({
    username:String,
    email:String,
    password:String,
    token:String
})

const registerModel = mongoose.model("userdata", registerSchema);
module.exports = registerModel