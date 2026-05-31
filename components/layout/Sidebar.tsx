"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import {
  FileText,
  CalendarDays,
  Users,
  FileEdit,
  CheckSquare,
  Settings,
  LogOut,
  Search,
  Activity,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useMedFlowStore } from "@/lib/store"

interface NavItem {
  label: string
  href: string
  icon: React.ElementType
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Records", href: "/", icon: FileText },
  { label: "Scheduler", href: "/scheduler", icon: CalendarDays },
  { label: "Directory", href: "/directory", icon: Users },
  { label: "Memos", href: "/memos", icon: FileEdit },
  { label: "Tasks", href: "/tasks", icon: CheckSquare },
  { label: "Utilities", href: "/utilities", icon: Settings },
] as const

export function Sidebar() {
  const pathname = usePathname()
  const setSearchOpen = useMedFlowStore((s) => s.setSearchOpen)

  function handleSignOut() {
    void signOut({ callbackUrl: "/login" })
  }

  return (
    <aside
      className="flex h-screen w-16 flex-col border-r border-border bg-bg-surface lg:w-60"
      aria-label="Main navigation"
    >
      {/* Logo */}
      <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-border px-4">
        <div
          className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary"
          aria-hidden="true"
        >
          <Activity className="size-4 text-primary-foreground" />
        </div>
        <span className="hidden text-base font-semibold tracking-tight text-foreground lg:block">
          MedFlow
        </span>
      </div>

      {/* Search trigger */}
      <div className="hidden px-3 pt-3 lg:block">
        <button
          onClick={() => setSearchOpen(true)}
          className="flex w-full items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label="Search patients"
        >
          <Search className="size-3.5 shrink-0" />
          <span className="flex-1 text-left">Search patients...</span>
          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Search icon — mobile/collapsed */}
      <div className="flex justify-center px-3 pt-3 lg:hidden">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setSearchOpen(true)}
          aria-label="Search patients"
        >
          <Search className="size-4" />
        </Button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-3" aria-label="Sidebar navigation">
        <ul className="space-y-0.5" role="list">
          {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
            const isActive =
              href === "/"
                ? pathname === "/" || pathname.startsWith("/patients")
                : pathname.startsWith(href)

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group flex min-h-[40px] items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150",
                    isActive
                      ? "border-l-2 border-primary bg-bg-subtle text-foreground"
                      : "border-l-2 border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  title={label}
                >
                  <Icon
                    className={cn(
                      "size-4 shrink-0",
                      isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                    )}
                    aria-hidden="true"
                  />
                  <span className="hidden lg:block">{label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom — doctor info + sign out */}
      <div className="shrink-0">
        <Separator />
        <div className="flex items-center gap-3 p-3">
          <Avatar className="shrink-0">
            <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
              BW
            </AvatarFallback>
          </Avatar>
          <div className="hidden min-w-0 flex-1 lg:block">
            <p className="truncate text-sm font-medium text-foreground">
              Dr. Bella Wu
            </p>
            <p className="truncate text-xs text-muted-foreground">
              Family Physician
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleSignOut}
            aria-label="Sign out"
            className="ml-auto shrink-0 text-muted-foreground hover:text-foreground"
          >
            <LogOut className="size-4" />
          </Button>
        </div>
      </div>
    </aside>
  )
}
