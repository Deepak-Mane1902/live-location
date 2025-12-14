const express = require('express');
const app = express();
const path = require('path');

//socket io setup 
const http  = require('http');
const socketio = require('socket.io');
const server = http.createServer(app);
const io = socketio(server);

io.on("connection",function (socket){
     socket.on("send-location",function(data){
          io.emit("receive-location",{id:socket.id, ...data})
     })
     socket.on("disconnect",function(){
          io.emit("user-disconnect",socket.id)
     })
})


//ejs setup
app.set("view engine","ejs");
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));


app.get('/',(req,res)=>{
     res.render("index")
});

server.listen(3000)