/**
 * Error handling utilities to prevent information leakage
 */

// Map known error codes to safe user-facing messages
const errorMap = {
  '23505': 'This record already exists.',
  '23503': 'Cannot complete operation due to related data.',
  '23502': 'Required information is missing.',
  '42501': 'You do not have permission to perform this action.',
  'PGRST301': 'Permission denied.',
  'PGRST116': 'The requested resource was not found.',
  '42P01': 'Unable to process your request.',
  '22P02': 'Invalid data format provided.',
};

/**
 * Sanitize error messages to prevent exposing sensitive information
 * @param {Error|object} error - The error object from API/database
 * @returns {string} A safe, user-friendly error message
 */
export const sanitizeError = (error) => {
  // Log full error for debugging only in development
  if (import.meta.env.DEV) {
    console.error('[Error Details]:', {
      message: error?.message,
      code: error?.code,
      details: error?.details,
      hint: error?.hint,
    });
  }
  
  // Check for known error codes
  if (error?.code && errorMap[error.code]) {
    return errorMap[error.code];
  }
  
  // Return generic message for unknown errors
  return 'An unexpected error occurred. Please try again.';
};

/**
 * Get a safe error message for specific operations
 * @param {string} operation - The type of operation (e.g., 'submit', 'search', 'payment')
 * @returns {string} A safe error message for the operation
 */
export const getOperationErrorMessage = (operation) => {
  const messages = {
    submit: 'Failed to submit. Please try again.',
    search: 'Failed to search. Please try again.',
    payment: 'Failed to process payment. Please try again.',
    upload: 'Failed to upload file. Please try again.',
    fetch: 'Failed to load data. Please try again.',
  };
  
  return messages[operation] || 'An unexpected error occurred. Please try again.';
};
