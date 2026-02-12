const express = require("express")
const app = express()


app.set("view engine", "ejs")


app.get("/", (req, res)=>{
    res.send("Hello Node js ")
})

app.get("/about", (req, res)=>{
    // res.send("<h1>About Page </h1>")
    res.render("about")
})

app.get("/users/:id/name/:name", (req, res)=>{
    // res.send(req.params.id)
    res.send(req.params)
})
app.get("/search", (req, res)=>{
    res.send(req.query)
})

app.get("/home", (req, res)=>{
    const data = [
        {name:"Deepanshu", age:19, course:"PHP"},
        {name:"shubham", age:20, course:"Node"},
        {name:"Amit", age:21, course:"Python"},
    ]
    res.render("home", {data:data})
})



let port = 3000
app.listen(port, ()=>{
    console.log(`http://localhost:${port}/`)
})