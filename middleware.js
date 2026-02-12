const express = require("express")
const app = express()


const reqFillter = (req, res, next)=>{
    if(!req.query.age){
        res.send("Please Enter Your Age")
        // res.redirect("")
    }else if(req.query.age <18){
        res.send("Age Must be Greater then 18")
    }else{
        next()
    }
}


app.get("/", (req, res)=>{
    res.send("This is Home Page ")
})




app.use(reqFillter)
app.get("/about", (req, res)=>{
    res.send("This is About Page")
})

app.get("/post", (req, res)=>{
    res.send("This is Post Page")
})





app.listen(3000)