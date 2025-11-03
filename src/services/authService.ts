import { getDatabase } from '../database/db';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import { rateLimiter } from './rateLimiter';

export interface LocalUser {
  id: number;
  email: string;
  displayName: string;
  uid: string; // Para compatibilidad con Firebase
}

const AUTH_KEY = '@expense_tracker:current_user';

/**
 * Hash seguro de contraseñas usando SHA-256 con salt
 * El formato del hash es: salt:hash
 */
const hashPassword = async (password: string, salt?: string): Promise<string> => {
  // Generar salt aleatorio si no se proporciona
  const passwordSalt = salt || (await Crypto.getRandomBytesAsync(16)).toString();

  // Combinar contraseña con salt
  const saltedPassword = password + passwordSalt;

  // Hash con SHA-256
  const hash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    saltedPassword
  );

  // Retornar formato salt:hash para almacenar
  return `${passwordSalt}:${hash}`;
};

/**
 * Verificar contraseña contra hash almacenado
 */
const verifyPassword = async (password: string, storedHash: string): Promise<boolean> => {
  // Separar salt del hash
  const [salt, hash] = storedHash.split(':');

  // Generar hash con el mismo salt
  const newHash = await hashPassword(password, salt);

  // Comparar hashes
  return newHash === storedHash;
};

/**
 * Registrar nuevo usuario
 */
export const registerUser = async (
  email: string,
  password: string,
  displayName: string
): Promise<LocalUser> => {
  const db = await getDatabase();

  // Verificar si el email ya existe
  const existingUser = await db.getFirstAsync<any>(
    'SELECT * FROM users WHERE email = ?',
    [email.toLowerCase()]
  );

  if (existingUser) {
    throw new Error('Este correo ya está registrado');
  }

  // Crear usuario con hash seguro
  const hashedPassword = await hashPassword(password);
  const result = await db.runAsync(
    'INSERT INTO users (email, password, displayName) VALUES (?, ?, ?)',
    [email.toLowerCase(), hashedPassword, displayName]
  );

  const user: LocalUser = {
    id: result.lastInsertRowId,
    email: email.toLowerCase(),
    displayName: displayName,
    uid: `local_${result.lastInsertRowId}`,
  };

  // Guardar sesión
  await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(user));

  return user;
};

/**
 * Iniciar sesión
 */
export const loginUser = async (
  email: string,
  password: string
): Promise<LocalUser> => {
  // Verificar si el email está bloqueado por intentos excesivos
  if (rateLimiter.isBlocked(email)) {
    const timeRemaining = rateLimiter.getBlockTimeRemaining(email);
    const minutes = Math.ceil(timeRemaining / 60);
    throw new Error(
      `Demasiados intentos fallidos. Intenta de nuevo en ${minutes} minuto${minutes > 1 ? 's' : ''}.`
    );
  }

  const db = await getDatabase();

  // Obtener usuario por email
  const user = await db.getFirstAsync<any>(
    'SELECT * FROM users WHERE email = ?',
    [email.toLowerCase()]
  );

  if (!user) {
    // Registrar intento fallido
    rateLimiter.recordFailedAttempt(email);
    const remaining = rateLimiter.getRemainingAttempts(email);
    throw new Error(
      remaining > 0
        ? `Credenciales inválidas. ${remaining} intento${remaining > 1 ? 's' : ''} restante${remaining > 1 ? 's' : ''}.`
        : 'Credenciales inválidas.'
    );
  }

  // Verificar contraseña
  const isPasswordValid = await verifyPassword(password, user.password);

  if (!isPasswordValid) {
    // Registrar intento fallido
    rateLimiter.recordFailedAttempt(email);
    const remaining = rateLimiter.getRemainingAttempts(email);
    throw new Error(
      remaining > 0
        ? `Credenciales inválidas. ${remaining} intento${remaining > 1 ? 's' : ''} restante${remaining > 1 ? 's' : ''}.`
        : 'Credenciales inválidas.'
    );
  }

  // Login exitoso - limpiar intentos
  rateLimiter.clearAttempts(email);

  const localUser: LocalUser = {
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    uid: `local_${user.id}`,
  };

  // Guardar sesión
  await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(localUser));

  return localUser;
};

/**
 * Cerrar sesión
 */
export const logoutUser = async (): Promise<void> => {
  await AsyncStorage.removeItem(AUTH_KEY);
};

/**
 * Obtener usuario actual de la sesión
 */
export const getCurrentUser = async (): Promise<LocalUser | null> => {
  try {
    const userJson = await AsyncStorage.getItem(AUTH_KEY);
    if (!userJson) return null;
    return JSON.parse(userJson);
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

/**
 * Actualizar perfil de usuario
 */
export const updateUserProfile = async (
  userId: number,
  displayName: string
): Promise<void> => {
  const db = await getDatabase();
  await db.runAsync(
    'UPDATE users SET displayName = ? WHERE id = ?',
    [displayName, userId]
  );

  // Actualizar sesión
  const currentUser = await getCurrentUser();
  if (currentUser && currentUser.id === userId) {
    currentUser.displayName = displayName;
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(currentUser));
  }
};
