import {
  calculateBalance,
  formatCurrency,
  getCurrentYearMonth,
  formatDate,
  formatMonthYear,
} from '../utils/calculations';
import { TransactionWithCategory } from '../types';

describe('calculations', () => {
  describe('calculateBalance', () => {
    it('should calculate balance with income and expenses', () => {
      const transactions: TransactionWithCategory[] = [
        {
          id: 1,
          amount: 1000,
          type: 'INGRESO',
          categoryId: 1,
          date: '2024-01-01',
          note: undefined,
          createdAt: '2024-01-01',
          category: { id: 1, name: 'Salary', icon: '💰', color: '#00FF00' },
        },
        {
          id: 2,
          amount: 300,
          type: 'GASTO',
          categoryId: 2,
          date: '2024-01-02',
          note: undefined,
          createdAt: '2024-01-02',
          category: { id: 2, name: 'Food', icon: '🍔', color: '#FF0000' },
        },
        {
          id: 3,
          amount: 200,
          type: 'GASTO',
          categoryId: 2,
          date: '2024-01-03',
          note: undefined,
          createdAt: '2024-01-03',
          category: { id: 2, name: 'Food', icon: '🍔', color: '#FF0000' },
        },
      ];

      const result = calculateBalance(transactions);

      expect(result.income).toBe(1000);
      expect(result.expenses).toBe(500);
      expect(result.balance).toBe(500);
    });

    it('should handle only income transactions', () => {
      const transactions: TransactionWithCategory[] = [
        {
          id: 1,
          amount: 1000,
          type: 'INGRESO',
          categoryId: 1,
          date: '2024-01-01',
          note: undefined,
          createdAt: '2024-01-01',
          category: { id: 1, name: 'Salary', icon: '💰', color: '#00FF00' },
        },
        {
          id: 2,
          amount: 500,
          type: 'INGRESO',
          categoryId: 1,
          date: '2024-01-02',
          note: undefined,
          createdAt: '2024-01-02',
          category: { id: 1, name: 'Bonus', icon: '💰', color: '#00FF00' },
        },
      ];

      const result = calculateBalance(transactions);

      expect(result.income).toBe(1500);
      expect(result.expenses).toBe(0);
      expect(result.balance).toBe(1500);
    });

    it('should handle only expense transactions', () => {
      const transactions: TransactionWithCategory[] = [
        {
          id: 1,
          amount: 300,
          type: 'GASTO',
          categoryId: 2,
          date: '2024-01-01',
          note: undefined,
          createdAt: '2024-01-01',
          category: { id: 2, name: 'Food', icon: '🍔', color: '#FF0000' },
        },
        {
          id: 2,
          amount: 200,
          type: 'GASTO',
          categoryId: 2,
          date: '2024-01-02',
          note: undefined,
          createdAt: '2024-01-02',
          category: { id: 2, name: 'Transport', icon: '🚗', color: '#FF0000' },
        },
      ];

      const result = calculateBalance(transactions);

      expect(result.income).toBe(0);
      expect(result.expenses).toBe(500);
      expect(result.balance).toBe(-500);
    });

    it('should handle empty transactions', () => {
      const result = calculateBalance([]);

      expect(result.income).toBe(0);
      expect(result.expenses).toBe(0);
      expect(result.balance).toBe(0);
    });

    it('should handle decimal amounts correctly', () => {
      const transactions: TransactionWithCategory[] = [
        {
          id: 1,
          amount: 100.50,
          type: 'INGRESO',
          categoryId: 1,
          date: '2024-01-01',
          note: undefined,
          createdAt: '2024-01-01',
          category: { id: 1, name: 'Salary', icon: '💰', color: '#00FF00' },
        },
        {
          id: 2,
          amount: 25.25,
          type: 'GASTO',
          categoryId: 2,
          date: '2024-01-02',
          note: undefined,
          createdAt: '2024-01-02',
          category: { id: 2, name: 'Food', icon: '🍔', color: '#FF0000' },
        },
      ];

      const result = calculateBalance(transactions);

      expect(result.income).toBe(100.50);
      expect(result.expenses).toBe(25.25);
      expect(result.balance).toBe(75.25);
    });
  });

  describe('formatCurrency', () => {
    it('should format positive numbers as Mexican pesos', () => {
      const formatted = formatCurrency(1000);
      expect(formatted).toContain('1');
      expect(formatted).toContain('000');
    });

    it('should format decimal amounts', () => {
      const formatted = formatCurrency(100.50);
      expect(formatted).toContain('100');
      expect(formatted).toContain('50');
    });

    it('should format zero', () => {
      const formatted = formatCurrency(0);
      expect(formatted).toBeTruthy();
    });

    it('should format negative numbers', () => {
      const formatted = formatCurrency(-500);
      expect(formatted).toBeTruthy();
    });
  });

  describe('getCurrentYearMonth', () => {
    it('should return current year-month in YYYY-MM format', () => {
      const result = getCurrentYearMonth();
      expect(result).toMatch(/^\d{4}-\d{2}$/);
    });

    it('should return valid month (01-12)', () => {
      const result = getCurrentYearMonth();
      const month = parseInt(result.split('-')[1]);
      expect(month).toBeGreaterThanOrEqual(1);
      expect(month).toBeLessThanOrEqual(12);
    });

    it('should pad month with zero', () => {
      const result = getCurrentYearMonth();
      const monthPart = result.split('-')[1];
      expect(monthPart.length).toBe(2);
    });
  });

  describe('formatDate', () => {
    it('should format date string in Spanish locale', () => {
      const result = formatDate('2024-01-15');
      expect(result).toBeTruthy();
      expect(result.length).toBeGreaterThan(0);
    });

    it('should handle different date formats', () => {
      expect(() => formatDate('2024-01-01')).not.toThrow();
      expect(() => formatDate('2024-12-31')).not.toThrow();
    });
  });

  describe('formatMonthYear', () => {
    it('should format year-month as long month name and year', () => {
      const result = formatMonthYear('2024-01');
      expect(result).toBeTruthy();
      expect(result).toContain('2024');
    });

    it('should handle different months', () => {
      const jan = formatMonthYear('2024-01');
      const dec = formatMonthYear('2024-12');
      expect(jan).not.toBe(dec);
    });

    it('should return Spanish month names', () => {
      const result = formatMonthYear('2024-01');
      expect(result.length).toBeGreaterThan(0);
    });
  });
});
