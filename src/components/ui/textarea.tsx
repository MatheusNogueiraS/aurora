import * as React from "react"
import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full resize-none rounded-2xl border-sm border-transparent bg-control/50 px-(--padding-lg) py-(--padding-lg) text-body-md transition-[color,box-shadow,background-color] outline-none placeholder:text-muted focus-visible:border-focus focus-visible:ring-xl focus-visible:ring-focus-subtle disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-invalid aria-invalid:ring-xl aria-invalid:ring-danger-subtle md:text-body-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
