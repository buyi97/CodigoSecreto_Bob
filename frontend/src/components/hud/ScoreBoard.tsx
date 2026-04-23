import React from 'react';
import { useGameStore } from '@/store/gameStore';
import { useRoomStore } from '@/store/roomStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/formatters';

/**
 * Props del componente ScoreBoard
 */
export interface ScoreBoardProps {
  className?: string;
}

/**
 * Componente ScoreBoard - Marcador del juego
 * Muestra las tarjetas restantes de cada equipo y el progreso
 */
export const ScoreBoard = React.forwardRef<HTMLDivElement, ScoreBoardProps>(
  ({ className }, ref) => {
    const game = useGameStore((state) => state.game);
    const room = useRoomStore((state) => state.room);
    
    if (!game || !room) {
      return null;
    }
    
    const redTeamPlayers = room.players.filter(p => p.team === 'red');
    const blueTeamPlayers = room.players.filter(p => p.team === 'blue');
    
    const redProgress = game.redCardsRemaining === 0 ? 100 : 
      ((9 - game.redCardsRemaining) / 9) * 100;
    const blueProgress = game.blueCardsRemaining === 0 ? 100 : 
      ((8 - game.blueCardsRemaining) / 8) * 100;
    
    const isRedTurn = game.currentTeam === 'red';
    const isBlueTurn = game.currentTeam === 'blue';
    
    return (
      <Card ref={ref} className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            🏆 Marcador
          </CardTitle>
        </CardHeader>
        
        <CardContent>
          <div className="space-y-4">
            {/* Equipo Rojo */}
            <div
              className={cn(
                'p-4 rounded-lg border-2 transition-all',
                isRedTurn 
                  ? 'bg-red-50 dark:bg-red-900/20 border-red-500 ring-2 ring-red-500/50' 
                  : 'bg-red-50/50 dark:bg-red-900/10 border-red-200 dark:border-red-800'
              )}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-red-500" />
                  <span className="font-semibold text-red-900 dark:text-red-100">
                    Equipo Rojo
                  </span>
                  {isRedTurn && (
                    <Badge variant="default" size="sm">
                      En turno
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-red-600 dark:text-red-400">
                    {game.redCardsRemaining}
                  </span>
                  <span className="text-sm text-red-700 dark:text-red-300">
                    / 9
                  </span>
                </div>
              </div>
              
              {/* Barra de progreso */}
              <div className="relative h-2 bg-red-200 dark:bg-red-900/30 rounded-full overflow-hidden mb-2">
                <div
                  className="absolute inset-y-0 left-0 bg-red-500 transition-all duration-500 rounded-full"
                  style={{ width: `${redProgress}%` }}
                />
              </div>
              
              {/* Jugadores */}
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-xs text-red-700 dark:text-red-300">
                  {redTeamPlayers.length} {redTeamPlayers.length === 1 ? 'jugador' : 'jugadores'}:
                </span>
                {redTeamPlayers.map((player, index) => (
                  <span
                    key={player.id}
                    className="text-xs text-red-800 dark:text-red-200"
                  >
                    {player.name}
                    {player.role === 'spymaster' && ' 👁️'}
                    {index < redTeamPlayers.length - 1 && ','}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Equipo Azul */}
            <div
              className={cn(
                'p-4 rounded-lg border-2 transition-all',
                isBlueTurn 
                  ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 ring-2 ring-blue-500/50' 
                  : 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800'
              )}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-blue-500" />
                  <span className="font-semibold text-blue-900 dark:text-blue-100">
                    Equipo Azul
                  </span>
                  {isBlueTurn && (
                    <Badge variant="default" size="sm">
                      En turno
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {game.blueCardsRemaining}
                  </span>
                  <span className="text-sm text-blue-700 dark:text-blue-300">
                    / 8
                  </span>
                </div>
              </div>
              
              {/* Barra de progreso */}
              <div className="relative h-2 bg-blue-200 dark:bg-blue-900/30 rounded-full overflow-hidden mb-2">
                <div
                  className="absolute inset-y-0 left-0 bg-blue-500 transition-all duration-500 rounded-full"
                  style={{ width: `${blueProgress}%` }}
                />
              </div>
              
              {/* Jugadores */}
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-xs text-blue-700 dark:text-blue-300">
                  {blueTeamPlayers.length} {blueTeamPlayers.length === 1 ? 'jugador' : 'jugadores'}:
                </span>
                {blueTeamPlayers.map((player, index) => (
                  <span
                    key={player.id}
                    className="text-xs text-blue-800 dark:text-blue-200"
                  >
                    {player.name}
                    {player.role === 'spymaster' && ' 👁️'}
                    {index < blueTeamPlayers.length - 1 && ','}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Información adicional */}
            <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600 dark:text-gray-400">
                  Turno #{game.turnNumber || 1}
                </span>
                <span className="text-gray-600 dark:text-gray-400">
                  {game.redCardsRemaining + game.blueCardsRemaining} tarjetas restantes
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
);

ScoreBoard.displayName = 'ScoreBoard';

// Made with Bob
