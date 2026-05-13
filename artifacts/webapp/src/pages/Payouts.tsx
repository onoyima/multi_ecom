import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Calendar, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/data/mockData";
import { toast } from "sonner";

interface Payout { id: string; vendor: string; amount: number; status: string; date: string; paymentMethod: string; }

const PAYOUTS: Payout[] = [
  { id: "p1", vendor: "Kicks Hub NG", amount: 284000, status: "pending", date: "May 13, 2026", paymentMethod: "Bank Transfer" },
  { id: "p2", vendor: "TechMall NG", amount: 520000, status: "pending", date: "May 13, 2026", paymentMethod: "Bank Transfer" },
  { id: "p3", vendor: "Adaeze Fashion Hub", amount: 125000, status: "pending", date: "May 12, 2026", paymentMethod: "Paystack" },
  { id: "p4", vendor: "GlowUp Beauty", amount: 45000, status: "processing", date: "May 12, 2026", paymentMethod: "Bank Transfer" },
  { id: "p5", vendor: "HomeGoods NG", amount: 98000, status: "processing", date: "May 11, 2026", paymentMethod: "Paystack" },
  { id: "p6", vendor: "FitLife Store", amount: 185000, status: "processing", date: "May 11, 2026", paymentMethod: "Bank Transfer" },
  { id: "p7", vendor: "TechMall NG", amount: 345000, status: "processing", date: "May 10, 2026", paymentMethod: "Bank Transfer" },
  { id: "p8", vendor: "Kicks Hub NG", amount: 120000, status: "completed", date: "May 13, 2026", paymentMethod: "Bank Transfer" },
  { id: "p9", vendor: "HomeGoods NG", amount: 45000, status: "completed", date: "May 13, 2026", paymentMethod: "Paystack" },
  { id: "p10", vendor: "Adaeze Fashion Hub", amount: 65000, status: "completed", date: "May 12, 2026", paymentMethod: "Bank Transfer" },
];

const PAYOUT_TABS = ["Pending", "Processing", "History"];

const STATUS_STYLE: Record<string, { variant: "secondary" | "default" | "outline" }> = {
  pending: { variant: "secondary" },
  processing: { variant: "default" },
  completed: { variant: "outline" },
};

export function Payouts({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [tab, setTab] = useState(0);
  const [payouts, setPayouts] = useState(PAYOUTS);

  const totalPending = payouts.filter((p) => p.status === "pending").reduce((s, p) => s + p.amount, 0);
  const totalProcessing = payouts.filter((p) => p.status === "processing").reduce((s, p) => s + p.amount, 0);
  const totalCompletedToday = payouts.filter((p) => p.status === "completed").reduce((s, p) => s + p.amount, 0);

  const filtered = payouts.filter((p) => {
    if (tab === 0) return p.status === "pending";
    if (tab === 1) return p.status === "processing";
    if (tab === 2) return p.status === "completed";
    return true;
  });

  const handleProcess = (id: string) => { setPayouts((prev) => prev.map((p) => p.id === id ? { ...p, status: "processing" } : p)); toast.success("Payout processing started"); };
  const handleCancel = (id: string) => { setPayouts((prev) => prev.filter((p) => p.id !== id)); toast.success("Payout cancelled"); };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
      <button onClick={() => onNavigate("/admin")} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft size={14} /> Back to Dashboard
      </button>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Payouts</h1>
          <p className="text-sm text-muted-foreground">{payouts.length} this period</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Pending Payouts", value: formatPrice(totalPending), color: "text-yellow-500" },
          { label: "Processing", value: formatPrice(totalProcessing), color: "text-primary" },
          { label: "Completed Today", value: formatPrice(totalCompletedToday), color: "text-green-500" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 text-center">
              <p className={`text-lg font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex gap-2">
        {PAYOUT_TABS.map((t, i) => (
          <button
            key={t}
            onClick={() => setTab(i)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              tab === i ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((item) => (
          <Card key={item.id}>
            <CardContent className="p-0">
              <div className="p-4 flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">{item.vendor.split(" ").map((n) => n[0]).join("").slice(0, 2)}</span>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{item.vendor}</p>
                  <p className="text-base font-bold mt-0.5">{formatPrice(item.amount)}</p>
                </div>
                <Badge variant={STATUS_STYLE[item.status]?.variant || "outline"} className="capitalize">{item.status}</Badge>
              </div>

              <div className="flex gap-4 px-4 py-2 border-t border-border text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Calendar size={11} /> {item.date}</span>
                <span className="flex items-center gap-1"><CreditCard size={11} /> {item.paymentMethod}</span>
              </div>

              {(item.status === "pending" || item.status === "processing") && (
                <div className="flex gap-2 justify-end px-4 py-3 border-t border-border bg-muted/30">
                  {item.status === "pending" && (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleProcess(item.id)}>
                      <ArrowRight size={12} className="mr-1" /> Process
                    </Button>
                  )}
                  <Button size="sm" variant="outline" className="text-destructive border-destructive/30" onClick={() => handleCancel(item.id)}>
                    Cancel
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center space-y-2">
              <CreditCard size={48} className="mx-auto text-muted-foreground" />
              <p className="font-semibold">No payouts</p>
              <p className="text-sm text-muted-foreground">Nothing to show in this category</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}