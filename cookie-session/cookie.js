import express from "express";
import cookie from "cookie-parser"
import path from "path"
const app = express()

const abspath = path.resolve("./");
app.use(cookie())   
app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.get("/", (req,res)=>{
    res.sendFile(abspath+"/index.html")
})

app.post("/submit", (req,res)=>{
    const data = req.body
//    console.log(req.body)
    res.cookie("user_data", data, {maxAge: 1000*60*60})
    res.send(`Cookie Set for user <a href="/user_data">click <a/> to view`)
})

app.get("/user_data", (req,res)=>{
    const {name,age,phone,password,email} = req.cookies.user_data
    res.send(`hello ${name}  ${age} ${email} ${password} ${phone}`)
})








app.listen(3300)