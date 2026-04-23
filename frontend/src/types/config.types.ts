/**
 * Tipos relacionados con la configuración
 */

/**
 * Configuración de validación
 */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

/**
 * Rango de valores permitidos
 */
export interface ValueRange {
  min: number;
  max: number;
  step?: number;
}

/**
 * Configuración de timer
 */
export interface TimerConfig {
  turnTime: ValueRange;
  firstTurnTime: ValueRange;
  warningThreshold: number;
  dangerThreshold: number;
  bonusTime: number;
}

/**
 * Configuración de banco de palabras
 */
export interface WordBankConfig {
  minSize: number;
  maxSize: number;
  defaultSize: number;
  allowCustom: boolean;
}

/**
 * Configuración de sala
 */
export interface RoomConfig {
  maxPlayers: number;
  minPlayers: number;
  allowPrivate: boolean;
  passwordMinLength: number;
  passwordMaxLength: number;
}

/**
 * Configuración de jugador
 */
export interface PlayerConfig {
  nameMinLength: number;
  nameMaxLength: number;
  allowedCharacters: RegExp;
}

/**
 * Configuración completa de la aplicación
 */
export interface AppConfig {
  timer: TimerConfig;
  wordBank: WordBankConfig;
  room: RoomConfig;
  player: PlayerConfig;
  backendUrl: string;
}

/**
 * Constantes de configuración
 */
export const CONFIG_CONSTANTS = {
  TIMER: {
    TURN_TIME_MIN: 30,
    TURN_TIME_MAX: 300,
    TURN_TIME_DEFAULT: 90,
    FIRST_TURN_TIME_MIN: 30,
    FIRST_TURN_TIME_MAX: 600,
    FIRST_TURN_TIME_DEFAULT: 120,
    WARNING_THRESHOLD: 10,
    DANGER_THRESHOLD: 5,
    BONUS_TIME: 10,
  },
  WORD_BANK: {
    MIN_SIZE: 25,
    MAX_SIZE: 1000,
    DEFAULT_SIZE: 250,
  },
  ROOM: {
    MAX_PLAYERS: 8,
    MIN_PLAYERS: 2,
    PASSWORD_MIN_LENGTH: 4,
    PASSWORD_MAX_LENGTH: 20,
  },
  PLAYER: {
    NAME_MIN_LENGTH: 2,
    NAME_MAX_LENGTH: 20,
  },
} as const;

// Made with Bob
