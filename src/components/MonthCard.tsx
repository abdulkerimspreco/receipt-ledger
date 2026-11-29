import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { Category, Expense } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

const CATEGORIES: Category[] = [
  "food",
  "transport",
  "bills",
  "shopping",
  "other",
];

type MonthCardProps = {
  monthLabel: string;
  expenses: Expense[];
  onPrev: () => void;
  onNext: () => void;
};

export default function MonthCard({
  monthLabel,
  expenses,
  onPrev,
  onNext,
}: MonthCardProps) {
  const theme = useTheme();

  const total = expenses.reduce((sum, e) => sum + e.total, 0);

  return (
    <View style={[styles.card, { backgroundColor: theme.primary }]}>
      <View style={styles.monthRow}>
        <Pressable
          onPress={onPrev}
          hitSlop={Spacing.md}
          accessibilityRole="button"
          accessibilityLabel="Previous month"
        >
          <Ionicons name="chevron-back" size={18} color={theme.onPrimary} />
        </Pressable>
        <Text style={[styles.month, { color: theme.onPrimary }]}>
          {monthLabel}
        </Text>
        <Pressable
          onPress={onNext}
          hitSlop={Spacing.md}
          accessibilityRole="button"
          accessibilityLabel="Next month"
        >
          <Ionicons name="chevron-forward" size={18} color={theme.onPrimary} />
        </Pressable>
      </View>

      <Text style={[styles.label, { color: theme.onPrimaryMuted }]}>
        Spent this month
      </Text>
      <Text style={[styles.total, { color: theme.onPrimary }]}>
        {total.toFixed(2)} KM
      </Text>

      <View style={styles.legend}>
        {CATEGORIES.map((category) => (
          <LegendDot
            key={category}
            color={theme.category[category]}
            label={category}
          />
        ))}
      </View>
    </View>
  );
}

type LegendDotProps = {
  color: string;
  label: string;
};

function LegendDot({ color, label }: LegendDotProps) {
  const theme = useTheme();

  return (
    <View style={styles.legendItem}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.legendText, { color: theme.onPrimaryMuted }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  monthRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  month: { fontSize: FontSize.small, fontWeight: "600" },
  label: { fontSize: FontSize.caption, marginTop: Spacing.sm },
  total: { fontSize: FontSize.display, fontWeight: "700" },
  legend: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: Spacing.md,
    rowGap: Spacing.xs,
    marginTop: Spacing.sm,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  dot: { width: 8, height: 8, borderRadius: Radius.pill },
  legendText: { fontSize: FontSize.caption, textTransform: "capitalize" },
});
