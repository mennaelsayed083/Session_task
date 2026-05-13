import express from 'express'
import { env } from '../config/env.service.js'
import { dbconnection } from './database/connection.js'
import userRouter from '../src/module/Users/user.controller.js'
import postRouter from '../src/module/Posts/post.controller.js'

export const bootstrap=async()=>{
    const app=express()
   await dbconnection()
    app.use(express.json())
   app.use('/users',userRouter)
   app.use("/posts", postRouter)



    app.listen(env.PORT,()=>{
        console.log("server is running")
    })
}