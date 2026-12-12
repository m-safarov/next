import { redirect } from "next/navigation"
import Dashboard from "./Dashboard"

export default async function Admin({ searchParams }: { searchParams: Promise<{ session?: string }> }) {
  const { session } = await searchParams
  if (Number(session)) redirect("/admin/tickets?session=" + Number(session))
  return <Dashboard section="movies" />
}
