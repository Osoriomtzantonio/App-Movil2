import { getDatabase } from '../database/db';
import { TransactionWithCategory } from '../types';

export interface MonthlyComparison {
  month: string;
  income: number;
  expenses: number;
  balance: number;
  change: number; // % cambio respecto al mes anterior
}

export interface CategoryTrend {
  categoryId: number;
  categoryName: string;
  categoryIcon: string;
  categoryColor: string;
  months: {
    month: string;
    amount: number;
  }[];
}

export interface SpendingPattern {
  dayOfWeek: string;
  averageAmount: number;
  transactionCount: number;
}

export interface MonthlyStats {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  avgTransactionAmount: number;
  transactionCount: number;
  topCategory: {
    name: string;
    amount: number;
    percentage: number;
  } | null;
}

/**
 * Obtener comparación mensual de ingresos y gastos
 */
export const getMonthlyComparison = async (monthsCount: number = 6): Promise<MonthlyComparison[]> => {
  const db = await getDatabase();

  try {
    const result: MonthlyComparison[] = [];
    const now = new Date();

    for (let i = monthsCount - 1; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const yearMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

      // Obtener ingresos del mes
      const incomeResult = await db.getFirstAsync<any>(
        `SELECT COALESCE(SUM(amount), 0) as total
         FROM transactions
         WHERE type = 'INGRESO'
         AND strftime('%Y-%m', date) = ?`,
        [yearMonth]
      );

      // Obtener gastos del mes
      const expensesResult = await db.getFirstAsync<any>(
        `SELECT COALESCE(SUM(amount), 0) as total
         FROM transactions
         WHERE type = 'GASTO'
         AND strftime('%Y-%m', date) = ?`,
        [yearMonth]
      );

      const income = incomeResult?.total || 0;
      const expenses = expensesResult?.total || 0;
      const balance = income - expenses;

      // Calcular cambio porcentual respecto al mes anterior
      let change = 0;
      if (result.length > 0) {
        const previousBalance = result[result.length - 1].balance;
        if (previousBalance !== 0) {
          change = ((balance - previousBalance) / Math.abs(previousBalance)) * 100;
        }
      }

      result.push({
        month: yearMonth,
        income,
        expenses,
        balance,
        change,
      });
    }

    return result;
  } catch (error) {
    console.error('Error getting monthly comparison:', error);
    return [];
  }
};

/**
 * Obtener tendencias por categoría
 */
export const getCategoryTrends = async (
  categoryIds: number[],
  monthsCount: number = 6
): Promise<CategoryTrend[]> => {
  const db = await getDatabase();

  try {
    const trends: CategoryTrend[] = [];
    const now = new Date();

    for (const categoryId of categoryIds) {
      // Obtener información de la categoría
      const category = await db.getFirstAsync<any>(
        'SELECT * FROM categories WHERE id = ?',
        [categoryId]
      );

      if (!category) continue;

      const months: { month: string; amount: number }[] = [];

      for (let i = monthsCount - 1; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const yearMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

        const result = await db.getFirstAsync<any>(
          `SELECT COALESCE(SUM(amount), 0) as total
           FROM transactions
           WHERE categoryId = ?
           AND type = 'GASTO'
           AND strftime('%Y-%m', date) = ?`,
          [categoryId, yearMonth]
        );

        months.push({
          month: yearMonth,
          amount: result?.total || 0,
        });
      }

      trends.push({
        categoryId: category.id,
        categoryName: category.name,
        categoryIcon: category.icon,
        categoryColor: category.color,
        months,
      });
    }

    return trends;
  } catch (error) {
    console.error('Error getting category trends:', error);
    return [];
  }
};

/**
 * Obtener patrones de gasto por día de la semana
 */
export const getSpendingPatternsByDayOfWeek = async (): Promise<SpendingPattern[]> => {
  const db = await getDatabase();

  try {
    const result = await db.getAllAsync<any>(`
      SELECT
        CASE CAST(strftime('%w', date) AS INTEGER)
          WHEN 0 THEN 'Domingo'
          WHEN 1 THEN 'Lunes'
          WHEN 2 THEN 'Martes'
          WHEN 3 THEN 'Miércoles'
          WHEN 4 THEN 'Jueves'
          WHEN 5 THEN 'Viernes'
          WHEN 6 THEN 'Sábado'
        END as dayOfWeek,
        AVG(amount) as averageAmount,
        COUNT(*) as transactionCount
      FROM transactions
      WHERE type = 'GASTO'
      GROUP BY strftime('%w', date)
      ORDER BY CAST(strftime('%w', date) AS INTEGER)
    `);

    return result.map((r) => ({
      dayOfWeek: r.dayOfWeek,
      averageAmount: r.averageAmount || 0,
      transactionCount: r.transactionCount || 0,
    }));
  } catch (error) {
    console.error('Error getting spending patterns:', error);
    return [];
  }
};

/**
 * Obtener estadísticas mensuales detalladas
 */
export const getMonthlyStats = async (yearMonth: string): Promise<MonthlyStats> => {
  const db = await getDatabase();

  try {
    // Ingresos totales
    const incomeResult = await db.getFirstAsync<any>(
      `SELECT COALESCE(SUM(amount), 0) as total
       FROM transactions
       WHERE type = 'INGRESO'
       AND strftime('%Y-%m', date) = ?`,
      [yearMonth]
    );

    // Gastos totales
    const expensesResult = await db.getFirstAsync<any>(
      `SELECT COALESCE(SUM(amount), 0) as total
       FROM transactions
       WHERE type = 'GASTO'
       AND strftime('%Y-%m', date) = ?`,
      [yearMonth]
    );

    // Promedio y conteo
    const avgResult = await db.getFirstAsync<any>(
      `SELECT AVG(amount) as avg, COUNT(*) as count
       FROM transactions
       WHERE strftime('%Y-%m', date) = ?`,
      [yearMonth]
    );

    // Categoría con más gastos
    const topCategoryResult = await db.getFirstAsync<any>(
      `SELECT
        c.name,
        SUM(t.amount) as total
      FROM transactions t
      JOIN categories c ON t.categoryId = c.id
      WHERE t.type = 'GASTO'
      AND strftime('%Y-%m', t.date) = ?
      GROUP BY t.categoryId
      ORDER BY total DESC
      LIMIT 1`,
      [yearMonth]
    );

    const totalIncome = incomeResult?.total || 0;
    const totalExpenses = expensesResult?.total || 0;

    return {
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses,
      avgTransactionAmount: avgResult?.avg || 0,
      transactionCount: avgResult?.count || 0,
      topCategory: topCategoryResult
        ? {
            name: topCategoryResult.name,
            amount: topCategoryResult.total,
            percentage: totalExpenses > 0 ? (topCategoryResult.total / totalExpenses) * 100 : 0,
          }
        : null,
    };
  } catch (error) {
    console.error('Error getting monthly stats:', error);
    return {
      totalIncome: 0,
      totalExpenses: 0,
      balance: 0,
      avgTransactionAmount: 0,
      transactionCount: 0,
      topCategory: null,
    };
  }
};

/**
 * Obtener top categorías por período
 */
export const getTopCategories = async (
  limit: number = 5,
  yearMonth?: string
): Promise<Array<{ name: string; icon: string; color: string; amount: number; percentage: number }>> => {
  const db = await getDatabase();

  try {
    let query = `
      SELECT
        c.name,
        c.icon,
        c.color,
        SUM(t.amount) as amount
      FROM transactions t
      JOIN categories c ON t.categoryId = c.id
      WHERE t.type = 'GASTO'
    `;

    const params: any[] = [];

    if (yearMonth) {
      query += ` AND strftime('%Y-%m', t.date) = ?`;
      params.push(yearMonth);
    }

    query += `
      GROUP BY t.categoryId
      ORDER BY amount DESC
      LIMIT ?
    `;
    params.push(limit);

    const result = await db.getAllAsync<any>(query, params);

    // Calcular total para porcentajes
    const total = result.reduce((sum, r) => sum + (r.amount || 0), 0);

    return result.map((r) => ({
      name: r.name,
      icon: r.icon,
      color: r.color,
      amount: r.amount || 0,
      percentage: total > 0 ? (r.amount / total) * 100 : 0,
    }));
  } catch (error) {
    console.error('Error getting top categories:', error);
    return [];
  }
};

/**
 * Proyección de gastos para el mes actual
 */
export const getMonthProjection = async (): Promise<{
  currentSpending: number;
  projectedSpending: number;
  daysElapsed: number;
  daysTotal: number;
}> => {
  const db = await getDatabase();

  try {
    const now = new Date();
    const yearMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const currentDay = now.getDate();

    // Días totales del mes
    const daysTotal = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();

    // Gasto actual del mes
    const currentResult = await db.getFirstAsync<any>(
      `SELECT COALESCE(SUM(amount), 0) as total
       FROM transactions
       WHERE type = 'GASTO'
       AND strftime('%Y-%m', date) = ?`,
      [yearMonth]
    );

    const currentSpending = currentResult?.total || 0;

    // Proyección simple basada en el promedio diario
    const dailyAverage = currentDay > 0 ? currentSpending / currentDay : 0;
    const projectedSpending = dailyAverage * daysTotal;

    return {
      currentSpending,
      projectedSpending,
      daysElapsed: currentDay,
      daysTotal,
    };
  } catch (error) {
    console.error('Error getting month projection:', error);
    return {
      currentSpending: 0,
      projectedSpending: 0,
      daysElapsed: 0,
      daysTotal: 30,
    };
  }
};
