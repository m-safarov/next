import {
  createUser,
  deleteUser,
  getUserById,
  getUsers,
  updateUser,
  updateUserStatus,
} from "../services/user.service.js"
import { validateUser } from "../utils/validateUser.js"

export async function getAllUsers(req, res) {
  try {
    const users = await getUsers()
    res.status(200).json(users)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export async function addUser(req, res) {
  try {
    const error = validateUser(req.body)

    if (error) {
      return res.status(400).json({ message: error })
    }

    const newUser = await createUser(req.body)

    res.status(201).json(newUser)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export async function getOneUser(req, res) {
  try {
    const { id } = req.params

    const user = await getUserById(id)

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// edit
export async function editUser(req, res) {
  try {
    const { id } = req.params
    const data = req.body

    const error = validateUser(data)

    if (error) {
      return res.status(400).json({ message: error })
    }

    const user = await updateUser(id, data)

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// delete
export async function removeUser(req, res) {
  try {
    const { id } = req.params

    const user = await deleteUser(id)

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    res.status(204).send()
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// patch
export async function editUserStatus(req, res) {
  try {
    const { id } = req.params
    const { status } = req.body ?? {}

    if (typeof status !== "boolean") {
      return res.status(400).json({ message: "Status must be boolean" })
    }

    const user = await updateUserStatus(id, status)

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
