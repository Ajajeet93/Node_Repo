import express from "express"
import mongoose from "mongoose"
const app = express()

const schema = mongoose.Schema(
    {
        name: String,
        phone: Number,
        email: String
    }
)

const model = mongoose.model("users",schema);

console.log("Connection Start")
await mongoose.connect("mongodb://localhost:27017/db1");
console.log("Connection")


app.get("/", async (req,res)=>{
    const data = await model.find();

    res.send(data)
})


app.listen(3300)