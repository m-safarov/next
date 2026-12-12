const icons = {
  moon: "moon", sun: "sun", pin: "location-dot", search: "magnifying-glass",
  favorite: "bookmark", calendar: "calendar-days", seat: "couch", ticket: "ticket",
  play: "play", arrow: "chevron-right", down: "chevron-down", fold: "compress",
  expand: "expand", clock: "clock", globe: "globe", grid: "table-cells-large",
  list: "list", close: "xmark", film: "film", layers: "layer-group"
}

export default function Icon({name, size=18, filled=false}: {
  name:keyof typeof icons; size?:number; filled?:boolean
}) {
  const style = name === "favorite" && !filled ? "fa-regular" : "fa-solid"
  return <i className={style+" fa-"+icons[name]} aria-hidden="true" style={{fontSize:size}}/>
}

export function Decoration(props: React.ComponentProps<"i">) {
  return <i aria-hidden="true" {...props} />
}
