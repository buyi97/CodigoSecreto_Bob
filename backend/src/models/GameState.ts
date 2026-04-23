import { Team } from './Player';

/**
 * Tipo de carta en el tablero
 */
export type CardType = 'red' | 'blue' | 'neutral' | 'assassin';

/**
 * Carta del tablero
 */
export interface Card {
  /** Palabra de la carta */
  word: string;
  
  /** Tipo/color de la carta */
  type: CardType;
  
  /** Si la carta ha sido revelada */
  revealed: boolean;
  
  /** Timestamp de cuando fue revelada (si aplica) */
  revealedAt?: number;
  
  /** ID del jugador que la reveló (si aplica) */
  revealedBy?: string;
}

/**
 * Pista dada por un Spymaster
 */
export interface Clue {
  /** Palabra de la pista */
  word: string;
  
  /** Número de cartas relacionadas */
  number: number;
  
  /** Equipo que dio la pista */
  team: Team;
  
  /** ID del jugador que dio la pista */
  playerId: string;
  
  /** Nombre del jugador que dio la pista */
  playerName: string;
  
  /** Timestamp de cuando se dio la pista */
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
  /** Equipo que tiene el turno */
  team: Team;
  
  /** Fase del turno (spymaster dando pista u operatives adivinando) */
  phase: TurnPhase;
  
  /** Pista actual (si ya fue dada) */
  currentClue?: Clue;
  
  /** Número de cartas que se pueden revelar en este turno */
  remainingGuesses: number;
  
  /** Timestamp de cuando comenzó el turno */
  startedAt: number;
  
  /** Tiempo límite del turno en segundos */
  timeLimit: number;
}

/**
 * Resultado del juego
 */
export interface GameResult {
  /** Equipo ganador */
  winner: Team;
  
  /** Razón de la victoria */
  reason: 'all_cards_revealed' | 'assassin_revealed' | 'time_expired' | 'opponent_disconnected';
  
  /** Timestamp de cuando terminó el juego */
  endedAt: number;
  
  /** Duración del juego en segundos */
  duration: number;
}

/**
 * Estadísticas del juego
 */
export interface GameStats {
  /** Cartas rojas reveladas */
  redCardsRevealed: number;
  
  /** Total de cartas rojas */
  redCardsTotal: number;
  
  /** Cartas azules reveladas */
  blueCardsRevealed: number;
  
  /** Total de cartas azules */
  blueCardsTotal: number;
  
  /** Cartas neutrales reveladas */
  neutralCardsRevealed: number;
  
  /** Si el asesino fue revelado */
  assassinRevealed: boolean;
  
  /** Número de turnos jugados */
  turnsPlayed: number;
  
  /** Número de pistas dadas */
  cluesGiven: number;
}

/**
 * Estado del juego
 */
export interface GameState {
  /** Si el juego está en progreso */
  isActive: boolean;
  
  /** Tablero de 25 cartas */
  board: Card[];
  
  /** Estado del turno actual */
  turn: TurnState | null;
  
  /** Historial de pistas */
  clueHistory: Clue[];
  
  /** Resultado del juego (si terminó) */
  result: GameResult | null;
  
  /** Estadísticas del juego */
  stats: GameStats;
  
  /** Timestamp de cuando comenzó el juego */
  startedAt: number | null;
  
  /** Equipo que comienza (tiene 9 cartas) */
  startingTeam: Team;
}

/**
 * Crea un estado de juego inicial vacío
 */
export function createInitialGameState(): GameState {
  return {
    isActive: false,
    board: [],
    turn: null,
    clueHistory: [],
    result: null,
    stats: {
      redCardsRevealed: 0,
      redCardsTotal: 0,
      blueCardsRevealed: 0,
      blueCardsTotal: 0,
      neutralCardsRevealed: 0,
      assassinRevealed: false,
      turnsPlayed: 0,
      cluesGiven: 0,
    },
    startedAt: null,
    startingTeam: 'red', // Se determinará al iniciar el juego
  };
}

/**
 * Calcula las estadísticas del juego basándose en el tablero
 */
export function calculateGameStats(board: Card[]): GameStats {
  const stats: GameStats = {
    redCardsRevealed: 0,
    redCardsTotal: 0,
    blueCardsRevealed: 0,
    blueCardsTotal: 0,
    neutralCardsRevealed: 0,
    assassinRevealed: false,
    turnsPlayed: 0,
    cluesGiven: 0,
  };
  
  for (const card of board) {
    if (card.type === 'red') {
      stats.redCardsTotal++;
      if (card.revealed) {
        stats.redCardsRevealed++;
      }
    } else if (card.type === 'blue') {
      stats.blueCardsTotal++;
      if (card.revealed) {
        stats.blueCardsRevealed++;
      }
    } else if (card.type === 'neutral' && card.revealed) {
      stats.neutralCardsRevealed++;
    } else if (card.type === 'assassin' && card.revealed) {
      stats.assassinRevealed = true;
    }
  }
  
  return stats;
}

/**
 * Verifica si un equipo ha ganado
 */
export function checkVictory(board: Card[], team: Team): boolean {
  if (team !== 'red' && team !== 'blue') {
    return false;
  }
  
  const teamCards = board.filter(card => card.type === team);
  const revealedTeamCards = teamCards.filter(card => card.revealed);
  
  return revealedTeamCards.length === teamCards.length;
}

/**
 * Verifica si el asesino fue revelado
 */
export function isAssassinRevealed(board: Card[]): boolean {
  return board.some(card => card.type === 'assassin' && card.revealed);
}

// Made with Bob
