import type { Lang } from "./Language"
import type { Movie } from "../server/user.server.actions"

export type Session = Movie["sessions"][number]
export type Show = Omit<Session, "tickets"> & { free: number; minimum: number | null }
export type Film = Omit<Movie, "sessions"> & { sessions: Show[] }

export function summarize({ tickets, ...session }: Session): Show {
  const prices = tickets.filter(ticket => !ticket.isBooked).map(ticket => ticket.price)
  delete session.bookings
  return { ...session, free: prices.length, minimum: prices.length ? Math.min(...prices) : null }
}

export const unique = (values: string[]) => Array.from(new Set(values))

export function start(session: {date: string; time: string}) {
  return Date.parse(session.date + "T" + session.time + "+05:00")
}

export function day(date: string, lang: Lang) {
  const months = lang === "en" ? "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec" : lang === "tg" ? "янв фев мар апр май июн июл авг сен окт ноя дек" : "янв фев мар апр мая июн июл авг сен окт ноя дек"
  const [,month,number] = date.split("-")
  return Number(number) + " " + months.split(" ")[Number(month)-1]
}

const genres: Record<string,string[]> = {
  "Sci-Fi":["Фантастика","Фантастика"], Action:["Боевик","Ҷангӣ"],
  Drama:["Драма","Драма"], Animation:["Мультфильм","Тасвирӣ"], Crime:["Криминал","Ҷиноятӣ"],
  Adventure:["Приключения","Моҷароӣ"], Fantasy:["Фэнтези","Тахайюлӣ"],
  Comedy:["Комедия","Мазҳака"], Thriller:["Триллер","Триллер"], Romance:["Мелодрама","Мелодрама"],
  Horror:["Ужасы","Даҳшатнок"], Family:["Семейное","Оилавӣ"]
}

export function genre(name: string, lang: Lang) {
  if (lang === "en") return name
  return genres[name]?.[Number(lang === "tg")] ?? name
}

export function price(session: Show, lang: Lang) {
  if (lang === "en") return session.minimum === null ? "Sold out" : "from " + session.minimum + " TJS"
  const tg = lang === "tg"
  if (session.minimum === null) return tg ? "Ҷой нест" : "Мест нет"
  return (tg ? "аз " : "от ") + session.minimum + (tg ? " сомонӣ" : " сомони")
}

export function hallName(hall: string, lang: Lang) {
  if (hall === "VIP" || hall === "Зал 2") return "VIP"
  if (hall === "Люкс" || hall === "Зал 3") return lang === "en" ? "Luxe" : "Люкс"
  return lang === "en" ? "Standard" : "Стандарт"
}
