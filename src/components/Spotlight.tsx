import { Section, Box } from "@/src/components/ui/layout"
import { Heading, Text, Paragraph, Anchor } from "@/src/components/ui/typography"
import { ButtonGroup } from "@/src/components/ui/button-group"
import Link from "next/link"
import Image from "next/image"
import { animate, stagger } from "animejs"
import { useLanguage } from "./Language"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Button, buttonVariants } from "@/src/components/ui/button"
import Icon from "@/src/components/ui/Icon"
import Poster, { tilt } from "./Poster"
import { genre, type Film } from "./catalog"

type Props = {
  films: Film[]
  href: (movie:Film) => string
}

export default function Spotlight({films,href}: Props) {
  const {lang,t} = useLanguage()
  const story = useRef<HTMLDivElement>(null)
  const [index,setIndex] = useState(0)
  const [folded,setFolded] = useState(false)
  const swipe = useRef<number | null>(null)
  const count = films.length
  useLayoutEffect(() => {
    if (!story.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const animation = animate(story.current.children, {
      opacity: [0,1], y: [16,0], rotateX: [-14,0],
      delay: stagger(50), duration: 520, ease: "outCubic"
    })
    return () => { animation.revert() }
  }, [index])
  useEffect(() => {
    if (folded || count < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setInterval(() => {
      if (!document.hidden && !story.current?.closest(".feature")?.matches(":focus-visible, :has(:focus-visible)")) {
        setIndex(i => (i+1)%count)
      }
    }, 3700)
    return () => clearInterval(timer)
  }, [count, folded, index])
  if (!count) return null

  const selected = index % count
  const current = films[selected]
  const title = lang === "en" ? current.name : current.titleRu || current.name
  const foldLabel = folded ? t("Развернуть подборку","Кушодан","Expand highlights") : t("Свернуть подборку","Ҷамъ кардан","Collapse highlights")
  const prevLabel = t("Предыдущий фильм","Филми пешина","Previous movie")
  const nextLabel = t("Следующий фильм","Филми навбатӣ","Next movie")
  const move = (step:number) => setIndex((selected+step+count) % count)

  return <Section className={"feature" + (folded ? " folded" : "")}
    aria-label={t("Выбор Кадра","Интихоби Кадр","Kadr picks")}
    onKeyDown={event => {
      if (event.key === "ArrowRight") move(1)
      if (event.key === "ArrowLeft") move(-1)
    }}>
    <Box className="scene" aria-hidden="true">
      {films.map((film,i) => <Image key={film.id} unoptimized fill alt=""
        src={film.backdrop || film.image} data-active={i === selected}
        loading={i === selected ? "eager" : "lazy"} fetchPriority={i === selected ? "high" : "low"} />)}
    </Box>
    <Box className="featureText">
      <Box className="eyebrow"><Icon name="layers" size={19}/>{t("Выбор Кадра","Интихоби Кадр","Kadr picks")}</Box>
      <Box ref={story} key={current.id} className="story" aria-live="off">
        <Heading data-long={title.length > 16}>{title}</Heading>
        <Box className="facts">
          <Text>{current.year}</Text><Text>{genre(current.genre,lang)}</Text>
          <Text>{current.durationMinutes} {t("мин","дақ","min")}</Text>
          <Text as="b">{current.sessions[0]?.format}</Text>
        </Box>
        <Paragraph>{t(current.descriptionRu || current.description,current.description,current.descriptionEn || current.description)}</Paragraph>
      </Box>
      <ButtonGroup className="actions">
        <Link prefetch={false} className={buttonVariants({variant: "primary"})} href={href(current)}>
          <Icon name="ticket" size={21}/>{t("Выбрать места","Интихоби ҷой","Choose seats")}
        </Link>
        {current.video && !folded && <Anchor className={buttonVariants({variant: "trailer"})} href={current.video} target="_blank" rel="noreferrer">
          <Icon name="play" size={17} filled/> {t("Трейлер","Трейлер","Trailer")}
        </Anchor>}
      </ButtonGroup>
    </Box>
    <Box className="stage" onPointerMove={tilt}
      onTouchStart={e => {swipe.current = e.touches[0].clientX}}
      onTouchEnd={e => {
        const x = swipe.current
        swipe.current = null
        if (x === null) return
        const distance = x - e.changedTouches[0].clientX
        if (Math.abs(distance) > 45) move(Math.sign(distance))
      }}>
      <Box className="deck">
        {films.map((film,i) => {
          let offset = i - selected
          if (offset > count/2) offset -= count
          if (offset < -count/2) offset += count
          return <Box className="sleeve" key={film.id} data-offset={offset}
            aria-hidden={folded || Math.abs(offset)>1}>
            <Poster movie={film} eager={Math.abs(offset) <= 1}/>
            {offset === 0
              ? <Link prefetch={false} href={href(film)} tabIndex={-1} aria-label={title}/>
              : <Button type="button" tabIndex={-1} aria-label={lang === "en" ? film.name : film.titleRu || film.name}
                  onClick={() => setIndex(i)}/>}
          </Box>
        })}
      </Box>
    </Box>
    {count > 1 && <ButtonGroup className="controls">
      <Button aria-label={prevLabel} onClick={() => move(-1)}><Icon name="arrow" size={17}/></Button>
      <Box className="dots">
        {films.map((film,i) => <Button key={film.id} aria-label={lang === "en" ? film.name : film.titleRu || film.name}
          aria-pressed={selected === i} onClick={() => setIndex(i)} />)}
      </Box>
      <Button aria-label={nextLabel} data-next onClick={() => move(1)}><Icon name="arrow" size={17}/></Button>
    </ButtonGroup>}
    <Button className="fold" data-fold aria-label={foldLabel} title={foldLabel} aria-expanded={!folded}
      onClick={() => setFolded(!folded)}><Icon name={folded ? "expand" : "fold"}/></Button>
  </Section>
}
