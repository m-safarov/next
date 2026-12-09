export interface IimagesTodo {
  id: number
  url: string
}

export interface TodoList {
  id: number
  name: string
  description: string | null
  isCompleted: boolean
  priority: "low" | "medium" | "high"
  dueDate: string | null
  createdAt: string
  updatedAt: string
  userId: number | null
  owner: {
    id: number
    name: string
  } | null
  images: IimagesTodo[]
}
export interface UserList {
  id: number
  name:string
  age: number
  status: boolean
  createdAt: string
}
