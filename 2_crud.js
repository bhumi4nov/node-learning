const express = require("express")
const crudModel = require("./crudmodel")
const app = express()


app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: false }))


// Show Insert Form 
app.get("/", (req, res) => {
    res.render("insert")
})



// Insert Code / Create Data 
app.post("/insert", async (req, res) => {
    await crudModel.insertOne({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
    })
    // res.send("Data Sent")
    res.redirect("/select")
})

// select code

app.get("/select", async (req, res) => {
    let data = await crudModel.find()
    // res.send(data);
    // res.json(data)
    res.render("select", { data: data })
})


// delete Code 
app.get("/delete/:id", async (req, res) => {
    await crudModel.findByIdAndDelete(req.params.id)
    res.redirect("/select")
})


// edit 

app.get("/edit/:id", async (req, res) => {
    let data = await crudModel.findById(req.params.id)
    res.render("edit", { data: data })
})

// Upadte
app.post("/update/:id", async (req, res) => {
    // await crudModel.updateOne(
    //     { _id: req.params.id }, {
    //     $set: {
    //         name: req.body.name,
    //         email: req.body.email,
    //         password: req.body.password,
    //     }
    // }
    // )


    await crudModel.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/select");
})









let port = 3001
app.listen(port, () => {
    console.log(`http://localhost:${port}/`)
})