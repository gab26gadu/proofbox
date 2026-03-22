import { Card, CardContent } from "@/components/ui/card"
import { FileX, Clock, CheckCircle, AlertTriangle } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  variant?: "default" | "danger"
}

function StatCard({ title, value, icon, variant = "default" }: StatCardProps) {
  return (
    <Card className="border-border bg-card shadow-none">
      <CardContent className="p-4 md:p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{title}</p>
            <p
              className={`text-2xl font-semibold tracking-tight ${
                variant === "danger" ? "text-status-danger" : "text-foreground"
              }`}
            >
              {value}
            </p>
          </div>
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${
              variant === "danger"
                ? "bg-status-danger-bg text-status-danger"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface StatsCardsProps {
  /** Conteggio di tutte le spese con stato "mancante", senza filtro per data */
  speseMancantiCount: number
  loading?: boolean
}

export function StatsCards({ speseMancantiCount, loading = false }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      <StatCard
        title="Spese mancanti"
        value={loading ? "—" : speseMancantiCount}
        icon={<FileX className="h-5 w-5" />}
      />
      <StatCard
        title="In attesa"
        value={1}
        icon={<Clock className="h-5 w-5" />}
      />
      <StatCard
        title="Completate questo mese"
        value={12}
        icon={<CheckCircle className="h-5 w-5" />}
      />
      <StatCard
        title="Rischio mese"
        value="€242,90"
        icon={<AlertTriangle className="h-5 w-5" />}
        variant="danger"
      />
    </div>
  )
}
