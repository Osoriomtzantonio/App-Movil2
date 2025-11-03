import React from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, spacing } from '../theme';
import { TransactionWithCategory } from '../types';
import { TransactionItem } from './TransactionItem';
import { EmptyState } from './common';

interface TransactionListProps {
  transactions: TransactionWithCategory[];
  loading?: boolean;
  onTransactionPress?: (transaction: TransactionWithCategory) => void;
  emptyMessage?: string;
  emptyDescription?: string;
  onEmptyAction?: () => void;
  emptyActionLabel?: string;
}

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  loading = false,
  onTransactionPress,
  emptyMessage = 'Sin transacciones',
  emptyDescription = 'No hay transacciones para mostrar',
  onEmptyAction,
  emptyActionLabel = 'Agregar Transacción',
}) => {
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (transactions.length === 0) {
    return (
      <EmptyState
        icon="💸"
        title={emptyMessage}
        description={emptyDescription}
        actionLabel={emptyActionLabel}
        onAction={onEmptyAction}
      />
    );
  }

  return (
    <FlatList
      data={transactions}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TransactionItem
          transaction={item}
          onPress={
            onTransactionPress ? () => onTransactionPress(item) : undefined
          }
        />
      )}
      contentContainerStyle={styles.listContainer}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  listContainer: {
    padding: spacing.lg,
    flexGrow: 1,
  },
});
