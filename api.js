const express = require("express")
const path = require("path")
const cors = require("cors")
const crudModel = require("./crudmodel")
const subModel = require("./subs")
const app = express()

app.set("view engine", "ejs")
app.use(cors())
app.use(express.urlencoded({extended:false}))


app.get("/api/data", async(req, res)=>{
 const data = await crudModel.find()
 res.json(data)

})

app.listen(3000)