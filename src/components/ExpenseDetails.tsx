import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { Expense } from "@/types";
import { Image } from "expo-image";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ExpenseDetailsProps = {
  expense: Expense;
};

type RowProps = {
  label: string;
  value: string;
};

function Row({ label, value }: RowProps) {
  const theme = useTheme();

  return (
    <View style={[styles.row, { borderBottomColor: theme.border }]}>
      <Text style={[styles.label, { color: theme.muted }]}>{label}</Text>
      <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

export default function ExpenseDetails({ expense }: ExpenseDetailsProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: Spacing.lg + insets.bottom }}
    >
      <View style={styles.content}>
        <Image
          contentFit="cover"
          transition={200}
          source={{ uri: expense.photoUrl }}
          style={styles.photo}
        />
        <View style={styles.body}>
          <Text style={[styles.merchant, { color: theme.text }]}>
            {expense.merchant}
          </Text>
          <Text style={[styles.total, { color: theme.primary }]}>
            {expense.total.toFixed(2)} KM
          </Text>
          <View style={styles.rows}>
            <Row label="Date" value={expense.date} />
            <Row label="Category" value={expense.category} />
            {expense.note ? <Row label="Note" value={expense.note} /> : null}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { width: "100%", maxWidth: 600, alignSelf: "center" },
  photo: { width: "100%", aspectRatio: 16 / 9, borderRadius: Radius.md },
  body: { padding: Spacing.md, gap: Spacing.xs },
  merchant: { fontSize: FontSize.hero, fontWeight: "700" },
  total: { fontSize: FontSize.title, fontWeight: "700" },
  rows: { marginTop: Spacing.md },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  label: { fontSize: FontSize.caption, textTransform: "uppercase" },
  value: {
    flexShrink: 1,
    textAlign: "right",
    fontSize: FontSize.body,
    textTransform: "capitalize",
  },
});
