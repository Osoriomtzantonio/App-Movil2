import { getDatabase } from './db';
import { RecurringTransaction, RecurringTransactionWithCategory, RecurringFrequency } from '../types';
import { insertTransaction } from './queries';

/**
 * Crear una transacción recurrente
 */
export const createRecurringTransaction = async (
  amount: number,
  type: 'GASTO' | 'INGRESO',
  categoryId: number,
  frequency: RecurringFrequency,
  startDate: string,
  note?: string
): Promise<number> => {
  const db = await getDatabase();

  try {
    const nextExecution = calculateNextExecution(startDate, frequency);

    const result = await db.runAsync(
      'INSERT INTO recurring_transactions (amount, type, categoryId, frequency, startDate, nextExecution, note) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [amount, type, categoryId, frequency, startDate, nextExecution, note || null]
    );

    return result.lastInsertRowId;
  } catch (error) {
    console.error('Error creating recurring transaction:', error);
    throw error;
  }
};

/**
 * Obtener todas las transacciones recurrentes activas
 */
export const getActiveRecurringTransactions = async (): Promise<RecurringTransactionWithCategory[]> => {
  const db = await getDatabase();

  try {
    const recurring = await db.getAllAsync<any>(`
      SELECT
        r.*,
        c.name as categoryName,
        c.icon as categoryIcon,
        c.color as categoryColor
      FROM recurring_transactions r
      LEFT JOIN categories c ON r.categoryId = c.id
      WHERE r.isActive = 1
      ORDER BY r.nextExecution ASC
    `);

    return recurring.map((r) => ({
      id: r.id,
      amount: r.amount,
      type: r.type,
      categoryId: r.categoryId,
      frequency: r.frequency,
      startDate: r.startDate,
      endDate: r.endDate,
      lastExecuted: r.lastExecuted,
      nextExecution: r.nextExecution,
      note: r.note,
      isActive: r.isActive,
      createdAt: r.createdAt,
      category: {
        id: r.categoryId,
        name: r.categoryName,
        icon: r.categoryIcon,
        color: r.categoryColor,
      },
    }));
  } catch (error) {
    console.error('Error getting active recurring transactions:', error);
    throw error;
  }
};

/**
 * Calcular la próxima fecha de ejecución
 */
const calculateNextExecution = (currentDate: string, frequency: RecurringFrequency): string => {
  const date = new Date(currentDate);

  switch (frequency) {
    case 'DIARIA':
      date.setDate(date.getDate() + 1);
      break;
    case 'SEMANAL':
      date.setDate(date.getDate() + 7);
      break;
    case 'QUINCENAL':
      date.setDate(date.getDate() + 15);
      break;
    case 'MENSUAL':
      date.setMonth(date.getMonth() + 1);
      break;
    case 'ANUAL':
      date.setFullYear(date.getFullYear() + 1);
      break;
  }

  return date.toISOString().split('T')[0];
};

/**
 * Ejecutar transacciones recurrentes pendientes
 */
export const executeRecurringTransactions = async (): Promise<number> => {
  const db = await getDatabase();

  try {
    const today = new Date().toISOString().split('T')[0];

    // Obtener transacciones que deben ejecutarse hoy o antes
    const pending = await db.getAllAsync<any>(
      `SELECT * FROM recurring_transactions
       WHERE isActive = 1
       AND nextExecution <= ?
       AND (endDate IS NULL OR endDate >= ?)`,
      [today, today]
    );

    if (!pending || pending.length === 0) {
      return 0;
    }

    let executedCount = 0;

    for (const recurring of pending) {
      try {
        // Crear la transacción
        await insertTransaction(
          recurring.amount,
          recurring.type,
          recurring.categoryId,
          recurring.nextExecution,
          recurring.note
        );

        // Calcular próxima ejecución
        const nextExecution = calculateNextExecution(recurring.nextExecution, recurring.frequency);

        // Actualizar la transacción recurrente
        await db.runAsync(
          'UPDATE recurring_transactions SET lastExecuted = ?, nextExecution = ? WHERE id = ?',
          [recurring.nextExecution, nextExecution, recurring.id]
        );

        // Si tiene fecha de fin y ya pasó, desactivar
        if (recurring.endDate && nextExecution > recurring.endDate) {
          await db.runAsync(
            'UPDATE recurring_transactions SET isActive = 0 WHERE id = ?',
            [recurring.id]
          );
        }

        executedCount++;
      } catch (error) {
        console.error(`Error executing recurring transaction ${recurring.id}:`, error);
      }
    }

    console.log(`Executed ${executedCount} recurring transactions`);
    return executedCount;
  } catch (error) {
    console.error('Error executing recurring transactions:', error);
    return 0;
  }
};

/**
 * Actualizar transacción recurrente
 */
export const updateRecurringTransaction = async (
  id: number,
  amount: number,
  categoryId: number,
  frequency: RecurringFrequency,
  note?: string
): Promise<void> => {
  const db = await getDatabase();

  try {
    await db.runAsync(
      'UPDATE recurring_transactions SET amount = ?, categoryId = ?, frequency = ?, note = ? WHERE id = ?',
      [amount, categoryId, frequency, note || null, id]
    );
  } catch (error) {
    console.error('Error updating recurring transaction:', error);
    throw error;
  }
};

/**
 * Desactivar transacción recurrente
 */
export const deactivateRecurringTransaction = async (id: number): Promise<void> => {
  const db = await getDatabase();

  try {
    await db.runAsync('UPDATE recurring_transactions SET isActive = 0 WHERE id = ?', [id]);
  } catch (error) {
    console.error('Error deactivating recurring transaction:', error);
    throw error;
  }
};

/**
 * Eliminar transacción recurrente
 */
export const deleteRecurringTransaction = async (id: number): Promise<void> => {
  const db = await getDatabase();

  try {
    await db.runAsync('DELETE FROM recurring_transactions WHERE id = ?', [id]);
  } catch (error) {
    console.error('Error deleting recurring transaction:', error);
    throw error;
  }
};

/**
 * Obtener transacción recurrente por ID
 */
export const getRecurringTransactionById = async (
  id: number
): Promise<RecurringTransactionWithCategory | null> => {
  const db = await getDatabase();

  try {
    const recurring = await db.getFirstAsync<any>(
      `SELECT
        r.*,
        c.name as categoryName,
        c.icon as categoryIcon,
        c.color as categoryColor
      FROM recurring_transactions r
      LEFT JOIN categories c ON r.categoryId = c.id
      WHERE r.id = ?`,
      [id]
    );

    if (!recurring) return null;

    return {
      id: recurring.id,
      amount: recurring.amount,
      type: recurring.type,
      categoryId: recurring.categoryId,
      frequency: recurring.frequency,
      startDate: recurring.startDate,
      endDate: recurring.endDate,
      lastExecuted: recurring.lastExecuted,
      nextExecution: recurring.nextExecution,
      note: recurring.note,
      isActive: recurring.isActive,
      createdAt: recurring.createdAt,
      category: {
        id: recurring.categoryId,
        name: recurring.categoryName,
        icon: recurring.categoryIcon,
        color: recurring.categoryColor,
      },
    };
  } catch (error) {
    console.error('Error getting recurring transaction by id:', error);
    throw error;
  }
};

/**
 * Obtener próximas ejecuciones (para mostrar en UI)
 */
export const getUpcomingExecutions = async (limit: number = 5): Promise<RecurringTransactionWithCategory[]> => {
  const db = await getDatabase();

  try {
    const recurring = await db.getAllAsync<any>(
      `SELECT
        r.*,
        c.name as categoryName,
        c.icon as categoryIcon,
        c.color as categoryColor
      FROM recurring_transactions r
      LEFT JOIN categories c ON r.categoryId = c.id
      WHERE r.isActive = 1
      ORDER BY r.nextExecution ASC
      LIMIT ?`,
      [limit]
    );

    return recurring.map((r) => ({
      id: r.id,
      amount: r.amount,
      type: r.type,
      categoryId: r.categoryId,
      frequency: r.frequency,
      startDate: r.startDate,
      endDate: r.endDate,
      lastExecuted: r.lastExecuted,
      nextExecution: r.nextExecution,
      note: r.note,
      isActive: r.isActive,
      createdAt: r.createdAt,
      category: {
        id: r.categoryId,
        name: r.categoryName,
        icon: r.categoryIcon,
        color: r.categoryColor,
      },
    }));
  } catch (error) {
    console.error('Error getting upcoming executions:', error);
    return [];
  }
};
