import Link from "next/link"
import { notFound } from "next/navigation"
import { getUserById } from "@/src/server/user.server.actions"

export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const user = await getUserById(Number(id))

  if (!user) notFound()

  return (
    <main>
      <Link href="/">Back</Link>
      <h1>{user.name}</h1>
      <p>ID: {user.id}</p>
      <p>Age: {user.age}</p>
      <p>Status: {user.status ? "Active" : "Inactive"}</p>
      <p>Created: {user.createdAt}</p>
    </main>
  )
}
