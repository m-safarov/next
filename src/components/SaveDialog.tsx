"use client"

import {
  useState,
  useTransition,
  type FormEvent,
  type ReactElement,
  type ReactNode,
} from "react"

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"

type SaveDialogProps = {
  submitAction: (formdata: FormData) => Promise<void>
  trigger: ReactElement
  children: ReactNode
}

export function SaveDialog({ submitAction, trigger, children }: SaveDialogProps) {
  const [open, setOpen] = useState(false)
  const [error, setError] = useState("")
  const [isPending, startTransition] = useTransition()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formdata = new FormData(event.currentTarget)
    setError("")

    startTransition(async () => {
      try {
        await submitAction(formdata)
        setOpen(false)
      } catch {
        setError("Could not save. Try again.")
      }
    })
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen)
        setError("")
      }}
    >
      <DialogTrigger render={trigger} />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <fieldset disabled={isPending} className="contents">
            {children}
          </fieldset>
        </form>
      </DialogContent>
    </Dialog>
  )
}
