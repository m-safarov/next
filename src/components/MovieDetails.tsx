import { Box } from "@/src/components/ui/layout"
import { Heading, Text, Paragraph, Anchor } from "@/src/components/ui/typography"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/src/components/ui/card"
import { ButtonGroup } from "@/src/components/ui/button-group"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import type { Movie } from "../server/user.server.actions"
import { Button, buttonVariants } from "@/src/components/ui/button"
import Icon from "@/src/components/ui/Icon"
import Hall from "./Hall"
import Poster from "./Poster"
import { day, genre, hallName, price, start, summarize, unique } from "./catalog"
import { useLanguage } from "./Language"
import styles from "./Hall.module.css"

type Props = {
  movie: Movie
  now: number
  demo: boolean
  query: Record<string, string>
  back: string
}

export default function MovieDetails({ movie, now, demo, query, back }: Props) {
  const { lang, t } = useLanguage()
  const [sessions, setSessions] = useState(movie.sessions)
  const [date, setDate] = useState(query.date || "")
  const [cinema, setCinema] = useState(query.cinema || "")
  const [sessionId, setSessionId] = useState(Number(query.session) || 0)
  const [pending, setPending] = useState(false)
  const all = sessions.filter(s => start(s) > now || (pending && sessionId === s.id))
    .sort((a, b) => start(a) - start(b))
  const dates = unique(all.map(s => s.date))
  const chosenDate = dates.includes(date) ? date : dates[0]
  const byDate = all.filter(s => s.date === chosenDate)
  const cinemas = unique(byDate.map(s => s.cinema))
  const selectedCinema = cinemas.includes(cinema) ? cinema : ""
  const times = byDate.filter(s => !selectedCinema || s.cinema === selectedCinema)
  const session = times.find(s => s.id === sessionId)
  const halls = ["Стандарт", "VIP", "Люкс"]
  const groups = halls.map(hall => times.filter(show => hallName(show.hall, "ru") === hall))
  const title = lang === "en" ? movie.name : movie.titleRu || movie.name

  function showButton(s: Movie["sessions"][number]) {
    const show = summarize(s)
    return <Button key={s.id} className={"timeRow " + styles.time} aria-pressed={s.id === sessionId}
      data-tier={hallName(s.hall, "ru")} disabled={pending || (!show.free && sessionId !== s.id)} onClick={() => setSessionId(s.id)}>
      <Text as="strong">{hallName(s.hall, lang)}</Text>
      <Text as="b">{s.time} · {s.format}</Text>
      <Text>{day(s.date, lang)} · {s.cinema}</Text>
      <Text>{t("Свободно", "Ҷойҳои холӣ", "Available")} {show.free}</Text>
      <Text as="em">{price(show, lang)}</Text>
    </Button>
  }

  return <>
    <Link prefetch={false} href={back} className={"back " + styles.back}>← {t("Афиша", "Афиша", "Now showing")}</Link>
    <Card className={styles.film}>
      {movie.backdrop && <Image unoptimized fill src={movie.backdrop} alt="" loading="eager" className={styles.scene} />}
      <Box className={styles.poster}><Poster movie={movie} eager /></Box>
      <CardHeader className={styles.intro}>
        <CardTitle level={1}>{title}</CardTitle>
        <CardDescription>{title !== movie.name && movie.name + " · "}{movie.year} · {genre(movie.genre, lang)} · {movie.durationMinutes} {t("мин", "дақ", "min")}</CardDescription>
        <CardDescription>{t("Режиссёр", "Коргардон", "Director")} · {movie.director}</CardDescription>
      </CardHeader>
      <CardContent className={styles.synopsis}>
        <CardDescription>{t(movie.descriptionRu || movie.description, movie.description, movie.descriptionEn || movie.description)}</CardDescription>
        {movie.video && <Anchor className={buttonVariants({variant: "trailer"})} href={movie.video} target="_blank" rel="noreferrer">
          <Icon name="play" size={16} filled/> {t("Трейлер", "Трейлер", "Trailer")}
        </Anchor>}
      </CardContent>
    </Card>
    <Box className={styles.heading}>
      <Heading level={2}>{t("Расписание", "Ҷадвали намоиш", "Showtimes")}</Heading>
      <Paragraph>{t("Время Душанбе", "Вақти Душанбе", "Dushanbe time")} · UTC+5</Paragraph>
    </Box>
    {dates.length > 0 && <>
      <ButtonGroup className="pills" aria-label={t("Дата", "Сана", "Date")}>
        {dates.map(d => <Button key={d} disabled={pending} aria-pressed={chosenDate === d}
          onClick={() => { setDate(d); setCinema(""); setSessionId(0) }}>{day(d, lang)}</Button>)}
      </ButtonGroup>
      <ButtonGroup className="pills" aria-label={t("Кинотеатр", "Кинотеатр", "Cinema")}>
        {["", ...cinemas].map(c => <Button key={c} disabled={pending} aria-pressed={c === selectedCinema}
          onClick={() => { setCinema(c); setSessionId(0) }}>{c || t("Все кинотеатры", "Ҳама", "All cinemas")}</Button>)}
      </ButtonGroup>
    </>}
    {!times.length && <Paragraph className="notice">{t("Нет подходящих сеансов", "Сеанс ёфт нашуд", "No upcoming showtimes")}</Paragraph>}
    {times.length > 0 && <ButtonGroup className={styles.choices} aria-label={t("Зал", "Толор", "Hall")}>
      {groups.map((group, index) => group.length ? group.map(showButton) : (
        <Button key={halls[index]} className={styles.time} disabled data-tier={halls[index]}>
          <Text as="strong">{hallName(halls[index], lang)}</Text>
          <Text>{t("Нет сеансов", "Сеанс нест", "No shows")}</Text>
        </Button>
      ))}
    </ButtonGroup>}
    {session && <Hall key={session.id} session={session} movie={movie} demo={demo}
      onPending={setPending}
      onSessionChange={updated => setSessions(list => list.map(s => s.id === updated.id ? updated : s))}/>}
  </>
}
