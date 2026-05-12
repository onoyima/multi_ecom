import { Feather } from "@expo/vector-icons";
import React from "react";
import { FlatList, Platform, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { formatPrice } from "@/data/mockData";

const USERS = [
  { id: "1", name: "Chidi Okafor", email: "chidi@example.com", orders: 12, spent: 425000, joined: "Jan 2026" },
  { id: "2", name: "Amaka Eze", email: "amaka@example.com", orders: 8, spent: 182000, joined: "Feb 2026" },
  { id: "3", name: "Emeka Nwachukwu", email: "emeka@example.com", orders: 24, spent: 1250000, joined: "Dec 2025" },
  { id: "4", name: "Ngozi Adeyemi", email: "ngozi@example.com", orders: 3, spent: 45000, joined: "Apr 2026" },
  { id: "5", name: "Kelechi Obi", email: "kelechi@example.com", orders: 17, spent: 620000, joined: "Mar 2026" },
];

export default function UsersScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 80 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPad }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground }]}>Customers</Text>
        <Text style={[styles.count, { color: colors.mutedForeground }]}>18,420 total</Text>
      </View>
      <FlatList
        data={USERS}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.avatar, { backgroundColor: colors.primary + "20" }]}>
              <Text style={[styles.avatarText, { color: colors.primary }]}>
                {item.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </Text>
            </View>
            <View style={styles.info}>
              <Text style={[styles.name, { color: colors.foreground }]}>{item.name}</Text>
              <Text style={[styles.email, { color: colors.mutedForeground }]}>{item.email}</Text>
              <View style={styles.meta}>
                <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
                  {item.orders} orders · {formatPrice(item.spent)} spent
                </Text>
              </View>
            </View>
            <Text style={[styles.joined, { color: colors.mutedForeground }]}>{item.joined}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingHorizontal: 20, paddingVertical: 16,
  },
  title: { fontSize: 24, fontWeight: "700" as const },
  count: { fontSize: 13 },
  list: { paddingHorizontal: 16, gap: 8, paddingBottom: 100 },
  card: {
    flexDirection: "row", alignItems: "center", gap: 12,
    borderRadius: 14, borderWidth: 1, padding: 12,
  },
  avatar: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  avatarText: { fontSize: 14, fontWeight: "700" as const },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: "600" as const },
  email: { fontSize: 11, marginTop: 2 },
  meta: { marginTop: 4 },
  metaText: { fontSize: 11 },
  joined: { fontSize: 11 },
});
