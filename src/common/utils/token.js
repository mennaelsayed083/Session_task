import jwt from "jsonwebtoken";
import { env } from "../../../config/env.service.js";

export const generateToken = (payload) => {
    let token = jwt.sign(payload,env.JWT_SECRET)

    return token
}