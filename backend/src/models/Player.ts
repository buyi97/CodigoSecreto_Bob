/**
 * Equipos disponibles
 */
export type Team = 'red' | 'blue' | 'spectator';

/**
 * Roles disponibles
 */
export type Role = 'spymaster' | 'operative';

/**
 * Jugador en una sala
 */
export interface Player {
  /** ID único del socket del jugador */
  id: string;
  
  /** Nombre del jugador */
  name: string;
  
  /** Equipo al que pertenece */
  team: Team;
  
  /** Rol del jugador */
  role: Role;
  
  /** Si el jugador es el administrador de la sala */
  isAdmin: boolean;
  
  /** Timestamp de cuando se unió a la sala */
  joinedAt: number;
  
  /** Si el jugador está conectado actualmente */
  isConnected: boolean;
}

/**
 * Datos para crear un nuevo jugador
 */
export interface CreatePlayerData {
  id: string;
  name: string;
  isAdmin?: boolean;
}

/**
 * Crea un nuevo jugador con valores por defecto
 */
export function createPlayer(data: CreatePlayerData): Player {
  return {
    id: data.id,
    name: data.name.trim(),
    team: 'spectator',
    role: 'operative',
    isAdmin: data.isAdmin ?? false,
    joinedAt: Date.now(),
    isConnected: true,
  };
}

/**
 * Valida el nombre de un jugador
 */
export function validatePlayerName(name: string): string[] {
  const errors: string[] = [];
  
  if (!name || typeof name !== 'string') {
    errors.push('El nombre es requerido');
    return errors;
  }
  
  const trimmedName = name.trim();
  
  if (trimmedName.length === 0) {
    errors.push('El nombre no puede estar vacío');
  }
  
  if (trimmedName.length < 2) {
    errors.push('El nombre debe tener al menos 2 caracteres');
  }
  
  if (trimmedName.length > 20) {
    errors.push('El nombre no puede tener más de 20 caracteres');
  }
  
  // Validar caracteres permitidos (letras, números, espacios, guiones)
  const validNameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s\-_]+$/;
  if (!validNameRegex.test(trimmedName)) {
    errors.push('El nombre solo puede contener letras, números, espacios, guiones y guiones bajos');
  }
  
  return errors;
}

/**
 * Verifica si un jugador es Spymaster
 */
export function isSpymaster(player: Player): boolean {
  return player.role === 'spymaster';
}

/**
 * Verifica si un jugador es Operative
 */
export function isOperative(player: Player): boolean {
  return player.role === 'operative';
}

/**
 * Verifica si un jugador está en un equipo activo (no espectador)
 */
export function isInActiveTeam(player: Player): boolean {
  return player.team === 'red' || player.team === 'blue';
}

/**
 * Verifica si un jugador es espectador
 */
export function isSpectator(player: Player): boolean {
  return player.team === 'spectator';
}

// Made with Bob
