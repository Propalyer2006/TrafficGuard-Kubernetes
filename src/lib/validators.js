import { z } from 'zod';

/**
 * Vehicle number validation schema
 * Supports Indian vehicle number formats: XX 00 XX 0000 or XX00XX0000
 */
export const vehicleNumberSchema = z.string()
  .min(4, 'Vehicle number is too short')
  .max(15, 'Vehicle number is too long')
  .regex(
    /^[A-Z]{2}\s?\d{1,2}\s?[A-Z]{0,3}\s?\d{1,4}$/i,
    'Invalid vehicle number format. Use format: DL 01 AB 1234'
  )
  .transform(val => val.toUpperCase().replace(/\s+/g, ' ').trim());

/**
 * Validate and format a vehicle number
 * @param {string} number - The vehicle number to validate
 * @returns {string|null} The formatted vehicle number or null if invalid
 */
export const validateVehicleNumber = (number) => {
  try {
    return vehicleNumberSchema.parse(number);
  } catch (error) {
    return null;
  }
};

/**
 * Sanitize search query to prevent ILIKE injection
 * Escapes special characters that have meaning in LIKE/ILIKE patterns
 * @param {string} query - The search query to sanitize
 * @returns {string} The sanitized query
 */
export const sanitizeSearchQuery = (query) => {
  if (!query) return '';
  // Escape special ILIKE/LIKE characters: % and _
  // Also trim and limit length
  return query
    .replace(/[%_\\]/g, '\\$&')
    .trim()
    .slice(0, 50);
};

/**
 * Password validation with strength requirements
 */
export const passwordSchema = z.string()
  .min(8, 'Password must be at least 8 characters');

// Common weak passwords to reject
const commonPasswords = [
  'password', '12345678', 'qwerty123', 'password1', 'admin123',
  'letmein', 'welcome', 'monkey', 'dragon', 'master', 'abc12345',
  '11111111', '00000000', 'password123', 'qwertyui'
];

/**
 * Validate password strength
 * @param {string} password - The password to validate
 * @returns {{ valid: boolean, message: string }} Validation result
 */
export const validatePassword = (password) => {
  if (!password) {
    return { valid: false, message: 'Password is required' };
  }
  
  if (password.length < 8) {
    return { valid: false, message: 'Password must be at least 8 characters' };
  }
  
  // Check for common passwords
  if (commonPasswords.includes(password.toLowerCase())) {
    return { valid: false, message: 'This password is too common. Please choose a stronger password.' };
  }
  
  // Check for complexity (at least 3 of 4 criteria)
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>_\-+=\[\]\\;'/`~]/.test(password);
  
  const complexity = [hasUpperCase, hasLowerCase, hasNumbers, hasSpecial].filter(Boolean).length;
  
  if (complexity < 2) {
    return { 
      valid: false, 
      message: 'Password must contain at least 2 of: uppercase letters, lowercase letters, numbers, or special characters' 
    };
  }
  
  return { valid: true, message: '' };
};

/**
 * Calculate password strength score (0-100)
 * @param {string} password - The password to check
 * @returns {number} Strength score from 0 to 100
 */
export const calculatePasswordStrength = (password) => {
  if (!password) return 0;
  
  let score = 0;
  
  // Length points (up to 30)
  score += Math.min(password.length * 3, 30);
  
  // Character variety points
  if (/[a-z]/.test(password)) score += 10;
  if (/[A-Z]/.test(password)) score += 15;
  if (/\d/.test(password)) score += 15;
  if (/[!@#$%^&*(),.?":{}|<>_\-+=\[\]\\;'/`~]/.test(password)) score += 20;
  
  // Variety bonus
  const uniqueChars = new Set(password).size;
  score += Math.min(uniqueChars, 10);
  
  return Math.min(score, 100);
};
