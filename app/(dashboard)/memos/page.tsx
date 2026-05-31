import { StickyNote } from "lucide-react"
import { ComingSoon } from "@/components/layout/ComingSoon"

export default function MemosPage() {
  return (
    <ComingSoon
      icon={StickyNote}
      title="Memos"
      description="Internal clinic communication that doesn't get lost in inbox noise. Send, receive, and acknowledge messages tied to patients or topics."
      features={[
        "Threaded conversations between providers and staff",
        "Patient-linked memos that surface in the chart",
        "Read receipts and acknowledgment requests",
        "Priority flags and follow-up reminders",
      ]}
    />
  )
}
