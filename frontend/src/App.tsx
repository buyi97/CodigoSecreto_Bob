import React, { useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { GameView } from '@/components/layout/GameView';
import { Toast } from '@/components/ui/Toast';
import { useSocket } from '@/hooks/useSocket';
import { useUIStore } from '@/store/uiStore';
import { useTheme } from '@/hooks/useTheme';

/**
 * Componente App - Componente raíz de la aplicación
 * Inicializa conexiones, maneja el tema y renderiza la vista principal
 */
function App() {
  const socket = useSocket();
  const { theme, initTheme } = useTheme();
  const toasts = useUIStore((state) => state.toasts);
  const removeToast = useUIStore((state) => state.removeToast);
  
  // Inicializar tema al montar
  useEffect(() => {
    initTheme();
  }, [initTheme]);
  
  // Conectar socket al montar
  useEffect(() => {
    socket.connect();
    
    return () => {
      socket.disconnect();
    };
  }, [socket]);
  
  // Aplicar clase de tema al documento
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);
  
  // Manejar atajos de teclado globales
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + D: Toggle theme
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        const { toggleTheme } = useTheme.getState();
        toggleTheme();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  
  return (
    <div className="app">
      <MainLayout>
        <GameView />
      </MainLayout>
      
      {/* Toast notifications */}
      <div className="fixed bottom-4 right-4 z-50 space-y-2">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            duration={toast.duration}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;

// Made with Bob
