import Link from "next/link"
import { DialogAdd } from "@/src/components/DialogAdd"
import { DialogEdit } from "@/src/components/DialogEdit"
import { deleteUser, getUsers, updateStatus } from "@/src/server/user.server.actions"

export default async function Home() {
  const users = await getUsers()

  if (!users) return <p role="alert">Backend is unavailable at localhost:5000.</p>

  return (
    <main>
      <h1>Users</h1>
      <DialogAdd key={users.length} />
      {users.map((el) => (
        <div key={el.id}>
          <h2>{el.name}</h2>
          <p>Age: {el.age} · {el.status ? "Active" : "Inactive"}</p>
          <Link href={`/users/${el.id}`}>Info</Link>{" "}
          <DialogEdit key={`${el.name}-${el.age}-${el.status}`} user={el} />
          <form action={updateStatus.bind(null, el.id, !el.status)}>
            <button type="submit">{el.status ? "Deactivate" : "Activate"}</button>
          </form>
          <form action={deleteUser.bind(null, el.id)}>
            <button type="submit">Delete</button>
          </form>
        </div>
      ))}
    </main>
  )
}
