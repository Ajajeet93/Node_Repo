import express from "express";
import path from "path";
import session from "express-session"

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.use(session({
    secret: "Ajeet",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 // 1 hour
    }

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
    req.session.destroy((err)=> {
        if(err) return res.send("Session not destroyed")
        res.clearCookie("connect.sid");
        res.redirect("/")
    })
})

app.listen(3300)