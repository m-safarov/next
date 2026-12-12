"use client"

import { ActionForm } from "@/src/components/ui/layout"
import { Input } from "@/src/components/ui/input"
import { Textarea } from "@/src/components/ui/textarea"
import { Label } from "@/src/components/ui/label"
import { ButtonGroup } from "@/src/components/ui/button-group"
import { Alert } from "@/src/components/ui/alert"
import { useLanguage } from "./Language"
import { Button } from "@/src/components/ui/button"
import { useState } from "react"
import {
  Dialog, DialogClose, DialogContent, DialogOverlay,
  DialogPortal, DialogTitle, DialogTrigger,
} from "@/src/components/ui/dialog"
import { editMovie, postMovie, type Movie } from "../server/user.server.actions"
import styles from "../app/admin/admin.module.css"

export function DialogAdd() {
  return <MovieDialog />
}

export function MovieDialog({ movie }: { movie?: Movie }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)
  const title = movie
    ? (t("Изменить фильм", "Таҳрири филм", "Edit movie"))
    : (t("Добавить фильм", "Иловаи филм", "Add movie"))

  async function save(data: FormData) {
    setPending(true)
    try {
      if (movie) await editMovie(movie.id, data)
      else await postMovie(data)
      setOpen(false)
    } catch {
      setFailed(true)
    } finally {
      setPending(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={value => {
      if (!pending) setOpen(value)
      setFailed(false)
    }}>
      <DialogTrigger className={movie ? styles.secondary : "btn"}>{title}</DialogTrigger>
      <DialogPortal>
        <DialogOverlay className={styles.overlay} />
        <DialogContent className={styles.popup}>
          <ActionForm className={styles.panel} action={save} onReset={event => event.preventDefault()}>
            <DialogTitle>{title}</DialogTitle>
            <Label>{t("Название", "Ном", "Title")}<Input name="name" defaultValue={movie?.name} required /></Label>
            <Label>{t("Год", "Сол", "Year")}<Input name="year" type="number" min="1" defaultValue={movie?.year} required /></Label>
            <Label>{t("Длительность, мин", "Давомнокӣ, дақ.", "Duration, min")}<Input name="durationMinutes" type="number" min="1" defaultValue={movie?.durationMinutes} required /></Label>
            <Label>{t("Жанр", "Жанр", "Genre")}<Input name="genre" defaultValue={movie?.genre} required /></Label>
            <Label>{t("Режиссёр", "Коргардон", "Director")}<Input name="director" defaultValue={movie?.director} required /></Label>
            <Label>{t("Описание", "Тавсиф", "Description")}<Textarea name="description" defaultValue={movie?.description} required /></Label>
            <Label>{t("Постер", "Постер", "Poster")} (URL)<Input name="image" type="url" defaultValue={movie?.image} required /></Label>
            <Label>{t("Трейлер", "Трейлер", "Trailer")} (URL)<Input name="video" type="url" defaultValue={movie?.video} required /></Label>
            {failed && <Alert>{t("Не удалось сохранить фильм", "Сабт нашуд", "Could not save movie")}</Alert>}
            <ButtonGroup className={styles.actions}>
              <DialogClose type="button" disabled={pending} className={styles.secondary}>{t("Отмена", "Бекор кардан", "Cancel")}</DialogClose>
              <Button type="submit" variant="primary" disabled={pending}>{pending ? "…" : t("Сохранить", "Сабт кардан", "Save")}</Button>
            </ButtonGroup>
          </ActionForm>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
}
