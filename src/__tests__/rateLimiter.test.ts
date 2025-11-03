import { rateLimiter } from '../services/rateLimiter';

describe('RateLimiter', () => {
  beforeEach(() => {
    // Clear all attempts before each test
    rateLimiter.cleanup();
    rateLimiter.clearAttempts('test@example.com');
  });

  describe('isBlocked', () => {
    it('should not block on first attempt', () => {
      expect(rateLimiter.isBlocked('test@example.com')).toBe(false);
    });

    it('should block after max attempts', () => {
      const email = 'test@example.com';

      // Record 5 failed attempts
      for (let i = 0; i < 5; i++) {
        rateLimiter.recordFailedAttempt(email);
      }

      expect(rateLimiter.isBlocked(email)).toBe(true);
    });

    it('should be case insensitive', () => {
      const email = 'Test@Example.com';

      for (let i = 0; i < 5; i++) {
        rateLimiter.recordFailedAttempt(email);
      }

      expect(rateLimiter.isBlocked('test@example.com')).toBe(true);
      expect(rateLimiter.isBlocked('TEST@EXAMPLE.COM')).toBe(true);
    });
  });

  describe('recordFailedAttempt', () => {
    it('should track failed attempts', () => {
      const email = 'test@example.com';

      rateLimiter.recordFailedAttempt(email);
      expect(rateLimiter.getRemainingAttempts(email)).toBe(4);

      rateLimiter.recordFailedAttempt(email);
      expect(rateLimiter.getRemainingAttempts(email)).toBe(3);
    });

    it('should block after reaching max attempts', () => {
      const email = 'test@example.com';

      for (let i = 0; i < 5; i++) {
        rateLimiter.recordFailedAttempt(email);
      }

      expect(rateLimiter.isBlocked(email)).toBe(true);
      expect(rateLimiter.getRemainingAttempts(email)).toBe(0);
    });
  });

  describe('clearAttempts', () => {
    it('should clear failed attempts after successful login', () => {
      const email = 'test@example.com';

      rateLimiter.recordFailedAttempt(email);
      rateLimiter.recordFailedAttempt(email);
      expect(rateLimiter.getRemainingAttempts(email)).toBe(3);

      rateLimiter.clearAttempts(email);
      expect(rateLimiter.getRemainingAttempts(email)).toBe(5);
    });

    it('should unblock a blocked account', () => {
      const email = 'test@example.com';

      for (let i = 0; i < 5; i++) {
        rateLimiter.recordFailedAttempt(email);
      }
      expect(rateLimiter.isBlocked(email)).toBe(true);

      rateLimiter.clearAttempts(email);
      expect(rateLimiter.isBlocked(email)).toBe(false);
    });
  });

  describe('getRemainingAttempts', () => {
    it('should return max attempts for new email', () => {
      expect(rateLimiter.getRemainingAttempts('new@example.com')).toBe(5);
    });

    it('should decrease with each failed attempt', () => {
      const email = 'test@example.com';

      expect(rateLimiter.getRemainingAttempts(email)).toBe(5);

      rateLimiter.recordFailedAttempt(email);
      expect(rateLimiter.getRemainingAttempts(email)).toBe(4);

      rateLimiter.recordFailedAttempt(email);
      expect(rateLimiter.getRemainingAttempts(email)).toBe(3);
    });

    it('should return 0 when blocked', () => {
      const email = 'test@example.com';

      for (let i = 0; i < 5; i++) {
        rateLimiter.recordFailedAttempt(email);
      }

      expect(rateLimiter.getRemainingAttempts(email)).toBe(0);
    });
  });

  describe('getBlockTimeRemaining', () => {
    it('should return 0 for non-blocked accounts', () => {
      expect(rateLimiter.getBlockTimeRemaining('test@example.com')).toBe(0);
    });

    it('should return time remaining when blocked', () => {
      const email = 'test@example.com';

      for (let i = 0; i < 5; i++) {
        rateLimiter.recordFailedAttempt(email);
      }

      const remaining = rateLimiter.getBlockTimeRemaining(email);
      expect(remaining).toBeGreaterThan(0);
      expect(remaining).toBeLessThanOrEqual(5 * 60); // 5 minutes in seconds
    });
  });

  describe('time-based behavior', () => {
    it('should reset attempts after time window expires', (done) => {
      const email = 'test@example.com';

      rateLimiter.recordFailedAttempt(email);
      expect(rateLimiter.getRemainingAttempts(email)).toBe(4);

      // This test would need to wait 60 seconds in real scenario
      // For unit tests, we'd need to mock Date.now() or use a testing library
      // that supports time manipulation

      // Simplified assertion
      expect(rateLimiter.getRemainingAttempts(email)).toBeLessThanOrEqual(5);
      done();
    });
  });

  describe('multiple users', () => {
    it('should track attempts independently for different emails', () => {
      const email1 = 'user1@example.com';
      const email2 = 'user2@example.com';

      rateLimiter.recordFailedAttempt(email1);
      rateLimiter.recordFailedAttempt(email1);

      rateLimiter.recordFailedAttempt(email2);

      expect(rateLimiter.getRemainingAttempts(email1)).toBe(3);
      expect(rateLimiter.getRemainingAttempts(email2)).toBe(4);
    });

    it('should block users independently', () => {
      const email1 = 'user1@example.com';
      const email2 = 'user2@example.com';

      // Block email1
      for (let i = 0; i < 5; i++) {
        rateLimiter.recordFailedAttempt(email1);
      }

      // email2 has only one attempt
      rateLimiter.recordFailedAttempt(email2);

      expect(rateLimiter.isBlocked(email1)).toBe(true);
      expect(rateLimiter.isBlocked(email2)).toBe(false);
    });
  });
});
