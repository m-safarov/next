import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"

async function getUserById(id: string) {
  const res = await fetch(
    `https://to-dos-api.softclub.tj/api/users/${id}`,
    { cache: "no-store" }
  )

  if (res.status === 404) {
    notFound()
  }

  if (!res.ok) {
    throw new Error("oshibka get by id")
  }

  return res.json()
}

export default async function UserPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const user = await getUserById(id)

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8 sm:px-8 sm:py-14">
      <Link
        href="/"
        className="inline-flex w-fit items-center gap-2 rounded-md text-sm text-muted-foreground outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 motion-reduce:transition-none"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to users
      </Link>
      <section className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <header className="flex items-center gap-4 border-b p-6 sm:p-8">
          <Avatar size="lg" aria-hidden="true">
            <AvatarFallback>{user.name.trim().charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <h1 className="min-w-0 text-2xl font-semibold tracking-tight wrap-anywhere">{user.name}</h1>
        </header>
        <dl className="divide-y px-6 sm:px-8">
          <div className="flex items-center justify-between gap-4 py-5">
            <dt className="text-sm text-muted-foreground">ID</dt>
            <dd className="text-sm font-medium tabular-nums">{user.id}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-5">
            <dt className="text-sm text-muted-foreground">Age</dt>
            <dd className="text-sm font-medium tabular-nums">{user.age}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-5">
            <dt className="text-sm text-muted-foreground">Status</dt>
            <dd className="inline-flex items-center gap-2 text-sm font-medium">
              <span
                aria-hidden="true"
                data-online={user.status}
                className="size-2 rounded-full bg-muted-foreground/40 data-[online=true]:bg-primary"
              />
              {user.status ? "Online" : "Offline"}
            </dd>
          </div>
        </dl>
      </section>
    </main>
  )
}
