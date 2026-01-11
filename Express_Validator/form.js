import express from "express"
import {body, param, query , validationResult} from "express-validator";
import path from "path";
const app = express()

const abspath = path.resolve("./")
app.use(express.urlencoded({extended: true}))
app.get("/",(req,res)=>{
    res.sendFile(abspath+"/index.html")
})

app.post("/submit",[
        body("name").notEmpty().withMessage("Name not mentioned"),
        body("email").isEmail().withMessage("Email is not valid"),
        body("phone").isMobilePhone().withMessage("Invalid Number"),
        body("password").isLength({min: 8}).withMessage("Password Length Must be greater then 8 Character"),
        body("age").custom( value => {
            if(value<18) throw new Error("Must be 18+");
            return true
        }),
        body("name").custom(val => {
            if(val.length < 5) throw new Error("Min Length of Name is Greater then 5")
            if(val.length > 10) throw new Error("max length of name is 10");
            
            return true
        })
    ],(req,res)=>{
    const result = validationResult(req)
        if(!result.isEmpty()) {
            console.log(result.errors)
            let er = "";
            result.errors.forEach((error)=> er+=`<li>${error.msg}</li>`)
            res.status(500).send(er);
        }
        res.send("Form Submitted successfully")
})







app.listen(3300)