import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog"
import { editUser } from "../server/user.server.actions"

type User = { id: number; name: string; age: number; status: boolean }

export function DialogEdit({ user }: { user: User }) {
  return (
    <Dialog>
      <DialogTrigger>Edit</DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent style={{ position: "fixed", inset: 0, background: "Canvas", zIndex: 1 }}>
          <DialogTitle>Edit user</DialogTitle>
          <form action={editUser.bind(null, user.id)}>
            <label>Name <input minLength={2} maxLength={50} name="name" defaultValue={user.name} required /></label>
            <label>Age <input name="age" type="number" min={1} max={120} step={1} defaultValue={user.age} required /></label>
            <label>Status{" "}
              <select name="status" defaultValue={String(user.status)}>
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </label>
            <div>
              <button type="submit">Save edit</button>
              <DialogClose type="button">Cancel</DialogClose>
            </div>
          </form>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
}
