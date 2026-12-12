"use client"

import { PageShell, PageHeader, Section, Box } from "@/src/components/ui/layout"
import { Heading, Text, Paragraph, Anchor } from "@/src/components/ui/typography"
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/src/components/ui/card"
import { Badge } from "@/src/components/ui/badge"
import { Decoration } from "@/src/components/ui/Icon"
import { Button, buttonVariants } from "@/src/components/ui/button"
import { Alert } from "@/src/components/ui/alert"
import { Empty } from "@/src/components/ui/empty"
import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { cancelOrder, getOrders, type Order } from "../../server/user.server.actions"
import { LanguageSelect, useLanguage } from "../../components/Language"
import { ThemeToggle } from "../../components/CatalogControls"
import { day, hallName, start } from "../../components/catalog"
import s from "./orders.module.css"

type Props = { initial: Order[] | null; theme:string; initialTime:number }

export default function Tickets({initial,theme,initialTime}: Props) {
  const { t, lang } = useLanguage()
  const [orders,setOrders] = useState(initial)
  const [selected,setSelected] = useState("")
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState(false)
  const [now,setNow] = useState(initialTime)
  const title = t("Мои билеты","Чиптаҳои ман","My tickets")
  const currency = t("сомони","сомонӣ","TJS")
  const home = t("К афише","Ба афиша","Movies")
  const cancel = t("Отменить заказ","Бекор кардани фармоиш","Cancel order")

  useEffect(() => {
    let active = true
    // Import the one receipt kept by the previous version in this tab.
    async function restore() {
      try {
        const saved = sessionStorage.getItem("kadr-receipt")
        const id = saved && JSON.parse(saved).bookingId
        if (!id || typeof id !== "string") return
        const list = await getOrders(id)
        if (active && list?.some(item => item.id === id)) {
          setOrders(list)
          sessionStorage.removeItem("kadr-receipt")
        }
      } catch { return }
    }
    restore()
    const timer = setInterval(() => setNow(new Date().getTime()),30000)
    return () => { active = false; clearInterval(timer) }
  },[])

  async function confirm(order: Order) {
    setBusy(true)
    const ok = await cancelOrder(order.movieId,order.sessionId,order.id)
    const fresh = await getOrders()
    setOrders(fresh)
    setError(!ok)
    setSelected("")
    setNow(new Date().getTime())
    setBusy(false)
  }

  return <PageShell className="frame">
    <PageHeader className="mast">
      <Link className="brand" href="/"><Decoration aria-hidden/>КАДР</Link>
      <Link className={s.home} href="/"><Decoration className="fa-solid fa-arrow-left" aria-hidden="true"/> {home}</Link>
      <ThemeToggle initial={theme}/><LanguageSelect/>
    </PageHeader>
    <Box className={s.heading}>
      <Heading>{title}</Heading>
      <Paragraph>{t("Заказы в этом браузере","Фармоишҳо дар ҳамин браузер","Orders in this browser")}</Paragraph>
    </Box>
    {error && <Alert className="notice">{t("Не удалось отменить заказ. Проверьте статус билета.","Бекор нашуд. Ҳолати чиптаро санҷед.","Could not cancel. Check the ticket status.")}</Alert>}
    {!orders ? <Box className="notice" role="alert">
      {t("Заказы недоступны","Фармоишҳо дастнорасанд","Orders unavailable")}
      <Anchor className={buttonVariants({variant: "primary"})} href="/orders">{t("Повторить","Такрор","Retry")}</Anchor>
    </Box> : !orders.length ? <Empty className="notice">
      {t("Здесь появятся ваши билеты","Чиптаҳоятон ин ҷо пайдо мешаванд","Your tickets will appear here")}
      <Link className={buttonVariants({variant: "primary"})} href="/">{home}</Link>
    </Empty> : <Section className={s.list}>
      {orders.map(order => {
        const expired = start(order) <= now
        const name = lang === "en" ? order.name : order.titleRu || order.name
        const amount = order.cancelledAt ? order.originalTotal : order.total
        return <Card key={order.id} className={s.ticket} data-cancelled={!!order.cancelledAt}>
          <CardHeader className={s.art}><Image unoptimized fill alt="" src={order.image}/></CardHeader>
          <CardContent className={s.body}>
            <Box className={s.code}>
              <Text><Decoration className="fa-solid fa-ticket" aria-hidden="true"/> {order.code || order.id.slice(0,8)}</Text>
              <Text as="b">{order.cancelledAt ? t("Отменён","Бекор шуд","Cancelled") :
                expired ? t("Сеанс прошёл","Намоиш гузашт","Past show") : t("Подтверждён","Тасдиқ шуд","Confirmed")}</Text>
            </Box>
            <CardTitle level={2}>{name}</CardTitle>
            <CardDescription>{order.cinema} · {hallName(order.hall,lang)} · {order.format}</CardDescription>
            <Text as="strong">{day(order.date,lang)} · {order.time}</Text>
            <Box className={s.places}>
              {order.tickets.map(ticket => <Badge key={ticket.id} data-off={order.releasedIds?.includes(ticket.id)}>
                {t("Ряд","Қатор","Row")} {ticket.row} · {t("место","ҷой","seat")} {ticket.seat}
              </Badge>)}
            </Box>
            <CardFooter className={s.bottom}>
              <Text as="strong">{amount} {currency}</Text>
              {!order.cancelledAt && !expired && selected !== order.id &&
                <Button disabled={busy} onClick={() => {setSelected(order.id); setError(false)}}>{cancel}</Button>}
            </CardFooter>
            {selected === order.id && <Box className={s.confirm}>
              <CardDescription>{t("Освободить места?", "Ҷойҳоро озод мекунед?", "Release these seats?")}</CardDescription>
              <Button disabled={busy} onClick={() => setSelected("")}>{t("Оставить","Нигоҳ доштан","Keep tickets")}</Button>
              <Button data-confirm-cancel disabled={busy} onClick={() => confirm(order)}>{busy ? "…" : cancel}</Button>
            </Box>}
          </CardContent>
        </Card>
      })}
    </Section>}
  </PageShell>
}
