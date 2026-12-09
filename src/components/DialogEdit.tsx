import { revalidatePath } from "next/cache"

import { Button } from "@/src/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog"
import { DropdownMenuItem } from "@/src/components/ui/dropdown-menu"
import { Field, FieldGroup } from "@/src/components/ui/field"
import { Input } from "@/src/components/ui/input"
import { Label } from "@/src/components/ui/label"

const api = "https://to-dos-api.softclub.tj/api/todos"

type Todo = {
  id: number
  name: string
  description: string
  isCompleted: boolean
  priority: string
  dueDate: string | null
  userId: number | null
  images: { id: number; url: string }[]
}

export function DialogEdit({ todo }: { todo: Todo }) {
  async function editTodo(formData: FormData) {
    "use server"
    const dueDate = String(formData.get("dueDate") || "")
    await fetch(`${api}/${todo.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: String(formData.get("name") || ""),
        description: String(formData.get("description") || ""),
        priority: String(formData.get("priority") || "medium"),
        dueDate: dueDate || null,
        userId: Number(formData.get("userId")),
      }),
    })
    revalidatePath("/")
  }

  return (
    <Dialog>
      <DialogTrigger
        nativeButton={false}
        render={<DropdownMenuItem closeOnClick={false}>Edit</DropdownMenuItem>}
      />
      <DialogContent className="sm:max-w-sm">
        <form action={editTodo} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Edit Todo</DialogTitle>
            <DialogDescription>
              Make changes to your todo here. Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor={`edit-name-${todo.id}`}>Name</Label>
              <Input
                id={`edit-name-${todo.id}`}
                name="name"
                defaultValue={todo.name}
                required
              />
            </Field>
            <Field>
              <Label htmlFor={`edit-description-${todo.id}`}>Description</Label>
              <Input
                id={`edit-description-${todo.id}`}
                name="description"
                defaultValue={todo.description}
                required
              />
            </Field>
            <Field>
              <Label htmlFor={`edit-priority-${todo.id}`}>Priority</Label>
              <select
                id={`edit-priority-${todo.id}`}
                name="priority"
                defaultValue={todo.priority || "medium"}
                className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
              >
                <option value="low">low</option>
                <option value="medium">medium</option>
                <option value="high">high</option>
              </select>
            </Field>
            <Field>
              <Label htmlFor={`edit-dueDate-${todo.id}`}>Due Date</Label>
              <Input
                id={`edit-dueDate-${todo.id}`}
                name="dueDate"
                type="date"
                defaultValue={todo.dueDate ?? ""}
              />
            </Field>
            <Field>
              <Label htmlFor={`edit-userId-${todo.id}`}>User ID</Label>
              <Input
                id={`edit-userId-${todo.id}`}
                name="userId"
                type="number"
                defaultValue={todo.userId ?? ""}
                required
              />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose
              render={
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              }
            />
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
