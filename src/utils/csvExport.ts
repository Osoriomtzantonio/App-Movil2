import { Paths, File } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { TransactionWithCategory } from '../types';
import { formatCurrency } from './calculations';

/**
 * Converts transactions to CSV format
 */
export const transactionsToCSV = (transactions: TransactionWithCategory[]): string => {
  // CSV Header
  const headers = ['Fecha', 'Tipo', 'Categoría', 'Monto', 'Nota'];
  const csvRows = [headers.join(',')];

  // Add each transaction
  transactions.forEach((transaction) => {
    const row = [
      transaction.date,
      transaction.type,
      `"${transaction.category.name}"`, // Quoted to handle commas
      transaction.amount.toString(),
      transaction.note ? `"${transaction.note.replace(/"/g, '""')}"` : '', // Escape quotes
    ];
    csvRows.push(row.join(','));
  });

  return csvRows.join('\n');
};

/**
 * Exports transactions to CSV file and shares it
 */
export const exportTransactionsToCSV = async (
  transactions: TransactionWithCategory[]
): Promise<{ success: boolean; error?: string }> => {
  try {
    // Check if sharing is available
    const isAvailable = await Sharing.isAvailableAsync();
    if (!isAvailable) {
      return {
        success: false,
        error: 'La funcionalidad de compartir no está disponible en este dispositivo',
      };
    }

    // Generate CSV content
    const csvContent = transactionsToCSV(transactions);

    // Create file
    const fileName = `transacciones_${new Date().toISOString().split('T')[0]}.csv`;
    const file = new File(Paths.document, fileName);

    // Write file
    await file.write(csvContent);
    const fileUri = file.uri;

    // Share file
    await Sharing.shareAsync(fileUri, {
      mimeType: 'text/csv',
      dialogTitle: 'Exportar Transacciones',
      UTI: 'public.comma-separated-values-text',
    });

    return { success: true };
  } catch (error) {
    console.error('Error exporting to CSV:', error);
    return {
      success: false,
      error: 'Error al exportar el archivo CSV',
    };
  }
};

/**
 * Generates a summary report in CSV format
 */
export const generateSummaryCSV = (transactions: TransactionWithCategory[]): string => {
  const headers = ['Categoría', 'Tipo', 'Total', 'Cantidad de Transacciones'];
  const csvRows = [headers.join(',')];

  // Group by category and type
  const summary = new Map<string, { total: number; count: number; type: string }>();

  transactions.forEach((transaction) => {
    const key = `${transaction.category.name}-${transaction.type}`;
    const existing = summary.get(key);

    if (existing) {
      existing.total += transaction.amount;
      existing.count += 1;
    } else {
      summary.set(key, {
        total: transaction.amount,
        count: 1,
        type: transaction.type,
      });
    }
  });

  // Sort by total descending
  const sorted = Array.from(summary.entries()).sort((a, b) => b[1].total - a[1].total);

  sorted.forEach(([key, data]) => {
    const [categoryName] = key.split('-');
    const row = [
      `"${categoryName}"`,
      data.type,
      data.total.toFixed(2),
      data.count.toString(),
    ];
    csvRows.push(row.join(','));
  });

  return csvRows.join('\n');
};

/**
 * Exports summary report to CSV
 */
export const exportSummaryToCSV = async (
  transactions: TransactionWithCategory[]
): Promise<{ success: boolean; error?: string }> => {
  try {
    const isAvailable = await Sharing.isAvailableAsync();
    if (!isAvailable) {
      return {
        success: false,
        error: 'La funcionalidad de compartir no está disponible en este dispositivo',
      };
    }

    const csvContent = generateSummaryCSV(transactions);
    const fileName = `resumen_${new Date().toISOString().split('T')[0]}.csv`;
    const file = new File(Paths.document, fileName);

    await file.write(csvContent);
    const fileUri = file.uri;

    await Sharing.shareAsync(fileUri, {
      mimeType: 'text/csv',
      dialogTitle: 'Exportar Resumen',
      UTI: 'public.comma-separated-values-text',
    });

    return { success: true };
  } catch (error) {
    console.error('Error exporting summary to CSV:', error);
    return {
      success: false,
      error: 'Error al exportar el resumen',
    };
  }
};
