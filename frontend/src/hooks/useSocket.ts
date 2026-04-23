import { useEffect, useRef, useCallback } from 'react';
import { socketClient } from '@/utils/socketClient';
import { useGameStore } from '@/store/gameStore';
import { useRoomStore } from '@/store/roomStore';
import { useUIStore } from '@/store/uiStore';
import { SOCKET_EVENTS } from '@/utils/constants';
import type { 
  GameState, 
  Player, 
  Room, 
  Card, 
  Clue, 
  GameResult,
  TimerInfo,
} from '@/types';

/**
 * Hook para gestionar la conexión Socket.io y sincronizar con los stores
 */
export const useSocket = () => {
  const isInitialized = useRef(false);
  
  // Acciones de los stores
  const setGameState = useGameStore((state) => state.setGameState);
  const updateBoard = useGameStore((state) => state.updateBoard);
  const updateTurn = useGameStore((state) => state.updateTurn);
  const addClue = useGameStore((state) => state.addClue);
  const revealCard = useGameStore((state) => state.revealCard);
  const setGameResult = useGameStore((state) => state.setGameResult);
  const setTimerInfo = useGameStore((state) => state.setTimerInfo);
  
  const setRoom = useRoomStore((state) => state.setRoom);
  const setCurrentPlayer = useRoomStore((state) => state.setCurrentPlayer);
  const updatePlayer = useRoomStore((state) => state.updatePlayer);
  const addPlayer = useRoomStore((state) => state.addPlayer);
  const removePlayer = useRoomStore((state) => state.removePlayer);
  const updatePlayerTeam = useRoomStore((state) => state.updatePlayerTeam);
  const updatePlayerRole = useRoomStore((state) => state.updatePlayerRole);
  const setConfigLocked = useRoomStore((state) => state.setConfigLocked);
  const leaveRoom = useRoomStore((state) => state.leaveRoom);
  
  const showSuccess = useUIStore((state) => state.showSuccess);
  const showError = useUIStore((state) => state.showError);
  const showInfo = useUIStore((state) => state.showInfo);
  const setLoading = useUIStore((state) => state.setLoading);
  
  /**
   * Conectar al servidor Socket.io
   */
  const connect = useCallback(() => {
    socketClient.connect();
  }, []);
  
  /**
   * Desconectar del servidor Socket.io
   */
  const disconnect = useCallback(() => {
    socketClient.disconnect();
  }, []);
  
  /**
   * Emitir evento para crear sala
   */
  const createRoom = useCallback((playerName: string, isPrivate: boolean, password?: string) => {
    setLoading(true, 'Creando sala...');
    socketClient.emit(SOCKET_EVENTS.CREATE_ROOM, { playerName, isPrivate, password });
  }, [setLoading]);
  
  /**
   * Emitir evento para unirse a sala
   */
  const joinRoom = useCallback((roomId: string, playerName: string, password?: string) => {
    setLoading(true, 'Uniéndose a la sala...');
    socketClient.emit(SOCKET_EVENTS.JOIN_ROOM, { roomId, playerName, password });
  }, [setLoading]);
  
  /**
   * Emitir evento para salir de sala
   */
  const exitRoom = useCallback(() => {
    socketClient.emit(SOCKET_EVENTS.LEAVE_ROOM);
    leaveRoom();
  }, [leaveRoom]);
  
  /**
   * Emitir evento para cambiar equipo
   */
  const changeTeam = useCallback((team: 'red' | 'blue' | 'spectator') => {
    socketClient.emit(SOCKET_EVENTS.CHANGE_TEAM, { team });
  }, []);
  
  /**
   * Emitir evento para cambiar rol
   */
  const changeRole = useCallback((role: 'spymaster' | 'operative') => {
    socketClient.emit(SOCKET_EVENTS.CHANGE_ROLE, { role });
  }, []);
  
  /**
   * Emitir evento para actualizar configuración
   */
  const updateConfig = useCallback((config: any) => {
    socketClient.emit(SOCKET_EVENTS.UPDATE_CONFIG, { config });
  }, []);
  
  /**
   * Emitir evento para iniciar juego
   */
  const startGame = useCallback(() => {
    setLoading(true, 'Iniciando juego...');
    socketClient.emit(SOCKET_EVENTS.START_GAME);
  }, [setLoading]);
  
  /**
   * Emitir evento para dar pista
   */
  const giveClue = useCallback((word: string, number: number) => {
    socketClient.emit(SOCKET_EVENTS.GIVE_CLUE, { word, number });
  }, []);
  
  /**
   * Emitir evento para revelar carta
   */
  const selectCard = useCallback((index: number) => {
    socketClient.emit(SOCKET_EVENTS.REVEAL_CARD, { index });
  }, []);
  
  /**
   * Emitir evento para terminar turno
   */
  const endTurn = useCallback(() => {
    socketClient.emit(SOCKET_EVENTS.END_TURN);
  }, []);
  
  /**
   * Emitir evento para terminar juego
   */
  const endGame = useCallback(() => {
    socketClient.emit(SOCKET_EVENTS.END_GAME);
  }, []);
  
  /**
   * Configurar listeners de eventos Socket.io
   */
  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;
    
    // Eventos de conexión
    socketClient.on('connect', () => {
      showInfo('Conectado al servidor');
    });
    
    socketClient.on('disconnect', () => {
      showInfo('Desconectado del servidor');
    });
    
    socketClient.on('connect_error', () => {
      showError('Error de conexión');
    });
    
    // Eventos de sala
    socketClient.on(SOCKET_EVENTS.ROOM_CREATED, (data: { room: Room; player: Player }) => {
      setLoading(false);
      setRoom(data.room);
      setCurrentPlayer(data.player);
      showSuccess('Sala creada exitosamente');
    });
    
    socketClient.on(SOCKET_EVENTS.ROOM_JOINED, (data: { room: Room; player: Player }) => {
      setLoading(false);
      setRoom(data.room);
      setCurrentPlayer(data.player);
      showSuccess('Te has unido a la sala');
    });
    
    socketClient.on(SOCKET_EVENTS.ROOM_LEFT, () => {
      leaveRoom();
      showInfo('Has salido de la sala');
    });
    
    socketClient.on(SOCKET_EVENTS.ROOM_UPDATED, (data: { room: Room }) => {
      setRoom(data.room);
    });
    
    // Eventos de jugadores
    socketClient.on(SOCKET_EVENTS.PLAYER_JOINED, (data: { player: Player }) => {
      addPlayer(data.player);
      showInfo(`${data.player.name} se ha unido`);
    });
    
    socketClient.on(SOCKET_EVENTS.PLAYER_LEFT, (data: { playerId: string; playerName: string }) => {
      removePlayer(data.playerId);
      showInfo(`${data.playerName} ha salido`);
    });
    
    socketClient.on(SOCKET_EVENTS.PLAYER_UPDATED, (data: { player: Player }) => {
      updatePlayer(data.player);
    });
    
    socketClient.on(SOCKET_EVENTS.TEAM_CHANGED, (data: { playerId: string; team: 'red' | 'blue' | 'spectator' }) => {
      updatePlayerTeam(data.playerId, data.team);
    });
    
    socketClient.on(SOCKET_EVENTS.ROLE_CHANGED, (data: { playerId: string; role: 'spymaster' | 'operative' }) => {
      updatePlayerRole(data.playerId, data.role);
    });
    
    // Eventos de configuración
    socketClient.on(SOCKET_EVENTS.CONFIG_UPDATED, (data: { config: any }) => {
      // La configuración se actualiza a través de ROOM_UPDATED
      showInfo('Configuración actualizada');
    });
    
    socketClient.on(SOCKET_EVENTS.CONFIG_LOCKED, () => {
      setConfigLocked(true);
    });
    
    // Eventos de juego
    socketClient.on(SOCKET_EVENTS.GAME_STARTED, (data: { gameState: GameState }) => {
      setLoading(false);
      setGameState(data.gameState);
      showSuccess('¡El juego ha comenzado!');
    });
    
    socketClient.on(SOCKET_EVENTS.GAME_STATE_UPDATED, (data: { gameState: GameState }) => {
      setGameState(data.gameState);
    });
    
    socketClient.on(SOCKET_EVENTS.BOARD_UPDATED, (data: { board: Card[] }) => {
      updateBoard(data.board);
    });
    
    socketClient.on(SOCKET_EVENTS.TURN_CHANGED, (data: { turn: any }) => {
      updateTurn(data.turn);
    });
    
    socketClient.on(SOCKET_EVENTS.CLUE_GIVEN, (data: { clue: Clue }) => {
      addClue(data.clue);
      showInfo(`Pista: ${data.clue.word} - ${data.clue.number}`);
    });
    
    socketClient.on(SOCKET_EVENTS.CARD_REVEALED, (data: { index: number; card: Card }) => {
      revealCard(data.index, data.card);
    });
    
    socketClient.on(SOCKET_EVENTS.GAME_ENDED, (data: { result: GameResult }) => {
      setGameResult(data.result);
      const winnerText = data.result.winner === 'red' ? 'Rojo' : 'Azul';
      showSuccess(`¡El equipo ${winnerText} ha ganado!`);
    });
    
    socketClient.on(SOCKET_EVENTS.TIMER_UPDATE, (data: { timerInfo: TimerInfo }) => {
      setTimerInfo(data.timerInfo);
    });
    
    // Eventos de error
    socketClient.on(SOCKET_EVENTS.ERROR, (data: { message: string }) => {
      setLoading(false);
      showError(data.message);
    });
    
    // Cleanup
    return () => {
      socketClient.off('connect');
      socketClient.off('disconnect');
      socketClient.off('connect_error');
      socketClient.off(SOCKET_EVENTS.ROOM_CREATED);
      socketClient.off(SOCKET_EVENTS.ROOM_JOINED);
      socketClient.off(SOCKET_EVENTS.ROOM_LEFT);
      socketClient.off(SOCKET_EVENTS.ROOM_UPDATED);
      socketClient.off(SOCKET_EVENTS.PLAYER_JOINED);
      socketClient.off(SOCKET_EVENTS.PLAYER_LEFT);
      socketClient.off(SOCKET_EVENTS.PLAYER_UPDATED);
      socketClient.off(SOCKET_EVENTS.TEAM_CHANGED);
      socketClient.off(SOCKET_EVENTS.ROLE_CHANGED);
      socketClient.off(SOCKET_EVENTS.CONFIG_UPDATED);
      socketClient.off(SOCKET_EVENTS.CONFIG_LOCKED);
      socketClient.off(SOCKET_EVENTS.GAME_STARTED);
      socketClient.off(SOCKET_EVENTS.GAME_STATE_UPDATED);
      socketClient.off(SOCKET_EVENTS.BOARD_UPDATED);
      socketClient.off(SOCKET_EVENTS.TURN_CHANGED);
      socketClient.off(SOCKET_EVENTS.CLUE_GIVEN);
      socketClient.off(SOCKET_EVENTS.CARD_REVEALED);
      socketClient.off(SOCKET_EVENTS.GAME_ENDED);
      socketClient.off(SOCKET_EVENTS.TIMER_UPDATE);
      socketClient.off(SOCKET_EVENTS.ERROR);
    };
  }, [
    setGameState,
    updateBoard,
    updateTurn,
    addClue,
    revealCard,
    setGameResult,
    setTimerInfo,
    setRoom,
    setCurrentPlayer,
    updatePlayer,
    addPlayer,
    removePlayer,
    updatePlayerTeam,
    updatePlayerRole,
    setConfigLocked,
    leaveRoom,
    showSuccess,
    showError,
    showInfo,
    setLoading,
  ]);
  
  return {
    connect,
    disconnect,
    createRoom,
    joinRoom,
    exitRoom,
    changeTeam,
    changeRole,
    updateConfig,
    startGame,
    giveClue,
    selectCard,
    endTurn,
    endGame,
  };
};

// Made with Bob
