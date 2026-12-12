import * as React from "react"
import { cn } from "@/src/lib/utils"

function Card({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"article"> & { size?: "default" | "sm" }) {
  return (
    <article
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card [--card-spacing:--spacing(4)] data-[size=sm]:[--card-spacing:--spacing(3)]",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, level = 3, ...props }: React.ComponentProps<"h3"> & { level?: 1 | 2 | 3 }) {
  const Title = level === 1 ? "h1" : level === 2 ? "h2" : "h3"
  return (
    <Title
      data-slot="card-title"
      className={cn(
        "group/card-title",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("group/card-description", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("min-w-0", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "group/card-footer",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
}
