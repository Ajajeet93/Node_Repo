import express from "express"
import {MongoClient} from "mongodb";

const app = express();


const dbname = "db1"
const url = "mongodb://localhost:27017"
const client = new MongoClient(url)

async function dbconnection(){
    console.log("Connection Start")
    await client.connect();
    console.log("Connection...")
    const db = client.db(dbname)
    console.log("DB connected")
    const collection = db.collection("user");
    const data =await collection.find().toArray()
    console.log(data)
}


dbconnection()

app.get("/",(req,res)=>{
    res.send("fetching data")
})

app.listen(3300)