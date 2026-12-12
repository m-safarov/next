"use client"

import { Box } from "@/src/components/ui/layout"
import { Text } from "@/src/components/ui/typography"
import Link from "next/link"
import {day, price, hallName, type Film, type Show} from "./catalog"
import {useState} from "react"
import {useLanguage} from "./Language"
import {Button} from "@/src/components/ui/button"
import Icon, { Decoration } from "@/src/components/ui/Icon"

export function ThemeToggle({initial}:{initial:string}) {
  const {t} = useLanguage()
  const [light,setLight] = useState(initial === "light")
  const title = light ? t("Тёмная тема","Мавзуи торик","Dark mode") : t("Светлая тема","Мавзуи равшан","Light mode")

  function toggle() {
    const theme = light ? "dark" : "light"
    document.documentElement.dataset.theme = theme
    document.cookie = "theme="+theme+"; path=/; max-age=31536000; SameSite=Lax"
    setLight(!light)
  }
  return <Button className="themeToggle" title={title} aria-label={title} onClick={toggle}>
    <Icon name={light ? "moon" : "sun"} size={19}/>
  </Button>
}


type Props = {
  shows: Show[]
  movies: Map<number,Film>
  link: (movie: Film, show: Show) => string
}

export function Discovery({shows,movies,link}: Props) {
  const {lang,t} = useLanguage()
  const next = shows.find(s => s.free)
  const upcoming = shows.find(s => s.free && s.date.slice(0,7) !== next?.date.slice(0,7))
  return <Box className="discovery">
    {[next,upcoming].map((show,index) => {
      if (!show) return null
      const movie = movies.get(show.movieId)!
      return <Link key={show.id} href={link(movie,show)} prefetch={false} className="preview">
        <Text className="previewArt" style={{backgroundImage:"url("+JSON.stringify(movie.backdrop || movie.image)+")"}}/>
        <Text as="small"><Decoration className={index ? "fa-solid fa-calendar-plus" : "fa-solid fa-clock"} aria-hidden="true"/>
          {index ? t("Скоро в кино","Ба наздикӣ","Coming soon") : t("Ближайший сеанс","Намоиши наздик","Next screening")}
        </Text>
        <Text as="strong">{lang === "en" ? movie.name : movie.titleRu || movie.name}</Text>
        <Text>{day(show.date,lang)} · {show.time} · {show.cinema} · {hallName(show.hall,lang)}</Text>
        <Text as="b">{price(show,lang)} <Decoration className="fa-solid fa-arrow-right" aria-hidden="true"/></Text>
      </Link>
    })}
  </Box>
}
