import { Room, isRoomReadyToStart } from '../models/Room';
import { Player, Team } from '../models/Player';
import { 
  GameState, 
  Card, 
  Clue, 
  TurnState, 
  GameResult,
  checkVictory,
  isAssassinRevealed,
  calculateGameStats,
} from '../models/GameState';
import { GameConfig } from '../models/GameConfig';
import { 
  generateBoard, 
  determineStartingTeam, 
  validateBoard,
  findCardByWord,
} from '../utils/boardGenerator';
import { wordTracker } from '../utils/wordTracker';
import { mergeWordBanks, getDefaultWordBank } from '../utils/wordBank';
import { 
  BOARD_SIZE,
  MIN_CLUE_LENGTH,
  MAX_CLUE_LENGTH,
  MIN_CLUE_NUMBER,
  MAX_CLUE_NUMBER,
  ERROR_MESSAGES,
} from '../utils/constants';

/**
 * Resultado de una operación del servicio
 */
export interface ServiceResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Servicio de lógica del juego
 */
export class GameService {
  /**
   * Inicia una nueva partida en una sala
   */
  startGame(room: Room): ServiceResult<GameState> {
    // Verificar que la sala esté lista
    const readyCheck = isRoomReadyToStart(room);
    if (!readyCheck.ready) {
      return {
        success: false,
        error: readyCheck.errors.join(', '),
      };
    }
    
    // Verificar que el juego no esté ya iniciado
    if (room.gameState.isActive) {
      return {
        success: false,
        error: ERROR_MESSAGES.GAME_ALREADY_STARTED,
      };
    }
    
    try {
      // Obtener banco de palabras
      const wordBank = this.getWordBank(room.config);
      
      // Verificar que hay suficientes palabras disponibles
      if (!wordTracker.hasEnoughAvailableWords(room.id, wordBank, BOARD_SIZE)) {
        // Si no hay suficientes, resetear el tracker de esta sala
        wordTracker.resetRoom(room.id);
      }
      
      // Obtener palabras disponibles
      const availableWords = wordTracker.getAvailableWords(room.id, wordBank);
      
      if (availableWords.length < BOARD_SIZE) {
        return {
          success: false,
          error: ERROR_MESSAGES.INSUFFICIENT_WORDS,
        };
      }
      
      // Determinar equipo inicial
      const startingTeam = determineStartingTeam();
      
      // Generar tablero
      const boardResult = generateBoard({
        words: availableWords,
        startingTeam,
      });
      
      // Validar tablero
      const validation = validateBoard(boardResult.board, startingTeam);
      if (!validation.valid) {
        return {
          success: false,
          error: validation.errors.join(', '),
        };
      }
      
      // Marcar palabras como usadas
      const usedWords = boardResult.board.map(card => card.word);
      wordTracker.markWordsAsUsed(room.id, usedWords);
      
      // Crear estado inicial del turno
      const initialTurn: TurnState = {
        team: startingTeam,
        phase: 'spymaster',
        remainingGuesses: 0,
        startedAt: Date.now(),
        timeLimit: room.config.firstTurnTimeSeconds,
      };
      
      // Actualizar estado del juego
      room.gameState = {
        isActive: true,
        board: boardResult.board,
        turn: initialTurn,
        clueHistory: [],
        result: null,
        stats: calculateGameStats(boardResult.board),
        startedAt: Date.now(),
        startingTeam,
      };
      
      // Bloquear configuración
      room.configLocked = true;
      
      return {
        success: true,
        data: room.gameState,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : ERROR_MESSAGES.INTERNAL_ERROR,
      };
    }
  }
  
  /**
   * Envía una pista (Spymaster)
   */
  submitClue(
    room: Room,
    playerId: string,
    clueWord: string,
    clueNumber: number
  ): ServiceResult<Clue> {
    // Verificar que el juego esté activo
    if (!room.gameState.isActive) {
      return {
        success: false,
        error: ERROR_MESSAGES.GAME_NOT_STARTED,
      };
    }
    
    // Verificar que hay un turno activo
    if (!room.gameState.turn) {
      return {
        success: false,
        error: ERROR_MESSAGES.INVALID_PHASE,
      };
    }
    
    // Verificar que estamos en fase de spymaster
    if (room.gameState.turn.phase !== 'spymaster') {
      return {
        success: false,
        error: ERROR_MESSAGES.INVALID_PHASE,
      };
    }
    
    // Obtener jugador
    const player = room.players.get(playerId);
    if (!player) {
      return {
        success: false,
        error: ERROR_MESSAGES.PLAYER_NOT_FOUND,
      };
    }
    
    // Verificar que es el spymaster del equipo actual
    if (player.role !== 'spymaster' || player.team !== room.gameState.turn.team) {
      return {
        success: false,
        error: ERROR_MESSAGES.NOT_YOUR_TURN,
      };
    }
    
    // Validar pista
    const validation = this.validateClue(clueWord, clueNumber, room.gameState.board);
    if (!validation.valid) {
      return {
        success: false,
        error: validation.error,
      };
    }
    
    // Crear pista
    const clue: Clue = {
      word: clueWord.trim().toUpperCase(),
      number: clueNumber,
      team: player.team,
      playerId: player.id,
      playerName: player.name,
      timestamp: Date.now(),
    };
    
    // Actualizar estado del turno
    room.gameState.turn.phase = 'operative';
    room.gameState.turn.currentClue = clue;
    room.gameState.turn.remainingGuesses = clueNumber + 1; // +1 por la regla de bonus
    room.gameState.turn.startedAt = Date.now();
    room.gameState.turn.timeLimit = room.config.turnTimeSeconds;
    
    // Agregar al historial
    room.gameState.clueHistory.push(clue);
    room.gameState.stats.cluesGiven++;
    
    return {
      success: true,
      data: clue,
    };
  }
  
  /**
   * Revela una carta (Operative)
   */
  revealCard(
    room: Room,
    playerId: string,
    word: string
  ): ServiceResult<{
    card: Card;
    shouldContinue: boolean;
    gameOver: boolean;
    winner?: Team;
  }> {
    // Verificar que el juego esté activo
    if (!room.gameState.isActive) {
      return {
        success: false,
        error: ERROR_MESSAGES.GAME_NOT_STARTED,
      };
    }
    
    // Verificar que hay un turno activo
    if (!room.gameState.turn) {
      return {
        success: false,
        error: ERROR_MESSAGES.INVALID_PHASE,
      };
    }
    
    // Verificar que estamos en fase de operative
    if (room.gameState.turn.phase !== 'operative') {
      return {
        success: false,
        error: ERROR_MESSAGES.INVALID_PHASE,
      };
    }
    
    // Obtener jugador
    const player = room.players.get(playerId);
    if (!player) {
      return {
        success: false,
        error: ERROR_MESSAGES.PLAYER_NOT_FOUND,
      };
    }
    
    // Verificar que es del equipo actual
    if (player.team !== room.gameState.turn.team) {
      return {
        success: false,
        error: ERROR_MESSAGES.NOT_YOUR_TURN,
      };
    }
    
    // Buscar carta
    const card = findCardByWord(room.gameState.board, word);
    if (!card) {
      return {
        success: false,
        error: ERROR_MESSAGES.CARD_NOT_FOUND,
      };
    }
    
    // Verificar que no esté revelada
    if (card.revealed) {
      return {
        success: false,
        error: ERROR_MESSAGES.CARD_ALREADY_REVEALED,
      };
    }
    
    // Revelar carta
    card.revealed = true;
    card.revealedAt = Date.now();
    card.revealedBy = playerId;
    
    // Actualizar estadísticas
    room.gameState.stats = calculateGameStats(room.gameState.board);
    
    // Decrementar intentos restantes
    room.gameState.turn.remainingGuesses--;
    
    // Determinar resultado
    let shouldContinue = false;
    let gameOver = false;
    let winner: Team | undefined;
    
    // Verificar si es el asesino
    if (card.type === 'assassin') {
      gameOver = true;
      winner = room.gameState.turn.team === 'red' ? 'blue' : 'red';
    }
    // Verificar victoria
    else if (checkVictory(room.gameState.board, card.type as Team)) {
      gameOver = true;
      winner = card.type as Team;
    }
    // Carta del equipo correcto
    else if (card.type === room.gameState.turn.team) {
      // Verificar si puede seguir adivinando
      if (room.config.limitRule) {
        shouldContinue = room.gameState.turn.remainingGuesses > 0;
      } else {
        shouldContinue = true;
      }
    }
    // Carta neutral o del equipo contrario: termina el turno
    else {
      shouldContinue = false;
    }
    
    // Si el juego terminó
    if (gameOver && winner) {
      this.endGame(room, winner, 
        card.type === 'assassin' ? 'assassin_revealed' : 'all_cards_revealed'
      );
    }
    
    return {
      success: true,
      data: {
        card,
        shouldContinue,
        gameOver,
        winner,
      },
    };
  }
  
  /**
   * Cambia el turno al siguiente equipo
   */
  changeTurn(room: Room): ServiceResult<TurnState> {
    if (!room.gameState.isActive || !room.gameState.turn) {
      return {
        success: false,
        error: ERROR_MESSAGES.GAME_NOT_STARTED,
      };
    }
    
    // Cambiar al otro equipo
    const nextTeam: Team = room.gameState.turn.team === 'red' ? 'blue' : 'red';
    
    // Crear nuevo turno
    const newTurn: TurnState = {
      team: nextTeam,
      phase: 'spymaster',
      remainingGuesses: 0,
      startedAt: Date.now(),
      timeLimit: room.config.turnTimeSeconds,
    };
    
    room.gameState.turn = newTurn;
    room.gameState.stats.turnsPlayed++;
    
    return {
      success: true,
      data: newTurn,
    };
  }
  
  /**
   * Termina el juego
   */
  private endGame(
    room: Room,
    winner: Team,
    reason: GameResult['reason']
  ): void {
    const duration = room.gameState.startedAt 
      ? Math.floor((Date.now() - room.gameState.startedAt) / 1000)
      : 0;
    
    room.gameState.result = {
      winner,
      reason,
      endedAt: Date.now(),
      duration,
    };
    
    room.gameState.isActive = false;
    room.gameState.turn = null;
  }
  
  /**
   * Valida una pista
   */
  private validateClue(
    word: string,
    number: number,
    board: Card[]
  ): { valid: boolean; error?: string } {
    // Validar palabra
    const trimmed = word.trim();
    
    if (trimmed.length < MIN_CLUE_LENGTH) {
      return { valid: false, error: ERROR_MESSAGES.CLUE_TOO_SHORT };
    }
    
    if (trimmed.length > MAX_CLUE_LENGTH) {
      return { valid: false, error: ERROR_MESSAGES.CLUE_TOO_LONG };
    }
    
    // Validar número
    if (number < MIN_CLUE_NUMBER || number > MAX_CLUE_NUMBER) {
      return { valid: false, error: ERROR_MESSAGES.CLUE_NUMBER_INVALID };
    }
    
    // Verificar que la pista no sea una palabra del tablero
    const normalizedClue = trimmed.toUpperCase();
    const isInBoard = board.some(card => card.word.toUpperCase() === normalizedClue);
    
    if (isInBoard) {
      return { valid: false, error: ERROR_MESSAGES.CLUE_WORD_IN_BOARD };
    }
    
    return { valid: true };
  }
  
  /**
   * Obtiene el banco de palabras según la configuración
   */
  private getWordBank(config: GameConfig): string[] {
    const defaultBank = getDefaultWordBank();
    
    if (!config.customWordBank || config.customWordBank.length === 0) {
      return defaultBank;
    }
    
    return mergeWordBanks(config.customWordBank, config.replaceDefaultWordBank);
  }
}

/**
 * Instancia singleton del GameService
 */
export const gameService = new GameService();

// Made with Bob
