"use server"

import axios from "axios"
import { refresh } from "next/cache"

const api = process.env.TODOS_API_URL ?? "http://localhost:5000/api/todos"

export type Todo = {
  id: number
  title: string
  status: boolean
  created_at: string
}

export async function getTodos() {
  try {
    const { data } = await axios.get<Todo[]>(api, { timeout: 3000 })
    return data
  } catch {
    return null
  }
}

export async function getTodoById(id: number) {
  try {
    const { data } = await axios.get<Todo>(`${api}/${id}`, { timeout: 3000 })
    return data
  } catch {
    return null
  }
}

export async function postTodo(formData: FormData) {
  await axios.post(api, {
    title: formData.get("title"),
    status: formData.get("status") === "true",
  }, { timeout: 3000 })
  refresh()
}

export async function editTodo(id: number, formData: FormData) {
  await axios.put(`${api}/${id}`, {
    title: formData.get("title"),
    status: formData.get("status") === "true",
  }, { timeout: 3000 })
  refresh()
}

export async function deleteTodo(id: number) {
  await axios.delete(`${api}/${id}`, { timeout: 3000 })
  refresh()
}
