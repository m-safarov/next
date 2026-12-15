import { readData, writeData } from "../utils/file.js"
// гет
export async function getUsers() {
  const users = await readData()
  return users
}
// пост
export async function createUser(data) {
  const users = await readData()

  const newUser = {
    id: Math.max(0, ...users.map((user) => user.id)) + 1,
    name: data.name,
    age: data.age,
    status: data.status ?? true,
    createdAt: new Date().toISOString(),
  }

  users.push(newUser)
  await writeData(users)
  return newUser
}
// инфо
export async function getUserById(id) {
  const users = await readData()
  const user = users.find((user) => user.id === Number(id))
  return user
}

// edit
export async function updateUser(id, data) {
  const users = await readData()

  const user = users.find((user) => user.id === Number(id))

  if (!user) {
    return null
  }

  user.name = data.name
  user.age = data.age
  user.status = data.status ?? true

  await writeData(users)

  return user
}

// delete
export async function deleteUser(id) {
  const users = await readData()

  const user = users.find((user) => user.id === Number(id))

  if (!user) {
    return null
  }

  const newUsers = users.filter((user) => user.id !== Number(id))

  await writeData(newUsers)

  return user
}

// patch
export async function updateUserStatus(id, status) {
  const users = await readData()

  const user = users.find((user) => user.id === Number(id))

  if (!user) {
    return null
  }

  user.status = status

  await writeData(users)

  return user
}
