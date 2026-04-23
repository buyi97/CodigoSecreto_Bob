/**
 * Configuración del juego
 */
export interface GameConfig {
  /** Tiempo por turno en segundos (después del primer turno) */
  turnTimeSeconds: number;
  
  /** Tiempo del primer turno en segundos */
  firstTurnTimeSeconds: number;
  
  /** Banco de palabras personalizado (opcional) */
  customWordBank?: string[];
  
  /** Si true, reemplaza el banco por defecto. Si false, agrega al banco por defecto */
  replaceDefaultWordBank: boolean;
  
  /** Regla de límite: si true, los agentes pueden revelar máximo (número de pista + 1) cartas */
  limitRule: boolean;
}

/**
 * Configuración por defecto del juego
 */
export const DEFAULT_GAME_CONFIG: GameConfig = {
  turnTimeSeconds: 90,
  firstTurnTimeSeconds: 120,
  customWordBank: undefined,
  replaceDefaultWordBank: false,
  limitRule: true,
};

/**
 * Valida la configuración del juego
 */
export function validateGameConfig(config: Partial<GameConfig>): string[] {
  const errors: string[] = [];
  
  // Validar tiempo de turno
  if (config.turnTimeSeconds !== undefined) {
    if (config.turnTimeSeconds < 30 || config.turnTimeSeconds > 300) {
      errors.push('El tiempo por turno debe estar entre 30 y 300 segundos');
    }
  }
  
  // Validar tiempo del primer turno
  if (config.firstTurnTimeSeconds !== undefined) {
    if (config.firstTurnTimeSeconds < 30 || config.firstTurnTimeSeconds > 600) {
      errors.push('El tiempo del primer turno debe estar entre 30 y 600 segundos');
    }
  }
  
  // Validar banco de palabras personalizado
  if (config.customWordBank !== undefined) {
    if (!Array.isArray(config.customWordBank)) {
      errors.push('El banco de palabras debe ser un array');
    } else if (config.customWordBank.length > 0) {
      // Validar que todas sean strings no vacías
      const invalidWords = config.customWordBank.filter(
        word => typeof word !== 'string' || word.trim().length === 0
      );
      
      if (invalidWords.length > 0) {
        errors.push('Todas las palabras deben ser strings no vacías');
      }
      
      // Validar longitud mínima si se reemplaza el banco por defecto
      if (config.replaceDefaultWordBank && config.customWordBank.length < 25) {
        errors.push('El banco de palabras personalizado debe tener al menos 25 palabras si reemplaza el banco por defecto');
      }
    }
  }
  
  return errors;
}

/**
 * Combina la configuración por defecto con la configuración personalizada
 */
export function mergeGameConfig(customConfig: Partial<GameConfig>): GameConfig {
  return {
    ...DEFAULT_GAME_CONFIG,
    ...customConfig,
  };
}

// Made with Bob
