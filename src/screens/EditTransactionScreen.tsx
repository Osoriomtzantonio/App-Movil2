import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { colors, spacing, typography } from '../theme';
import { useTransactions } from '../hooks/useTransactions';
import { useCategories } from '../hooks/useCategories';
import { TransactionForm, TransactionFormData } from '../components/TransactionForm';
import { Button } from '../components/common';

export default function EditTransactionScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { transactionId } = route.params as { transactionId: number };

  const { getTransaction, editTransaction, removeTransaction } = useTransactions();
  const { categories } = useCategories();

  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [initialData, setInitialData] = useState<TransactionFormData | null>(null);

  useEffect(() => {
    loadTransaction();
  }, [transactionId]);

  const loadTransaction = async () => {
    try {
      const transaction = await getTransaction(transactionId);
      if (transaction) {
        setInitialData({
          amount: transaction.amount.toString(),
          type: transaction.type,
          categoryId: transaction.categoryId,
          date: new Date(transaction.date),
          note: transaction.note || '',
        });
      } else {
        Alert.alert('Error', 'Transacción no encontrada');
        navigation.goBack();
      }
    } catch (error) {
      console.error('Error loading transaction:', error);
      Alert.alert('Error', 'No se pudo cargar la transacción');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (data: TransactionFormData) => {
    try {
      setIsSubmitting(true);
      await editTransaction(
        transactionId,
        parseFloat(data.amount),
        data.type,
        data.categoryId,
        data.date.toISOString().split('T')[0],
        data.note || undefined
      );
      Alert.alert('Éxito', 'Transacción actualizada correctamente');
      navigation.goBack();
    } catch (error) {
      console.error('Error updating transaction:', error);
      Alert.alert('Error', 'No se pudo actualizar la transacción');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Eliminar Transacción',
      '¿Estás seguro de que deseas eliminar esta transacción?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await removeTransaction(transactionId);
              Alert.alert('Éxito', 'Transacción eliminada correctamente');
              navigation.goBack();
            } catch (error) {
              console.error('Error deleting transaction:', error);
              Alert.alert('Error', 'No se pudo eliminar la transacción');
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!initialData) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Transacción no encontrada</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Editar Transacción</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      <TransactionForm
        categories={categories}
        onSubmit={handleUpdate}
        initialData={initialData}
        isLoading={isSubmitting}
      />

      <View style={styles.deleteContainer}>
        <Button
          title="Eliminar Transacción"
          onPress={handleDelete}
          variant="danger"
          fullWidth
          disabled={isSubmitting}
        />
      </View>
    </SafeAreaView>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
  },
  headerTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold as any,
    color: colors.text,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: typography.sizes.xl,
    color: colors.text,
  },
  deleteContainer: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.surface,
  },
  errorText: {
    fontSize: typography.sizes.lg,
    color: colors.error,
  },
});
