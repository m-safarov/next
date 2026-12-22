import Link from "next/link"
import { DialogAdd } from "@/src/components/DialogAdd"
import { DialogEdit } from "@/src/components/DialogEdit"
import { deleteTodo, getTodos } from "@/src/server/todo.server.actions"

export const dynamic = "force-dynamic"

export default async function Home() {
  const todos = await getTodos()

  if (!todos) return <p role="alert">Backend is unavailable at localhost:5000.</p>

  return (
    <main className="min-h-screen bg-neutral-100 px-4 py-10 text-neutral-900">
      <div className="mx-auto flex max-w-2xl flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Todos</h1>
          <DialogAdd key={todos.length} />
        </div>
        {todos.length === 0 && <p>No todos yet.</p>}
        {todos.map((el) => (
          <div key={el.id} className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white p-4">
            <div className="min-w-0">
              <h2 className="font-medium break-words">{el.title}</h2>
              <p className="text-sm text-neutral-600">{el.status ? "Completed" : "Active"}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-sm">
              <Link href={`/todos/${el.id}`} className="rounded-lg border border-neutral-300 px-3 py-1">Info</Link>
              <DialogEdit key={`${el.title}-${el.status}`} todo={el} />
              <form action={deleteTodo.bind(null, el.id)}>
                <button type="submit" className="rounded-lg border border-red-300 px-3 py-1 text-red-700">Delete</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
