"use client"

import { Label } from "@/src/components/ui/label"
import {createContext, useContext, useState} from "react"
import Select, { SelectItem } from "@/src/components/ui/Select"
import Icon from "@/src/components/ui/Icon"

export type Lang = "ru" | "tg" | "en"

type Language = {
  lang: Lang
  change: (lang: Lang) => void
  t: (ru:string, tg:string, en:string) => string
}

const LanguageContext = createContext<Language | null>(null)

export function LanguageProvider({children,initial}:{children:React.ReactNode;initial:Lang}) {
  const [lang,setLang] = useState(initial)

  function change(value:Lang) {
    setLang(value)
    document.documentElement.lang = value
    document.cookie = "locale=" + value + "; path=/; max-age=31536000; SameSite=Lax"
  }

  function t(ru:string, tg:string, en:string) {
    if (lang === "tg") return tg
    if (lang === "en") return en
    return ru
  }

  return <LanguageContext.Provider value={{lang,change,t}}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)!
}

export function LanguageSelect() {
  const {lang,change,t} = useLanguage()
  return <Label className="locale">
    <Icon name="globe" size={17}/>
    <Select value={lang} aria-label={t("Язык","Забон","Language")}
      onValueChange={value => change(value as Lang)}>
      <SelectItem value="ru">RU</SelectItem>
      <SelectItem value="tg">TJ</SelectItem>
      <SelectItem value="en">EN</SelectItem>
    </Select>
  </Label>
}
