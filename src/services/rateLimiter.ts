/**
 * Rate Limiter Service
 * Previene ataques de fuerza bruta limitando intentos de login
 */

interface AttemptRecord {
  count: number;
  firstAttempt: number;
  blockedUntil?: number;
}

class RateLimiter {
  private attempts: Map<string, AttemptRecord> = new Map();
  private readonly maxAttempts: number = 5;
  private readonly windowMs: number = 60 * 1000; // 1 minuto
  private readonly blockDurationMs: number = 5 * 60 * 1000; // 5 minutos

  /**
   * Verificar si un email está bloqueado
   */
  isBlocked(email: string): boolean {
    const record = this.attempts.get(email.toLowerCase());

    if (!record) return false;

    // Verificar si todavía está bloqueado
    if (record.blockedUntil && Date.now() < record.blockedUntil) {
      return true;
    }

    // Si el bloqueo expiró, limpiar el registro
    if (record.blockedUntil && Date.now() >= record.blockedUntil) {
      this.attempts.delete(email.toLowerCase());
      return false;
    }

    return false;
  }

  /**
   * Obtener tiempo restante de bloqueo en segundos
   */
  getBlockTimeRemaining(email: string): number {
    const record = this.attempts.get(email.toLowerCase());

    if (!record || !record.blockedUntil) return 0;

    const remaining = Math.ceil((record.blockedUntil - Date.now()) / 1000);
    return Math.max(0, remaining);
  }

  /**
   * Registrar un intento fallido
   */
  recordFailedAttempt(email: string): void {
    const now = Date.now();
    const key = email.toLowerCase();
    const record = this.attempts.get(key);

    if (!record) {
      // Primer intento
      this.attempts.set(key, {
        count: 1,
        firstAttempt: now,
      });
      return;
    }

    // Verificar si la ventana de tiempo expiró
    if (now - record.firstAttempt > this.windowMs) {
      // Reiniciar contador
      this.attempts.set(key, {
        count: 1,
        firstAttempt: now,
      });
      return;
    }

    // Incrementar contador
    record.count += 1;

    // Bloquear si excede el máximo
    if (record.count >= this.maxAttempts) {
      record.blockedUntil = now + this.blockDurationMs;
      console.warn(`Email bloqueado por intentos excesivos: ${email}`);
    }

    this.attempts.set(key, record);
  }

  /**
   * Limpiar intentos tras login exitoso
   */
  clearAttempts(email: string): void {
    this.attempts.delete(email.toLowerCase());
  }

  /**
   * Obtener número de intentos restantes
   */
  getRemainingAttempts(email: string): number {
    const record = this.attempts.get(email.toLowerCase());

    if (!record) return this.maxAttempts;

    const now = Date.now();

    // Si la ventana expiró, resetear
    if (now - record.firstAttempt > this.windowMs) {
      return this.maxAttempts;
    }

    return Math.max(0, this.maxAttempts - record.count);
  }

  /**
   * Limpiar registros antiguos (mantenimiento)
   */
  cleanup(): void {
    const now = Date.now();
    const keysToDelete: string[] = [];

    this.attempts.forEach((record, email) => {
      // Eliminar si el bloqueo expiró hace más de 1 hora
      if (record.blockedUntil && now - record.blockedUntil > 60 * 60 * 1000) {
        keysToDelete.push(email);
      }
      // Eliminar si la ventana de tiempo expiró
      else if (!record.blockedUntil && now - record.firstAttempt > this.windowMs) {
        keysToDelete.push(email);
      }
    });

    keysToDelete.forEach(key => this.attempts.delete(key));
  }
}

// Singleton instance
export const rateLimiter = new RateLimiter();

// Limpieza automática cada 10 minutos
// Use unref() to allow Jest to exit gracefully
if (typeof setInterval !== 'undefined') {
  const cleanupInterval = setInterval(() => rateLimiter.cleanup(), 10 * 60 * 1000);
  if (cleanupInterval.unref) {
    cleanupInterval.unref();
  }
}
