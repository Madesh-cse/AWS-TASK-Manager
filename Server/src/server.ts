
import dotenv from "dotenv";
dotenv.config();

import dns from "dns"
dns.setServers(["1.1.1.1","8.8.8.8"])

import app from "./app";
import { connectMongoDB} from "./Config/connection";

const PORT = process.env.PORT || 5000;

const startServer = async ()=>{
    await connectMongoDB();
    app.listen(PORT, ()=>{
        console.log(`Server is running on port ${PORT}`);
    })
}

startServer();