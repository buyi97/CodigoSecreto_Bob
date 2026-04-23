/**
 * Tipos relacionados con Socket.io
 */

import type { Room, Player, GameState, Clue, Card, TurnState, GameResult, GameConfig } from './game.types';

/**
 * Eventos que el cliente puede emitir al servidor
 */
export interface ClientToServerEvents {
  // Sala
  'room:create': (data: { playerName: string; isPrivate: boolean; password?: string }) => void;
  'room:join': (data: { roomId: string; playerName: string; password?: string }) => void;
  'room:leave': () => void;
  
  // Configuración
  'config:update': (data: { config: Partial<GameConfig> }) => void;
  'team:assign': (data: { playerId: string; team: 'red' | 'blue' | 'spectator' }) => void;
  'role:assign': (data: { playerId: string; role: 'spymaster' | 'operative' }) => void;
  
  // Juego
  'game:start': () => void;
  'clue:submit': (data: { word: string; number: number }) => void;
  'card:reveal': (data: { word: string }) => void;
  'lobby:return': () => void;
}

/**
 * Eventos que el servidor puede emitir al cliente
 */
export interface ServerToClientEvents {
  // Sala
  'room:created': (data: { room: Room; player: Player }) => void;
  'room:joined': (data: { room: Room; player: Player }) => void;
  'room:left': (data: { playerId: string; playerName: string }) => void;
  'room:updated': (data: { room: Room }) => void;
  'player:joined': (data: { player: Player }) => void;
  'player:left': (data: { playerId: string; playerName: string }) => void;
  'player:reconnected': (data: { player: Player }) => void;
  'player:disconnected': (data: { playerId: string; playerName: string }) => void;
  
  // Configuración
  'config:updated': (data: { config: GameConfig }) => void;
  'team:assigned': (data: { player: Player }) => void;
  'role:assigned': (data: { player: Player }) => void;
  'config:locked': () => void;
  'config:unlocked': (data: { room: Room }) => void;
  
  // Juego
  'game:started': (data: { gameState: GameState }) => void;
  'clue:submitted': (data: { clue: Clue; turn: TurnState }) => void;
  'card:revealed': (data: { card: Card; stats: GameState['stats'] }) => void;
  'turn:changed': (data: { turn: TurnState }) => void;
  'game:over': (data: { result: GameResult; board: Card[] }) => void;
  
  // Timer
  'timer:tick': (data: { remainingSeconds: number; alertLevel: 'normal' | 'warning' | 'danger' }) => void;
  'timer:warning': (data: { remainingSeconds: number }) => void;
  'timer:danger': (data: { remainingSeconds: number }) => void;
  'timer:expired': () => void;
  
  // Errores
  'error': (data: { message: string }) => void;
}

/**
 * Estado de conexión del socket
 */
export type SocketConnectionState = 
  | 'disconnected' 
  | 'connecting' 
  | 'connected' 
  | 'reconnecting' 
  | 'error';

/**
 * Información de conexión del socket
 */
export interface SocketConnectionInfo {
  state: SocketConnectionState;
  isConnected: boolean;
  reconnectAttempts: number;
  lastError?: string;
}

/**
 * Opciones de reconexión
 */
export interface ReconnectionOptions {
  enabled: boolean;
  maxAttempts: number;
  initialDelay: number;
  maxDelay: number;
  backoffFactor: number;
}

// Made with Bob
