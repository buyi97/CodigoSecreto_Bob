import {
  TIMER_WARNING_SECONDS,
  TIMER_DANGER_SECONDS,
  TIMER_BONUS_ON_CORRECT,
} from './constants';

/**
 * Estado del temporizador
 */
export type TimerState = 'running' | 'paused' | 'stopped';

/**
 * Nivel de alerta del temporizador
 */
export type TimerAlertLevel = 'normal' | 'warning' | 'danger';

/**
 * Callback para eventos del temporizador
 */
export interface TimerCallbacks {
  /** Se llama cada segundo mientras el timer está corriendo */
  onTick?: (remainingSeconds: number, alertLevel: TimerAlertLevel) => void;
  
  /** Se llama cuando el timer alcanza el nivel de advertencia */
  onWarning?: (remainingSeconds: number) => void;
  
  /** Se llama cuando el timer alcanza el nivel de peligro */
  onDanger?: (remainingSeconds: number) => void;
  
  /** Se llama cuando el timer expira (llega a 0) */
  onExpire?: () => void;
}

/**
 * Información del temporizador
 */
export interface TimerInfo {
  /** ID de la sala */
  roomId: string;
  
  /** Segundos restantes */
  remainingSeconds: number;
  
  /** Segundos totales del turno */
  totalSeconds: number;
  
  /** Estado del temporizador */
  state: TimerState;
  
  /** Nivel de alerta actual */
  alertLevel: TimerAlertLevel;
  
  /** Timestamp de cuando comenzó */
  startedAt: number | null;
  
  /** Timestamp de cuando fue pausado */
  pausedAt: number | null;
}

/**
 * Temporizador para una sala
 */
class RoomTimer {
  private roomId: string;
  private remainingSeconds: number;
  private totalSeconds: number;
  private state: TimerState;
  private intervalId: NodeJS.Timeout | null;
  private callbacks: TimerCallbacks;
  private startedAt: number | null;
  private pausedAt: number | null;
  private lastAlertLevel: TimerAlertLevel;
  
  constructor(roomId: string, seconds: number, callbacks: TimerCallbacks) {
    this.roomId = roomId;
    this.remainingSeconds = seconds;
    this.totalSeconds = seconds;
    this.state = 'stopped';
    this.intervalId = null;
    this.callbacks = callbacks;
    this.startedAt = null;
    this.pausedAt = null;
    this.lastAlertLevel = 'normal';
  }
  
  /**
   * Inicia el temporizador
   */
  start(): void {
    if (this.state === 'running') {
      return;
    }
    
    this.state = 'running';
    this.startedAt = Date.now();
    this.pausedAt = null;
    
    this.intervalId = setInterval(() => {
      this.tick();
    }, 1000);
  }
  
  /**
   * Pausa el temporizador
   */
  pause(): void {
    if (this.state !== 'running') {
      return;
    }
    
    this.state = 'paused';
    this.pausedAt = Date.now();
    
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
  
  /**
   * Reanuda el temporizador
   */
  resume(): void {
    if (this.state !== 'paused') {
      return;
    }
    
    this.start();
  }
  
  /**
   * Detiene el temporizador
   */
  stop(): void {
    this.state = 'stopped';
    
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
  
  /**
   * Reinicia el temporizador con nuevos segundos
   */
  reset(seconds: number): void {
    this.stop();
    this.remainingSeconds = seconds;
    this.totalSeconds = seconds;
    this.startedAt = null;
    this.pausedAt = null;
    this.lastAlertLevel = 'normal';
  }
  
  /**
   * Añade tiempo bonus al temporizador
   */
  addBonus(seconds: number): void {
    this.remainingSeconds += seconds;
    
    // No exceder el tiempo total original
    if (this.remainingSeconds > this.totalSeconds) {
      this.remainingSeconds = this.totalSeconds;
    }
  }
  
  /**
   * Tick del temporizador (se ejecuta cada segundo)
   */
  private tick(): void {
    this.remainingSeconds--;
    
    // Verificar si expiró
    if (this.remainingSeconds <= 0) {
      this.remainingSeconds = 0;
      this.stop();
      
      if (this.callbacks.onExpire) {
        this.callbacks.onExpire();
      }
      
      return;
    }
    
    // Determinar nivel de alerta
    const alertLevel = this.getAlertLevel();
    
    // Emitir eventos de alerta si cambió el nivel
    if (alertLevel !== this.lastAlertLevel) {
      if (alertLevel === 'warning' && this.callbacks.onWarning) {
        this.callbacks.onWarning(this.remainingSeconds);
      } else if (alertLevel === 'danger' && this.callbacks.onDanger) {
        this.callbacks.onDanger(this.remainingSeconds);
      }
      
      this.lastAlertLevel = alertLevel;
    }
    
    // Emitir tick
    if (this.callbacks.onTick) {
      this.callbacks.onTick(this.remainingSeconds, alertLevel);
    }
  }
  
  /**
   * Obtiene el nivel de alerta actual
   */
  private getAlertLevel(): TimerAlertLevel {
    if (this.remainingSeconds <= TIMER_DANGER_SECONDS) {
      return 'danger';
    } else if (this.remainingSeconds <= TIMER_WARNING_SECONDS) {
      return 'warning';
    }
    return 'normal';
  }
  
  /**
   * Obtiene información del temporizador
   */
  getInfo(): TimerInfo {
    return {
      roomId: this.roomId,
      remainingSeconds: this.remainingSeconds,
      totalSeconds: this.totalSeconds,
      state: this.state,
      alertLevel: this.getAlertLevel(),
      startedAt: this.startedAt,
      pausedAt: this.pausedAt,
    };
  }
}

/**
 * Gestor de temporizadores para múltiples salas
 */
class TimerManager {
  private timers: Map<string, RoomTimer>;
  
  constructor() {
    this.timers = new Map();
  }
  
  /**
   * Crea un temporizador para una sala
   */
  createTimer(roomId: string, seconds: number, callbacks: TimerCallbacks): void {
    // Detener y eliminar timer existente si hay uno
    this.removeTimer(roomId);
    
    const timer = new RoomTimer(roomId, seconds, callbacks);
    this.timers.set(roomId, timer);
  }
  
  /**
   * Inicia el temporizador de una sala
   */
  startTimer(roomId: string): boolean {
    const timer = this.timers.get(roomId);
    
    if (!timer) {
      return false;
    }
    
    timer.start();
    return true;
  }
  
  /**
   * Pausa el temporizador de una sala
   */
  pauseTimer(roomId: string): boolean {
    const timer = this.timers.get(roomId);
    
    if (!timer) {
      return false;
    }
    
    timer.pause();
    return true;
  }
  
  /**
   * Reanuda el temporizador de una sala
   */
  resumeTimer(roomId: string): boolean {
    const timer = this.timers.get(roomId);
    
    if (!timer) {
      return false;
    }
    
    timer.resume();
    return true;
  }
  
  /**
   * Detiene el temporizador de una sala
   */
  stopTimer(roomId: string): boolean {
    const timer = this.timers.get(roomId);
    
    if (!timer) {
      return false;
    }
    
    timer.stop();
    return true;
  }
  
  /**
   * Reinicia el temporizador de una sala con nuevos segundos
   */
  resetTimer(roomId: string, seconds: number): boolean {
    const timer = this.timers.get(roomId);
    
    if (!timer) {
      return false;
    }
    
    timer.reset(seconds);
    return true;
  }
  
  /**
   * Añade tiempo bonus al temporizador de una sala
   */
  addBonusTime(roomId: string, seconds: number = TIMER_BONUS_ON_CORRECT): boolean {
    const timer = this.timers.get(roomId);
    
    if (!timer) {
      return false;
    }
    
    timer.addBonus(seconds);
    return true;
  }
  
  /**
   * Elimina el temporizador de una sala
   */
  removeTimer(roomId: string): void {
    const timer = this.timers.get(roomId);
    
    if (timer) {
      timer.stop();
      this.timers.delete(roomId);
    }
  }
  
  /**
   * Obtiene información del temporizador de una sala
   */
  getTimerInfo(roomId: string): TimerInfo | null {
    const timer = this.timers.get(roomId);
    return timer ? timer.getInfo() : null;
  }
  
  /**
   * Verifica si existe un temporizador para una sala
   */
  hasTimer(roomId: string): boolean {
    return this.timers.has(roomId);
  }
  
  /**
   * Obtiene el número de temporizadores activos
   */
  getActiveTimersCount(): number {
    return this.timers.size;
  }
  
  /**
   * Limpia todos los temporizadores
   */
  clearAll(): void {
    for (const timer of this.timers.values()) {
      timer.stop();
    }
    
    this.timers.clear();
  }
}

/**
 * Instancia singleton del TimerManager
 */
export const timerManager = new TimerManager();

/**
 * Exportar la clase para testing
 */
export { TimerManager };

// Made with Bob
