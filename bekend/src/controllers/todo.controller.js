import {
  createTodo,
  deleteTodo,
  getTodoById,
  getTodos,
  updateTodo,
} from "../services/todo.service.js"
import { validateTodo } from "../utils/validateTodo.js"

export async function getAllTodos(req, res) {
  try {
    const todos = await getTodos()
    res.status(200).json(todos)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export async function getOneTodo(req, res) {
  try {
    const { id } = req.params

    const todo = await getTodoById(id)

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" })
    }

    res.status(200).json(todo)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export async function addTodo(req, res) {
  try {
    const error = validateTodo(req.body)

    if (error) {
      return res.status(400).json({ message: error })
    }

    const newTodo = await createTodo(req.body)

    res.status(201).json(newTodo)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export async function editTodo(req, res) {
  try {
    const { id } = req.params

    const error = validateTodo(req.body)

    if (error) {
      return res.status(400).json({ message: error })
    }

    const todo = await updateTodo(id, req.body)

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" })
    }

    res.status(200).json(todo)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export async function removeTodo(req, res) {
  try {
    const { id } = req.params

    const todo = await deleteTodo(id)

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" })
    }

    res.status(204).send()
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
