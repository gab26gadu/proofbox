export interface Spesa {
  id: string
  azienda_id: string
  importo: number
  valuta: string
  data_spesa: string
  merchant: string | null
  categoria: string | null
  assegnata_a: string | null
  stato: string
  note: string | null
  creata_il: string
}
