import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Bell, Package, CreditCard, Settings, Megaphone,
  CheckCheck, Trash2, ShoppingBag, Truck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Notification {
  id: string;
  type: "order" | "payment" | "system" | "promo";
  title: string;
  description: string;
  time: string;
  read: boolean;
}

const NOTIFICATIONS: Notification[] = [
  {
    id: "n1", type: "order", title: "Order Shipped!",
    description: "Your Nike Air Max 270 has been shipped via DHL Express. Track your delivery now.",
    time: "2 hours ago", read: false,
  },
  {
    id: "n2", type: "payment", title: "Payment Successful",
    description: "Your payment of ₦85,000 for order #ord-001 has been confirmed.",
    time: "3 hours ago", read: false,
  },
  {
    id: "n3", type: "system", title: "Wallet Top Up",
    description: "Your wallet has been credited with ₦25,000. New balance: ₦40,000.",
    time: "5 hours ago", read: false,
  },
  {
    id: "n4", type: "promo", title: "Flash Sale Alert!",
    description: "Up to 40% off on selected items. Limited time offer — shop now!",
    time: "1 day ago", read: true,
  },
  {
    id: "n5", type: "order", title: "Order Delivered",
    description: "Your Adidas Floral Summer Dress has been delivered successfully. Enjoy!",
    time: "2 days ago", read: true,
  },
  {
    id: "n6", type: "payment", title: "Refund Processed",
    description: "₦5,800 has been refunded to your wallet for the cancelled order.",
    time: "3 days ago", read: true,
  },
  {
    id: "n7", type: "system", title: "Account Verified",
    description: "Your KYC verification has been approved. You can now withdraw funds.",
    time: "5 days ago", read: true,
  },
  {
    id: "n8", type: "promo", title: "New Vendor Alert",
    description: "Kicks Hub NG has joined ShopDrop! Check out their exclusive sneaker collection.",
    time: "1 week ago", read: true,
  },
];

const TYPE_ICONS: Record<string, any> = {
  order: Package,
  payment: CreditCard,
  system: Settings,
  promo: Megaphone,
};

const TYPE_COLORS: Record<string, string> = {
  order: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  payment: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
  system: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  promo: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
};

const stagger = { animate: { transition: { staggerChildren: 0.05 } } };
const fadeUp = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

export function Notifications({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [notifications, setNotifications] = useState<Notification[]>(NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const unread = notifications.filter((n) => !n.read);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <motion.div
        className="flex items-center justify-between"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate("/marketplace")} className="p-2 rounded-md hover:bg-muted">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold">Notifications</h1>
          {unreadCount > 0 && (
            <Badge variant="destructive" className="rounded-full">{unreadCount}</Badge>
          )}
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" onClick={markAllRead} className="gap-1">
            <CheckCheck size={14} /> Mark all read
          </Button>
        )}
      </motion.div>

      {notifications.length === 0 ? (
        <motion.div
          className="text-center py-20 space-y-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto">
            <Bell size={36} className="text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold">All caught up!</h2>
          <p className="text-muted-foreground">No new notifications</p>
        </motion.div>
      ) : (
        <motion.div className="space-y-2" variants={stagger} initial="initial" animate="animate">
          <AnimatePresence>
            {notifications.map((n) => {
              const Icon = TYPE_ICONS[n.type];
              return (
                <motion.div
                  key={n.id}
                  variants={fadeUp}
                  layout
                  onClick={() => markRead(n.id)}
                  className={cn(
                    "flex items-start gap-4 p-4 rounded-xl transition-colors cursor-pointer",
                    n.read ? "bg-background hover:bg-muted/30" : "bg-muted/50 hover:bg-muted/80"
                  )}
                >
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", TYPE_COLORS[n.type])}>
                    <Icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className={cn("font-medium text-sm", !n.read && "font-semibold")}>{n.title}</p>
                      {!n.read && <div className="w-2 h-2 rounded-full bg-primary shrink-0" />}
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5">{n.description}</p>
                    <p className="text-xs text-muted-foreground/60 mt-1">{n.time}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
