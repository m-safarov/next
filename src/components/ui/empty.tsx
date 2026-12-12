import { cn } from "@/src/lib/utils"

function Empty({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "min-w-0 text-balance",
        className
      )}
      {...props}
    />
  )
}

export { Empty }
