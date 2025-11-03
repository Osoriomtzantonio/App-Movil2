import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { colors, spacing, typography } from '../theme';
import { useTransactions } from '../hooks/useTransactions';
import { Card, EmptyState } from '../components/common';
import { ExpensesPieChart } from '../components/ExpensesPieChart';
import {
  calculateBalance,
  formatCurrency,
  getCurrentYearMonth,
  formatMonthYear,
  formatDate,
} from '../utils/calculations';

export default function HomeScreen() {
  const { transactions, loading, loadTransactionsByMonth } = useTransactions();
  const [currentMonth, setCurrentMonth] = useState(getCurrentYearMonth());

  useEffect(() => {
    loadTransactionsByMonth(currentMonth);
  }, [currentMonth]);

  const { income, expenses, balance } = calculateBalance(transactions);

  const recentTransactions = transactions.slice(0, 5);

  const changeMonth = (direction: 'prev' | 'next') => {
    const [year, month] = currentMonth.split('-').map(Number);
    let newYear = year;
    let newMonth = month;

    if (direction === 'prev') {
      newMonth -= 1;
      if (newMonth < 1) {
        newMonth = 12;
        newYear -= 1;
      }
    } else {
      newMonth += 1;
      if (newMonth > 12) {
        newMonth = 1;
        newYear += 1;
      }
    }

    setCurrentMonth(`${newYear}-${String(newMonth).padStart(2, '0')}`);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Month Selector */}
      <View style={styles.monthSelector}>
        <TouchableOpacity
          onPress={() => changeMonth('prev')}
          style={styles.monthButton}
        >
          <Text style={styles.monthButtonText}>◀</Text>
        </TouchableOpacity>

        <Text style={styles.monthText}>{formatMonthYear(currentMonth)}</Text>

        <TouchableOpacity
          onPress={() => changeMonth('next')}
          style={styles.monthButton}
        >
          <Text style={styles.monthButtonText}>▶</Text>
        </TouchableOpacity>
      </View>

      {/* Balance Card */}
      <Card variant="elevated" style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Balance del Mes</Text>
        <Text
          style={[
            styles.balanceAmount,
            { color: balance >= 0 ? colors.success : colors.error },
          ]}
        >
          {formatCurrency(balance)}
        </Text>

        <View style={styles.balanceDetails}>
          <View style={styles.balanceItem}>
            <View style={[styles.indicator, { backgroundColor: colors.success }]} />
            <View>
              <Text style={styles.balanceItemLabel}>Ingresos</Text>
              <Text style={styles.balanceItemAmount}>{formatCurrency(income)}</Text>
            </View>
          </View>

          <View style={styles.balanceItem}>
            <View style={[styles.indicator, { backgroundColor: colors.error }]} />
            <View>
              <Text style={styles.balanceItemLabel}>Gastos</Text>
              <Text style={styles.balanceItemAmount}>{formatCurrency(expenses)}</Text>
            </View>
          </View>
        </View>
      </Card>

      {/* Expenses Pie Chart */}
      {transactions.filter(t => t.type === 'GASTO').length > 0 && (
        <Card variant="default" style={styles.chartCard}>
          <ExpensesPieChart transactions={transactions} />
        </Card>
      )}

      {/* Recent Transactions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Transacciones Recientes</Text>

        {recentTransactions.length === 0 ? (
          <EmptyState
            icon="💸"
            title="Sin transacciones"
            description={`No hay transacciones registradas en ${formatMonthYear(currentMonth)}`}
            style={styles.emptyState}
          />
        ) : (
          recentTransactions.map((transaction) => (
            <Card key={transaction.id} style={styles.transactionCard}>
              <View style={styles.transactionRow}>
                <View style={styles.transactionLeft}>
                  <View
                    style={[
                      styles.categoryIcon,
                      { backgroundColor: transaction.category.color + '20' },
                    ]}
                  >
                    <Text style={styles.categoryIconText}>
                      {transaction.category.icon}
                    </Text>
                  </View>
                  <View style={styles.transactionInfo}>
                    <Text style={styles.transactionCategory}>
                      {transaction.category.name}
                    </Text>
                    <Text style={styles.transactionDate}>
                      {formatDate(transaction.date)}
                    </Text>
                    {transaction.note && (
                      <Text style={styles.transactionNote} numberOfLines={1}>
                        {transaction.note}
                      </Text>
                    )}
                  </View>
                </View>

                <Text
                  style={[
                    styles.transactionAmount,
                    {
                      color:
                        transaction.type === 'INGRESO'
                          ? colors.success
                          : colors.error,
                    },
                  ]}
                >
                  {transaction.type === 'INGRESO' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </Text>
              </View>
            </Card>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  monthSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  monthButton: {
    padding: spacing.sm,
  },
  monthButtonText: {
    fontSize: typography.sizes.xl,
    color: colors.primary,
  },
  monthText: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold as any,
    color: colors.text,
    textTransform: 'capitalize',
  },
  balanceCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.xl,
    alignItems: 'center',
  },
  chartCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  balanceLabel: {
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  balanceAmount: {
    fontSize: 42,
    fontWeight: typography.weights.bold as any,
    marginBottom: spacing.lg,
  },
  balanceDetails: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  balanceItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  indicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: spacing.sm,
  },
  balanceItemLabel: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  balanceItemAmount: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium as any,
    color: colors.text,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold as any,
    color: colors.text,
    marginBottom: spacing.md,
  },
  emptyState: {
    paddingVertical: spacing.xxl,
  },
  transactionCard: {
    marginBottom: spacing.sm,
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  categoryIconText: {
    fontSize: 24,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionCategory: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium as any,
    color: colors.text,
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  transactionNote: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold as any,
    marginLeft: spacing.sm,
  },
});
