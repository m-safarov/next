import Image from "next/image"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  addTodoImages,
  deleteTodo,
  deleteTodoImage,
  editTodo,
  getTodoById,
  toggleTodoStatus,
} from "@/src/server/todo.server.actions"
import type { IimagesTodo } from "@/src/type/type"

export default async function TodoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const todo = await getTodoById(Number(id))

  if (!todo) notFound()

  return (
    <main>
      <Dialog key={todo.updatedAt}>
        <DialogTrigger>Edit</DialogTrigger>

        <DialogContent className="bg-white text-neutral-900">
          <DialogTitle>Edit Todo</DialogTitle>

          <form action={editTodo.bind(null, todo.id)} className="grid gap-3">
            <label>
              Name <input name="name" defaultValue={todo.name} required />
            </label>
            <label>
              Description <input name="description" defaultValue={todo.description ?? ""} required />
            </label>
            <label>
              User ID <input name="userId" type="number" min={1} defaultValue={todo.userId ?? ""} required />
            </label>
            <label>
              Priority
              <select name="priority" defaultValue={todo.priority}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
            <label>
              Due date <input name="dueDate" type="date" defaultValue={todo.dueDate ?? ""} />
            </label>
            <button type="submit">Save changes</button>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger className="ml-3 text-red-700">Delete</DialogTrigger>

        <DialogContent className="bg-white text-neutral-900">
          <DialogTitle>Delete this todo?</DialogTitle>
          <DialogDescription>This also deletes its images.</DialogDescription>

          <form action={deleteTodo.bind(null, todo.id)} className="flex justify-end gap-2">
            <DialogClose render={<Button type="button" variant="outline">Cancel</Button>} />
            <Button type="submit" variant="destructive">Delete todo</Button>
          </form>
        </DialogContent>
      </Dialog>
      <h1>{todo.name}</h1>
      <p>{todo.description}</p>

      <form action={toggleTodoStatus.bind(null, todo.id)}>
        <Button type="submit">
          {todo.isCompleted ? "Mark as active" : "Mark as completed"}
        </Button>
      </form>

      <form action={addTodoImages.bind(null, todo.id)}>
        <input
          type="file"
          name="images"
          aria-label="Choose images"
          accept=".jpg,.jpeg,.png,.webp,.gif"
          multiple
          required
        />
        <Button type="submit">Add images</Button>
      </form>

      {todo.images.map((img: IimagesTodo) => (
        <form key={img.id} action={deleteTodoImage.bind(null, todo.id, img.id)}>
          <Image
            src={img.url}
            alt={todo.name}
            width={160}
            height={112}
            className="h-28 w-40 object-cover"
            unoptimized
          />
          <Button type="submit" variant="outline">Delete image</Button>
        </form>
      ))}
    </main>
  )
}
