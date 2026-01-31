import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import morgan from "morgan";
import routes from "./routes/index.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "PUT", "POST", "DELETE"],
    allowedHeaders: ["content-Type", "Authorization"],
  })
);

app.use(morgan("dev")); //enables logging
// useful for debugging and monitoring server activity in development

// db connection

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("DB connected successfully."))
  .catch((err)=>{
    console.log("Error in connecting to DB" , err);
  });


app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/", async (req, res) => {
  res.send("hi");
});

// http:localhost:5000/api-v1/auth
app.use("/api-v1",routes);

// error middleware

app.use((err, req, res, next) => {
  console.log(err.stack);
  res.status(500).json({ message: "Internal Server Error" });
});

// not found middleware

app.use((req, res) => {
  res.status(404).json({
    message: "Not Found",
  });
});

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
