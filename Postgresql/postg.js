import {Client} from "pg"
import express from "express";
import path from "path"
import users_data from "./users.json" with {type : "json"}
const app = express();

app.use(express.json())
app.use(express.urlencoded({extended: true}))
const abspath = path.resolve("./")

const conn = new Client({
    host: "localhost",
    user: "postgres",
    password: "Ajeet",
    database: "db1",
    port: 5432
})

conn.connect().then(()=> {console.log("DB Connected")})


async function CreateTable(){
    const q = "CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, name VARCHAR(100), phone BIGINT, email VARCHAR(100))";
    await conn.query(q)
}

app.get("/users/data" ,(req,res)=>{

    let d = "";
    users_data.forEach((data)=> {d+=data.id})
    res.send(d)
})

app.get("/", (req,res)=>{
    res.send("Start")
})

app.get("/form", (req,res)=>{
    res.sendFile(abspath+"/index.html")
})


app.post("/submit", async (req,res)=>{
    const {name,phone, email}= req.body
    try{
        await CreateTable();
        const q = `INSERT INTO users (name,phone,email) VALUES ($1, $2, $3)`
        await conn.query(q,[name,phone,email])
        res.send("Data Inserted Successfully")
    }
    catch(err){
        res.status(500).send("Some Error Occurred");
    }
})


app.get("/users", async (req,res)=>{
    try{
        const q = "SELECT * FROM users";
        const d = await conn.query(q);
        let show_detail = `<html> <head> <link rel="stylesheet" href="style.css"></head> <body><table> <thead> <tr> <th> Name</th> <th> Email</th> <th> Phone</th>  <th> Action </th></tr> </thead> <tbody> `;
        d.rows.forEach((user) => {
            const link = "/delete/"+user.id
            const updat = "/update/"+user.id
            show_detail += `<tr> <td> ${user.name} </td> <td> ${user.email} </td><td> ${user.phone} </td> <td><a href=${link}> <button>Delete</button></a> <a href=${updat}> <button>Update</button></a> </td></tr>`
        })
        show_detail += "</tbody> </table> </body> </html>"
        res.send(show_detail);
    }
    catch(err){
        res.send("Some Error Occur")
    }
})


app.get("/update/:id", async (req,res)=>{
    const id = req.params.id;

    try{
        const q = `select * from users where id=$1`
        const d =await conn.query(q,[id]);
        if(d.rows.length <=0) res.send("User Not Exists")

        const data = d.rows[0]
        console.log(data)
        const route = "/update/"+data.id
        const detail = `
        <h1>Update Detail</h1>
        <form action=${route} method="post">
            <label for="username">User Name</label>
            <input type="text" id="username" name="name" value=${data.name} placeholder=Enter your username">
            <br>
            <label for="phone">Contact Number</label>
            <input type="number" id="phone" name="phone" value=${data.phone} placeholder="Enter your Contact Number">
            <br>
            <label for="email">Email</label>
            <input type="email" id="email" name="email" value=${data.email} placeholder="Enter your Email">
            <br>
            <button type="submit">Submit</button>
        </form>
        `
        res.send(detail)
    }
    catch(err){
        res.send("error occured")
    }
})


app.post("/update/:id", async(req,res)=>{
    const {name,phone,email} = req.body
    const id = req.params.i
    try{
        const q = "UPDATE users SET name=$1, phone=$2, email=$3 WHERE id=$4"
        await conn.query(q,[name,phone,email,id])
        res.send("Data Updated Successfully")
    }
    catch(err){
        res.status(500).send("error occured")
    }
    res.send(`${id} ${name} ${phone} ${email}`)
})

app.get("/delete/:id", async (req,res)=>{
    const id = req.params.id
    try{
        const q = "delete from users where id=$1"
        await conn.query(q,[id])
        res.send("User Deleted Successfully")
    }
    catch(err){
        res.send("Some error occured")
    }
})

app.use(express.static(abspath))


app.listen(3300)