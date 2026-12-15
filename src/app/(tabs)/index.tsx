import CategoryChips, { type CategoryFilter } from "@/components/CategoryChips";
import EmptyState from "@/components/EmptyState";
import ExpenseCard from "@/components/ExpenseCard";
import MonthCard from "@/components/MonthCard";
import SummaryRow from "@/components/SummaryRow";
import { Spacing } from "@/constants/theme";
import { expenses } from "@/data/expenses";
import { useState } from "react";
import { FlatList, StyleSheet, useWindowDimensions, View } from "react-native";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function ItemSeparator() {
  return <View style={styles.separator} />;
}

export default function Index() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  const [month, setMonth] = useState(() => new Date().getMonth());
  const { width } = useWindowDimensions();

  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = Math.floor(
    (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns,
  );

  const monthExpenses = expenses.filter((e) => {
    const [y, m] = e.date.split("-").map(Number);
    return y === year && m === month + 1;
  });

  const [category, setCategory] = useState<CategoryFilter>("all");

  const visibleExpenses = monthExpenses.filter(
    (e) => category === "all" || e.category === category,
  );

  function shift(delta: number) {
    const next = month + delta;
    if (next < 0) {
      setMonth(11);
      setYear(year - 1);
    } else if (next > 11) {
      setMonth(0);
      setYear(year + 1);
    } else setMonth(next);
  }

  return (
    <FlatList
      key={columns}
      data={visibleExpenses}
      keyExtractor={(expense) => expense.id}
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? styles.columns : undefined}
      renderItem={({ item }) => (
        <ExpenseCard expense={item} style={{ width: cardWidth }} />
      )}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={
        <View style={styles.header}>
          <MonthCard
            monthLabel={`${MONTHS[month]} ${year}`}
            expenses={monthExpenses}
            onPrev={() => shift(-1)}
            onNext={() => shift(1)}
          />
          <SummaryRow expenses={visibleExpenses} />
          <CategoryChips selected={category} onSelect={setCategory} />
        </View>
      }
      ListHeaderComponentStyle={styles.headerSpacing}
      ListEmptyComponent={
        category === "all" ? (
          <EmptyState
            title={`No expenses in ${MONTHS[month]}`}
            message="Your expenses will appear here."
          />
        ) : (
          <EmptyState
            title={`No ${category} expenses`}
            message="Choose another category."
          />
        )
      }
      contentContainerStyle={styles.content}
    />
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, padding: Spacing.md },
  header: { gap: Spacing.md },
  headerSpacing: { marginBottom: Spacing.md },
  columns: { gap: Spacing.md },
  separator: { height: Spacing.md },
});
