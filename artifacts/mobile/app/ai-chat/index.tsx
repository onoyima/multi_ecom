import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

const SUGGESTIONS = [
  "Find me trending sneakers under ₦50k",
  "What's the best selling phone today?",
  "Help me compare products",
  "Show my recent order status",
  "Recommend skincare for dry skin",
];

const AI_RESPONSES: Record<string, string> = {
  default: "I'm your ShopDrop AI assistant! I can help you find products, compare prices, track orders, and provide personalized recommendations. What can I help you with today?",
  sneakers: "Based on current trends, here are top sneakers under ₦50k on ShopDrop:\n\n1. **Nike Air Max 270** — ₦85,000 (currently on sale)\n2. **Adidas Ultraboost 22** — ₦45,000\n3. **Puma RS-X** — ₦38,000\n\nThe Adidas Ultraboost has excellent reviews (4.8⭐) and fast delivery. Want me to add any to your cart?",
  phone: "Today's top-selling phones on ShopDrop:\n\n🥇 **iPhone 15 Pro Max** — ₦950,000 (8 in stock)\n🥈 **Samsung Galaxy S24 Ultra** — ₦890,000\n🥉 **Tecno Camon 30 Pro** — ₦185,000\n\nThe Tecno Camon 30 Pro offers excellent value for money. 3-day delivery available!",
  skincare: "For dry skin, I recommend:\n\n✨ **CeraVe Hydrating Cleanser** — ₦8,500\n💧 **La Roche-Posay Toleriane Moisturizer** — ₦15,000\n🌟 **Luxury Face Serum Set** — ₦12,500 (Vitamin C + Retinol)\n\nThe Luxury Face Serum Set is a bestseller with 4.6⭐ from 203 reviews!",
  order: "I found your recent orders:\n\n📦 **Order #ord-001** (Nike Air Max 270) — Shipped via DHL, ETA May 14\n⏳ **Order #ord-003** (Smart Watch) — Processing, ETA May 17\n🔄 **Order #ord-004** (Bluetooth Speaker) — Pending confirmation\n\nWould you like to track any specific order?",
};

function getAIResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("sneaker") || lower.includes("shoe") || lower.includes("nike") || lower.includes("adidas")) {
    return AI_RESPONSES.sneakers;
  }
  if (lower.includes("phone") || lower.includes("smartphone") || lower.includes("iphone") || lower.includes("samsung")) {
    return AI_RESPONSES.phone;
  }
  if (lower.includes("skin") || lower.includes("beauty") || lower.includes("moisturiz")) {
    return AI_RESPONSES.skincare;
  }
  if (lower.includes("order") || lower.includes("track") || lower.includes("deliver")) {
    return AI_RESPONSES.order;
  }
  return `Thanks for your question! I'm analyzing the ShopDrop catalog to find the best options for: "${message}"\n\nI found 12 relevant products matching your query. The top recommendation is:\n\n🌟 **Most Relevant**: Based on your shopping history and current trends, I suggest checking out our featured collection. Would you like me to filter by price range or category?`;
}

export default function AIChatScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "0",
      role: "assistant",
      text: AI_RESPONSES.default,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const botPad = Platform.OS === "web" ? 34 : insets.bottom;

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: text.trim(),
      timestamp: now,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        text: getAIResponse(text),
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }, 1200 + Math.random() * 800);
  };

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: colors.background }]} behavior="padding">
      {/* Messages */}
      <FlatList
        data={messages}
        keyExtractor={(i) => i.id}
        contentContainerStyle={[styles.messageList, { paddingTop: 16 }]}
        ListHeaderComponent={
          messages.length === 1 ? (
            <View style={styles.suggestions}>
              <Text style={[styles.suggestionsTitle, { color: colors.mutedForeground }]}>Try asking...</Text>
              <View style={styles.suggestionPills}>
                {SUGGESTIONS.map((s) => (
                  <TouchableOpacity
                    key={s}
                    style={[styles.suggestionPill, { backgroundColor: colors.muted, borderColor: colors.border }]}
                    onPress={() => sendMessage(s)}
                  >
                    <Text style={[styles.suggestionText, { color: colors.foreground }]}>{s}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ) : null
        }
        ListFooterComponent={
          isTyping ? (
            <View style={[styles.bubble, styles.aiBubble, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={[styles.aiAvatar, { backgroundColor: colors.primary }]}>
                <Feather name="cpu" size={12} color="#fff" />
              </View>
              <View style={styles.typingDots}>
                <Text style={[styles.typingText, { color: colors.mutedForeground }]}>AI is typing...</Text>
              </View>
            </View>
          ) : null
        }
        renderItem={({ item }) => (
          <View style={[
            styles.bubble,
            item.role === "user"
              ? [styles.userBubble, { backgroundColor: colors.primary }]
              : [styles.aiBubble, { backgroundColor: colors.card, borderColor: colors.border }],
          ]}>
            {item.role === "assistant" && (
              <View style={[styles.aiAvatar, { backgroundColor: colors.primary }]}>
                <Feather name="cpu" size={12} color="#fff" />
              </View>
            )}
            <View style={item.role === "user" ? styles.userBubbleInner : styles.aiBubbleInner}>
              <Text style={[
                styles.bubbleText,
                { color: item.role === "user" ? "#fff" : colors.foreground },
              ]}>
                {item.text}
              </Text>
              <Text style={[
                styles.bubbleTime,
                { color: item.role === "user" ? "rgba(255,255,255,0.6)" : colors.mutedForeground },
              ]}>
                {item.timestamp}
              </Text>
            </View>
          </View>
        )}
      />

      {/* Input */}
      <View style={[styles.inputArea, { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: botPad + 8 }]}>
        <View style={[styles.inputWrap, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          <TextInput
            style={[styles.textInput, { color: colors.foreground }]}
            value={input}
            onChangeText={setInput}
            placeholder="Ask me anything..."
            placeholderTextColor={colors.mutedForeground}
            multiline
            maxLength={500}
          />
        </View>
        <TouchableOpacity
          style={[styles.sendBtn, { backgroundColor: input.trim() ? colors.primary : colors.muted }]}
          onPress={() => sendMessage(input)}
          disabled={!input.trim() || isTyping}
        >
          <Feather name="send" size={18} color={input.trim() ? "#fff" : colors.mutedForeground} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  messageList: { paddingHorizontal: 16, paddingBottom: 16 },
  suggestions: { marginBottom: 16 },
  suggestionsTitle: { fontSize: 12, marginBottom: 10 },
  suggestionPills: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  suggestionPill: { borderRadius: 100, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 8 },
  suggestionText: { fontSize: 12 },
  bubble: { flexDirection: "row", marginBottom: 10, maxWidth: "85%", alignItems: "flex-end", gap: 8 },
  userBubble: { alignSelf: "flex-end", borderRadius: 18, borderBottomRightRadius: 4, padding: 12 },
  aiBubble: {
    alignSelf: "flex-start", borderRadius: 18, borderBottomLeftRadius: 4,
    borderWidth: 1, padding: 12,
  },
  userBubbleInner: {},
  aiBubbleInner: { flex: 1 },
  aiAvatar: {
    width: 24, height: 24, borderRadius: 8,
    alignItems: "center", justifyContent: "center", alignSelf: "flex-end",
  },
  bubbleText: { fontSize: 14, lineHeight: 21 },
  bubbleTime: { fontSize: 10, marginTop: 4, alignSelf: "flex-end" },
  typingDots: {},
  typingText: { fontSize: 13, fontStyle: "italic" },
  inputArea: {
    flexDirection: "row", alignItems: "flex-end", gap: 10,
    padding: 10, paddingTop: 10, borderTopWidth: 1,
  },
  inputWrap: {
    flex: 1, borderRadius: 20, borderWidth: 1,
    paddingHorizontal: 14, paddingVertical: 10, minHeight: 44,
  },
  textInput: { fontSize: 14, maxHeight: 100 },
  sendBtn: {
    width: 44, height: 44, borderRadius: 14,
    alignItems: "center", justifyContent: "center",
  },
});
