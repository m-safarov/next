import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog"
import { postTodo } from "../server/todo.server.actions"

export function DialogAdd() {
  return (
    <Dialog>
      <DialogTrigger className="rounded-lg bg-neutral-900 px-4 py-2 text-white">Add todo</DialogTrigger>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 bg-black/40" />
        <DialogContent className="fixed left-1/2 top-1/2 w-80 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-5 text-neutral-900">
          <DialogTitle className="mb-4 text-lg font-semibold">Add todo</DialogTitle>
          <form action={postTodo} className="flex flex-col gap-3">
            <label className="flex flex-col gap-1">
              Title
              <input name="title" minLength={2} maxLength={100} required className="rounded-lg border border-neutral-300 px-3 py-2" />
            </label>
            <label className="flex flex-col gap-1">
              Status
              <select name="status" defaultValue="false" className="rounded-lg border border-neutral-300 px-3 py-2">
                <option value="false">Active</option>
                <option value="true">Completed</option>
              </select>
            </label>
            <div className="flex gap-2">
              <button type="submit" className="rounded-lg bg-neutral-900 px-4 py-2 text-white">Save</button>
              <DialogClose type="button" className="rounded-lg border border-neutral-300 px-4 py-2">Cancel</DialogClose>
            </div>
          </form>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
}
