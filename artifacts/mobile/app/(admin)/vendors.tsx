import { Feather } from "@expo/vector-icons";
import React from "react";
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Badge } from "@/components/Badge";
import { useColors } from "@/hooks/useColors";

const VENDORS = [
  { id: "v1", name: "Kicks Hub NG", email: "kicks@hub.com", status: "approved", products: 34, orders: 412, score: 92 },
  { id: "v2", name: "TechMall NG", email: "tech@mallng.com", status: "approved", products: 87, orders: 1024, score: 95 },
  { id: "v3", name: "GlowUp Beauty", email: "hello@glowup.ng", status: "pending", products: 12, orders: 0, score: 0 },
  { id: "v4", name: "HomeGoods NG", email: "info@homegoods.ng", status: "approved", products: 45, orders: 284, score: 88 },
  { id: "v5", name: "FitLife Store", email: "fitlife@ng.com", status: "pending", products: 8, orders: 0, score: 0 },
  { id: "v6", name: "Adaeze Fashion Hub", email: "vendor@demo.com", status: "approved", products: 24, orders: 148, score: 87 },
];

export default function VendorsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 80 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPad }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground }]}>Vendors</Text>
        <Text style={[styles.count, { color: colors.mutedForeground }]}>{VENDORS.length} registered</Text>
      </View>
      <FlatList
        data={VENDORS}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.cardTop}>
              <View style={[styles.avatar, { backgroundColor: item.status === "approved" ? colors.primary : colors.muted }]}>
                <Text style={[styles.avatarText, { color: item.status === "approved" ? "#fff" : colors.mutedForeground }]}>
                  {item.name.slice(0, 2).toUpperCase()}
                </Text>
              </View>
              <View style={styles.info}>
                <Text style={[styles.name, { color: colors.foreground }]}>{item.name}</Text>
                <Text style={[styles.email, { color: colors.mutedForeground }]}>{item.email}</Text>
              </View>
              <Badge label={item.status === "approved" ? "Active" : "Pending"} variant={item.status === "approved" ? "success" : "warning"} size="sm" />
            </View>
            <View style={[styles.stats, { borderTopColor: colors.border }]}>
              <Text style={[styles.stat, { color: colors.mutedForeground }]}>{item.products} products</Text>
              <Text style={[styles.stat, { color: colors.mutedForeground }]}>{item.orders} orders</Text>
              {item.score > 0 && <Text style={[styles.stat, { color: colors.success }]}>Score: {item.score}</Text>}
            </View>
            {item.status === "pending" && (
              <View style={styles.actions}>
                <TouchableOpacity style={[styles.btn, { backgroundColor: colors.success }]}>
                  <Feather name="check" size={14} color="#fff" />
                  <Text style={styles.btnText}>Approve</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btn, { backgroundColor: colors.destructive }]}>
                  <Feather name="x" size={14} color="#fff" />
                  <Text style={styles.btnText}>Reject</Text>
                </TouchableOpacity>
              </View>
            )}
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
  list: { paddingHorizontal: 16, gap: 10, paddingBottom: 100 },
  card: { borderRadius: 14, borderWidth: 1, overflow: "hidden" },
  cardTop: { flexDirection: "row", alignItems: "center", gap: 10, padding: 12 },
  avatar: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  avatarText: { fontSize: 14, fontWeight: "700" as const },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: "600" as const },
  email: { fontSize: 11, marginTop: 2 },
  stats: {
    flexDirection: "row", gap: 16, paddingHorizontal: 12, paddingVertical: 8, borderTopWidth: 0.5,
  },
  stat: { fontSize: 12 },
  actions: { flexDirection: "row", gap: 8, padding: 10, paddingTop: 0 },
  btn: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  btnText: { color: "#fff", fontSize: 13, fontWeight: "600" as const },
});
