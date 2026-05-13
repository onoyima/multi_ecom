import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock, AlertTriangle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/data/mockData";
import { toast } from "sonner";

interface EscrowEntry { id: string; orderId: string; amountHeld: number; vendor: string; status: string; date: string; }

const ESCROW_DATA: EscrowEntry[] = [
  { id: "e1", orderId: "ord-001", amountHeld: 85000, vendor: "Kicks Hub NG", status: "held", date: "May 10, 2026" },
  { id: "e2", orderId: "ord-003", amountHeld: 75000, vendor: "TechMall NG", status: "held", date: "May 12, 2026" },
  { id: "e3", orderId: "ord-005", amountHeld: 320000, vendor: "Kicks Hub NG", status: "disputed", date: "Apr 30, 2026" },
  { id: "e4", orderId: "ord-004", amountHeld: 28000, vendor: "TechMall NG", status: "held", date: "May 12, 2026" },
  { id: "e5", orderId: "ord-006", amountHeld: 450000, vendor: "Adaeze Fashion Hub", status: "partially_released", date: "May 08, 2026" },
  { id: "e6", orderId: "ord-007", amountHeld: 12500, vendor: "GlowUp Beauty", status: "released", date: "May 05, 2026" },
  { id: "e7", orderId: "ord-008", amountHeld: 185000, vendor: "HomeGoods NG", status: "held", date: "May 11, 2026" },
  { id: "e8", orderId: "ord-009", amountHeld: 95000, vendor: "TechMall NG", status: "released", date: "Apr 28, 2026" },
];

const STATUS_STYLE: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  held: { label: "Held", variant: "default" },
  partially_released: { label: "Partially Released", variant: "secondary" },
  released: { label: "Released", variant: "outline" },
  disputed: { label: "Disputed", variant: "destructive" },
};

export function Escrow({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [entries, setEntries] = useState(ESCROW_DATA);

  const totalHeld = entries.reduce((sum, e) => sum + (e.status === "held" || e.status === "partially_released" ? e.amountHeld : 0), 0);
  const pendingRelease = entries.filter((e) => e.status === "held").reduce((sum, e) => sum + e.amountHeld, 0);
  const disputed = entries.filter((e) => e.status === "disputed").reduce((sum, e) => sum + e.amountHeld, 0);
  const releasedToday = entries.filter((e) => e.status === "released" && e.date.startsWith("May")).reduce((sum, e) => sum + e.amountHeld, 0);

  const handleRelease = (id: string) => {
    setEntries((prev) => prev.map((e) => e.id === id ? { ...e, status: "released" } : e));
    toast.success("Funds released to vendor");
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
      <button onClick={() => onNavigate("/admin")} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft size={14} /> Back to Dashboard
      </button>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Escrow</h1>
          <p className="text-sm text-muted-foreground">{entries.length} active entries</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Held", value: formatPrice(totalHeld), color: "text-primary" },
          { label: "Pending Release", value: formatPrice(pendingRelease), color: "text-yellow-500" },
          { label: "Disputed", value: formatPrice(disputed), color: "text-destructive" },
          { label: "Released Today", value: formatPrice(releasedToday), color: "text-green-500" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 text-center">
              <p className={`text-lg font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-3">
        {entries.map((item) => {
          const st = STATUS_STYLE[item.status] || { label: item.status, variant: "default" as const };
          return (
            <Card key={item.id}>
              <CardContent className="p-0">
                <div className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Lock size={16} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">Order #{item.orderId}</p>
                    <p className="text-xs text-muted-foreground">{item.vendor}</p>
                  </div>
                  <Badge variant={st.variant}>{st.label}</Badge>
                </div>
                <div className="flex justify-between px-4 py-3 border-y border-border">
                  <span className="text-sm text-muted-foreground">Amount Held</span>
                  <span className="text-base font-bold">{formatPrice(item.amountHeld)}</span>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                  <div className="flex gap-2">
                    {item.status === "held" && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleRelease(item.id)}>
                        <Unlock size={12} className="mr-1" /> Release
                      </Button>
                    )}
                    {item.status === "partially_released" && (
                      <Button size="sm" className="bg-yellow-500 hover:bg-yellow-600" onClick={() => handleRelease(item.id)}>
                        <Unlock size={12} className="mr-1" /> Release Remaining
                      </Button>
                    )}
                    {item.status === "disputed" && (
                      <Button size="sm" variant="destructive">
                        <AlertTriangle size={12} className="mr-1" /> View Dispute
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}