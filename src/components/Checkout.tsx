"use client"

// React adaptation of Aiyannisar/NWQmKeV. MIT notices in public/card.
import { Box } from "@/src/components/ui/layout"
import { Text, Paragraph } from "@/src/components/ui/typography"
import { FieldSet, FieldLegend, FieldGroup } from "@/src/components/ui/field"
import { Input } from "@/src/components/ui/input"
import { Label } from "@/src/components/ui/label"
import { ButtonGroup } from "@/src/components/ui/button-group"
import { Alert } from "@/src/components/ui/alert"
import {useState} from "react"
import {Dialog, DialogContent, DialogOverlay, DialogPortal, DialogTitle} from "@/src/components/ui/dialog"
import {Button} from "@/src/components/ui/button"
import Select, { SelectItem } from "@/src/components/ui/Select"
import Icon, { Decoration } from "@/src/components/ui/Icon"
import {useLanguage} from "./Language"
import {day, hallName, type Session} from "./catalog"
import type {Movie} from "../server/user.server.actions"
import s from "./Checkout.module.css"

type Props = {
  movie: Movie
  session: Session
  tickets: Session["tickets"]
  total: number
  onCancel: () => void
}

const months = Array.from({length:12},(_,i)=>String(i+1).padStart(2,"0"))

export default function Checkout({movie,session,tickets,total,onCancel}: Props) {
  const {t,lang} = useLanguage()
  const [number,setNumber] = useState("")
  const [holder,setHolder] = useState("")
  const [month,setMonth] = useState("")
  const [year,setYear] = useState("")
  const [cvv,setCvv] = useState("")
  const [field,setField] = useState("")
  const [background,setBackground] = useState(4)
  const [error,setError] = useState("")
  const [code,setCode] = useState("")
  const [paid, setPaid] = useState(false)
  const promo = code.trim().toUpperCase() === "SOFTCLUB"
  const amount = promo ? Math.round(total * 100 / 2) / 100 : total
  const thisYear = new Date().getFullYear()

  const close = t("Отмена","Бекор кардан","Cancel")
  const name = t("Владелец карты","Соҳиби корт","Card holder")
  const expire = t("Срок действия","Муҳлати корт","Expiration date")
  const currency = t("сомони","сомонӣ","TJS")
  const brand = number.startsWith("5") ? "mastercard" : "visa"
  const flipped = field === "cvv"
  const title = lang === "en" ? movie.name : movie.titleRu || movie.name

  function pay() {
    if (code.trim() && !promo) return setError(t("Промокод не найден","Рамзи тахфиф ёфт нашуд","Invalid promo code"))
    // Дар намоиш кортро холӣ мондан мумкин аст.
    if (!number && !holder && !month && !year && !cvv) return setPaid(true)
    if (number.length !== 16) return setError(t("Введите 16 цифр","16 рақам ворид кунед","Enter 16 digits"))
    if (!/^[\p{L}][\p{L} .’'-]{1,23}$/u.test(holder.trim())) {
      return setError(t("Укажите имя буквами","Номро бо ҳарф нависед","Enter a name using letters"))
    }
    if (!year || !month || new Date(Number(year),Number(month),1).getTime() <= Date.now()) {
      return setError(t("Проверьте месяц и год","Моҳ ва солро санҷед","Check expiry month and year"))
    }
    if (cvv.length !== 3) return setError(t("CVV должен содержать 3 цифры","CVV бояд 3 рақам бошад","Enter 3 digits for CVV"))
    // Card number, expiry and CVV never leave this component.
    setPaid(true)
  }

  return <Dialog open onOpenChange={open => {if (!open) onCancel()}}>
    <DialogPortal>
      <DialogOverlay className={s.overlay}/>
      <DialogContent className={s.checkout}>
        <Box className={s.wrapper}>
          <DialogTitle className={s.title}>{t("Демо-оплата","Пардохти намоишӣ","Demo payment")}</DialogTitle>
          <Button className={s.close} aria-label={close} onClick={onCancel}>
            <Icon name="close" size={20}/>
          </Button>
          {paid ? <Box className={s.success}>
            <Text as="strong" role="status">{t("Демо-оплата прошла успешно","Пардохти намоишӣ муваффақ шуд","Demo payment successful")}</Text>
            <Text as="b">{amount} {currency}</Text>
            <Paragraph>{t("Деньги не списаны. Места не забронированы.","Пул гирифта нашуд. Ҷойҳо брон нашуданд.","No money was charged. No seats were reserved.")}</Paragraph>
            <Button className={s.pay} onClick={onCancel}>{t("Готово","Тайёр","Done")}</Button>
          </Box> : <>
          <Button className={s.card} data-flipped={flipped}
            onClick={() => setField(flipped ? "" : "cvv")}
            aria-label={t("Перевернуть карту","Кортро гардонед","Flip card")}>
            <Text className={s.front} style={{backgroundImage:"url(/card/"+background+".jpeg)"}}>
              <Text className={s.focus} data-field={field}/>
              <Text className={s.chip}/>
              <Text className={s.logo} style={{backgroundImage:"url(/card/"+brand+".png)"}}/>
              <Text className={s.number}>
                {number.padEnd(16,"#").split("").map((digit,i) => (
                  <Text key={i}><Text as="b" key={digit}>{digit !== "#" && i >= 4 && i < 12 ? "•" : digit}</Text></Text>
                ))}
              </Text>
              <Text className={s.holder}>
                <Text as="small">{name}</Text><Text as="strong" key={holder}>{holder || "—"}</Text>
              </Text>
              <Text className={s.expires}>
                <Text as="small">{t("До","То","Expires")}</Text>
                <Text as="strong" key={month+year}>{month || "MM"}/{year.slice(-2) || "YY"}</Text>
              </Text>
            </Text>
            <Text className={s.back} style={{backgroundImage:"url(/card/"+background+".jpeg)"}}>
              <Text className={s.band}/>
              <Text className={s.code}>CVV<Text as="b">{"•".repeat(cvv.length)}</Text></Text>
              <Text className={s.logo} style={{backgroundImage:"url(/card/"+brand+".png)"}}/>
            </Text>
          </Button>
          <Box className={s.panel} onInput={() => setError("")}>
            <ButtonGroup className={s.tools}>
              <Text>{t("Можно без карты · Без брони и списания","Корт шарт нест · Бе брон ва пардохти воқеӣ","Card optional · No booking or charge")}</Text>
              {[4,9,14].map((id,index) => <Button key={id} aria-pressed={background===id}
                aria-label={t("Фон","Замина","Background")+" "+(index+1)}
                onClick={()=>setBackground(id)} style={{backgroundImage:"url(/card/"+id+".jpeg)"}}/>)}
            </ButtonGroup>
            <FieldGroup className={s.line}>
              <Label htmlFor="demo-number">{t("Номер карты","Рақами корт","Card number")}</Label>
            </FieldGroup>
            <Input id="demo-number" autoComplete="off" inputMode="numeric" placeholder="#### #### #### ####"
              value={number.replace(/(.{4})(?=.)/g,"$1 ")}
              onFocus={()=>setField("number")} onBlur={()=>setField("")}
              onChange={e=>setNumber(e.target.value.replace(/\D/g,"").slice(0,16))}/>
            <Label>{name}
              <Input autoComplete="off" value={holder} maxLength={24} placeholder={name}
                onFocus={()=>setField("name")} onBlur={()=>setField("")} onChange={e=>setHolder(e.target.value.replace(/[^\p{L} .’'-]/gu,""))}/>
            </Label>
            <Box className={s.row}>
              <FieldSet>
                <FieldLegend>{expire}</FieldLegend>
                <Box>
                  <Select aria-label={t("Месяц","Моҳ","Month")} value={month}
                    onFocus={()=>setField("expiry")} onBlur={()=>setField("")} onValueChange={setMonth}>
                    <SelectItem value="">MM</SelectItem>
                    {months.map(m=><SelectItem key={m}>{m}</SelectItem>)}
                  </Select>
                  <Select aria-label={t("Год","Сол","Year")} value={year}
                    onFocus={()=>setField("expiry")} onBlur={()=>setField("")} onValueChange={setYear}>
                    <SelectItem value="">YYYY</SelectItem>
                    {Array.from({length:12},(_,i)=><SelectItem key={i}>{thisYear+i}</SelectItem>)}
                  </Select>
                </Box>
              </FieldSet>
              <Label>CVV
                <Input value={cvv} type="text" inputMode="numeric" autoComplete="off" placeholder="•••"
                  onFocus={()=>setField("cvv")} onBlur={()=>setField("")}
                  onChange={e=>setCvv(e.target.value.replace(/\D/g,"").slice(0,3))}/>
              </Label>
            </Box>
            <Box className={s.order}>
              <Text as="b">{title}</Text> · {session.cinema} · {hallName(session.hall,lang)} · {day(session.date,lang)} · {session.time}
              <Paragraph>{tickets.map(ticket => t("Ряд ","Қатор ","Row ") + ticket.row + t(", место ",", ҷой ",", seat ") + ticket.seat).join(" · ")}</Paragraph>
            </Box>
            <FieldGroup className={s.promo}>
              <Input data-promo aria-label={t("Промокод","Рамзи тахфиф","Promo code")}
                placeholder={t("Промокод","Рамзи тахфиф","Promo code")} autoComplete="off"
                value={code} maxLength={24}
                onChange={e => {setCode(e.target.value.toUpperCase()); setError("")}}/>
              <Button type="button" disabled={!code}
                onClick={() => {setCode(""); setError("")}}>
                {t("Убрать","Гирифтан","Remove")}
              </Button>
            </FieldGroup>
            {promo && <Box className={s.coupon} role="status">
              <Decoration className="fa-solid fa-ticket" aria-hidden="true"/> SOFTCLUB −50%
              <Text as="del">{total} {currency}</Text><Text as="b">{amount} {currency}</Text>
            </Box>}
            {error && <Alert>{error}</Alert>}
            <Button className={s.pay} data-pay onClick={pay}>
              {t("Оплатить","Пардохт","Pay") + " · " + amount + " " + currency}
            </Button>
          </Box>
          </>}
        </Box>
      </DialogContent>
    </DialogPortal>
  </Dialog>
}
