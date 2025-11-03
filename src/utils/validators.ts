/**
 * Validation utilities for the expense tracker app
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validates an email address
 */
export const validateEmail = (email: string): ValidationResult => {
  if (!email || email.trim().length === 0) {
    return { isValid: false, error: 'El correo electrónico es requerido' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Correo electrónico inválido' };
  }

  return { isValid: true };
};

/**
 * Password strength levels
 */
export enum PasswordStrength {
  WEAK = 'weak',
  MEDIUM = 'medium',
  STRONG = 'strong',
  VERY_STRONG = 'very_strong',
}

export interface PasswordStrengthResult {
  strength: PasswordStrength;
  score: number; // 0-100
  feedback: string[];
  isValid: boolean;
}

/**
 * Validates password strength
 */
export const validatePasswordStrength = (password: string): PasswordStrengthResult => {
  const feedback: string[] = [];
  let score = 0;

  // Verificar longitud
  if (password.length >= 8) {
    score += 25;
  } else if (password.length >= 6) {
    score += 15;
    feedback.push('Usa al menos 8 caracteres para mayor seguridad');
  } else {
    feedback.push('La contraseña debe tener al menos 6 caracteres');
  }

  // Verificar letras minúsculas
  if (/[a-z]/.test(password)) {
    score += 15;
  } else {
    feedback.push('Agrega letras minúsculas');
  }

  // Verificar letras mayúsculas
  if (/[A-Z]/.test(password)) {
    score += 20;
  } else {
    feedback.push('Agrega letras mayúsculas');
  }

  // Verificar números
  if (/\d/.test(password)) {
    score += 20;
  } else {
    feedback.push('Agrega números');
  }

  // Verificar caracteres especiales
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    score += 20;
  } else {
    feedback.push('Agrega caracteres especiales (!@#$%...)');
  }

  // Bonus por longitud extra
  if (password.length >= 12) {
    score += 10;
  }

  // Penalización por patrones comunes
  const commonPatterns = ['123456', 'password', 'qwerty', 'abcdef', '111111'];
  if (commonPatterns.some(pattern => password.toLowerCase().includes(pattern))) {
    score -= 30;
    feedback.push('Evita patrones comunes');
  }

  // Determinar fortaleza
  score = Math.max(0, Math.min(100, score));

  let strength: PasswordStrength;
  if (score >= 80) {
    strength = PasswordStrength.VERY_STRONG;
  } else if (score >= 60) {
    strength = PasswordStrength.STRONG;
  } else if (score >= 40) {
    strength = PasswordStrength.MEDIUM;
  } else {
    strength = PasswordStrength.WEAK;
  }

  return {
    strength,
    score,
    feedback,
    isValid: score >= 40 && password.length >= 6,
  };
};

/**
 * Validates a transaction amount
 */
export const validateAmount = (amount: string | number): ValidationResult => {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;

  if (isNaN(numAmount)) {
    return { isValid: false, error: 'El monto debe ser un número válido' };
  }

  if (numAmount <= 0) {
    return { isValid: false, error: 'El monto debe ser mayor a 0' };
  }

  if (numAmount > 999999999) {
    return { isValid: false, error: 'El monto es demasiado grande' };
  }

  return { isValid: true };
};

/**
 * Validates a category ID
 */
export const validateCategoryId = (categoryId: number | null | undefined): ValidationResult => {
  if (categoryId === null || categoryId === undefined) {
    return { isValid: false, error: 'Debes seleccionar una categoría' };
  }

  if (categoryId <= 0) {
    return { isValid: false, error: 'Categoría inválida' };
  }

  return { isValid: true };
};

/**
 * Validates a transaction type
 */
export const validateTransactionType = (type: string): ValidationResult => {
  if (type !== 'GASTO' && type !== 'INGRESO') {
    return { isValid: false, error: 'Tipo de transacción inválido' };
  }

  return { isValid: true };
};

/**
 * Validates a date string (YYYY-MM-DD format)
 */
export const validateDate = (dateString: string): ValidationResult => {
  if (!dateString) {
    return { isValid: false, error: 'La fecha es requerida' };
  }

  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return { isValid: false, error: 'Fecha inválida' };
  }

  // Check if date is not in the future
  const today = new Date();
  today.setHours(23, 59, 59, 999);

  if (date > today) {
    return { isValid: false, error: 'La fecha no puede ser futura' };
  }

  // Check if date is not too old (10 years)
  const tenYearsAgo = new Date();
  tenYearsAgo.setFullYear(tenYearsAgo.getFullYear() - 10);

  if (date < tenYearsAgo) {
    return { isValid: false, error: 'La fecha es demasiado antigua' };
  }

  return { isValid: true };
};

/**
 * Validates a note (optional)
 */
export const validateNote = (note: string | undefined): ValidationResult => {
  if (!note) {
    return { isValid: true }; // Note is optional
  }

  if (note.length > 500) {
    return { isValid: false, error: 'La nota es demasiado larga (máx. 500 caracteres)' };
  }

  return { isValid: true };
};

/**
 * Validates a category name
 */
export const validateCategoryName = (name: string): ValidationResult => {
  if (!name || name.trim().length === 0) {
    return { isValid: false, error: 'El nombre es requerido' };
  }

  if (name.length < 2) {
    return { isValid: false, error: 'El nombre debe tener al menos 2 caracteres' };
  }

  if (name.length > 50) {
    return { isValid: false, error: 'El nombre es demasiado largo (máx. 50 caracteres)' };
  }

  return { isValid: true };
};

/**
 * Validates a hex color
 */
export const validateColor = (color: string): ValidationResult => {
  if (!color) {
    return { isValid: false, error: 'El color es requerido' };
  }

  const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

  if (!hexRegex.test(color)) {
    return { isValid: false, error: 'Color inválido (debe ser formato hex: #RRGGBB)' };
  }

  return { isValid: true };
};

/**
 * Validates a complete transaction
 */
export const validateTransaction = (
  amount: string | number,
  type: string,
  categoryId: number | null | undefined,
  date: string,
  note?: string
): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  const amountValidation = validateAmount(amount);
  if (!amountValidation.isValid) {
    errors.amount = amountValidation.error!;
  }

  const typeValidation = validateTransactionType(type);
  if (!typeValidation.isValid) {
    errors.type = typeValidation.error!;
  }

  const categoryValidation = validateCategoryId(categoryId);
  if (!categoryValidation.isValid) {
    errors.categoryId = categoryValidation.error!;
  }

  const dateValidation = validateDate(date);
  if (!dateValidation.isValid) {
    errors.date = dateValidation.error!;
  }

  const noteValidation = validateNote(note);
  if (!noteValidation.isValid) {
    errors.note = noteValidation.error!;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Sanitizes a string input
 */
export const sanitizeString = (input: string): string => {
  return input.trim().replace(/\s+/g, ' ');
};

/**
 * Formats a number to a valid amount string
 */
export const formatAmountInput = (input: string): string => {
  // Remove non-numeric characters except decimal point
  let cleaned = input.replace(/[^\d.]/g, '');

  // Ensure only one decimal point
  const parts = cleaned.split('.');
  if (parts.length > 2) {
    cleaned = parts[0] + '.' + parts.slice(1).join('');
  }

  // Limit to 2 decimal places
  if (parts.length === 2 && parts[1].length > 2) {
    cleaned = parts[0] + '.' + parts[1].substring(0, 2);
  }

  return cleaned;
};
