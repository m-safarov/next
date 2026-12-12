import { Section, Box, ActionForm } from "@/src/components/ui/layout"
import { Heading, Text, Paragraph } from "@/src/components/ui/typography"
import { FieldGroup } from "@/src/components/ui/field"
import { Decoration } from "@/src/components/ui/Icon"
import { ButtonGroup } from "@/src/components/ui/button-group"
import Link from "next/link"
import Select, { SelectItem } from "@/src/components/ui/Select"
import { hallName } from "../../components/catalog"
import { useEffect, useState } from "react"
import { DialogAdd } from "../../components/DialogAdd"
import { DialogEdit } from "../../components/DialogEdit"
import { useLanguage } from "../../components/Language"
import { useFormStatus } from "react-dom"
import {
  AlertDialog, AlertDialogTrigger, AlertDialogPortal, AlertDialogOverlay,
  AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogAction,
} from "@/src/components/ui/alert-dialog"
import { Button } from "@/src/components/ui/button"
import { deleteMovie, type Movie } from "../../server/user.server.actions"
import Tickets from "./Tickets"
import styles from "./admin.module.css"

function DeleteActions() {
  const { t } = useLanguage()
  const { pending } = useFormStatus()
  return (
    <ButtonGroup className={styles.actions}>
      <AlertDialogCancel type="button" className={styles.secondary} disabled={pending}>
        {t("Отмена", "Бекор кардан", "Cancel")}
      </AlertDialogCancel>
      <AlertDialogAction type="submit" className={styles.danger} disabled={pending}>
        {t("Удалить фильм", "Нест кардани филм", "Delete movie")}
      </AlertDialogAction>
    </ButtonGroup>
  )
}

type Props = { movies: Movie[]; sessionId: number; setSessionId: (id: number) => void; tickets: boolean }

export default function Inventory({ movies, sessionId, setSessionId, tickets }: Props) {
  const { t, lang } = useLanguage()
  const [movieId, setMovieId] = useState(0)
  const [date, setDate] = useState("")
  const [cinema, setCinema] = useState("")
  const [hall, setHall] = useState("")
  const [limit, setLimit] = useState(3)

  const selected = movies.find(movie => movie.id === movieId)
  const sessions = (selected ? [selected] : movies).flatMap(movie =>
    movie.sessions.map(session => ({ session, movie }))
  )
  const byDate = sessions.filter(({ session }) => !date || session.date === date)
  const byCinema = byDate.filter(({ session }) => !cinema || session.cinema === cinema)
  const filtered = byCinema.filter(({ session }) => !hall || session.hall === hall)
  const current = filtered.find(item => item.session.id === sessionId) ?? filtered[0]
  const movie = selected ?? current?.movie
  const session = current?.session
  useEffect(() => {
    if (session && sessionId !== session.id) setSessionId(session.id)
  }, [session, sessionId, setSessionId])
  const movieSessions = filtered.filter(item => item.movie.id === movie?.id)
  const protectedMovie = movie?.sessions.some(item => item.bookings?.length)
  const protectedHint = t("Фильм с бронями удалить нельзя", "Филми дорои бронро нест кардан мумкин нест", "Movies with bookings cannot be deleted")
  const all = t("Все", "Ҳама", "All")
  const title = (movie: Movie) => lang !== "en" && movie.titleRu || movie.name

  return (
    <Box className={styles.inventory}>
      <Section className={styles.filters}>
        <FieldGroup><Text>{t("Фильм", "Филм", "Movie")}</Text>
          <Select aria-label={t("Фильм", "Филм", "Movie")} value={selected?.id ?? 0} onValueChange={value => {
            setMovieId(Number(value))
            setDate("")
            setCinema("")
            setHall("")
            setSessionId(0)
            setLimit(3)
          }}>
            <SelectItem value="0">{all}</SelectItem>
            {movies.map(item => <SelectItem key={item.id} value={item.id}>{title(item)}</SelectItem>)}
          </Select>
        </FieldGroup>
        <FieldGroup><Text>{t("Дата", "Сана", "Date")}</Text>
          <Select aria-label={t("Дата", "Сана", "Date")} value={date} onValueChange={value => {
            setDate(value)
            setCinema("")
            setHall("")
            setSessionId(0)
            setLimit(3)
          }}>
            <SelectItem value="">{all}</SelectItem>
            {[...new Set(sessions.map(item => item.session.date))].sort().map(day =>
              <SelectItem key={day} value={day}>{day.split("-").reverse().join(".")}</SelectItem>
            )}
          </Select>
        </FieldGroup>
        <FieldGroup><Text>{t("Кинотеатр", "Кинотеатр", "Cinema")}</Text>
          <Select aria-label={t("Кинотеатр", "Кинотеатр", "Cinema")} value={cinema} onValueChange={value => {
            setCinema(value)
            setHall("")
            setSessionId(0)
            setLimit(3)
          }}>
            <SelectItem value="">{all}</SelectItem>
            {[...new Set(byDate.map(item => item.session.cinema))].map(name =>
              <SelectItem key={name}>{name}</SelectItem>
            )}
          </Select>
        </FieldGroup>
        <FieldGroup><Text>{t("Зал", "Толор", "Hall")}</Text>
          <Select aria-label={t("Зал", "Толор", "Hall")} value={hall} onValueChange={value => {
            setHall(value)
            setSessionId(0)
            setLimit(3)
          }}>
            <SelectItem value="">{all}</SelectItem>
            {[...new Set(byCinema.map(item => item.session.hall))].map(name =>
              <SelectItem key={name} value={name}>{hallName(name, lang)}</SelectItem>
            )}
          </Select>
        </FieldGroup>
        <FieldGroup><Text>{t("Сеанс", "Сеанс", "Session")}</Text>
          <Select aria-label={t("Сеанс", "Сеанс", "Session")} value={session?.id ?? ""} disabled={!session} onValueChange={value => {
            setSessionId(Number(value))
            setLimit(3)
          }}>
            {!session && <SelectItem value="">—</SelectItem>}
            {filtered.map(({ session: item, movie }) => (
              <SelectItem key={item.id} value={item.id}>
                #{item.id} · {item.time} · {item.date.split("-").reverse().join(".")} · {title(movie)} · {item.cinema} · {hallName(item.hall, lang)}
              </SelectItem>
            ))}
          </Select>
        </FieldGroup>
      </Section>
      <Section className={styles.bar}>
        {movie && <Box>
          <Heading level={2}>{title(movie)} · {movie.year}</Heading>
          {session && <Paragraph>{session.cinema} · {hallName(session.hall, lang)} · {session.format} · {session.date.split("-").reverse().join(".")} · {session.time}</Paragraph>}
        </Box>}
        {!tickets && <ButtonGroup className={styles.actions}>
          <DialogAdd />
          {movie && <>
            <DialogEdit movie={movie} />
            <AlertDialog key={movie.id}>
              <AlertDialogTrigger className={styles.danger} disabled={protectedMovie} title={protectedMovie ? protectedHint : undefined}>
                {t("Удалить", "Нест кардан", "Delete")}
              </AlertDialogTrigger>
              <AlertDialogPortal>
                <AlertDialogOverlay className={styles.overlay} />
                <AlertDialogContent className={styles.popup}>
                  <ActionForm action={deleteMovie.bind(null, movie.id)} className={styles.panel}>
                    <AlertDialogTitle>{t("Удалить фильм", "Нест кардани филм", "Delete movie")} «{title(movie)}»?</AlertDialogTitle>
                    <AlertDialogDescription>
                      {t("Фильм и все его сеансы будут удалены без возможности восстановления.",
                        "Филм ва ҳамаи сеансҳои он бебозгашт нест мешаванд.",
                        "This movie and all its screenings will be permanently deleted.")}
                    </AlertDialogDescription>
                    <DeleteActions />
                  </ActionForm>
                </AlertDialogContent>
              </AlertDialogPortal>
            </AlertDialog>
          </>}
          {protectedMovie && <Text as="small" className={styles.hint}>{protectedHint}</Text>}
        </ButtonGroup>}
      </Section>
      {tickets ? (
        movie && session?.tickets.length
          ? <Tickets key={session.id} movie={movie} session={session} />
          : <Paragraph role="status">{t("Нет билетов по этим фильтрам", "Чиптаҳо нестанд", "No tickets for these filters")}</Paragraph>
      ) : movie && <Section className={styles.sessionList}>
        {!session && <Paragraph>{t("Сеансов пока нет", "Ҳоло сеанс нест", "No sessions yet")}</Paragraph>}
        {movieSessions.slice(0, limit).map(({ session: item }) => (
          <Link href={"/admin/tickets?session=" + item.id} key={item.id}>
            <Text><Text as="b">{item.time}</Text> · {item.date.split("-").reverse().join(".")}</Text>
            <Text>{item.cinema} · {hallName(item.hall, lang)}</Text>
            <Text>{t("Свободно", "Озод", "Available")} {item.tickets.filter(ticket => !ticket.isBooked).length}/{item.tickets.length}</Text>
            <Decoration className="fa-solid fa-arrow-right" aria-hidden />
          </Link>
        ))}
        {movieSessions.length > limit &&
          <Button className={styles.secondary} onClick={() => setLimit(limit + 3)}>{t("Показать ещё", "Бештар", "Show more")}</Button>}
      </Section>}
    </Box>
  )
}
