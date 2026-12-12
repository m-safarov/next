"use client"

import { PageShell, PageHeader, PageFooter, Navigation, Section, Box } from "@/src/components/ui/layout"
import { Heading, Text, Paragraph, ShowTime, Anchor } from "@/src/components/ui/typography"
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/src/components/ui/card"
import { FieldGroup } from "@/src/components/ui/field"
import { Input } from "@/src/components/ui/input"
import { Label } from "@/src/components/ui/label"
import { Badge } from "@/src/components/ui/badge"
import { ButtonGroup } from "@/src/components/ui/button-group"
import { Alert } from "@/src/components/ui/alert"
import { Empty } from "@/src/components/ui/empty"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useLanguage, LanguageSelect } from "./Language"
import { Button, buttonVariants } from "@/src/components/ui/button"
import Icon, { Decoration } from "@/src/components/ui/Icon"
import { day, genre, hallName, price, start, unique, type Film, type Show } from "./catalog"
import type { Movie } from "../server/user.server.actions"
import Select, { SelectItem } from "@/src/components/ui/Select"
import { ThemeToggle, Discovery } from "./CatalogControls"
import Spotlight from "./Spotlight"
import Poster, { tilt } from "./Poster"
import MovieDetails from "./MovieDetails"

type Props = {
  initialNow:number
  query:Record<string,string>
  movies:Film[]
  detail?:Movie
  demo:boolean
  error:string
  initialTheme:string
}

export default function Cinema({movies,detail,demo,error,initialNow,initialTheme,query}:Props) {
  const {lang,t} = useLanguage()
  const [now,setNow] = useState(initialNow)
  const [view,setView] = useState(query.view || "grid")
  const [search,setSearch] = useState(query.q || "")
  const [date,setDate] = useState(query.day || "")
  const [cinema,setCinema] = useState(query.theater || "")
  const [kind,setKind] = useState(query.genre || "")
  const [tier,setTier] = useState(query.tier || "")
  const [saved,setSaved] = useState<number[]>([])

  useEffect(() => {
    function readSaved() {
      const ids = localStorage.getItem("kadr-favorites") || ""
      setSaved(ids.split(",").map(Number).filter(Boolean))
    }
    readSaved()
    window.addEventListener("storage", readSaved)
    const timer = setInterval(() => setNow(Date.now()), 30000)
    return () => {
      clearInterval(timer)
      window.removeEventListener("storage", readSaved)
    }
  },[])

  function save(id:number) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved,id]
    setSaved(next)
    localStorage.setItem("kadr-favorites", next.join(","))
  }

  const schedule = view === "schedule"
  const favorites = view === "favorites"
  const all = movies.flatMap(m => m.sessions).filter(s => start(s) > now).sort((a,b) => start(a)-start(b))
  const dates = unique(all.map(s => s.date))
  const selectedDate = dates.includes(date) ? date : ""
  const byDate = all.filter(s => !selectedDate || s.date === selectedDate)
  const cinemas = unique(byDate.map(s => s.cinema))
  const shows = byDate.filter(s => (!cinema || s.cinema === cinema) &&
    (!tier || s.hall === tier))
  const nearest = new Map<number,Show>()
  for (const show of shows) {
    if (!nearest.has(show.movieId)) nearest.set(show.movieId,show)
  }

  const available = movies.filter(m => nearest.has(m.id))
  const results = available.filter(m =>
    (!favorites || saved.includes(m.id)) && (!kind || kind === m.genre) &&
    (m.name+" "+(m.titleRu || "")).toLowerCase().includes(search.trim().toLowerCase()))
  const byId = new Map(results.map(m => [m.id,m]))
  const timeline = shows.filter(s => byId.has(s.movieId))
  const picks = [5,18,1,15,23]
  const rank = (id:number) => picks.includes(id) ? picks.indexOf(id) : picks.length
  const featured = [...available].sort((a,b) => rank(a.id) - rank(b.id)).slice(0,5)

  const home = demo ? "/?demo=1" : "/"
  const params = new URLSearchParams()
  if (demo) params.set("demo","1")
  if (view !== "grid") params.set("view",view)
  if (search) params.set("q",search)
  if (date) params.set("day",date)
  if (cinema) params.set("theater",cinema)
  if (tier) params.set("tier",tier)
  if (kind) params.set("genre",kind)
  const back = (params.size ? "/?"+params : "/") + "#catalog"

  function filmLink(m:Film,show?:Show) {
    const link = new URLSearchParams(params)
    link.set("id",String(m.id))
    const next = show || nearest.get(m.id)
    if (next) {
      link.set("date",next.date)
      link.set("cinema",next.cinema)
    }
    if (next && (show || tier)) link.set("session",String(next.id))
    return "/?" + link
  }

  function reset() {
    setTier("")
    setSearch("")
    setDate("")
    setCinema("")
    setKind("")
  }

  function changeView(value:string) {
    reset()
    setView(value)
  }

  const upcoming = t("Расписание","Ҷадвал","Schedule")
  const bookmarks = t("Избранное","Интихобшуда","Saved")
  const searchText = t("Найти фильм","Ҷустуҷӯи филм","Find a movie")
  const title = schedule ? upcoming : favorites ? bookmarks : t("Сейчас в кино","Дар намоиш","Now showing")
  const name = (m:Film) => lang === "en" ? m.name : m.titleRu || m.name
  const theater = (s:Show) => hallName(s.hall,lang)

  return <PageShell className="frame">
    <PageHeader className="mast">
      <Link prefetch={false} className="brand" href={home}><Decoration aria-hidden/>КАДР</Link>
      {!detail && !error && <Navigation>
        <Button aria-pressed={!schedule && !favorites} onClick={() => changeView("grid")}>{t("Афиша","Афиша","Movies")}</Button>
        <Button data-schedule aria-pressed={schedule} onClick={() => changeView("schedule")}>{upcoming}</Button>
        <Button data-favorites aria-pressed={favorites} onClick={() => changeView(favorites ? "grid" : "favorites")}>
          <Icon name="favorite" size={17} filled={favorites}/>{bookmarks}
          {!!saved.length && <Text as="em">{saved.length}</Text>}
        </Button>
      </Navigation>}
      <Text className="city"><Icon name="pin" size={17}/>{lang === "en" ? "Dushanbe" : "Душанбе"}</Text>
      {!demo && <Link className="ordersLink" prefetch={false} href="/orders" aria-label={t("Мои билеты","Чиптаҳои ман","My tickets")}>
        <Icon name="ticket"/><Text>{t("Мои билеты","Чиптаҳои ман","My tickets")}</Text>
      </Link>}
      <ThemeToggle initial={initialTheme}/>
      <LanguageSelect/>
    </PageHeader>
    {demo && <Alert className="notice">{t("Режим просмотра · Бронь отключена","Намоиши озмоишӣ · Брон дастнорас аст","Preview · Booking disabled")}</Alert>}
    {error ? <Empty className="notice">
      <Heading>{error === "missing" ? t("Фильм не найден","Филм ёфт нашуд","Movie not found") : t("Сервер недоступен","Сервер дастнорас аст","Server unavailable")}</Heading>
      <Link href="/">Кадр</Link>
      {error === "offline" && <>
        <Anchor className={buttonVariants({variant: "primary"})} href={query.id ? "/?id="+Number(query.id) : "/"}>{t("Повторить","Такрор","Retry")}</Anchor>
        <Anchor href={"/?demo=1"+(query.id ? "&id="+Number(query.id) : "")}>{t("Открыть прототип без брони","Намоиши озмоишӣ","Preview without booking")}</Anchor>
      </>}
    </Empty> : detail ?
      <MovieDetails movie={detail} now={now} demo={demo} query={query} back={back}/>
    : <>
      {!schedule && !favorites && <Spotlight films={featured} href={filmLink}/>}
      <Box id="catalog" className="catalogTop">
        <Heading level={2}>{title}<Badge aria-live="polite">{schedule ? timeline.length : results.length}</Badge></Heading>
        <Label className="search">
          <Icon name="search" size={19}/>
          <Input type="search" placeholder={searchText} aria-label={searchText}
            value={search} onChange={e => {setSearch(e.target.value)}}/>
        </Label>
      </Box>
      <FieldGroup className="filters">
        <ButtonGroup className="pills">
          <Button aria-pressed={!selectedDate} onClick={() => {setDate("");setCinema("")}}>
            <Icon name="calendar" size={16}/>{t("Все даты","Ҳама","All dates")}
          </Button>
          {dates.map(d => <Button key={d} aria-pressed={selectedDate===d}
            onClick={() => {setDate(d);setCinema("")}}>{day(d,lang)}</Button>)}
        </ButtonGroup>
        <Label><Icon name="pin" size={16}/>
          <Select aria-label={t("Кинотеатр","Кинотеатр","Cinema")} value={cinema} onValueChange={setCinema}>
            <SelectItem value="">{t("Все кинотеатры","Ҳамаи кинотеатрҳо","All cinemas")}</SelectItem>
            {cinemas.map(c => <SelectItem key={c}>{c}</SelectItem>)}
          </Select>
        </Label>
        <Label><Icon name="film" size={16}/>
          <Select aria-label={t("Жанр","Жанр","Genre")} value={kind} onValueChange={setKind}>
            <SelectItem value="">{t("Все жанры","Ҳамаи жанрҳо","All genres")}</SelectItem>
            {unique(movies.map(m => m.genre)).map(g => <SelectItem key={g} value={g}>{genre(g,lang)}</SelectItem>)}
          </Select>
        </Label>
        <Label><Icon name="seat" size={16}/>
          <Select aria-label={t("Зал","Толор","Hall")} value={tier} onValueChange={setTier}>
            <SelectItem value="">{t("Все залы","Ҳамаи толорҳо","All halls")}</SelectItem>
            {["Стандарт","VIP","Люкс"].map(h => <SelectItem key={h} value={h}>{hallName(h,lang)}</SelectItem>)}
          </Select>
        </Label>
      </FieldGroup>
      {view === "grid" && !search && !date && !kind && !cinema && !tier && !!timeline.length &&
        <Discovery shows={timeline} movies={byId} link={filmLink}/>}
      {!results.length && <Empty className="notice">
        <Paragraph>{favorites && !saved.length ? t("В избранном пока пусто. Нажмите закладку на постере.","Барои захира кардан аломати хатчӯбро пахш кунед.","Save a movie by tapping the bookmark on its poster.") :
          t("Нет подходящих сеансов","Сеанс ёфт нашуд","No screenings found")}</Paragraph>
        <Button variant="primary" onClick={() => changeView("grid")}>{t("Все фильмы","Ҳамаи филмҳо","All movies")}</Button>
      </Empty>}
      {schedule ? <Section className="lineup">
        <Paragraph className="zone">{t("Время Душанбе","Вақти Душанбе","Dushanbe time")} · UTC+5</Paragraph>
        {timeline.map((show,i) => {
          const movie = byId.get(show.movieId)!
          return <Box key={show.id}>
            {(i === 0 || show.date !== timeline[i-1]?.date) && <Heading level={3}>{day(show.date,lang)}</Heading>}
            <Link prefetch={false} href={filmLink(movie,show)} className="showLine">
              <ShowTime>{show.time}</ShowTime>
              <Poster movie={movie}/>
              <Box><Text as="strong">{name(movie)}</Text>
                <Paragraph>{show.cinema} · {theater(show)} · {show.format}</Paragraph></Box>
              <Text>{t("Свободно","Ҷойҳои холӣ","Available")} {show.free}</Text>
              <Text as="b">{price(show,lang)}</Text>
              <Icon name="arrow" size={16}/>
            </Link>
          </Box>
        })}
      </Section> : <Box className="posters">
        {results.map((movie,index) => {
          const next = nearest.get(movie.id)!
          const bookmarked = saved.includes(movie.id)
          return <Card className="cardSlot" key={movie.id}>
            <Link prefetch={false} className="movieCard" href={filmLink(movie)} onPointerMove={tilt}>
              <CardHeader className="art">
                <Poster movie={movie} eager={index < 5}/>
                <Badge className="format">{next.format}</Badge>
                <Box className="stamp"><Icon name="ticket" size={16}/><Text as="b">{price(next,lang)}</Text></Box>
              </CardHeader>
              <CardContent className="caption">
                <CardTitle>{name(movie)}</CardTitle>
                <CardDescription>{genre(movie.genre,lang)} · {movie.year}</CardDescription>
                <CardFooter className="nextShow">
                  <Text as="strong"><Icon name="clock" size={14}/>{next.time}</Text>
                  <Text>{day(next.date,lang)}</Text>
                </CardFooter>
                <CardDescription>{next.cinema} · {theater(next)}</CardDescription>
              </CardContent>
            </Link>
            <Button data-save aria-pressed={bookmarked}
              aria-label={bookmarks+": "+name(movie)} onClick={() => save(movie.id)}>
              <Icon name="favorite" filled={bookmarked}/>
            </Button>
          </Card>
        })}
      </Box>}

      <PageFooter className="endbar">
        <Link href={home} className="brand"><Decoration aria-hidden/>КАДР</Link>
        <Text>{t("Кино в Душанбе","Кино дар Душанбе","Cinema in Dushanbe")}</Text>
        <Anchor href="#catalog">{t("К афише","Ба афиша","Back to movies")} ↑</Anchor>
      </PageFooter>
    </>}
  </PageShell>
}
