import { Router } from "express";
import {addUser,login,updateUser,deleteUser} from "./user.service.js";

import { auth } from "../../common/middleware/auth.js";

const router = Router()

router.post('/signup', async (req, res) => {
    let addedUser = await addUser(req.body)
    res.json(addedUser)
})

router.post('/login', async (req, res) => {
    let loggedUser = await login(req.body);
    res.json(loggedUser)
})

router.patch('/update-user',auth,async (req, res) => {
        let updatedUser =await updateUser(req.user.id, req.body)
                res.json(updatedUser)
    })
router.delete('/delete-user',auth,async (req, res) => {
        let deletedUser =await deleteUser(req.user.id)
         res.json(deletedUser)
    })
export default router