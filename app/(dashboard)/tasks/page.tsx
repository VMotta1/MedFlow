import { CheckSquare } from "lucide-react"
import { ComingSoon } from "@/components/layout/ComingSoon"

export default function TasksPage() {
  return (
    <ComingSoon
      icon={CheckSquare}
      title="Tasks"
      description="Personal and shared task lists for clinical follow-ups — never let a lab result, refill request, or callback slip through the cracks."
      features={[
        "Auto-generated tasks from lab results, referrals, and notes",
        "Assignable to staff with due dates and priority",
        "Smart filters: overdue, today, this week, waiting on lab",
        "Bulk actions for closing tasks in batches",
      ]}
    />
  )
}
