import React, { useEffect, useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { Card, CardContent } from '@/components/ui/Card';
import { cn } from '@/utils/formatters';

/**
 * Props del componente Timer
 */
export interface TimerProps {
  className?: string;
}

/**
 * Componente Timer - Temporizador del turno
 * Muestra el tiempo restante del turno actual con indicadores visuales
 */
export const Timer = React.forwardRef<HTMLDivElement, TimerProps>(
  ({ className }, ref) => {
    const game = useGameStore((state) => state.game);
    const [timeRemaining, setTimeRemaining] = useState<number>(0);
    const [isWarning, setIsWarning] = useState(false);
    const [isCritical, setIsCritical] = useState(false);
    
    useEffect(() => {
      if (!game?.turnStartTime || !game?.turnTimeLimit) {
        setTimeRemaining(0);
        return;
      }
      
      const calculateTimeRemaining = () => {
        const now = Date.now();
        const elapsed = now - game.turnStartTime;
        const remaining = Math.max(0, game.turnTimeLimit - elapsed);
        const seconds = Math.ceil(remaining / 1000);
        
        setTimeRemaining(seconds);
        
        // Advertencia a los 30 segundos
        setIsWarning(seconds <= 30 && seconds > 10);
        
        // Crítico a los 10 segundos
        setIsCritical(seconds <= 10);
        
        return remaining;
      };
      
      // Calcular inmediatamente
      calculateTimeRemaining();
      
      // Actualizar cada segundo
      const interval = setInterval(() => {
        const remaining = calculateTimeRemaining();
        if (remaining <= 0) {
          clearInterval(interval);
        }
      }, 1000);
      
      return () => clearInterval(interval);
    }, [game?.turnStartTime, game?.turnTimeLimit]);
    
    if (!game) {
      return null;
    }
    
    const formatTime = (seconds: number): string => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    };
    
    const getProgressPercentage = (): number => {
      if (!game.turnTimeLimit) return 100;
      const totalSeconds = Math.ceil(game.turnTimeLimit / 1000);
      return (timeRemaining / totalSeconds) * 100;
    };
    
    const progressPercentage = getProgressPercentage();
    
    return (
      <Card
        ref={ref}
        className={cn(
          'transition-all duration-300',
          isCritical && 'ring-2 ring-red-500 animate-pulse',
          isWarning && !isCritical && 'ring-2 ring-yellow-500',
          className
        )}
      >
        <CardContent className="py-4">
          <div className="space-y-3">
            {/* Título */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                ⏱️ Tiempo Restante
              </span>
              {isCritical && (
                <span className="text-xs font-bold text-red-600 dark:text-red-400 animate-pulse">
                  ¡APÚRATE!
                </span>
              )}
              {isWarning && !isCritical && (
                <span className="text-xs font-semibold text-yellow-600 dark:text-yellow-400">
                  Poco tiempo
                </span>
              )}
            </div>
            
            {/* Tiempo */}
            <div className="text-center">
              <div
                className={cn(
                  'text-4xl font-bold tabular-nums transition-colors',
                  isCritical && 'text-red-600 dark:text-red-400',
                  isWarning && !isCritical && 'text-yellow-600 dark:text-yellow-400',
                  !isWarning && !isCritical && 'text-gray-900 dark:text-gray-100'
                )}
              >
                {formatTime(timeRemaining)}
              </div>
            </div>
            
            {/* Barra de progreso */}
            <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={cn(
                  'absolute inset-y-0 left-0 transition-all duration-1000 ease-linear rounded-full',
                  isCritical && 'bg-red-500',
                  isWarning && !isCritical && 'bg-yellow-500',
                  !isWarning && !isCritical && 'bg-green-500'
                )}
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            
            {/* Indicador de turno */}
            <div className="flex items-center justify-center gap-2 text-xs text-gray-600 dark:text-gray-400">
              <div className={cn(
                'w-2 h-2 rounded-full',
                game.currentTeam === 'red' ? 'bg-red-500' : 'bg-blue-500'
              )} />
              <span>
                Turno {game.currentTeam === 'red' ? 'Rojo' : 'Azul'}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
);

Timer.displayName = 'Timer';

// Made with Bob
