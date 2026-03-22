"use client"

import { useState, useMemo, useEffect } from "react"
import { StatsCards } from "@/components/stats-cards"
import { FilterBar } from "@/components/filter-bar"
import {
  ExpensesTable,
  type Expense,
  type ExpenseStatus,
} from "@/components/expenses-table"
import { supabase } from "@/lib/supabase"
import type { Spesa } from "@/types/database"

function isExpenseStatus(value: string): value is ExpenseStatus {
  return value === "mancante" || value === "in_attesa" || value === "completa"
}

function mapSpesaToExpense(row: Spesa): Expense {
  return {
    id: row.id,
    date: row.data_spesa,
    merchant: row.merchant ?? "—",
    amount: row.importo,
    assignedTo: row.assegnata_a ?? "—",
    status: isExpenseStatus(row.stato) ? row.stato : "mancante",
    currency: row.valuta || "EUR",
  }
}

async function fetchSpese(): Promise<Expense[]> {
  try {
    const { data, error } = await supabase
      .from("spese")
      .select("*")
      .order("data_spesa", { ascending: false })

    if (error) {
      console.error("Supabase:", error.message, error.code, error.details)
      return []
    }

    if (!data) return []

    return (data as Spesa[]).map(mapSpesaToExpense)
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e)
    console.error("fetchSpese:", msg)
    return []
  }
}

export function Dashboard() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState("all")
  const [personFilter, setPersonFilter] = useState("all")

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      const rows = await fetchSpese()
      if (!cancelled) {
        setExpenses(rows)
        setLoading(false)
      }
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [])

  const speseMancantiCount = useMemo(
    () => expenses.filter((e) => e.status === "mancante").length,
    [expenses]
  )

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      const matchesStatus =
        statusFilter === "all" || expense.status === statusFilter
      const matchesPerson =
        personFilter === "all" || expense.assignedTo === personFilter
      return matchesStatus && matchesPerson
    })
  }, [expenses, statusFilter, personFilter])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Documenti mancanti
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Gestisci le spese aziendali senza ricevuta o fattura
        </p>
      </div>

      <StatsCards
        speseMancantiCount={speseMancantiCount}
        loading={loading}
      />

      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <FilterBar
            statusFilter={statusFilter}
            personFilter={personFilter}
            onStatusChange={setStatusFilter}
            onPersonChange={setPersonFilter}
          />
          <p className="text-sm text-muted-foreground">
            {loading ? "Caricamento..." : `${filteredExpenses.length} spese trovate`}
          </p>
        </div>

        {loading ? (
          <div className="rounded-lg border border-border bg-card px-4 py-12 text-center text-sm text-muted-foreground">
            Caricamento...
          </div>
        ) : (
          <ExpensesTable expenses={filteredExpenses} />
        )}
      </div>
    </div>
  )
}
