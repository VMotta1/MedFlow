"use client"

import { FileText, Tag, Scissors, CheckSquare, StickyNote } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import type { Patient } from "@/lib/types"

interface PatientHeaderProps {
  patient: Patient
}

function calculateAge(dob: string): number {
  return Math.floor(
    (Date.now() - new Date(dob).getTime()) / (1000 * 60 * 60 * 24 * 365.25)
  )
}

function formatDOB(dob: string): string {
  return new Date(dob).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function PatientHeader({ patient }: PatientHeaderProps) {
  const age = calculateAge(patient.dob)
  const initials = `${patient.name.first.charAt(0)}${patient.name.last.charAt(0)}`
  const fullNameLastFirst = `${patient.name.last}, ${patient.name.first}`

  return (
    <header
      className="h-[72px] shrink-0 border-b border-border bg-bg-surface"
      aria-label="Patient information"
    >
      <div className="flex h-full items-center gap-4 px-6">
        {/* Avatar */}
        <Avatar size="lg" className="shrink-0">
          <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>

        {/* Identity block */}
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              PATIENT
            </span>
            <h1 className="truncate text-sm font-semibold text-foreground">
              {fullNameLastFirst}
            </h1>
          </div>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {formatDOB(patient.dob)} &middot; {age} yrs &middot; {capitalize(patient.sex)}
          </p>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
            <span>
              <span className="font-medium text-foreground/70">PHN:</span>{" "}
              {patient.healthNumber || "—"}
            </span>
            <span className="hidden text-border sm:inline">|</span>
            <span>
              <span className="font-medium text-foreground/70">Family:</span>{" "}
              {patient.familyPhysician ?? "—"}
            </span>
            <span className="hidden text-border sm:inline">|</span>
            <span>
              <span className="font-medium text-foreground/70">Primary:</span>{" "}
              Dr. {patient.primaryPhysician}
            </span>
          </div>
        </div>

        {/* Patient ID + Location */}
        <div className="hidden shrink-0 flex-col items-end gap-1 md:flex">
          <span className="font-mono text-xs font-medium text-foreground">
            ID: {patient.id}
          </span>
          <span className="text-xs text-muted-foreground">{patient.location}</span>
        </div>

        {/* Quick action pills */}
        <div className="hidden shrink-0 items-center gap-1 lg:flex" role="group" aria-label="Quick actions">
          <Button variant="outline" size="sm" aria-label="Add envelope">
            <FileText className="size-3.5" aria-hidden="true" />
            <span className="ml-1">Env</span>
          </Button>
          <Button variant="outline" size="sm" aria-label="Add label">
            <Tag className="size-3.5" aria-hidden="true" />
            <span className="ml-1">Label</span>
          </Button>
          <Button variant="outline" size="sm" aria-label="Add OR booking">
            <Scissors className="size-3.5" aria-hidden="true" />
            <span className="ml-1">OR</span>
          </Button>
          <Button variant="outline" size="sm" aria-label="Add task">
            <CheckSquare className="size-3.5" aria-hidden="true" />
            <span className="ml-1">Task</span>
          </Button>
          <Button variant="outline" size="sm" aria-label="Add memo">
            <StickyNote className="size-3.5" aria-hidden="true" />
            <span className="ml-1">Memo</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
