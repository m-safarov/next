import { cookies } from "next/headers"
import { getCatalog } from "../server/user.server.actions"
import { summarize } from "../components/catalog"
import Cinema from "../components/Cinema"

export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const query = await searchParams
  const theme = (await cookies()).get("theme")?.value || "dark"
  const id = Number(query.id)
  const demo = query.demo === "1"
  const { movies, error } = await getCatalog(id, demo)

  const catalog = id ? [] : movies.map(movie => ({
    ...movie, sessions: movie.sessions.map(summarize)
  }))
  return <Cinema initialTheme={theme} key={JSON.stringify(query)} initialNow={new Date().getTime()}
    query={query} movies={catalog} detail={id ? movies[0] : undefined} error={error} demo={demo} />
}
