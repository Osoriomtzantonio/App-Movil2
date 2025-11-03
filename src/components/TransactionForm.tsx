import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { colors, spacing, typography } from '../theme';
import { Button, Input } from './common';
import { Category } from '../types';

interface TransactionFormProps {
  categories: Category[];
  onSubmit: (data: TransactionFormData) => void;
  onCancel?: () => void;
  initialData?: TransactionFormData;
  isLoading?: boolean;
}

export interface TransactionFormData {
  amount: string;
  type: 'GASTO' | 'INGRESO';
  categoryId: number;
  date: Date;
  note: string;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({
  categories,
  onSubmit,
  onCancel,
  initialData,
  isLoading = false,
}) => {
  const [amount, setAmount] = useState(initialData?.amount || '');
  const [type, setType] = useState<'GASTO' | 'INGRESO'>(
    initialData?.type || 'GASTO'
  );
  const [categoryId, setCategoryId] = useState<number | null>(
    initialData?.categoryId || null
  );
  const [date, setDate] = useState(initialData?.date || new Date());
  const [note, setNote] = useState(initialData?.note || '');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [errors, setErrors] = useState<{
    amount?: string;
    categoryId?: string;
  }>({});

  const validate = (): boolean => {
    const newErrors: { amount?: string; categoryId?: string } = {};

    if (!amount || parseFloat(amount) <= 0) {
      newErrors.amount = 'Ingresa un monto válido mayor a 0';
    }

    if (!categoryId) {
      newErrors.categoryId = 'Selecciona una categoría';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit({
        amount,
        type,
        categoryId: categoryId!,
        date,
        note,
      });
    }
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('es-MX', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(date);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Type Selector */}
      <View style={styles.section}>
        <Text style={styles.label}>Tipo de Transacción</Text>
        <View style={styles.typeSelector}>
          <TouchableOpacity
            style={[
              styles.typeButton,
              type === 'GASTO' && styles.typeButtonActive,
              type === 'GASTO' && { backgroundColor: colors.error + '20' },
            ]}
            onPress={() => setType('GASTO')}
          >
            <Text
              style={[
                styles.typeButtonText,
                type === 'GASTO' && { color: colors.error },
              ]}
            >
              💸 Gasto
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.typeButton,
              type === 'INGRESO' && styles.typeButtonActive,
              type === 'INGRESO' && { backgroundColor: colors.success + '20' },
            ]}
            onPress={() => setType('INGRESO')}
          >
            <Text
              style={[
                styles.typeButtonText,
                type === 'INGRESO' && { color: colors.success },
              ]}
            >
              💰 Ingreso
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Amount Input */}
      <View style={styles.section}>
        <Input
          label="Monto"
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          keyboardType="decimal-pad"
          error={errors.amount}
          leftIcon={<Text style={styles.currencyIcon}>$</Text>}
        />
      </View>

      {/* Category Selector */}
      <View style={styles.section}>
        <Text style={styles.label}>Categoría</Text>
        {errors.categoryId && (
          <Text style={styles.errorText}>{errors.categoryId}</Text>
        )}
        <View style={styles.categoryGrid}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryItem,
                categoryId === category.id && styles.categoryItemActive,
                categoryId === category.id && {
                  backgroundColor: category.color + '20',
                  borderColor: category.color,
                },
              ]}
              onPress={() => setCategoryId(category.id)}
            >
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text style={styles.categoryName} numberOfLines={1}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Date Picker */}
      <View style={styles.section}>
        <Text style={styles.label}>Fecha</Text>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.dateButtonIcon}>📅</Text>
          <Text style={styles.dateButtonText}>{formatDate(date)}</Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={onDateChange}
            maximumDate={new Date()}
          />
        )}
      </View>

      {/* Note Input */}
      <View style={styles.section}>
        <Input
          label="Nota (Opcional)"
          value={note}
          onChangeText={setNote}
          placeholder="Agrega una descripción..."
          multiline
        />
      </View>

      {/* Action Buttons */}
      <View style={styles.actions}>
        <Button
          title="Guardar"
          onPress={handleSubmit}
          variant="primary"
          fullWidth
          loading={isLoading}
          style={styles.submitButton}
        />
        {onCancel && (
          <Button
            title="Cancelar"
            onPress={onCancel}
            variant="outline"
            fullWidth
            disabled={isLoading}
          />
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  section: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium as any,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  typeButton: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 12,
    backgroundColor: colors.surface,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  typeButtonActive: {
    borderWidth: 2,
  },
  typeButtonText: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium as any,
    color: colors.textSecondary,
  },
  currencyIcon: {
    fontSize: typography.sizes.lg,
    color: colors.primary,
    fontWeight: typography.weights.bold as any,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  categoryItem: {
    width: '22%',
    aspectRatio: 1,
    backgroundColor: colors.surface,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xs,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  categoryItemActive: {
    borderWidth: 2,
  },
  categoryIcon: {
    fontSize: 28,
    marginBottom: spacing.xs,
  },
  categoryName: {
    fontSize: typography.sizes.xs,
    color: colors.text,
    textAlign: 'center',
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.surface,
  },
  dateButtonIcon: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  dateButtonText: {
    fontSize: typography.sizes.md,
    color: colors.text,
    flex: 1,
  },
  errorText: {
    fontSize: typography.sizes.sm,
    color: colors.error,
    marginBottom: spacing.xs,
  },
  actions: {
    marginTop: spacing.xl,
    marginBottom: spacing.xxl,
    gap: spacing.md,
  },
  submitButton: {
    marginBottom: spacing.sm,
  },
});
