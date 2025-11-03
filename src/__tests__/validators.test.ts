import {
  validateEmail,
  validatePasswordStrength,
  PasswordStrength,
  validateAmount,
  validateCategoryId,
  validateTransactionType,
  validateDate,
  validateNote,
  validateCategoryName,
  validateColor,
  formatAmountInput,
  sanitizeString,
} from '../utils/validators';

describe('validators', () => {
  describe('validateEmail', () => {
    it('should validate correct email addresses', () => {
      expect(validateEmail('test@example.com').isValid).toBe(true);
      expect(validateEmail('user.name+tag@example.co.uk').isValid).toBe(true);
      expect(validateEmail('test123@test-domain.com').isValid).toBe(true);
    });

    it('should reject invalid email addresses', () => {
      expect(validateEmail('').isValid).toBe(false);
      expect(validateEmail('   ').isValid).toBe(false);
      expect(validateEmail('notanemail').isValid).toBe(false);
      expect(validateEmail('@example.com').isValid).toBe(false);
      expect(validateEmail('test@').isValid).toBe(false);
      expect(validateEmail('test@example').isValid).toBe(false);
    });

    it('should return appropriate error messages', () => {
      expect(validateEmail('').error).toBe('El correo electrónico es requerido');
      expect(validateEmail('invalid').error).toBe('Correo electrónico inválido');
    });
  });

  describe('validatePasswordStrength', () => {
    it('should rate a very strong password correctly', () => {
      const result = validatePasswordStrength('MyP@ssw0rd123!');
      expect(result.strength).toBe(PasswordStrength.VERY_STRONG);
      expect(result.score).toBeGreaterThanOrEqual(80);
      expect(result.isValid).toBe(true);
    });

    it('should rate a strong password correctly', () => {
      const result = validatePasswordStrength('Password123!');
      expect(result.strength).toBe(PasswordStrength.VERY_STRONG);
      expect(result.score).toBeGreaterThanOrEqual(80);
      expect(result.isValid).toBe(true);
    });

    it('should rate a medium password correctly', () => {
      const result = validatePasswordStrength('Pass123');
      expect(result.strength).toBe(PasswordStrength.STRONG);
      expect(result.score).toBeGreaterThanOrEqual(60);
      expect(result.isValid).toBe(true);
    });

    it('should rate a weak password correctly', () => {
      const result = validatePasswordStrength('pass');
      expect(result.strength).toBe(PasswordStrength.WEAK);
      expect(result.score).toBeLessThan(40);
      expect(result.isValid).toBe(false);
    });

    it('should penalize common patterns', () => {
      const result = validatePasswordStrength('Password123456!');
      expect(result.score).toBeLessThanOrEqual(80);
      expect(result.feedback).toContain('Evita patrones comunes');
    });

    it('should provide feedback for missing requirements', () => {
      const result = validatePasswordStrength('password');
      expect(result.feedback.length).toBeGreaterThan(0);
      expect(result.feedback.some(f => f.includes('mayúsculas'))).toBe(true);
      expect(result.feedback.some(f => f.includes('números'))).toBe(true);
      expect(result.feedback.some(f => f.includes('caracteres especiales'))).toBe(true);
    });

    it('should give bonus for longer passwords', () => {
      const short = validatePasswordStrength('MyP@ss1');
      const long = validatePasswordStrength('MyP@ssw0rd123!');
      expect(long.score).toBeGreaterThan(short.score);
    });
  });

  describe('validateAmount', () => {
    it('should validate positive numbers', () => {
      expect(validateAmount(100).isValid).toBe(true);
      expect(validateAmount('50.50').isValid).toBe(true);
      expect(validateAmount('0.01').isValid).toBe(true);
    });

    it('should reject invalid amounts', () => {
      expect(validateAmount(0).isValid).toBe(false);
      expect(validateAmount(-10).isValid).toBe(false);
      expect(validateAmount('abc').isValid).toBe(false);
      expect(validateAmount('').isValid).toBe(false);
    });

    it('should reject very large amounts', () => {
      expect(validateAmount(1000000000).isValid).toBe(false);
    });

    it('should return appropriate error messages', () => {
      expect(validateAmount('abc').error).toBe('El monto debe ser un número válido');
      expect(validateAmount(0).error).toBe('El monto debe ser mayor a 0');
      expect(validateAmount(1000000000).error).toBe('El monto es demasiado grande');
    });
  });

  describe('validateCategoryId', () => {
    it('should validate positive category IDs', () => {
      expect(validateCategoryId(1).isValid).toBe(true);
      expect(validateCategoryId(100).isValid).toBe(true);
    });

    it('should reject invalid category IDs', () => {
      expect(validateCategoryId(null).isValid).toBe(false);
      expect(validateCategoryId(undefined).isValid).toBe(false);
      expect(validateCategoryId(0).isValid).toBe(false);
      expect(validateCategoryId(-1).isValid).toBe(false);
    });
  });

  describe('validateTransactionType', () => {
    it('should validate GASTO and INGRESO', () => {
      expect(validateTransactionType('GASTO').isValid).toBe(true);
      expect(validateTransactionType('INGRESO').isValid).toBe(true);
    });

    it('should reject other values', () => {
      expect(validateTransactionType('INVALID').isValid).toBe(false);
      expect(validateTransactionType('gasto').isValid).toBe(false);
      expect(validateTransactionType('').isValid).toBe(false);
    });
  });

  describe('validateDate', () => {
    it('should validate past dates', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      expect(validateDate(yesterday.toISOString().split('T')[0]).isValid).toBe(true);
    });

    it('should validate today', () => {
      const today = new Date().toISOString().split('T')[0];
      expect(validateDate(today).isValid).toBe(true);
    });

    it('should reject future dates', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 2); // Add 2 days to be definitely in future
      expect(validateDate(tomorrow.toISOString().split('T')[0]).isValid).toBe(false);
    });

    it('should reject very old dates', () => {
      const veryOld = new Date();
      veryOld.setFullYear(veryOld.getFullYear() - 11);
      expect(validateDate(veryOld.toISOString().split('T')[0]).isValid).toBe(false);
    });

    it('should reject invalid date strings', () => {
      expect(validateDate('').isValid).toBe(false);
      expect(validateDate('invalid').isValid).toBe(false);
      expect(validateDate('2024-13-01').isValid).toBe(false);
    });
  });

  describe('validateNote', () => {
    it('should accept undefined or empty notes', () => {
      expect(validateNote(undefined).isValid).toBe(true);
      expect(validateNote('').isValid).toBe(true);
    });

    it('should accept valid notes', () => {
      expect(validateNote('This is a note').isValid).toBe(true);
      expect(validateNote('A'.repeat(500)).isValid).toBe(true);
    });

    it('should reject very long notes', () => {
      expect(validateNote('A'.repeat(501)).isValid).toBe(false);
    });
  });

  describe('validateCategoryName', () => {
    it('should validate proper category names', () => {
      expect(validateCategoryName('Food').isValid).toBe(true);
      expect(validateCategoryName('Transportation').isValid).toBe(true);
      expect(validateCategoryName('A'.repeat(50)).isValid).toBe(true);
    });

    it('should reject invalid names', () => {
      expect(validateCategoryName('').isValid).toBe(false);
      expect(validateCategoryName('   ').isValid).toBe(false);
      expect(validateCategoryName('A').isValid).toBe(false);
      expect(validateCategoryName('A'.repeat(51)).isValid).toBe(false);
    });
  });

  describe('validateColor', () => {
    it('should validate hex colors', () => {
      expect(validateColor('#FF0000').isValid).toBe(true);
      expect(validateColor('#fff').isValid).toBe(true);
      expect(validateColor('#123ABC').isValid).toBe(true);
    });

    it('should reject invalid colors', () => {
      expect(validateColor('').isValid).toBe(false);
      expect(validateColor('red').isValid).toBe(false);
      expect(validateColor('#GGGGGG').isValid).toBe(false);
      expect(validateColor('FF0000').isValid).toBe(false);
    });
  });

  describe('formatAmountInput', () => {
    it('should remove non-numeric characters', () => {
      expect(formatAmountInput('abc123')).toBe('123');
      expect(formatAmountInput('$100.50')).toBe('100.50');
      expect(formatAmountInput('1,000.00')).toBe('1000.00');
    });

    it('should handle decimal points correctly', () => {
      expect(formatAmountInput('100.50')).toBe('100.50');
      expect(formatAmountInput('100.5')).toBe('100.5');
      expect(formatAmountInput('100.505')).toBe('100.50');
    });

    it('should allow only one decimal point', () => {
      expect(formatAmountInput('100.50.25')).toBe('100.5025');
    });
  });

  describe('sanitizeString', () => {
    it('should trim whitespace', () => {
      expect(sanitizeString('  test  ')).toBe('test');
      expect(sanitizeString('test')).toBe('test');
    });

    it('should replace multiple spaces with single space', () => {
      expect(sanitizeString('hello    world')).toBe('hello world');
      expect(sanitizeString('test  multiple   spaces')).toBe('test multiple spaces');
    });
  });
});
