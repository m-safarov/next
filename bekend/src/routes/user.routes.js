import { Router } from "express"
import {
  addUser,
  editUser,
  editUserStatus,
  getAllUsers,
  getOneUser,
  removeUser,
} from "../controllers/user.controller.js"

const router = Router()

router.get("/", getAllUsers)
router.post("/", addUser)
router.get("/:id", getOneUser)
router.put("/:id", editUser)
router.delete("/:id", removeUser)
router.patch("/:id/status", editUserStatus)


export default router
