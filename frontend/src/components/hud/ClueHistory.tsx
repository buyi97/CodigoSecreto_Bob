import React from 'react';
import { useGameStore } from '@/store/gameStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/formatters';
import { Clue } from '@/types/game.types';

/**
 * Props del componente ClueHistory
 */
export interface ClueHistoryProps {
  className?: string;
  maxItems?: number;
}

/**
 * Componente ClueHistory - Historial de pistas
 * Muestra las últimas pistas dadas por ambos equipos
 */
export const ClueHistory = React.forwardRef<HTMLDivElement, ClueHistoryProps>(
  ({ className, maxItems = 10 }, ref) => {
    const game = useGameStore((state) => state.game);
    
    if (!game || !game.clueHistory || game.clueHistory.length === 0) {
      return (
        <Card ref={ref} className={className}>
          <CardHeader>
            <CardTitle>📜 Historial de Pistas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-6">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                No hay pistas aún
              </p>
            </div>
          </CardContent>
        </Card>
      );
    }
    
    // Obtener las últimas pistas (más recientes primero)
    const recentClues = [...game.clueHistory]
      .reverse()
      .slice(0, maxItems);
    
    return (
      <Card ref={ref} className={className}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>📜 Historial de Pistas</CardTitle>
            <Badge variant="default" size="sm">
              {game.clueHistory.length}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {recentClues.map((clue, index) => (
              <ClueHistoryItem
                key={`${clue.team}-${clue.turnNumber}-${index}`}
                clue={clue}
                isRecent={index === 0}
              />
            ))}
          </div>
          
          {game.clueHistory.length > maxItems && (
            <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-center text-gray-600 dark:text-gray-400">
                Mostrando las últimas {maxItems} de {game.clueHistory.length} pistas
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }
);

ClueHistory.displayName = 'ClueHistory';

/**
 * Props del componente ClueHistoryItem
 */
interface ClueHistoryItemProps {
  clue: Clue;
  isRecent?: boolean;
}

/**
 * Componente ClueHistoryItem - Item individual del historial
 */
const ClueHistoryItem: React.FC<ClueHistoryItemProps> = ({ clue, isRecent = false }) => {
  const isRed = clue.team === 'red';
  const isBlue = clue.team === 'blue';
  
  return (
    <div
      className={cn(
        'p-3 rounded-lg border transition-all',
        isRed && 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
        isBlue && 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
        isRecent && 'ring-2',
        isRecent && isRed && 'ring-red-500/50',
        isRecent && isBlue && 'ring-blue-500/50'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        {/* Información de la pista */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <div className={cn(
              'w-3 h-3 rounded-full flex-shrink-0',
              isRed ? 'bg-red-500' : 'bg-blue-500'
            )} />
            <span className={cn(
              'font-bold text-base truncate',
              isRed 
                ? 'text-red-900 dark:text-red-100'
                : 'text-blue-900 dark:text-blue-100'
            )}>
              {clue.word}
            </span>
            <Badge
              variant="default"
              size="sm"
              className="flex-shrink-0"
            >
              {clue.count}
            </Badge>
          </div>
          
          <div className="flex items-center gap-2 text-xs">
            <span className={cn(
              isRed 
                ? 'text-red-700 dark:text-red-300'
                : 'text-blue-700 dark:text-blue-300'
            )}>
              Turno #{clue.turnNumber}
            </span>
            {clue.givenBy && (
              <>
                <span className="text-gray-400 dark:text-gray-600">•</span>
                <span className={cn(
                  isRed 
                    ? 'text-red-700 dark:text-red-300'
                    : 'text-blue-700 dark:text-blue-300'
                )}>
                  por {clue.givenBy}
                </span>
              </>
            )}
          </div>
        </div>
        
        {/* Badge de reciente */}
        {isRecent && (
          <Badge variant="success" size="sm" className="flex-shrink-0">
            Actual
          </Badge>
        )}
      </div>
    </div>
  );
};

ClueHistoryItem.displayName = 'ClueHistoryItem';

// Made with Bob
