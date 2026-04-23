import { normalizeWord } from './wordBank';

/**
 * Registro de palabras usadas por sala
 */
interface WordUsageRecord {
  /** Palabras que han sido usadas */
  usedWords: Set<string>;
  
  /** Timestamp de la última actualización */
  lastUpdated: number;
  
  /** Número de partidas jugadas */
  gamesPlayed: number;
}

/**
 * Gestor de palabras usadas por sala
 */
class WordTracker {
  /** Mapa de ID de sala a registro de palabras usadas */
  private roomUsage: Map<string, WordUsageRecord>;
  
  /** Tiempo máximo de inactividad antes de limpiar (1 hora) */
  private readonly CLEANUP_THRESHOLD_MS = 3600_000;
  
  /** Intervalo de limpieza automática (10 minutos) */
  private readonly CLEANUP_INTERVAL_MS = 600_000;
  
  /** Timer para limpieza automática */
  private cleanupTimer: NodeJS.Timeout | null = null;
  
  constructor() {
    this.roomUsage = new Map();
    this.startCleanupTimer();
  }
  
  /**
   * Inicia el timer de limpieza automática
   */
  private startCleanupTimer(): void {
    this.cleanupTimer = setInterval(() => {
      this.cleanupInactiveRooms();
    }, this.CLEANUP_INTERVAL_MS);
  }
  
  /**
   * Detiene el timer de limpieza automática
   */
  public stopCleanupTimer(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer);
      this.cleanupTimer = null;
    }
  }
  
  /**
   * Registra palabras usadas en una sala
   */
  public markWordsAsUsed(roomId: string, words: string[]): void {
    let record = this.roomUsage.get(roomId);
    
    if (!record) {
      record = {
        usedWords: new Set(),
        lastUpdated: Date.now(),
        gamesPlayed: 0,
      };
      this.roomUsage.set(roomId, record);
    }
    
    // Normalizar y agregar palabras
    for (const word of words) {
      record.usedWords.add(normalizeWord(word));
    }
    
    record.lastUpdated = Date.now();
    record.gamesPlayed++;
  }
  
  /**
   * Obtiene palabras disponibles (no usadas) de un banco
   */
  public getAvailableWords(roomId: string, wordBank: string[]): string[] {
    const record = this.roomUsage.get(roomId);
    
    if (!record) {
      // Si no hay registro, todas las palabras están disponibles
      return [...wordBank];
    }
    
    // Filtrar palabras que no han sido usadas
    return wordBank.filter(word => {
      const normalized = normalizeWord(word);
      return !record.usedWords.has(normalized);
    });
  }
  
  /**
   * Verifica si una palabra ha sido usada en una sala
   */
  public isWordUsed(roomId: string, word: string): boolean {
    const record = this.roomUsage.get(roomId);
    
    if (!record) {
      return false;
    }
    
    const normalized = normalizeWord(word);
    return record.usedWords.has(normalized);
  }
  
  /**
   * Obtiene el número de palabras usadas en una sala
   */
  public getUsedWordsCount(roomId: string): number {
    const record = this.roomUsage.get(roomId);
    return record ? record.usedWords.size : 0;
  }
  
  /**
   * Obtiene el número de partidas jugadas en una sala
   */
  public getGamesPlayedCount(roomId: string): number {
    const record = this.roomUsage.get(roomId);
    return record ? record.gamesPlayed : 0;
  }
  
  /**
   * Resetea las palabras usadas de una sala
   */
  public resetRoom(roomId: string): void {
    const record = this.roomUsage.get(roomId);
    
    if (record) {
      record.usedWords.clear();
      record.lastUpdated = Date.now();
      // Mantener el contador de partidas jugadas
    }
  }
  
  /**
   * Elimina completamente el registro de una sala
   */
  public removeRoom(roomId: string): void {
    this.roomUsage.delete(roomId);
  }
  
  /**
   * Limpia salas inactivas
   */
  public cleanupInactiveRooms(): number {
    const now = Date.now();
    let cleaned = 0;
    
    for (const [roomId, record] of this.roomUsage.entries()) {
      const inactiveTime = now - record.lastUpdated;
      
      if (inactiveTime > this.CLEANUP_THRESHOLD_MS) {
        this.roomUsage.delete(roomId);
        cleaned++;
      }
    }
    
    if (cleaned > 0) {
      console.log(`🧹 WordTracker: Limpiadas ${cleaned} salas inactivas`);
    }
    
    return cleaned;
  }
  
  /**
   * Obtiene estadísticas del tracker
   */
  public getStats(): {
    totalRooms: number;
    totalWordsTracked: number;
    totalGamesPlayed: number;
  } {
    let totalWordsTracked = 0;
    let totalGamesPlayed = 0;
    
    for (const record of this.roomUsage.values()) {
      totalWordsTracked += record.usedWords.size;
      totalGamesPlayed += record.gamesPlayed;
    }
    
    return {
      totalRooms: this.roomUsage.size,
      totalWordsTracked,
      totalGamesPlayed,
    };
  }
  
  /**
   * Verifica si hay suficientes palabras disponibles para una partida
   */
  public hasEnoughAvailableWords(
    roomId: string,
    wordBank: string[],
    required: number
  ): boolean {
    const available = this.getAvailableWords(roomId, wordBank);
    return available.length >= required;
  }
  
  /**
   * Obtiene información detallada de una sala
   */
  public getRoomInfo(roomId: string): {
    exists: boolean;
    usedWordsCount: number;
    gamesPlayed: number;
    lastUpdated: number | null;
  } {
    const record = this.roomUsage.get(roomId);
    
    if (!record) {
      return {
        exists: false,
        usedWordsCount: 0,
        gamesPlayed: 0,
        lastUpdated: null,
      };
    }
    
    return {
      exists: true,
      usedWordsCount: record.usedWords.size,
      gamesPlayed: record.gamesPlayed,
      lastUpdated: record.lastUpdated,
    };
  }
  
  /**
   * Limpia todas las salas (útil para testing)
   */
  public clearAll(): void {
    this.roomUsage.clear();
  }
}

/**
 * Instancia singleton del WordTracker
 */
export const wordTracker = new WordTracker();

/**
 * Exportar la clase para testing
 */
export { WordTracker };

// Made with Bob
