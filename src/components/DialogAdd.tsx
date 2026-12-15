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
        <DialogOverlay />
        <DialogContent style={{ position: "fixed", inset: 0, background: "Canvas", zIndex: 1 }}>
          <DialogTitle>Add user</DialogTitle>
          <form action={postUser}>
            <label>Name <input minLength={2} maxLength={50} name="name" required /></label>
            <label>Age <input name="age" type="number" min={1} max={120} step={1} required /></label>
            <label>Status{" "}
              <select name="status" defaultValue="true">
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </label>
            <div>
              <button type="submit">Add user</button>
              <DialogClose type="button">Cancel</DialogClose>
            </div>
          </form>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
}
