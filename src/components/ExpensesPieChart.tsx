import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { colors, spacing, typography } from '../theme';
import { TransactionWithCategory } from '../types';

interface ExpensesPieChartProps {
  transactions: TransactionWithCategory[];
}

interface CategoryExpense {
  name: string;
  amount: number;
  color: string;
  percentage: number;
}

export const ExpensesPieChart: React.FC<ExpensesPieChartProps> = ({
  transactions,
}) => {
  // Filter only expenses
  const expenses = transactions.filter((t) => t.type === 'GASTO');

  if (expenses.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Sin gastos para mostrar</Text>
      </View>
    );
  }

  // Calculate expenses by category
  const categoryExpenses = expenses.reduce<Record<number, CategoryExpense>>(
    (acc, transaction) => {
      const catId = transaction.categoryId;

      if (!acc[catId]) {
        acc[catId] = {
          name: transaction.category.name,
          amount: 0,
          color: transaction.category.color,
          percentage: 0,
        };
      }

      acc[catId].amount += transaction.amount;
      return acc;
    },
    {}
  );

  // Calculate total and percentages
  const total = Object.values(categoryExpenses).reduce(
    (sum, cat) => sum + cat.amount,
    0
  );

  const sortedCategories = Object.values(categoryExpenses)
    .map((cat) => ({
      ...cat,
      percentage: (cat.amount / total) * 100,
    }))
    .sort((a, b) => b.amount - a.amount);

  // Prepare data for PieChart
  const chartData = sortedCategories.map((cat) => ({
    name: cat.name,
    amount: cat.amount,
    color: cat.color,
    legendFontColor: colors.text,
    legendFontSize: 12,
  }));

  const screenWidth = Dimensions.get('window').width;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gastos por Categoría</Text>

      <PieChart
        data={chartData}
        width={screenWidth - spacing.lg * 2}
        height={220}
        chartConfig={{
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
        }}
        accessor="amount"
        backgroundColor="transparent"
        paddingLeft="15"
        absolute
        hasLegend={false}
      />

      {/* Custom Legend */}
      <View style={styles.legend}>
        {sortedCategories.map((cat, index) => (
          <View key={index} style={styles.legendItem}>
            <View
              style={[styles.legendColor, { backgroundColor: cat.color }]}
            />
            <Text style={styles.legendName}>{cat.name}</Text>
            <Text style={styles.legendPercentage}>
              {cat.percentage.toFixed(1)}%
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.md,
  },
  title: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold as any,
    color: colors.text,
    marginBottom: spacing.md,
  },
  emptyContainer: {
    paddingVertical: spacing.xxl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
  },
  legend: {
    marginTop: spacing.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: spacing.sm,
  },
  legendName: {
    flex: 1,
    fontSize: typography.sizes.sm,
    color: colors.text,
  },
  legendPercentage: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as any,
    color: colors.text,
  },
});
