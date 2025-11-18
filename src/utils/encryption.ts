/**
 * Simple encryption/decryption utility for client-side token storage
 * Note: This provides basic obfuscation. For production, consider using
 * more secure methods or server-side token management.
 */

// Use environment variable if available, otherwise fallback to default
// In production, always set VITE_ENCRYPTION_KEY in your .env file
const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY || 'eco-swift-secret-key-2024';

/**
 * Encrypts a string using simple XOR cipher
 */
export function encrypt(text: string): string {
  try {
    let result = '';
    for (let i = 0; i < text.length; i++) {
      const charCode = text.charCodeAt(i) ^ ENCRYPTION_KEY.charCodeAt(i % ENCRYPTION_KEY.length);
      result += String.fromCharCode(charCode);
    }
    // Convert to base64 for safe storage
    return btoa(result);
  } catch (error) {
    return text; // Return original if encryption fails
  }
}

/**
 * Decrypts a string that was encrypted with the encrypt function
 */
export function decrypt(encryptedText: string): string {
  try {
    // Decode from base64
    const decoded = atob(encryptedText);
    let result = '';
    for (let i = 0; i < decoded.length; i++) {
      const charCode = decoded.charCodeAt(i) ^ ENCRYPTION_KEY.charCodeAt(i % ENCRYPTION_KEY.length);
      result += String.fromCharCode(charCode);
    }
    return result;
  } catch (error) {
    return encryptedText; // Return original if decryption fails
  }
}

/**
 * Encrypts an object by stringifying and encrypting
 */
export function encryptObject<T>(obj: T): string {
  try {
    const jsonString = JSON.stringify(obj);
    return encrypt(jsonString);
  } catch (error) {
    throw error;
  }
}

/**
 * Decrypts and parses an encrypted object
 */
export function decryptObject<T>(encryptedString: string): T {
  try {
    const decrypted = decrypt(encryptedString);
    return JSON.parse(decrypted) as T;
  } catch (error) {
    throw error;
  }
}

