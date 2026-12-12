"use client"

import { PageShell, PageHeader, Navigation, Section, Box, ActionForm } from "@/src/components/ui/layout"
import { Heading, Text, Paragraph } from "@/src/components/ui/typography"
import { Card, CardDescription, CardFooter } from "@/src/components/ui/card"
import { Input } from "@/src/components/ui/input"
import { Badge } from "@/src/components/ui/badge"
import { Decoration } from "@/src/components/ui/Icon"
import { ButtonGroup } from "@/src/components/ui/button-group"
import Link from "next/link"
import { hallName } from "../../components/catalog"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { LanguageSelect, useLanguage } from "../../components/Language"
import { Button } from "@/src/components/ui/button"
import { logout, type Movie } from "../../server/user.server.actions"
import Inventory from "./Inventory"
import styles from "./admin.module.css"

export function AdminUnavailable() {
  const { t } = useLanguage()
  const router = useRouter()
  return <PageShell className={styles.admin}>
    <PageHeader className={styles.bar}>
      <Link className="brand" href="/"><Decoration aria-hidden />КАДР</Link>
      <LanguageSelect />
    </PageHeader>
    <Heading role="alert">{t("Сервер недоступен", "Сервер дастнорас аст", "Server unavailable")}</Heading>
    <Box><Button variant="primary" onClick={() => router.refresh()}>{t("Повторить", "Такрор", "Retry")}</Button></Box>
  </PageShell>
}

type Props = { code?: string; movies: Movie[]; initialSession: number; section: "movies" | "tickets" | "bookings" }

export default function AdminPanel({ movies, initialSession, section, code }: Props) {
  const { lang, t } = useLanguage()
  const router = useRouter()
  const [sessionId, setSessionId] = useState(initialSession || 0)
  const [limit, setLimit] = useState(3)
  const [search, setSearch] = useState(code ?? "")
  const suffix = sessionId ? "?session=" + sessionId : ""
  const bookings = movies.flatMap(movie => movie.sessions.flatMap(session =>
    (session.bookings ?? []).map(booking => ({ movie, session, booking }))
  )).sort((a, b) => b.booking.createdAt.localeCompare(a.booking.createdAt))
  const [seen] = useState(() => new Set(bookings.map(item => item.booking.id)))
  const incoming = bookings.filter(item => !seen.has(item.booking.id)).length

  useEffect(() => {
    const refresh = () => {
      if (!document.hidden && !document.querySelector('dialog[open], [role="dialog"], [role="combobox"][aria-expanded="true"]')) router.refresh()
    }
    const timer = setInterval(refresh, 12000)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      clearInterval(timer)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [router])

  const results = bookings.filter(({ movie, booking, session }) =>
    [movie.name, movie.titleRu, booking.customerName, booking.code, session.cinema].join(" ").toLowerCase().includes(search.toLowerCase().trim())
  )
  const dateFormat = new Intl.DateTimeFormat(lang, {
    day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dushanbe",
  })
  const newLabel = t("Новые заявки", "Дархостҳои нав", "New requests")
  const titles = {
    movies: t("Фильмы и сеансы", "Филмҳо ва сеансҳо", "Movies & sessions"),
    tickets: t("Залы и билеты", "Толорҳо ва чиптаҳо", "Halls & tickets"),
    bookings: t("Заявки", "Дархостҳо", "Bookings"),
  }

  return (
    <PageShell className={styles.admin} lang={lang}>
      <PageHeader className={styles.bar}>
        <Link className="brand" href="/"><Decoration aria-hidden />КАДР</Link>
        <ButtonGroup className={styles.actions}>
          <LanguageSelect />
          <ActionForm action={logout}>
            <Button type="submit" className={styles.secondary}>{t("Выйти", "Баромадан", "Sign out")}</Button>
          </ActionForm>
        </ButtonGroup>
      </PageHeader>
      <Navigation className={styles.tabs}>
        <Link href="/admin" aria-current={section === "movies" ? "page" : undefined}>
          <Decoration className="fa-solid fa-film" aria-hidden /> {t("Фильмы", "Филмҳо", "Movies")}
        </Link>
        <Link href={"/admin/tickets" + suffix} data-tickets aria-current={section === "tickets" ? "page" : undefined}>
          <Decoration className="fa-solid fa-ticket" aria-hidden /> {t("Билеты", "Чиптаҳо", "Tickets")}
        </Link>
        <Link href={"/admin/bookings" + suffix} data-bookings aria-current={section === "bookings" ? "page" : undefined}>
          <Decoration className="fa-solid fa-inbox" aria-hidden /> {titles.bookings}
          <Badge aria-live="polite" title={incoming ? newLabel : undefined}>{incoming ? "+" + incoming : bookings.length}</Badge>
        </Link>
      </Navigation>
      <Box className={styles.bar}>
        <Heading>{titles[section]}</Heading>
        <Badge className={styles.live}>{t("Обновление каждые 12 с", "Навсозӣ ҳар 12 с", "Updates every 12s")}</Badge>
      </Box>
      {section !== "bookings" ? (
        <Inventory movies={movies} sessionId={sessionId} setSessionId={setSessionId} tickets={section === "tickets"} />
      ) : (
        <Section className={styles.bookings}>
          <Input className={styles.search} type="search" value={search}
            aria-label={t("Поиск заявок", "Ҷустуҷӯи дархостҳо", "Search bookings")}
            placeholder={t("Код, имя, фильм или кинотеатр", "Рамз, ном, филм ё кинотеатр", "Code, name, movie or cinema")}
            onChange={e => { setSearch(e.target.value); setLimit(3) }} />
          {!results.length && <Paragraph>{t("Заявок нет", "Дархост нест", "No matching bookings")}</Paragraph>}
          {results.slice(0, limit).map(({ movie, session, booking }) => (
            <Card key={booking.id}>
              <Box>
                <Text as="strong">{lang !== "en" && movie.titleRu || movie.name}</Text>
                <CardDescription>{session.cinema} · {hallName(session.hall, lang)} · {session.date.split("-").reverse().join(".")} · {session.time}</CardDescription>
                {booking.customerName && <CardDescription>{booking.customerName}</CardDescription>}
                <Text as="small">{dateFormat.format(new Date(booking.createdAt))}</Text>
                <Link href={"/admin/tickets?session=" + session.id} className={styles.inline}>
                  {t("Открыть зал", "Кушодани толор", "Open hall")} <Decoration className="fa-solid fa-arrow-right" aria-hidden />
                </Link>
              </Box>
              <Box>
                {booking.tickets.map(ticket => <CardDescription key={ticket.id}
                  className={booking.cancelledAt || booking.releasedIds?.includes(ticket.id) ? styles.removed : undefined}>
                  {t("Ряд", "Қатор", "Row")} {ticket.row} · {t("Место", "Ҷой", "Seat")} {ticket.seat} · {ticket.price} {session.currency}
                </CardDescription>)}
              </Box>
              <CardFooter className={styles.summary}>
                <Text as="strong">{booking.total} {session.currency}</Text>
                {booking.cancelledAt ? <Text>{t("Отменено", "Бекор шуд", "Cancelled")}</Text>
                  : <Text>{t("Забронировано", "Брон шуд", "Reserved")}</Text>}
                {booking.code && <CardDescription>{t("Код", "Рамз", "Code")} <Text as="b">{booking.code}</Text></CardDescription>}
              </CardFooter>
            </Card>
          ))}
          {results.length > limit && <Button className={styles.secondary} onClick={() => setLimit(limit + 3)}>
            {t("Показать ещё", "Бештар", "Show more")}
          </Button>}
        </Section>
      )}
    </PageShell>
  )
}
