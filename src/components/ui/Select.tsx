"use client"

import { Children, isValidElement, type ReactNode } from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn } from "@/src/lib/utils"
import Icon, { Decoration } from "./Icon"

type ItemProps = {
  children: ReactNode
  value?: string | number
  disabled?: boolean
}

export function SelectItem({children, value, disabled}: ItemProps) {
  return <SelectPrimitive.Item data-slot="select-item" className="pickItem"
    value={String(value ?? children)} disabled={disabled}>
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    <SelectPrimitive.ItemIndicator>
      <Decoration className="fa-solid fa-check" />
    </SelectPrimitive.ItemIndicator>
  </SelectPrimitive.Item>
}

type Props = {
  children: ReactNode
  value?: string | number
  defaultValue?: string | number
  name?: string
  id?: string
  className?: string
  "aria-label"?: string
  disabled?: boolean
  required?: boolean
  onValueChange?: (value: string) => void
  onFocus?: () => void
  onBlur?: () => void
}

export default function Select({children, value, defaultValue, name, className, disabled, required, onValueChange, ...props}: Props) {
  const items = Children.toArray(children).flatMap(item => {
    if (!isValidElement<ItemProps>(item)) return []
    const {children: label, value, disabled} = item.props
    return [{label, value: String(value ?? label), disabled}]
  })

  return <SelectPrimitive.Root items={items} name={name} disabled={disabled} required={required} modal={false}
    value={value === undefined ? undefined : String(value)}
    defaultValue={String(defaultValue ?? items[0]?.value ?? "")}
    onValueChange={next => { if (next !== null) onValueChange?.(next) }}>
    <SelectPrimitive.Trigger data-slot="select-trigger" className={cn("pick",className)} {...props}>
      <SelectPrimitive.Value data-slot="select-value" />
      <SelectPrimitive.Icon><Icon name="down" size={12}/></SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner alignItemWithTrigger={false} sideOffset={7} className="pickPosition">
        <SelectPrimitive.Popup data-slot="select-content" className="pickPopup">
          <SelectPrimitive.List className="pickList">{children}</SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  </SelectPrimitive.Root>
}
