"use server"

import axios from "axios"
import { refresh } from "next/cache"

const api = process.env.PRODUCTS_API_URL ?? "http://localhost:5000/api/products"

export type Product = {
  id: number
  name: string
  price: number
  category: string
  color: string
  size: string
  status: boolean
}

export async function getProducts() {
  try {
    const { data } = await axios.get<Product[]>(api, { timeout: 3000 })
    return data
  } catch {
    return null
  }
}

export async function postProduct(formData: FormData) {
  await axios.post(api, {
    name: formData.get("name"),
    price: Number(formData.get("price")),
    category: formData.get("category"),
    color: formData.get("color"),
    size: formData.get("size"),
    status: formData.get("status") !== "false",
  }, { timeout: 3000 })
  refresh()
}

export async function getProductById(id: number) {
  try {
    const { data } = await axios.get<Product>(`${api}/${id}`, { timeout: 3000 })
    return data
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) return null
    throw error
  }
}

export async function editProduct(id: number, formData: FormData) {
  await axios.put(`${api}/${id}`, {
    name: formData.get("name"),
    price: Number(formData.get("price")),
    category: formData.get("category"),
    color: formData.get("color"),
    size: formData.get("size"),
    status: formData.get("status") !== "false",
  }, { timeout: 3000 })
  refresh()
}

export async function deleteProduct(id: number) {
  await axios.delete(`${api}/${id}`, { timeout: 3000 })
  refresh()
}

export async function updateStatus(id: number, status: boolean) {
  await axios.patch(`${api}/${id}/status`, { status }, { timeout: 3000 })
  refresh()
}
