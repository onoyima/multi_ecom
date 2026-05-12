import { Feather, Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ProductCard } from "@/components/ProductCard";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { CATEGORIES, FEATURED_PRODUCTS, PRODUCTS, TRENDING_PRODUCTS, formatPrice } from "@/data/mockData";
import { useColors } from "@/hooks/useColors";

export default function HomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { addItem, totalItems } = useCart();
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const topPad = Platform.OS === "web" ? 80 : insets.top;

  const filteredProducts = selectedCat
    ? PRODUCTS.filter((p) => p.category === selectedCat)
    : PRODUCTS;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 80 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 16 }]}>
        <View>
          <Text style={[styles.greeting, { color: colors.mutedForeground }]}>
            Good morning
          </Text>
          <Text style={[styles.userName, { color: colors.foreground }]}>
            {user?.name?.split(" ")[0] ?? "Shopper"} 👋
          </Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={[styles.iconBtn, { backgroundColor: colors.muted }]}
            onPress={() => router.push("/ai-chat")}
          >
            <Feather name="cpu" size={20} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.iconBtn, { backgroundColor: colors.muted }]}
            onPress={() => router.push("/(customer)/cart")}
          >
            <Feather name="shopping-cart" size={20} color={colors.foreground} />
            {totalItems > 0 && (
              <View style={[styles.cartBadge, { backgroundColor: colors.accent }]}>
                <Text style={styles.cartBadgeText}>{totalItems}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <TouchableOpacity
        style={[styles.searchTrigger, { backgroundColor: colors.muted, borderColor: colors.border }]}
        onPress={() => router.push("/(customer)/search")}
      >
        <Feather name="search" size={17} color={colors.mutedForeground} />
        <Text style={[styles.searchPlaceholder, { color: colors.mutedForeground }]}>
          Search 50,000+ products...
        </Text>
        <View style={[styles.aiPill, { backgroundColor: colors.primary + "20" }]}>
          <Feather name="cpu" size={12} color={colors.primary} />
          <Text style={[styles.aiPillText, { color: colors.primary }]}>AI</Text>
        </View>
      </TouchableOpacity>

      {/* Hero Banner */}
      <View style={[styles.heroBanner, { backgroundColor: colors.primary }]}>
        <View style={styles.heroContent}>
          <View style={[styles.heroBadge, { backgroundColor: colors.accent }]}>
            <Text style={styles.heroBadgeText}>🔥 Flash Sale</Text>
          </View>
          <Text style={styles.heroTitle}>Up to 40% Off{"\n"}Fashion & Shoes</Text>
          <TouchableOpacity
            style={styles.heroBtn}
            onPress={() => {
              setSelectedCat("Fashion");
            }}
          >
            <Text style={styles.heroBtnText}>Shop Now</Text>
            <Feather name="arrow-right" size={14} color={colors.primary} />
          </TouchableOpacity>
        </View>
        <View style={styles.heroDecorations}>
          <View style={[styles.heroCircle, styles.heroCircle1, { backgroundColor: "rgba(255,255,255,0.1)" }]} />
          <View style={[styles.heroCircle, styles.heroCircle2, { backgroundColor: "rgba(255,255,255,0.06)" }]} />
        </View>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Categories</Text>
          <TouchableOpacity>
            <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.catPill,
                {
                  backgroundColor: selectedCat === item.name ? colors.primary : colors.card,
                  borderColor: selectedCat === item.name ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setSelectedCat(selectedCat === item.name ? null : item.name)}
            >
              <Ionicons name={item.icon as any} size={16} color={selectedCat === item.name ? "#fff" : item.color} />
              <Text
                style={[
                  styles.catText,
                  { color: selectedCat === item.name ? "#fff" : colors.foreground },
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Trending */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Feather name="trending-up" size={16} color={colors.accent} />
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Trending</Text>
          </View>
          <TouchableOpacity>
            <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={TRENDING_PRODUCTS}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onAddToCart={(p) =>
                addItem({
                  productId: p.id, title: p.title, price: p.price,
                  quantity: 1, image: p.image, vendorName: p.vendorName,
                })
              }
            />
          )}
        />
      </View>

      {/* AI Pick */}
      <View style={[styles.aiPickBanner, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.aiPickLeft}>
          <View style={[styles.aiPickIcon, { backgroundColor: colors.primary }]}>
            <Feather name="cpu" size={18} color="#fff" />
          </View>
          <View>
            <Text style={[styles.aiPickTitle, { color: colors.foreground }]}>AI Picks for You</Text>
            <Text style={[styles.aiPickSub, { color: colors.mutedForeground }]}>
              Based on your browsing history
            </Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => router.push("/ai-chat")}>
          <Feather name="arrow-right" size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Featured */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            {selectedCat ? `${selectedCat} Products` : "Featured for You"}
          </Text>
        </View>
        <View style={styles.productGrid}>
          {(selectedCat ? filteredProducts : FEATURED_PRODUCTS).map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onAddToCart={(p) =>
                addItem({
                  productId: p.id, title: p.title, price: p.price,
                  quantity: 1, image: p.image, vendorName: p.vendorName,
                })
              }
            />
          ))}
        </View>
      </View>

      {/* All Products */}
      {!selectedCat && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>All Products</Text>
          </View>
          <View style={{ paddingHorizontal: 20, gap: 12 }}>
            {PRODUCTS.slice(4, 9).map((item) => (
              <ProductCard key={item.id} product={item} horizontal />
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 20, paddingBottom: 16,
  },
  greeting: { fontSize: 13 },
  userName: { fontSize: 22, fontWeight: "700" as const },
  headerRight: { flexDirection: "row", gap: 10 },
  iconBtn: {
    width: 42, height: 42, borderRadius: 12,
    alignItems: "center", justifyContent: "center", position: "relative",
  },
  cartBadge: {
    position: "absolute", top: -4, right: -4,
    width: 18, height: 18, borderRadius: 9,
    alignItems: "center", justifyContent: "center",
  },
  cartBadgeText: { color: "#fff", fontSize: 10, fontWeight: "700" as const },
  searchTrigger: {
    flexDirection: "row", alignItems: "center", gap: 10,
    marginHorizontal: 20, borderRadius: 14, borderWidth: 1,
    paddingHorizontal: 14, height: 48, marginBottom: 16,
  },
  searchPlaceholder: { flex: 1, fontSize: 14 },
  aiPill: {
    flexDirection: "row", alignItems: "center", gap: 4,
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8,
  },
  aiPillText: { fontSize: 11, fontWeight: "600" as const },
  heroBanner: {
    marginHorizontal: 20, borderRadius: 18, padding: 24,
    marginBottom: 24, overflow: "hidden", position: "relative",
  },
  heroContent: { zIndex: 1 },
  heroBadge: {
    alignSelf: "flex-start", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, marginBottom: 10,
  },
  heroBadgeText: { color: "#fff", fontSize: 12, fontWeight: "600" as const },
  heroTitle: { fontSize: 24, fontWeight: "700" as const, color: "#fff", lineHeight: 30, marginBottom: 16 },
  heroBtn: {
    flexDirection: "row", alignItems: "center", gap: 6,
    backgroundColor: "#fff", alignSelf: "flex-start",
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10,
  },
  heroBtnText: { fontSize: 13, fontWeight: "600" as const, color: "#5B4EFF" },
  heroDecorations: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  heroCircle: { position: "absolute", borderRadius: 999 },
  heroCircle1: { width: 200, height: 200, right: -50, top: -60 },
  heroCircle2: { width: 140, height: 140, right: 20, bottom: -40 },
  section: { marginBottom: 24 },
  sectionHeader: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingHorizontal: 20, marginBottom: 14,
  },
  sectionTitleRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  sectionTitle: { fontSize: 18, fontWeight: "700" as const },
  seeAll: { fontSize: 13, fontWeight: "600" as const },
  catPill: {
    flexDirection: "row", alignItems: "center", gap: 6,
    paddingHorizontal: 14, paddingVertical: 9, borderRadius: 100,
    borderWidth: 1,
  },
  catText: { fontSize: 13, fontWeight: "500" as const },
  aiPickBanner: {
    marginHorizontal: 20, marginBottom: 24, borderRadius: 16,
    padding: 16, flexDirection: "row", alignItems: "center",
    justifyContent: "space-between", borderWidth: 1,
  },
  aiPickLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  aiPickIcon: {
    width: 42, height: 42, borderRadius: 12,
    alignItems: "center", justifyContent: "center",
  },
  aiPickTitle: { fontSize: 15, fontWeight: "600" as const },
  aiPickSub: { fontSize: 12, marginTop: 2 },
  productGrid: {
    flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 20, gap: 12,
  },
});
