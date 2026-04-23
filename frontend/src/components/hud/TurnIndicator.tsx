import React from 'react';
import { useGameStore } from '@/store/gameStore';
import { useRoomStore } from '@/store/roomStore';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/formatters';

/**
 * Props del componente TurnIndicator
 */
export interface TurnIndicatorProps {
  className?: string;
}

/**
 * Componente TurnIndicator - Indicador del turno actual
 * Muestra qué equipo está jugando, el rol activo y la fase del turno
 */
export const TurnIndicator = React.forwardRef<HTMLDivElement, TurnIndicatorProps>(
  ({ className }, ref) => {
    const game = useGameStore((state) => state.game);
    const currentPlayer = useRoomStore((state) => state.getCurrentPlayer());
    
    if (!game) {
      return null;
    }
    
    const isRedTurn = game.currentTeam === 'red';
    const isBlueTurn = game.currentTeam === 'blue';
    const isMyTeamTurn = currentPlayer?.team === game.currentTeam;
    const hasClue = !!game.currentClue;
    
    // Determinar la fase del turno
    const getPhase = () => {
      if (!hasClue) {
        return {
          name: 'Esperando Pista',
          icon: '🤔',
          description: 'El Spymaster está pensando en una pista',
        };
      }
      
      if (game.guessesRemaining > 0) {
        return {
          name: 'Adivinando',
          icon: '🎯',
          description: 'Los operativos están seleccionando palabras',
        };
      }
      
      return {
        name: 'Fin de Turno',
        icon: '⏭️',
        description: 'Preparando el siguiente turno',
      };
    };
    
    const phase = getPhase();
    const teamColor = isRedTurn ? 'red' : 'blue';
    
    return (
      <Card
        ref={ref}
        className={cn(
          'transition-all duration-300',
          isMyTeamTurn && 'ring-2',
          isRedTurn && isMyTeamTurn && 'ring-red-500',
          isBlueTurn && isMyTeamTurn && 'ring-blue-500',
          className
        )}
      >
        <CardContent className="py-4">
          <div className="space-y-3">
            {/* Equipo en turno */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={cn(
                  'w-6 h-6 rounded-full',
                  isRedTurn ? 'bg-red-500' : 'bg-blue-500'
                )} />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg text-gray-900 dark:text-gray-100">
                      Equipo {isRedTurn ? 'Rojo' : 'Azul'}
                    </span>
                    {isMyTeamTurn && (
                      <Badge variant="success" size="sm">
                        Tu equipo
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    Turno #{game.turnNumber || 1}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Fase del turno */}
            <div className={cn(
              'p-3 rounded-lg border-2',
              isRedTurn 
                ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
            )}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{phase.icon}</span>
                <span className={cn(
                  'font-semibold text-sm',
                  isRedTurn 
                    ? 'text-red-900 dark:text-red-100'
                    : 'text-blue-900 dark:text-blue-100'
                )}>
                  {phase.name}
                </span>
              </div>
              <p className={cn(
                'text-xs',
                isRedTurn 
                  ? 'text-red-700 dark:text-red-300'
                  : 'text-blue-700 dark:text-blue-300'
              )}>
                {phase.description}
              </p>
            </div>
            
            {/* Información del jugador actual */}
            {currentPlayer && (
              <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600 dark:text-gray-400">
                    Tu rol:
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {currentPlayer.role === 'spymaster' ? 'Spymaster 👁️' : 'Operativo 🎯'}
                    </span>
                  </div>
                </div>
                {isMyTeamTurn && (
                  <div className="mt-1 pt-1 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {currentPlayer.role === 'spymaster' && !hasClue && '💡 Da una pista a tu equipo'}
                      {currentPlayer.role === 'spymaster' && hasClue && '👀 Observa cómo juega tu equipo'}
                      {currentPlayer.role === 'operative' && !hasClue && '⏳ Espera la pista del Spymaster'}
                      {currentPlayer.role === 'operative' && hasClue && '🎯 Selecciona las palabras correctas'}
                    </p>
                  </div>
                )}
              </div>
            )}
            
            {/* Pista actual */}
            {hasClue && game.currentClue && (
              <div className={cn(
                'p-3 rounded-lg border-2',
                isRedTurn 
                  ? 'bg-red-100 dark:bg-red-900/30 border-red-300 dark:border-red-700'
                  : 'bg-blue-100 dark:bg-blue-900/30 border-blue-300 dark:border-blue-700'
              )}>
                <div className="text-center">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                    Pista actual:
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    <span className={cn(
                      'text-xl font-bold',
                      isRedTurn 
                        ? 'text-red-900 dark:text-red-100'
                        : 'text-blue-900 dark:text-blue-100'
                    )}>
                      {game.currentClue.word}
                    </span>
                    <Badge variant="default" size="sm">
                      {game.currentClue.count}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Intentos restantes: {game.guessesRemaining}
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }
);

TurnIndicator.displayName = 'TurnIndicator';

// Made with Bob
