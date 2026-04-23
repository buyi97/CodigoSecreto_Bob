import { Server, Socket } from 'socket.io';
import { roomManager } from '../services/RoomManager';
import { gameService } from '../services/GameService';
import { timerManager } from '../utils/timerManager';
import { SOCKET_EVENTS, TIMER_BONUS_ON_CORRECT } from '../utils/constants';
import { emitToRoom, emitToPlayer } from './roomEvents';
import { Team, Role } from '../models/Player';
import { GameConfig } from '../models/GameConfig';

/**
 * Datos almacenados en el socket
 */
interface SocketData {
  playerId?: string;
  roomId?: string;
  playerName?: string;
}

/**
 * Configura los manejadores de eventos de Socket.io
 */
export function setupSocketHandlers(io: Server): void {
  io.on(SOCKET_EVENTS.CONNECTION, (socket: Socket) => {
    console.log(`🔌 Cliente conectado: ${socket.id}`);
    
    const socketData: SocketData = {};
    
    // ========================================================================
    // EVENTOS DE SALA
    // ========================================================================
    
    /**
     * Crear sala
     */
    socket.on(SOCKET_EVENTS.CREATE_ROOM, async (data: {
      playerName: string;
      isPrivate: boolean;
      password?: string;
    }) => {
      try {
        const result = await roomManager.createRoom(
          data.playerName,
          data.isPrivate,
          data.password
        );
        
        if (!result.success || !result.data) {
          socket.emit(SOCKET_EVENTS.ERROR, { message: result.error });
          return;
        }
        
        const { room, player } = result.data;
        
        // Guardar datos en el socket
        socketData.playerId = player.id;
        socketData.roomId = room.id;
        socketData.playerName = player.name;
        
        // Unir al socket a la sala
        socket.join(room.id);
        
        // Emitir confirmación
        socket.emit(SOCKET_EVENTS.ROOM_CREATED, {
          room: serializeRoom(room, player.id),
          player,
        });
        
        console.log(`🏠 Sala creada: ${room.id} por ${player.name}`);
      } catch (error) {
        socket.emit(SOCKET_EVENTS.ERROR, {
          message: error instanceof Error ? error.message : 'Error al crear sala',
        });
      }
    });
    
    /**
     * Unirse a sala
     */
    socket.on(SOCKET_EVENTS.JOIN_ROOM, async (data: {
      roomId: string;
      playerName: string;
      password?: string;
    }) => {
      try {
        const result = await roomManager.joinRoom(
          data.roomId,
          data.playerName,
          data.password
        );
        
        if (!result.success || !result.data) {
          socket.emit(SOCKET_EVENTS.ERROR, { message: result.error });
          return;
        }
        
        const { room, player } = result.data;
        
        // Guardar datos en el socket
        socketData.playerId = player.id;
        socketData.roomId = room.id;
        socketData.playerName = player.name;
        
        // Unir al socket a la sala
        socket.join(room.id);
        
        // Emitir confirmación al jugador
        socket.emit(SOCKET_EVENTS.ROOM_JOINED, {
          room: serializeRoom(room, player.id),
          player,
        });
        
        // Notificar a otros jugadores
        emitToRoom(io, room.id, SOCKET_EVENTS.PLAYER_JOINED, { player }, socket.id);
        
        console.log(`👤 ${player.name} se unió a sala ${room.id}`);
      } catch (error) {
        socket.emit(SOCKET_EVENTS.ERROR, {
          message: error instanceof Error ? error.message : 'Error al unirse a sala',
        });
      }
    });
    
    /**
     * Salir de sala
     */
    socket.on(SOCKET_EVENTS.LEAVE_ROOM, () => {
      handlePlayerLeave(io, socket, socketData, false);
    });
    
    // ========================================================================
    // EVENTOS DE CONFIGURACIÓN
    // ========================================================================
    
    /**
     * Actualizar configuración
     */
    socket.on(SOCKET_EVENTS.UPDATE_CONFIG, (data: { config: Partial<GameConfig> }) => {
      if (!socketData.roomId || !socketData.playerId) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: 'No estás en una sala' });
        return;
      }
      
      const result = roomManager.updateRoomConfig(
        socketData.roomId,
        socketData.playerId,
        data.config
      );
      
      if (!result.success) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: result.error });
        return;
      }
      
      // Notificar a todos en la sala
      emitToRoom(io, socketData.roomId, SOCKET_EVENTS.CONFIG_UPDATED, {
        config: result.data,
      });
    });
    
    /**
     * Asignar equipo
     */
    socket.on(SOCKET_EVENTS.ASSIGN_TEAM, (data: { playerId: string; team: Team }) => {
      if (!socketData.roomId || !socketData.playerId) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: 'No estás en una sala' });
        return;
      }
      
      const result = roomManager.assignTeam(
        socketData.roomId,
        socketData.playerId,
        data.playerId,
        data.team
      );
      
      if (!result.success) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: result.error });
        return;
      }
      
      // Notificar a todos en la sala
      emitToRoom(io, socketData.roomId, SOCKET_EVENTS.TEAM_ASSIGNED, {
        player: result.data,
      });
    });
    
    /**
     * Asignar rol
     */
    socket.on(SOCKET_EVENTS.ASSIGN_ROLE, (data: { playerId: string; role: Role }) => {
      if (!socketData.roomId || !socketData.playerId) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: 'No estás en una sala' });
        return;
      }
      
      const result = roomManager.assignRole(
        socketData.roomId,
        socketData.playerId,
        data.playerId,
        data.role
      );
      
      if (!result.success) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: result.error });
        return;
      }
      
      // Notificar a todos en la sala
      emitToRoom(io, socketData.roomId, SOCKET_EVENTS.ROLE_ASSIGNED, {
        player: result.data,
      });
    });
    
    // ========================================================================
    // EVENTOS DE JUEGO
    // ========================================================================
    
    /**
     * Iniciar partida
     */
    socket.on(SOCKET_EVENTS.START_GAME, () => {
      if (!socketData.roomId || !socketData.playerId) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: 'No estás en una sala' });
        return;
      }
      
      const room = roomManager.getRoom(socketData.roomId);
      if (!room) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: 'Sala no encontrada' });
        return;
      }
      
      const result = gameService.startGame(room);
      
      if (!result.success) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: result.error });
        return;
      }
      
      // Crear temporizador
      setupGameTimer(io, room.id, room.config.firstTurnTimeSeconds);
      
      // Notificar a todos en la sala
      emitToRoom(io, socketData.roomId, SOCKET_EVENTS.GAME_STARTED, {
        gameState: result.data,
      });
      
      // Iniciar temporizador
      timerManager.startTimer(room.id);
      
      console.log(`🎮 Partida iniciada en sala ${room.id}`);
    });
    
    /**
     * Enviar pista (Spymaster)
     */
    socket.on(SOCKET_EVENTS.SUBMIT_CLUE, (data: { word: string; number: number }) => {
      if (!socketData.roomId || !socketData.playerId) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: 'No estás en una sala' });
        return;
      }
      
      const room = roomManager.getRoom(socketData.roomId);
      if (!room) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: 'Sala no encontrada' });
        return;
      }
      
      const result = gameService.submitClue(
        room,
        socketData.playerId,
        data.word,
        data.number
      );
      
      if (!result.success) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: result.error });
        return;
      }
      
      // Resetear temporizador con tiempo normal
      timerManager.resetTimer(room.id, room.config.turnTimeSeconds);
      timerManager.startTimer(room.id);
      
      // Notificar a todos en la sala
      emitToRoom(io, socketData.roomId, SOCKET_EVENTS.CLUE_SUBMITTED, {
        clue: result.data,
        turn: room.gameState.turn,
      });
    });
    
    /**
     * Revelar carta (Operative)
     */
    socket.on(SOCKET_EVENTS.REVEAL_CARD, (data: { word: string }) => {
      if (!socketData.roomId || !socketData.playerId) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: 'No estás en una sala' });
        return;
      }
      
      const room = roomManager.getRoom(socketData.roomId);
      if (!room) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: 'Sala no encontrada' });
        return;
      }
      
      const result = gameService.revealCard(room, socketData.playerId, data.word);
      
      if (!result.success || !result.data) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: result.error });
        return;
      }
      
      const { card, shouldContinue, gameOver, winner } = result.data;
      
      // Si es carta correcta y debe continuar, añadir bonus de tiempo
      if (shouldContinue && card.type === room.gameState.turn?.team) {
        timerManager.addBonusTime(room.id, TIMER_BONUS_ON_CORRECT);
      }
      
      // Notificar carta revelada
      emitToRoom(io, socketData.roomId, SOCKET_EVENTS.CARD_REVEALED, {
        card,
        stats: room.gameState.stats,
      });
      
      // Si el juego terminó
      if (gameOver && winner) {
        timerManager.stopTimer(room.id);
        
        emitToRoom(io, socketData.roomId, SOCKET_EVENTS.GAME_OVER, {
          result: room.gameState.result,
          board: room.gameState.board,
        });
        
        console.log(`🏆 Partida terminada en sala ${room.id}. Ganador: ${winner}`);
      }
      // Si debe cambiar de turno
      else if (!shouldContinue) {
        const turnResult = gameService.changeTurn(room);
        
        if (turnResult.success) {
          // Resetear temporizador
          timerManager.resetTimer(room.id, room.config.turnTimeSeconds);
          timerManager.startTimer(room.id);
          
          emitToRoom(io, socketData.roomId, SOCKET_EVENTS.TURN_CHANGED, {
            turn: turnResult.data,
          });
        }
      }
    });
    
    /**
     * Volver al lobby
     */
    socket.on(SOCKET_EVENTS.RETURN_TO_LOBBY, () => {
      if (!socketData.roomId || !socketData.playerId) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: 'No estás en una sala' });
        return;
      }
      
      const room = roomManager.getRoom(socketData.roomId);
      if (!room) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: 'Sala no encontrada' });
        return;
      }
      
      const result = roomManager.resetRoom(socketData.roomId, socketData.playerId);
      
      if (!result.success) {
        socket.emit(SOCKET_EVENTS.ERROR, { message: result.error });
        return;
      }
      
      // Detener temporizador
      timerManager.removeTimer(room.id);
      
      // Notificar a todos
      emitToRoom(io, socketData.roomId, SOCKET_EVENTS.CONFIG_UNLOCKED, {
        room: serializeRoom(room, socketData.playerId),
      });
    });
    
    // ========================================================================
    // EVENTOS DE DESCONEXIÓN
    // ========================================================================
    
    socket.on(SOCKET_EVENTS.DISCONNECT, () => {
      console.log(`🔌 Cliente desconectado: ${socket.id}`);
      handlePlayerLeave(io, socket, socketData, true);
    });
  });
}

/**
 * Maneja la salida de un jugador
 */
function handlePlayerLeave(
  io: Server,
  socket: Socket,
  socketData: SocketData,
  isDisconnect: boolean
): void {
  if (!socketData.roomId || !socketData.playerId) {
    return;
  }
  
  const result = roomManager.removePlayer(socketData.roomId, socketData.playerId);
  
  if (result.success) {
    // Notificar a otros jugadores
    const event = isDisconnect ? SOCKET_EVENTS.PLAYER_DISCONNECTED : SOCKET_EVENTS.PLAYER_LEFT;
    
    emitToRoom(io, socketData.roomId, event, {
      playerId: socketData.playerId,
      playerName: socketData.playerName,
    }, socket.id);
    
    // Si la sala quedó vacía, limpiar temporizador
    if (result.data && result.data.players.size === 0) {
      timerManager.removeTimer(socketData.roomId);
    }
    
    console.log(`👋 ${socketData.playerName} salió de sala ${socketData.roomId}`);
  }
  
  // Limpiar datos del socket
  socket.leave(socketData.roomId);
  socketData.roomId = undefined;
  socketData.playerId = undefined;
}

/**
 * Configura el temporizador del juego
 */
function setupGameTimer(io: Server, roomId: string, seconds: number): void {
  timerManager.createTimer(roomId, seconds, {
    onTick: (remaining, alertLevel) => {
      emitToRoom(io, roomId, SOCKET_EVENTS.TIMER_TICK, {
        remainingSeconds: remaining,
        alertLevel,
      });
    },
    
    onWarning: (remaining) => {
      emitToRoom(io, roomId, SOCKET_EVENTS.TIMER_WARNING, {
        remainingSeconds: remaining,
      });
    },
    
    onDanger: (remaining) => {
      emitToRoom(io, roomId, SOCKET_EVENTS.TIMER_DANGER, {
        remainingSeconds: remaining,
      });
    },
    
    onExpire: () => {
      emitToRoom(io, roomId, SOCKET_EVENTS.TIMER_EXPIRED, {});
      
      // Cambiar turno automáticamente
      const room = roomManager.getRoom(roomId);
      if (room && room.gameState.isActive) {
        const result = gameService.changeTurn(room);
        
        if (result.success) {
          timerManager.resetTimer(roomId, room.config.turnTimeSeconds);
          timerManager.startTimer(roomId);
          
          emitToRoom(io, roomId, SOCKET_EVENTS.TURN_CHANGED, {
            turn: result.data,
          });
        }
      }
    },
  });
}

/**
 * Serializa una sala para enviar al cliente
 * Oculta información sensible según el rol del jugador
 */
function serializeRoom(room: any, playerId: string): any {
  const player = room.players.get(playerId);
  const isSpymaster = player && player.role === 'spymaster';
  
  return {
    id: room.id,
    isPrivate: room.isPrivate,
    players: Array.from(room.players.values()),
    config: room.config,
    gameState: {
      ...room.gameState,
      // Ocultar tipos de cartas si no es Spymaster
      board: isSpymaster 
        ? room.gameState.board 
        : room.gameState.board.map((card: any) => ({
            ...card,
            type: card.revealed ? card.type : 'hidden',
          })),
    },
    configLocked: room.configLocked,
    createdAt: room.createdAt,
  };
}

// Made with Bob
