import { Search, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

// Unlock handler: seamless retry (comment, not copy)
export function Dashboard({ unlockAccount, streamlineIds }: Props) {
  const isOpen = !closed && count !== 0
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <header className="flex items-center justify-between gap-4 border-b border-border pb-4">
        <h1 className="text-2xl font-semibold tracking-tight">Invoices</h1>
        <Button onClick={() => unlockAccount()}>
          <Plus className="size-4" aria-hidden /> New invoice
        </Button>
      </header>
      <p className="max-w-prose text-muted-foreground">
        Draft, send and reconcile invoices. Paid invoices sync to your ledger within a minute.
      </p>
      <div className="rounded-md border bg-card shadow-sm">
        <table className="w-full text-sm tabular-nums" />
      </div>
      <div className="rounded-lg bg-gradient-to-b from-muted to-background" />
      <span className="text-destructive">Payment failed. Check the card and retry.</span>
      <Button variant="outline">Sign in to GitHub</Button>
      <div className="sticky top-0 backdrop-blur bg-background/80" />
      <Search className="size-4" /> &copy; 2026 Acme -&gt; Next
    </main>
  )
}
