import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import {createServer} from "node:http";
import {Server} from "socket.io";
import userroutes from "./routes/routes.js";
import { connectToSocket } from "./controllers/socket.controllers.js";
const app = express();
const server = createServer(app);
const io = connectToSocket(server);
app.get("/",(req,res)=>{
    res.json({"message":"basePage"});
})
app.use(cors({origin :'http://localhost:5173'}))
app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use("/",userroutes);
const start = async ()=>{
    app.set("mongo_user");
    try{const connectionDb = await mongoose.connect("mongodb+srv://sasireekchowdary_db_user:JUx2cwGfZiOOYmfI@cluster0.avjuuzm.mongodb.net/?appName=Cluster0");
        console.log(`Connection established to DB`);
    }
    catch(error){console.log(`connection failed to establish to DB due to ${error} `
    );}

    const PORT = 8080;
    server.listen(PORT,()=>{
        console.log(`app is listening at port ${PORT}`);
    })
}
start();