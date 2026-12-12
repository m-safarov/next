import { DialogAdd } from "../components/DialogAdd"
import { DialogEdit } from "../components/DialogEdit"
import { deleteUser, getUsers, updateStatus } from "../server/user.server.actions"

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>
}) {
  const { status } = await searchParams
  const users = await getUsers()

  if (!users) {
    return <p role="alert">Backend is unavailable at localhost:999.</p>
  }

  const filteredUsers = users.filter((el) => {
    if (status === "active") return el.status === true
    if (status === "inactive") return el.status === false
    return true
  })

  return (
    <main className="mx-auto max-w-3xl space-y-5 p-5">
      <h1>Users</h1>
      <div className="flex flex-wrap items-center gap-3">
        <DialogAdd key={users[0]?.id ?? "empty"} />
        <form method="get" className="flex items-center gap-2">
          <label>
            Status{" "}
            <select name="status" defaultValue={status ?? ""}>
              <option value="">All</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </label>
          <button type="submit">Filter</button>
        </form>
      </div>
      {filteredUsers.map((el) => (
        <div key={el.id} className="space-y-2 rounded border p-4">
          <h2>{el.name}</h2>
          <p>{el.email} · {el.age} · {el.city} · {el.status ? "Active" : "Inactive"}</p>
          <div className="flex gap-3">
            <DialogEdit user={el} />
            <form action={updateStatus.bind(null, el.id, !el.status)}>
              <button type="submit">{el.status ? "Deactivate" : "Activate"}</button>
            </form>
            <form action={deleteUser.bind(null, el.id)}>
              <button type="submit">Delete</button>
            </form>
          </div>
        </div>
      ))}
    </main>
  )
}
