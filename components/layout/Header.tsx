"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Bell, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const ROUTE_LABELS: Readonly<Record<string, string>> = {
  patients: "Patients",
  profile: "Profile",
  investigations: "Investigations",
  encounters: "Encounters",
  notes: "Notes",
  billing: "Billing",
  files: "Files",
  edocuments: "eDocuments",
  scheduler: "Scheduler",
  directory: "Directory",
  memos: "Memos",
  tasks: "Tasks",
  utilities: "Utilities",
} as const

function humanizeSegment(segment: string): string {
  if (/^\d+$/.test(segment)) return `#${segment}`
  return ROUTE_LABELS[segment] ?? segment.charAt(0).toUpperCase() + segment.slice(1)
}

interface BreadcrumbSegment {
  label: string
  isLast: boolean
}

function parseBreadcrumbs(pathname: string): BreadcrumbSegment[] {
  if (pathname === "/") {
    return [{ label: "Records", isLast: true }]
  }

  const segments = pathname.split("/").filter(Boolean)
  return segments.map((seg, idx) => ({
    label: humanizeSegment(seg),
    isLast: idx === segments.length - 1,
  }))
}

function formatClock(date: Date): string {
  const hours = date.getHours()
  const minutes = date.getMinutes().toString().padStart(2, "0")
  const ampm = hours >= 12 ? "PM" : "AM"
  const displayHour = hours % 12 === 0 ? 12 : hours % 12

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ]

  const day = days[date.getDay()]
  const month = months[date.getMonth()]
  const dateNum = date.getDate()

  return `${displayHour}:${minutes} ${ampm} ${day}, ${month} ${dateNum}`
}

export function Header() {
  const pathname = usePathname()
  const [clock, setClock] = useState<string>("")

  useEffect(() => {
    setClock(formatClock(new Date()))
    const id = setInterval(() => {
      setClock(formatClock(new Date()))
    }, 60_000)
    return () => clearInterval(id)
  }, [])

  const breadcrumbs = parseBreadcrumbs(pathname)

  return (
    <header className="h-14 shrink-0 border-b border-border bg-bg-surface flex items-center justify-between px-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-1.5 text-sm" role="list">
          {breadcrumbs.map((crumb, idx) => (
            <li key={idx} className="flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className="size-3.5 text-muted-foreground"
                  aria-hidden="true"
                />
              )}
              <span
                className={
                  crumb.isLast
                    ? "font-medium text-foreground"
                    : "text-muted-foreground"
                }
                aria-current={crumb.isLast ? "page" : undefined}
              >
                {crumb.label}
              </span>
            </li>
          ))}
        </ol>
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Live clock */}
        <time
          className="hidden text-xs text-muted-foreground tabular-nums sm:block"
          role="status"
          aria-live="polite"
          aria-label={`Current time: ${clock}`}
        >
          {clock}
        </time>

        {/* Notifications */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Notifications — 2 unread"
            className="text-muted-foreground hover:text-foreground"
          >
            <Bell className="size-4" />
          </Button>
          <span
            className="pointer-events-none absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground"
            aria-hidden="true"
          >
            2
          </span>
        </div>
      </div>
    </header>
  )
}
