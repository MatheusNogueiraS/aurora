import * as React from "react"
import { cn } from "@/lib/utils"

function Card({
  className,
  size = "default",
  bordered = false,
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm"; bordered?: boolean }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-bordered={bordered || undefined}
      className={cn(
        "group/card flex flex-col gap-(--gap-3xl) overflow-hidden rounded-5xl bg-surface py-(--padding-3xl) text-body-sm text-default shadow-md data-bordered:ring-sm data-bordered:ring-subtle has-[>img:first-child]:pt-0 data-[size=sm]:gap-(--gap-2xl) data-[size=sm]:py-(--padding-2xl) *:[img:first-child]:rounded-t-5xl *:[img:last-child]:rounded-b-5xl",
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
        "group/card-header @container/card-header grid auto-rows-min items-start gap-(--gap-xs) rounded-t-5xl px-(--padding-3xl) group-data-[size=sm]/card:px-(--padding-2xl) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--padding-3xl) group-data-[size=sm]/card:[.border-b]:pb-(--padding-2xl)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("text-heading-sm", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-body-sm text-muted", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--padding-3xl) group-data-[size=sm]/card:px-(--padding-2xl)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-5xl px-(--padding-3xl) group-data-[size=sm]/card:px-(--padding-2xl) [.border-t]:pt-(--padding-3xl) group-data-[size=sm]/card:[.border-t]:pt-(--padding-2xl)",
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
  CardAction,
  CardDescription,
  CardContent,
}
