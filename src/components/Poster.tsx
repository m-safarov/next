import { Box } from "@/src/components/ui/layout"
import { Text } from "@/src/components/ui/typography"
import Image from "next/image"
import { useState, type PointerEvent } from "react"
import {useLanguage} from "./Language"
import Icon from "@/src/components/ui/Icon"

type PosterProps = { movie: {name:string;image:string}; eager?: boolean }

export default function Poster({movie,eager=false}:PosterProps) {
  const {t} = useLanguage()
  const [failed,setFailed] = useState(false)
  return <Box className="cover">
    {failed || !movie.image ? <Text><Icon name="film" size={32}/>{t("Нет постера","Акс нест","No poster")}</Text> :
      <Image unoptimized fill src={movie.image} alt={movie.name}
        loading={eager ? "eager" : "lazy"} onError={() => setFailed(true)} />}
  </Box>
}

// Only the artwork moves. The link and its focus outline stay still.
export function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const target = event.currentTarget
  const box = target.getBoundingClientRect()
  const x = (event.clientX - box.left) / box.width
  const y = (event.clientY - box.top) / box.height
  target.style.setProperty("--rx", (0.5-y)*12 + "deg")
  target.style.setProperty("--ry", (x-0.5)*16 + "deg")
  target.style.setProperty("--light", x*100 + "% " + y*100 + "%")
}
