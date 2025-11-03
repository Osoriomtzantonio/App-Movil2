import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export const getDatabase = async (): Promise<SQLite.SQLiteDatabase> => {
  if (db) {
    return db;
  }

  db = await SQLite.openDatabaseAsync('expenses.db');
  return db;
};

export const initDatabase = async (): Promise<void> => {
  const database = await getDatabase();

  await database.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      displayName TEXT NOT NULL,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      icon TEXT NOT NULL,
      color TEXT NOT NULL,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL CHECK(amount > 0),
      type TEXT NOT NULL CHECK(type IN ('GASTO', 'INGRESO')),
      categoryId INTEGER,
      date TEXT NOT NULL,
      note TEXT,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (categoryId) REFERENCES categories(id)
    );

    CREATE TABLE IF NOT EXISTS budgets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      categoryId INTEGER NOT NULL,
      amount REAL NOT NULL CHECK(amount > 0),
      period TEXT NOT NULL CHECK(period IN ('MENSUAL', 'SEMANAL', 'ANUAL')),
      startDate TEXT NOT NULL,
      endDate TEXT,
      alertThreshold REAL DEFAULT 0.8 CHECK(alertThreshold >= 0 AND alertThreshold <= 1),
      isActive INTEGER DEFAULT 1,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (categoryId) REFERENCES categories(id)
    );

    CREATE TABLE IF NOT EXISTS recurring_transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL CHECK(amount > 0),
      type TEXT NOT NULL CHECK(type IN ('GASTO', 'INGRESO')),
      categoryId INTEGER NOT NULL,
      frequency TEXT NOT NULL CHECK(frequency IN ('DIARIA', 'SEMANAL', 'QUINCENAL', 'MENSUAL', 'ANUAL')),
      startDate TEXT NOT NULL,
      endDate TEXT,
      lastExecuted TEXT,
      nextExecution TEXT NOT NULL,
      note TEXT,
      isActive INTEGER DEFAULT 1,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (categoryId) REFERENCES categories(id)
    );

    CREATE TABLE IF NOT EXISTS backups (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL,
      size INTEGER NOT NULL,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    );

    -- Índices para mejorar rendimiento de consultas
    CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date);
    CREATE INDEX IF NOT EXISTS idx_transactions_categoryId ON transactions(categoryId);
    CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
    CREATE INDEX IF NOT EXISTS idx_budgets_categoryId ON budgets(categoryId);
    CREATE INDEX IF NOT EXISTS idx_budgets_active ON budgets(isActive);
    CREATE INDEX IF NOT EXISTS idx_recurring_active ON recurring_transactions(isActive);
    CREATE INDEX IF NOT EXISTS idx_recurring_next ON recurring_transactions(nextExecution);
  `);

  console.log('Database initialized successfully');
};

export const dropTables = async (): Promise<void> => {
  const database = await getDatabase();

  await database.execAsync(`
    DROP TABLE IF EXISTS transactions;
    DROP TABLE IF EXISTS categories;
  `);

  console.log('Tables dropped successfully');
};
