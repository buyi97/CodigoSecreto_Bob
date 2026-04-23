import { useCallback } from 'react';
import { useGameStore } from '@/store/gameStore';
import { useRoomStore } from '@/store/roomStore';
import { useUIStore } from '@/store/uiStore';
import { useSocket } from './useSocket';
import { validateClue } from '@/utils/validators';

/**
 * Hook para acciones del juego con validaciones
 */
export const useGameActions = () => {
  const socket = useSocket();
  
  // Selectores de estado
  const gameState = useGameStore((state) => state.gameState);
  const currentPlayer = useRoomStore((state) => state.currentPlayer);
  const isCurrentPlayerSpymaster = useRoomStore((state) => state.isCurrentPlayerSpymaster());
  const isCurrentPlayerOperative = useRoomStore((state) => state.isCurrentPlayerOperative());
  const getCurrentPlayerTeam = useRoomStore((state) => state.getCurrentPlayerTeam());
  
  // UI actions
  const showError = useUIStore((state) => state.showError);
  const showWarning = useUIStore((state) => state.showWarning);
  
  /**
   * Verificar si es el turno del jugador actual
   */
  const isMyTurn = useCallback((): boolean => {
    if (!gameState?.isActive || !gameState.turn || !currentPlayer) {
      return false;
    }
    
    const currentTeam = getCurrentPlayerTeam();
    return gameState.turn.team === currentTeam;
  }, [gameState, currentPlayer, getCurrentPlayerTeam]);
  
  /**
   * Verificar si el jugador puede dar una pista
   */
  const canGiveClue = useCallback((): boolean => {
    if (!gameState?.isActive || !isMyTurn()) {
      return false;
    }
    
    // Solo Spymasters pueden dar pistas
    if (!isCurrentPlayerSpymaster) {
      return false;
    }
    
    // Debe estar en fase de Spymaster
    return gameState.turn?.phase === 'spymaster';
  }, [gameState, isMyTurn, isCurrentPlayerSpymaster]);
  
  /**
   * Verificar si el jugador puede revelar cartas
   */
  const canRevealCard = useCallback((): boolean => {
    if (!gameState?.isActive || !isMyTurn()) {
      return false;
    }
    
    // Solo Operatives pueden revelar cartas
    if (!isCurrentPlayerOperative) {
      return false;
    }
    
    // Debe estar en fase de Operative
    if (gameState.turn?.phase !== 'operative') {
      return false;
    }
    
    // Debe haber intentos restantes
    return (gameState.turn?.remainingGuesses ?? 0) > 0;
  }, [gameState, isMyTurn, isCurrentPlayerOperative]);
  
  /**
   * Verificar si el jugador puede terminar el turno
   */
  const canEndTurn = useCallback((): boolean => {
    if (!gameState?.isActive || !isMyTurn()) {
      return false;
    }
    
    // Solo Operatives pueden terminar el turno
    if (!isCurrentPlayerOperative) {
      return false;
    }
    
    // Debe estar en fase de Operative
    return gameState.turn?.phase === 'operative';
  }, [gameState, isMyTurn, isCurrentPlayerOperative]);
  
  /**
   * Dar una pista
   */
  const giveClue = useCallback((word: string, number: number) => {
    if (!canGiveClue()) {
      showError('No puedes dar una pista en este momento');
      return;
    }
    
    // Validar pista
    const validation = validateClue(word, number);
    if (!validation.valid) {
      showError(validation.errors[0] || 'Pista inválida');
      return;
    }
    
    // Emitir evento
    socket.giveClue(word, number);
  }, [canGiveClue, showError, socket]);
  
  /**
   * Revelar una carta
   */
  const revealCard = useCallback((index: number) => {
    if (!canRevealCard()) {
      showError('No puedes revelar cartas en este momento');
      return;
    }
    
    // Verificar que el índice es válido
    if (index < 0 || index >= 25) {
      showError('Índice de carta inválido');
      return;
    }
    
    // Verificar que la carta no está revelada
    const card = gameState?.board[index];
    if (card?.revealed) {
      showWarning('Esta carta ya fue revelada');
      return;
    }
    
    // Emitir evento
    socket.selectCard(index);
  }, [canRevealCard, gameState, showError, showWarning, socket]);
  
  /**
   * Terminar turno
   */
  const endTurn = useCallback(() => {
    if (!canEndTurn()) {
      showError('No puedes terminar el turno en este momento');
      return;
    }
    
    // Emitir evento
    socket.endTurn();
  }, [canEndTurn, showError, socket]);
  
  /**
   * Obtener cartas disponibles para revelar
   */
  const getAvailableCards = useCallback(() => {
    if (!gameState?.board) return [];
    
    return gameState.board
      .map((card, index) => ({ card, index }))
      .filter(({ card }) => !card.revealed);
  }, [gameState]);
  
  /**
   * Obtener cartas reveladas
   */
  const getRevealedCards = useCallback(() => {
    if (!gameState?.board) return [];
    
    return gameState.board
      .map((card, index) => ({ card, index }))
      .filter(({ card }) => card.revealed);
  }, [gameState]);
  
  /**
   * Obtener cartas por tipo
   */
  const getCardsByType = useCallback((type: 'red' | 'blue' | 'neutral' | 'assassin') => {
    if (!gameState?.board) return [];
    
    return gameState.board
      .map((card, index) => ({ card, index }))
      .filter(({ card }) => card.type === type);
  }, [gameState]);
  
  /**
   * Obtener progreso del equipo
   */
  const getTeamProgress = useCallback((team: 'red' | 'blue') => {
    if (!gameState?.stats) {
      return { revealed: 0, total: 0, percentage: 0 };
    }
    
    const revealed = team === 'red' 
      ? gameState.stats.redCardsRevealed 
      : gameState.stats.blueCardsRevealed;
    
    const total = team === 'red'
      ? gameState.stats.redCardsTotal
      : gameState.stats.blueCardsTotal;
    
    const percentage = total > 0 ? (revealed / total) * 100 : 0;
    
    return { revealed, total, percentage };
  }, [gameState]);
  
  /**
   * Verificar si una carta es visible para el jugador actual
   */
  const isCardVisible = useCallback((index: number): boolean => {
    if (!gameState?.board) return false;
    
    const card = gameState.board[index];
    
    // Cartas reveladas son visibles para todos
    if (card.revealed) return true;
    
    // Spymasters ven todos los tipos
    if (isCurrentPlayerSpymaster) return true;
    
    // Operatives y espectadores solo ven palabras
    return false;
  }, [gameState, isCurrentPlayerSpymaster]);
  
  /**
   * Obtener información del turno actual
   */
  const getTurnInfo = useCallback(() => {
    if (!gameState?.turn) {
      return null;
    }
    
    const { team, phase, currentClue, remainingGuesses, startedAt, timeLimit } = gameState.turn;
    
    return {
      team,
      phase,
      currentClue,
      remainingGuesses,
      startedAt,
      timeLimit,
      isMyTeam: team === getCurrentPlayerTeam(),
      isMyPhase: (phase === 'spymaster' && isCurrentPlayerSpymaster) || 
                 (phase === 'operative' && isCurrentPlayerOperative),
    };
  }, [gameState, getCurrentPlayerTeam, isCurrentPlayerSpymaster, isCurrentPlayerOperative]);
  
  return {
    // Estado
    isMyTurn,
    canGiveClue,
    canRevealCard,
    canEndTurn,
    
    // Acciones
    giveClue,
    revealCard,
    endTurn,
    
    // Consultas
    getAvailableCards,
    getRevealedCards,
    getCardsByType,
    getTeamProgress,
    isCardVisible,
    getTurnInfo,
  };
};

/**
 * Hook para acciones de sala
 */
export const useRoomActions = () => {
  const socket = useSocket();
  
  const isCurrentPlayerAdmin = useRoomStore((state) => state.isCurrentPlayerAdmin());
  const canStartGame = useRoomStore((state) => state.canStartGame());
  
  const showError = useUIStore((state) => state.showError);
  
  /**
   * Cambiar equipo
   */
  const changeTeam = useCallback((team: 'red' | 'blue' | 'spectator') => {
    socket.changeTeam(team);
  }, [socket]);
  
  /**
   * Cambiar rol
   */
  const changeRole = useCallback((role: 'spymaster' | 'operative') => {
    socket.changeRole(role);
  }, [socket]);
  
  /**
   * Iniciar juego
   */
  const startGame = useCallback(() => {
    if (!isCurrentPlayerAdmin) {
      showError('Solo el administrador puede iniciar el juego');
      return;
    }
    
    if (!canStartGame) {
      showError('No se puede iniciar el juego. Verifica que cada equipo tenga un Spymaster');
      return;
    }
    
    socket.startGame();
  }, [isCurrentPlayerAdmin, canStartGame, showError, socket]);
  
  /**
   * Terminar juego
   */
  const endGame = useCallback(() => {
    if (!isCurrentPlayerAdmin) {
      showError('Solo el administrador puede terminar el juego');
      return;
    }
    
    socket.endGame();
  }, [isCurrentPlayerAdmin, showError, socket]);
  
  /**
   * Salir de la sala
   */
  const leaveRoom = useCallback(() => {
    socket.exitRoom();
  }, [socket]);
  
  return {
    changeTeam,
    changeRole,
    startGame,
    endGame,
    leaveRoom,
    isAdmin: isCurrentPlayerAdmin,
    canStart: canStartGame,
  };
};

// Made with Bob
