/**
 * Tipos relacionados con la UI
 */

/**
 * Vista actual de la aplicación
 */
export type AppView = 
  | 'home' 
  | 'create-room' 
  | 'join-room' 
  | 'room-lobby' 
  | 'game' 
  | 'game-over';

/**
 * Estado del modal
 */
export interface ModalState {
  isOpen: boolean;
  type: 'password' | 'config' | 'history' | 'help' | null;
  data?: any;
}

/**
 * Estado del toast/notificación
 */
export interface ToastState {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

/**
 * Tema de la aplicación
 */
export type Theme = 'light' | 'dark' | 'system';

/**
 * Orientación del dispositivo
 */
export type Orientation = 'portrait' | 'landscape';

/**
 * Tamaño de pantalla
 */
export type ScreenSize = 'mobile' | 'tablet' | 'desktop';

/**
 * Estado de carga
 */
export interface LoadingState {
  isLoading: boolean;
  message?: string;
}

/**
 * Estado del bottom sheet (móvil)
 */
export interface BottomSheetState {
  isOpen: boolean;
  content: 'config' | 'history' | 'players' | null;
  snapPoint?: number;
}

/**
 * Configuración de accesibilidad
 */
export interface AccessibilitySettings {
  reduceMotion: boolean;
  highContrast: boolean;
  largeText: boolean;
  screenReader: boolean;
}

/**
 * Preferencias del usuario
 */
export interface UserPreferences {
  theme: Theme;
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  accessibility: AccessibilitySettings;
}

// Made with Bob
