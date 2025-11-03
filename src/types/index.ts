export interface Category {
  id: number;
  name: string;
  icon: string;
  color: string;
  createdAt?: string;
}

export interface Transaction {
  id: number;
  amount: number;
  type: 'GASTO' | 'INGRESO';
  categoryId: number;
  date: string;
  note?: string;
  createdAt?: string;
}

export interface TransactionWithCategory extends Transaction {
  category: Category;
}

export type BudgetPeriod = 'MENSUAL' | 'SEMANAL' | 'ANUAL';

export interface Budget {
  id: number;
  categoryId: number;
  amount: number;
  period: BudgetPeriod;
  startDate: string;
  endDate?: string;
  alertThreshold: number; // 0.0 - 1.0 (80% = 0.8)
  isActive: number; // 0 o 1 (SQLite no tiene boolean)
  createdAt?: string;
}

export interface BudgetWithCategory extends Budget {
  category: Category;
  spent: number;
  remaining: number;
  percentage: number;
}

export type RecurringFrequency = 'DIARIA' | 'SEMANAL' | 'QUINCENAL' | 'MENSUAL' | 'ANUAL';

export interface RecurringTransaction {
  id: number;
  amount: number;
  type: 'GASTO' | 'INGRESO';
  categoryId: number;
  frequency: RecurringFrequency;
  startDate: string;
  endDate?: string;
  lastExecuted?: string;
  nextExecution: string;
  note?: string;
  isActive: number;
  createdAt?: string;
}

export interface RecurringTransactionWithCategory extends RecurringTransaction {
  category: Category;
}

export interface Backup {
  id: number;
  filename: string;
  size: number;
  createdAt: string;
}

export type RootStackParamList = {
  Home: undefined;
  Transactions: undefined;
  NewTransaction: undefined;
  EditTransaction: { transactionId: number };
  TransactionDetail: { transactionId: number };
  Settings: undefined;
  Categories: undefined;
  Budgets: undefined;
  RecurringTransactions: undefined;
};
