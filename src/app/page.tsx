import { revalidatePath } from "next/cache"
import { MoreHorizontalIcon } from "lucide-react"

import { DialogAdd } from "@/src/components/DialogAdd"
import { DialogEdit } from "@/src/components/DialogEdit"
import { Button } from "@/src/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table"

const api = "https://to-dos-api.softclub.tj/api/todos"

type Todo = {
  id: number
  name: string
  description: string
  isCompleted: boolean
  priority: string
  dueDate: string | null
  updatedAt?: string
  userId: number | null
  images: { id: number; url: string }[]
}

export default async function page() {
  async function getData() {
    "use server"
    const res = await fetch(api, { cache: "no-store" })
    return res.json()
  }

  async function deleteTodo(id: number) {
    "use server"
    await fetch(`${api}/${id}`, { method: "DELETE" })
    revalidatePath("/")
  }

  const data = await getData()
  const todos: Todo[] = data.data ?? []

  return (
    <div className="p-6">
      <div className="mb-4 flex justify-end">
        <DialogAdd key={`${todos.length}-${todos[0]?.id ?? 0}`} />
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Image</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {todos.map((todo) => (
            <TableRow key={todo.id}>
              <TableCell>
                {todo.images?.[0]?.url ? (
                  <img
                    src={todo.images[0].url}
                    alt={todo.name}
                    className="size-10 rounded object-cover"
                  />
                ) : (
                  "—"
                )}
              </TableCell>
              <TableCell className="font-medium">{todo.name}</TableCell>
              <TableCell>{todo.description}</TableCell>
              <TableCell>{todo.isCompleted ? "Done" : "Pending"}</TableCell>
              <TableCell>{todo.priority}</TableCell>
              <TableCell>{todo.dueDate ?? "—"}</TableCell>
              <TableCell className="text-right">
                <DropdownMenu key={todo.updatedAt ?? todo.id}>
                  <DropdownMenuTrigger
                    render={
                      <Button variant="ghost" size="icon" className="size-8">
                        <MoreHorizontalIcon />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    }
                  />
                  <DropdownMenuContent align="end">
                    <DialogEdit todo={todo} />
                    <DropdownMenuItem>Duplicate</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <form action={deleteTodo.bind(null, todo.id)}>
                      <DropdownMenuItem
                        variant="destructive"
                        render={<button type="submit" className="w-full" />}
                      >
                        Delete
                      </DropdownMenuItem>
                    </form>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
