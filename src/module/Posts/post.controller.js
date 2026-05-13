import { Router } from "express"

import { auth } from "../../common/middleware/auth.js";
import { createPost, deletePost, updatePost } from "./post.service.js";

const router = Router();

router.post("/create-post",auth,async (req, res) => {
        let result = await createPost(req.body,req.user.id)
        res.json(result)
    })

router.patch("/update-post/:postId",auth,async (req, res) => {
        let result = await updatePost(req.params.postId,req.user.id,req.body)
        res.json(result)
    }
)
router.delete("/delete-post/:postId",auth,async (req, res) => {
        let result = await deletePost(req.params.postId,req.user.id)
        res.json(result)
    }
)

export default router;