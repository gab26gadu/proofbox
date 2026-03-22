"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Upload, X } from "lucide-react"

export type ExpenseStatus = "mancante" | "in_attesa" | "completa"

export interface Expense {
  id: string
  date: string
  merchant: string
  amount: number
  assignedTo: string
  status: ExpenseStatus
  /** ISO 4217, default EUR in formatting */
  currency?: string
}

interface ExpensesTableProps {
  expenses: Expense[]
}

function StatusBadge({ status }: { status: ExpenseStatus }) {
  const config = {
    mancante: {
      label: "Mancante",
      className: "bg-status-danger-bg text-status-danger border-status-danger/20",
    },
    in_attesa: {
      label: "In attesa",
      className: "bg-status-warning-bg text-status-warning border-status-warning/20",
    },
    completa: {
      label: "Completa",
      className: "bg-status-success-bg text-status-success border-status-success/20",
    },
  }

  const { label, className } = config[status]

  return (
    <Badge variant="outline" className={className}>
      {label}
    </Badge>
  )
}

function formatCurrency(amount: number, currency = "EUR"): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency,
  }).format(amount)
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat("it-IT", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date)
}

export function ExpensesTable({ expenses }: ExpensesTableProps) {
  return (
    <div className="rounded-lg border border-border bg-card">
      {/* Desktop Table */}
      <div className="hidden md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Data
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Merchant
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Importo
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Assegnata a
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Stato
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">
                Azioni
              </th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense, index) => (
              <tr
                key={expense.id}
                className={
                  index !== expenses.length - 1 ? "border-b border-border" : ""
                }
              >
                <td className="px-4 py-3 text-sm text-foreground">
                  {formatDate(expense.date)}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-foreground">
                  {expense.merchant}
                </td>
                <td className="px-4 py-3 text-sm tabular-nums text-foreground">
                  {formatCurrency(expense.amount, expense.currency)}
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  {expense.assignedTo}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={expense.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <Button size="sm" className="h-8">
                      <Upload className="mr-1.5 h-3.5 w-3.5" />
                      Carica documento
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8">
                      <X className="mr-1.5 h-3.5 w-3.5" />
                      Segna non deducibile
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="divide-y divide-border md:hidden">
        {expenses.map((expense) => (
          <div key={expense.id} className="p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-foreground">{expense.merchant}</p>
                <p className="text-sm text-muted-foreground">
                  {formatDate(expense.date)}
                </p>
              </div>
              <StatusBadge status={expense.status} />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-lg font-semibold tabular-nums text-foreground">
                  {formatCurrency(expense.amount, expense.currency)}
                </p>
                <p className="text-sm text-muted-foreground">
                  Assegnata a {expense.assignedTo}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <Button size="sm" className="w-full h-9">
                <Upload className="mr-1.5 h-3.5 w-3.5" />
                Carica documento
              </Button>
              <Button variant="ghost" size="sm" className="w-full h-9">
                <X className="mr-1.5 h-3.5 w-3.5" />
                Segna non deducibile
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
