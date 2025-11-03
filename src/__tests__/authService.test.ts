import { registerUser, loginUser, logoutUser, getCurrentUser } from '../services/authService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import { getDatabase } from '../database/db';

// Mock modules
jest.mock('../database/db');
jest.mock('@react-native-async-storage/async-storage');
jest.mock('expo-crypto');
jest.mock('../services/rateLimiter', () => ({
  rateLimiter: {
    isBlocked: jest.fn(() => false),
    recordFailedAttempt: jest.fn(),
    clearAttempts: jest.fn(),
    getRemainingAttempts: jest.fn(() => 5),
    getBlockTimeRemaining: jest.fn(() => 0),
  },
}));

describe('authService', () => {
  const mockDb = {
    getFirstAsync: jest.fn(),
    runAsync: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (getDatabase as jest.Mock).mockResolvedValue(mockDb);
    (Crypto.getRandomBytesAsync as jest.Mock).mockResolvedValue(
      Buffer.from('mockedsalt1234567890')
    );
    (Crypto.digestStringAsync as jest.Mock).mockImplementation((algorithm, data) =>
      Promise.resolve('mocked_hash_' + data.substring(0, 10))
    );
  });

  describe('registerUser', () => {
    it('should successfully register a new user', async () => {
      mockDb.getFirstAsync.mockResolvedValue(null); // No existing user
      mockDb.runAsync.mockResolvedValue({ lastInsertRowId: 1 });

      const user = await registerUser('test@example.com', 'Password123!', 'Test User');

      expect(user).toEqual({
        id: 1,
        email: 'test@example.com',
        displayName: 'Test User',
        uid: 'local_1',
      });

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        'INSERT INTO users (email, password, displayName) VALUES (?, ?, ?)',
        expect.arrayContaining([
          'test@example.com',
          expect.any(String), // hashed password
          'Test User',
        ])
      );

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        '@expense_tracker:current_user',
        JSON.stringify(user)
      );
    });

    it('should convert email to lowercase', async () => {
      mockDb.getFirstAsync.mockResolvedValue(null);
      mockDb.runAsync.mockResolvedValue({ lastInsertRowId: 1 });

      const user = await registerUser('Test@Example.COM', 'Password123!', 'Test User');

      expect(user.email).toBe('test@example.com');
    });

    it('should throw error if email already exists', async () => {
      mockDb.getFirstAsync.mockResolvedValue({ id: 1, email: 'test@example.com' });

      await expect(
        registerUser('test@example.com', 'Password123!', 'Test User')
      ).rejects.toThrow('Este correo ya está registrado');
    });

    it('should hash the password before storing', async () => {
      mockDb.getFirstAsync.mockResolvedValue(null);
      mockDb.runAsync.mockResolvedValue({ lastInsertRowId: 1 });

      await registerUser('test@example.com', 'Password123!', 'Test User');

      const insertCall = mockDb.runAsync.mock.calls[0];
      const hashedPassword = insertCall[1][1];

      // Should be in format "salt:hash"
      expect(hashedPassword).toContain(':');
      expect(hashedPassword).not.toBe('Password123!');
    });
  });

  describe('loginUser', () => {
    it('should successfully login with correct credentials', async () => {
      const storedHash = 'mockedsalt1234567890:mocked_hash_Password12';

      mockDb.getFirstAsync.mockResolvedValue({
        id: 1,
        email: 'test@example.com',
        displayName: 'Test User',
        password: storedHash,
      });

      const user = await loginUser('test@example.com', 'Password123!');

      expect(user).toEqual({
        id: 1,
        email: 'test@example.com',
        displayName: 'Test User',
        uid: 'local_1',
      });

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        '@expense_tracker:current_user',
        JSON.stringify(user)
      );
    });

    it('should be case insensitive for email', async () => {
      const storedHash = 'mockedsalt1234567890:mocked_hash_Password12';

      mockDb.getFirstAsync.mockResolvedValue({
        id: 1,
        email: 'test@example.com',
        displayName: 'Test User',
        password: storedHash,
      });

      await loginUser('Test@Example.COM', 'Password123!');

      expect(mockDb.getFirstAsync).toHaveBeenCalledWith(
        'SELECT * FROM users WHERE email = ?',
        ['test@example.com']
      );
    });

    it('should throw error if user not found', async () => {
      mockDb.getFirstAsync.mockResolvedValue(null);

      await expect(loginUser('nonexistent@example.com', 'Password123!')).rejects.toThrow(
        /Credenciales inválidas/
      );
    });

    it('should throw error if password is incorrect', async () => {
      mockDb.getFirstAsync.mockResolvedValue({
        id: 1,
        email: 'test@example.com',
        password: 'differentsalt:different_hash',
      });

      await expect(loginUser('test@example.com', 'WrongPassword')).rejects.toThrow(
        /Credenciales inválidas/
      );
    });
  });

  describe('logoutUser', () => {
    it('should remove user from storage', async () => {
      await logoutUser();

      expect(AsyncStorage.removeItem).toHaveBeenCalledWith('@expense_tracker:current_user');
    });
  });

  describe('getCurrentUser', () => {
    it('should return user from storage', async () => {
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        displayName: 'Test User',
        uid: 'local_1',
      };

      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(mockUser));

      const user = await getCurrentUser();

      expect(user).toEqual(mockUser);
    });

    it('should return null if no user in storage', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const user = await getCurrentUser();

      expect(user).toBeNull();
    });

    it('should return null on error', async () => {
      (AsyncStorage.getItem as jest.Mock).mockRejectedValue(new Error('Storage error'));

      const user = await getCurrentUser();

      expect(user).toBeNull();
    });
  });

  describe('password hashing', () => {
    it('should use salt in password hashing', async () => {
      mockDb.getFirstAsync.mockResolvedValue(null);
      mockDb.runAsync.mockResolvedValue({ lastInsertRowId: 1 });

      await registerUser('test@example.com', 'Password123!', 'Test User');

      expect(Crypto.getRandomBytesAsync).toHaveBeenCalledWith(16);
      expect(Crypto.digestStringAsync).toHaveBeenCalledWith(
        Crypto.CryptoDigestAlgorithm.SHA256,
        expect.stringContaining('Password123!')
      );
    });

    it('should store password in salt:hash format', async () => {
      mockDb.getFirstAsync.mockResolvedValue(null);
      mockDb.runAsync.mockResolvedValue({ lastInsertRowId: 1 });

      await registerUser('test@example.com', 'Password123!', 'Test User');

      const insertCall = mockDb.runAsync.mock.calls[0];
      const storedPassword = insertCall[1][1];

      const parts = storedPassword.split(':');
      expect(parts.length).toBe(2);
      expect(parts[0].length).toBeGreaterThan(0); // salt
      expect(parts[1].length).toBeGreaterThan(0); // hash
    });
  });
});
