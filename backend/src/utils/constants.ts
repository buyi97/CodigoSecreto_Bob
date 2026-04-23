/**
 * Constantes del juego Código Secreto
 */

// ============================================================================
// CONFIGURACIÓN DE SALAS
// ============================================================================

/** Número máximo de jugadores por sala */
export const MAX_PLAYERS_PER_ROOM = 8;

/** Número mínimo de jugadores para iniciar una partida */
export const MIN_PLAYERS_TO_START = 2;

/** Rango de IDs de sala (4 dígitos) */
export const ROOM_ID_MIN = 1000;
export const ROOM_ID_MAX = 9999;

/** Tiempo de espera antes de eliminar una sala inactiva (10 minutos) */
export const ROOM_CLEANUP_DELAY_MS = 600_000;

/** Tiempo de espera para reconexión de un jugador (30 segundos) */
export const RECONNECT_TIMEOUT_MS = 30_000;

// ============================================================================
// CONFIGURACIÓN DEL TABLERO
// ============================================================================

/** Número total de cartas en el tablero */
export const BOARD_SIZE = 25;

/** Número de cartas del equipo que comienza (tiene ventaja) */
export const STARTING_TEAM_CARDS = 9;

/** Número de cartas del equipo que no comienza */
export const NON_STARTING_TEAM_CARDS = 8;

/** Número de cartas neutrales */
export const NEUTRAL_CARDS = 7;

/** Número de cartas asesinas */
export const ASSASSIN_CARDS = 1;

// ============================================================================
// CONFIGURACIÓN DE TIEMPO
// ============================================================================

/** Tiempo por defecto por turno en segundos */
export const DEFAULT_TURN_TIME_SECONDS = 90;

/** Tiempo por defecto del primer turno en segundos */
export const DEFAULT_FIRST_TURN_TIME_SECONDS = 120;

/** Tiempo mínimo permitido por turno en segundos */
export const MIN_TURN_TIME_SECONDS = 30;

/** Tiempo máximo permitido por turno en segundos */
export const MAX_TURN_TIME_SECONDS = 300;

/** Tiempo mínimo permitido para el primer turno en segundos */
export const MIN_FIRST_TURN_TIME_SECONDS = 30;

/** Tiempo máximo permitido para el primer turno en segundos */
export const MAX_FIRST_TURN_TIME_SECONDS = 600;

/** Segundos de advertencia cuando queda poco tiempo */
export const TIMER_WARNING_SECONDS = 10;

/** Segundos de peligro cuando queda muy poco tiempo */
export const TIMER_DANGER_SECONDS = 5;

/** Segundos de ultimátum (últimos segundos) */
export const TIMER_ULTIMATUM_SECONDS = 5;

/** Bonus de tiempo al revelar una carta correcta (segundos) */
export const TIMER_BONUS_ON_CORRECT = 10;

// ============================================================================
// CONFIGURACIÓN DE PALABRAS
// ============================================================================

/** Tamaño mínimo del banco de palabras */
export const MIN_WORD_BANK_SIZE = 25;

/** Tamaño por defecto del banco de palabras */
export const DEFAULT_WORD_BANK_SIZE = 250;

/** Longitud mínima de una palabra */
export const MIN_WORD_LENGTH = 2;

/** Longitud máxima de una palabra */
export const MAX_WORD_LENGTH = 20;

/** Longitud mínima de una pista */
export const MIN_CLUE_LENGTH = 2;

/** Longitud máxima de una pista */
export const MAX_CLUE_LENGTH = 30;

/** Número mínimo en una pista */
export const MIN_CLUE_NUMBER = 0;

/** Número máximo en una pista */
export const MAX_CLUE_NUMBER = 9;

// ============================================================================
// CONFIGURACIÓN DE JUGADORES
// ============================================================================

/** Longitud mínima del nombre de jugador */
export const MIN_PLAYER_NAME_LENGTH = 2;

/** Longitud máxima del nombre de jugador */
export const MAX_PLAYER_NAME_LENGTH = 20;

/** Longitud mínima de la contraseña de sala */
export const MIN_PASSWORD_LENGTH = 4;

/** Longitud máxima de la contraseña de sala */
export const MAX_PASSWORD_LENGTH = 20;

/** Número de rondas de bcrypt para hashear contraseñas */
export const BCRYPT_SALT_ROUNDS = 10;

// ============================================================================
// CONFIGURACIÓN DE RECONEXIÓN
// ============================================================================

/** Tiempo máximo de espera para reconexión (milisegundos) */
export const MAX_RECONNECT_WAIT_MS = 30_000;

/** Delay inicial para reintentos de reconexión (milisegundos) */
export const RECONNECT_INITIAL_DELAY_MS = 1000;

/** Delay máximo para reintentos de reconexión (milisegundos) */
export const RECONNECT_MAX_DELAY_MS = 10_000;

/** Factor de multiplicación para backoff exponencial */
export const RECONNECT_BACKOFF_FACTOR = 1.5;

/** Número máximo de intentos de reconexión */
export const MAX_RECONNECT_ATTEMPTS = 5;

// ============================================================================
// MENSAJES DE ERROR
// ============================================================================

export const ERROR_MESSAGES = {
  // Sala
  ROOM_NOT_FOUND: 'Sala no encontrada',
  ROOM_FULL: 'La sala está llena',
  ROOM_ALREADY_EXISTS: 'Ya existe una sala con ese ID',
  INVALID_ROOM_ID: 'ID de sala inválido',
  ROOM_PASSWORD_REQUIRED: 'Esta sala requiere contraseña',
  ROOM_PASSWORD_INCORRECT: 'Contraseña incorrecta',
  
  // Jugador
  PLAYER_NOT_FOUND: 'Jugador no encontrado',
  PLAYER_NAME_INVALID: 'Nombre de jugador inválido',
  PLAYER_NAME_TOO_SHORT: `El nombre debe tener al menos ${MIN_PLAYER_NAME_LENGTH} caracteres`,
  PLAYER_NAME_TOO_LONG: `El nombre no puede tener más de ${MAX_PLAYER_NAME_LENGTH} caracteres`,
  PLAYER_ALREADY_IN_ROOM: 'Ya estás en esta sala',
  PLAYER_NOT_ADMIN: 'Solo el administrador puede realizar esta acción',
  
  // Juego
  GAME_ALREADY_STARTED: 'El juego ya ha comenzado',
  GAME_NOT_STARTED: 'El juego no ha comenzado',
  GAME_NOT_READY: 'El juego no está listo para comenzar',
  INVALID_TEAM_SETUP: 'Configuración de equipos inválida',
  NOT_YOUR_TURN: 'No es tu turno',
  INVALID_PHASE: 'Fase de juego inválida',
  
  // Pista
  CLUE_WORD_IN_BOARD: 'La pista no puede ser una palabra del tablero',
  CLUE_TOO_SHORT: `La pista debe tener al menos ${MIN_CLUE_LENGTH} caracteres`,
  CLUE_TOO_LONG: `La pista no puede tener más de ${MAX_CLUE_LENGTH} caracteres`,
  CLUE_NUMBER_INVALID: `El número debe estar entre ${MIN_CLUE_NUMBER} y ${MAX_CLUE_NUMBER}`,
  
  // Carta
  CARD_NOT_FOUND: 'Carta no encontrada',
  CARD_ALREADY_REVEALED: 'Esta carta ya fue revelada',
  
  // Configuración
  CONFIG_LOCKED: 'La configuración está bloqueada durante el juego',
  INVALID_CONFIG: 'Configuración inválida',
  
  // Banco de palabras
  WORD_BANK_TOO_SMALL: `El banco de palabras debe tener al menos ${MIN_WORD_BANK_SIZE} palabras`,
  INSUFFICIENT_WORDS: 'No hay suficientes palabras disponibles para generar el tablero',
  
  // General
  INTERNAL_ERROR: 'Error interno del servidor',
  INVALID_REQUEST: 'Solicitud inválida',
  UNAUTHORIZED: 'No autorizado',
} as const;

// ============================================================================
// EVENTOS DE SOCKET.IO
// ============================================================================

export const SOCKET_EVENTS = {
  // Conexión
  CONNECTION: 'connection',
  DISCONNECT: 'disconnect',
  RECONNECT: 'reconnect',
  
  // Sala
  CREATE_ROOM: 'room:create',
  JOIN_ROOM: 'room:join',
  LEAVE_ROOM: 'room:leave',
  ROOM_CREATED: 'room:created',
  ROOM_JOINED: 'room:joined',
  ROOM_LEFT: 'room:left',
  ROOM_UPDATED: 'room:updated',
  PLAYER_JOINED: 'player:joined',
  PLAYER_LEFT: 'player:left',
  PLAYER_RECONNECTED: 'player:reconnected',
  PLAYER_DISCONNECTED: 'player:disconnected',
  
  // Configuración
  UPDATE_CONFIG: 'config:update',
  CONFIG_UPDATED: 'config:updated',
  ASSIGN_TEAM: 'team:assign',
  TEAM_ASSIGNED: 'team:assigned',
  ASSIGN_ROLE: 'role:assign',
  ROLE_ASSIGNED: 'role:assigned',
  CONFIG_LOCKED: 'config:locked',
  CONFIG_UNLOCKED: 'config:unlocked',
  
  // Juego
  START_GAME: 'game:start',
  GAME_STARTED: 'game:started',
  SUBMIT_CLUE: 'clue:submit',
  CLUE_SUBMITTED: 'clue:submitted',
  REVEAL_CARD: 'card:reveal',
  CARD_REVEALED: 'card:revealed',
  TURN_CHANGED: 'turn:changed',
  GAME_OVER: 'game:over',
  RETURN_TO_LOBBY: 'lobby:return',
  
  // Timer
  TIMER_TICK: 'timer:tick',
  TIMER_WARNING: 'timer:warning',
  TIMER_DANGER: 'timer:danger',
  TIMER_EXPIRED: 'timer:expired',
  
  // Errores
  ERROR: 'error',
} as const;

// ============================================================================
// TIPOS DE EXPORTACIÓN
// ============================================================================

export type SocketEvent = typeof SOCKET_EVENTS[keyof typeof SOCKET_EVENTS];
export type ErrorMessage = typeof ERROR_MESSAGES[keyof typeof ERROR_MESSAGES];

// Made with Bob
