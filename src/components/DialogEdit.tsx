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

type User = { id: number; name: string; email: string; age: number; city: string }

export function DialogEdit({ user }: { user: User }) {
  return (
    <Dialog>
      <DialogTrigger>Edit</DialogTrigger>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 z-40 bg-black/45" />
        <DialogContent className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-lg border bg-white p-5 text-black">
          <DialogTitle className="mb-3 font-semibold">Edit user</DialogTitle>
          <form action={editUser.bind(null, user.id)} className="grid gap-3">
            <label>Name <input name="name" defaultValue={user.name} required /></label>
            <label>Email <input name="email" type="email" defaultValue={user.email} required /></label>
            <label>Age <input name="age" type="number" min={0} step={1} defaultValue={user.age} required /></label>
            <label>City <input name="city" defaultValue={user.city} required /></label>
            <div className="flex gap-3">
              <button type="submit">Save edit</button>
              <DialogClose type="button">Cancel</DialogClose>
            </div>
          </form>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
}
