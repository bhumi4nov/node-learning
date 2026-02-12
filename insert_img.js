const express = require("express")
const path = require("path")
const multer = require("multer")
const insertModel = require("./insertImgModel")
const app = express()

const upload = multer({
    storage:multer.diskStorage({
        destination:function(req, file, cb){
            cb(null, "uploads")
        },
        filename:function(req, file, cb){
            cb(null, file.fieldname + "-"+ Date.now() + ".jpg")
        }
    })
}).single("image")



app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }))
app.use("/uploads", express.static("uploads"))


z
app.get("/", (req, res)=>{
    res.render("insert_image");
})


app.post("/insert", upload, async (req, res)=>{
 await insertModel.insertOne({
    image:req.file ? req.file.filename :""
 })

 res.send("Data Sent")
})



app.get("/select",async(req, res)=>{
    const data = await insertModel.find();
    res.render("select", {data:data})
})


app.get("/edit/:id", async (req, res)=>{
    const data = await insertModel.findById(req.params.id);
    res.render("image_edit", {data:data})

})


app.post("/update/:id", upload, async (req, res)=>{
 await insertModel.updateOne({_id:req.params.id}, {
    $set:{
        image:req.file ? req.file.filename :""
    }
 })

 res.redirect("/select")
})





app.listen(3001, () => {
    console.log("Server Conected");

})