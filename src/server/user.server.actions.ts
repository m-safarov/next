"use server"

import axios from "axios"
import { refresh } from "next/cache"

const api = process.env.USERS_API_URL ?? "http://localhost:999/users"

type User = {
  id: number
  name: string
  email: string
  age: number
  city: string
  status: boolean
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
      email: formData.get("email"),
      age: Number(formData.get("age")),
      city: formData.get("city"),
    }, { timeout: 3000 })
    refresh()
  } catch (error) {
    console.error(error)
  }
}

export async function editUser(id: number, formData: FormData) {
  try {
    await axios.put(`${api}/${id}`, {
      name: formData.get("name"),
      email: formData.get("email"),
      age: Number(formData.get("age")),
      city: formData.get("city"),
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
    await axios.patch(`${api}/${id}`, { status }, { timeout: 3000 })
    refresh()
  } catch (error) {
    console.error(error)
  }
}
