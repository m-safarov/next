"use server"

import axios from "axios"
import { refresh } from "next/cache"

const api = process.env.USERS_API_URL ?? "http://localhost:5000/api/users"

type User = {
  id: number
  name: string
  age: number
  status: boolean
  createdAt: string
}

export async function getUsers() {
  try {
    const { data } = await axios.get<User[]>(api, { timeout: 3000 })
    return data
  } catch {
    return null
  }
}

export async function postUser(formData: FormData) {
  try {
    await axios.post(api, {
      name: formData.get("name"),
      age: Number(formData.get("age")),
      status: formData.get("status") !== "false",
    }, { timeout: 3000 })
    refresh()
  } catch (error) {
    console.error(error)
  }
}

export async function getUserById(id: number) {
  try {
    const { data } = await axios.get<User>(`${api}/${id}`, { timeout: 3000 })
    return data
  } catch {
    return null
  }
}

export async function editUser(id: number, formData: FormData) {
  try {
    await axios.put(`${api}/${id}`, {
      name: formData.get("name"),
      age: Number(formData.get("age")),
      status: formData.get("status") !== "false",
    }, { timeout: 3000 })
    refresh()
  } catch (error) {
    console.error(error)
  }
}

export async function deleteUser(id: number) {
  try {
    await axios.delete(`${api}/${id}`, { timeout: 3000 })
    refresh()
  } catch (error) {
    console.error(error)
  }
}

export async function updateStatus(id: number, status: boolean) {
  try {
    await axios.patch(`${api}/${id}/status`, { status }, { timeout: 3000 })
    refresh()
  } catch (error) {
    console.error(error)
  }
}
