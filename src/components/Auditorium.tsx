"use client"

import { Section, Box, CinemaCanvas } from "@/src/components/ui/layout"
import { Text } from "@/src/components/ui/typography"
import { Decoration } from "@/src/components/ui/Icon"
import { Button } from "@/src/components/ui/button"
import { ButtonGroup } from "@/src/components/ui/button-group"
import { useEffect, useRef, useState } from "react"
import { hallName, type Session } from "./catalog"
import { useLanguage } from "./Language"
import type { createTheater } from "./cinemaScene"
import s from "./Auditorium.module.css"

type Props = { session: Session; backdrop: string; ids: number[] }

export default function Auditorium({ session, backdrop, ids }: Props) {
  const { lang, t } = useLanguage()
  const panel = useRef<HTMLElement>(null)
  const [canExpand, setCanExpand] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const view = useRef<ReturnType<typeof createTheater> | null>(null)
  const drag = useRef({ x: 0, y: 0, moved: false })
  const [loaded, setLoaded] = useState<Session | null>(null)
  const ready = loaded === session
  const [failed, setFailed] = useState(false)
  const [spin, setSpin] = useState(false)
  const [overview, setOverview] = useState<number[] | null>(null)
  const [reduce, setReduce] = useState(false)
  const focusId = ids.at(-1)
  const seat = session.tickets.find(ticket => ticket.id === focusId)
  const fromSeat = !!seat && overview !== ids
  const expand = expanded ? t("Свернуть", "Хурд кардан", "Exit fullscreen") :
    t("На весь экран", "Экрани пурра", "Fullscreen")
  const reset = t("К экрану", "Ба экран", "Face screen")
  const tap = spin ? t("Нажмите, чтобы остановить", "Барои боздоштан пахш кунед", "Tap to stop") :
    t("Нажмите для поворота", "Барои гардиш пахш кунед", "Tap to turn") + (reduce ? " 90°" : " 360°")
  const hint = t("Вращайте мышью, пальцем или стрелками", "Бо муш, ангушт ё тирчаҳо гардонед", "Drag or use arrow keys to look around")

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => {
      setReduce(motion.matches)
      setCanExpand(document.fullscreenEnabled)
    }
    const full = () => setExpanded(document.fullscreenElement === panel.current)
    document.addEventListener("fullscreenchange",full)
    sync()
    motion.addEventListener("change", sync)
    let active = true
    let frame = 0
    import("./cinemaScene").then(({ createTheater }) => {
      if (!active || !canvas.current) return
      view.current = createTheater(canvas.current, session, backdrop, setSpin)
      frame = requestAnimationFrame(() => setLoaded(session))
    }).catch(() => { if (active) setFailed(true) })
    return () => {
      active = false
      document.removeEventListener("fullscreenchange",full)
      motion.removeEventListener("change", sync)
      cancelAnimationFrame(frame)
      view.current?.dispose()
      view.current = null
    }
  }, [session, backdrop])

  useEffect(() => {
    if (ready) view.current?.show(ids,fromSeat)
  }, [ids, fromSeat, ready, session])

  return (
    <Section ref={panel} className={s.viewer} data-viewer="" data-ready={ready} data-spinning={spin} data-focus-id={focusId}
      aria-label={t("Панорама зала", "Намуди толор", "Theater panorama")}>
      {failed ? <Box className={s.fallback} style={{ backgroundImage: "url(" + JSON.stringify(backdrop) + ")" }}>
        <Text>{t("3D недоступно · выберите места ниже", "3D дастнорас аст · аз поён ҷой гиред", "3D unavailable · choose seats below")}</Text>
      </Box> : <>
        <CinemaCanvas ref={canvas} tabIndex={0} aria-label={tap + ". " + hint} title={hint} aria-keyshortcuts="Enter Space ArrowLeft ArrowRight ArrowUp ArrowDown Home"
          onPointerDown={e => {
            if (!e.isPrimary || e.button !== 0) return
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = { x: e.clientX, y: e.clientY, moved: false }
          }}
          onPointerMove={e => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
            const dx = e.clientX - drag.current.x
            const dy = e.clientY - drag.current.y
            if (!drag.current.moved && Math.hypot(dx, dy) < 5) return
            const scale = 3.4 / e.currentTarget.clientWidth
            view.current?.look(dx * scale, dy * scale)
            drag.current = { x: e.clientX, y: e.clientY, moved: true }
          }}
          onClick={e => {
            if (!drag.current.moved || e.detail === 0) view.current?.spin()
          }}
          onPointerCancel={() => {
            drag.current.moved = true
          }}
          onKeyDown={e => {
            if (e.key === "Enter" || e.key === " " || e.key === "Home") {
              e.preventDefault()
              if (e.key === "Home") view.current?.reset()
              else if (!e.repeat) view.current?.spin()
              return
            }
            if (!e.key.startsWith("Arrow")) return
            e.preventDefault()
            const dx = e.key === "ArrowLeft" ? .2 : e.key === "ArrowRight" ? -.2 : 0
            const dy = e.key === "ArrowUp" ? .13 : e.key === "ArrowDown" ? -.13 : 0
            view.current?.look(dx,dy)
          }}
        />
        {fromSeat && <Box key={focusId} className={s.warp} aria-hidden="true">
          {Array.from({length: 48}, (_,i) => <Decoration key={i} style={{
            rotate: i*137.5+"deg", animationDelay: (i%9)*39+"ms",
          }}/>)}
        </Box>}
        <Box className={s.status}>
          <Decoration />{fromSeat
            ? t("Ряд", "Қатор", "Row")+" "+seat.row+" · "+t("место", "ҷой", "seat")+" "+seat.seat
            : session.cinema+" · "+hallName(session.hall,lang)}
        </Box>
        {canExpand && ready && <Button type="button" className={s.expand} title={expand} aria-label={expand}
          onClick={() => {
            const change = expanded ? document.exitFullscreen() : panel.current?.requestFullscreen()
            change?.catch(() => setCanExpand(false))
          }}>
          <Decoration className={expanded ? "fa-solid fa-compress" : "fa-solid fa-expand"} aria-hidden="true" />
        </Button>}
        {ready && <Text className={s.guide} aria-hidden="true"><Decoration className="fa-solid fa-hand-pointer" />{tap}</Text>}
        <ButtonGroup className={s.tools}>
          <Button type="button" data-view-mode="" disabled={!ready || !seat}
            aria-pressed={fromSeat} onClick={() => setOverview(fromSeat ? ids : null)}>
            <Decoration className="fa-solid fa-eye" aria-hidden="true" />
            {fromSeat ? t("Весь зал", "Тамоми толор", "Full hall") : t("Вид с места", "Аз ҷой", "Seat view")}
          </Button>
          <Button type="button" data-reset-view="" disabled={!ready} title={reset} aria-label={reset}
            onClick={() => view.current?.reset()}>
            <Decoration className="fa-solid fa-arrow-rotate-left" aria-hidden="true" />
          </Button>
        </ButtonGroup>
      </>}
    </Section>
  )
}
