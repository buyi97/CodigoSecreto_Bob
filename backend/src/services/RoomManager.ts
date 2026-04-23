import { 
  Room, 
  createRoom, 
  CreateRoomData,
  isRoomEmpty,
  isRoomFull,
  updateLastActivity,
  resetGameState,
  transferAdmin,
  getAdmin,
  countConnectedPlayers,
} from '../models/Room';
import { 
  Player, 
  createPlayer, 
  CreatePlayerData,
  validatePlayerName,
  Team,
  Role,
} from '../models/Player';
import { GameConfig, validateGameConfig, mergeGameConfig } from '../models/GameConfig';
import { hashPassword, verifyPassword, validatePassword } from '../utils/hashUtils';
import { 
  ROOM_ID_MIN, 
  ROOM_ID_MAX,
  MAX_PLAYERS_PER_ROOM,
  ROOM_CLEANUP_DELAY_MS,
  ERROR_MESSAGES,
} from '../utils/constants';
import { env } from '../config/env';

/**
 * Resultado de una operación del manager
 */
export interface ManagerResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Gestor de salas
 */
export class RoomManager {
  private rooms: Map<string, Room>;
  private cleanupTimer: NodeJS.Timeout | null;
  
  constructor() {
    this.rooms = new Map();
    this.cleanupTimer = null;
    this.startCleanupTimer();
  }
  
  /**
   * Inicia el timer de limpieza automática
   */
  private startCleanupTimer(): void {
    this.cleanupTimer = setInterval(() => {
      this.cleanupInactiveRooms();
    }, ROOM_CLEANUP_DELAY_MS);
  }
  
  /**
   * Detiene el timer de limpieza
   */
  stopCleanupTimer(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer);
      this.cleanupTimer = null;
    }
  }
  
  /**
   * Crea una nueva sala
   */
  async createRoom(
    playerName: string,
    isPrivate: boolean,
    password?: string
  ): Promise<ManagerResult<{ room: Room; player: Player }>> {
    // Validar nombre del jugador
    const nameValidation = validatePlayerName(playerName);
    if (nameValidation.length > 0) {
      return {
        success: false,
        error: nameValidation.join(', '),
      };
    }
    
    // Validar contraseña si es privada
    if (isPrivate) {
      if (!password) {
        return {
          success: false,
          error: ERROR_MESSAGES.ROOM_PASSWORD_REQUIRED,
        };
      }
      
      const passwordValidation = validatePassword(password);
      if (!passwordValidation.valid) {
        return {
          success: false,
          error: passwordValidation.errors.join(', '),
        };
      }
    }
    
    // Verificar límite de salas
    if (this.rooms.size >= env.MAX_ROOMS) {
      return {
        success: false,
        error: `Se ha alcanzado el límite de ${env.MAX_ROOMS} salas`,
      };
    }
    
    try {
      // Generar ID único
      const roomId = this.generateUniqueRoomId();
      
      // Hashear contraseña si es necesario
      let passwordHash: string | undefined;
      if (isPrivate && password) {
        passwordHash = await hashPassword(password);
      }
      
      // Crear jugador administrador
      const adminPlayer = createPlayer({
        id: this.generatePlayerId(),
        name: playerName,
        isAdmin: true,
      });
      
      // Crear sala
      const roomData: CreateRoomData = {
        id: roomId,
        isPrivate,
        passwordHash,
        adminPlayer,
      };
      
      const room = createRoom(roomData);
      
      // Guardar sala
      this.rooms.set(roomId, room);
      
      return {
        success: true,
        data: { room, player: adminPlayer },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : ERROR_MESSAGES.INTERNAL_ERROR,
      };
    }
  }
  
  /**
   * Une un jugador a una sala existente
   */
  async joinRoom(
    roomId: string,
    playerName: string,
    password?: string
  ): Promise<ManagerResult<{ room: Room; player: Player }>> {
    // Validar nombre del jugador
    const nameValidation = validatePlayerName(playerName);
    if (nameValidation.length > 0) {
      return {
        success: false,
        error: nameValidation.join(', '),
      };
    }
    
    // Obtener sala
    const room = this.rooms.get(roomId);
    if (!room) {
      return {
        success: false,
        error: ERROR_MESSAGES.ROOM_NOT_FOUND,
      };
    }
    
    // Verificar si la sala está llena
    if (isRoomFull(room, MAX_PLAYERS_PER_ROOM)) {
      return {
        success: false,
        error: ERROR_MESSAGES.ROOM_FULL,
      };
    }
    
    // Verificar contraseña si es privada
    if (room.isPrivate && room.passwordHash) {
      if (!password) {
        return {
          success: false,
          error: ERROR_MESSAGES.ROOM_PASSWORD_REQUIRED,
        };
      }
      
      try {
        const isValid = await verifyPassword(password, room.passwordHash);
        if (!isValid) {
          return {
            success: false,
            error: ERROR_MESSAGES.ROOM_PASSWORD_INCORRECT,
          };
        }
      } catch (error) {
        return {
          success: false,
          error: ERROR_MESSAGES.INTERNAL_ERROR,
        };
      }
    }
    
    // Crear jugador
    const player = createPlayer({
      id: this.generatePlayerId(),
      name: playerName,
      isAdmin: false,
    });
    
    // Agregar jugador a la sala
    room.players.set(player.id, player);
    updateLastActivity(room);
    
    return {
      success: true,
      data: { room, player },
    };
  }
  
  /**
   * Remueve un jugador de una sala
   */
  removePlayer(roomId: string, playerId: string): ManagerResult<Room> {
    const room = this.rooms.get(roomId);
    if (!room) {
      return {
        success: false,
        error: ERROR_MESSAGES.ROOM_NOT_FOUND,
      };
    }
    
    const player = room.players.get(playerId);
    if (!player) {
      return {
        success: false,
        error: ERROR_MESSAGES.PLAYER_NOT_FOUND,
      };
    }
    
    // Remover jugador
    room.players.delete(playerId);
    
    // Si era el admin y quedan jugadores, transferir admin
    if (player.isAdmin && room.players.size > 0) {
      const nextPlayer = Array.from(room.players.values())[0];
      if (nextPlayer) {
        transferAdmin(room, nextPlayer.id);
      }
    }
    
    // Si la sala quedó vacía, eliminarla
    if (isRoomEmpty(room)) {
      this.rooms.delete(roomId);
    } else {
      updateLastActivity(room);
    }
    
    return {
      success: true,
      data: room,
    };
  }
  
  /**
   * Actualiza la configuración de una sala
   */
  updateRoomConfig(
    roomId: string,
    playerId: string,
    config: Partial<GameConfig>
  ): ManagerResult<GameConfig> {
    const room = this.rooms.get(roomId);
    if (!room) {
      return {
        success: false,
        error: ERROR_MESSAGES.ROOM_NOT_FOUND,
      };
    }
    
    // Verificar que el jugador es admin
    const player = room.players.get(playerId);
    if (!player || !player.isAdmin) {
      return {
        success: false,
        error: ERROR_MESSAGES.PLAYER_NOT_ADMIN,
      };
    }
    
    // Verificar que la configuración no está bloqueada
    if (room.configLocked) {
      return {
        success: false,
        error: ERROR_MESSAGES.CONFIG_LOCKED,
      };
    }
    
    // Validar configuración
    const errors = validateGameConfig(config);
    if (errors.length > 0) {
      return {
        success: false,
        error: errors.join(', '),
      };
    }
    
    // Actualizar configuración
    room.config = mergeGameConfig({ ...room.config, ...config });
    updateLastActivity(room);
    
    return {
      success: true,
      data: room.config,
    };
  }
  
  /**
   * Asigna un equipo a un jugador
   */
  assignTeam(
    roomId: string,
    adminId: string,
    playerId: string,
    team: Team
  ): ManagerResult<Player> {
    const room = this.rooms.get(roomId);
    if (!room) {
      return {
        success: false,
        error: ERROR_MESSAGES.ROOM_NOT_FOUND,
      };
    }
    
    // Verificar que quien asigna es admin
    const admin = room.players.get(adminId);
    if (!admin || !admin.isAdmin) {
      return {
        success: false,
        error: ERROR_MESSAGES.PLAYER_NOT_ADMIN,
      };
    }
    
    // Verificar que la configuración no está bloqueada
    if (room.configLocked) {
      return {
        success: false,
        error: ERROR_MESSAGES.CONFIG_LOCKED,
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
    
    // Asignar equipo
    player.team = team;
    updateLastActivity(room);
    
    return {
      success: true,
      data: player,
    };
  }
  
  /**
   * Asigna un rol a un jugador
   */
  assignRole(
    roomId: string,
    adminId: string,
    playerId: string,
    role: Role
  ): ManagerResult<Player> {
    const room = this.rooms.get(roomId);
    if (!room) {
      return {
        success: false,
        error: ERROR_MESSAGES.ROOM_NOT_FOUND,
      };
    }
    
    // Verificar que quien asigna es admin
    const admin = room.players.get(adminId);
    if (!admin || !admin.isAdmin) {
      return {
        success: false,
        error: ERROR_MESSAGES.PLAYER_NOT_ADMIN,
      };
    }
    
    // Verificar que la configuración no está bloqueada
    if (room.configLocked) {
      return {
        success: false,
        error: ERROR_MESSAGES.CONFIG_LOCKED,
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
    
    // Asignar rol
    player.role = role;
    updateLastActivity(room);
    
    return {
      success: true,
      data: player,
    };
  }
  
  /**
   * Resetea el juego de una sala (volver al lobby)
   */
  resetRoom(roomId: string, adminId: string): ManagerResult<Room> {
    const room = this.rooms.get(roomId);
    if (!room) {
      return {
        success: false,
        error: ERROR_MESSAGES.ROOM_NOT_FOUND,
      };
    }
    
    // Verificar que quien resetea es admin
    const admin = room.players.get(adminId);
    if (!admin || !admin.isAdmin) {
      return {
        success: false,
        error: ERROR_MESSAGES.PLAYER_NOT_ADMIN,
      };
    }
    
    // Resetear estado del juego
    resetGameState(room);
    updateLastActivity(room);
    
    return {
      success: true,
      data: room,
    };
  }
  
  /**
   * Obtiene una sala por ID
   */
  getRoom(roomId: string): Room | undefined {
    return this.rooms.get(roomId);
  }
  
  /**
   * Verifica si existe una sala
   */
  roomExists(roomId: string): boolean {
    return this.rooms.has(roomId);
  }
  
  /**
   * Obtiene todas las salas
   */
  getAllRooms(): Room[] {
    return Array.from(this.rooms.values());
  }
  
  /**
   * Obtiene el número de salas activas
   */
  getRoomCount(): number {
    return this.rooms.size;
  }
  
  /**
   * Limpia salas inactivas
   */
  private cleanupInactiveRooms(): void {
    const now = Date.now();
    let cleaned = 0;
    
    for (const [roomId, room] of this.rooms.entries()) {
      const inactiveTime = now - room.lastActivityAt;
      const connectedPlayers = countConnectedPlayers(room);
      
      // Eliminar si está vacía o inactiva por mucho tiempo
      if (isRoomEmpty(room) || (connectedPlayers === 0 && inactiveTime > ROOM_CLEANUP_DELAY_MS)) {
        this.rooms.delete(roomId);
        cleaned++;
      }
    }
    
    if (cleaned > 0) {
      console.log(`🧹 RoomManager: Limpiadas ${cleaned} salas inactivas`);
    }
  }
  
  /**
   * Genera un ID único de sala (4 dígitos)
   */
  private generateUniqueRoomId(): string {
    let attempts = 0;
    const maxAttempts = 100;
    
    while (attempts < maxAttempts) {
      const id = Math.floor(Math.random() * (ROOM_ID_MAX - ROOM_ID_MIN + 1) + ROOM_ID_MIN).toString();
      
      if (!this.rooms.has(id)) {
        return id;
      }
      
      attempts++;
    }
    
    throw new Error('No se pudo generar un ID único de sala');
  }
  
  /**
   * Genera un ID único de jugador
   */
  private generatePlayerId(): string {
    return `player_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  
  /**
   * Obtiene estadísticas del manager
   */
  getStats(): {
    totalRooms: number;
    totalPlayers: number;
    activeGames: number;
  } {
    let totalPlayers = 0;
    let activeGames = 0;
    
    for (const room of this.rooms.values()) {
      totalPlayers += room.players.size;
      if (room.gameState.isActive) {
        activeGames++;
      }
    }
    
    return {
      totalRooms: this.rooms.size,
      totalPlayers,
      activeGames,
    };
  }
  
  /**
   * Limpia todas las salas (útil para testing)
   */
  clearAll(): void {
    this.rooms.clear();
  }
}

/**
 * Instancia singleton del RoomManager
 */
export const roomManager = new RoomManager();

// Made with Bob
