"use client"

import { Sidebar, Section, Box, ItemGroup, Item } from "@/src/components/ui/layout"
import { Text, Paragraph } from "@/src/components/ui/typography"
import { CardContent, CardFooter } from "@/src/components/ui/card"
import { Decoration } from "@/src/components/ui/Icon"
import { Button } from "@/src/components/ui/button"
import { ButtonGroup } from "@/src/components/ui/button-group"
import { Alert } from "@/src/components/ui/alert"
import Auditorium from "./Auditorium"
import { useEffect, useRef, useState } from "react"
import { bookTickets, type Movie } from "../server/user.server.actions"
import { useLanguage } from "./Language"
import Checkout from "./Checkout"
import SeatPass from "./SeatPass"
import s from "./Hall.module.css"

type Session = Movie["sessions"][number]
type Props = {
  movie: Movie
  session: Session
  demo: boolean
  onPending: (pending: boolean) => void
  onSessionChange?: (updated: Session) => void
}

export default function Hall({ movie, session, demo, onPending, onSessionChange }: Props) {
  const { t } = useLanguage()
  const [checkout, setCheckout] = useState(false)
  const [receipt, setReceipt] = useState<{ code: string; bookingId: string; total: number } | null>(null)
  const [copied, setCopied] = useState(false)
  const map = useRef<HTMLDivElement>(null)
  const confirmation = useRef<HTMLDivElement>(null)
  const submitting = useRef(false)
  const [tickets, setTickets] = useState(session.tickets)
  const [ids, setIds] = useState<number[]>([])
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<"conflict" | "failed" | "network" | "">("")
  const message = {
    "": "",
    conflict: t("Места уже заняты или цена изменилась. Проверьте схему и выберите заново.",
      "Нарх ё ҷойҳо тағйир ёфтанд. Аз нав интихоб кунед.", "Seats or prices changed. Check the map and choose again."),
    failed: t("Бронь не подтверждена. Обновите страницу и проверьте места.",
      "Брон тасдиқ нашуд. Саҳифаро нав кунед.", "Booking not confirmed. Refresh and check the seats."),
    network: t("Потеряна связь с сервером. Бронь не подтверждена.",
      "Пайвастшавӣ қатъ шуд. Брон тасдиқ нашуд.", "Connection lost. Booking not confirmed."),
  }[error]
  const confirmed = !!receipt
  const labels: Record<string, string> = {
    standard: t("Стандарт", "Стандартӣ", "Standard"),
    vip: "VIP",
    booked: t("Занято", "Банд", "Taken"),
    chosen: t("Выбрано", "Интихоб шуд", "Selected"),
  }
  const rowLabel = t("Ряд", "Қатор", "Row")
  const seatLabel = t("место", "ҷой", "seat")
  const currency = t("сомони", "сомонӣ", "somoni")
  const rows = [...new Set(tickets.map(t => t.row))].sort((a, b) => a - b)
  const focusId = ids.at(-1)
  const focus = tickets.find(ticket => ticket.id === focusId)
  const selected = tickets.filter(t => ids.includes(t.id))
  const total = selected.reduce((sum, t) => sum + Math.round(t.price * 100), 0) / 100

  useEffect(() => {
    if (!receipt) return
    confirmation.current?.focus({ preventScroll: true })
    confirmation.current?.scrollIntoView({ block: "center", behavior: "instant" })
    const timer = window.setTimeout(() => window.location.replace("/orders"), 2600)
    return () => window.clearTimeout(timer)
  }, [receipt])

  async function copyCode() {
    if (!receipt) return
    try {
      await navigator.clipboard.writeText(receipt.code)
      setCopied(true)
    } catch {
      const text = confirmation.current?.querySelector("code")
      if (text) window.getSelection()?.selectAllChildren(text)
    }
  }

  function toggle(id: number) {
    if (!ids.includes(id) && map.current && map.current.getBoundingClientRect().top < -80) {
      map.current.scrollIntoView({ block: "start", behavior: "instant" })
    }
    setError("")
    setIds(ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id])
  }

  async function reserve() {
    if (demo || !selected.length || submitting.current || confirmed) return
    if (!window.confirm(t("Забронировать места без оплаты?", "Ҷойҳоро бе пардохт брон мекунед?", "Reserve these seats without payment?"))) return
    submitting.current = true
    setPending(true)
    onPending(true)
    setError("")
    try {
      const seats = selected.map(ticket => ({ id: ticket.id, price: ticket.price }))
      const result = await bookTickets(movie.id, session.id, seats)
      const fresh = result.session
      if (result.status === 200) {
        setReceipt({
          code: String(result.code ?? ""),
          bookingId: result.bookingId ?? "",
          total: result.total ?? total,
        })
        const updated = fresh ?? {
          ...session,
          tickets: tickets.map(t => ids.includes(t.id) ? { ...t, isBooked: true } : t),
        }
        setTickets(updated.tickets)
        onSessionChange?.(updated)
      } else if (result.status === 409 && fresh) {
        setTickets(fresh.tickets)
        onSessionChange?.(fresh)
        setIds([])
        setError("conflict")
      } else {
        setError("failed")
      }
    } catch {
      setError("network")
    } finally {
      submitting.current = false
      setPending(false)
      onPending(false)
    }
  }

  return (
    <Section id="hall" className={s.hall} aria-label={t("Выбор мест", "Интихоби ҷой", "Seat selection")}>
      <Box ref={map} className={s.map} data-tier={session.hall}>
        <Auditorium session={session} backdrop={movie.backdrop || movie.image} ids={ids} />
        <Box className={s.rows}>
          {rows.map(row => {
            const seats = tickets.filter(t => t.row === row).sort((a, b) => a.seat - b.seat)
            return (
              <ButtonGroup className={s.row} aria-label={rowLabel + " " + row} key={row}>
                <Text>{row}</Text>
                {seats.map((ticket, index) => {
                  const active = ids.includes(ticket.id) && !confirmed
                  const state = ticket.isBooked ? "booked" : active ? "chosen" : ticket.type
                  const name = [rowLabel + " " + row, seatLabel + " " + ticket.seat, labels[ticket.type],
                    ticket.price + " " + currency, ticket.isBooked ? labels.booked : ""].filter(Boolean).join(", ")
                  return (
                    <Button
                      type="button" key={ticket.id} title={name} aria-label={name} aria-pressed={active}
                      className={s.seat + " " + s[state]} disabled={ticket.isBooked || pending || confirmed}
                      data-aisle={seats.length === 9 ? index === 3 || index === 6 : index === Math.ceil(seats.length / 2)}
                      onClick={() => toggle(ticket.id)}
                    >
                      <Text as="b">{active ? "✓" : ticket.isBooked ? "×" : ""}{ticket.seat}</Text>
                      <Text as="small">{ticket.price}</Text>
                    </Button>
                  )
                })}
                <Text>{row}</Text>
              </ButtonGroup>
            )
          })}
        </Box>
        <ItemGroup className={s.legend}>
          {Object.entries(labels).map(([key, name]) => (
            <Item key={key}><Decoration className={s[key]} aria-hidden="true">{key === "chosen" ? "✓" : key === "booked" ? "×" : ""}</Decoration>{name}</Item>
          ))}
        </ItemGroup>
        <Paragraph className={s.caption}>{t("Цены в сомони", "Нархҳо бо сомонӣ", "Prices in somoni")}</Paragraph>
      </Box>
      <Sidebar className={s.receipt}>
        <CardContent className={s.details}>
          <SeatPass movie={movie} session={session} selected={selected} focusId={focusId} />
        </CardContent>
        <CardFooter className={s.footer}>
          {focus && !confirmed && <Box key={focus.id} className={s.flight} aria-hidden="true">
            <Text as="b">{rowLabel} {focus.row} · {seatLabel} {focus.seat}</Text>
            <Text>{focus.price} {currency}</Text>
          </Box>}
          {demo && <Paragraph>{t("Прототип · бронь недоступна", "Прототип · брон дастнорас аст", "Prototype · booking unavailable")}</Paragraph>}
          {message && <Alert>{message}</Alert>}
          {receipt && <Box ref={confirmation} tabIndex={-1} role="status" className={s.success}>
            <Text as="b">✓ {t("Бронь подтверждена", "Брон тасдиқ шуд", "Booking confirmed")}</Text>
            <Text className={s.reference}>{t("Номер брони", "Рақами брон", "Reference")} · {receipt.bookingId}</Text>
            <Text as="code">{receipt.code}</Text>
          </Box>}
          <ButtonGroup className={s.actions}>
            <Box aria-live="polite" aria-atomic="true">
              <Text as="small">{t("Итого", "Ҳамагӣ", "Total")} · {ids.length}</Text>
              <Text as="strong">{receipt?.total ?? total} {currency}</Text>
            </Box>
            {confirmed ? (
              <Button type="button" variant="primary" onClick={copyCode}>
                {copied ? t("Скопировано", "Нусха шуд", "Copied") : t("Копировать код", "Нусхаи рамз", "Copy code")}
              </Button>
            ) : (
              <>
                <Button type="button" variant="primary" disabled={!ids.length || pending} onClick={() => setCheckout(true)}>
                  {t("Демо-оплата", "Пардохти намоишӣ", "Demo payment")}
                </Button>
                <Button type="button" variant="outline" disabled={demo || !ids.length || pending} onClick={reserve}>
                  {pending ? t("Бронируем…", "Интизор шавед…", "Booking…") : t("Забронировать", "Брон кардан", "Book seats")}
                </Button>
              </>
            )}
          </ButtonGroup>
        </CardFooter>
      </Sidebar>
      {checkout && <Checkout movie={movie} session={session} tickets={selected} total={total}
        onCancel={() => setCheckout(false)} />}
    </Section>
  )
}
