import React from 'react';
import { Card as CardType, CardType as CardTypeEnum } from '@/types/game.types';
import { useGameStore } from '@/store/gameStore';
import { useRoomStore } from '@/store/roomStore';
import { cn } from '@/utils/formatters';

/**
 * Props del componente GameCard
 */
export interface GameCardProps {
  card: CardType;
  onClick?: (card: CardType) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * Componente GameCard - Tarjeta individual del tablero
 * Muestra una palabra con su estado (revelada/oculta) y tipo
 */
export const GameCard = React.forwardRef<HTMLButtonElement, GameCardProps>(
  ({ card, onClick, disabled = false, className }, ref) => {
    const currentPlayer = useRoomStore((state) => state.getCurrentPlayer());
    const currentTeam = useGameStore((state) => state.game?.currentTeam);
    const isSpymaster = currentPlayer?.role === 'spymaster';
    const isCurrentTeamTurn = currentPlayer?.team === currentTeam;
    const canSelect = !disabled && !card.revealed && isCurrentTeamTurn && !isSpymaster;
    
    const handleClick = () => {
      if (canSelect && onClick) {
        onClick(card);
      }
    };
    
    // Determinar el color de fondo según el tipo y estado
    const getCardColor = () => {
      // Si está revelada, mostrar el color real
      if (card.revealed) {
        switch (card.type) {
          case 'red':
            return 'bg-red-500 text-white border-red-600';
          case 'blue':
            return 'bg-blue-500 text-white border-blue-600';
          case 'neutral':
            return 'bg-gray-400 text-white border-gray-500';
          case 'assassin':
            return 'bg-black text-white border-gray-900';
          default:
            return 'bg-gray-200 text-gray-900 border-gray-300';
        }
      }
      
      // Si es Spymaster y no está revelada, mostrar el color con opacidad
      if (isSpymaster) {
        switch (card.type) {
          case 'red':
            return 'bg-red-100 text-red-900 border-red-300 dark:bg-red-900/30 dark:text-red-100 dark:border-red-700';
          case 'blue':
            return 'bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-900/30 dark:text-blue-100 dark:border-blue-700';
          case 'neutral':
            return 'bg-gray-100 text-gray-900 border-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600';
          case 'assassin':
            return 'bg-gray-900 text-white border-black dark:bg-black dark:border-gray-700';
          default:
            return 'bg-white text-gray-900 border-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600';
        }
      }
      
      // Para operativos, mostrar color neutro
      return 'bg-white text-gray-900 border-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600';
    };
    
    // Determinar si mostrar indicador de tipo para Spymaster
    const getTypeIndicator = () => {
      if (!isSpymaster || card.revealed) return null;
      
      switch (card.type) {
        case 'red':
          return '🔴';
        case 'blue':
          return '🔵';
        case 'neutral':
          return '⚪';
        case 'assassin':
          return '💀';
        default:
          return null;
      }
    };
    
    const typeIndicator = getTypeIndicator();
    
    return (
      <button
        ref={ref}
        onClick={handleClick}
        disabled={!canSelect}
        className={cn(
          'relative w-full aspect-[3/2] rounded-lg border-2 transition-all duration-200',
          'flex flex-col items-center justify-center p-3',
          'font-semibold text-sm sm:text-base md:text-lg',
          'focus:outline-none focus:ring-2 focus:ring-offset-2',
          getCardColor(),
          canSelect && 'hover:scale-105 hover:shadow-lg cursor-pointer',
          canSelect && 'focus:ring-blue-500',
          !canSelect && 'cursor-not-allowed opacity-75',
          card.revealed && 'shadow-inner',
          className
        )}
        aria-label={`Tarjeta: ${card.word}${card.revealed ? ' (revelada)' : ''}`}
        aria-pressed={card.revealed}
      >
        {/* Indicador de tipo para Spymaster */}
        {typeIndicator && (
          <span className="absolute top-1 right-1 text-xs sm:text-sm">
            {typeIndicator}
          </span>
        )}
        
        {/* Palabra */}
        <span className="text-center break-words max-w-full px-1">
          {card.word}
        </span>
        
        {/* Indicador de revelada */}
        {card.revealed && (
          <span className="absolute bottom-1 right-1 text-xs opacity-75">
            ✓
          </span>
        )}
        
        {/* Efecto de hover para operativos */}
        {canSelect && (
          <div className="absolute inset-0 rounded-lg bg-blue-500/0 hover:bg-blue-500/10 transition-colors pointer-events-none" />
        )}
      </button>
    );
  }
);

GameCard.displayName = 'GameCard';

// Made with Bob
