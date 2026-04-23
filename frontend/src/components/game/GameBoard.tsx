import React from 'react';
import { useGameStore } from '@/store/gameStore';
import { useRoomStore } from '@/store/roomStore';
import { useGameActions } from '@/hooks/useGameActions';
import { GameCard } from './GameCard';
import { Card as CardType } from '@/types/game.types';
import { cn } from '@/utils/formatters';

/**
 * Props del componente GameBoard
 */
export interface GameBoardProps {
  className?: string;
}

/**
 * Componente GameBoard - Tablero de juego con las 25 tarjetas
 * Organiza las tarjetas en una cuadrícula 5x5
 */
export const GameBoard = React.forwardRef<HTMLDivElement, GameBoardProps>(
  ({ className }, ref) => {
    const game = useGameStore((state) => state.game);
    const currentPlayer = useRoomStore((state) => state.getCurrentPlayer());
    const { selectCard } = useGameActions();
    
    const handleCardClick = (card: CardType) => {
      // Solo los operativos pueden seleccionar tarjetas
      if (currentPlayer?.role === 'operative' && !card.revealed) {
        selectCard(card.id);
      }
    };
    
    if (!game || !game.board) {
      return (
        <div className="flex items-center justify-center p-8">
          <p className="text-gray-600 dark:text-gray-400">
            Cargando tablero...
          </p>
        </div>
      );
    }
    
    const isSpymaster = currentPlayer?.role === 'spymaster';
    const currentTeam = game.currentTeam;
    const isCurrentTeamTurn = currentPlayer?.team === currentTeam;
    
    return (
      <div
        ref={ref}
        className={cn(
          'w-full max-w-5xl mx-auto',
          className
        )}
      >
        {/* Información del turno */}
        <div className="mb-4 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={cn(
                'w-4 h-4 rounded-full',
                currentTeam === 'red' ? 'bg-red-500' : 'bg-blue-500'
              )} />
              <span className="font-semibold text-gray-900 dark:text-gray-100">
                Turno del equipo {currentTeam === 'red' ? 'Rojo' : 'Azul'}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              {isSpymaster && (
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  👁️ Vista de Spymaster
                </span>
              )}
              {!isSpymaster && isCurrentTeamTurn && (
                <span className="text-sm text-green-600 dark:text-green-400">
                  ✓ Tu turno
                </span>
              )}
              {!isSpymaster && !isCurrentTeamTurn && (
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  ⏳ Esperando...
                </span>
              )}
            </div>
          </div>
          
          {/* Pista actual */}
          {game.currentClue && (
            <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Pista:
                </span>
                <span className="font-bold text-lg text-gray-900 dark:text-gray-100">
                  {game.currentClue.word}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  ({game.currentClue.count} {game.currentClue.count === 1 ? 'palabra' : 'palabras'})
                </span>
              </div>
              <div className="mt-1 text-xs text-gray-500 dark:text-gray-500">
                Intentos restantes: {game.guessesRemaining}
              </div>
            </div>
          )}
        </div>
        
        {/* Tablero de tarjetas 5x5 */}
        <div
          className={cn(
            'grid grid-cols-5 gap-2 sm:gap-3 md:gap-4',
            'p-4 bg-gray-100 dark:bg-gray-900 rounded-lg',
            'border-2 border-gray-300 dark:border-gray-700'
          )}
        >
          {game.board.map((card) => (
            <GameCard
              key={card.id}
              card={card}
              onClick={handleCardClick}
              disabled={isSpymaster || !isCurrentTeamTurn}
            />
          ))}
        </div>
        
        {/* Contador de tarjetas restantes */}
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-red-900 dark:text-red-100">
                🔴 Equipo Rojo
              </span>
              <span className="text-2xl font-bold text-red-600 dark:text-red-400">
                {game.redCardsRemaining}
              </span>
            </div>
          </div>
          
          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                🔵 Equipo Azul
              </span>
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {game.blueCardsRemaining}
              </span>
            </div>
          </div>
        </div>
        
        {/* Advertencia para Spymaster */}
        {isSpymaster && (
          <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              👁️ Como Spymaster, puedes ver los colores de todas las tarjetas pero no puedes seleccionarlas.
            </p>
          </div>
        )}
      </div>
    );
  }
);

GameBoard.displayName = 'GameBoard';

// Made with Bob
