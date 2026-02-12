const express = require("express")
const jwt = require("jsonwebtoken")
const bodyParser = require("body-parser")
const bcrypt = require("bcryptjs")
const path = require("path")
const cookie = require("cookie-parser")
const registerModel = require("./registerModel")
const app = express()

async function hashPassword(userPassword) {
    return bcrypt.hash(userPassword, 10)

}

async function ComparePass(userPassword, hashPassword) {
    return bcrypt.compare(userPassword, hashPassword)
}



app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: false }))
app.use(cookie())
app.get("/register", (req, res) => {
    res.render("register")
})

app.post("/userregister", async (req, res) => {
    const check = await registerModel.findOne({ email: req.body.email })
    if (check) {
        res.send("Email Already Exist")
    } else {

        const token = jwt.sign({ email: req.body.email }, "qwertyuiopasdfghjklzxcvbnmmnbvcxzlkjhgfdsertyuiop")

        res.cookie("jwt", token, {
            maxAge: 600000,
            httpOnly: true
        })

        await registerModel.insertOne({
            username: req.body.username,
            email: req.body.email,
            password: await hashPassword(req.body.password),
            token: token
        })
        // res.send("User register")
        res.redirect("/login")
    }
})



// Login Page 
app.get("/login", (req, res) => {
    res.render("login")
})

app.post("/userlogin", async (req, res) => {
    const { email, password } = req.body
    const checkEmail = await registerModel.findOne({ email:req.body.email })
    console.log(checkEmail)
    if (!checkEmail) {
        res.send("Invalid Email Address !")
    }
 
    const compare = await ComparePass(password, checkEmail.password)

    if(!compare){
        res.send("Password not Match ")
    }else{
          res.cookie("jwt", checkEmail.token, {
            maxAge: 60000,
            httpOnly: true
        })
        // res.send("User Login")
        res.render("dashboard", {name:checkEmail.username})
    }

})


app.get("/logout", (req, res)=>{
    res.clearCookie("jwt")
    res.redirect("/login")
})






app.listen(3000, () => {
    console.log("Server Conected")
})