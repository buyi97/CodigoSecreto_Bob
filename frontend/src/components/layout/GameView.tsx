import React from 'react';
import { useGameStore } from '@/store/gameStore';
import { useRoomStore } from '@/store/roomStore';
import { GameBoard } from '@/components/game/GameBoard';
import { ClueInput } from '@/components/game/ClueInput';
import { GuessButton } from '@/components/game/GuessButton';
import { Timer } from '@/components/hud/Timer';
import { ScoreBoard } from '@/components/hud/ScoreBoard';
import { TurnIndicator } from '@/components/hud/TurnIndicator';
import { ClueHistory } from '@/components/hud/ClueHistory';
import { GameOver } from '@/components/GameOver';
import { LobbyView } from '@/components/lobby/LobbyView';
import { cn } from '@/utils/formatters';

/**
 * Props del componente GameView
 */
export interface GameViewProps {
  className?: string;
}

/**
 * Componente GameView - Vista principal del juego
 * Organiza todos los componentes según el estado del juego
 */
export const GameView = React.forwardRef<HTMLDivElement, GameViewProps>(
  ({ className }, ref) => {
    const game = useGameStore((state) => state.game);
    const room = useRoomStore((state) => state.room);
    const currentPlayer = useRoomStore((state) => state.getCurrentPlayer());
    
    // Si no hay sala, mostrar mensaje de carga
    if (!room) {
      return (
        <div className="flex items-center justify-center min-h-screen p-4">
          <div className="text-center">
            <div className="text-4xl mb-4">🕵️</div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Cargando...
            </p>
          </div>
        </div>
      );
    }
    
    // Si el juego no ha comenzado, mostrar lobby
    if (!game || game.status === 'waiting') {
      return <LobbyView />;
    }
    
    const isSpymaster = currentPlayer?.role === 'spymaster';
    const isOperative = currentPlayer?.role === 'operative';
    const isPlaying = game.status === 'playing';
    const isFinished = game.status === 'finished';
    
    return (
      <div
        ref={ref}
        className={cn(
          'w-full min-h-screen',
          className
        )}
      >
        {/* Modal de Game Over */}
        {isFinished && <GameOver />}
        
        {/* Vista de juego */}
        {isPlaying && (
          <div className="max-w-[1920px] mx-auto p-4 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
              {/* Columna izquierda - HUD */}
              <aside className="lg:col-span-3 space-y-4">
                {/* Timer */}
                <Timer />
                
                {/* Turn Indicator */}
                <TurnIndicator />
                
                {/* ScoreBoard */}
                <ScoreBoard />
                
                {/* Clue History - Solo en desktop */}
                <div className="hidden lg:block">
                  <ClueHistory maxItems={8} />
                </div>
              </aside>
              
              {/* Columna central - Tablero */}
              <main className="lg:col-span-6 space-y-4">
                {/* Tablero de juego */}
                <GameBoard />
                
                {/* Clue History - Solo en mobile/tablet */}
                <div className="lg:hidden">
                  <ClueHistory maxItems={5} />
                </div>
              </main>
              
              {/* Columna derecha - Controles */}
              <aside className="lg:col-span-3 space-y-4">
                {/* Input de pista para Spymaster */}
                {isSpymaster && <ClueInput />}
                
                {/* Botón de adivinar para Operativos */}
                {isOperative && <GuessButton />}
                
                {/* Información adicional */}
                <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                    ℹ️ Información
                  </h3>
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    {isSpymaster && (
                      <>
                        <p>
                          <strong>Tu rol:</strong> Spymaster 👁️
                        </p>
                        <p>
                          Puedes ver los colores de todas las tarjetas. Da pistas a tu equipo para que adivinen correctamente.
                        </p>
                      </>
                    )}
                    {isOperative && (
                      <>
                        <p>
                          <strong>Tu rol:</strong> Operativo 🎯
                        </p>
                        <p>
                          Selecciona las tarjetas que crees que corresponden a la pista de tu Spymaster. ¡Cuidado con el asesino!
                        </p>
                      </>
                    )}
                    {!isSpymaster && !isOperative && (
                      <>
                        <p>
                          <strong>Tu rol:</strong> Espectador 👀
                        </p>
                        <p>
                          Estás observando la partida. Disfruta del juego sin intervenir.
                        </p>
                      </>
                    )}
                  </div>
                </div>
                
                {/* Atajos de teclado */}
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3 text-sm">
                    ⌨️ Atajos
                  </h3>
                  <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                    <div className="flex justify-between">
                      <span>Tema claro/oscuro:</span>
                      <kbd className="px-2 py-0.5 bg-gray-200 dark:bg-gray-700 rounded">
                        Ctrl + D
                      </kbd>
                    </div>
                    {isOperative && (
                      <div className="flex justify-between">
                        <span>Terminar turno:</span>
                        <kbd className="px-2 py-0.5 bg-gray-200 dark:bg-gray-700 rounded">
                          Ctrl + E
                        </kbd>
                      </div>
                    )}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}
      </div>
    );
  }
);

GameView.displayName = 'GameView';

// Made with Bob
