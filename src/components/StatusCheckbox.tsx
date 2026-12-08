"use client"

import { useTransition } from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

type StatusCheckboxProps = {
  status: boolean
  changeStatusAction: (status: boolean) => Promise<void>
}

export function StatusCheckbox({
  status,
  changeStatusAction,
}: StatusCheckboxProps) {
  const [isPending, startTransition] = useTransition()

  return (
    <Label className="gap-2.5" data-disabled={isPending}>
      <Checkbox
        aria-label={status ? "Online" : "Offline"}
        checked={status}
        disabled={isPending}
        onCheckedChange={(checked) => {
          startTransition(async () => {
            await changeStatusAction(checked)
          })
        }}
      />
      <span
        data-online={status}
        className="hidden text-sm text-muted-foreground data-[online=true]:text-foreground sm:inline"
      >
        {status ? "Online" : "Offline"}
      </span>
    </Label>
  )
}
