import { revalidatePath } from "next/cache"
import Link from "next/link"
import { Info, Trash2 } from "lucide-react"

import { AddDialog } from "@/components/AddDialog"
import { EditDialog } from "@/components/EditDialog"
import { StatusCheckbox } from "@/components/StatusCheckbox"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const api = "https://to-dos-api.softclub.tj/api/users"

type User = {
  id: number
  name: string
  age: number
  status: boolean
}

// getttt
async function getUsers(): Promise<User[]> {
  const response = await fetch(api, {
    cache: "no-store",
  })
  if (!response.ok) {
    throw new Error("oshibka get")
  }
  const data = await response.json()
  return data.data
}
///delet
async function deleteUser(id: number) {
  "use server"
  const res = await fetch(`${api}/${id}`, {
    method: "DELETE",
  })
  if (!res.ok) {
    throw new Error("oshibka del")
  }
  revalidatePath("/")
}

async function changeStatus(id: number, status: boolean) {
  "use server"

  const res = await fetch(`${api}/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  })

  if (!res.ok) {
    throw new Error("oshibka status")
  }

  revalidatePath("/")
}

export default async function Page() {
  const users = await getUsers()

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-8 sm:py-14">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Users</h1>
        <AddDialog />
      </header>
      <section className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <Table className="table-fixed" aria-label="Users">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="hidden w-24 sm:table-cell">Age</TableHead>
              <TableHead className="w-16 sm:w-40">Status</TableHead>
              <TableHead className="w-36 text-right sm:w-72">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((el) => (
              <TableRow key={el.id}>
                <TableCell>
                  <Link
                    href={`/users/${el.id}`}
                    aria-label={el.name}
                    className="group/name inline-flex max-w-full items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
                  >
                    <Avatar size="lg" className="hidden sm:flex" aria-hidden="true">
                      <AvatarFallback>{el.name.trim().charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <span className="min-w-0">
                      <span className="block truncate font-medium transition-colors group-hover/name:text-primary motion-reduce:transition-none">
                        {el.name}
                      </span>
                      <span className="mt-1 block text-xs text-muted-foreground sm:hidden">
                        Age: {el.age}
                      </span>
                    </span>
                  </Link>
                </TableCell>
                <TableCell className="hidden tabular-nums sm:table-cell">{el.age}</TableCell>
                <TableCell>
                  <StatusCheckbox
                    status={el.status}
                    changeStatusAction={changeStatus.bind(null, el.id)}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/users/${el.id}`}
                      aria-label="Info"
                      title="Info"
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border bg-card text-muted-foreground shadow-xs outline-none transition-colors hover:border-ring/40 hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none sm:size-10"
                    >
                      <Info className="size-4" aria-hidden="true" />
                    </Link>
                    <EditDialog user={el} />
                    <form action={deleteUser.bind(null, el.id)}>
                      <Button type="submit" variant="destructive" className="size-8 p-0 sm:h-10 sm:w-auto sm:px-4">
                        <Trash2 data-icon="inline-start" aria-hidden="true" />
                        <span className="sr-only sm:not-sr-only">Delete</span>
                      </Button>
                    </form>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
    </main>
  )
}
