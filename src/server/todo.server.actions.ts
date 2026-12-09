"use server"
import axios from "axios"
import { revalidatePath } from "next/cache"

const apiTodo = "https://to-dos-api.softclub.tj/api/todos"
const apiUsers = "https://to-dos-api.softclub.tj/api/users"

export async function getTodo() {
  try {
    const { data } = await axios.get(apiTodo)
    return data.data
  } catch (error) {
    console.error(error)
  }
}
export async function getUser() {
  try {
    const { data } = await axios.get(apiUsers)
    return data.data
  } catch (error) {
    console.error(error)
  }
}

export async function postTodo(users: FormData) {
  try {
    await axios.post(apiTodo, users)
    revalidatePath("/")
  } catch (error){
    console.error(error)
  }
}

export async function getTodoById(id: number) {
  try {
    const { data } = await axios.get(`${apiTodo}/${id}`)
    return data
  } catch (error) {
    console.error(error)
  }
}

export async function getStats() {
  try {
    const { data } = await axios.get(`${apiTodo}/stats`)
    return data
  } catch (error) {
    console.error(error)
  }
}

export async function editTodo(id: number, formData: FormData) {
  try {
    await axios.put(`${apiTodo}/${id}`, {
      name: formData.get("name"),
      description: formData.get("description"),
      priority: formData.get("priority"),
      dueDate: formData.get("dueDate") || null,
      userId: Number(formData.get("userId")),
    })
    revalidatePath(`/todos/${id}`)
    revalidatePath("/")
  } catch (error) {
    console.error(error)
  }
}

export async function deleteTodo(id: number) {
  try {
    await axios.delete(`${apiTodo}/${id}`)
    revalidatePath("/")
  } catch (error) {
    console.error(error)
  }
}

export async function toggleTodoStatus(todoId: number) {
  try {
    await axios.patch(`${apiTodo}/${todoId}/status`)
    revalidatePath(`/todos/${todoId}`)
  } catch (error) {
    console.error(error)
  }
}

export async function addTodoImages(todoId: number, formData: FormData) {
  try {
    await axios.post(`${apiTodo}/${todoId}/images`, formData)
    revalidatePath(`/todos/${todoId}`)
  } catch (error) {
    console.error(error)
  }
}

export async function deleteTodoImage(todoId: number, imageId: number) {
  try {
    await axios.delete(`${apiTodo}/images/${imageId}`)
    revalidatePath(`/todos/${todoId}`)
  } catch (error) {
    console.error(error)
  }
}
