import express from "express";
import {MongoClient , ObjectId} from "mongodb";
import path from "path"
const app =express();

const client =new MongoClient("mongodb://localhost:27017");

const absPath = path.resolve("./")

app.use(express.urlencoded({extended: true}));
//app.use(express.json())
//app.get("/",async (req,res)=>{
//    await client.connect();
//    const db = client.db("db1");
//    const collection = db.collection("user")
//    const data = await collection.find().toArray();
//    console.log(data)
//    let show_detail = `<html> <head> <link rel="stylesheet" href="style.css"></head> <body><table> <thead> <tr> <th> Name</th> <th> Email</th> <th> Phone</th> </tr> </thead> <tbody> `;
//    data.forEach((user) => {
//        show_detail += `<tr> <td> ${user.name} </td> <td> ${user.email} </td><td> ${user.phone} </td> </tr>`
//    })
//    show_detail += "</tbody> </table> </body> </html>"
//    res.send(show_detail)
//})

client.connect().then((connection) => {
    const db = client.db("db1");
    const collection = db.collection("user");
    app.get("/",async (req,res)=>{
        let data = await collection.find().toArray()
        let show_detail = `<html> <head> <link rel="stylesheet" href="style.css"></head> <body><table> <thead> <tr> <th> Name</th> <th> Email</th> <th> Phone</th>  <th> Action </th></tr> </thead> <tbody> `;
            data.forEach((user) => {
                const link = "/delete/"+user._id
                const updat = "/user/"+user._id
                show_detail += `<tr> <td> ${user.name} </td> <td> ${user.email} </td><td> ${user.phone} </td> <td><a href=${link}> <button>Delete</button></a> <a href=${updat}> <button>Update</button></a> </td></tr>`
            })
            show_detail += "</tbody> </table> </body> </html>"
            res.send(show_detail)
    })

    app.get("/form",(req,res)=>{
        res.sendFile(absPath+"/index.html")
    })

    app.post("/submit", async (req,res)=>{
        await collection.insertOne(req.body)
        res.send(`Form Submitted ${req.body.name}`)
    })

    app.get("/delete/:id",async (req,res)=>{
        const result = await collection.deleteOne({_id: new ObjectId(req.params.id)})
        if(result) return res.redirect("/")
        res.send("Delete form ", req.params.id)
    })


    app.get("/user/:id",async (req,res)=>{
        const user = await collection.findOne({_id: new ObjectId(req.params.id)})
        const form = `
    <html>
    <body>
      <h2>Update User</h2>
      <form method="post"  action="/update/${user._id}">
        <input type="text" name="name" value="${user.name}" required /><br><br>
        <input type="email" name="email" value="${user.email}" required /><br><br>
        <input type="text" name="phone" value="${user.phone}" required /><br><br>
        <button type="submit">Update</button>
      </form>
    </body>
    </html>
    `;
    res.send(form);
    })

    app.post("/update/:id", async (req, res) => {
        const result = await collection.updateOne(
            { _id: new ObjectId(req.params.id) },
            {
                $set: {
                    name: req.body.name,
                    email: req.body.email,
                    phone: req.body.phone
                }
            }
        );

        if (result.modifiedCount > 0) {
            return res.redirect("/");
        }

        res.send("Update failed");
    });
    app.use(express.static(absPath))

})







app.listen(3300)