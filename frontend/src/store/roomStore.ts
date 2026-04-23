import { create } from 'zustand';
import type { Room, Player, GameHistory } from '@/types';

/**
 * Estado del store de sala
 */
interface RoomStoreState {
  // Información de la sala
  room: Room | null;
  
  // Jugador actual
  currentPlayer: Player | null;
  
  // Estado de carga
  isLoading: boolean;
  
  // Error
  error: string | null;
  
  // Acciones
  setRoom: (room: Room) => void;
  setCurrentPlayer: (player: Player) => void;
  updatePlayer: (player: Player) => void;
  addPlayer: (player: Player) => void;
  removePlayer: (playerId: string) => void;
  updatePlayerTeam: (playerId: string, team: 'red' | 'blue' | 'spectator') => void;
  updatePlayerRole: (playerId: string, role: 'spymaster' | 'operative') => void;
  setConfigLocked: (locked: boolean) => void;
  addGameToHistory: (game: GameHistory) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  leaveRoom: () => void;
  
  // Selectores computados
  getPlayers: () => Player[];
  getPlayerById: (playerId: string) => Player | null;
  getPlayersByTeam: (team: 'red' | 'blue' | 'spectator') => Player[];
  getSpymaster: (team: 'red' | 'blue') => Player | null;
  getOperatives: (team: 'red' | 'blue') => Player[];
  getAdmin: () => Player | null;
  isCurrentPlayerAdmin: () => boolean;
  isCurrentPlayerSpymaster: () => boolean;
  isCurrentPlayerOperative: () => boolean;
  getCurrentPlayerTeam: () => 'red' | 'blue' | 'spectator' | null;
  getConnectedPlayersCount: () => number;
  canStartGame: () => boolean;
}

/**
 * Store de Zustand para el estado de la sala
 */
export const useRoomStore = create<RoomStoreState>((set, get) => ({
  // Estado inicial
  room: null,
  currentPlayer: null,
  isLoading: false,
  error: null,
  
  // Acciones
  setRoom: (room) => set({ room, error: null }),
  
  setCurrentPlayer: (currentPlayer) => set({ currentPlayer }),
  
  updatePlayer: (player) => set((state) => {
    if (!state.room) return state;
    
    const updatedPlayers = state.room.players.map(p =>
      p.id === player.id ? player : p
    );
    
    return {
      room: { ...state.room, players: updatedPlayers },
      currentPlayer: state.currentPlayer?.id === player.id ? player : state.currentPlayer,
    };
  }),
  
  addPlayer: (player) => set((state) => {
    if (!state.room) return state;
    
    return {
      room: {
        ...state.room,
        players: [...state.room.players, player],
      },
    };
  }),
  
  removePlayer: (playerId) => set((state) => {
    if (!state.room) return state;
    
    return {
      room: {
        ...state.room,
        players: state.room.players.filter(p => p.id !== playerId),
      },
    };
  }),
  
  updatePlayerTeam: (playerId, team) => set((state) => {
    if (!state.room) return state;
    
    const updatedPlayers = state.room.players.map(p =>
      p.id === playerId ? { ...p, team } : p
    );
    
    return {
      room: { ...state.room, players: updatedPlayers },
      currentPlayer: state.currentPlayer?.id === playerId 
        ? { ...state.currentPlayer, team }
        : state.currentPlayer,
    };
  }),
  
  updatePlayerRole: (playerId, role) => set((state) => {
    if (!state.room) return state;
    
    const updatedPlayers = state.room.players.map(p =>
      p.id === playerId ? { ...p, role } : p
    );
    
    return {
      room: { ...state.room, players: updatedPlayers },
      currentPlayer: state.currentPlayer?.id === playerId 
        ? { ...state.currentPlayer, role }
        : state.currentPlayer,
    };
  }),
  
  setConfigLocked: (locked) => set((state) => ({
    room: state.room ? { ...state.room, configLocked: locked } : null,
  })),
  
  addGameToHistory: (game) => set((state) => {
    if (!state.room) return state;
    
    return {
      room: {
        ...state.room,
        history: [...state.room.history, game],
      },
    };
  }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setError: (error) => set({ error }),
  
  leaveRoom: () => set({
    room: null,
    currentPlayer: null,
    error: null,
  }),
  
  // Selectores computados
  getPlayers: () => {
    const { room } = get();
    return room?.players ?? [];
  },
  
  getPlayerById: (playerId) => {
    const { room } = get();
    return room?.players.find(p => p.id === playerId) ?? null;
  },
  
  getPlayersByTeam: (team) => {
    const { room } = get();
    return room?.players.filter(p => p.team === team) ?? [];
  },
  
  getSpymaster: (team) => {
    const { room } = get();
    return room?.players.find(p => p.team === team && p.role === 'spymaster') ?? null;
  },
  
  getOperatives: (team) => {
    const { room } = get();
    return room?.players.filter(p => p.team === team && p.role === 'operative') ?? [];
  },
  
  getAdmin: () => {
    const { room } = get();
    return room?.players.find(p => p.isAdmin) ?? null;
  },
  
  isCurrentPlayerAdmin: () => {
    const { currentPlayer } = get();
    return currentPlayer?.isAdmin ?? false;
  },
  
  isCurrentPlayerSpymaster: () => {
    const { currentPlayer } = get();
    return currentPlayer?.role === 'spymaster';
  },
  
  isCurrentPlayerOperative: () => {
    const { currentPlayer } = get();
    return currentPlayer?.role === 'operative';
  },
  
  getCurrentPlayerTeam: () => {
    const { currentPlayer } = get();
    return currentPlayer?.team ?? null;
  },
  
  getConnectedPlayersCount: () => {
    const { room } = get();
    return room?.players.filter(p => p.isConnected).length ?? 0;
  },
  
  canStartGame: () => {
    const { room } = get();
    if (!room) return false;
    
    // Verificar que hay al menos un jugador en cada equipo
    const redPlayers = room.players.filter(p => p.team === 'red');
    const bluePlayers = room.players.filter(p => p.team === 'blue');
    
    if (redPlayers.length === 0 || bluePlayers.length === 0) {
      return false;
    }
    
    // Verificar que cada equipo tiene un Spymaster
    const redSpymaster = redPlayers.find(p => p.role === 'spymaster');
    const blueSpymaster = bluePlayers.find(p => p.role === 'spymaster');
    
    return !!redSpymaster && !!blueSpymaster;
  },
}));

/**
 * Selectores específicos para usar en componentes
 */
export const selectRoomId = (state: RoomStoreState) => state.room?.id;
export const selectIsPrivate = (state: RoomStoreState) => state.room?.isPrivate ?? false;
export const selectConfig = (state: RoomStoreState) => state.room?.config;
export const selectConfigLocked = (state: RoomStoreState) => state.room?.configLocked ?? false;
export const selectHistory = (state: RoomStoreState) => state.room?.history ?? [];
export const selectCurrentPlayerId = (state: RoomStoreState) => state.currentPlayer?.id;
export const selectCurrentPlayerName = (state: RoomStoreState) => state.currentPlayer?.name;

// Made with Bob
