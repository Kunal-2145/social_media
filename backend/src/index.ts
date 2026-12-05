import express from "express";
import dotenv from "dotenv";
import {connectDB} from "./config/db"

dotenv.config();

const PORT = Number(process.env.PORT ?? 3000);

const app=express();

app.listen(PORT,async()=>{
  try{
    await connectDB();
    console.log("database connected successfully")
    console.log(`Server is running on port ${PORT}`);
  }catch(error){
    console.error("Error connecting to the database:", error);
    process.exit(1); // Exit the process with an error code
  }
})