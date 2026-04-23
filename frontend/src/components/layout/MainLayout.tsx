import React from 'react';
import { useRoomStore } from '@/store/roomStore';
import { useUIStore } from '@/store/uiStore';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/formatters';

/**
 * Props del componente MainLayout
 */
export interface MainLayoutProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Componente MainLayout - Layout principal de la aplicación
 * Incluye header, navegación y área de contenido
 */
export const MainLayout = React.forwardRef<HTMLDivElement, MainLayoutProps>(
  ({ children, className }, ref) => {
    const room = useRoomStore((state) => state.room);
    const currentPlayer = useRoomStore((state) => state.getCurrentPlayer());
    const { theme, toggleTheme } = useTheme();
    const showToast = useUIStore((state) => state.showToast);
    
    const isDark = theme === 'dark';
    
    return (
      <div
        ref={ref}
        className={cn(
          'min-h-screen flex flex-col',
          'bg-gray-50 dark:bg-gray-900',
          'text-gray-900 dark:text-gray-100',
          'transition-colors duration-200',
          className
        )}
      >
        {/* Header */}
        <header className="sticky top-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo y título */}
              <div className="flex items-center gap-3">
                <div className="text-2xl">🕵️</div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                    Código Secreto
                  </h1>
                  {room && (
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Sala: {room.name}
                    </p>
                  )}
                </div>
              </div>
              
              {/* Información del jugador y controles */}
              <div className="flex items-center gap-3">
                {/* Información del jugador */}
                {currentPlayer && (
                  <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <div className={cn(
                      'w-2 h-2 rounded-full',
                      currentPlayer.team === 'red' && 'bg-red-500',
                      currentPlayer.team === 'blue' && 'bg-blue-500',
                      currentPlayer.team === 'spectator' && 'bg-gray-500'
                    )} />
                    <span className="text-sm font-medium">
                      {currentPlayer.name}
                    </span>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      {currentPlayer.role === 'spymaster' && '👁️'}
                      {currentPlayer.role === 'operative' && '🎯'}
                      {currentPlayer.role === 'spectator' && '👀'}
                    </span>
                  </div>
                )}
                
                {/* Botón de tema */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleTheme}
                  aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
                >
                  {isDark ? '☀️' : '🌙'}
                </Button>
              </div>
            </div>
          </div>
        </header>
        
        {/* Contenido principal */}
        <main className="flex-1 w-full">
          {children}
        </main>
        
        {/* Footer */}
        <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                © 2024 Código Secreto - Juego multijugador inspirado en Codenames
              </p>
              <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-gray-400">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
                >
                  GitHub
                </a>
                <span>•</span>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    showToast('Versión 1.0.0', 'info');
                  }}
                  className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors cursor-pointer"
                >
                  v1.0.0
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    );
  }
);

MainLayout.displayName = 'MainLayout';

// Made with Bob
