/**
 * Utilidades para formatear datos
 */

/**
 * Formatea segundos a formato MM:SS
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Formatea segundos a formato legible (ej: "2m 30s")
 */
export function formatTimeVerbose(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`;
  }
  
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  
  if (secs === 0) {
    return `${mins}m`;
  }
  
  return `${mins}m ${secs}s`;
}

/**
 * Formatea una fecha a formato legible
 */
export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

/**
 * Formatea una fecha y hora a formato legible
 */
export function formatDateTime(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Formatea una hora a formato legible
 */
export function formatTimeOfDay(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Formatea un nombre de equipo
 */
export function formatTeamName(team: 'red' | 'blue' | 'spectator'): string {
  const names = {
    red: 'Equipo Rojo',
    blue: 'Equipo Azul',
    spectator: 'Espectador',
  };
  return names[team];
}

/**
 * Formatea un nombre de rol
 */
export function formatRoleName(role: 'spymaster' | 'operative'): string {
  const names = {
    spymaster: 'Líder',
    operative: 'Agente',
  };
  return names[role];
}

/**
 * Formatea un número con separadores de miles
 */
export function formatNumber(num: number): string {
  return num.toLocaleString('es-ES');
}

/**
 * Formatea un porcentaje
 */
export function formatPercentage(value: number, total: number): string {
  if (total === 0) return '0%';
  const percentage = (value / total) * 100;
  return `${Math.round(percentage)}%`;
}

/**
 * Formatea una duración en segundos a formato legible
 */
export function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds} segundo${seconds !== 1 ? 's' : ''}`;
  }
  
  if (seconds < 3600) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    
    if (secs === 0) {
      return `${mins} minuto${mins !== 1 ? 's' : ''}`;
    }
    
    return `${mins} minuto${mins !== 1 ? 's' : ''} y ${secs} segundo${secs !== 1 ? 's' : ''}`;
  }
  
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  
  if (mins === 0) {
    return `${hours} hora${hours !== 1 ? 's' : ''}`;
  }
  
  return `${hours} hora${hours !== 1 ? 's' : ''} y ${mins} minuto${mins !== 1 ? 's' : ''}`;
}

/**
 * Formatea un ID de sala (añade guión en el medio)
 */
export function formatRoomId(roomId: string): string {
  if (roomId.length !== 4) return roomId;
  return `${roomId.slice(0, 2)}-${roomId.slice(2)}`;
}

/**
 * Trunca un texto si es muy largo
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

/**
 * Capitaliza la primera letra de un texto
 */
export function capitalize(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

/**
 * Formatea un nombre de jugador (capitaliza cada palabra)
 */
export function formatPlayerName(name: string): string {
  return name
    .split(' ')
    .map(word => capitalize(word))
    .join(' ');
}

/**
 * Formatea una pista para mostrar
 */
export function formatClue(word: string, number: number): string {
  return `${word.toUpperCase()} - ${number}`;
}

/**
 * Formatea el tiempo relativo (ej: "hace 5 minutos")
 */
export function formatRelativeTime(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const seconds = Math.floor(diff / 1000);
  
  if (seconds < 60) {
    return 'hace unos segundos';
  }
  
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return `hace ${minutes} minuto${minutes !== 1 ? 's' : ''}`;
  }
  
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `hace ${hours} hora${hours !== 1 ? 's' : ''}`;
  }
  
  const days = Math.floor(hours / 24);
  return `hace ${days} día${days !== 1 ? 's' : ''}`;
}

/**
 * Formatea un score (cartas reveladas / total)
 */
export function formatScore(revealed: number, total: number): string {
  return `${revealed}/${total}`;
}

/**
 * Formatea una razón de fin de juego
 */
export function formatGameOverReason(reason: string): string {
  const reasons: Record<string, string> = {
    all_cards_revealed: 'Todas las cartas reveladas',
    assassin_revealed: 'Asesino revelado',
    time_expired: 'Tiempo agotado',
    opponent_disconnected: 'Oponente desconectado',
  };
  
  return reasons[reason] || reason;
}

/**
 * Formatea bytes a formato legible
 */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return `${Math.round(bytes / Math.pow(k, i) * 100) / 100} ${sizes[i]}`;
}

// Made with Bob


/**
 * Utilidad para combinar clases CSS condicionales
 * Similar a clsx/classnames
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
