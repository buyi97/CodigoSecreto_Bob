import { Player } from './Player';
import { GameState, createInitialGameState } from './GameState';
import { GameConfig, DEFAULT_GAME_CONFIG } from './GameConfig';

/**
 * Historial de una partida jugada en la sala
 */
export interface GameHistory {
  /** ID único de la partida */
  id: string;
  
  /** Timestamp de inicio */
  startedAt: number;
  
  /** Timestamp de finalización */
  endedAt: number;
  
  /** Equipo ganador */
  winner: 'red' | 'blue';
  
  /** Razón de la victoria */
  reason: string;
  
  /** Duración en segundos */
  duration: number;
  
  /** Jugadores que participaron */
  players: string[];
}

/**
 * Sala de juego
 */
export interface Room {
  /** ID único de la sala (4 dígitos) */
  id: string;
  
  /** Si la sala es privada (requiere contraseña) */
  isPrivate: boolean;
  
  /** Hash de la contraseña (si es privada) */
  passwordHash?: string;
  
  /** Jugadores en la sala */
  players: Map<string, Player>;
  
  /** Configuración del juego */
  config: GameConfig;
  
  /** Estado actual del juego */
  gameState: GameState;
  
  /** Historial de partidas jugadas en esta sala */
  history: GameHistory[];
  
  /** Timestamp de creación de la sala */
  createdAt: number;
  
  /** Timestamp de última actividad */
  lastActivityAt: number;
  
  /** Si la configuración está bloqueada (juego en progreso) */
  configLocked: boolean;
}

/**
 * Datos para crear una nueva sala
 */
export interface CreateRoomData {
  id: string;
  isPrivate: boolean;
  passwordHash?: string;
  adminPlayer: Player;
}

/**
 * Crea una nueva sala
 */
export function createRoom(data: CreateRoomData): Room {
  const now = Date.now();
  const players = new Map<string, Player>();
  players.set(data.adminPlayer.id, data.adminPlayer);
  
  return {
    id: data.id,
    isPrivate: data.isPrivate,
    passwordHash: data.passwordHash,
    players,
    config: { ...DEFAULT_GAME_CONFIG },
    gameState: createInitialGameState(),
    history: [],
    createdAt: now,
    lastActivityAt: now,
    configLocked: false,
  };
}

/**
 * Obtiene el jugador administrador de la sala
 */
export function getAdmin(room: Room): Player | undefined {
  for (const player of room.players.values()) {
    if (player.isAdmin) {
      return player;
    }
  }
  return undefined;
}

/**
 * Transfiere el rol de administrador a otro jugador
 */
export function transferAdmin(room: Room, newAdminId: string): boolean {
  const currentAdmin = getAdmin(room);
  const newAdmin = room.players.get(newAdminId);
  
  if (!newAdmin) {
    return false;
  }
  
  if (currentAdmin) {
    currentAdmin.isAdmin = false;
  }
  
  newAdmin.isAdmin = true;
  return true;
}

/**
 * Obtiene jugadores por equipo
 */
export function getPlayersByTeam(room: Room, team: 'red' | 'blue' | 'spectator'): Player[] {
  return Array.from(room.players.values()).filter(player => player.team === team);
}

/**
 * Obtiene el Spymaster de un equipo
 */
export function getSpymaster(room: Room, team: 'red' | 'blue'): Player | undefined {
  return Array.from(room.players.values()).find(
    player => player.team === team && player.role === 'spymaster'
  );
}

/**
 * Obtiene los Operatives de un equipo
 */
export function getOperatives(room: Room, team: 'red' | 'blue'): Player[] {
  return Array.from(room.players.values()).filter(
    player => player.team === team && player.role === 'operative'
  );
}

/**
 * Verifica si la sala está lista para iniciar el juego
 */
export function isRoomReadyToStart(room: Room): { ready: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Verificar que hay al menos un jugador en cada equipo
  const redPlayers = getPlayersByTeam(room, 'red');
  const bluePlayers = getPlayersByTeam(room, 'blue');
  
  if (redPlayers.length === 0) {
    errors.push('El equipo rojo debe tener al menos un jugador');
  }
  
  if (bluePlayers.length === 0) {
    errors.push('El equipo azul debe tener al menos un jugador');
  }
  
  // Verificar que cada equipo tiene un Spymaster
  const redSpymaster = getSpymaster(room, 'red');
  const blueSpymaster = getSpymaster(room, 'blue');
  
  if (!redSpymaster) {
    errors.push('El equipo rojo debe tener un Spymaster');
  }
  
  if (!blueSpymaster) {
    errors.push('El equipo azul debe tener un Spymaster');
  }
  
  // Verificar que hay suficientes palabras disponibles
  // Esta validación se hará en el servicio de juego
  
  return {
    ready: errors.length === 0,
    errors,
  };
}

/**
 * Verifica si la sala está vacía
 */
export function isRoomEmpty(room: Room): boolean {
  return room.players.size === 0;
}

/**
 * Verifica si la sala está llena
 */
export function isRoomFull(room: Room, maxPlayers: number = 8): boolean {
  return room.players.size >= maxPlayers;
}

/**
 * Actualiza el timestamp de última actividad
 */
export function updateLastActivity(room: Room): void {
  room.lastActivityAt = Date.now();
}

/**
 * Añade una partida al historial
 */
export function addGameToHistory(room: Room, history: GameHistory): void {
  room.history.push(history);
  
  // Mantener solo las últimas 10 partidas
  if (room.history.length > 10) {
    room.history.shift();
  }
}

/**
 * Resetea el estado del juego manteniendo la configuración
 */
export function resetGameState(room: Room): void {
  room.gameState = createInitialGameState();
  room.configLocked = false;
}

/**
 * Cuenta jugadores conectados
 */
export function countConnectedPlayers(room: Room): number {
  return Array.from(room.players.values()).filter(player => player.isConnected).length;
}

// Made with Bob
