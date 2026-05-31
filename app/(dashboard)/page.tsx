import Link from "next/link"
import { CalendarDays, FlaskConical, CheckSquare, ChevronRight } from "lucide-react"
import { patients } from "@/lib/mock-data/patients"
import { DashboardPageClient } from "@/components/dashboard/DashboardPageClient"

const STATS = [
  {
    label: "Patients Today",
    value: 8,
    icon: CalendarDays,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
  },
  {
    label: "Pending Labs",
    value: 3,
    icon: FlaskConical,
    iconColor: "text-warning",
    iconBg: "bg-warning/10",
  },
  {
    label: "Tasks",
    value: 5,
    icon: CheckSquare,
    iconColor: "text-success",
    iconBg: "bg-success/10",
  },
] as const

function getAge(dob: string): number {
  const birth = new Date(dob)
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const m = today.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--
  return age
}

export default function DashboardPage() {
  const today = new Date().toLocaleDateString("en-CA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Greeting */}
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Good morning, Dr. Bella Wu
        </h1>
        <p className="text-sm text-muted-foreground">{today}</p>
      </div>

      {/* Stat cards */}
      <section aria-label="Summary statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STATS.map(({ label, value, icon: Icon, iconColor, iconBg }) => (
            <div
              key={label}
              className="rounded-xl border border-border bg-bg-surface p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">{label}</p>
                <div
                  className={`flex size-9 items-center justify-center rounded-lg ${iconBg}`}
                  aria-hidden="true"
                >
                  <Icon className={`size-4 ${iconColor}`} />
                </div>
              </div>
              <p className="mt-3 text-3xl font-semibold tabular-nums text-foreground">
                {value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Recently accessed patients — uses client component for store access */}
      <section aria-label="Recently accessed patients">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-foreground">
            Recently Accessed
          </h2>
          <Link
            href="/directory"
            className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            All patients <ChevronRight className="size-3" aria-hidden="true" />
          </Link>
        </div>
        <DashboardPageClient allPatients={patients} />
      </section>
    </div>
  )
}
