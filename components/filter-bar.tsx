"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface FilterBarProps {
  statusFilter: string
  personFilter: string
  onStatusChange: (value: string) => void
  onPersonChange: (value: string) => void
}

export function FilterBar({
  statusFilter,
  personFilter,
  onStatusChange,
  onPersonChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Stato:</span>
        <Select value={statusFilter} onValueChange={onStatusChange}>
          <SelectTrigger className="h-9 w-[140px] bg-card">
            <SelectValue placeholder="Tutti" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tutti</SelectItem>
            <SelectItem value="mancante">Mancante</SelectItem>
            <SelectItem value="in_attesa">In attesa</SelectItem>
            <SelectItem value="completa">Completa</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Persona:</span>
        <Select value={personFilter} onValueChange={onPersonChange}>
          <SelectTrigger className="h-9 w-[140px] bg-card">
            <SelectValue placeholder="Tutti" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tutti</SelectItem>
            <SelectItem value="Marco">Marco</SelectItem>
            <SelectItem value="Luca">Luca</SelectItem>
            <SelectItem value="Sara">Sara</SelectItem>
            <SelectItem value="Giulia">Giulia</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
