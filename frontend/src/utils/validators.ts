/**
 * Utilidades para validar datos
 */

import {
  MIN_PLAYER_NAME_LENGTH,
  MAX_PLAYER_NAME_LENGTH,
  MIN_PASSWORD_LENGTH,
  MAX_PASSWORD_LENGTH,
  MIN_CLUE_LENGTH,
  MAX_CLUE_LENGTH,
  MIN_CLUE_NUMBER,
  MAX_CLUE_NUMBER,
  MIN_TURN_TIME_SECONDS,
  MAX_TURN_TIME_SECONDS,
  MIN_FIRST_TURN_TIME_SECONDS,
  MAX_FIRST_TURN_TIME_SECONDS,
  REGEX_PATTERNS,
} from './constants';

import type { ValidationResult } from '@/types';

/**
 * Valida un nombre de jugador
 */
export function validatePlayerName(name: string): ValidationResult {
  const errors: string[] = [];
  
  if (!name || typeof name !== 'string') {
    errors.push('El nombre es requerido');
    return { valid: false, errors };
  }
  
  const trimmed = name.trim();
  
  if (trimmed.length === 0) {
    errors.push('El nombre no puede estar vacío');
  }
  
  if (trimmed.length < MIN_PLAYER_NAME_LENGTH) {
    errors.push(`El nombre debe tener al menos ${MIN_PLAYER_NAME_LENGTH} caracteres`);
  }
  
  if (trimmed.length > MAX_PLAYER_NAME_LENGTH) {
    errors.push(`El nombre no puede tener más de ${MAX_PLAYER_NAME_LENGTH} caracteres`);
  }
  
  if (!REGEX_PATTERNS.PLAYER_NAME.test(trimmed)) {
    errors.push('El nombre solo puede contener letras, números, espacios, guiones y guiones bajos');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Valida una contraseña de sala
 */
export function validatePassword(password: string): ValidationResult {
  const errors: string[] = [];
  
  if (!password || typeof password !== 'string') {
    errors.push('La contraseña es requerida');
    return { valid: false, errors };
  }
  
  if (password.length < MIN_PASSWORD_LENGTH) {
    errors.push(`La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`);
  }
  
  if (password.length > MAX_PASSWORD_LENGTH) {
    errors.push(`La contraseña no puede tener más de ${MAX_PASSWORD_LENGTH} caracteres`);
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Valida un ID de sala
 */
export function validateRoomId(roomId: string): ValidationResult {
  const errors: string[] = [];
  
  if (!roomId || typeof roomId !== 'string') {
    errors.push('El ID de sala es requerido');
    return { valid: false, errors };
  }
  
  if (!REGEX_PATTERNS.ROOM_ID.test(roomId)) {
    errors.push('El ID de sala debe ser un número de 4 dígitos');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Valida una pista
 */
export function validateClue(word: string, number: number): ValidationResult {
  const errors: string[] = [];
  
  // Validar palabra
  if (!word || typeof word !== 'string') {
    errors.push('La palabra de la pista es requerida');
  } else {
    const trimmed = word.trim();
    
    if (trimmed.length < MIN_CLUE_LENGTH) {
      errors.push(`La pista debe tener al menos ${MIN_CLUE_LENGTH} caracteres`);
    }
    
    if (trimmed.length > MAX_CLUE_LENGTH) {
      errors.push(`La pista no puede tener más de ${MAX_CLUE_LENGTH} caracteres`);
    }
    
    if (!REGEX_PATTERNS.WORD.test(trimmed.toUpperCase())) {
      errors.push('La pista solo puede contener letras, espacios y guiones');
    }
  }
  
  // Validar número
  if (typeof number !== 'number' || isNaN(number)) {
    errors.push('El número de la pista es requerido');
  } else {
    if (number < MIN_CLUE_NUMBER || number > MAX_CLUE_NUMBER) {
      errors.push(`El número debe estar entre ${MIN_CLUE_NUMBER} y ${MAX_CLUE_NUMBER}`);
    }
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Valida que una pista no esté en el tablero
 */
export function validateClueNotInBoard(clue: string, boardWords: string[]): ValidationResult {
  const errors: string[] = [];
  const normalizedClue = clue.trim().toUpperCase();
  
  const isInBoard = boardWords.some(word => word.toUpperCase() === normalizedClue);
  
  if (isInBoard) {
    errors.push('La pista no puede ser una palabra del tablero');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Valida el tiempo de turno
 */
export function validateTurnTime(seconds: number): ValidationResult {
  const errors: string[] = [];
  
  if (typeof seconds !== 'number' || isNaN(seconds)) {
    errors.push('El tiempo de turno debe ser un número');
    return { valid: false, errors };
  }
  
  if (seconds < MIN_TURN_TIME_SECONDS) {
    errors.push(`El tiempo de turno debe ser al menos ${MIN_TURN_TIME_SECONDS} segundos`);
  }
  
  if (seconds > MAX_TURN_TIME_SECONDS) {
    errors.push(`El tiempo de turno no puede ser más de ${MAX_TURN_TIME_SECONDS} segundos`);
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Valida el tiempo del primer turno
 */
export function validateFirstTurnTime(seconds: number): ValidationResult {
  const errors: string[] = [];
  
  if (typeof seconds !== 'number' || isNaN(seconds)) {
    errors.push('El tiempo del primer turno debe ser un número');
    return { valid: false, errors };
  }
  
  if (seconds < MIN_FIRST_TURN_TIME_SECONDS) {
    errors.push(`El tiempo del primer turno debe ser al menos ${MIN_FIRST_TURN_TIME_SECONDS} segundos`);
  }
  
  if (seconds > MAX_FIRST_TURN_TIME_SECONDS) {
    errors.push(`El tiempo del primer turno no puede ser más de ${MAX_FIRST_TURN_TIME_SECONDS} segundos`);
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Valida un banco de palabras personalizado
 */
export function validateCustomWordBank(words: string[]): ValidationResult {
  const errors: string[] = [];
  
  if (!Array.isArray(words)) {
    errors.push('El banco de palabras debe ser un array');
    return { valid: false, errors };
  }
  
  if (words.length === 0) {
    return { valid: true, errors: [] };
  }
  
  // Validar que todas sean strings no vacías
  const invalidWords = words.filter(word => 
    typeof word !== 'string' || word.trim().length === 0
  );
  
  if (invalidWords.length > 0) {
    errors.push('Todas las palabras deben ser texto no vacío');
  }
  
  // Validar que no haya duplicados
  const uniqueWords = new Set(words.map(w => w.trim().toUpperCase()));
  if (uniqueWords.size !== words.length) {
    errors.push('No puede haber palabras duplicadas');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Valida un email (opcional, para futuras funcionalidades)
 */
export function validateEmail(email: string): ValidationResult {
  const errors: string[] = [];
  
  if (!email || typeof email !== 'string') {
    errors.push('El email es requerido');
    return { valid: false, errors };
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    errors.push('El email no es válido');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Valida que un valor esté en un rango
 */
export function validateRange(
  value: number,
  min: number,
  max: number,
  fieldName: string = 'El valor'
): ValidationResult {
  const errors: string[] = [];
  
  if (typeof value !== 'number' || isNaN(value)) {
    errors.push(`${fieldName} debe ser un número`);
    return { valid: false, errors };
  }
  
  if (value < min) {
    errors.push(`${fieldName} debe ser al menos ${min}`);
  }
  
  if (value > max) {
    errors.push(`${fieldName} no puede ser más de ${max}`);
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Valida que un string no esté vacío
 */
export function validateNotEmpty(value: string, fieldName: string = 'Este campo'): ValidationResult {
  const errors: string[] = [];
  
  if (!value || typeof value !== 'string' || value.trim().length === 0) {
    errors.push(`${fieldName} no puede estar vacío`);
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Combina múltiples resultados de validación
 */
export function combineValidations(...validations: ValidationResult[]): ValidationResult {
  const allErrors = validations.flatMap(v => v.errors);
  
  return {
    valid: allErrors.length === 0,
    errors: allErrors,
  };
}

// Made with Bob
