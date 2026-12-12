import { getMovies } from "../../server/user.server.actions"
import AdminPanel, { AdminUnavailable } from "./AdminPanel"

export default async function Dashboard({ section, session, code }: { code?: string; section: "movies" | "tickets" | "bookings"; session?: string }) {
  const movies = await getMovies()
  if (!movies) return <AdminUnavailable />
  return <AdminPanel code={code} section={section} movies={movies} initialSession={Number(session)} />
}
