import { useState, useEffect, useCallback } from 'react';
import { getAllCategories, getCategoryById } from '../database/queries';
import { Category } from '../types';

export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const loadCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllCategories();
      setCategories(data);
    } catch (e) {
      console.error('Error loading categories:', e);
      setError(e as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  const getCategory = useCallback(async (id: number) => {
    setError(null);
    try {
      return await getCategoryById(id);
    } catch (e) {
      console.error('Error getting category:', e);
      setError(e as Error);
      return null;
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  return {
    categories,
    loading,
    error,
    loadCategories,
    getCategory,
  };
};
