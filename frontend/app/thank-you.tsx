import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius } from "@/src/theme";

export default function ThankYou() {
  const router = useRouter();
  const params = useLocalSearchParams<{ reason?: string }>();

  const goHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)");
    }
  };

  const contextNote =
    params.reason === "trial-ended" || params.reason === "trial-limit" || params.reason === "recipes"
      ? "Thank you for trying Crack! Payments are currently paused, so you will not be asked to pay right now."
      : "We truly appreciate you joining Crack. Payments and paid subscriptions are temporarily paused.";

  return (
    <SafeAreaView style={styles.wrap} edges={["top"]}>
      <View style={styles.header}>
        <Pressable testID="thank-you-close" onPress={goHome} style={styles.iconBtn}>
          <Ionicons name="close" size={22} color={colors.onSurface} />
        </Pressable>
        <Text style={styles.headerTitle}>Thank You</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.heroIconWrap}>
          <Ionicons name="heart" size={44} color={colors.brand} />
        </View>

        <View style={styles.badge}>
          <Ionicons name="sparkles" size={14} color={colors.brand} />
          <Text style={styles.badgeTxt}>THANK YOU FOR JOINING</Text>
        </View>

        <Text style={styles.title}>Thank you for{"\n"}supporting Crack!</Text>
        <Text style={styles.sub}>{contextNote}</Text>

        <View style={styles.card} testID="thank-you-card">
          <View style={styles.cardRow}>
            <View style={styles.cardIcon}>
              <Ionicons name="pause-circle" size={22} color={colors.brand} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>Subscriptions are paused</Text>
              <Text style={styles.cardSub}>
                We are taking a short pause on new payments while we work on what comes next for Crack.
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.cardRow}>
            <View style={styles.cardIcon}>
              <Ionicons name="shield-checkmark" size={22} color={colors.success} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>No charge today</Text>
              <Text style={styles.cardSub}>
                Nothing has been billed to your account. Thank you for being part of our community!
              </Text>
            </View>
          </View>
        </View>

        <Pressable
          testID="thank-you-home-btn"
          onPress={() => router.replace("/(tabs)")}
          style={({ pressed }) => [styles.cta, pressed && { opacity: 0.85 }]}
        >
          <Ionicons name="home" size={18} color={colors.onBrand} />
          <Text style={styles.ctaTxt}>Back to Home</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.surface },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  headerTitle: { fontSize: 16, fontWeight: "700", color: colors.onSurface },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface2,
    alignItems: "center",
    justifyContent: "center",
  },
  scroll: {
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
    alignItems: "center",
  },
  heroIconWrap: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.lg,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.brandSoft,
    gap: 6,
    marginTop: spacing.xl,
  },
  badgeTxt: {
    color: colors.brand,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  title: {
    marginTop: spacing.md,
    fontSize: 30,
    fontWeight: "900",
    color: colors.onSurface,
    lineHeight: 36,
    textAlign: "center",
  },
  sub: {
    marginTop: spacing.md,
    fontSize: 15,
    color: colors.muted,
    lineHeight: 22,
    textAlign: "center",
    paddingHorizontal: spacing.sm,
  },
  card: {
    width: "100%",
    marginTop: spacing.xxl,
    padding: spacing.lg,
    backgroundColor: colors.surface2,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.onSurface,
  },
  cardSub: {
    fontSize: 13,
    color: colors.muted,
    lineHeight: 19,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.lg,
  },
  cta: {
    width: "100%",
    flexDirection: "row",
    backgroundColor: colors.brand,
    paddingVertical: 16,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xxl,
    gap: 8,
  },
  ctaTxt: { color: colors.onBrand, fontSize: 16, fontWeight: "700" },
});
