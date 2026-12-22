import { pool } from "../utils/db.js"

// 1. get all
export async function getTodos() {
  const { rows } = await pool.query("SELECT * FROM todos ORDER BY id")
  return rows
}

// 2. get one
export async function getTodoById(id) {
  const { rows } = await pool.query("SELECT * FROM todos WHERE id = $1", [id])
  return rows[0]
}

// 3. post
export async function createTodo(data) {
  const { rows } = await pool.query(
    "INSERT INTO todos (title, status) VALUES ($1, $2) RETURNING *",
    [data.title, data.status ?? false]
  )
  return rows[0]
}

// 4. edit
export async function updateTodo(id, data) {
  const { rows } = await pool.query(
    "UPDATE todos SET title = $1, status = $2 WHERE id = $3 RETURNING *",
    [data.title, data.status ?? false, id]
  )
  return rows[0]
}

// 5. delete
export async function deleteTodo(id) {
  const { rows } = await pool.query("DELETE FROM todos WHERE id = $1 RETURNING *", [id])
  return rows[0]
}
