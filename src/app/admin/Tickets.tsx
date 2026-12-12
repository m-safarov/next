import { Box, ActionForm } from "@/src/components/ui/layout"
import { Text, Paragraph } from "@/src/components/ui/typography"
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/src/components/ui/table"
import { FieldGroup } from "@/src/components/ui/field"
import { Input } from "@/src/components/ui/input"
import { Label } from "@/src/components/ui/label"
import { Badge } from "@/src/components/ui/badge"
import { Decoration } from "@/src/components/ui/Icon"
import { ButtonGroup } from "@/src/components/ui/button-group"
import { Alert } from "@/src/components/ui/alert"
import { memo, useRef, useState } from "react"
import Link from "next/link"
import Auditorium from "../../components/Auditorium"
import { useLanguage } from "../../components/Language"
import { Button } from "@/src/components/ui/button"
import {
  Dialog, DialogClose, DialogContent, DialogOverlay, DialogPortal, DialogTitle,
} from "@/src/components/ui/dialog"
import Select, { SelectItem } from "@/src/components/ui/Select"
import { updatePrice, type Movie } from "../../server/user.server.actions"
import styles from "./admin.module.css"

type Session = Movie["sessions"][number]
type Ticket = Session["tickets"][number]

// Keep the current 3D camera when polling returns the same seating plan.
const Preview = memo(Auditorium, (a, b) =>
  a.session.id === b.session.id && a.ids === b.ids && a.backdrop === b.backdrop &&
  JSON.stringify(a.session.tickets) === JSON.stringify(b.session.tickets)
)

export default function Tickets({ movie, session }: { movie: Movie; session: Session }) {
  const { t } = useLanguage()
  const [ids, setIds] = useState<number[]>([])
  const [limit, setLimit] = useState(3)
  const [type, setType] = useState("standard")
  const [booked, setBooked] = useState(false)
  const ticket = session.tickets.find(item => item.id === ids[0]) ?? session.tickets[0]
  const rows = [...new Set(session.tickets.map(item => item.row))].sort((a,b) => a-b)
  const available = t("Свободно", "Озод", "Available")
  const taken = t("Занято", "Банд", "Booked")
  const owner = t("Зритель", "Тамошобин", "Customer")
  const booking = session.bookings?.find(order => !order.cancelledAt &&
    !order.releasedIds?.includes(ticket.id) && order.tickets.some(item => item.id === ticket.id))
  const customer = ticket.customerName || booking?.customerName
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")
  const [saved, setSaved] = useState(0)
  const [editing, setEditing] = useState(false)
  const priceInput = useRef<HTMLInputElement>(null)
  const categories: Record<string, string> = {
    standard: t("Стандарт", "Стандарт", "Standard"),
    vip: "VIP",
  }
  const row = t("Ряд", "Қатор", "Row")
  const seat = t("Место", "Ҷой", "Seat")
  const price = t("Цена", "Нарх", "Price")
  const category = t("Категория", "Навъ", "Category")
  const edit = t("Изменить", "Тағйир додан", "Edit")


  function open(item: Ticket) {
    setIds([item.id])
    setError("")
    setSaved(0)
    setBooked(item.isBooked)
    setType(item.type)
    setEditing(true)
  }

  async function save(form: FormData) {
    const value = String(form.get("price")).trim().replace(",", ".")
    if (!/^\d+([.]\d{1,2})?$/.test(value) || !Number.isFinite(Number(value))) {
      setError(t("Укажите цену от 0 с точностью до двух знаков", "Нархро дуруст ворид кунед", "Enter a non-negative price with up to two decimal places"))
      return
    }
    form.set("price", value)
    if (booked !== ticket.isBooked) {
      form.set("isBooked", String(booked))
      form.set("expectedBooking", booking?.id ?? "")
    }
    setPending(true)
    const failure = t("Не удалось сохранить. Проверьте данные и повторите.", "Сабт нашуд. Аз нав кӯшиш кунед.", "Unable to save. Check your input and try again.")
    try {
      const result = await updatePrice(movie.id, session.id, ticket.id, form)
      if (!result.ok) return setError(failure)
      setEditing(false)
      setSaved(ticket.id)
    } catch {
      setError(failure)
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <Box className={styles.workbench}>
        <Box className={styles.preview}>
          <Preview session={session} ids={ids} backdrop={movie.backdrop || movie.image} />
        </Box>
        <Box className={styles.plan}>
          <Box className={styles.legend}>
            <Text>{categories.standard}</Text><Text>VIP</Text><Text>{taken}</Text>
          </Box>
          <Box className={styles.screen}>{t("Экран", "Экран", "Screen")}</Box>
          {rows.map(number => {
            const seats = session.tickets.filter(item => item.row === number).sort((a,b) => a.seat-b.seat)
            return <Box className={styles.seats} key={number}>
              <Text>{number}</Text>
              {seats.map(item =>
                <Button type="button" key={item.id} data-seat-id={item.id}
                  aria-label={[row+" "+number, seat+" "+item.seat, categories[item.type], item.isBooked ? taken : available].join(", ")}
                  data-category={item.type} data-booked={item.isBooked} aria-pressed={item.id === ids[0]}
                  onClick={() => {setSaved(0); setIds([item.id])}}>
                  {item.isBooked && <Decoration className="fa-solid fa-lock" aria-hidden />}{item.seat}
                </Button>
              )}
            </Box>
          })}
          {ids.length ? <Box className={styles.selected}>
            <Box>
              <Text as="strong">{row} {ticket.row} · {seat} {ticket.seat} · {ticket.price} {session.currency}</Text>
              <Paragraph>{categories[ticket.type]} · {ticket.isBooked ? taken : available}</Paragraph>
              {ticket.isBooked && customer && <Paragraph>{owner} · {customer}</Paragraph>}
              {ticket.isBooked && booking?.code &&
                <Link className={styles.inline} href={"/admin/bookings?session="+session.id+"&code="+encodeURIComponent(booking.code)}>
                  {booking.code} <Decoration className="fa-solid fa-arrow-right" aria-hidden />
                </Link>}
            </Box>
            <Button variant="primary" data-edit-selected onClick={() => open(ticket)}>{edit}</Button>
          </Box> : <Paragraph>{t("Выберите кресло для просмотра и редактирования", "Барои дидан ва таҳрир курсиро интихоб кунед", "Select a seat to preview and edit")}</Paragraph>}
          {saved === ticket.id && <Badge role="status">{t("Сохранено", "Сабт шуд", "Saved")}</Badge>}
        </Box>
      </Box>
      <Table className={styles.table}>
        <TableHeader><TableRow>
          <TableHead>ID</TableHead><TableHead>{row}</TableHead><TableHead>{seat}</TableHead><TableHead>{category}</TableHead><TableHead>{price}</TableHead><TableHead>{t("Статус", "Ҳолат", "Status")}</TableHead><TableHead></TableHead>
        </TableRow></TableHeader>
        <TableBody>
          {session.tickets.slice(0,limit).map(item => (
            <TableRow key={item.id}>
              <TableCell>#{item.id}</TableCell>
              <TableCell data-label={row}>{item.row}</TableCell>
              <TableCell data-label={seat}>{item.seat}</TableCell>
              <TableCell data-type={item.type}>{categories[item.type]}</TableCell>
              <TableCell>{item.price} {session.currency}</TableCell>
              <TableCell data-booked={item.isBooked}>{item.isBooked ? (t("Занято", "Банд", "Booked")) : (t("Свободно", "Озод", "Available"))}</TableCell>
              <TableCell>
                <Button className={styles.secondary} aria-label={edit + " #" + item.id} onClick={() => open(item)}>{edit}</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {session.tickets.length > limit &&
        <Button className={styles.secondary} onClick={() => setLimit(limit + 3)}>{t("Показать ещё", "Бештар", "Show more")}</Button>}
      <Dialog open={editing} onOpenChange={value => {
        if (!pending) setEditing(value)
      }}>
        <DialogPortal>
          <DialogOverlay className={styles.overlay} />
          <DialogContent className={styles.popup} initialFocus={priceInput}>
            <ActionForm key={[ticket.id, ticket.type, ticket.price].join()} className={styles.panel}
              action={save} onReset={event => event.preventDefault()}>
              <DialogTitle>{t("Билет", "Чипта", "Ticket")} #{ticket.id}</DialogTitle>
              <Paragraph>{row} {ticket.row} · {seat} {ticket.seat}</Paragraph>
              <FieldGroup className={styles.field}>{category}
                <Select aria-label={category} name="type" value={type} onValueChange={setType} disabled={pending}>
                  {Object.entries(categories).map(([key, name]) => <SelectItem key={key} value={key}>{name}</SelectItem>)}
                </Select>
              </FieldGroup>
              <Label>{price}, {session.currency}
                <Input ref={priceInput} name="price" inputMode="decimal" defaultValue={ticket.price} disabled={pending} />
              </Label>
              <FieldGroup className={styles.field}>{t("Статус", "Ҳолат", "Status")}
                <Select aria-label={t("Статус", "Ҳолат", "Status")} value={booked ? "true" : "false"} disabled={pending}
                  onValueChange={value => setBooked(value === "true")}>
                  <SelectItem value="false">{available}</SelectItem>
                  <SelectItem value="true">{taken}</SelectItem>
                </Select>
              </FieldGroup>
              {ticket.isBooked && customer && <Paragraph>{owner} · {customer}</Paragraph>}
              {booked && !ticket.isBooked &&
                <Label>{owner}<Input name="customerName" minLength={2} maxLength={60} disabled={pending} /></Label>}
              {!booked && ticket.isBooked &&
                <Paragraph>{t("После сохранения это место снова поступит в продажу.", "Пас аз сабт ҷой боз дастрас мешавад.", "Saving will make this seat available again.")}</Paragraph>}
              {error && <Alert>{error}</Alert>}
              <ButtonGroup className={styles.actions}>
                <DialogClose type="button" disabled={pending} className={styles.secondary}>
                  {t("Отмена", "Бекор кардан", "Cancel")}
                </DialogClose>
                <Button type="submit" variant="primary" disabled={pending}>{pending ? "…" : t("Сохранить", "Сабт кардан", "Save")}</Button>
              </ButtonGroup>
            </ActionForm>
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </>
  )
}
