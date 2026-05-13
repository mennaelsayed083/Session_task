import dotenv from "dotenv";
import path from 'path'


dotenv.config({path:path.resolve("./config/.env")})
const PORT= process.env.PORT
const DB_URL= process.env.DB_URL
const JWT_SECRET= process.env.JWT_SECRET
export const env={
    PORT,DB_URL,JWT_SECRET
}
