import { getDatabase } from './db';
import { Transaction, Category, TransactionWithCategory } from '../types';

// ============= TRANSACTIONS QUERIES =============

export const insertTransaction = async (
  amount: number,
  type: 'GASTO' | 'INGRESO',
  categoryId: number,
  date: string,
  note?: string
): Promise<number> => {
  const db = await getDatabase();

  try {
    const result = await db.runAsync(
      'INSERT INTO transactions (amount, type, categoryId, date, note) VALUES (?, ?, ?, ?, ?)',
      [amount, type, categoryId, date, note || null]
    );

    return result.lastInsertRowId;
  } catch (error) {
    console.error('Error inserting transaction:', error);
    throw error;
  }
};

export const getAllTransactions = async (): Promise<TransactionWithCategory[]> => {
  const db = await getDatabase();

  try {
    const transactions = await db.getAllAsync<any>(`
      SELECT
        t.*,
        c.name as categoryName,
        c.icon as categoryIcon,
        c.color as categoryColor
      FROM transactions t
      LEFT JOIN categories c ON t.categoryId = c.id
      ORDER BY t.date DESC, t.createdAt DESC
    `);

    return transactions.map((t) => ({
      id: t.id,
      amount: t.amount,
      type: t.type,
      categoryId: t.categoryId,
      date: t.date,
      note: t.note,
      createdAt: t.createdAt,
      category: {
        id: t.categoryId,
        name: t.categoryName,
        icon: t.categoryIcon,
        color: t.categoryColor,
      },
    }));
  } catch (error) {
    console.error('Error getting transactions:', error);
    throw error;
  }
};

/**
 * Obtener transacciones con paginación
 * @param limit - Número de transacciones por página (default: 20)
 * @param offset - Número de transacciones a saltar (default: 0)
 */
export const getTransactionsPaginated = async (
  limit: number = 20,
  offset: number = 0
): Promise<TransactionWithCategory[]> => {
  const db = await getDatabase();

  try {
    const transactions = await db.getAllAsync<any>(
      `
      SELECT
        t.*,
        c.name as categoryName,
        c.icon as categoryIcon,
        c.color as categoryColor
      FROM transactions t
      LEFT JOIN categories c ON t.categoryId = c.id
      ORDER BY t.date DESC, t.createdAt DESC
      LIMIT ? OFFSET ?
    `,
      [limit, offset]
    );

    return transactions.map((t) => ({
      id: t.id,
      amount: t.amount,
      type: t.type,
      categoryId: t.categoryId,
      date: t.date,
      note: t.note,
      createdAt: t.createdAt,
      category: {
        id: t.categoryId,
        name: t.categoryName,
        icon: t.categoryIcon,
        color: t.categoryColor,
      },
    }));
  } catch (error) {
    console.error('Error getting paginated transactions:', error);
    throw error;
  }
};

/**
 * Obtener el conteo total de transacciones
 */
export const getTransactionsCount = async (): Promise<number> => {
  const db = await getDatabase();

  try {
    const result = await db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(*) as count FROM transactions'
    );
    return result?.count || 0;
  } catch (error) {
    console.error('Error getting transactions count:', error);
    throw error;
  }
};

export const getTransactionById = async (id: number): Promise<TransactionWithCategory | null> => {
  const db = await getDatabase();

  try {
    const transaction = await db.getFirstAsync<any>(
      `
      SELECT
        t.*,
        c.name as categoryName,
        c.icon as categoryIcon,
        c.color as categoryColor
      FROM transactions t
      LEFT JOIN categories c ON t.categoryId = c.id
      WHERE t.id = ?
    `,
      [id]
    );

    if (!transaction) {
      return null;
    }

    return {
      id: transaction.id,
      amount: transaction.amount,
      type: transaction.type,
      categoryId: transaction.categoryId,
      date: transaction.date,
      note: transaction.note,
      createdAt: transaction.createdAt,
      category: {
        id: transaction.categoryId,
        name: transaction.categoryName,
        icon: transaction.categoryIcon,
        color: transaction.categoryColor,
      },
    };
  } catch (error) {
    console.error('Error getting transaction by id:', error);
    throw error;
  }
};

export const updateTransaction = async (
  id: number,
  amount: number,
  type: 'GASTO' | 'INGRESO',
  categoryId: number,
  date: string,
  note?: string
): Promise<void> => {
  const db = await getDatabase();

  try {
    await db.runAsync(
      'UPDATE transactions SET amount = ?, type = ?, categoryId = ?, date = ?, note = ? WHERE id = ?',
      [amount, type, categoryId, date, note || null, id]
    );
  } catch (error) {
    console.error('Error updating transaction:', error);
    throw error;
  }
};

export const deleteTransaction = async (id: number): Promise<void> => {
  const db = await getDatabase();

  try {
    await db.runAsync('DELETE FROM transactions WHERE id = ?', [id]);
  } catch (error) {
    console.error('Error deleting transaction:', error);
    throw error;
  }
};

export const getTransactionsByMonth = async (yearMonth: string): Promise<TransactionWithCategory[]> => {
  const db = await getDatabase();

  try {
    // Optimización: Usar comparación de rangos en lugar de LIKE
    // yearMonth formato: "2024-01"
    const startDate = `${yearMonth}-01`;
    const nextMonth = new Date(yearMonth + '-01');
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    const endDate = nextMonth.toISOString().slice(0, 10);

    const transactions = await db.getAllAsync<any>(
      `
      SELECT
        t.*,
        c.name as categoryName,
        c.icon as categoryIcon,
        c.color as categoryColor
      FROM transactions t
      LEFT JOIN categories c ON t.categoryId = c.id
      WHERE t.date >= ? AND t.date < ?
      ORDER BY t.date DESC, t.createdAt DESC
    `,
      [startDate, endDate]
    );

    return transactions.map((t) => ({
      id: t.id,
      amount: t.amount,
      type: t.type,
      categoryId: t.categoryId,
      date: t.date,
      note: t.note,
      createdAt: t.createdAt,
      category: {
        id: t.categoryId,
        name: t.categoryName,
        icon: t.categoryIcon,
        color: t.categoryColor,
      },
    }));
  } catch (error) {
    console.error('Error getting transactions by month:', error);
    throw error;
  }
};

// ============= CATEGORIES QUERIES =============

export const getAllCategories = async (): Promise<Category[]> => {
  const db = await getDatabase();

  try {
    const categories = await db.getAllAsync<Category>(
      'SELECT * FROM categories ORDER BY name ASC'
    );

    return categories;
  } catch (error) {
    console.error('Error getting categories:', error);
    throw error;
  }
};

export const getCategoryById = async (id: number): Promise<Category | null> => {
  const db = await getDatabase();

  try {
    const category = await db.getFirstAsync<Category>(
      'SELECT * FROM categories WHERE id = ?',
      [id]
    );

    return category || null;
  } catch (error) {
    console.error('Error getting category by id:', error);
    throw error;
  }
};
