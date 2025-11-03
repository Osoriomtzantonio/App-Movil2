import * as FileSystem from 'expo-file-system';
import { Paths, File } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { getDatabase } from '../database/db';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BACKUP_KEY = '@expense_tracker:last_backup';

export interface BackupData {
  version: string;
  timestamp: string;
  users: any[];
  categories: any[];
  transactions: any[];
  budgets: any[];
  recurringTransactions: any[];
}

/**
 * Crear un backup completo de la base de datos
 */
export const createBackup = async (): Promise<string> => {
  try {
    const db = await getDatabase();

    // Obtener todos los datos
    const users = await db.getAllAsync('SELECT * FROM users');
    const categories = await db.getAllAsync('SELECT * FROM categories');
    const transactions = await db.getAllAsync('SELECT * FROM transactions');
    const budgets = await db.getAllAsync('SELECT * FROM budgets');
    const recurringTransactions = await db.getAllAsync('SELECT * FROM recurring_transactions');

    const backupData: BackupData = {
      version: '1.0',
      timestamp: new Date().toISOString(),
      users: users || [],
      categories: categories || [],
      transactions: transactions || [],
      budgets: budgets || [],
      recurringTransactions: recurringTransactions || [],
    };

    // Crear archivo de backup
    const filename = `expense_tracker_backup_${Date.now()}.json`;
    const file = new File(Paths.document, filename);

    await file.write(JSON.stringify(backupData, null, 2));

    // Guardar información del último backup
    await AsyncStorage.setItem(BACKUP_KEY, JSON.stringify({
      filename,
      date: new Date().toISOString(),
      size: backupData.transactions.length,
    }));

    // Registrar backup en la base de datos
    const fileInfo = await FileSystem.getInfoAsync(file.uri);
    if (fileInfo.exists && 'size' in fileInfo) {
      await db.runAsync(
        'INSERT INTO backups (filename, size) VALUES (?, ?)',
        [filename, fileInfo.size || 0]
      );
    }

    return file.uri;
  } catch (error) {
    console.error('Error creating backup:', error);
    throw new Error('No se pudo crear el backup');
  }
};

/**
 * Compartir el archivo de backup
 */
export const shareBackup = async (filePath: string): Promise<void> => {
  try {
    const isAvailable = await Sharing.isAvailableAsync();
    if (!isAvailable) {
      throw new Error('La función de compartir no está disponible en este dispositivo');
    }

    await Sharing.shareAsync(filePath, {
      mimeType: 'application/json',
      dialogTitle: 'Compartir Backup',
    });
  } catch (error) {
    console.error('Error sharing backup:', error);
    throw new Error('No se pudo compartir el backup');
  }
};

/**
 * Restaurar backup desde un archivo JSON
 */
export const restoreBackup = async (backupData: BackupData): Promise<void> => {
  try {
    const db = await getDatabase();

    // Verificar versión del backup
    if (backupData.version !== '1.0') {
      throw new Error('Versión de backup no compatible');
    }

    // Limpiar tablas existentes (excepto usuarios para no perder la sesión)
    await db.execAsync(`
      DELETE FROM transactions;
      DELETE FROM budgets;
      DELETE FROM recurring_transactions;
      DELETE FROM categories;
    `);

    // Restaurar categorías
    for (const category of backupData.categories) {
      await db.runAsync(
        'INSERT INTO categories (id, name, icon, color) VALUES (?, ?, ?, ?)',
        [category.id, category.name, category.icon, category.color]
      );
    }

    // Restaurar transacciones
    for (const transaction of backupData.transactions) {
      await db.runAsync(
        'INSERT INTO transactions (id, amount, type, categoryId, date, note, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [
          transaction.id,
          transaction.amount,
          transaction.type,
          transaction.categoryId,
          transaction.date,
          transaction.note,
          transaction.createdAt,
        ]
      );
    }

    // Restaurar presupuestos
    if (backupData.budgets && backupData.budgets.length > 0) {
      for (const budget of backupData.budgets) {
        await db.runAsync(
          'INSERT INTO budgets (id, categoryId, amount, period, startDate, endDate, alertThreshold, isActive) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [
            budget.id,
            budget.categoryId,
            budget.amount,
            budget.period,
            budget.startDate,
            budget.endDate,
            budget.alertThreshold,
            budget.isActive,
          ]
        );
      }
    }

    // Restaurar transacciones recurrentes
    if (backupData.recurringTransactions && backupData.recurringTransactions.length > 0) {
      for (const recurring of backupData.recurringTransactions) {
        await db.runAsync(
          'INSERT INTO recurring_transactions (id, amount, type, categoryId, frequency, startDate, endDate, lastExecuted, nextExecution, note, isActive) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [
            recurring.id,
            recurring.amount,
            recurring.type,
            recurring.categoryId,
            recurring.frequency,
            recurring.startDate,
            recurring.endDate,
            recurring.lastExecuted,
            recurring.nextExecution,
            recurring.note,
            recurring.isActive,
          ]
        );
      }
    }

    console.log('Backup restored successfully');
  } catch (error) {
    console.error('Error restoring backup:', error);
    throw new Error('No se pudo restaurar el backup');
  }
};

/**
 * Obtener información del último backup
 */
export const getLastBackupInfo = async (): Promise<{ filename: string; date: string; size: number } | null> => {
  try {
    const backupInfo = await AsyncStorage.getItem(BACKUP_KEY);
    return backupInfo ? JSON.parse(backupInfo) : null;
  } catch (error) {
    console.error('Error getting last backup info:', error);
    return null;
  }
};

/**
 * Listar todos los backups
 */
export const listBackups = async (): Promise<any[]> => {
  try {
    const db = await getDatabase();
    const backups = await db.getAllAsync('SELECT * FROM backups ORDER BY createdAt DESC LIMIT 10');
    return backups || [];
  } catch (error) {
    console.error('Error listing backups:', error);
    return [];
  }
};

/**
 * Eliminar backups antiguos (mantener solo los últimos 5)
 */
export const cleanOldBackups = async (): Promise<void> => {
  try {
    const db = await getDatabase();

    // Obtener IDs de backups a eliminar
    const oldBackups = await db.getAllAsync<any>(
      'SELECT id, filename FROM backups ORDER BY createdAt DESC LIMIT -1 OFFSET 5'
    );

    if (!oldBackups || oldBackups.length === 0) return;

    // Eliminar archivos físicos
    for (const backup of oldBackups) {
      const file = new File(Paths.document, backup.filename);
      const fileInfo = await FileSystem.getInfoAsync(file.uri);
      if (fileInfo.exists) {
        await FileSystem.deleteAsync(file.uri);
      }
    }

    // Eliminar registros de la BD
    await db.runAsync(
      'DELETE FROM backups WHERE id NOT IN (SELECT id FROM backups ORDER BY createdAt DESC LIMIT 5)'
    );

    console.log(`Cleaned ${oldBackups.length} old backups`);
  } catch (error) {
    console.error('Error cleaning old backups:', error);
  }
};

/**
 * Exportar datos a JSON para compartir/sincronizar
 */
export const exportToJSON = async (): Promise<string> => {
  const filePath = await createBackup();
  await shareBackup(filePath);
  return filePath;
};

/**
 * Auto-backup automático (llamar periódicamente)
 */
export const autoBackup = async (): Promise<void> => {
  try {
    const lastBackup = await getLastBackupInfo();

    if (!lastBackup) {
      // Primer backup
      await createBackup();
      await cleanOldBackups();
      return;
    }

    // Crear backup si han pasado más de 7 días
    const lastBackupDate = new Date(lastBackup.date);
    const now = new Date();
    const daysSinceLastBackup = (now.getTime() - lastBackupDate.getTime()) / (1000 * 60 * 60 * 24);

    if (daysSinceLastBackup >= 7) {
      await createBackup();
      await cleanOldBackups();
      console.log('Auto-backup created');
    }
  } catch (error) {
    console.error('Error in auto-backup:', error);
  }
};
