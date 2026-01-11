import express from "express";
import path from "path";
import cookie_session from "cookie-session"

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.use(cookie_session({
    name: "user_data",
    keys: ["AjeetSecretKey"],
    maxAge: 1000*60*60
}))

const abspath = path.resolve("./")

app.get("/",(req,res)=>{
    res.sendFile(abspath+"/index.html");
})

app.post("/submit", (req,res)=>{
    const data = req.body

    req.session.user_data = data
    res.send(`Session Set for user <a href="/user_data">click <a/> to view`)
})

app.get("/user_data", (req,res)=>{
//
if (!req.session.user_data) {
    return res.send("No session data found. Please submit the form first.");
}
const {name,age,phone,password,email} = req.session.user_data
    res.send(`hello  ${name}  ${age} ${email} ${password} ${phone}`)
})

app.get("/delete", (req,res)=>{
    req.session = null;
    res.redirect("/")
})

app.listen(3300)