import { useEffect, useState } from 'react';
import { initDatabase, getDatabase } from '../database/db';
import { seedCategories } from '../database/seed';

export const useDatabase = () => {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const prepare = async () => {
      try {
        await initDatabase();
        await seedCategories();
        setIsReady(true);
      } catch (e) {
        console.error('Database initialization error:', e);
        setError(e as Error);
        setIsReady(true); // Continue anyway
      }
    };

    prepare();
  }, []);

  return { isReady, error };
};
