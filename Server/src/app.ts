import express from "express";
import cors from "cors";
import authRoutes from "./Routes/authRoutes";
import taskRoutes from "./Routes/taskRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req,res)=>{
    res.send("Hello World");
})

export default app;