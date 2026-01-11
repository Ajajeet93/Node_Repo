import express from "express"
import http from "http";
import path from "path"
import {Server} from "socket.io"

const app = express();
const server = http.createServer(app)
const absPath = path.resolve("./public")

const io = new Server(server);

io.on("connection", (socket)=>{
    console.log("Socket Connectet",socket.id)
    socket.on("user-msg",(user_msg)=>{
        console.log('User Message', user_msg)
        socket.broadcast.emit("msg",user_msg)   // Send msg everyone except itself
        socket.emit("msg",user_msg)   // send msg to itself
        io.emit("msg",user_msg)     // send msg everyone
    })

    socket.on("disconnect", () => {
        console.log("Client disconnected",socket.id);
      });
})


app.get("/",(req,res)=>{
    res.sendFile(absPath+"/index.html")
})


server.listen(3300)
