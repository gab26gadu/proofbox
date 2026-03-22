import { Navbar } from "@/components/navbar"
import { Dashboard } from "@/components/dashboard"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">
        <Dashboard />
      </main>
    </div>
  )
}
