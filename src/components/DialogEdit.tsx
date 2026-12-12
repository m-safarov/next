import type { Movie } from "../server/user.server.actions"
import { MovieDialog } from "./DialogAdd"

export function DialogEdit({ movie }: { movie: Movie }) {
  return <MovieDialog key={movie.id} movie={movie} />
}
