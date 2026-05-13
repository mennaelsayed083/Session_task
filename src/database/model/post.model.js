import mongoose from "mongoose";

const PostSchema=mongoose.Schema({
    title:{
        type:String,
        required: true
    },
    content:{
        type:String,
        required: true,
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"user"
    }
    
},{timestamps:true})

export const PostModel =mongoose.model("post",PostSchema)