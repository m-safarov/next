"use client"

import { useState } from "react"
import { X } from "lucide-react"
import type { Product } from "../server/product.server.actions"
import { Input } from "./ui/input"
import { Dialog, DialogClose, DialogContent, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger } from "./ui/dialog"

type Props = {
  product?: Product
  title: string
  children: React.ReactNode
  action: (data: FormData) => Promise<void>
}

export function ProductDialog({ product, title, children, action }: Props) {
  const [open, setOpen] = useState(false)
  const [error, setError] = useState(false)
  const [saving, setSaving] = useState(false)

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    try {
      await action(new FormData(event.currentTarget))
      setOpen(false)
    } catch {
      setError(true)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={product ? "icon" : "primary"} title={title} aria-label={product ? title : undefined} onClick={() => setError(false)}>
        {children}
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay className="overlay" />
        <DialogContent className="popup">
          <div className="toolbar">
            <DialogTitle>{title}</DialogTitle>
            <DialogClose className="icon" aria-label="Закрыть"><X /></DialogClose>
          </div>
          <form onSubmit={save}>
            <label className="wide">Название<Input name="name" defaultValue={product?.name} required pattern=".*\S.*" /></label>
            <label>Категория<Input name="category" defaultValue={product?.category} required pattern=".*\S.*" /></label>
            <label>Цена, сомони<Input type="number" name="price" defaultValue={product?.price} min="0" step="any" required /></label>
            <label>Цвет<Input name="color" defaultValue={product?.color} required pattern=".*\S.*" /></label>
            <label>Размер<Input name="size" defaultValue={product?.size} required pattern=".*\S.*" /></label>
            <label className="wide">Статус
              <select name="status" defaultValue={String(product?.status ?? true)}>
                <option value="true">Активен</option>
                <option value="false">Скрыт</option>
              </select>
            </label>
            {error && <p className="wide" role="alert">Не удалось сохранить товар. Проверьте данные и подключение к серверу.</p>}
            <div className="wide footer">
              <DialogClose type="button" className="secondary">Отмена</DialogClose>
              <button className="primary" disabled={saving}>{saving ? "Сохранение…" : "Сохранить"}</button>
            </div>
          </form>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
}
