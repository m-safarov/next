"use server"

import axios from "axios"
import { readFile } from "node:fs/promises"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import type { Movie, Order, BookingResult } from "./types"

export type { Movie, Order } from "./types"

const api = process.env.USERS_API_URL || "http://127.0.0.1:999/users"
const base = api.replace(/\/users\/?$/, "")

// Афиша. Бе id рӯйхат, бо id як филм мегирем.
export async function getCatalog(id: number, demo: boolean) {
  if (id && !Number.isSafeInteger(id)) return { movies: [], error: "missing" }
  try {
    if (id) {
      const { data } = await axios.get<Movie>(api + "/" + id, { timeout: 4500 })
      return { movies: [data], error: "" }
    }
    const { data } = await axios.get<Movie[]>(api, { timeout: 4500 })
    return { movies: data, error: "" }
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return { movies: [], error: "missing" }
    }
    if (demo) {
      const movies = await demoMovies(id)
      if (movies.length) return { movies, error: "" }
    }
    return { movies: [], error: "offline" }
  }
}

// Танҳо барои намоиши офлайн. Дар ин ҳолат брон ғайрифаъол аст.
async function demoMovies(id: number) {
  const file = process.env.MOVIE_DATA_FILE || "D:/bekend/src/nodes.json"
  try {
    const text = await readFile(/* turbopackIgnore: true */ file, "utf8")
    const movies: Movie[] = JSON.parse(text, (key, value) => {
      if (key === "bookings" || key === "customerName" || key === "owner") return
      return value
    })
    return movies.filter(movie => !id || movie.id === id)
  } catch {
    return []
  }
}

// Воридшавии админ
export async function login(formData: FormData) {
  const jar = await cookies()
  try {
    const { data } = await axios.post(base + "/login", {
      code: formData.get("code"),
      password: formData.get("password"),
    }, { timeout: 5000 })
    if (!data.token) throw new Error("Login failed")
    jar.set("admin", data.token, { httpOnly: true, sameSite: "lax", path: "/" })
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) redirect("/login?error=1")
    redirect("/login?error=2")
  }
  redirect("/admin")
}

export async function logout() {
  const jar = await cookies()
  jar.delete("admin")
  redirect("/login")
}

async function auth() {
  const token = (await cookies()).get("admin")?.value
  if (!token) redirect("/login")
  return { headers: { Authorization: "Bearer " + token }, timeout: 5000 }
}

// Филмҳо дар панели админ
export async function getMovies() {
  const config = await auth()
  try {
    const { data } = await axios.get<Movie[]>(base + "/admin", config)
    return data
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) redirect("/login")
    return null
  }
}

function movieData(formData: FormData) {
  return {
    name: formData.get("name"),
    year: Number(formData.get("year")),
    durationMinutes: Number(formData.get("durationMinutes")),
    genre: formData.get("genre"),
    director: formData.get("director"),
    description: formData.get("description"),
    image: formData.get("image"),
    video: formData.get("video"),
  }
}

export async function postMovie(formData: FormData) {
  await axios.post(api, movieData(formData), await auth())
  revalidatePath("/admin")
}

export async function editMovie(id: number, formData: FormData) {
  await axios.put(api + "/" + id, movieData(formData), await auth())
  revalidatePath("/admin")
}

export async function deleteMovie(id: number) {
  await axios.delete(api + "/" + id, await auth())
  revalidatePath("/admin")
}

export async function updatePrice(id: number, sessionId: number, ticketId: number, formData: FormData) {
  const config = await auth()
  const price = formData.get("price")
  if (!price || !String(price).trim()) return { ok: false }
  try {
    await axios.patch(api + "/" + id, {
      sessionId,
      ticketId,
      price: Number(price),
      type: formData.get("type"),
      isBooked: formData.has("isBooked") ? formData.get("isBooked") === "true" : undefined,
      customerName: formData.get("customerName") || undefined,
      expectedBooking: formData.get("expectedBooking") ?? undefined,
    }, config)
    revalidatePath("/admin", "layout")
    return { ok: true }
  } catch {
    return { ok: false }
  }
}

// Брон ва чиптаҳои ман
const cookieOptions = { httpOnly: true, sameSite: "lax", path: "/", maxAge: 31536000 } as const

export async function bookTickets(id: number, sessionId: number, tickets: { id: number; price: number }[])
  : Promise<BookingResult> {
  if (!Number.isSafeInteger(id)) return { status: 400 }
  const jar = await cookies()
  const visitor = jar.get("kadr-visitor")?.value || crypto.randomUUID()

  try {
    const { data } = await axios.post(api + "/" + id + "/book", {
      sessionId, tickets, visitor
    }, { timeout: 9000 })
    jar.set("kadr-visitor", visitor, cookieOptions)
    return { status: 200, bookingId: data.bookingId, code: data.code, total: data.total, session: data.session }
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return { status: error.response.status, session: error.response.data?.session }
    }
    return { status: 503 }
  }
}

export async function getOrders(receipt?: string) {
  const jar = await cookies()
  const visitor = jar.get("kadr-visitor")?.value
  const legacy = receipt || jar.get("kadr-receipt")?.value
  if (!visitor && !legacy) return []

  try {
    const { data } = await axios.get<Order[]>(api, {
      headers: { "X-Kadr-Visitor": visitor || "anonymous", "X-Kadr-Receipt": legacy },
      timeout: 5000
    })
    if (data.find(order => typeof order.id !== "string" || !Array.isArray(order.tickets))) return null
    if (receipt && data.find(order => order.id === receipt)) {
      jar.set("kadr-receipt", receipt, cookieOptions)
    }
    return data
  } catch {
    return null
  }
}

export async function cancelOrder(movieId: number, sessionId: number, bookingId: string) {
  if (!Number.isSafeInteger(movieId)) return false
  const jar = await cookies()
  try {
    const { data } = await axios.post(api + "/" + movieId + "/book", {
      action: "cancel",
      sessionId,
      bookingId,
      visitor: jar.get("kadr-visitor")?.value,
      legacy: jar.get("kadr-receipt")?.value
    }, { timeout: 9000 })
    return data.cancelled === true
  } catch {
    return false
  }
}
