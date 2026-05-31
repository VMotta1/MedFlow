"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

interface TabNavProps {
  patientId: string
}

interface TabItem {
  label: string
  href: string
}

function buildTabs(patientId: string): readonly TabItem[] {
  return [
    { label: "Profile", href: `/patients/${patientId}/profile` },
    { label: "Encounters/Appts", href: `/patients/${patientId}/encounters` },
    { label: "eDocuments", href: `/patients/${patientId}/edocuments` },
    { label: "Files", href: `/patients/${patientId}/files` },
    { label: "Investigations", href: `/patients/${patientId}/investigations` },
    { label: "Notes", href: `/patients/${patientId}/notes` },
    { label: "Billing", href: `/patients/${patientId}/billing` },
  ] as const
}

export function TabNav({ patientId }: TabNavProps) {
  const pathname = usePathname()
  const tabs = buildTabs(patientId)

  return (
    <nav
      className="shrink-0 border-b border-border bg-bg-surface"
      aria-label="Patient record sections"
    >
      <ul
        className="flex items-end gap-0 overflow-x-auto px-6 scrollbar-none"
        role="tablist"
        aria-orientation="horizontal"
      >
        {tabs.map(({ label, href }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`)

          return (
            <li key={href} role="presentation">
              <Link
                href={href}
                role="tab"
                aria-selected={isActive}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex h-10 items-center whitespace-nowrap px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  isActive
                    ? "border-b-2 border-primary text-foreground"
                    : "border-b-2 border-transparent text-muted-foreground hover:border-border hover:text-foreground"
                )}
              >
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
