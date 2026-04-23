import React from 'react';
import { useRoomStore } from '@/store/roomStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { PlayerAvatar, AvatarWithStatus } from '@/components/ui/Avatar';
import { TeamBadge, RoleBadge, Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/formatters';
import type { Player } from '@/types';

/**
 * Props del componente PlayerList
 */
export interface PlayerListProps {
  className?: string;
}

/**
 * Props del componente PlayerItem
 */
interface PlayerItemProps {
  player: Player;
  isCurrentPlayer: boolean;
  isAdmin: boolean;
}

/**
 * Componente PlayerItem - Muestra un jugador individual
 */
const PlayerItem: React.FC<PlayerItemProps> = ({ player, isCurrentPlayer, isAdmin }) => {
  return (
    <div
      className={cn(
        'flex items-center gap-3 p-3 rounded-lg transition-colors',
        isCurrentPlayer && 'bg-blue-50 dark:bg-blue-900/20',
        !isCurrentPlayer && 'hover:bg-gray-50 dark:hover:bg-gray-800'
      )}
    >
      {/* Avatar con estado de conexión */}
      <AvatarWithStatus
        name={player.name}
        team={player.team}
        showTeamBorder={player.team !== 'spectator'}
        online={player.isConnected}
        size="md"
      />
      
      {/* Información del jugador */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className={cn(
            'font-medium truncate',
            isCurrentPlayer && 'text-blue-600 dark:text-blue-400'
          )}>
            {player.name}
            {isCurrentPlayer && ' (Tú)'}
          </p>
          
          {player.isAdmin && (
            <Badge variant="primary" size="sm">
              Admin
            </Badge>
          )}
        </div>
        
        <div className="flex items-center gap-2 mt-1">
          <TeamBadge team={player.team} size="sm" />
          <RoleBadge role={player.role} size="sm" />
        </div>
      </div>
      
      {/* Estado de conexión */}
      {!player.isConnected && (
        <Badge variant="default" size="sm">
          Desconectado
        </Badge>
      )}
    </div>
  );
};

/**
 * Componente TeamSection - Muestra jugadores de un equipo
 */
interface TeamSectionProps {
  team: 'red' | 'blue' | 'spectator';
  players: Player[];
  currentPlayerId: string | null;
  isAdmin: boolean;
}

const TeamSection: React.FC<TeamSectionProps> = ({ team, players, currentPlayerId, isAdmin }) => {
  const teamLabels = {
    red: 'Equipo Rojo',
    blue: 'Equipo Azul',
    spectator: 'Espectadores',
  };
  
  const teamColors = {
    red: 'text-red-600 dark:text-red-400',
    blue: 'text-blue-600 dark:text-blue-400',
    spectator: 'text-gray-600 dark:text-gray-400',
  };
  
  if (players.length === 0) {
    return null;
  }
  
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className={cn('text-sm font-semibold uppercase tracking-wide', teamColors[team])}>
          {teamLabels[team]}
        </h3>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {players.length} {players.length === 1 ? 'jugador' : 'jugadores'}
        </span>
      </div>
      
      <div className="space-y-1">
        {players.map((player) => (
          <PlayerItem
            key={player.id}
            player={player}
            isCurrentPlayer={player.id === currentPlayerId}
            isAdmin={isAdmin}
          />
        ))}
      </div>
    </div>
  );
};

/**
 * Componente PlayerList - Lista de todos los jugadores en la sala
 */
export const PlayerList: React.FC<PlayerListProps> = ({ className }) => {
  const players = useRoomStore((state) => state.getPlayers());
  const currentPlayerId = useRoomStore((state) => state.currentPlayer?.id ?? null);
  const isAdmin = useRoomStore((state) => state.isCurrentPlayerAdmin());
  
  const redPlayers = useRoomStore((state) => state.getPlayersByTeam('red'));
  const bluePlayers = useRoomStore((state) => state.getPlayersByTeam('blue'));
  const spectators = useRoomStore((state) => state.getPlayersByTeam('spectator'));
  
  const connectedCount = useRoomStore((state) => state.getConnectedPlayersCount());
  
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>
          Jugadores ({connectedCount}/{players.length})
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <TeamSection
          team="red"
          players={redPlayers}
          currentPlayerId={currentPlayerId}
          isAdmin={isAdmin}
        />
        
        <TeamSection
          team="blue"
          players={bluePlayers}
          currentPlayerId={currentPlayerId}
          isAdmin={isAdmin}
        />
        
        {spectators.length > 0 && (
          <TeamSection
            team="spectator"
            players={spectators}
            currentPlayerId={currentPlayerId}
            isAdmin={isAdmin}
          />
        )}
        
        {players.length === 0 && (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <p>No hay jugadores en la sala</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

PlayerList.displayName = 'PlayerList';

// Made with Bob
