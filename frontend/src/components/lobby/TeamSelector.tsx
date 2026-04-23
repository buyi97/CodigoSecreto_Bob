import React from 'react';
import { useRoomStore } from '@/store/roomStore';
import { useRoomActions } from '@/hooks/useGameActions';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/formatters';

/**
 * Props del componente TeamSelector
 */
export interface TeamSelectorProps {
  className?: string;
}

/**
 * Props del componente TeamOption
 */
interface TeamOptionProps {
  team: 'red' | 'blue' | 'spectator';
  isSelected: boolean;
  playerCount: number;
  onSelect: () => void;
  disabled?: boolean;
}

/**
 * Componente TeamOption - Opción de equipo individual
 */
const TeamOption: React.FC<TeamOptionProps> = ({
  team,
  isSelected,
  playerCount,
  onSelect,
  disabled = false,
}) => {
  const teamConfig = {
    red: {
      label: 'Equipo Rojo',
      color: 'bg-red-500 hover:bg-red-600',
      selectedColor: 'ring-2 ring-red-500 ring-offset-2 dark:ring-offset-gray-900',
      textColor: 'text-red-600 dark:text-red-400',
      icon: '🔴',
    },
    blue: {
      label: 'Equipo Azul',
      color: 'bg-blue-500 hover:bg-blue-600',
      selectedColor: 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-gray-900',
      textColor: 'text-blue-600 dark:text-blue-400',
      icon: '🔵',
    },
    spectator: {
      label: 'Espectador',
      color: 'bg-gray-500 hover:bg-gray-600',
      selectedColor: 'ring-2 ring-gray-500 ring-offset-2 dark:ring-offset-gray-900',
      textColor: 'text-gray-600 dark:text-gray-400',
      icon: '👁️',
    },
  };

  const config = teamConfig[team];

  return (
    <button
      onClick={onSelect}
      disabled={disabled}
      className={cn(
        'relative flex flex-col items-center gap-3 p-6 rounded-lg transition-all',
        'border-2 border-gray-200 dark:border-gray-700',
        'hover:border-gray-300 dark:hover:border-gray-600',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        isSelected && config.selectedColor,
        isSelected && 'bg-gray-50 dark:bg-gray-800'
      )}
    >
      {/* Icono del equipo */}
      <div className="text-4xl">{config.icon}</div>
      
      {/* Nombre del equipo */}
      <div className="text-center">
        <h3 className={cn('font-semibold text-lg', config.textColor)}>
          {config.label}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {playerCount} {playerCount === 1 ? 'jugador' : 'jugadores'}
        </p>
      </div>
      
      {/* Indicador de selección */}
      {isSelected && (
        <Badge variant="primary" size="sm" className="absolute top-2 right-2">
          Seleccionado
        </Badge>
      )}
    </button>
  );
};

/**
 * Componente TeamSelector - Selector de equipo
 */
export const TeamSelector: React.FC<TeamSelectorProps> = ({ className }) => {
  const { changeTeam } = useRoomActions();
  const currentPlayerTeam = useRoomStore((state) => state.getCurrentPlayerTeam());
  const configLocked = useRoomStore((state) => state.room?.configLocked ?? false);
  
  const redCount = useRoomStore((state) => state.getPlayersByTeam('red').length);
  const blueCount = useRoomStore((state) => state.getPlayersByTeam('blue').length);
  const spectatorCount = useRoomStore((state) => state.getPlayersByTeam('spectator').length);
  
  const handleTeamChange = (team: 'red' | 'blue' | 'spectator') => {
    if (team !== currentPlayerTeam) {
      changeTeam(team);
    }
  };
  
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Selecciona tu Equipo</CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <TeamOption
            team="red"
            isSelected={currentPlayerTeam === 'red'}
            playerCount={redCount}
            onSelect={() => handleTeamChange('red')}
            disabled={configLocked}
          />
          
          <TeamOption
            team="blue"
            isSelected={currentPlayerTeam === 'blue'}
            playerCount={blueCount}
            onSelect={() => handleTeamChange('blue')}
            disabled={configLocked}
          />
          
          <TeamOption
            team="spectator"
            isSelected={currentPlayerTeam === 'spectator'}
            playerCount={spectatorCount}
            onSelect={() => handleTeamChange('spectator')}
            disabled={configLocked}
          />
        </div>
        
        {configLocked && (
          <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              ⚠️ La configuración está bloqueada. No puedes cambiar de equipo.
            </p>
          </div>
        )}
        
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            💡 <strong>Consejo:</strong> Cada equipo necesita al menos un Spymaster y un Operativo para comenzar el juego.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

TeamSelector.displayName = 'TeamSelector';

// Made with Bob
