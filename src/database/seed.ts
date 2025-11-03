import { getDatabase } from './db';
import { Category } from '../types';

const initialCategories = [
  { name: 'Comida', icon: '🍔', color: '#FFD600' },      // Amarillo
  { name: 'Transporte', icon: '🚗', color: '#4CAF50' },  // Verde
  { name: 'Hogar', icon: '🏠', color: '#CDDC39' },       // Verde Limón
  { name: 'Salud', icon: '💊', color: '#2196F3' },       // Azul
  { name: 'Entretenimiento', icon: '🎬', color: '#9C27B0' }, // Morado
  { name: 'Trabajo', icon: '💼', color: '#FF5722' },     // Naranja
  { name: 'Educación', icon: '📚', color: '#00BCD4' },   // Cyan
  { name: 'Otros', icon: '📦', color: '#757575' },       // Gris
];

export const seedCategories = async (): Promise<void> => {
  const db = await getDatabase();

  try {
    // Verificar si ya existen categorías
    const result = await db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(*) as count FROM categories'
    );

    if (result && result.count > 0) {
      console.log('Categories already seeded');
      return;
    }

    // Insertar categorías iniciales
    const statement = await db.prepareAsync(
      'INSERT INTO categories (name, icon, color) VALUES (?, ?, ?)'
    );

    for (const category of initialCategories) {
      await statement.executeAsync([category.name, category.icon, category.color]);
    }

    await statement.finalizeAsync();
    console.log(`Seeded ${initialCategories.length} categories successfully`);
  } catch (error) {
    console.error('Error seeding categories:', error);
    throw error;
  }
};

export const getAllCategories = async (): Promise<Category[]> => {
  const db = await getDatabase();

  try {
    const categories = await db.getAllAsync<Category>(
      'SELECT * FROM categories ORDER BY name ASC'
    );

    return categories;
  } catch (error) {
    console.error('Error getting categories:', error);
    throw error;
  }
};
