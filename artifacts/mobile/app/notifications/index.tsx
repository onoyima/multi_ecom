import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

interface Notification {
  id: string;
  type: "order" | "promo" | "system" | "wallet";
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "n1", type: "order", title: "Order Shipped!", body: "Your Nike Air Max 270 (ord-001) is on its way. Track via DHL9876543210NG.", time: "2 hours ago", read: false },
  { id: "n2", type: "wallet", title: "Wallet Credited", body: "₦5,000 cashback added to your wallet for completing your first purchase.", time: "5 hours ago", read: false },
  { id: "n3", type: "promo", title: "Flash Sale — 40% Off", body: "Today only: Electronics up to 40% off. Shop before midnight!", time: "Yesterday", read: true },
  { id: "n4", type: "order", title: "Order Delivered", body: "Your order ord-002 has been delivered. Rate your experience!", time: "3 days ago", read: true },
  { id: "n5", type: "system", title: "New AI Features", body: "ShopDrop AI can now help you find products by image. Try visual search!", time: "4 days ago", read: true },
  { id: "n6", type: "promo", title: "Referral Bonus", body: "Your friend Emeka joined using your referral code! ₦2,000 credited.", time: "5 days ago", read: true },
  { id: "n7", type: "order", title: "Review Reminder", body: "Share your experience with Smart Watch Series 8 to earn 500 loyalty points.", time: "1 week ago", read: true },
];

const TYPE_CONFIG = {
  order: { icon: "package" as const, color: "#5B4EFF", bg: "#EEF2FF" },
  promo: { icon: "tag" as const, color: "#FF6B35", bg: "#FFF3ED" },
  system: { icon: "cpu" as const, color: "#10B981", bg: "#DCFCE7" },
  wallet: { icon: "credit-card" as const, color: "#FFB800", bg: "#FFF8E1" },
};

export default function NotificationsScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const topPad = Platform.OS === "web" ? 60 : insets.top;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <View>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Notifications</Text>
          {unreadCount > 0 && (
            <Text style={[styles.unreadCount, { color: colors.mutedForeground }]}>{unreadCount} unread</Text>
          )}
        </View>
        {unreadCount > 0 && (
          <TouchableOpacity onPress={markAllRead}>
            <Text style={[styles.markAll, { color: colors.primary }]}>Mark all read</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {notifications.map((n) => {
          const cfg = TYPE_CONFIG[n.type];
          return (
            <TouchableOpacity
              key={n.id}
              style={[
                styles.notifRow,
                {
                  backgroundColor: n.read ? colors.background : colors.primary + "08",
                  borderBottomColor: colors.border,
                },
              ]}
              onPress={() => markRead(n.id)}
            >
              <View style={[styles.iconWrap, { backgroundColor: cfg.bg }]}>
                <Feather name={cfg.icon} size={18} color={cfg.color} />
              </View>
              <View style={styles.notifContent}>
                <View style={styles.notifTop}>
                  <Text style={[styles.notifTitle, { color: colors.foreground, fontWeight: n.read ? "500" : "700" }]}>
                    {n.title}
                  </Text>
                  {!n.read && <View style={[styles.dot, { backgroundColor: colors.primary }]} />}
                </View>
                <Text style={[styles.notifBody, { color: colors.mutedForeground }]} numberOfLines={2}>
                  {n.body}
                </Text>
                <Text style={[styles.notifTime, { color: colors.mutedForeground }]}>{n.time}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 20, paddingBottom: 16, borderBottomWidth: 1,
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: "700" },
  unreadCount: { fontSize: 12, marginTop: 2 },
  markAll: { fontSize: 13, fontWeight: "600" },
  notifRow: {
    flexDirection: "row", alignItems: "flex-start", gap: 14,
    paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1,
  },
  iconWrap: {
    width: 44, height: 44, borderRadius: 12,
    alignItems: "center", justifyContent: "center",
    flexShrink: 0,
  },
  notifContent: { flex: 1 },
  notifTop: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 4 },
  notifTitle: { fontSize: 14, flex: 1 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  notifBody: { fontSize: 13, lineHeight: 18, marginBottom: 6 },
  notifTime: { fontSize: 11 },
});
