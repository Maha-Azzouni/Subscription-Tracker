console.log("mongodb file loaded");
import mongoose from "mongoose";

import { DB_URI, NODE_ENV } from "../config/env.js";

if (!DB_URI) {
  throw new Error("Please provide a valid MongoDB connection string in the environment variables inside .env.<development/production>.local.");
}

const connectToDatabase = async () => {
  try {
    await mongoose.connect(DB_URI);

    console.log(`Connected to MongoDB successfully in ${NODE_ENV} environment.`);
  }
    catch (error) { 
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
     }
}; 

export default connectToDatabase;