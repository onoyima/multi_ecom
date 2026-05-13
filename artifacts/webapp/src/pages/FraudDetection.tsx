import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Zap, Smartphone, Globe, DollarSign, User, CheckCircle, ShieldOff, Eye, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/data/mockData";
import { toast } from "sonner";

interface FraudAlert {
  id: string; transactionId: string; amount: number; riskLevel: "high" | "medium" | "low";
  reason: string; timestamp: string; customerName: string; status: string;
}

const FRAUD_ALERTS: FraudAlert[] = [
  { id: "f1", transactionId: "TXN-88421", amount: 450000, riskLevel: "high", reason: "Velocity Check", timestamp: "May 13, 2026 09:24 AM", customerName: "Chidi Okafor", status: "flagged" },
  { id: "f2", transactionId: "TXN-88419", amount: 1250000, riskLevel: "high", reason: "Device Mismatch", timestamp: "May 13, 2026 08:51 AM", customerName: "Emeka Nwachukwu", status: "flagged" },
  { id: "f3", transactionId: "TXN-88415", amount: 85000, riskLevel: "medium", reason: "IP Reputation", timestamp: "May 13, 2026 07:12 AM", customerName: "Amaka Eze", status: "review" },
  { id: "f4", transactionId: "TXN-88410", amount: 320000, riskLevel: "high", reason: "Amount Anomaly", timestamp: "May 12, 2026 22:05 PM", customerName: "Kelechi Obi", status: "flagged" },
  { id: "f5", transactionId: "TXN-88408", amount: 12500, riskLevel: "low", reason: "IP Reputation", timestamp: "May 12, 2026 18:30 PM", customerName: "Ngozi Adeyemi", status: "false_positive" },
  { id: "f6", transactionId: "TXN-88403", amount: 5800, riskLevel: "low", reason: "Velocity Check", timestamp: "May 12, 2026 14:15 PM", customerName: "Tunde Bello", status: "flagged" },
  { id: "f7", transactionId: "TXN-88398", amount: 75000, riskLevel: "medium", reason: "Device Mismatch", timestamp: "May 12, 2026 11:42 AM", customerName: "Adaeze Obi", status: "review" },
  { id: "f8", transactionId: "TXN-88395", amount: 28000, riskLevel: "low", reason: "Amount Anomaly", timestamp: "May 12, 2026 09:10 AM", customerName: "Yemi Balogun", status: "flagged" },
  { id: "f9", transactionId: "TXN-88390", amount: 950000, riskLevel: "high", reason: "Velocity Check", timestamp: "May 11, 2026 16:48 PM", customerName: "Chidi Okafor", status: "blocked" },
  { id: "f10", transactionId: "TXN-88385", amount: 18500, riskLevel: "low", reason: "IP Reputation", timestamp: "May 11, 2026 13:22 PM", customerName: "Funke Adewale", status: "false_positive" },
];

const RISK_TABS = ["All", "High Risk", "Medium", "Review"];

const REASON_ICONS: Record<string, typeof Zap> = { "Velocity Check": Zap, "Device Mismatch": Smartphone, "IP Reputation": Globe, "Amount Anomaly": DollarSign };

export function FraudDetection({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [tab, setTab] = useState(0);
  const [alerts, setAlerts] = useState(FRAUD_ALERTS);

  const stats = {
    flagged: alerts.filter((a) => a.status === "flagged").length,
    review: alerts.filter((a) => a.status === "review").length,
    blocked: alerts.filter((a) => a.status === "blocked").length,
    falsePositive: alerts.filter((a) => a.status === "false_positive").length,
  };

  const filtered = alerts.filter((a) => {
    if (tab === 0) return true;
    if (tab === 1) return a.riskLevel === "high";
    if (tab === 2) return a.riskLevel === "medium";
    if (tab === 3) return a.status === "review";
    return true;
  });

  const handleApprove = (id: string) => { setAlerts((prev) => prev.map((a) => a.id === id ? { ...a, status: "false_positive" } : a)); toast.success("Approved as legitimate"); };
  const handleBlock = (id: string) => { setAlerts((prev) => prev.map((a) => a.id === id ? { ...a, status: "blocked" } : a)); toast.success("Transaction blocked"); };
  const handleReview = (id: string) => { setAlerts((prev) => prev.map((a) => a.id === id ? { ...a, status: "review" } : a)); toast.success("Flagged for review"); };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
      <button onClick={() => onNavigate("/admin")} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft size={14} /> Back to Dashboard
      </button>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Fraud Monitoring</h1>
          <p className="text-sm text-muted-foreground">12 flagged today</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Flagged", value: stats.flagged, color: "text-destructive" },
          { label: "Under Review", value: stats.review, color: "text-yellow-500" },
          { label: "Blocked", value: stats.blocked, color: "text-destructive" },
          { label: "False Positives", value: stats.falsePositive, color: "text-green-500" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 text-center">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex gap-2">
        {RISK_TABS.map((t, i) => (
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
          <Card key={item.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{item.transactionId}</span>
                      <Badge variant={item.riskLevel === "high" ? "destructive" : item.riskLevel === "medium" ? "secondary" : "default"} className="text-[10px]">
                        {item.riskLevel === "high" ? "High" : item.riskLevel === "medium" ? "Medium" : "Low"}
                      </Badge>
                    </div>
                    <p className="text-lg font-bold mt-1">{formatPrice(item.amount)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted px-3 py-2 rounded-lg">
                  {REASON_ICONS[item.reason] ? <Zap size={12} /> : <Shield size={12} />}
                  <span>{item.reason}</span>
                  <span>·</span>
                  <span>{item.timestamp}</span>
                </div>

                <div className="flex items-center gap-1.5 text-sm">
                  <User size={12} className="text-muted-foreground" />
                  <span>{item.customerName}</span>
                </div>
              </div>

              {item.status !== "blocked" && item.status !== "false_positive" && (
                <div className="flex gap-2 justify-end px-4 py-3 border-t border-border bg-muted/30">
                  <Button size="sm" variant="outline" className="text-green-600 border-green-200 hover:bg-green-50" onClick={() => handleApprove(item.id)}>
                    <CheckCircle size={12} className="mr-1" /> Approve
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50" onClick={() => handleBlock(item.id)}>
                    <ShieldOff size={12} className="mr-1" /> Block
                  </Button>
                  <Button size="sm" variant="outline" className="text-yellow-600 border-yellow-200 hover:bg-yellow-50" onClick={() => handleReview(item.id)}>
                    <Eye size={12} className="mr-1" /> Review
                  </Button>
                </div>
              )}

              {item.status === "false_positive" && (
                <div className="flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-950/20 text-green-600 text-sm">
                  <CheckCircle size={14} /> Approved as legitimate
                </div>
              )}
              {item.status === "blocked" && (
                <div className="flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-950/20 text-red-600 text-sm">
                  <ShieldOff size={14} /> Transaction blocked
                </div>
              )}
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center space-y-2">
              <Shield size={48} className="mx-auto text-muted-foreground" />
              <p className="font-semibold">All clear</p>
              <p className="text-sm text-muted-foreground">No fraud alerts in this category</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}