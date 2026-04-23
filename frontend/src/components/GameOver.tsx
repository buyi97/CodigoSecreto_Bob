import React from 'react';
import { useGameStore } from '@/store/gameStore';
import { useRoomStore } from '@/store/roomStore';
import { useSocket } from '@/hooks/useSocket';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/formatters';

/**
 * Props del componente GameOver
 */
export interface GameOverProps {
  className?: string;
}

/**
 * Componente GameOver - Pantalla de fin de juego
 * Muestra el ganador, estadísticas y opciones para continuar
 */
export const GameOver = React.forwardRef<HTMLDivElement, GameOverProps>(
  ({ className }, ref) => {
    const game = useGameStore((state) => state.game);
    const room = useRoomStore((state) => state.room);
    const currentPlayer = useRoomStore((state) => state.getCurrentPlayer());
    const isAdmin = useRoomStore((state) => state.isCurrentPlayerAdmin());
    const socket = useSocket();
    
    if (!game || game.status !== 'finished' || !game.winner) {
      return null;
    }
    
    const isRedWinner = game.winner === 'red';
    const isBlueWinner = game.winner === 'blue';
    const isMyTeamWinner = currentPlayer?.team === game.winner;
    
    const winnerTeamPlayers = room?.players.filter(p => p.team === game.winner) || [];
    const loserTeamPlayers = room?.players.filter(
      p => p.team !== game.winner && p.team !== 'spectator'
    ) || [];
    
    const handleNewGame = () => {
      socket.startGame();
    };
    
    const handleBackToLobby = () => {
      // El backend manejará el retorno al lobby
      socket.exitRoom();
    };
    
    // Calcular estadísticas
    const totalTurns = game.turnNumber || 0;
    const redCardsRevealed = 9 - game.redCardsRemaining;
    const blueCardsRevealed = 8 - game.blueCardsRemaining;
    const totalClues = game.clueHistory?.length || 0;
    
    return (
      <div
        ref={ref}
        className={cn(
          'fixed inset-0 z-50 flex items-center justify-center p-4',
          'bg-black/50 backdrop-blur-sm',
          className
        )}
      >
        <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <CardHeader>
            <div className="text-center space-y-4">
              {/* Emoji de celebración */}
              <div className="text-6xl">
                {isMyTeamWinner ? '🎉' : '😔'}
              </div>
              
              {/* Título */}
              <CardTitle className="text-3xl">
                {isMyTeamWinner ? '¡Victoria!' : 'Derrota'}
              </CardTitle>
              
              {/* Equipo ganador */}
              <div className={cn(
                'inline-flex items-center gap-3 px-6 py-3 rounded-lg',
                isRedWinner && 'bg-red-100 dark:bg-red-900/30',
                isBlueWinner && 'bg-blue-100 dark:bg-blue-900/30'
              )}>
                <div className={cn(
                  'w-6 h-6 rounded-full',
                  isRedWinner ? 'bg-red-500' : 'bg-blue-500'
                )} />
                <span className={cn(
                  'text-2xl font-bold',
                  isRedWinner 
                    ? 'text-red-900 dark:text-red-100'
                    : 'text-blue-900 dark:text-blue-100'
                )}>
                  Equipo {isRedWinner ? 'Rojo' : 'Azul'}
                </span>
                <Badge variant="success" size="lg">
                  Ganador
                </Badge>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="space-y-6">
              {/* Razón de victoria */}
              {game.endReason && (
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <p className="text-center text-sm text-gray-700 dark:text-gray-300">
                    {game.endReason === 'all_cards_revealed' && '¡Todas las tarjetas del equipo fueron reveladas!'}
                    {game.endReason === 'assassin_revealed' && '💀 El asesino fue revelado'}
                    {game.endReason === 'manual' && 'Juego terminado manualmente'}
                  </p>
                </div>
              )}
              
              {/* Jugadores ganadores */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  🏆 Equipo Ganador
                </h3>
                <div className={cn(
                  'p-4 rounded-lg border-2',
                  isRedWinner 
                    ? 'bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-700'
                    : 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700'
                )}>
                  <div className="flex flex-wrap gap-2">
                    {winnerTeamPlayers.map((player) => (
                      <Badge
                        key={player.id}
                        variant="default"
                        size="lg"
                      >
                        {player.name}
                        {player.role === 'spymaster' && ' 👁️'}
                        {player.role === 'operative' && ' 🎯'}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Estadísticas del juego */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  📊 Estadísticas
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Total de Turnos
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {totalTurns}
                    </p>
                  </div>
                  
                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Pistas Dadas
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {totalClues}
                    </p>
                  </div>
                  
                  <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                    <p className="text-xs text-red-700 dark:text-red-300 mb-1">
                      🔴 Tarjetas Reveladas
                    </p>
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                      {redCardsRevealed} / 9
                    </p>
                  </div>
                  
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <p className="text-xs text-blue-700 dark:text-blue-300 mb-1">
                      🔵 Tarjetas Reveladas
                    </p>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {blueCardsRevealed} / 8
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Historial de pistas (últimas 5) */}
              {game.clueHistory && game.clueHistory.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                    📜 Últimas Pistas
                  </h3>
                  <div className="space-y-2">
                    {game.clueHistory.slice(-5).reverse().map((clue, index) => (
                      <div
                        key={`${clue.team}-${clue.turnNumber}-${index}`}
                        className={cn(
                          'p-2 rounded-lg border text-sm',
                          clue.team === 'red' 
                            ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                            : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={cn(
                              'w-2 h-2 rounded-full',
                              clue.team === 'red' ? 'bg-red-500' : 'bg-blue-500'
                            )} />
                            <span className="font-semibold">
                              {clue.word}
                            </span>
                            <Badge variant="default" size="sm">
                              {clue.count}
                            </Badge>
                          </div>
                          <span className="text-xs text-gray-600 dark:text-gray-400">
                            Turno #{clue.turnNumber}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
          
          <CardFooter>
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <Button
                variant="outline"
                size="lg"
                onClick={handleBackToLobby}
                className="flex-1"
              >
                🚪 Volver al Lobby
              </Button>
              {isAdmin && (
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleNewGame}
                  className="flex-1"
                >
                  🔄 Nueva Partida
                </Button>
              )}
            </div>
          </CardFooter>
        </Card>
      </div>
    );
  }
);

GameOver.displayName = 'GameOver';

// Made with Bob
