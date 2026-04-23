import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Tipos de toast
 */
export type ToastType = 'success' | 'error' | 'warning' | 'info';

/**
 * Interfaz de un toast
 */
export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

/**
 * Tipos de modal
 */
export type ModalType = 
  | 'none'
  | 'createRoom'
  | 'joinRoom'
  | 'roomSettings'
  | 'playerSettings'
  | 'gameRules'
  | 'confirmLeave'
  | 'confirmEndGame'
  | 'gameHistory';

/**
 * Tema de la aplicación
 */
export type Theme = 'light' | 'dark' | 'system';

/**
 * Orientación del dispositivo
 */
export type Orientation = 'portrait' | 'landscape';

/**
 * Estado del store de UI
 */
interface UIStoreState {
  // Modales
  activeModal: ModalType;
  modalData: Record<string, unknown> | null;
  
  // Toasts
  toasts: Toast[];
  
  // Tema
  theme: Theme;
  
  // Loading
  isLoading: boolean;
  loadingMessage: string | null;
  
  // Orientación
  orientation: Orientation;
  
  // Sidebar (para móvil)
  isSidebarOpen: boolean;
  
  // Menú de usuario
  isUserMenuOpen: boolean;
  
  // Acciones de modales
  openModal: (modal: ModalType, data?: Record<string, unknown>) => void;
  closeModal: () => void;
  
  // Acciones de toasts
  addToast: (type: ToastType, message: string, duration?: number) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
  
  // Acciones de tema
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  
  // Acciones de loading
  setLoading: (isLoading: boolean, message?: string) => void;
  
  // Acciones de orientación
  setOrientation: (orientation: Orientation) => void;
  
  // Acciones de sidebar
  toggleSidebar: () => void;
  closeSidebar: () => void;
  
  // Acciones de menú de usuario
  toggleUserMenu: () => void;
  closeUserMenu: () => void;
  
  // Helpers
  showSuccess: (message: string) => void;
  showError: (message: string) => void;
  showWarning: (message: string) => void;
  showInfo: (message: string) => void;
}

/**
 * Duración por defecto de los toasts (en ms)
 */
const DEFAULT_TOAST_DURATION = 5000;

/**
 * Generar ID único para toast
 */
const generateToastId = (): string => {
  return `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Store de Zustand para el estado de UI
 * Persiste el tema en localStorage
 */
export const useUIStore = create<UIStoreState>()(
  persist(
    (set, get) => ({
      // Estado inicial
      activeModal: 'none',
      modalData: null,
      toasts: [],
      theme: 'system',
      isLoading: false,
      loadingMessage: null,
      orientation: 'portrait',
      isSidebarOpen: false,
      isUserMenuOpen: false,
      
      // Acciones de modales
      openModal: (modal, data) => set({
        activeModal: modal,
        modalData: data ?? null,
      }),
      
      closeModal: () => set({
        activeModal: 'none',
        modalData: null,
      }),
      
      // Acciones de toasts
      addToast: (type, message, duration = DEFAULT_TOAST_DURATION) => {
        const id = generateToastId();
        const toast: Toast = { id, type, message, duration };
        
        set((state) => ({
          toasts: [...state.toasts, toast],
        }));
        
        // Auto-remover después de la duración
        if (duration > 0) {
          setTimeout(() => {
            get().removeToast(id);
          }, duration);
        }
      },
      
      removeToast: (id) => set((state) => ({
        toasts: state.toasts.filter(t => t.id !== id),
      })),
      
      clearToasts: () => set({ toasts: [] }),
      
      // Acciones de tema
      setTheme: (theme) => {
        set({ theme });
        
        // Aplicar tema al documento
        const root = document.documentElement;
        
        if (theme === 'system') {
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          root.classList.toggle('dark', prefersDark);
        } else {
          root.classList.toggle('dark', theme === 'dark');
        }
      },
      
      toggleTheme: () => {
        const { theme } = get();
        const newTheme: Theme = theme === 'light' ? 'dark' : 'light';
        get().setTheme(newTheme);
      },
      
      // Acciones de loading
      setLoading: (isLoading, message) => set({
        isLoading,
        loadingMessage: message ?? null,
      }),
      
      // Acciones de orientación
      setOrientation: (orientation) => set({ orientation }),
      
      // Acciones de sidebar
      toggleSidebar: () => set((state) => ({
        isSidebarOpen: !state.isSidebarOpen,
      })),
      
      closeSidebar: () => set({ isSidebarOpen: false }),
      
      // Acciones de menú de usuario
      toggleUserMenu: () => set((state) => ({
        isUserMenuOpen: !state.isUserMenuOpen,
      })),
      
      closeUserMenu: () => set({ isUserMenuOpen: false }),
      
      // Helpers
      showSuccess: (message) => get().addToast('success', message),
      showError: (message) => get().addToast('error', message),
      showWarning: (message) => get().addToast('warning', message),
      showInfo: (message) => get().addToast('info', message),
    }),
    {
      name: 'codigo-secreto-ui',
      partialize: (state) => ({
        theme: state.theme,
      }),
    }
  )
);

/**
 * Selectores específicos para usar en componentes
 */
export const selectActiveModal = (state: UIStoreState) => state.activeModal;
export const selectModalData = (state: UIStoreState) => state.modalData;
export const selectToasts = (state: UIStoreState) => state.toasts;
export const selectTheme = (state: UIStoreState) => state.theme;
export const selectIsLoading = (state: UIStoreState) => state.isLoading;
export const selectLoadingMessage = (state: UIStoreState) => state.loadingMessage;
export const selectOrientation = (state: UIStoreState) => state.orientation;
export const selectIsSidebarOpen = (state: UIStoreState) => state.isSidebarOpen;
export const selectIsUserMenuOpen = (state: UIStoreState) => state.isUserMenuOpen;

/**
 * Hook para verificar si un modal específico está abierto
 */
export const useIsModalOpen = (modal: ModalType): boolean => {
  return useUIStore((state) => state.activeModal === modal);
};

/**
 * Hook para verificar si hay toasts activos
 */
export const useHasToasts = (): boolean => {
  return useUIStore((state) => state.toasts.length > 0);
};

/**
 * Hook para verificar si el tema es oscuro
 */
export const useIsDarkTheme = (): boolean => {
  const theme = useUIStore(selectTheme);
  
  if (theme === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  
  return theme === 'dark';
};

/**
 * Hook para verificar si está en modo landscape
 */
export const useIsLandscape = (): boolean => {
  return useUIStore((state) => state.orientation === 'landscape');
};

// Made with Bob
