import Link from "next/link"
import { notFound } from "next/navigation"
import { getTodoById } from "@/src/server/todo.server.actions"

export default async function TodoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const todo = await getTodoById(Number(id))

  if (!todo) notFound()

  return (
    <main className="min-h-screen bg-neutral-100 px-4 py-10 text-neutral-900">
      <div className="mx-auto flex max-w-2xl flex-col gap-2 rounded-xl bg-white p-5">
        <Link href="/" className="underline">Back</Link>
        <h1 className="text-2xl font-semibold break-words">{todo.title}</h1>
        <p>ID: {todo.id}</p>
        <p>Status: {todo.status ? "Completed" : "Active"}</p>
        <p>Created: {new Date(todo.created_at).toLocaleString()}</p>
      </div>
    </main>
  )
}
