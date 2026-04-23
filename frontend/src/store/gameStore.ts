import { create } from 'zustand';
import type {
  GameState,
  Card,
  Clue,
  TurnState,
  GameResult,
  TimerInfo,
} from '@/types';

/**
 * Estado del store de juego
 */
interface GameStoreState {
  // Estado del juego
  gameState: GameState | null;
  
  // Información del temporizador
  timerInfo: TimerInfo | null;
  
  // Carta seleccionada (para preview)
  selectedCard: Card | null;
  
  // Pista en progreso (mientras el spymaster escribe)
  draftClue: { word: string; number: number } | null;
  
  // Acciones
  setGameState: (gameState: GameState) => void;
  updateBoard: (board: Card[]) => void;
  updateTurn: (turn: TurnState) => void;
  addClue: (clue: Clue) => void;
  revealCard: (card: Card) => void;
  setGameResult: (result: GameResult) => void;
  setTimerInfo: (timerInfo: TimerInfo) => void;
  setSelectedCard: (card: Card | null) => void;
  setDraftClue: (clue: { word: string; number: number } | null) => void;
  resetGame: () => void;
  
  // Selectores computados
  isGameActive: () => boolean;
  getCurrentTeam: () => 'red' | 'blue' | null;
  getCurrentPhase: () => 'spymaster' | 'operative' | null;
  getRemainingGuesses: () => number;
  getRedScore: () => { revealed: number; total: number };
  getBlueScore: () => { revealed: number; total: number };
  isAssassinRevealed: () => boolean;
  getWinner: () => 'red' | 'blue' | null;
}

/**
 * Store de Zustand para el estado del juego
 */
export const useGameStore = create<GameStoreState>((set, get) => ({
  // Estado inicial
  gameState: null,
  timerInfo: null,
  selectedCard: null,
  draftClue: null,
  
  // Acciones
  setGameState: (gameState) => set({ gameState }),
  
  updateBoard: (board) => set((state) => ({
    gameState: state.gameState ? { ...state.gameState, board } : null,
  })),
  
  updateTurn: (turn) => set((state) => ({
    gameState: state.gameState ? { ...state.gameState, turn } : null,
  })),
  
  addClue: (clue) => set((state) => {
    if (!state.gameState) return state;
    
    return {
      gameState: {
        ...state.gameState,
        clueHistory: [...state.gameState.clueHistory, clue],
        stats: {
          ...state.gameState.stats,
          cluesGiven: state.gameState.stats.cluesGiven + 1,
        },
      },
    };
  }),
  
  revealCard: (card) => set((state) => {
    if (!state.gameState) return state;
    
    const updatedBoard = state.gameState.board.map(c =>
      c.word === card.word ? card : c
    );
    
    // Recalcular estadísticas
    const stats = {
      ...state.gameState.stats,
      redCardsRevealed: updatedBoard.filter(c => c.type === 'red' && c.revealed).length,
      blueCardsRevealed: updatedBoard.filter(c => c.type === 'blue' && c.revealed).length,
      neutralCardsRevealed: updatedBoard.filter(c => c.type === 'neutral' && c.revealed).length,
      assassinRevealed: updatedBoard.some(c => c.type === 'assassin' && c.revealed),
    };
    
    return {
      gameState: {
        ...state.gameState,
        board: updatedBoard,
        stats,
      },
    };
  }),
  
  setGameResult: (result) => set((state) => ({
    gameState: state.gameState ? { ...state.gameState, result, isActive: false } : null,
  })),
  
  setTimerInfo: (timerInfo) => set({ timerInfo }),
  
  setSelectedCard: (selectedCard) => set({ selectedCard }),
  
  setDraftClue: (draftClue) => set({ draftClue }),
  
  resetGame: () => set({
    gameState: null,
    timerInfo: null,
    selectedCard: null,
    draftClue: null,
  }),
  
  // Selectores computados
  isGameActive: () => {
    const { gameState } = get();
    return gameState?.isActive ?? false;
  },
  
  getCurrentTeam: () => {
    const { gameState } = get();
    return gameState?.turn?.team ?? null;
  },
  
  getCurrentPhase: () => {
    const { gameState } = get();
    return gameState?.turn?.phase ?? null;
  },
  
  getRemainingGuesses: () => {
    const { gameState } = get();
    return gameState?.turn?.remainingGuesses ?? 0;
  },
  
  getRedScore: () => {
    const { gameState } = get();
    if (!gameState) return { revealed: 0, total: 0 };
    
    return {
      revealed: gameState.stats.redCardsRevealed,
      total: gameState.stats.redCardsTotal,
    };
  },
  
  getBlueScore: () => {
    const { gameState } = get();
    if (!gameState) return { revealed: 0, total: 0 };
    
    return {
      revealed: gameState.stats.blueCardsRevealed,
      total: gameState.stats.blueCardsTotal,
    };
  },
  
  isAssassinRevealed: () => {
    const { gameState } = get();
    return gameState?.stats.assassinRevealed ?? false;
  },
  
  getWinner: () => {
    const { gameState } = get();
    return gameState?.result?.winner ?? null;
  },
}));

/**
 * Selectores específicos para usar en componentes
 */
export const selectBoard = (state: GameStoreState) => state.gameState?.board ?? [];
export const selectClueHistory = (state: GameStoreState) => state.gameState?.clueHistory ?? [];
export const selectCurrentClue = (state: GameStoreState) => state.gameState?.turn?.currentClue;
export const selectGameStats = (state: GameStoreState) => state.gameState?.stats;
export const selectIsSpymasterPhase = (state: GameStoreState) => state.gameState?.turn?.phase === 'spymaster';
export const selectIsOperativePhase = (state: GameStoreState) => state.gameState?.turn?.phase === 'operative';

// Made with Bob
