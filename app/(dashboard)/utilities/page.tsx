import { Settings2 } from "lucide-react"
import { ComingSoon } from "@/components/layout/ComingSoon"

export default function UtilitiesPage() {
  return (
    <ComingSoon
      icon={Settings2}
      title="Utilities"
      description="Clinic administration in one place — user management, billing setup, templates, integrations, and audit logs."
      features={[
        "User roles and permissions for providers, MOAs, and admins",
        "Billing code libraries and fee schedule management",
        "Customizable note templates and form builders",
        "Integration settings for labs, pharmacies, and CareConnect",
      ]}
    />
  )
}
