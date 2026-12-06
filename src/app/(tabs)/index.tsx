import CategoryChips, { type CategoryFilter } from "@/components/CategoryChips";
import ExpenseCard from "@/components/ExpenseCard";
import MonthCard from "@/components/MonthCard";
import SummaryRow from "@/components/SummaryRow";
import { Spacing } from "@/constants/theme";
import { expenses } from "@/data/expenses";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";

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
    <ScrollView contentContainerStyle={styles.content}>
      <MonthCard
        monthLabel={`${MONTHS[month]} ${year}`}
        expenses={monthExpenses}
        onPrev={() => shift(-1)}
        onNext={() => shift(1)}
      />
      <SummaryRow expenses={visibleExpenses} />
      <CategoryChips selected={category} onSelect={setCategory} />
      <View style={styles.grid}>
        {visibleExpenses.map((expense) => (
          <ExpenseCard
            key={expense.id}
            expense={expense}
            style={{ width: cardWidth }}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: Spacing.md, gap: Spacing.md },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.md },
});
