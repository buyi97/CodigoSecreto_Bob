import React from 'react';
import { useRoomStore } from '@/store/roomStore';
import { useSocket } from '@/hooks/useSocket';
import { PlayerList } from './PlayerList';
import { TeamSelector } from './TeamSelector';
import { RoleSelector } from './RoleSelector';
import { GameSettings } from './GameSettings';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/formatters';

/**
 * Props del componente LobbyView
 */
export interface LobbyViewProps {
  className?: string;
}

/**
 * Componente LobbyView - Vista principal del lobby
 * Integra todos los componentes necesarios para configurar la partida
 */
export const LobbyView: React.FC<LobbyViewProps> = ({ className }) => {
  const socket = useSocket();
  const room = useRoomStore((state) => state.room);
  const currentPlayer = useRoomStore((state) => state.getCurrentPlayer());
  const isAdmin = useRoomStore((state) => state.isCurrentPlayerAdmin());
  const canStartGame = useRoomStore((state) => state.canStartGame());
  
  const handleStartGame = () => {
    socket.startGame();
  };
  
  const handleLockConfig = () => {
    socket.lockConfig();
  };
  
  const handleLeaveRoom = () => {
    socket.leaveRoom();
  };
  
  if (!room || !currentPlayer) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="text-center">
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Cargando sala...
          </p>
        </div>
      </div>
    );
  }
  
  const redTeamCount = room.players.filter(p => p.team === 'red').length;
  const blueTeamCount = room.players.filter(p => p.team === 'blue').length;
  const spectatorCount = room.players.filter(p => p.team === 'spectator').length;
  
  const redSpymaster = room.players.find(p => p.team === 'red' && p.role === 'spymaster');
  const blueSpymaster = room.players.find(p => p.team === 'blue' && p.role === 'spymaster');
  
  const hasEnoughPlayers = redTeamCount >= 2 && blueTeamCount >= 2;
  const hasSpymasters = !!redSpymaster && !!blueSpymaster;
  const readyToStart = hasEnoughPlayers && hasSpymasters;
  
  return (
    <div className={cn('min-h-screen bg-gray-50 dark:bg-gray-900', className)}>
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {room.name}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="default" size="sm">
                  {room.code}
                </Badge>
                {room.hasPassword && (
                  <Badge variant="warning" size="sm">
                    🔒 Privada
                  </Badge>
                )}
                {room.configLocked && (
                  <Badge variant="info" size="sm">
                    ⚙️ Config Bloqueada
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {isAdmin && !room.configLocked && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLockConfig}
                >
                  🔒 Bloquear Config
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={handleLeaveRoom}
              >
                Salir
              </Button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Players */}
          <div className="lg:col-span-1 space-y-6">
            <PlayerList />
            
            {/* Ready Status */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                Estado de la Partida
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Jugadores mínimos
                  </span>
                  <Badge
                    variant={hasEnoughPlayers ? 'success' : 'default'}
                    size="sm"
                  >
                    {hasEnoughPlayers ? '✓' : '✗'} {redTeamCount + blueTeamCount}/4
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Spymasters
                  </span>
                  <Badge
                    variant={hasSpymasters ? 'success' : 'default'}
                    size="sm"
                  >
                    {hasSpymasters ? '✓' : '✗'} {(redSpymaster ? 1 : 0) + (blueSpymaster ? 1 : 0)}/2
                  </Badge>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Configuration */}
          <div className="lg:col-span-2 space-y-6">
            {/* Team Selection */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                Selecciona tu Equipo
              </h2>
              <TeamSelector />
            </div>
            
            {/* Role Selection */}
            {currentPlayer.team !== 'spectator' && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  Selecciona tu Rol
                </h2>
                <RoleSelector />
              </div>
            )}
            
            {/* Game Settings */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                Configuración del Juego
              </h2>
              <GameSettings />
            </div>
            
            {/* Start Game Button */}
            {isAdmin && (
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                <div className="space-y-4">
                  {!readyToStart && (
                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                      <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">
                        ⚠️ Requisitos para iniciar
                      </h4>
                      <ul className="space-y-1 text-sm text-yellow-800 dark:text-yellow-200">
                        {!hasEnoughPlayers && (
                          <li>• Se necesitan al menos 2 jugadores por equipo (4 en total)</li>
                        )}
                        {!hasSpymasters && (
                          <li>• Cada equipo debe tener un Spymaster</li>
                        )}
                      </ul>
                    </div>
                  )}
                  
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleStartGame}
                    disabled={!canStartGame}
                    className="w-full"
                  >
                    {readyToStart ? '🎮 Iniciar Partida' : '⏳ Esperando jugadores...'}
                  </Button>
                  
                  {readyToStart && (
                    <p className="text-sm text-center text-gray-600 dark:text-gray-400">
                      ¡Todo listo! Haz clic para comenzar la partida.
                    </p>
                  )}
                </div>
              </div>
            )}
            
            {!isAdmin && (
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                <p className="text-center text-gray-600 dark:text-gray-400">
                  {readyToStart
                    ? '✓ Todo listo. Esperando que el administrador inicie la partida...'
                    : '⏳ Esperando que se completen los requisitos para iniciar...'}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

LobbyView.displayName = 'LobbyView';

// Made with Bob
