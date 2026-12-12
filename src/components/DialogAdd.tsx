import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog"
import { postUser } from "../server/user.server.actions"

export function DialogAdd() {
  return (
    <Dialog>
      <DialogTrigger>Add user</DialogTrigger>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 z-40 bg-black/45" />
        <DialogContent className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-lg border bg-white p-5 text-black">
          <DialogTitle className="mb-3 font-semibold">Add user</DialogTitle>
          <form action={postUser} className="grid gap-3">
            <label>Name <input name="name" required /></label>
            <label>Email <input name="email" type="email" required /></label>
            <label>Age <input name="age" type="number" min={0} step={1} required /></label>
            <label>City <input name="city" required /></label>
            <div className="flex gap-3">
              <button type="submit">Add user</button>
              <DialogClose type="button">Cancel</DialogClose>
            </div>
          </form>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
}
