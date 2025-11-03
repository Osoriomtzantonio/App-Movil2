import { getDatabase } from './db';
import { Budget, BudgetWithCategory, BudgetPeriod } from '../types';

/**
 * Crear un nuevo presupuesto
 */
export const createBudget = async (
  categoryId: number,
  amount: number,
  period: BudgetPeriod,
  startDate: string,
  alertThreshold: number = 0.8
): Promise<number> => {
  const db = await getDatabase();

  try {
    const result = await db.runAsync(
      'INSERT INTO budgets (categoryId, amount, period, startDate, alertThreshold) VALUES (?, ?, ?, ?, ?)',
      [categoryId, amount, period, startDate, alertThreshold]
    );

    return result.lastInsertRowId;
  } catch (error) {
    console.error('Error creating budget:', error);
    throw error;
  }
};

/**
 * Obtener todos los presupuestos activos
 */
export const getActiveBudgets = async (): Promise<BudgetWithCategory[]> => {
  const db = await getDatabase();

  try {
    const budgets = await db.getAllAsync<any>(`
      SELECT
        b.*,
        c.name as categoryName,
        c.icon as categoryIcon,
        c.color as categoryColor
      FROM budgets b
      LEFT JOIN categories c ON b.categoryId = c.id
      WHERE b.isActive = 1
      ORDER BY b.createdAt DESC
    `);

    // Calcular gasto actual para cada presupuesto
    const budgetsWithSpent = await Promise.all(
      budgets.map(async (budget) => {
        const spent = await calculateSpentForBudget(budget.id, budget.period, budget.startDate);

        return {
          id: budget.id,
          categoryId: budget.categoryId,
          amount: budget.amount,
          period: budget.period,
          startDate: budget.startDate,
          endDate: budget.endDate,
          alertThreshold: budget.alertThreshold,
          isActive: budget.isActive,
          createdAt: budget.createdAt,
          category: {
            id: budget.categoryId,
            name: budget.categoryName,
            icon: budget.categoryIcon,
            color: budget.categoryColor,
          },
          spent,
          remaining: budget.amount - spent,
          percentage: (spent / budget.amount) * 100,
        };
      })
    );

    return budgetsWithSpent;
  } catch (error) {
    console.error('Error getting active budgets:', error);
    throw error;
  }
};

/**
 * Calcular gasto total para un presupuesto específico
 */
const calculateSpentForBudget = async (
  budgetId: number,
  period: BudgetPeriod,
  startDate: string
): Promise<number> => {
  const db = await getDatabase();

  try {
    // Obtener el presupuesto
    const budget = await db.getFirstAsync<any>(
      'SELECT * FROM budgets WHERE id = ?',
      [budgetId]
    );

    if (!budget) return 0;

    // Calcular fecha de inicio y fin según el período
    const { start, end } = calculatePeriodDates(period, startDate);

    // Sumar gastos en el período
    const result = await db.getFirstAsync<any>(
      `SELECT COALESCE(SUM(amount), 0) as total
       FROM transactions
       WHERE categoryId = ?
       AND type = 'GASTO'
       AND date >= ?
       AND date < ?`,
      [budget.categoryId, start, end]
    );

    return result?.total || 0;
  } catch (error) {
    console.error('Error calculating spent for budget:', error);
    return 0;
  }
};

/**
 * Calcular fechas de inicio y fin según el período
 */
const calculatePeriodDates = (period: BudgetPeriod, startDate: string): { start: string; end: string } => {
  const start = new Date(startDate);
  const end = new Date(start);

  switch (period) {
    case 'SEMANAL':
      end.setDate(end.getDate() + 7);
      break;
    case 'MENSUAL':
      end.setMonth(end.getMonth() + 1);
      break;
    case 'ANUAL':
      end.setFullYear(end.getFullYear() + 1);
      break;
  }

  return {
    start: startDate,
    end: end.toISOString().split('T')[0],
  };
};

/**
 * Obtener presupuesto por ID
 */
export const getBudgetById = async (id: number): Promise<BudgetWithCategory | null> => {
  const db = await getDatabase();

  try {
    const budget = await db.getFirstAsync<any>(
      `SELECT
        b.*,
        c.name as categoryName,
        c.icon as categoryIcon,
        c.color as categoryColor
      FROM budgets b
      LEFT JOIN categories c ON b.categoryId = c.id
      WHERE b.id = ?`,
      [id]
    );

    if (!budget) return null;

    const spent = await calculateSpentForBudget(budget.id, budget.period, budget.startDate);

    return {
      id: budget.id,
      categoryId: budget.categoryId,
      amount: budget.amount,
      period: budget.period,
      startDate: budget.startDate,
      endDate: budget.endDate,
      alertThreshold: budget.alertThreshold,
      isActive: budget.isActive,
      createdAt: budget.createdAt,
      category: {
        id: budget.categoryId,
        name: budget.categoryName,
        icon: budget.categoryIcon,
        color: budget.categoryColor,
      },
      spent,
      remaining: budget.amount - spent,
      percentage: (spent / budget.amount) * 100,
    };
  } catch (error) {
    console.error('Error getting budget by id:', error);
    throw error;
  }
};

/**
 * Actualizar presupuesto
 */
export const updateBudget = async (
  id: number,
  amount: number,
  period: BudgetPeriod,
  alertThreshold: number
): Promise<void> => {
  const db = await getDatabase();

  try {
    await db.runAsync(
      'UPDATE budgets SET amount = ?, period = ?, alertThreshold = ? WHERE id = ?',
      [amount, period, alertThreshold, id]
    );
  } catch (error) {
    console.error('Error updating budget:', error);
    throw error;
  }
};

/**
 * Desactivar presupuesto
 */
export const deactivateBudget = async (id: number): Promise<void> => {
  const db = await getDatabase();

  try {
    await db.runAsync('UPDATE budgets SET isActive = 0 WHERE id = ?', [id]);
  } catch (error) {
    console.error('Error deactivating budget:', error);
    throw error;
  }
};

/**
 * Eliminar presupuesto
 */
export const deleteBudget = async (id: number): Promise<void> => {
  const db = await getDatabase();

  try {
    await db.runAsync('DELETE FROM budgets WHERE id = ?', [id]);
  } catch (error) {
    console.error('Error deleting budget:', error);
    throw error;
  }
};

/**
 * Verificar si algún presupuesto excede el umbral de alerta
 */
export const checkBudgetAlerts = async (): Promise<BudgetWithCategory[]> => {
  try {
    const budgets = await getActiveBudgets();

    return budgets.filter((budget) => {
      const percentage = budget.spent / budget.amount;
      return percentage >= budget.alertThreshold;
    });
  } catch (error) {
    console.error('Error checking budget alerts:', error);
    return [];
  }
};
