import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { formatPrice } from "@/data/mockData";
import { useColors } from "@/hooks/useColors";

interface Coupon {
  id: string;
  code: string;
  title: string;
  discount: string;
  minPurchase: number;
  expiry: string;
  used: boolean;
}

const COUPONS: Coupon[] = [
  { id: "c1", code: "WELCOME20", title: "20% Off First Order", discount: "20% OFF", minPurchase: 0, expiry: "Jun 30, 2026", used: false },
  { id: "c2", code: "FREESHIP", title: "Free Express Shipping", discount: "FREE SHIPPING", minPurchase: 15000, expiry: "May 31, 2026", used: false },
  { id: "c3", code: "SAVE5K", title: "₦5,000 Off Electronics", discount: "₦5,000 OFF", minPurchase: 50000, expiry: "Jun 15, 2026", used: false },
  { id: "c4", code: "FLASH40", title: "40% Off Flash Sale Items", discount: "40% OFF", minPurchase: 0, expiry: "May 20, 2026", used: false },
  { id: "c5", code: "BEAUTY15", title: "15% Off Beauty Products", discount: "15% OFF", minPurchase: 10000, expiry: "Jul 1, 2026", used: false },
  { id: "c6", code: "LOYAL500", title: "500 Loyalty Bonus Points", discount: "500 PTS", minPurchase: 0, expiry: "Jun 1, 2026", used: false },
];

const EXPIRED_COUPONS: Coupon[] = [
  { id: "x1", code: "MAYDAY20", title: "20% Off May Day Sale", discount: "20% OFF", minPurchase: 0, expiry: "May 5, 2026", used: true },
  { id: "x2", code: "EASTER10", title: "10% Off Easter Weekend", discount: "10% OFF", minPurchase: 5000, expiry: "Apr 1, 2026", used: true },
  { id: "x3", code: "NEWUSER", title: "₦3,000 New User Discount", discount: "₦3,000 OFF", minPurchase: 0, expiry: "Apr 15, 2026", used: true },
];

export default function CouponsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [showExpired, setShowExpired] = useState(false);

  const copyCode = (code: string) => {
    Alert.alert("Code Copied", `Coupon code "${code}" has been copied to clipboard.`);
  };

  const renderCoupon = (coupon: Coupon) => (
    <View key={coupon.id} style={[styles.couponCard, { backgroundColor: colors.card, borderColor: coupon.used ? colors.border : colors.primary + "40" }]}>
      <View style={[styles.couponSide, { backgroundColor: colors.primary }]}>
        <Text style={styles.couponSideText}>{coupon.discount}</Text>
      </View>
      <View style={styles.couponBody}>
        <Text style={[styles.couponTitle, { color: colors.foreground }]}>{coupon.title}</Text>
        <View style={styles.couponDetails}>
          <View style={styles.couponDetail}>
            <Feather name="hash" size={12} color={colors.mutedForeground} />
            <Text style={[styles.couponCode, { color: colors.primary }]}>{coupon.code}</Text>
          </View>
          {coupon.minPurchase > 0 && (
            <Text style={[styles.couponMin, { color: colors.mutedForeground }]}>Min. {formatPrice(coupon.minPurchase)}</Text>
          )}
        </View>
        <View style={styles.couponFooter}>
          <View style={styles.couponDetail}>
            <Feather name="clock" size={12} color={colors.mutedForeground} />
            <Text style={[styles.couponExpiry, { color: colors.mutedForeground }]}>Expires {coupon.expiry}</Text>
          </View>
          <TouchableOpacity
            style={[styles.copyBtn, { backgroundColor: colors.primary + "15" }]}
            onPress={() => copyCode(coupon.code)}
          >
            <Feather name="copy" size={13} color={colors.primary} />
            <Text style={[styles.copyBtnText, { color: colors.primary }]}>Copy Code</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: Platform.OS === "web" ? 60 : insets.top + 8, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Coupons & Promotions</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 32 }]}>
        {COUPONS.map(renderCoupon)}

        {/* Expired Section */}
        <TouchableOpacity
          style={[styles.expiredToggle, { borderBottomColor: colors.border }]}
          onPress={() => setShowExpired(!showExpired)}
        >
          <Feather name="archive" size={16} color={colors.mutedForeground} />
          <Text style={[styles.expiredToggleText, { color: colors.mutedForeground }]}>
            Expired Coupons ({EXPIRED_COUPONS.length})
          </Text>
          <Feather name={showExpired ? "chevron-up" : "chevron-down"} size={16} color={colors.mutedForeground} />
        </TouchableOpacity>

        {showExpired && EXPIRED_COUPONS.map(renderCoupon)}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingBottom: 16, borderBottomWidth: 1 },
  backBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 18, fontWeight: "700" as const },
  content: { padding: 16, gap: 14 },
  couponCard: { flexDirection: "row", borderRadius: 16, borderWidth: 1, overflow: "hidden", minHeight: 120 },
  couponSide: { width: 70, alignItems: "center", justifyContent: "center", padding: 10 },
  couponSideText: { color: "#fff", fontSize: 12, fontWeight: "800" as const, textAlign: "center", transform: [{ rotate: "-90deg" }] },
  couponBody: { flex: 1, padding: 14, gap: 8 },
  couponTitle: { fontSize: 15, fontWeight: "600" as const },
  couponDetails: { gap: 4 },
  couponDetail: { flexDirection: "row", alignItems: "center", gap: 5 },
  couponCode: { fontSize: 14, fontWeight: "700" as const, letterSpacing: 1 },
  couponMin: { fontSize: 11 },
  couponFooter: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 4 },
  couponExpiry: { fontSize: 11 },
  copyBtn: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 8 },
  copyBtnText: { fontSize: 12, fontWeight: "600" as const },
  expiredToggle: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 14, borderBottomWidth: 0.5 },
  expiredToggleText: { flex: 1, fontSize: 13, fontWeight: "500" as const },
});
