import { Router } from "express"
import {
  addTodo,
  editTodo,
  getAllTodos,
  getOneTodo,
  removeTodo,
} from "../controllers/todo.controller.js"

const router = Router()

router.get("/", getAllTodos)
router.get("/:id", getOneTodo)
router.post("/", addTodo)
router.put("/:id", editTodo)
router.delete("/:id", removeTodo)

export default router
