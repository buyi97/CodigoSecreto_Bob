import bcrypt from 'bcrypt';
import { BCRYPT_SALT_ROUNDS } from './constants';

/**
 * Hashea una contraseña usando bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  try {
    const hash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
    return hash;
  } catch (error) {
    throw new Error('Error al hashear la contraseña');
  }
}

/**
 * Verifica si una contraseña coincide con un hash
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  try {
    const isMatch = await bcrypt.compare(password, hash);
    return isMatch;
  } catch (error) {
    throw new Error('Error al verificar la contraseña');
  }
}

/**
 * Valida que una contraseña cumpla con los requisitos mínimos
 */
export function validatePassword(password: string): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  
  if (!password || typeof password !== 'string') {
    errors.push('La contraseña es requerida');
    return { valid: false, errors };
  }
  
  if (password.length < 4) {
    errors.push('La contraseña debe tener al menos 4 caracteres');
  }
  
  if (password.length > 20) {
    errors.push('La contraseña no puede tener más de 20 caracteres');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Genera un hash síncrono (útil para testing, no recomendado en producción)
 */
export function hashPasswordSync(password: string): string {
  try {
    const hash = bcrypt.hashSync(password, BCRYPT_SALT_ROUNDS);
    return hash;
  } catch (error) {
    throw new Error('Error al hashear la contraseña');
  }
}

/**
 * Verifica una contraseña de forma síncrona (útil para testing)
 */
export function verifyPasswordSync(password: string, hash: string): boolean {
  try {
    const isMatch = bcrypt.compareSync(password, hash);
    return isMatch;
  } catch (error) {
    throw new Error('Error al verificar la contraseña');
  }
}

// Made with Bob
