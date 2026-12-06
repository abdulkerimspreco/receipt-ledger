import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { Expense } from "@/types";
import { Image } from "expo-image";
import { router } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

type ExpenseCardProps = {
  expense: Expense;
  style?: StyleProp<ViewStyle>;
};

export default function ExpenseCard({ expense, style }: ExpenseCardProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={() =>
        router.push({ pathname: "/expense/[id]", params: { id: expense.id } })
      }
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
        pressed && styles.pressed,
        style,
      ]}
    >
      <View>
        <Image
          contentFit="cover"
          transition={200}
          source={{ uri: expense.photoUrl }}
          style={styles.photo}
        />
        <View style={[styles.badge, { backgroundColor: theme.primary }]}>
          <Text style={[styles.badgeText, { color: theme.onPrimary }]}>
            {expense.category}
          </Text>
        </View>
      </View>
      <View style={styles.body}>
        <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
          {expense.merchant}
        </Text>
        <Text style={[styles.details, { color: theme.muted }]}>
          {expense.date} · {expense.total.toFixed(2)} KM
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.md,
    borderWidth: 1,
    overflow: "hidden",
  },
  pressed: { opacity: 0.6 },
  photo: { width: "100%", aspectRatio: 16 / 9 },
  badge: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
  },
  badgeText: {
    fontSize: FontSize.caption,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  body: { padding: Spacing.md, gap: Spacing.xs },
  title: { fontSize: FontSize.body, fontWeight: "700" },
  details: { fontSize: FontSize.small },
});
