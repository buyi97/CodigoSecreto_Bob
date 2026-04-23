/**
 * Tipos relacionados con el juego
 */

/**
 * Tipo de equipo
 */
export type Team = 'red' | 'blue' | 'spectator';

/**
 * Rol del jugador
 */
export type Role = 'spymaster' | 'operative';

/**
 * Tipo de carta
 */
export type CardType = 'red' | 'blue' | 'neutral' | 'assassin';

/**
 * Carta del tablero
 */
export interface Card {
  word: string;
  type: CardType;
  revealed: boolean;
  revealedAt?: number;
  revealedBy?: string;
}

/**
 * Pista dada por un Spymaster
 */
export interface Clue {
  word: string;
  number: number;
  team: Team;
  playerId: string;
  playerName: string;
  timestamp: number;
}

/**
 * Fase del turno
 */
export type TurnPhase = 'spymaster' | 'operative';

/**
 * Estado del turno actual
 */
export interface TurnState {
  team: Team;
  phase: TurnPhase;
  currentClue?: Clue;
  remainingGuesses: number;
  startedAt: number;
  timeLimit: number;
}

/**
 * Razón del fin del juego
 */
export type GameOverReason = 
  | 'all_cards_revealed' 
  | 'assassin_revealed' 
  | 'time_expired' 
  | 'opponent_disconnected';

/**
 * Resultado del juego
 */
export interface GameResult {
  winner: Team;
  reason: GameOverReason;
  endedAt: number;
  duration: number;
}

/**
 * Estadísticas del juego
 */
export interface GameStats {
  redCardsRevealed: number;
  redCardsTotal: number;
  blueCardsRevealed: number;
  blueCardsTotal: number;
  neutralCardsRevealed: number;
  assassinRevealed: boolean;
  turnsPlayed: number;
  cluesGiven: number;
}

/**
 * Estado del juego
 */
export interface GameState {
  isActive: boolean;
  board: Card[];
  turn: TurnState | null;
  clueHistory: Clue[];
  result: GameResult | null;
  stats: GameStats;
  startedAt: number | null;
  startingTeam: Team;
}

/**
 * Jugador
 */
export interface Player {
  id: string;
  name: string;
  team: Team;
  role: Role;
  isAdmin: boolean;
  joinedAt: number;
  isConnected: boolean;
}

/**
 * Configuración del juego
 */
export interface GameConfig {
  turnTimeSeconds: number;
  firstTurnTimeSeconds: number;
  customWordBank?: string[];
  replaceDefaultWordBank: boolean;
  limitRule: boolean;
}

/**
 * Historial de partida
 */
export interface GameHistory {
  id: string;
  startedAt: number;
  endedAt: number;
  winner: 'red' | 'blue';
  reason: string;
  duration: number;
  players: string[];
}

/**
 * Sala de juego
 */
export interface Room {
  id: string;
  isPrivate: boolean;
  players: Player[];
  config: GameConfig;
  gameState: GameState;
  history: GameHistory[];
  configLocked: boolean;
  createdAt: number;
}

/**
 * Información del temporizador
 */
export interface TimerInfo {
  remainingSeconds: number;
  totalSeconds: number;
  alertLevel: 'normal' | 'warning' | 'danger';
}

// Made with Bob
