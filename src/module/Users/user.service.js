import { compareHash, generateHash } from "../../common/utils/generateHash.js";
import { generateToken } from "../../common/utils/token.js";
import { UserModel } from "../../database/model/user.model.js"

export const addUser = async (data) => {
    let { name, email, password } = data
    let hashedPassword = await generateHash(password);
    let user = await UserModel.create({name,email,password: hashedPassword})

    return {message: "user added successfully",user}
}

export const login = async (data) => {
    let { email, password } = data
    let user = await UserModel.findOne({ email })
    if (!user) {
        return {message: "invalid email or password"}
    }

    let isMatched = await compareHash(password,user.password)

    if (!isMatched) {
        return {message: "invalid email or password"}
    }
    let token = generateToken({id: user._id,email: user.email})
    return { message: "login success",token}
}
export const updateUser = async (id, data) => {
    let updatedUser =await UserModel.findByIdAndUpdate(id,data,{ new: true })
    return {message: "updated successfully",updatedUser}
}
export const deleteUser = async (id) => {
    await UserModel.findByIdAndDelete(id)
    return { message: "deleted successfully"}
}