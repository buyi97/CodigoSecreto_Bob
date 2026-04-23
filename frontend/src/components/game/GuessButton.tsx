import React from 'react';
import { useGameStore } from '@/store/gameStore';
import { useRoomStore } from '@/store/roomStore';
import { useGameActions } from '@/hooks/useGameActions';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { cn } from '@/utils/formatters';

/**
 * Props del componente GuessButton
 */
export interface GuessButtonProps {
  className?: string;
}

/**
 * Componente GuessButton - Botón para terminar el turno
 * Solo visible para operativos del equipo en turno
 */
export const GuessButton = React.forwardRef<HTMLDivElement, GuessButtonProps>(
  ({ className }, ref) => {
    const game = useGameStore((state) => state.game);
    const currentPlayer = useRoomStore((state) => state.getCurrentPlayer());
    const { endTurn, canEndTurn } = useGameActions();
    
    const isOperative = currentPlayer?.role === 'operative';
    const isCurrentTeamTurn = currentPlayer?.team === game?.currentTeam;
    const canEnd = canEndTurn();
    const hasClue = !!game?.currentClue;
    
    // Si no es operativo o no es su turno, no mostrar el componente
    if (!isOperative || !isCurrentTeamTurn) {
      return null;
    }
    
    // Si no hay pista aún, mostrar mensaje de espera
    if (!hasClue) {
      return (
        <Card ref={ref} className={cn('w-full', className)}>
          <CardContent className="py-6">
            <div className="text-center space-y-2">
              <p className="text-lg font-medium text-gray-900 dark:text-gray-100">
                ⏳ Esperando pista del Spymaster...
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Tu Spymaster está pensando en una pista para ayudarte.
              </p>
            </div>
          </CardContent>
        </Card>
      );
    }
    
    const guessesRemaining = game?.guessesRemaining ?? 0;
    const clue = game?.currentClue;
    
    const handleEndTurn = () => {
      if (canEnd) {
        endTurn();
      }
    };
    
    return (
      <Card ref={ref} className={cn('w-full', className)}>
        <CardContent className="py-6">
          <div className="space-y-4">
            {/* Información de la pista actual */}
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Pista actual:
              </p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {clue?.word}
                </span>
                <span className="text-lg text-gray-600 dark:text-gray-400">
                  ({clue?.count})
                </span>
              </div>
            </div>
            
            {/* Contador de intentos */}
            <div className="flex items-center justify-center gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Intentos restantes:
              </span>
              <span className={cn(
                'text-xl font-bold',
                guessesRemaining > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              )}>
                {guessesRemaining}
              </span>
            </div>
            
            {/* Botón de terminar turno */}
            <Button
              variant="outline"
              size="lg"
              onClick={handleEndTurn}
              disabled={!canEnd}
              className="w-full"
            >
              {guessesRemaining > 0 ? '✋ Terminar Turno' : '⏭️ Pasar Turno'}
            </Button>
            
            {/* Información adicional */}
            <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
                {guessesRemaining > 0 
                  ? 'Puedes seguir adivinando o terminar tu turno ahora.'
                  : 'Has usado todos tus intentos. Termina el turno para pasar al otro equipo.'}
              </p>
            </div>
            
            {/* Consejos */}
            {guessesRemaining > 0 && (
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <h4 className="font-medium text-blue-900 dark:text-blue-100 text-xs mb-2">
                  💡 Consejo
                </h4>
                <p className="text-xs text-blue-800 dark:text-blue-200">
                  Si no estás seguro de la siguiente palabra, es mejor terminar el turno para evitar revelar una tarjeta del equipo contrario o al asesino.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }
);

GuessButton.displayName = 'GuessButton';

// Made with Bob
