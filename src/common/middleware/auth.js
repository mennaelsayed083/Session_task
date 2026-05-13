import jwt from "jsonwebtoken";
import { env } from "../../../config/env.service.js";

export const auth = (req, res, next) => {
    let { authorization } = req.headers
    if (!authorization) {
        return res.json({message: "token required" })
    }
    let decodedData = jwt.verify(authorization,env.JWT_SECRET)
req.user = decodedData
    next()
}