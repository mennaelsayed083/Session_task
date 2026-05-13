import mongoose from "mongoose";
import { env } from "../../config/env.service.js";

export const dbconnection=()=>{
    mongoose.connect(env.DB_URL).then(()=>{
        console.log("database is connected")
    }).catch((err)=>{
        console.log("failed to connect database",err)
    })
    }
