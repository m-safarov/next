"use client"

import { Box, ItemGroup, Item } from "@/src/components/ui/layout"
import { Text, Paragraph } from "@/src/components/ui/typography"
import { CardHeader, CardTitle, CardFooter } from "@/src/components/ui/card"
import { Decoration } from "@/src/components/ui/Icon"
import { useEffect, useRef } from "react"
import type { Movie } from "../server/user.server.actions"
import { useLanguage } from "./Language"
import { day, hallName } from "./catalog"
import s from "./SeatPass.module.css"

type Session = Movie["sessions"][number]
type Props = {
  movie: Movie
  session: Session
  selected: Session["tickets"]
  focusId: number | undefined
}

export default function SeatPass({ movie, session, selected, focusId }: Props) {
  const { lang, t } = useLanguage()
  const paper = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const previous = useRef<number[]>([])
  const title = lang === "en" ? movie.name : movie.titleRu || movie.name
  const image = movie.backdrop || movie.image
  const currency = t("сомони", "сомонӣ", "somoni")
  const labels: Record<string, string> = {
    standard: t("Стандарт", "Стандартӣ", "Standard"),
    vip: "VIP",
  }

  useEffect(() => {
    const added = focusId !== undefined && !previous.current.includes(focusId)
    previous.current = selected.map(ticket => ticket.id)
    if (!added || !paper.current) return

    const row = list.current?.querySelector<HTMLElement>("[data-current='true']")
    if (row && list.current) {
      list.current.scrollTop = row.offsetTop + row.offsetHeight - list.current.clientHeight
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    paper.current.getAnimations().forEach(animation => animation.cancel())
    paper.current.animate([
      { transform: "translateZ(0) rotateY(0deg)" },
      { transform: "translateZ(-105px) rotateY(175deg)", offset: .45 },
      { transform: "translateZ(0) rotateY(360deg)" },
    ], { duration: 720, easing: "cubic-bezier(.35,0,.18,1)" })
  }, [focusId, selected])

  return (
    <Box className={s.stage} data-seat-pass="">
      <Box ref={paper} className={s.paper}>
        <Box className={s.reverse} aria-hidden="true">
          <Decoration className={s.mark} />
          <Text as="strong">{t("Кадр", "Кадр", "Kadr")}</Text>
        </Box>
        <Box className={s.face}>
          <CardHeader className={s.hero} style={image ? { backgroundImage: "url(" + JSON.stringify(image) + ")" } : undefined}>
            <Box className={s.brand}>
              <Decoration className={s.mark} aria-hidden="true" />
              {t("Кадр", "Кадр", "Kadr")}
              <Text>{session.format}</Text>
            </Box>
            <CardTitle>{title}</CardTitle>
          </CardHeader>
          <Box className={s.meta}>
            <Box>
              <Text>{t("Кинотеатр", "Кинотеатр", "Cinema")}</Text>
              <Text as="strong">{session.cinema}</Text>
            </Box>
            <Box>
              <Text>{t("Зал", "Толор", "Hall")}</Text>
              <Text as="strong">{hallName(session.hall, lang)}</Text>
            </Box>
            <Box>
              <Text>{day(session.date, lang)}</Text>
              <Text as="strong">{session.time}</Text>
            </Box>
          </Box>
          <Box className={s.tear} aria-hidden="true" />
          {selected.length ? (
            <ItemGroup ref={list} className={s.items} aria-label={t("Выбранные места", "Ҷойҳои интихобшуда", "Selected seats")}>
              {selected.map(ticket => (
                <Item key={ticket.id} data-current={ticket.id === focusId}>
                  <Box>
                    {t("Ряд", "Қатор", "Row")} {ticket.row} · {t("место", "ҷой", "seat")} {ticket.seat}
                    <Text as="small">{labels[ticket.type] ?? ticket.type}</Text>
                  </Box>
                  <Text as="strong">{ticket.price} {currency}</Text>
                </Item>
              ))}
            </ItemGroup>
          ) : (
            <Paragraph className={s.empty}>{session.tickets.every(ticket => ticket.isBooked)
              ? t("Мест нет", "Ҷой нест", "Sold out")
              : t("Выберите места на схеме", "Ҷойҳоро дар нақша интихоб кунед", "Choose seats on the map")}</Paragraph>
          )}
          <CardFooter className={s.stub}>
            <Text>{t("Билет", "Чипта", "Ticket")}</Text>
            <Decoration aria-hidden="true" />
          </CardFooter>
        </Box>
      </Box>
    </Box>
  )
}
