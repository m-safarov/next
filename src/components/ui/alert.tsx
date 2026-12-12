import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/src/lib/utils"

const alertVariants = cva("min-w-0 break-words", {
  variants: {
    variant: {
      default: "text-foreground",
      destructive: "text-destructive",
    },
  },
  defaultVariants: { variant: "destructive" },
})

type Props = React.ComponentProps<"p"> & VariantProps<typeof alertVariants>

export function Alert({ className, variant, ...props }: Props) {
  return <p data-slot="alert" role="alert" className={cn(alertVariants({ variant }), className)} {...props} />
}
