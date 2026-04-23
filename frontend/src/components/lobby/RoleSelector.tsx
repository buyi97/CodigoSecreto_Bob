import React from 'react';
import { useRoomStore } from '@/store/roomStore';
import { useRoomActions } from '@/hooks/useGameActions';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/formatters';

/**
 * Props del componente RoleSelector
 */
export interface RoleSelectorProps {
  className?: string;
}

/**
 * Props del componente RoleOption
 */
interface RoleOptionProps {
  role: 'spymaster' | 'operative';
  isSelected: boolean;
  onSelect: () => void;
  disabled?: boolean;
  isAvailable: boolean;
}

/**
 * Componente RoleOption - Opción de rol individual
 */
const RoleOption: React.FC<RoleOptionProps> = ({
  role,
  isSelected,
  onSelect,
  disabled = false,
  isAvailable,
}) => {
  const roleConfig = {
    spymaster: {
      label: 'Spymaster',
      description: 'Da pistas a tu equipo',
      icon: '🎯',
      details: [
        'Ves todos los colores de las cartas',
        'Das pistas de una palabra y un número',
        'No puedes tocar las cartas',
      ],
    },
    operative: {
      label: 'Operativo',
      description: 'Adivina las cartas',
      icon: '🕵️',
      details: [
        'Adivinas las cartas basándote en las pistas',
        'Puedes revelar cartas',
        'Trabajas en equipo con otros operativos',
      ],
    },
  };

  const config = roleConfig[role];

  return (
    <button
      onClick={onSelect}
      disabled={disabled || !isAvailable}
      className={cn(
        'relative flex flex-col gap-4 p-6 rounded-lg transition-all text-left',
        'border-2 border-gray-200 dark:border-gray-700',
        'hover:border-gray-300 dark:hover:border-gray-600',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        isSelected && 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-gray-900',
        isSelected && 'bg-blue-50 dark:bg-blue-900/20',
        !isAvailable && !isSelected && 'opacity-60'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="text-3xl">{config.icon}</div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100">
              {config.label}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {config.description}
            </p>
          </div>
        </div>
        
        {isSelected && (
          <Badge variant="primary" size="sm">
            Seleccionado
          </Badge>
        )}
        
        {!isAvailable && !isSelected && (
          <Badge variant="warning" size="sm">
            Ocupado
          </Badge>
        )}
      </div>
      
      {/* Details */}
      <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
        {config.details.map((detail, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="text-blue-500 mt-0.5">•</span>
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </button>
  );
};

/**
 * Componente RoleSelector - Selector de rol
 */
export const RoleSelector: React.FC<RoleSelectorProps> = ({ className }) => {
  const { changeRole } = useRoomActions();
  const currentPlayer = useRoomStore((state) => state.currentPlayer);
  const configLocked = useRoomStore((state) => state.room?.configLocked ?? false);
  
  const currentTeam = currentPlayer?.team;
  const currentRole = currentPlayer?.role;
  
  // Verificar si el rol está disponible en el equipo actual
  const getSpymaster = useRoomStore((state) => state.getSpymaster);
  const teamSpymaster = currentTeam && currentTeam !== 'spectator' 
    ? getSpymaster(currentTeam as 'red' | 'blue')
    : null;
  
  const isSpymasterAvailable = !teamSpymaster || teamSpymaster.id === currentPlayer?.id;
  
  const handleRoleChange = (role: 'spymaster' | 'operative') => {
    if (role !== currentRole) {
      changeRole(role);
    }
  };
  
  // No mostrar selector si es espectador
  if (currentTeam === 'spectator') {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>Selecciona tu Rol</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-600 dark:text-gray-400">
              👁️ Como espectador, no necesitas seleccionar un rol.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
              Únete a un equipo para poder jugar.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Selecciona tu Rol</CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RoleOption
            role="spymaster"
            isSelected={currentRole === 'spymaster'}
            onSelect={() => handleRoleChange('spymaster')}
            disabled={configLocked}
            isAvailable={isSpymasterAvailable}
          />
          
          <RoleOption
            role="operative"
            isSelected={currentRole === 'operative'}
            onSelect={() => handleRoleChange('operative')}
            disabled={configLocked}
            isAvailable={true}
          />
        </div>
        
        {configLocked && (
          <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              ⚠️ La configuración está bloqueada. No puedes cambiar de rol.
            </p>
          </div>
        )}
        
        {!isSpymasterAvailable && currentRole !== 'spymaster' && (
          <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              ℹ️ El rol de Spymaster ya está ocupado en tu equipo.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

RoleSelector.displayName = 'RoleSelector';

// Made with Bob
