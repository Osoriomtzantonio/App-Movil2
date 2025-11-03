import { useState, useEffect, useCallback } from 'react';
import {
  getAllTransactions,
  getTransactionById,
  insertTransaction,
  updateTransaction,
  deleteTransaction,
  getTransactionsByMonth,
} from '../database/queries';
import { TransactionWithCategory } from '../types';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<TransactionWithCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const loadTransactions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllTransactions();
      setTransactions(data);
    } catch (e) {
      console.error('Error loading transactions:', e);
      setError(e as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadTransactionsByMonth = useCallback(async (yearMonth: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTransactionsByMonth(yearMonth);
      setTransactions(data);
    } catch (e) {
      console.error('Error loading transactions by month:', e);
      setError(e as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  const addTransaction = useCallback(
    async (
      amount: number,
      type: 'GASTO' | 'INGRESO',
      categoryId: number,
      date: string,
      note?: string
    ) => {
      setError(null);
      try {
        await insertTransaction(amount, type, categoryId, date, note);
        await loadTransactions(); // Reload after insert
      } catch (e) {
        console.error('Error adding transaction:', e);
        setError(e as Error);
        throw e;
      }
    },
    [loadTransactions]
  );

  const editTransaction = useCallback(
    async (
      id: number,
      amount: number,
      type: 'GASTO' | 'INGRESO',
      categoryId: number,
      date: string,
      note?: string
    ) => {
      setError(null);
      try {
        await updateTransaction(id, amount, type, categoryId, date, note);
        await loadTransactions(); // Reload after update
      } catch (e) {
        console.error('Error updating transaction:', e);
        setError(e as Error);
        throw e;
      }
    },
    [loadTransactions]
  );

  const removeTransaction = useCallback(
    async (id: number) => {
      setError(null);
      try {
        await deleteTransaction(id);
        await loadTransactions(); // Reload after delete
      } catch (e) {
        console.error('Error deleting transaction:', e);
        setError(e as Error);
        throw e;
      }
    },
    [loadTransactions]
  );

  const getTransaction = useCallback(async (id: number) => {
    setError(null);
    try {
      return await getTransactionById(id);
    } catch (e) {
      console.error('Error getting transaction:', e);
      setError(e as Error);
      return null;
    }
  }, []);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  return {
    transactions,
    loading,
    error,
    loadTransactions,
    loadTransactionsByMonth,
    addTransaction,
    editTransaction,
    removeTransaction,
    getTransaction,
  };
};
