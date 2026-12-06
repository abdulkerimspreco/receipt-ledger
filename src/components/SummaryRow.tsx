import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { Expense } from "@/types";
import { StyleSheet, Text, View } from "react-native";

type SummaryRowProps = {
  expenses: Expense[];
};

export default function SummaryRow({ expenses }: SummaryRowProps) {
  const count = expenses.length;
  const total = expenses.reduce((sum, e) => sum + e.total, 0);
  const average = count > 0 ? total / count : 0;
  const largest = expenses.reduce((max, e) => Math.max(max, e.total), 0);

  return (
    <View style={styles.row}>
      <Box value={String(count)} label="Expenses" />
      <Box value={average.toFixed(2)} label="Average (KM)" />
      <Box value={largest.toFixed(2)} label="Largest (KM)" />
    </View>
  );
}

type BoxProps = {
  value: string;
  label: string;
};

function Box({ value, label }: BoxProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.box,
        { backgroundColor: theme.card, borderColor: theme.border },
      ]}
    >
      <Text
        style={[styles.value, { color: theme.text }]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {value}
      </Text>
      <Text style={[styles.label, { color: theme.muted }]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: Spacing.sm },
  box: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  value: { fontSize: FontSize.title, fontWeight: "700" },
  label: { fontSize: FontSize.caption },
});
