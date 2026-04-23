import { io, Socket } from 'socket.io-client';
import type { ClientToServerEvents, ServerToClientEvents } from '@/types/socket.types';
import {
  BACKEND_URL,
  RECONNECT_INITIAL_DELAY_MS,
  RECONNECT_MAX_DELAY_MS,
  RECONNECT_BACKOFF_FACTOR,
  MAX_RECONNECT_ATTEMPTS,
} from './constants';

/**
 * Cliente de Socket.io tipado
 */
export type TypedSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

/**
 * Clase para gestionar la conexión de Socket.io
 */
class SocketClient {
  private socket: TypedSocket | null = null;
  private reconnectAttempts = 0;
  private reconnectDelay = RECONNECT_INITIAL_DELAY_MS;
  private reconnectTimer: number | null = null;
  private isManualDisconnect = false;

  /**
   * Conecta al servidor de Socket.io
   */
  connect(): TypedSocket {
    if (this.socket?.connected) {
      return this.socket;
    }

    this.socket = io(BACKEND_URL, {
      transports: ['websocket', 'polling'],
      reconnection: false, // Manejamos la reconexión manualmente
      timeout: 10000,
    }) as TypedSocket;

    this.setupEventListeners();
    this.isManualDisconnect = false;

    return this.socket;
  }

  /**
   * Desconecta del servidor
   */
  disconnect(): void {
    this.isManualDisconnect = true;
    this.clearReconnectTimer();
    
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
    
    this.reconnectAttempts = 0;
    this.reconnectDelay = RECONNECT_INITIAL_DELAY_MS;
  }

  /**
   * Obtiene el socket actual
   */
  getSocket(): TypedSocket | null {
    return this.socket;
  }

  /**
   * Verifica si está conectado
   */
  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }

  /**
   * Configura los event listeners del socket
   */
  private setupEventListeners(): void {
    if (!this.socket) return;

    // Conexión exitosa
    this.socket.on('connect', () => {
      console.log('✅ Conectado al servidor');
      this.reconnectAttempts = 0;
      this.reconnectDelay = RECONNECT_INITIAL_DELAY_MS;
      this.clearReconnectTimer();
    });

    // Error de conexión
    this.socket.on('connect_error', (error) => {
      console.error('❌ Error de conexión:', error.message);
      this.handleReconnect();
    });

    // Desconexión
    this.socket.on('disconnect', (reason) => {
      console.log('🔌 Desconectado:', reason);
      
      // Solo reconectar si no fue desconexión manual
      if (!this.isManualDisconnect && reason !== 'io client disconnect') {
        this.handleReconnect();
      }
    });
  }

  /**
   * Maneja la reconexión con backoff exponencial
   */
  private handleReconnect(): void {
    // Verificar si ya alcanzamos el máximo de intentos
    if (this.reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
      console.error('❌ Máximo de intentos de reconexión alcanzado');
      return;
    }

    // Limpiar timer anterior si existe
    this.clearReconnectTimer();

    console.log(
      `🔄 Reintentando conexión en ${this.reconnectDelay}ms (intento ${this.reconnectAttempts + 1}/${MAX_RECONNECT_ATTEMPTS})`
    );

    // Programar reconexión
    this.reconnectTimer = window.setTimeout(() => {
      this.reconnectAttempts++;
      
      // Intentar reconectar
      if (this.socket && !this.socket.connected) {
        this.socket.connect();
      }

      // Calcular siguiente delay con backoff exponencial
      this.reconnectDelay = Math.min(
        this.reconnectDelay * RECONNECT_BACKOFF_FACTOR,
        RECONNECT_MAX_DELAY_MS
      );
    }, this.reconnectDelay);
  }

  /**
   * Limpia el timer de reconexión
   */
  private clearReconnectTimer(): void {
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  /**
   * Emite un evento al servidor
   */
  emit<K extends keyof ClientToServerEvents>(
    event: K,
    ...args: Parameters<ClientToServerEvents[K]>
  ): void {
    if (!this.socket?.connected) {
      console.warn('⚠️ No se puede emitir evento, socket no conectado:', event);
      return;
    }

    this.socket.emit(event, ...args);
  }

  /**
   * Escucha un evento del servidor
   */
  on<K extends keyof ServerToClientEvents>(
    event: K,
    callback: ServerToClientEvents[K]
  ): void {
    if (!this.socket) {
      console.warn('⚠️ No se puede escuchar evento, socket no inicializado:', event);
      return;
    }

    this.socket.on(event, callback as any);
  }

  /**
   * Deja de escuchar un evento
   */
  off<K extends keyof ServerToClientEvents>(
    event: K,
    callback?: ServerToClientEvents[K]
  ): void {
    if (!this.socket) return;

    if (callback) {
      this.socket.off(event, callback as any);
    } else {
      this.socket.off(event);
    }
  }

  /**
   * Escucha un evento una sola vez
   */
  once<K extends keyof ServerToClientEvents>(
    event: K,
    callback: ServerToClientEvents[K]
  ): void {
    if (!this.socket) {
      console.warn('⚠️ No se puede escuchar evento, socket no inicializado:', event);
      return;
    }

    this.socket.once(event, callback as any);
  }

  /**
   * Obtiene el número de intentos de reconexión
   */
  getReconnectAttempts(): number {
    return this.reconnectAttempts;
  }

  /**
   * Resetea el contador de intentos de reconexión
   */
  resetReconnectAttempts(): void {
    this.reconnectAttempts = 0;
    this.reconnectDelay = RECONNECT_INITIAL_DELAY_MS;
  }
}

/**
 * Instancia singleton del cliente de Socket.io
 */
export const socketClient = new SocketClient();

/**
 * Hook helper para usar en componentes React
 */
export function useSocketEmit() {
  return {
    emit: socketClient.emit.bind(socketClient),
    isConnected: socketClient.isConnected.bind(socketClient),
  };
}

// Made with Bob
