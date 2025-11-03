import * as FileSystem from 'expo-file-system';
import { Paths, File } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { TransactionWithCategory, BudgetWithCategory } from '../types';
import { formatCurrency } from '../utils/calculations';

export type ExportFormat = 'CSV' | 'JSON' | 'HTML';

export interface ExportOptions {
  format: ExportFormat;
  includeCategories?: boolean;
  includeBudgets?: boolean;
  dateRange?: {
    start: string;
    end: string;
  };
}

/**
 * Exportar transacciones en formato CSV mejorado
 */
const exportToCSV = (transactions: TransactionWithCategory[]): string => {
  const headers = ['Fecha', 'Tipo', 'Categoría', 'Monto', 'Nota', 'Fecha Creación'];
  const csvRows = [headers.join(',')];

  transactions.forEach((t) => {
    const row = [
      t.date,
      t.type,
      `"${t.category.name}"`,
      t.amount.toFixed(2),
      t.note ? `"${t.note.replace(/"/g, '""')}"` : '',
      t.createdAt || '',
    ];
    csvRows.push(row.join(','));
  });

  // Agregar resumen
  csvRows.push('');
  csvRows.push('RESUMEN');
  const totalIncome = transactions
    .filter((t) => t.type === 'INGRESO')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions
    .filter((t) => t.type === 'GASTO')
    .reduce((sum, t) => sum + t.amount, 0);

  csvRows.push(`Total Ingresos,${totalIncome.toFixed(2)}`);
  csvRows.push(`Total Gastos,${totalExpenses.toFixed(2)}`);
  csvRows.push(`Balance,${(totalIncome - totalExpenses).toFixed(2)}`);

  return csvRows.join('\n');
};

/**
 * Exportar a JSON con metadatos completos
 */
const exportToJSON = (transactions: TransactionWithCategory[], options: ExportOptions): string => {
  const data = {
    metadata: {
      exportDate: new Date().toISOString(),
      transactionCount: transactions.length,
      dateRange: options.dateRange || {
        start: transactions[transactions.length - 1]?.date || '',
        end: transactions[0]?.date || '',
      },
    },
    summary: {
      totalIncome: transactions
        .filter((t) => t.type === 'INGRESO')
        .reduce((sum, t) => sum + t.amount, 0),
      totalExpenses: transactions
        .filter((t) => t.type === 'GASTO')
        .reduce((sum, t) => sum + t.amount, 0),
    },
    transactions: transactions.map((t) => ({
      id: t.id,
      date: t.date,
      type: t.type,
      amount: t.amount,
      category: {
        id: t.category.id,
        name: t.category.name,
        icon: t.category.icon,
        color: t.category.color,
      },
      note: t.note,
      createdAt: t.createdAt,
    })),
  };

  return JSON.stringify(data, null, 2);
};

/**
 * Exportar a HTML con formato y gráficos
 */
const exportToHTML = (transactions: TransactionWithCategory[]): string => {
  const totalIncome = transactions
    .filter((t) => t.type === 'INGRESO')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions
    .filter((t) => t.type === 'GASTO')
    .reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpenses;

  // Agrupar por categoría
  const byCategory = new Map<string, { amount: number; count: number; color: string }>();
  transactions
    .filter((t) => t.type === 'GASTO')
    .forEach((t) => {
      const existing = byCategory.get(t.category.name);
      if (existing) {
        existing.amount += t.amount;
        existing.count += 1;
      } else {
        byCategory.set(t.category.name, {
          amount: t.amount,
          count: 1,
          color: t.category.color,
        });
      }
    });

  const sortedCategories = Array.from(byCategory.entries()).sort((a, b) => b[1].amount - a[1].amount);

  return `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reporte de Gastos - ${new Date().toLocaleDateString('es-MX')}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            padding: 20px;
            background: #f5f5f5;
            color: #333;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1 {
            color: #FFD600;
            margin-bottom: 10px;
            font-size: 32px;
        }
        .date {
            color: #666;
            margin-bottom: 30px;
            font-size: 14px;
        }
        .summary {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 40px;
        }
        .summary-card {
            padding: 20px;
            border-radius: 8px;
            background: #f8f9fa;
        }
        .summary-card h3 {
            font-size: 14px;
            color: #666;
            margin-bottom: 10px;
        }
        .summary-card .amount {
            font-size: 28px;
            font-weight: bold;
        }
        .income { color: #4CAF50; }
        .expense { color: #F44336; }
        .balance { color: ${balance >= 0 ? '#4CAF50' : '#F44336'}; }

        .section {
            margin-bottom: 40px;
        }
        .section h2 {
            color: #333;
            margin-bottom: 20px;
            font-size: 24px;
            border-bottom: 2px solid #FFD600;
            padding-bottom: 10px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }
        th {
            background: #FFD600;
            color: #000;
            padding: 12px;
            text-align: left;
            font-weight: 600;
        }
        td {
            padding: 12px;
            border-bottom: 1px solid #eee;
        }
        tr:hover {
            background: #f8f9fa;
        }
        .category-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 500;
            color: white;
        }
        .category-list {
            list-style: none;
        }
        .category-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px;
            margin-bottom: 10px;
            border-radius: 8px;
            background: #f8f9fa;
        }
        .category-info {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        .category-bar {
            height: 8px;
            border-radius: 4px;
            margin-top: 8px;
            background: #e0e0e0;
            overflow: hidden;
        }
        .category-bar-fill {
            height: 100%;
            transition: width 0.3s ease;
        }
        @media print {
            body {
                background: white;
            }
            .container {
                box-shadow: none;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>📊 Reporte de Transacciones</h1>
        <p class="date">Generado el ${new Date().toLocaleDateString('es-MX', {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
        })}</p>

        <div class="summary">
            <div class="summary-card">
                <h3>Total Ingresos</h3>
                <div class="amount income">${formatCurrency(totalIncome)}</div>
            </div>
            <div class="summary-card">
                <h3>Total Gastos</h3>
                <div class="amount expense">${formatCurrency(totalExpenses)}</div>
            </div>
            <div class="summary-card">
                <h3>Balance</h3>
                <div class="amount balance">${formatCurrency(balance)}</div>
            </div>
        </div>

        <div class="section">
            <h2>Gastos por Categoría</h2>
            <ul class="category-list">
                ${sortedCategories
                  .map(([name, data]) => {
                    const percentage = (data.amount / totalExpenses) * 100;
                    return `
                    <li class="category-item">
                        <div class="category-info">
                            <span style="font-weight: 600;">${name}</span>
                            <span style="color: #666;">${data.count} transacciones</span>
                        </div>
                        <div style="text-align: right;">
                            <div style="font-size: 18px; font-weight: 600; color: ${data.color};">
                                ${formatCurrency(data.amount)}
                            </div>
                            <div style="font-size: 12px; color: #666;">
                                ${percentage.toFixed(1)}%
                            </div>
                            <div class="category-bar" style="width: 150px;">
                                <div class="category-bar-fill" style="width: ${percentage}%; background: ${
                      data.color
                    };"></div>
                            </div>
                        </div>
                    </li>
                `;
                  })
                  .join('')}
            </ul>
        </div>

        <div class="section">
            <h2>Detalle de Transacciones</h2>
            <table>
                <thead>
                    <tr>
                        <th>Fecha</th>
                        <th>Categoría</th>
                        <th>Tipo</th>
                        <th style="text-align: right;">Monto</th>
                        <th>Nota</th>
                    </tr>
                </thead>
                <tbody>
                    ${transactions
                      .map(
                        (t) => `
                        <tr>
                            <td>${new Date(t.date).toLocaleDateString('es-MX')}</td>
                            <td>
                                <span class="category-badge" style="background: ${t.category.color};">
                                    ${t.category.icon} ${t.category.name}
                                </span>
                            </td>
                            <td>${t.type}</td>
                            <td style="text-align: right; font-weight: 600; color: ${
                              t.type === 'INGRESO' ? '#4CAF50' : '#F44336'
                            };">
                                ${formatCurrency(t.amount)}
                            </td>
                            <td style="color: #666; font-size: 13px;">${t.note || '-'}</td>
                        </tr>
                    `
                      )
                      .join('')}
                </tbody>
            </table>
        </div>

        <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; color: #999; font-size: 12px;">
            <p>Generado automáticamente por Expense Tracker</p>
        </div>
    </div>
</body>
</html>
  `.trim();
};

/**
 * Exportar transacciones con opciones personalizadas
 */
export const exportTransactions = async (
  transactions: TransactionWithCategory[],
  options: ExportOptions
): Promise<{ success: boolean; error?: string }> => {
  try {
    const isAvailable = await Sharing.isAvailableAsync();
    if (!isAvailable) {
      return {
        success: false,
        error: 'La funcionalidad de compartir no está disponible',
      };
    }

    // Filtrar por rango de fechas si se especifica
    let filteredTransactions = transactions;
    if (options.dateRange) {
      filteredTransactions = transactions.filter(
        (t) => t.date >= options.dateRange!.start && t.date <= options.dateRange!.end
      );
    }

    if (filteredTransactions.length === 0) {
      return {
        success: false,
        error: 'No hay transacciones para exportar en el rango seleccionado',
      };
    }

    // Generar contenido según el formato
    let content: string;
    let fileName: string;
    let mimeType: string;

    switch (options.format) {
      case 'CSV':
        content = exportToCSV(filteredTransactions);
        fileName = `transacciones_${new Date().toISOString().split('T')[0]}.csv`;
        mimeType = 'text/csv';
        break;

      case 'JSON':
        content = exportToJSON(filteredTransactions, options);
        fileName = `transacciones_${new Date().toISOString().split('T')[0]}.json`;
        mimeType = 'application/json';
        break;

      case 'HTML':
        content = exportToHTML(filteredTransactions);
        fileName = `reporte_${new Date().toISOString().split('T')[0]}.html`;
        mimeType = 'text/html';
        break;

      default:
        return {
          success: false,
          error: 'Formato de exportación no soportado',
        };
    }

    // Escribir archivo
    const file = new File(Paths.document, fileName);
    await file.write(content);

    // Compartir archivo
    await Sharing.shareAsync(file.uri, {
      mimeType,
      dialogTitle: `Exportar ${options.format}`,
    });

    return { success: true };
  } catch (error) {
    console.error('Error exporting transactions:', error);
    return {
      success: false,
      error: 'Error al exportar las transacciones',
    };
  }
};

/**
 * Exportar reporte de presupuestos
 */
export const exportBudgetReport = async (
  budgets: BudgetWithCategory[]
): Promise<{ success: boolean; error?: string }> => {
  try {
    const html = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Reporte de Presupuestos</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        h1 { color: #FFD600; }
        .budget { margin-bottom: 30px; padding: 20px; background: #f5f5f5; border-radius: 8px; }
        .progress-bar { height: 20px; background: #e0e0e0; border-radius: 10px; overflow: hidden; }
        .progress-fill { height: 100%; transition: width 0.3s; }
        .warning { background: #FF9800; }
        .danger { background: #F44336; }
        .success { background: #4CAF50; }
    </style>
</head>
<body>
    <h1>📊 Reporte de Presupuestos</h1>
    <p>Generado: ${new Date().toLocaleString('es-MX')}</p>
    ${budgets
      .map(
        (b) => `
        <div class="budget">
            <h2>${b.category.icon} ${b.category.name}</h2>
            <p>Período: ${b.period}</p>
            <p>Presupuesto: ${formatCurrency(b.amount)}</p>
            <p>Gastado: ${formatCurrency(b.spent)} (${b.percentage.toFixed(1)}%)</p>
            <p>Restante: ${formatCurrency(b.remaining)}</p>
            <div class="progress-bar">
                <div class="progress-fill ${
                  b.percentage >= 100 ? 'danger' : b.percentage >= 80 ? 'warning' : 'success'
                }"
                     style="width: ${Math.min(b.percentage, 100)}%; background: ${b.category.color};"></div>
            </div>
        </div>
    `
      )
      .join('')}
</body>
</html>
    `;

    const file = new File(Paths.document, `presupuestos_${Date.now()}.html`);
    await file.write(html);
    await Sharing.shareAsync(file.uri);

    return { success: true };
  } catch (error) {
    return { success: false, error: 'Error al exportar presupuestos' };
  }
};
