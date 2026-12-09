import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getUser, postTodo } from "@/src/server/todo.server.actions"
import { UserList } from "@/src/type/type"

export async function DialogAdd() {
  const users: UserList[] = (await getUser()) ?? []
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Add Todos</Button>} />
      <DialogContent className="border border-neutral-200 bg-white text-neutral-900 shadow-xl ring-0 sm:max-w-sm">
        <form action={postTodo} className="grid gap-5">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold tracking-tight">Add Todos</DialogTitle>
          </DialogHeader>
          <FieldGroup className="gap-4 [&_[data-slot=input]]:h-10 [&_[data-slot=input]]:border-neutral-300 [&_[data-slot=input]]:bg-white">
            <Field>
              <Label htmlFor="images-1">images</Label>
              <Input
                id="images-1"
                name="images"
                type="file"
                className="file:mr-2 file:rounded-md file:bg-neutral-100 file:px-2 file:text-neutral-700"
                required
              />
            </Field>
            <Field>
              <Label htmlFor="name-1">name</Label>
              <Input id="name-1" required name="name" />
            </Field>
            <Field>
              <Label htmlFor="description-1">description</Label>
              <Input id="description-1" name="description" required />
            </Field>
            <Field>
              <Label htmlFor="userId-1">userId</Label>
              <select id="userId-1" name="userId" required>
                <option value="">Select user</option>
                {users.map((el) => (
                  <option key={el.id} value={el.id}>
                    {el.name}
                  </option>
                ))}
              </select>{" "}
            </Field>
          </FieldGroup>
          <DialogFooter className="flex-row justify-end border-neutral-200 bg-neutral-50">
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="outline"
                  className="h-9 border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-100"
                >
                  Cancel
                </Button>
              }
            />
            <Button type="submit" className="h-9 bg-blue-700 text-white hover:bg-blue-800">
              Save changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
