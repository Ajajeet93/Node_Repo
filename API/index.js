import express from "express";
import Userdata from "./file.json" with {type: "json"};


const app = express();

app.get("/", (req, res) => {
    const data = Userdata;
    res.send("User Data")
})


app.get("/user/:id", (req, res) => {
    const id = req.params.id;
    const d = Userdata;
    const user = d.filter((da) => da.id == id);
    res.send(user)
})

app.listen(3300)