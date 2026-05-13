import { PostModel } from "../../database/model/post.model.js"

export const createPost = async (data, userId) => {
    let { title, content } = data
    let post = await PostModel.create({title,content,userId})

    return {message: "post created successfully",post}
}

export const updatePost = async (postId,userId,data) => {
    let post = await PostModel.findOneAndUpdate({_id: postId,userId: userId},data,{new: true})
    if (!post) {
        return {message: "post not found or unauthorized"}
    }
    return {message: "post updated successfully",post}
}
export const deletePost = async (postId,userId) => {
    let post = await PostModel.findOneAndDelete({_id: postId,userId: userId})

    if (!post) {
        return { message: "post not found or unauthorized"}
    }
    return {message: "post deleted successfully"}
}