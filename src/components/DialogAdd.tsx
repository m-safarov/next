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
import { Field, FieldGroup } from "@/src/components/ui/field"
import { Input } from "@/src/components/ui/input"
import { Label } from "@/src/components/ui/label"

const api = "https://to-dos-api.softclub.tj/api/todos"

export function DialogAdd() {
  async function addTodo(formData: FormData) {
    "use server"
    const body = new FormData()
    body.append("name", String(formData.get("name") || ""))
    body.append("description", String(formData.get("description") || ""))
    body.append("priority", String(formData.get("priority") || "medium"))
    body.append("userId", String(formData.get("userId") || ""))

    const dueDate = formData.get("dueDate")
    if (dueDate) {
      body.append("dueDate", String(dueDate))
    }

    const files = formData.getAll("images")
    for (const file of files) {
      if (file instanceof File && file.size > 0) {
        body.append("images", file)
      }
    }

    await fetch(api, {
      method: "POST",
      body,
    })
    revalidatePath("/")
  }

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Add Todo</Button>} />
      <DialogContent className="sm:max-w-sm">
        <form action={addTodo} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Add Todo</DialogTitle>
            <DialogDescription>
              Create a new todo. Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="add-name">Name</Label>
              <Input id="add-name" name="name" required />
            </Field>
            <Field>
              <Label htmlFor="add-description">Description</Label>
              <Input id="add-description" name="description" required />
            </Field>
            <Field>
              <Label htmlFor="add-priority">Priority</Label>
              <select
                id="add-priority"
                name="priority"
                defaultValue="medium"
                className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
              >
                <option value="low">low</option>
                <option value="medium">medium</option>
                <option value="high">high</option>
              </select>
            </Field>
            <Field>
              <Label htmlFor="add-dueDate">Due Date</Label>
              <Input id="add-dueDate" name="dueDate" type="date" />
            </Field>
            <Field>
              <Label htmlFor="add-userId">User ID</Label>
              <Input id="add-userId" name="userId" type="number" required />
            </Field>
            <Field>
              <Label htmlFor="add-images">Images</Label>
              <Input
                id="add-images"
                name="images"
                type="file"
                accept="image/*"
                multiple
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
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
