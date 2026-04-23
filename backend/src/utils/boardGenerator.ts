import { Card, CardType } from '../models/GameState';
import { Team } from '../models/Player';
import {
  BOARD_SIZE,
  STARTING_TEAM_CARDS,
  NON_STARTING_TEAM_CARDS,
  NEUTRAL_CARDS,
  ASSASSIN_CARDS,
} from './constants';

/**
 * Configuración para generar un tablero
 */
export interface BoardGenerationConfig {
  /** Palabras a usar en el tablero */
  words: string[];
  
  /** Equipo que comienza (tiene más cartas) */
  startingTeam: Team;
}

/**
 * Resultado de la generación del tablero
 */
export interface BoardGenerationResult {
  /** Tablero generado */
  board: Card[];
  
  /** Equipo que comienza */
  startingTeam: Team;
  
  /** Distribución de cartas */
  distribution: {
    red: number;
    blue: number;
    neutral: number;
    assassin: number;
  };
}

/**
 * Genera un tablero de juego
 */
export function generateBoard(config: BoardGenerationConfig): BoardGenerationResult {
  // Validar que hay suficientes palabras
  if (config.words.length < BOARD_SIZE) {
    throw new Error(
      `Se requieren al menos ${BOARD_SIZE} palabras para generar el tablero. Disponibles: ${config.words.length}`
    );
  }
  
  // Validar equipo inicial
  if (config.startingTeam !== 'red' && config.startingTeam !== 'blue') {
    throw new Error('El equipo inicial debe ser "red" o "blue"');
  }
  
  // Seleccionar 25 palabras aleatorias
  const selectedWords = selectRandomWords(config.words, BOARD_SIZE);
  
  // Crear distribución de tipos de cartas
  const cardTypes = createCardTypeDistribution(config.startingTeam);
  
  // Mezclar los tipos
  const shuffledTypes = shuffleArray(cardTypes);
  
  // Crear el tablero combinando palabras y tipos
  const board: Card[] = selectedWords.map((word, index) => ({
    word,
    type: shuffledTypes[index]!,
    revealed: false,
  }));
  
  // Calcular distribución
  const distribution = calculateDistribution(board);
  
  return {
    board,
    startingTeam: config.startingTeam,
    distribution,
  };
}

/**
 * Selecciona palabras aleatorias sin repetición
 */
function selectRandomWords(words: string[], count: number): string[] {
  const shuffled = shuffleArray([...words]);
  return shuffled.slice(0, count);
}

/**
 * Crea la distribución de tipos de cartas según el equipo inicial
 */
function createCardTypeDistribution(startingTeam: Team): CardType[] {
  const types: CardType[] = [];
  
  // Determinar qué equipo tiene más cartas
  const majorityTeam = startingTeam as CardType;
  const minorityTeam = (startingTeam === 'red' ? 'blue' : 'red') as CardType;
  
  // Agregar cartas del equipo mayoritario (9 cartas)
  for (let i = 0; i < STARTING_TEAM_CARDS; i++) {
    types.push(majorityTeam);
  }
  
  // Agregar cartas del equipo minoritario (8 cartas)
  for (let i = 0; i < NON_STARTING_TEAM_CARDS; i++) {
    types.push(minorityTeam);
  }
  
  // Agregar cartas neutrales (7 cartas)
  for (let i = 0; i < NEUTRAL_CARDS; i++) {
    types.push('neutral');
  }
  
  // Agregar carta asesina (1 carta)
  for (let i = 0; i < ASSASSIN_CARDS; i++) {
    types.push('assassin');
  }
  
  return types;
}

/**
 * Mezcla un array usando el algoritmo Fisher-Yates
 */
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!];
  }
  
  return shuffled;
}

/**
 * Calcula la distribución de cartas en el tablero
 */
function calculateDistribution(board: Card[]): {
  red: number;
  blue: number;
  neutral: number;
  assassin: number;
} {
  const distribution = {
    red: 0,
    blue: 0,
    neutral: 0,
    assassin: 0,
  };
  
  for (const card of board) {
    distribution[card.type]++;
  }
  
  return distribution;
}

/**
 * Determina aleatoriamente qué equipo comienza
 */
export function determineStartingTeam(): Team {
  return Math.random() < 0.5 ? 'red' : 'blue';
}

/**
 * Valida que un tablero tenga la distribución correcta
 */
export function validateBoard(board: Card[], startingTeam: Team): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  
  // Validar tamaño
  if (board.length !== BOARD_SIZE) {
    errors.push(`El tablero debe tener exactamente ${BOARD_SIZE} cartas`);
  }
  
  // Validar distribución
  const distribution = calculateDistribution(board);
  
  const majorityTeam = startingTeam as CardType;
  const minorityTeam = (startingTeam === 'red' ? 'blue' : 'red') as CardType;
  
  if (distribution[majorityTeam] !== STARTING_TEAM_CARDS) {
    errors.push(
      `El equipo ${majorityTeam} debe tener ${STARTING_TEAM_CARDS} cartas, tiene ${distribution[majorityTeam]}`
    );
  }
  
  if (distribution[minorityTeam] !== NON_STARTING_TEAM_CARDS) {
    errors.push(
      `El equipo ${minorityTeam} debe tener ${NON_STARTING_TEAM_CARDS} cartas, tiene ${distribution[minorityTeam]}`
    );
  }
  
  if (distribution.neutral !== NEUTRAL_CARDS) {
    errors.push(
      `Debe haber ${NEUTRAL_CARDS} cartas neutrales, hay ${distribution.neutral}`
    );
  }
  
  if (distribution.assassin !== ASSASSIN_CARDS) {
    errors.push(
      `Debe haber ${ASSASSIN_CARDS} carta asesina, hay ${distribution.assassin}`
    );
  }
  
  // Validar que todas las cartas tengan palabras
  const cardsWithoutWords = board.filter(card => !card.word || card.word.trim().length === 0);
  if (cardsWithoutWords.length > 0) {
    errors.push(`${cardsWithoutWords.length} cartas no tienen palabra asignada`);
  }
  
  // Validar que no haya palabras duplicadas
  const words = board.map(card => card.word.toUpperCase());
  const uniqueWords = new Set(words);
  if (uniqueWords.size !== words.length) {
    errors.push('Hay palabras duplicadas en el tablero');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Obtiene estadísticas del tablero
 */
export function getBoardStats(board: Card[]): {
  total: number;
  revealed: number;
  hidden: number;
  byType: Record<CardType, { total: number; revealed: number; hidden: number }>;
} {
  const stats = {
    total: board.length,
    revealed: 0,
    hidden: 0,
    byType: {
      red: { total: 0, revealed: 0, hidden: 0 },
      blue: { total: 0, revealed: 0, hidden: 0 },
      neutral: { total: 0, revealed: 0, hidden: 0 },
      assassin: { total: 0, revealed: 0, hidden: 0 },
    },
  };
  
  for (const card of board) {
    if (card.revealed) {
      stats.revealed++;
      stats.byType[card.type].revealed++;
    } else {
      stats.hidden++;
      stats.byType[card.type].hidden++;
    }
    
    stats.byType[card.type].total++;
  }
  
  return stats;
}

/**
 * Crea una copia del tablero con todas las cartas ocultas
 * (útil para enviar a jugadores que no son Spymaster)
 */
export function createHiddenBoard(board: Card[]): Card[] {
  return board.map(card => ({
    word: card.word,
    type: card.revealed ? card.type : ('neutral' as CardType), // Ocultar tipo si no está revelada
    revealed: card.revealed,
    revealedAt: card.revealedAt,
    revealedBy: card.revealedBy,
  }));
}

/**
 * Encuentra una carta en el tablero por su palabra
 */
export function findCardByWord(board: Card[], word: string): Card | undefined {
  const normalizedWord = word.trim().toUpperCase();
  return board.find(card => card.word.toUpperCase() === normalizedWord);
}

// Made with Bob
