import { patients } from "@/lib/mock-data/patients"
import Link from "next/link"

export default function DirectoryPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold text-foreground">Patient Directory</h1>
      <div className="rounded-lg border border-border bg-bg-surface overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Name</th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">DOB</th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Location</th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Physician</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3">
                  <Link href={`/patients/${p.id}/profile`} className="font-medium text-primary hover:underline">
                    {p.name.last}, {p.name.first}
                  </Link>
                  <span className="ml-2 font-mono text-xs text-muted-foreground">#{p.id}</span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{p.dob}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.location}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.primaryPhysician}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
