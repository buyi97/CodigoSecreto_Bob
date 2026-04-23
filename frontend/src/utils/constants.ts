/**
 * Constantes del frontend
 */

// ============================================================================
// CONFIGURACIÓN DE LA APLICACIÓN
// ============================================================================

/**
 * URL del backend desde variables de entorno
 */
export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

// ============================================================================
// CONFIGURACIÓN DE SALA
// ============================================================================

export const MAX_PLAYERS_PER_ROOM = 8;
export const MIN_PLAYERS_TO_START = 2;

// ============================================================================
// CONFIGURACIÓN DEL TABLERO
// ============================================================================

export const BOARD_SIZE = 25;
export const BOARD_COLUMNS = 5;
export const BOARD_ROWS = 5;

// ============================================================================
// CONFIGURACIÓN DE TIEMPO
// ============================================================================

export const DEFAULT_TURN_TIME_SECONDS = 90;
export const DEFAULT_FIRST_TURN_TIME_SECONDS = 120;
export const MIN_TURN_TIME_SECONDS = 30;
export const MAX_TURN_TIME_SECONDS = 300;
export const MIN_FIRST_TURN_TIME_SECONDS = 30;
export const MAX_FIRST_TURN_TIME_SECONDS = 600;

export const TIMER_WARNING_SECONDS = 10;
export const TIMER_DANGER_SECONDS = 5;
export const TIMER_BONUS_ON_CORRECT = 10;

// ============================================================================
// CONFIGURACIÓN DE PALABRAS
// ============================================================================

export const MIN_WORD_BANK_SIZE = 25;
export const DEFAULT_WORD_BANK_SIZE = 250;
export const MIN_WORD_LENGTH = 2;
export const MAX_WORD_LENGTH = 20;
export const MIN_CLUE_LENGTH = 2;
export const MAX_CLUE_LENGTH = 30;
export const MIN_CLUE_NUMBER = 0;
export const MAX_CLUE_NUMBER = 9;

// ============================================================================
// CONFIGURACIÓN DE JUGADORES
// ============================================================================

export const MIN_PLAYER_NAME_LENGTH = 2;
export const MAX_PLAYER_NAME_LENGTH = 20;
export const MIN_PASSWORD_LENGTH = 4;
export const MAX_PASSWORD_LENGTH = 20;

// ============================================================================
// CONFIGURACIÓN DE RECONEXIÓN
// ============================================================================

export const RECONNECT_TIMEOUT_MS = 30_000;
export const RECONNECT_INITIAL_DELAY_MS = 1000;
export const RECONNECT_MAX_DELAY_MS = 10_000;
export const RECONNECT_BACKOFF_FACTOR = 1.5;
export const MAX_RECONNECT_ATTEMPTS = 5;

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
// MENSAJES DE ERROR
// ============================================================================

export const ERROR_MESSAGES = {
  // Conexión
  CONNECTION_FAILED: 'Error al conectar con el servidor',
  CONNECTION_LOST: 'Se perdió la conexión con el servidor',
  RECONNECTING: 'Reconectando...',
  
  // Sala
  ROOM_NOT_FOUND: 'Sala no encontrada',
  ROOM_FULL: 'La sala está llena',
  ROOM_PASSWORD_REQUIRED: 'Esta sala requiere contraseña',
  ROOM_PASSWORD_INCORRECT: 'Contraseña incorrecta',
  
  // Jugador
  PLAYER_NAME_INVALID: 'Nombre de jugador inválido',
  PLAYER_NAME_TOO_SHORT: `El nombre debe tener al menos ${MIN_PLAYER_NAME_LENGTH} caracteres`,
  PLAYER_NAME_TOO_LONG: `El nombre no puede tener más de ${MAX_PLAYER_NAME_LENGTH} caracteres`,
  
  // Juego
  GAME_NOT_READY: 'El juego no está listo para comenzar',
  NOT_YOUR_TURN: 'No es tu turno',
  INVALID_CLUE: 'Pista inválida',
  CARD_ALREADY_REVEALED: 'Esta carta ya fue revelada',
  
  // General
  UNKNOWN_ERROR: 'Error desconocido',
  NETWORK_ERROR: 'Error de red',
} as const;

// ============================================================================
// MENSAJES DE ÉXITO
// ============================================================================

export const SUCCESS_MESSAGES = {
  ROOM_CREATED: 'Sala creada exitosamente',
  ROOM_JOINED: 'Te uniste a la sala',
  GAME_STARTED: 'Partida iniciada',
  CLUE_SUBMITTED: 'Pista enviada',
  CARD_REVEALED: 'Carta revelada',
} as const;

// ============================================================================
// TEXTOS DE LA UI
// ============================================================================

export const UI_TEXTS = {
  // Equipos
  TEAM_RED: 'Equipo Rojo',
  TEAM_BLUE: 'Equipo Azul',
  SPECTATOR: 'Espectador',
  
  // Roles
  SPYMASTER: 'Líder',
  OPERATIVE: 'Agente',
  
  // Estados del juego
  WAITING: 'Esperando...',
  YOUR_TURN: 'Tu turno',
  OPPONENT_TURN: 'Turno del oponente',
  GAME_OVER: 'Partida terminada',
  
  // Acciones
  CREATE_ROOM: 'Crear Sala',
  JOIN_ROOM: 'Unirse a Sala',
  START_GAME: 'Iniciar Partida',
  SUBMIT_CLUE: 'Enviar Pista',
  REVEAL_CARD: 'Revelar Carta',
  RETURN_TO_LOBBY: 'Volver al Lobby',
  LEAVE_ROOM: 'Salir de la Sala',
  
  // Configuración
  GAME_CONFIG: 'Configuración del Juego',
  TIMER_CONFIG: 'Configuración de Tiempo',
  WORD_BANK_CONFIG: 'Banco de Palabras',
  TEAM_ASSIGNMENT: 'Asignación de Equipos',
} as const;

// ============================================================================
// COLORES DE EQUIPOS
// ============================================================================

export const TEAM_COLORS = {
  red: {
    primary: '#DC2626',
    light: '#FCA5A5',
    dark: '#991B1B',
  },
  blue: {
    primary: '#2563EB',
    light: '#93C5FD',
    dark: '#1E40AF',
  },
  neutral: {
    primary: '#9CA3AF',
    light: '#D1D5DB',
    dark: '#6B7280',
  },
  assassin: {
    primary: '#111827',
    light: '#374151',
    dark: '#000000',
  },
} as const;

// ============================================================================
// BREAKPOINTS RESPONSIVE
// ============================================================================

export const BREAKPOINTS = {
  mobile: 0,
  tablet: 768,
  desktop: 1024,
} as const;

// ============================================================================
// DURACIONES DE ANIMACIÓN
// ============================================================================

export const ANIMATION_DURATION = {
  fast: 150,
  normal: 250,
  slow: 350,
  cardReveal: 600,
} as const;

// ============================================================================
// Z-INDEX
// ============================================================================

export const Z_INDEX = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const;

// ============================================================================
// STORAGE KEYS
// ============================================================================

export const STORAGE_KEYS = {
  THEME: 'codigo-secreto-theme',
  PLAYER_NAME: 'codigo-secreto-player-name',
  SOUND_ENABLED: 'codigo-secreto-sound',
  NOTIFICATIONS_ENABLED: 'codigo-secreto-notifications',
  ACCESSIBILITY: 'codigo-secreto-accessibility',
} as const;

// ============================================================================
// REGEX PATTERNS
// ============================================================================

export const REGEX_PATTERNS = {
  PLAYER_NAME: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s\-_]+$/,
  ROOM_ID: /^\d{4}$/,
  WORD: /^[A-ZÁÉÍÓÚÑ\s\-]+$/,
} as const;

// ============================================================================
// TIPOS DE EXPORTACIÓN
// ============================================================================

export type SocketEvent = typeof SOCKET_EVENTS[keyof typeof SOCKET_EVENTS];
export type ErrorMessage = typeof ERROR_MESSAGES[keyof typeof ERROR_MESSAGES];
export type SuccessMessage = typeof SUCCESS_MESSAGES[keyof typeof SUCCESS_MESSAGES];
export type UIText = typeof UI_TEXTS[keyof typeof UI_TEXTS];

// Made with Bob
