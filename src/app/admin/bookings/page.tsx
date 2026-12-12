import Dashboard from "../Dashboard"

export default async function Page({ searchParams }: { searchParams: Promise<{ session?: string; code?: string }> }) {
  const { session, code } = await searchParams
  return <Dashboard section="bookings" session={session} code={code} />
}
