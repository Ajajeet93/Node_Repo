import express from "express";
import path from "path";
import mongoose from "mongoose";
const app = express()
await mongoose.connect("mongodb://localhost:27017/db1");
const schema = mongoose.Schema({
    name: String,
    phone: Number,
    email: String
})

const model = mongoose.model("users",schema);
app.use(express.json())
app.get("/",async (req,res)=>{
    const data = await model.find();
    console.log(data);
    res.send(data)
})

app.get("/user/:id", async (req, res) => {
    try {
      const user = await model.findById(req.params.id);

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json(user);
    } catch (error) {
      res.status(400).json({ message: "Invalid ID format" });
    }
  });


app.listen(3300)